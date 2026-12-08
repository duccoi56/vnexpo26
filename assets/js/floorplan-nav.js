/* ==========================================================================
 * VIETNAM INTERNATIONAL DEFENCE EXPO 2026 — EXACT FLOOR PLAN NAVIGATION ENGINE
 * Accurate official floor plan integration with Dijkstra aisle pathfinding,
 * vivid red route highlighting, touch/wheel pan-zoom, and bilingual directions.
 * Default Origin: Leftmost Information Counter (Hall A — between A95 & A111)
 * ========================================================================== */
(function () {
  'use strict';

  if (typeof FLOORPLAN_META === 'undefined' || typeof FLOORPLAN_BOOTHS === 'undefined') {
    return;
  }

  const NS = 'http://www.w3.org/2000/svg';
  const VIEW_W = FLOORPLAN_META.width;   // 2600
  const VIEW_H = FLOORPLAN_META.height;  // 785
  const PX_PER_M = FLOORPLAN_META.pxPerMeter || 6.31;

  // Build reverse index: boothCode -> array of exhibitors
  const BOOTH_TO_EXHIBITORS = {};
  FLOORPLAN_EXHIBITORS.forEach(ex => {
    ex.booths.forEach(code => {
      if (!BOOTH_TO_EXHIBITORS[code]) BOOTH_TO_EXHIBITORS[code] = [];
      BOOTH_TO_EXHIBITORS[code].push(ex);
    });
  });

  // Normalize string for accent-insensitive search
  function norm(s) {
    return String(s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Normalize user-typed booth query like "a7" -> "A07", "b1" -> "B01"
  function matchBoothCode(queryRaw) {
    const q = String(queryRaw || '').toUpperCase().replace(/\s+/g, '');
    if (FLOORPLAN_BOOTHS[q]) return q;
    const m = q.match(/^([AB])(\d)$/);
    if (m) {
      const padded = m[1] + '0' + m[2];
      if (FLOORPLAN_BOOTHS[padded]) return padded;
    }
    return null;
  }

  // ===================== DIJKSTRA PATHFINDING ENGINE =====================
  const dijkstraCache = {};

  function computeShortestTree(startNodeIdx) {
    if (dijkstraCache[startNodeIdx]) return dijkstraCache[startNodeIdx];
    const n = FLOORPLAN_GRAPH.nodes.length;
    const dist = new Float64Array(n);
    const prev = new Int32Array(n);
    const visited = new Uint8Array(n);
    dist.fill(Infinity);
    prev.fill(-1);
    dist[startNodeIdx] = 0;

    const TURN_PENALTY = 24.0; // ~3.8m penalty per turn so straight corridors always win over zig-zags
    const nodes = FLOORPLAN_GRAPH.nodes;

    const heap = [[0, startNodeIdx]];
    while (heap.length) {
      const top = heap[0];
      const last = heap.pop();
      if (heap.length) {
        heap[0] = last;
        let idx = 0;
        const len = heap.length;
        while (true) {
          let left = 2 * idx + 1;
          let right = 2 * idx + 2;
          let smallest = idx;
          if (left < len && heap[left][0] < heap[smallest][0]) smallest = left;
          if (right < len && heap[right][0] < heap[smallest][0]) smallest = right;
          if (smallest === idx) break;
          const tmp = heap[idx];
          heap[idx] = heap[smallest];
          heap[smallest] = tmp;
          idx = smallest;
        }
      }
      const d = top[0];
      const u = top[1];
      if (visited[u]) continue;
      visited[u] = 1;
      const pu = prev[u];
      const neighbors = FLOORPLAN_GRAPH.adj[u];
      for (let i = 0; i < neighbors.length; i++) {
        const v = neighbors[i][0];
        const w = neighbors[i][1];
        if (visited[v]) continue;
        let penalty = 0;
        if (pu !== -1) {
          const dx1 = nodes[u][0] - nodes[pu][0];
          const dy1 = nodes[u][1] - nodes[pu][1];
          const dx2 = nodes[v][0] - nodes[u][0];
          const dy2 = nodes[v][1] - nodes[u][1];
          const l1 = Math.hypot(dx1, dy1);
          const l2 = Math.hypot(dx2, dy2);
          if (l1 > 0.5 && l2 > 0.5) {
            const dot = (dx1 * dx2 + dy1 * dy2) / (l1 * l2);
            if (dot < 0.96) penalty = TURN_PENALTY;
          }
        }
        const nd = d + w + penalty;
        if (nd < dist[v]) {
          dist[v] = nd;
          prev[v] = u;
          heap.push([nd, v]);
          let idx = heap.length - 1;
          while (idx > 0) {
            const p = (idx - 1) >> 1;
            if (heap[p][0] <= heap[idx][0]) break;
            const tmp = heap[p];
            heap[p] = heap[idx];
            heap[idx] = tmp;
            idx = p;
          }
        }
      }
    }
    const result = { dist, prev };
    dijkstraCache[startNodeIdx] = result;
    return result;
  }

  // Merge collinear / micro-jitter points for clean turn-by-turn geometry
  function simplifyPolyline(pts) {
    if (pts.length <= 2) return pts.slice();
    const out = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
      const a = out[out.length - 1];
      const b = pts[i];
      const c = pts[i + 1];
      // Skip duplicate or near-zero steps
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1.5) continue;
      const dx1 = b[0] - a[0], dy1 = b[1] - a[1];
      const dx2 = c[0] - b[0], dy2 = c[1] - b[1];
      const len1 = Math.hypot(dx1, dy1);
      const len2 = Math.hypot(dx2, dy2);
      if (len1 < 0.1 || len2 < 0.1) continue;
      const dot = (dx1 * dx2 + dy1 * dy2) / (len1 * len2);
      // If nearly collinear (angle < ~8 deg), skip middle point
      if (dot > 0.99) continue;
      out.push(b);
    }
    const last = pts[pts.length - 1];
    if (Math.hypot(last[0] - out[out.length - 1][0], last[1] - out[out.length - 1][1]) >= 1.0) {
      out.push(last);
    }
    return out;
  }

  function findRoute(deskId, boothCode) {
    const desk = FLOORPLAN_DESKS[deskId] || FLOORPLAN_DESKS.info_left;
    const booth = FLOORPLAN_BOOTHS[boothCode];
    if (!desk || !booth) return null;

    const tree = computeShortestTree(desk.node);
    const targetNode = booth.node;
    if (!isFinite(tree.dist[targetNode])) return null;

    const rawPts = [];
    let cur = targetNode;
    while (cur !== -1) {
      rawPts.push(FLOORPLAN_GRAPH.nodes[cur]);
      cur = tree.prev[cur];
    }
    rawPts.reverse();

    // Ensure path starts right at desk coordinates and ends right at booth entrance
    const pts = [[desk.x, desk.y]];
    rawPts.forEach(p => pts.push(p));
    pts.push([booth.ex, booth.ey]);

    const cleanPts = simplifyPolyline(pts);

    // Compute real distance in SVG units & meters
    let totalSvg = 0;
    for (let i = 0; i < cleanPts.length - 1; i++) {
      totalSvg += Math.hypot(cleanPts[i + 1][0] - cleanPts[i][0], cleanPts[i + 1][1] - cleanPts[i][1]);
    }
    const meters = Math.max(2, Math.round(totalSvg / PX_PER_M));
    const walkSec = Math.max(5, Math.round(meters / 1.2));

    return {
      desk,
      boothCode,
      booth,
      points: cleanPts,
      distanceSvg: totalSvg,
      meters,
      walkSec
    };
  }

  // ===================== BILINGUAL TURN-BY-TURN DIRECTIONS =====================
  function buildDirections(route, selectedExhibitor) {
    const { desk, boothCode, booth, points, meters, walkSec } = route;
    const targetLabel = selectedExhibitor
      ? `${boothCode} (${selectedExhibitor.name})`
      : `Gian hàng ${boothCode}`;
    const targetLabelEn = selectedExhibitor
      ? `Booth ${boothCode} (${selectedExhibitor.name})`
      : `Booth ${boothCode}`;

    const stepsVi = [];
    const stepsEn = [];

    // Initial heading from desk (facing north into Hall A when standing at bottom corridor)
    const segs = [];
    for (let i = 0; i < points.length - 1; i++) {
      const dx = points[i + 1][0] - points[i][0];
      const dy = points[i + 1][1] - points[i][1];
      const len = Math.hypot(dx, dy);
      if (len < 8) continue;
      segs.push({ dx, dy, len, m: Math.max(2, Math.round(len / PX_PER_M)), x1: points[i][0], y1: points[i][1], x2: points[i + 1][0], y2: points[i + 1][1] });
    }
    // If the very last segment is just a short step (< 18px / ~2.8m) stepping from the aisle center into the booth edge,
    // fold it into a natural "on your left / right" arrival note instead of an awkward "Turn, walk 2m" step!
    let arrivalSideVi = '';
    let arrivalSideEn = '';
    if (segs.length >= 2 && segs[segs.length - 1].len < 18) {
      const lastSeg = segs.pop();
      const prevSeg = segs[segs.length - 1];
      const cross = prevSeg.dx * lastSeg.dy - prevSeg.dy * lastSeg.dx;
      if (Math.abs(cross) > 1) {
        arrivalSideVi = cross > 0 ? ' (gian hàng nằm bên tay phải)' : ' (gian hàng nằm bên tay trái)';
        arrivalSideEn = cross > 0 ? ' (on your right)' : ' (on your left)';
      }
    }

    let crossedToHallB = false;
    const HALL_AB_X = 1525; // Approximate SVG X separating Hall A and Hall B

    if (!segs.length) {
      stepsVi.push(`Từ ${desk.nameVi}, gian hàng nằm ngay sát cạnh quầy (chỉ vài bước chân).`);
      stepsEn.push(`From the ${desk.nameEn}, the booth is right next to the desk just a few steps away.`);
    }

    segs.forEach((seg, idx) => {
      const crossingAB = !crossedToHallB && seg.x1 < HALL_AB_X && seg.x2 >= HALL_AB_X;
      if (crossingAB) crossedToHallB = true;

      if (idx === 0) {
        // First move relative to standing at Information Desk facing Hall A
        let dirVi = 'đi thẳng vào hành lang';
        let dirEn = 'walk straight into the aisle';
        if (Math.abs(seg.dx) >= Math.abs(seg.dy)) {
          if (seg.dx > 0) {
            dirVi = 'đi về phía bên phải theo hành lang chính';
            dirEn = 'walk right along the main corridor';
          } else {
            dirVi = 'đi về phía bên trái theo hành lang chính';
            dirEn = 'walk left along the main corridor';
          }
        } else if (seg.dy < 0) {
          dirVi = 'đi thẳng lên phía trước';
          dirEn = 'walk straight ahead';
        } else {
          dirVi = 'đi xuống phía lối đi bên dưới';
          dirEn = 'walk down toward the lower corridor';
        }
        stepsVi.push(`Từ ${desk.nameVi}, ${dirVi} khoảng ${seg.m}m${crossingAB ? ' (đi qua lối nối sang Hall B)' : ''}.`);
        stepsEn.push(`From the ${desk.nameEn}, ${dirEn} for about ${seg.m} meters${crossingAB ? ' (crossing through the link into Hall B)' : ''}.`);
      } else {
        const prev = segs[idx - 1];
        // 2D cross product in screen coords (x right, y down):
        // cross > 0 => clockwise => RIGHT turn; cross < 0 => counter-clockwise => LEFT turn
        const cross = prev.dx * seg.dy - prev.dy * seg.dx;
        const turnVi = cross > 0 ? 'Rẽ phải' : 'Rẽ trái';
        const turnEn = cross > 0 ? 'Turn right' : 'Turn left';
        const hallNoteVi = crossingAB ? ' để sang khu Hall B' : '';
        const hallNoteEn = crossingAB ? ' to enter Hall B' : '';
        stepsVi.push(`${turnVi}${hallNoteVi}, đi thẳng khoảng ${seg.m}m.`);
        stepsEn.push(`${turnEn}${hallNoteEn} and continue straight for ${seg.m} meters.`);
      }
    });

    if (booth.outdoor) {
      stepsVi.push(`Ra ngoài trời qua Cổng phía Tây Hall A để tới ${targetLabel} (${booth.noteVi || 'Khu trưng bày Ngoài trời'}).`);
      stepsEn.push(`Exit Hall A via the West Main Entrance to reach ${targetLabelEn} (${booth.noteEn || 'Outdoor Static Display'}).`);
    } else {
      const hallTxt = booth.hall === 'A' ? 'Hall A' : 'Hall B';
      const aliasTxtVi = booth.aliasOf ? ` (thuộc cụm gian hàng ${booth.aliasOf})` : '';
      const aliasTxtEn = booth.aliasOf ? ` (located at ${booth.aliasOf} Pavilion)` : '';
      stepsVi.push(`Tới đích: ${targetLabel} tại ${hallTxt}${aliasTxtVi}${arrivalSideVi}.`);
      stepsEn.push(`Arrive at ${targetLabelEn} in ${hallTxt}${aliasTxtEn}${arrivalSideEn}.`);
    }

    const timeLabelVi = walkSec >= 60
      ? `~${Math.floor(walkSec / 60)} phút ${walkSec % 60 ? (walkSec % 60) + ' giây' : ''}`.trim()
      : `~${walkSec} giây`;
    const timeLabelEn = walkSec >= 60
      ? `~${Math.floor(walkSec / 60)} min ${walkSec % 60 ? (walkSec % 60) + 's' : ''}`.trim()
      : `~${walkSec} sec`;

    const summaryEn = stepsEn.join(' ');
    const summaryVi = stepsVi.join(' ');

    return { stepsVi, stepsEn, summaryVi, summaryEn, meters, timeLabelVi, timeLabelEn };
  }

  // ===================== STATE & VIEWPORT CONTROLLER =====================
  const navState = {
    activeDesk: 'info_left', // Default: Quầy Information ngoài cùng bên trái
    searchQuery: '',
    filterMode: 'all', // 'all' | 'A' | 'B' | 'VN' | 'INTL'
    selectedBooth: null,
    highlightBooths: [],
    selectedExhibitor: null,
    currentRoute: null,
    currentDirs: null,
    // Pan/zoom transform (applied to viewport group or viewBox)
    vb: { x: 0, y: 0, w: VIEW_W, h: VIEW_H },
    isFullscreen: false
  };

  const QUICK_PICKS = [
    { code: 'A151', label: 'A151 Bộ Quốc phòng' },
    { code: 'A231', label: 'A231 Viettel' },
    { code: 'B229', label: 'B229 Bộ Công an' },
    { code: 'A169', label: 'A169 Rostec (Nga)' },
    { code: 'A72',  label: 'A72 Lockheed Martin' },
    { code: 'A91',  label: 'A91 Airbus' },
    { code: 'A30',  label: 'A30 Nhật Bản' },
    { code: 'B180', label: 'B180 Khu Ý' }
  ];

  // Clamp viewBox within map bounds with modest overscroll
  function clampViewBox(vb) {
    const minW = 360;
    const maxW = VIEW_W;
    const w = Math.max(minW, Math.min(maxW, vb.w));
    const h = w * (VIEW_H / VIEW_W);
    const padX = 40;
    const padY = 25;
    const x = Math.max(-padX, Math.min(VIEW_W - w + padX, vb.x));
    const y = Math.max(-padY, Math.min(VIEW_H - h + padY, vb.y));
    return { x, y, w, h };
  }

  function applyViewBox(svgEl, vb) {
    if (!svgEl) return;
    const c = clampViewBox(vb);
    navState.vb = c;
    svgEl.setAttribute('viewBox', `${c.x.toFixed(1)} ${c.y.toFixed(1)} ${c.w.toFixed(1)} ${c.h.toFixed(1)}`);
  }

  function fitRouteInView(svgEl, route) {
    if (!svgEl || !route) return;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    route.points.forEach(p => {
      if (p[0] < minX) minX = p[0];
      if (p[1] < minY) minY = p[1];
      if (p[0] > maxX) maxX = p[0];
      if (p[1] > maxY) maxY = p[1];
    });
    // Include target booth(s)
    navState.highlightBooths.forEach(code => {
      const b = FLOORPLAN_BOOTHS[code];
      if (!b || b.outdoor) return;
      minX = Math.min(minX, b.x);
      minY = Math.min(minY, b.y);
      maxX = Math.max(maxX, b.x + b.w);
      maxY = Math.max(maxY, b.y + b.h);
    });
    const padX = Math.max(120, (maxX - minX) * 0.22);
    const padY = Math.max(70, (maxY - minY) * 0.28);
    let rw = (maxX - minX) + padX * 2;
    let rh = (maxY - minY) + padY * 2;
    const aspect = VIEW_W / VIEW_H;
    if (rw / rh < aspect) {
      rw = rh * aspect;
    } else {
      rh = rw / aspect;
    }
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    applyViewBox(svgEl, { x: cx - rw / 2, y: cy - rh / 2, w: rw, h: rh });
  }

  function resetFullView(svgEl) {
    applyViewBox(svgEl, { x: 0, y: 0, w: VIEW_W, h: VIEW_H });
  }

  function zoomBy(svgEl, factor, centerFracX = 0.5, centerFracY = 0.5) {
    if (!svgEl) return;
    const vb = navState.vb;
    const newW = vb.w * factor;
    const newH = newW * (VIEW_H / VIEW_W);
    const anchorX = vb.x + vb.w * centerFracX;
    const anchorY = vb.y + vb.h * centerFracY;
    applyViewBox(svgEl, {
      x: anchorX - newW * centerFracX,
      y: anchorY - newH * centerFracY,
      w: newW,
      h: newH
    });
  }

  // ===================== SVG MAP RENDERING =====================
  function buildSvgMarkup() {
    // Interactive clickable booth hit areas (subtle hover + vivid red active highlight)
    const boothEls = [];
    const seenPrimary = new Set();
    Object.keys(FLOORPLAN_BOOTHS).forEach(code => {
      const b = FLOORPLAN_BOOTHS[code];
      if (b.outdoor || b.aliasOf) return;
      const key = `${b.x},${b.y},${b.w},${b.h}`;
      if (seenPrimary.has(key)) return;
      seenPrimary.add(key);

      const isTarget = navState.highlightBooths.includes(code);
      const primaryCode = navState.selectedBooth && FLOORPLAN_BOOTHS[navState.selectedBooth] && FLOORPLAN_BOOTHS[navState.selectedBooth].aliasOf
        ? FLOORPLAN_BOOTHS[navState.selectedBooth].aliasOf
        : navState.selectedBooth;
      const isPrimary = primaryCode === code;
      const exList = BOOTH_TO_EXHIBITORS[code] || [];
      const titleTxt = exList.length
        ? `${code} — ${exList.slice(0, 3).map(e => e.name).join(', ')}${exList.length > 3 ? ` (+${exList.length - 3})` : ''}`
        : code;

      boothEls.push(`
        <g class="fp-booth-hit ${isTarget ? 'is-target' : ''}" data-fp-booth="${esc(code)}" role="button" tabindex="0" aria-label="${esc(titleTxt)}">
          <title>${esc(titleTxt)}</title>
          <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="2"
            fill="${isTarget ? 'rgba(220, 38, 38, 0.30)' : 'transparent'}"
            stroke="${isPrimary ? '#DC2626' : (isTarget ? '#EF4444' : 'transparent')}"
            stroke-width="${isPrimary ? '4.5' : (isTarget ? '3' : '0')}"
            class="${isPrimary ? 'fp-target-pulse' : ''}"/>
        </g>
      `);
    });

    // Red route path
    let routeSvg = '';
    if (navState.currentRoute && navState.currentRoute.points.length >= 2) {
      const ptsStr = navState.currentRoute.points.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      const endPt = navState.currentRoute.points[navState.currentRoute.points.length - 1];
      const b = navState.currentRoute.booth;
      const pinX = b.outdoor ? endPt[0] : (b.x + b.w / 2);
      const pinY = b.outdoor ? endPt[1] : (b.y + b.h / 2);
      const labelTxt = navState.selectedBooth;
      const pillW = Math.max(58, labelTxt.length * 13 + 22);
      const badgeX = Math.max(pillW / 2 + 8, Math.min(VIEW_W - pillW / 2 - 8, pinX));
      const badgeY = pinY < 56 ? (pinY + 34) : (pinY - 26);

      routeSvg = `
        <g class="fp-route-layer" pointer-events="none">
          <!-- Soft red halo -->
          <polyline points="${ptsStr}" fill="none" stroke="rgba(220, 38, 38, 0.28)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Main vivid red route -->
          <polyline points="${ptsStr}" fill="none" stroke="#DC2626" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Animated white directional flow dashes -->
          <polyline points="${ptsStr}" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="10 14" class="fp-route-flow"/>
          <!-- Destination red beacon -->
          <circle cx="${pinX.toFixed(1)}" cy="${pinY.toFixed(1)}" r="16" fill="rgba(220, 38, 38, 0.28)" class="fp-beacon-ring"/>
          <circle cx="${pinX.toFixed(1)}" cy="${pinY.toFixed(1)}" r="8.5" fill="#DC2626" stroke="#FFFFFF" stroke-width="3"/>
          <!-- Floating destination code pill (auto-clamped so never clipped at edges) -->
          <g transform="translate(${badgeX.toFixed(1)}, ${badgeY.toFixed(1)})">
            <rect x="${(-pillW / 2).toFixed(1)}" y="-18" width="${pillW}" height="24" rx="12" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.5"/>
            <text x="0" y="-1.5" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800" font-family="-apple-system, BlinkMacSystemFont, sans-serif">${esc(labelTxt)}</text>
          </g>
        </g>
      `;
    }

    // 3 Information Desk markers (Active desk prominently highlighted with "BẠN Ở ĐÂY")
    const deskEls = Object.values(FLOORPLAN_DESKS).map(d => {
      const isMe = d.id === navState.activeDesk;
      const badgeW = isMe ? 124 : 54;
      const label = isMe ? '★ BẠN Ở ĐÂY' : (d.id === 'info_left' ? 'INFO 1' : d.id === 'info_mid' ? 'INFO 2' : 'INFO 3');
      return `
        <g class="fp-desk-marker" data-fp-desk="${esc(d.id)}" style="cursor:pointer;" role="button" tabindex="0" aria-label="${esc(d.nameVi)}">
          <title>${esc(d.descVi)}</title>
          ${isMe ? `<circle cx="${d.x}" cy="${d.y}" r="22" fill="rgba(220, 38, 38, 0.25)" class="fp-beacon-ring"/>` : ''}
          <circle cx="${d.x}" cy="${d.y}" r="${isMe ? 11 : 7.5}" fill="${isMe ? '#DC2626' : '#0F172A'}" stroke="${isMe ? '#FDE047' : '#FFFFFF'}" stroke-width="3"/>
          <g transform="translate(${d.x}, ${d.y + (isMe ? 28 : 22)})">
            <rect x="${(-badgeW / 2).toFixed(1)}" y="-11" width="${badgeW}" height="20" rx="10" fill="${isMe ? '#991B1B' : 'rgba(15,23,42,0.85)'}" stroke="${isMe ? '#FDE047' : '#CBD5E1'}" stroke-width="1.5"/>
            <text x="0" y="3" text-anchor="middle" fill="${isMe ? '#FEF08A' : '#FFFFFF'}" font-size="${isMe ? '10.5' : '9'}" font-weight="800" font-family="-apple-system, BlinkMacSystemFont, sans-serif">${label}</text>
          </g>
        </g>
      `;
    }).join('');

    const vb = navState.vb;
    return `
      <svg id="fp-interactive-svg" viewBox="${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}"
        class="w-full h-full select-none block touch-none bg-white"
        aria-label="Bản đồ chính xác Hall A và Hall B Triển lãm Quốc phòng Quốc tế Việt Nam 2026">
        <image href="${FLOORPLAN_META.image}" x="0" y="0" width="${VIEW_W}" height="${VIEW_H}" preserveAspectRatio="xMidYMid meet"/>
        <g id="fp-booths-layer">${boothEls.join('')}</g>
        ${routeSvg}
        <g id="fp-desks-layer">${deskEls}</g>
      </svg>
    `;
  }

  // ===================== SEARCH & LIST RENDERING =====================
  function getFilteredExhibitors() {
    const qRaw = navState.searchQuery.trim();
    const q = norm(qRaw);
    const exactCode = matchBoothCode(qRaw);

    let list = FLOORPLAN_EXHIBITORS;
    if (navState.filterMode === 'A') {
      list = list.filter(e => e.booths.some(b => b.startsWith('A')));
    } else if (navState.filterMode === 'B') {
      list = list.filter(e => e.booths.some(b => b.startsWith('B')));
    } else if (navState.filterMode === 'VN') {
      list = list.filter(e => norm(e.country) === 'vietnam');
    } else if (navState.filterMode === 'INTL') {
      list = list.filter(e => norm(e.country) !== 'vietnam');
    }

    if (!q) return list;

    // Score matches: exact booth code > booth prefix > name starts with > name/country contains
    const scored = [];
    for (let i = 0; i < list.length; i++) {
      const ex = list[i];
      const nName = norm(ex.name);
      const nCountry = norm(ex.country);
      const nBooths = ex.booths.map(b => b.toLowerCase());
      let score = 0;
      if (exactCode && ex.booths.includes(exactCode)) score = 100;
      else if (nBooths.some(b => b === q)) score = 95;
      else if (nBooths.some(b => b.startsWith(q))) score = 80;
      else if (nName.startsWith(q)) score = 70;
      else if (nName.includes(q)) score = 50;
      else if (nCountry.includes(q)) score = 35;
      else if (nBooths.some(b => b.includes(q))) score = 30;
      if (score > 0) scored.push({ ex, score });
    }
    scored.sort((a, b) => b.score - a.score || a.ex.no - b.ex.no);
    return scored.map(s => s.ex);
  }

  function renderExhibitorList() {
    const listEl = document.getElementById('fp-exhibitor-list');
    const countEl = document.getElementById('fp-result-count');
    if (!listEl) return;

    const filtered = getFilteredExhibitors();
    if (countEl) {
      countEl.textContent = `${filtered.length} / ${FLOORPLAN_EXHIBITORS.length} đơn vị`;
    }

    // Also check if user typed a direct booth code that exists on the map
    const directCode = matchBoothCode(navState.searchQuery.trim());
    let directBanner = '';
    if (directCode) {
      const b = FLOORPLAN_BOOTHS[directCode];
      const exCount = (BOOTH_TO_EXHIBITORS[directCode] || []).length;
      directBanner = `
        <button type="button" data-fp-select-booth="${esc(directCode)}" class="w-full text-left p-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white shadow-sm flex items-center justify-between gap-2 transition">
          <div class="min-w-0">
            <div class="text-xs font-extrabold flex items-center gap-1.5">
              <span>🎯 Tìm đường ngay tới gian ${esc(directCode)}</span>
              <span class="px-1.5 py-0.5 rounded bg-white/20 text-[10px]">${b.hall === 'OUTDOOR' ? 'Ngoài trời' : 'Hall ' + b.hall}</span>
            </div>
            <div class="text-[11px] text-red-100 truncate mt-0.5">${exCount} đơn vị tại gian này • Chạm để vẽ đường màu đỏ</div>
          </div>
          <span class="text-xs font-bold shrink-0 px-2 py-1 rounded-lg bg-white text-red-700">Chỉ đường →</span>
        </button>
      `;
    }

    if (!filtered.length && !directBanner) {
      listEl.innerHTML = `<div class="text-center py-6 text-xs text-slate-500">Không tìm thấy đơn vị hoặc mã gian hàng khớp với “${esc(navState.searchQuery)}”. Thử gõ mã như <strong>A151</strong>, <strong>B229</strong> hoặc tên như <strong>Viettel</strong>, <strong>Airbus</strong>.</div>`;
      return;
    }

    const MAX_SHOW = 60;
    const shown = filtered.slice(0, MAX_SHOW);
    const itemsHtml = shown.map(ex => {
      const isActive = (navState.selectedExhibitor && navState.selectedExhibitor.no === ex.no)
        || (!navState.selectedExhibitor && navState.selectedBooth && ex.booths.includes(navState.selectedBooth));
      const boothPills = ex.booths.map(code => {
        const isCodeSel = navState.selectedBooth === code;
        return `<span data-fp-select-booth="${esc(code)}" data-fp-ex-no="${ex.no}" class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-extrabold transition cursor-pointer ${
          isCodeSel
            ? 'bg-red-600 text-white shadow-sm'
            : 'bg-red-50 text-red-700 border border-red-200 hover:bg-red-600 hover:text-white'
        }">${esc(code)}</span>`;
      }).join('');

      return `
        <div data-fp-select-ex="${ex.no}" role="button" tabindex="0"
          class="p-2.5 rounded-xl border transition cursor-pointer flex items-start justify-between gap-2 ${
            isActive
              ? 'bg-red-50/90 border-red-500 ring-1 ring-red-400'
              : 'bg-white border-slate-200 hover:border-red-400 hover:bg-red-50/30'
          }">
          <div class="min-w-0 flex-1">
            <div class="text-xs font-bold text-navy-900 leading-snug break-words">${esc(ex.name)}</div>
            <div class="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1.5">
              <span>${esc(ex.country)}</span>
              <span>•</span>
              <span>#${ex.no}</span>
            </div>
          </div>
          <div class="flex flex-wrap justify-end gap-1 shrink-0 max-w-[44%]">
            ${boothPills}
          </div>
        </div>
      `;
    }).join('');

    const moreNote = filtered.length > MAX_SHOW
      ? `<div class="text-center py-2 text-[11px] text-slate-500">Đang hiển thị ${MAX_SHOW}/${filtered.length} đơn vị. Gõ thêm tên hoặc mã gian hàng để lọc nhanh.</div>`
      : '';

    listEl.innerHTML = directBanner + itemsHtml + moreNote;
  }

  function renderDirectionCard() {
    const cardEl = document.getElementById('fp-route-detail');
    if (!cardEl) return;

    const desk = FLOORPLAN_DESKS[navState.activeDesk] || FLOORPLAN_DESKS.info_left;

    if (!navState.currentRoute || !navState.currentDirs) {
      cardEl.innerHTML = `
        <div class="p-3.5 rounded-xl bg-red-50/70 border border-red-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div class="text-xs text-slate-700 leading-relaxed">
            <span class="font-extrabold text-red-700">📍 Vị trí xuất phát:</span>
            <strong>${esc(desk.nameVi)}</strong> — ${esc(desk.descVi)}.
            <span class="block sm:inline text-slate-600 mt-0.5 sm:mt-0">Chạm tên đơn vị, mã gian hàng hoặc bấm trực tiếp lên bản đồ để vẽ đường màu đỏ.</span>
          </div>
        </div>
      `;
      return;
    }

    const r = navState.currentRoute;
    const d = navState.currentDirs;
    const boothExs = BOOTH_TO_EXHIBITORS[r.boothCode] || [];
    const primaryTitle = navState.selectedExhibitor
      ? navState.selectedExhibitor.name
      : (boothExs.length === 1 ? boothExs[0].name : `Gian hàng ${r.boothCode} (${boothExs.length} đơn vị)`);
    const primaryCountry = navState.selectedExhibitor
      ? navState.selectedExhibitor.country
      : (boothExs.length ? [...new Set(boothExs.map(e => e.country))].join(', ') : '');

    // Multi-booth switcher if exhibitor has >1 booth
    let multiBoothHtml = '';
    if (navState.selectedExhibitor && navState.selectedExhibitor.booths.length > 1) {
      multiBoothHtml = `
        <div class="flex flex-wrap items-center gap-1.5 pt-1">
          <span class="text-[11px] text-slate-300 font-semibold">Các gian của đơn vị:</span>
          ${navState.selectedExhibitor.booths.map(c => `
            <button type="button" data-fp-select-booth="${esc(c)}" data-fp-ex-no="${navState.selectedExhibitor.no}"
              class="px-2 py-0.5 rounded-md text-[11px] font-extrabold transition ${
                c === r.boothCode ? 'bg-red-600 text-white ring-1 ring-amber-300' : 'bg-white/15 text-slate-100 hover:bg-red-600'
              }">${esc(c)}</button>
          `).join('')}
        </div>
      `;
    }

    // Other exhibitors sharing the same booth (e.g. A151, A30, B229)
    let sharedListHtml = '';
    if (boothExs.length > 1) {
      const chips = boothExs.slice(0, 8).map(e => {
        const sel = navState.selectedExhibitor && navState.selectedExhibitor.no === e.no;
        return `<button type="button" data-fp-select-booth="${esc(r.boothCode)}" data-fp-ex-no="${e.no}" class="px-2 py-0.5 rounded-md text-[10.5px] font-semibold transition ${
          sel ? 'bg-red-600 text-white' : 'bg-white/10 hover:bg-white/20 text-slate-200'
        }">${esc(e.name)}</button>`;
      }).join('');
      const extra = boothExs.length > 8 ? `<span class="text-[10.5px] text-amber-300 font-semibold px-1">+${boothExs.length - 8} đơn vị khác</span>` : '';
      sharedListHtml = `
        <div class="text-[11px] text-slate-300 bg-white/5 rounded-lg p-2.5 border border-white/10 space-y-1.5">
          <div class="font-bold text-amber-300">Cùng gian ${esc(r.boothCode)} (${boothExs.length} đơn vị):</div>
          <div class="flex flex-wrap gap-1">${chips}${extra}</div>
        </div>
      `;
    }

    cardEl.innerHTML = `
      <div class="p-4 rounded-2xl bg-navy-900 text-white border border-red-500/50 shadow-md space-y-3">
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-1.5 mb-1">
              <span class="px-2.5 py-0.5 rounded-full bg-red-600 text-white text-xs font-extrabold tracking-wide shadow-sm">
                ${esc(r.boothCode)}
              </span>
              <span class="px-2 py-0.5 rounded-full bg-white/15 text-amber-300 text-[11px] font-bold">
                ${r.booth.hall === 'OUTDOOR' ? 'Khu Ngoài trời' : 'Hall ' + r.booth.hall}
              </span>
              <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                ~${d.meters}m • ${esc(d.timeLabelVi)}
              </span>
              ${primaryCountry ? `<span class="text-[11px] text-slate-300 font-medium">• ${esc(primaryCountry)}</span>` : ''}
            </div>
            <h4 class="font-extrabold text-sm sm:text-base text-white leading-snug">${esc(primaryTitle)}</h4>
            ${multiBoothHtml}
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button id="fp-field-display-btn" type="button" class="px-2.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center gap-1 transition">
              <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>Giơ thẻ
            </button>
            <button id="fp-speak-dir-btn" type="button" class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-navy-950 text-xs font-bold flex items-center gap-1 transition">
              <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>Đọc (EN)
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
          <div class="p-2.5 rounded-xl bg-white/10 border border-white/10 space-y-1">
            <div class="text-[10px] uppercase tracking-wider text-amber-300 font-bold">Chỉ đường Tiếng Việt (Từ ${esc(desk.nameVi)})</div>
            <ol class="list-decimal list-inside space-y-0.5 text-slate-100 leading-relaxed">
              ${d.stepsVi.map(s => `<li>${esc(s)}</li>`).join('')}
            </ol>
          </div>
          <div class="p-2.5 rounded-xl bg-white/10 border border-white/10 space-y-1">
            <div class="text-[10px] uppercase tracking-wider text-red-300 font-bold">English Directions (${esc(d.timeLabelEn)} walk)</div>
            <p class="text-slate-100 leading-relaxed font-medium">“${esc(d.summaryEn)}”</p>
          </div>
        </div>

        ${sharedListHtml}
      </div>
    `;

    if (typeof window.lucide !== 'undefined') window.lucide.createIcons();
  }

  function renderDeskPills() {
    document.querySelectorAll('.fp-desk-btn').forEach(btn => {
      const active = btn.dataset.fpSetDesk === navState.activeDesk;
      btn.className = active
        ? 'fp-desk-btn px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-extrabold bg-red-600 text-white shadow-sm transition'
        : 'fp-desk-btn px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold text-slate-600 hover:text-navy-900 transition';
    });
  }

  function renderFilterPills() {
    document.querySelectorAll('.fp-filter-btn').forEach(btn => {
      const active = btn.dataset.fpFilter === navState.filterMode;
      btn.className = active
        ? 'fp-filter-btn px-2.5 py-1 rounded-lg text-[11px] font-bold bg-navy-900 text-amber-300 transition shrink-0'
        : 'fp-filter-btn px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition shrink-0';
    });
  }

  function renderMapOnly(autoFit = false) {
    const wrap = document.getElementById('fp-svg-stage');
    if (!wrap) return;
    wrap.innerHTML = buildSvgMarkup();
    const svgEl = document.getElementById('fp-interactive-svg');
    attachPanZoom(svgEl);
    if (autoFit && navState.currentRoute) {
      fitRouteInView(svgEl, navState.currentRoute);
    }
  }

  // ===================== SELECTION ACTIONS =====================
  function selectDestination(boothCode, exhibitorObj = null, shouldAutoFit = true) {
    const normCode = matchBoothCode(boothCode) || String(boothCode || '').toUpperCase().trim();
    if (!FLOORPLAN_BOOTHS[normCode]) return false;

    let ex = exhibitorObj;
    if (!ex) {
      const list = BOOTH_TO_EXHIBITORS[normCode] || [];
      if (list.length === 1) ex = list[0];
    }

    navState.selectedBooth = normCode;
    navState.selectedExhibitor = ex;

    // Highlight primary booth (and sibling booths if exhibitor has multiple)
    const hl = new Set([normCode]);
    if (FLOORPLAN_BOOTHS[normCode].aliasOf) hl.add(FLOORPLAN_BOOTHS[normCode].aliasOf);
    if (ex && Array.isArray(ex.booths)) {
      ex.booths.forEach(c => {
        if (FLOORPLAN_BOOTHS[c]) {
          hl.add(c);
          if (FLOORPLAN_BOOTHS[c].aliasOf) hl.add(FLOORPLAN_BOOTHS[c].aliasOf);
        }
      });
    }
    navState.highlightBooths = Array.from(hl);

    const route = findRoute(navState.activeDesk, normCode);
    navState.currentRoute = route;
    navState.currentDirs = route ? buildDirections(route, ex) : null;

    renderMapOnly(shouldAutoFit);
    renderDirectionCard();
    renderExhibitorList();
    return true;
  }

  function selectExhibitor(exhibitorNo) {
    const ex = FLOORPLAN_EXHIBITORS.find(e => e.no === Number(exhibitorNo));
    if (!ex || !ex.booths.length) return false;

    // Pick the closest indoor booth from the active desk (fallback to first booth)
    let bestCode = ex.booths[0];
    let bestDist = Infinity;
    ex.booths.forEach(code => {
      const b = FLOORPLAN_BOOTHS[code];
      if (!b) return;
      const r = findRoute(navState.activeDesk, code);
      if (r) {
        const penalty = b.outdoor ? 100000 : 0;
        if (r.distanceSvg + penalty < bestDist) {
          bestDist = r.distanceSvg + penalty;
          bestCode = code;
        }
      }
    });

    return selectDestination(bestCode, ex, true);
  }

  function clearRoute() {
    navState.selectedBooth = null;
    navState.highlightBooths = [];
    navState.selectedExhibitor = null;
    navState.currentRoute = null;
    navState.currentDirs = null;
    navState.vb = { x: 0, y: 0, w: VIEW_W, h: VIEW_H };
    renderMapOnly(false);
    renderDirectionCard();
    renderExhibitorList();
  }

  function setDesk(deskId) {
    if (!FLOORPLAN_DESKS[deskId]) return;
    navState.activeDesk = deskId;
    renderDeskPills();
    if (navState.selectedBooth) {
      selectDestination(navState.selectedBooth, navState.selectedExhibitor, true);
    } else {
      renderMapOnly(false);
      renderDirectionCard();
    }
  }

  // ===================== PAN & PINCH-TO-ZOOM (iOS + DESKTOP) =====================
  function attachPanZoom(svgEl) {
    if (!svgEl) return;
    let isPanning = false;
    let movedDist = 0;
    let startClientX = 0;
    let startClientY = 0;
    let startVb = null;

    // Multi-touch pinch state
    let pinchStartDist = 0;
    let pinchStartVb = null;
    let pinchCenterFrac = { x: 0.5, y: 0.5 };

    svgEl.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch') return; // Handled cleanly by touch events for pinch support
      if (e.button !== 0) return;
      isPanning = true;
      movedDist = 0;
      startClientX = e.clientX;
      startClientY = e.clientY;
      startVb = { ...navState.vb };
      try { svgEl.setPointerCapture(e.pointerId); } catch (_) {}
    });

    svgEl.addEventListener('pointermove', e => {
      if (!isPanning || e.pointerType === 'touch') return;
      const rect = svgEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dx = e.clientX - startClientX;
      const dy = e.clientY - startClientY;
      movedDist = Math.hypot(dx, dy);
      if (movedDist < 3) return;
      const scaleX = startVb.w / rect.width;
      const scaleY = startVb.h / rect.height;
      applyViewBox(svgEl, {
        x: startVb.x - dx * scaleX,
        y: startVb.y - dy * scaleY,
        w: startVb.w,
        h: startVb.h
      });
    });

    svgEl.addEventListener('pointerup', e => {
      if (e.pointerType === 'touch') return;
      if (isPanning && movedDist < 6) {
        handleSvgTap(e.target);
      }
      isPanning = false;
    });

    svgEl.addEventListener('pointercancel', () => { isPanning = false; });

    // Mouse wheel zoom
    svgEl.addEventListener('wheel', e => {
      e.preventDefault();
      const rect = svgEl.getBoundingClientRect();
      const fx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const fy = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      const factor = e.deltaY > 0 ? 1.18 : 0.85;
      zoomBy(svgEl, factor, fx, fy);
    }, { passive: false });

    // Touch pan + 2-finger pinch zoom (iOS Safari native feel)
    svgEl.addEventListener('touchstart', e => {
      if (e.touches.length === 1) {
        isPanning = true;
        movedDist = 0;
        startClientX = e.touches[0].clientX;
        startClientY = e.touches[0].clientY;
        startVb = { ...navState.vb };
      } else if (e.touches.length === 2) {
        isPanning = false;
        const t0 = e.touches[0], t1 = e.touches[1];
        pinchStartDist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
        pinchStartVb = { ...navState.vb };
        const rect = svgEl.getBoundingClientRect();
        const midX = (t0.clientX + t1.clientX) / 2;
        const midY = (t0.clientY + t1.clientY) / 2;
        pinchCenterFrac = {
          x: Math.max(0, Math.min(1, (midX - rect.left) / rect.width)),
          y: Math.max(0, Math.min(1, (midY - rect.top) / rect.height))
        };
      }
    }, { passive: true });

    svgEl.addEventListener('touchmove', e => {
      if (e.touches.length === 1 && isPanning && startVb) {
        const dx = e.touches[0].clientX - startClientX;
        const dy = e.touches[0].clientY - startClientY;
        movedDist = Math.hypot(dx, dy);
        if (movedDist > 4) {
          e.preventDefault();
          const rect = svgEl.getBoundingClientRect();
          const scaleX = startVb.w / rect.width;
          const scaleY = startVb.h / rect.height;
          applyViewBox(svgEl, {
            x: startVb.x - dx * scaleX,
            y: startVb.y - dy * scaleY,
            w: startVb.w,
            h: startVb.h
          });
        }
      } else if (e.touches.length === 2 && pinchStartDist > 10 && pinchStartVb) {
        e.preventDefault();
        const t0 = e.touches[0], t1 = e.touches[1];
        const curDist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
        const factor = pinchStartDist / Math.max(10, curDist);
        const newW = pinchStartVb.w * factor;
        const newH = newW * (VIEW_H / VIEW_W);
        const anchorX = pinchStartVb.x + pinchStartVb.w * pinchCenterFrac.x;
        const anchorY = pinchStartVb.y + pinchStartVb.h * pinchCenterFrac.y;
        applyViewBox(svgEl, {
          x: anchorX - newW * pinchCenterFrac.x,
          y: anchorY - newH * pinchCenterFrac.y,
          w: newW,
          h: newH
        });
      }
    }, { passive: false });

    svgEl.addEventListener('touchend', e => {
      if (isPanning && movedDist < 8 && e.changedTouches.length === 1) {
        e.preventDefault();
        const el = document.elementFromPoint(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
        handleSvgTap(el);
      }
      if (e.touches.length === 0) {
        isPanning = false;
        pinchStartDist = 0;
      }
    }, { passive: false });
  }

  let lastSvgTapTs = 0;
  function handleSvgTap(targetEl) {
    const now = Date.now();
    if (now - lastSvgTapTs < 180) return;
    lastSvgTapTs = now;
    if (!targetEl || !targetEl.closest) return;
    const deskHit = targetEl.closest('[data-fp-desk]');
    if (deskHit) {
      setDesk(deskHit.dataset.fpDesk);
      return;
    }
    const boothHit = targetEl.closest('[data-fp-booth]');
    if (boothHit) {
      selectDestination(boothHit.dataset.fpBooth, null, true);
    }
  }

  // ===================== INITIALIZATION & EVENT BINDING =====================
  function initFloorplanNav() {
    const root = document.getElementById('floorplan-nav-card');
    if (!root) return;

    // Render quick pick chips
    const qpWrap = document.getElementById('fp-quick-picks');
    if (qpWrap) {
      qpWrap.innerHTML = QUICK_PICKS.map(q => `
        <button type="button" data-fp-select-booth="${esc(q.code)}"
          class="px-2.5 py-1 rounded-full bg-red-50 hover:bg-red-600 text-red-700 hover:text-white border border-red-200 text-[11px] font-bold transition shrink-0">
          ${esc(q.label)}
        </button>
      `).join('');
    }

    // Bind search input
    const searchInput = document.getElementById('fp-search-input');
    const clearSearchBtn = document.getElementById('fp-search-clear');
    let searchTimer = null;
    if (searchInput) {
      searchInput.addEventListener('input', e => {
        navState.searchQuery = e.target.value;
        if (clearSearchBtn) clearSearchBtn.classList.toggle('hidden', !navState.searchQuery);
        clearTimeout(searchTimer);
        searchTimer = setTimeout(renderExhibitorList, 100);
      });
      searchInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const direct = matchBoothCode(navState.searchQuery.trim());
          if (direct) {
            selectDestination(direct, null, true);
          } else {
            const first = getFilteredExhibitors()[0];
            if (first) selectExhibitor(first.no);
          }
        }
      });
    }
    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', () => {
        navState.searchQuery = '';
        if (searchInput) { searchInput.value = ''; searchInput.focus(); }
        clearSearchBtn.classList.add('hidden');
        renderExhibitorList();
      });
    }

    // Delegated clicks inside floorplan-nav-card
    root.addEventListener('click', e => {
      const deskBtn = e.target.closest('[data-fp-set-desk]');
      if (deskBtn) { setDesk(deskBtn.dataset.fpSetDesk); return; }

      const filterBtn = e.target.closest('[data-fp-filter]');
      if (filterBtn) {
        navState.filterMode = filterBtn.dataset.fpFilter;
        renderFilterPills();
        renderExhibitorList();
        return;
      }

      const boothBtn = e.target.closest('[data-fp-select-booth]');
      if (boothBtn) {
        const exNo = boothBtn.dataset.fpExNo ? Number(boothBtn.dataset.fpExNo) : null;
        const exObj = exNo ? FLOORPLAN_EXHIBITORS.find(x => x.no === exNo) : null;
        selectDestination(boothBtn.dataset.fpSelectBooth, exObj, true);
        // Smoothly bring map into view on mobile
        const stage = document.getElementById('fp-map-container');
        if (stage && window.innerWidth < 1024) {
          stage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        return;
      }

      const exBtn = e.target.closest('[data-fp-select-ex]');
      if (exBtn) {
        selectExhibitor(Number(exBtn.dataset.fpSelectEx));
        const stage = document.getElementById('fp-map-container');
        if (stage && window.innerWidth < 1024) {
          stage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        return;
      }

      if (e.target.closest('#fp-zoom-in-btn')) {
        zoomBy(document.getElementById('fp-interactive-svg'), 0.72);
        return;
      }
      if (e.target.closest('#fp-zoom-out-btn')) {
        zoomBy(document.getElementById('fp-interactive-svg'), 1.38);
        return;
      }
      if (e.target.closest('#fp-fit-route-btn')) {
        const svgEl = document.getElementById('fp-interactive-svg');
        if (navState.currentRoute) fitRouteInView(svgEl, navState.currentRoute);
        else resetFullView(svgEl);
        return;
      }
      if (e.target.closest('#fp-reset-view-btn')) {
        resetFullView(document.getElementById('fp-interactive-svg'));
        return;
      }
      if (e.target.closest('#fp-clear-route-btn')) {
        clearRoute();
        return;
      }
      if (e.target.closest('#fp-fullscreen-btn')) {
        const container = document.getElementById('fp-map-container');
        if (container) {
          navState.isFullscreen = !navState.isFullscreen;
          container.classList.toggle('fp-is-fullscreen', navState.isFullscreen);
          document.body.style.overflow = navState.isFullscreen ? 'hidden' : '';
          const lbl = document.getElementById('fp-fullscreen-label');
          if (lbl) lbl.textContent = navState.isFullscreen ? 'Thu gọn' : 'Phóng to';
        }
        return;
      }
      if (e.target.closest('#fp-speak-dir-btn')) {
        if (navState.currentDirs && typeof window.speakText === 'function') {
          window.speakText(navState.currentDirs.summaryEn);
        }
        return;
      }
      if (e.target.closest('#fp-field-display-btn')) {
        if (navState.currentDirs && navState.currentRoute && typeof window.openFieldDisplay === 'function') {
          const title = navState.selectedExhibitor
            ? `${navState.selectedBooth} — ${navState.selectedExhibitor.name}`
            : `Booth ${navState.selectedBooth}`;
          window.openFieldDisplay(
            navState.currentDirs.summaryEn,
            `${title} • ~${navState.currentDirs.meters}m (${navState.currentDirs.timeLabelVi})`,
            `${navState.currentRoute.desk.nameEn} • VN Defence Expo 2026`
          );
        }
        return;
      }
    });

    // Keyboard accessibility (Enter / Space on exhibitor cards, SVG booths, and desks)
    root.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const target = e.target;
      if (!target || target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;
      const deskHit = target.closest('[data-fp-desk]');
      if (deskHit) { e.preventDefault(); setDesk(deskHit.dataset.fpDesk); return; }
      const boothHit = target.closest('[data-fp-booth]');
      if (boothHit) { e.preventDefault(); selectDestination(boothHit.dataset.fpBooth, null, true); return; }
      const exHit = target.closest('[data-fp-select-ex]');
      if (exHit && !target.closest('button')) { e.preventDefault(); selectExhibitor(Number(exHit.dataset.fpSelectEx)); }
    });

    // ESC exits fullscreen map
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && navState.isFullscreen) {
        navState.isFullscreen = false;
        document.body.style.overflow = '';
        const container = document.getElementById('fp-map-container');
        if (container) container.classList.remove('fp-is-fullscreen');
        const lbl = document.getElementById('fp-fullscreen-label');
        if (lbl) lbl.textContent = 'Phóng to';
      }
    });

    // Initial render
    renderDeskPills();
    renderFilterPills();
    renderMapOnly(false);
    renderDirectionCard();
    renderExhibitorList();
  }

  // Expose public API for Global Search / external hooks
  window.FloorplanNav = {
    init: initFloorplanNav,
    selectBooth: (code, exNo = null) => {
      const exObj = exNo ? FLOORPLAN_EXHIBITORS.find(x => x.no === Number(exNo)) : null;
      return selectDestination(code, exObj, true);
    },
    selectExhibitor,
    setDesk,
    clearRoute,
    findRoute,
    searchExhibitors: (rawQuery, limit = 8) => {
      const q = norm(rawQuery);
      if (!q) return [];
      const exactCode = matchBoothCode(rawQuery);
      const out = [];
      for (let i = 0; i < FLOORPLAN_EXHIBITORS.length; i++) {
        const ex = FLOORPLAN_EXHIBITORS[i];
        const nName = norm(ex.name);
        const nCountry = norm(ex.country);
        const nBooths = ex.booths.map(b => b.toLowerCase());
        let score = 0;
        if (exactCode && ex.booths.includes(exactCode)) score = 100;
        else if (nBooths.some(b => b === q)) score = 95;
        else if (nBooths.some(b => b.startsWith(q))) score = 80;
        else if (nName.startsWith(q)) score = 70;
        else if (nName.includes(q)) score = 50;
        else if (nCountry.includes(q)) score = 35;
        if (score > 0) out.push({ ex, score });
      }
      out.sort((a, b) => b.score - a.score || a.ex.no - b.ex.no);
      return out.slice(0, limit).map(x => x.ex);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFloorplanNav);
  } else {
    initFloorplanNav();
  }
})();
