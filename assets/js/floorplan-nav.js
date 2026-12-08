/* ==========================================================================
 * VIETNAM INTERNATIONAL DEFENCE EXPO 2026 — EXACT FLOOR PLAN NAVIGATION ENGINE (v14)
 * Features:
 * - Official Hall A & Hall B floor plan (369 exhibitors, 185 booths, 37 countries)
 * - 8 Real-world Amenities & Outdoor Exits (WC, Main Gates, Networking, Conference, Warehouse)
 * - 6 Defence Sector Filters (UAV, Radar/EW, Naval, Cyber/AI, Land/Armor, Aerospace/Missile)
 * - Turn-penalized Dijkstra shortest straight-corridor red routing
 * - Per-desk deep-link sharing (#map&desk=info_left|info_mid|info_right)
 * - Offline Canvas Route Snapshot Card for visitors to photograph / AirDrop
 * - Screen Wake Lock toggle for iPhone 13 Pro Max peak-hour desk duty
 * ========================================================================== */
(function () {
  'use strict';

  if (typeof FLOORPLAN_META === 'undefined' || typeof FLOORPLAN_BOOTHS === 'undefined') {
    return;
  }

  const VIEW_W = FLOORPLAN_META.width;   // 2600
  const VIEW_H = FLOORPLAN_META.height;  // 785
  const PX_PER_M = FLOORPLAN_META.pxPerMeter || 6.31;

  // Complete 37-country metadata (Flag + Vietnamese name + search aliases)
  const COUNTRY_META = {
    'Vietnam':      { flag: '🇻🇳', vi: 'Việt Nam',     aliases: 'viet nam vn' },
    'Czech':        { flag: '🇨🇿', vi: 'Séc',          aliases: 'cong hoa sec czechia' },
    'Russia':       { flag: '🇷🇺', vi: 'Nga',          aliases: 'lien bang nga russian' },
    'France':       { flag: '🇫🇷', vi: 'Pháp',         aliases: 'phap french' },
    'USA':          { flag: '🇺🇸', vi: 'Mỹ',           aliases: 'hoa ky my america united states us' },
    'Japan':        { flag: '🇯🇵', vi: 'Nhật Bản',     aliases: 'nhat ban japanese' },
    'Italy':        { flag: '🇮🇹', vi: 'Ý',            aliases: 'y italia italian' },
    'South Korea':  { flag: '🇰🇷', vi: 'Hàn Quốc',     aliases: 'han quoc korea korean' },
    'Turkiye':      { flag: '🇹🇷', vi: 'Thổ Nhĩ Kỳ',   aliases: 'tho nhi ky turkey turkish' },
    'Singapore':    { flag: '🇸🇬', vi: 'Singapore',    aliases: 'sing' },
    'UK':           { flag: '🇬🇧', vi: 'Anh',          aliases: 'vuong quoc anh england britain british' },
    'Poland':       { flag: '🇵🇱', vi: 'Ba Lan',       aliases: 'ba lan polish' },
    'Canada':       { flag: '🇨🇦', vi: 'Canada',       aliases: 'ca na da canadian' },
    'India':        { flag: '🇮🇳', vi: 'Ấn Độ',        aliases: 'an do indian' },
    'Israel':       { flag: '🇮🇱', vi: 'Israel',       aliases: 'ixraen israeli' },
    'Spain':        { flag: '🇪🇸', vi: 'Tây Ban Nha',  aliases: 'tay ban nha spanish' },
    'Germany':      { flag: '🇩🇪', vi: 'Đức',          aliases: 'duc german' },
    'Slovakia':     { flag: '🇸🇰', vi: 'Slovakia',     aliases: 'slovak' },
    'Belarus':      { flag: '🇧🇾', vi: 'Belarus',      aliases: 'be la rut' },
    'Bulgaria':     { flag: '🇧🇬', vi: 'Bulgaria',     aliases: 'bun ga ri' },
    'Brazil':       { flag: '🇧🇷', vi: 'Brazil',       aliases: 'bra xin' },
    'China':        { flag: '🇨🇳', vi: 'Trung Quốc',   aliases: 'trung quoc chinese' },
    'Campuchia':    { flag: '🇰🇭', vi: 'Campuchia',    aliases: 'cambodia' },
    'Malaysia':     { flag: '🇲🇾', vi: 'Malaysia',     aliases: 'ma lai xi a' },
    'Austria':      { flag: '🇦🇹', vi: 'Áo',           aliases: 'ao austrian' },
    'Croatia':      { flag: '🇭🇷', vi: 'Croatia',      aliases: 'croat' },
    'Belgium':      { flag: '🇧🇪', vi: 'Bỉ',           aliases: 'bi belgian' },
    'Pakistan':     { flag: '🇵🇰', vi: 'Pakistan',     aliases: 'pa ki xtan' },
    'Finland':      { flag: '🇫🇮', vi: 'Phần Lan',     aliases: 'phan lan finnish' },
    'UAE':          { flag: '🇦🇪', vi: 'UAE',          aliases: 'tieu vuong quoc a rap emirates' },
    'Denmark':      { flag: '🇩🇰', vi: 'Đan Mạch',     aliases: 'dan mach danish' },
    'Australia':    { flag: '🇦🇺', vi: 'Úc',           aliases: 'uc australian' },
    'Iran':         { flag: '🇮🇷', vi: 'Iran',         aliases: 'i ran iranian' },
    'Myanmar':      { flag: '🇲🇲', vi: 'Myanmar',      aliases: 'mien dien' },
    'Nigeria':      { flag: '🇳🇬', vi: 'Nigeria',      aliases: 'ni ge ri a' },
    'Sweden':       { flag: '🇸🇪', vi: 'Thụy Điển',    aliases: 'thuy dien swedish' },
    'Netherlands':  { flag: '🇳🇱', vi: 'Hà Lan',       aliases: 'ha lan dutch holland' }
  };

  // Real-world amenities & outdoor exits mapped to exact corridor nodes
  const AMENITIES = {
    'WC-A': {
      code: 'WC-A', label: '🚻 WC Tây (Hall A)', short: 'WC Tây', hall: 'A',
      x: 96, y: 55, node: 1, ex: 101.9, ey: 59.5,
      noteVi: 'Nhà vệ sinh phía Tây (góc trên trái ngoài cửa Hall A, cạnh A05/A19)',
      noteEn: 'West Restrooms (just outside the top-left exit of Hall A, near A05/A19)'
    },
    'WC-B': {
      code: 'WC-B', label: '🚻 WC Đông (Hall B)', short: 'WC Đông', hall: 'B',
      x: 2255, y: 48, node: 563, ex: 2181.9, ey: 70.6,
      noteVi: 'Nhà vệ sinh phía Đông (góc trên phải Hall B, cạnh Kho Triển lãm)',
      noteEn: 'East Restrooms (top-right side of Hall B, next to Exhibits Warehouse)'
    },
    'OUTDOOR': {
      code: 'OUTDOOR', label: '✈️ Khu Ngoài trời (NT)', short: 'Ngoài trời', hall: 'OUTDOOR',
      x: 96, y: 306, node: 9, ex: 101.9, ey: 306.3,
      noteVi: 'Cổng Tây Hall A — Lối ra Khu trưng bày tĩnh Ngoài trời (Máy bay, Pháo PTH-01, NT09, NT10)',
      noteEn: 'West Main Entrance — Exit to Outdoor Static Display (Aircraft, PTH-01, NT09, NT10)'
    },
    'GATE-MAIN': {
      code: 'GATE-MAIN', label: '🚪 Cửa chính Hall A', short: 'Cửa chính A', hall: 'A',
      x: 945, y: 318, node: 136, ex: 866.1, ey: 306.3,
      noteVi: 'Cổng chính Sảnh Hall A (ngay phía trước gian A151 Bộ Quốc phòng)',
      noteEn: 'Hall A Central Main Entrance (directly in front of Booth A151 Vietnam MND)'
    },
    'GATE-B': {
      code: 'GATE-B', label: '🚪 Cổng Hall B', short: 'Cổng Hall B', hall: 'B',
      x: 1538, y: 420, node: 213, ex: 1542.6, ey: 414.9,
      noteVi: 'Cổng vào khu Hall B (cạnh gian B151 Leonardo & B157 Larsen & Toubro)',
      noteEn: 'Hall B West Entrance (near Booth B151 Leonardo & B157 Larsen & Toubro)'
    },
    'NETWORKING': {
      code: 'NETWORKING', label: '🤝 Khu Networking', short: 'Networking', hall: 'B',
      x: 1650, y: 602, node: 291, ex: 1656.6, ey: 598.2,
      noteVi: 'Khu Giao thương Networking & Truyền thông (phía Nam Hall B, dưới B169–B217)',
      noteEn: 'B2B Networking & Media Zone (south side of Hall B, below B169–B217)'
    },
    'CONFERENCE': {
      code: 'CONFERENCE', label: '🎤 Phòng Hội thảo', short: 'Hội thảo', hall: 'B',
      x: 2080, y: 602, node: 508, ex: 2075.5, ey: 598.2,
      noteVi: 'Khu Phòng Hội thảo & Lễ tân VIP (hành lang phía Nam Hall B)',
      noteEn: 'Conference Rooms & VIP Reception (south corridor of Hall B)'
    },
    'WAREHOUSE': {
      code: 'WAREHOUSE', label: '📦 Kho Triển lãm', short: 'Kho hàng', hall: 'B',
      x: 2255, y: 295, node: 594, ex: 2247.7, ey: 306.3,
      noteVi: 'Khu Kho Triển lãm (Exhibits Warehouse) — phía Đông Bắc Hall B',
      noteEn: 'Exhibits Warehouse — northeast side of Hall B'
    }
  };

  // 6 Defence Sector Categories (matched dynamically across all 369 exhibitors)
  const SECTORS = [
    { id: 'all',      label: '🏷️ Tất cả lĩnh vực', keywords: [] },
    { id: 'uav',      label: '🛸 UAV / Drone',      keywords: ['uav', 'drone', 'unmanned', 'aerial', 'aerosense', 'robotics', 'argosdyne', 'shield ai', 'delair', 'quantum-systems', 'terra drone', 'kawa', 'appollo', 'anduril'] },
    { id: 'radar',    label: '📡 Radar / EW / Quang', keywords: ['radar', 'radwar', 'optics', 'optik', 'opto', 'electronic', 'sensor', 'sonar', 'safran', 'thales', 'elbit', 'aselsan', 'rohde', 'echodyne', 'satlantis', 'iceye', 'teledyne', 'newcon', 'greenoptics', 'i3systems', 'belomo', 'meteksan'] },
    { id: 'naval',    label: '⚓ Hải quân / Tàu',   keywords: ['ship', 'marine', 'maritime', 'naval', 'fincantieri', 'sillinger', 'ba son', 'hong ha', 'song thu', 'zvyozdochka', 'sevmash', 'rubin', 'nevskoe', 'malachite', 'oceanpribor', 'osi maritime', 'zodiac', 'delta marine', 'seaowl', 'teksea'] },
    { id: 'cyber',    label: '🛡️ Mạng / AI / C2',   keywords: ['cyber', 'security', 'c6isr', 'viettel', 'communication', 'telecom', 'network', 'software', 'plath', 'havelsan', 'indra', 'l3harris', 'crestron', 'kramer', 'soti', 'icomteck', 'police', 'public security', 'mobifone'] },
    { id: 'land',     label: '🛡️ Lục quân / Vũ khí', keywords: ['armor', 'armored', 'weapon', 'artillery', 'munition', 'explosive', 'chemical', 'ballistic', 'kalashnikov', 'taurus', 'colt cz', 'zbrojovka', 'iwi', 'arsenal', 'knds', 'rosomak', 'huta', 'mesko', 'sarsilmaz', 'st engineering', 'norinco', 'mke', 'gaet', 'excalibur', 'fabryka broni', 'instalaza', 'belma'] },
    { id: 'aero',     label: '✈️ Hàng không / Tên lửa', keywords: ['aero', 'airbus', 'aviation', 'aircraft', 'lockheed', 'pratt', 'bell textron', 'leonardo', 'rolls-royce', 'turkish aerospace', 'rtx', 'honeywell', 'almaz', 'missile', 'brahmos', 'roketsan', 'bae', 'textron'] }
  ];

  function getExhibitorSectors(ex) {
    const hay = `${ex.name} ${ex.booths.join(' ')}`.toLowerCase();
    const matched = [];
    SECTORS.forEach(s => {
      if (s.id === 'all') return;
      if (s.keywords.some(kw => hay.includes(kw))) matched.push(s.id);
    });
    return matched;
  }

  function getCountryMeta(countryKey) {
    return COUNTRY_META[countryKey] || { flag: '🏳️', vi: countryKey, aliases: '' };
  }

  const BOOTH_TO_EXHIBITORS = {};
  const COUNTRY_COUNTS = {};
  const COUNTRY_BOOTHS = {};
  const SECTOR_BOOTHS = {};

  FLOORPLAN_EXHIBITORS.forEach(ex => {
    ex._sectors = getExhibitorSectors(ex);
    COUNTRY_COUNTS[ex.country] = (COUNTRY_COUNTS[ex.country] || 0) + 1;
    if (!COUNTRY_BOOTHS[ex.country]) COUNTRY_BOOTHS[ex.country] = new Set();
    ex.booths.forEach(code => {
      if (!BOOTH_TO_EXHIBITORS[code]) BOOTH_TO_EXHIBITORS[code] = [];
      BOOTH_TO_EXHIBITORS[code].push(ex);
      COUNTRY_BOOTHS[ex.country].add(code);
      if (FLOORPLAN_BOOTHS[code] && FLOORPLAN_BOOTHS[code].aliasOf) {
        COUNTRY_BOOTHS[ex.country].add(FLOORPLAN_BOOTHS[code].aliasOf);
      }
      ex._sectors.forEach(sid => {
        if (!SECTOR_BOOTHS[sid]) SECTOR_BOOTHS[sid] = new Set();
        SECTOR_BOOTHS[sid].add(code);
        if (FLOORPLAN_BOOTHS[code] && FLOORPLAN_BOOTHS[code].aliasOf) {
          SECTOR_BOOTHS[sid].add(FLOORPLAN_BOOTHS[code].aliasOf);
        }
      });
    });
  });

  const SORTED_COUNTRIES = Object.keys(COUNTRY_COUNTS).sort(
    (a, b) => COUNTRY_COUNTS[b] - COUNTRY_COUNTS[a] || a.localeCompare(b)
  );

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

  function matchBoothCode(queryRaw) {
    const q = String(queryRaw || '').toUpperCase().replace(/\s+/g, '');
    if (FLOORPLAN_BOOTHS[q] || AMENITIES[q]) return q;
    const m = q.match(/^([AB])(\d)$/);
    if (m) {
      const padded = m[1] + '0' + m[2];
      if (FLOORPLAN_BOOTHS[padded]) return padded;
    }
    return null;
  }

  // ===================== DIJKSTRA PATHFINDING ENGINE (WITH TURN PENALTY) =====================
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

    const TURN_PENALTY = 24.0;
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

  function simplifyPolyline(pts) {
    if (pts.length <= 2) return pts.slice();
    const out = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
      const a = out[out.length - 1];
      const b = pts[i];
      const c = pts[i + 1];
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1.5) continue;
      const dx1 = b[0] - a[0], dy1 = b[1] - a[1];
      const dx2 = c[0] - b[0], dy2 = c[1] - b[1];
      const len1 = Math.hypot(dx1, dy1);
      const len2 = Math.hypot(dx2, dy2);
      if (len1 < 0.1 || len2 < 0.1) continue;
      const dot = (dx1 * dx2 + dy1 * dy2) / (len1 * len2);
      if (dot > 0.99) continue;
      out.push(b);
    }
    const last = pts[pts.length - 1];
    if (Math.hypot(last[0] - out[out.length - 1][0], last[1] - out[out.length - 1][1]) >= 1.0) {
      out.push(last);
    }
    return out;
  }

  function findRoute(deskId, targetCode) {
    const desk = FLOORPLAN_DESKS[deskId] || FLOORPLAN_DESKS.info_left;
    const amenity = AMENITIES[targetCode] || null;
    const booth = FLOORPLAN_BOOTHS[targetCode] || (amenity ? {
      x: amenity.x - 16, y: amenity.y - 16, w: 32, h: 32,
      hall: amenity.hall, node: amenity.node, ex: amenity.ex, ey: amenity.ey,
      outdoor: amenity.hall === 'OUTDOOR', isAmenity: true, amenity
    } : null);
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

    const pts = [[desk.x, desk.y]];
    rawPts.forEach(p => pts.push(p));
    pts.push([booth.ex, booth.ey]);

    const cleanPts = simplifyPolyline(pts);

    let totalSvg = 0;
    for (let i = 0; i < cleanPts.length - 1; i++) {
      totalSvg += Math.hypot(cleanPts[i + 1][0] - cleanPts[i][0], cleanPts[i + 1][1] - cleanPts[i][1]);
    }
    const meters = Math.max(2, Math.round(totalSvg / PX_PER_M));
    const walkSec = Math.max(5, Math.round(meters / 1.2));

    return { desk, boothCode: targetCode, booth, amenity, points: cleanPts, distanceSvg: totalSvg, meters, walkSec };
  }

  // ===================== BILINGUAL TURN-BY-TURN DIRECTIONS =====================
  function buildDirections(route, selectedExhibitor) {
    const { desk, boothCode, booth, amenity, points, meters, walkSec } = route;
    const targetLabel = amenity
      ? amenity.label
      : (selectedExhibitor ? `${boothCode} (${selectedExhibitor.name})` : `Gian hàng ${boothCode}`);
    const targetLabelEn = amenity
      ? amenity.noteEn
      : (selectedExhibitor ? `Booth ${boothCode} (${selectedExhibitor.name})` : `Booth ${boothCode}`);

    const stepsVi = [];
    const stepsEn = [];

    const segs = [];
    for (let i = 0; i < points.length - 1; i++) {
      const dx = points[i + 1][0] - points[i][0];
      const dy = points[i + 1][1] - points[i][1];
      const len = Math.hypot(dx, dy);
      if (len < 8) continue;
      segs.push({ dx, dy, len, m: Math.max(2, Math.round(len / PX_PER_M)), x1: points[i][0], y1: points[i][1], x2: points[i + 1][0], y2: points[i + 1][1] });
    }

    let arrivalSideVi = '';
    let arrivalSideEn = '';
    if (segs.length >= 2 && segs[segs.length - 1].len < 18) {
      const lastSeg = segs.pop();
      const prevSeg = segs[segs.length - 1];
      const cross = prevSeg.dx * lastSeg.dy - prevSeg.dy * lastSeg.dx;
      if (Math.abs(cross) > 1) {
        arrivalSideVi = cross > 0 ? ' (nằm bên tay phải)' : ' (nằm bên tay trái)';
        arrivalSideEn = cross > 0 ? ' (on your right)' : ' (on your left)';
      }
    }

    let crossedToHallB = false;
    const HALL_AB_X = 1525;

    if (!segs.length) {
      stepsVi.push(`Từ ${desk.nameVi}, vị trí đích nằm ngay sát cạnh quầy (chỉ vài bước chân).`);
      stepsEn.push(`From the ${desk.nameEn}, the destination is right next to the desk just a few steps away.`);
    }

    segs.forEach((seg, idx) => {
      const crossingAB = !crossedToHallB && seg.x1 < HALL_AB_X && seg.x2 >= HALL_AB_X;
      if (crossingAB) crossedToHallB = true;

      if (idx === 0) {
        let dirVi = 'đi thẳng vào hành lang';
        let dirEn = 'walk straight into the aisle';
        if (Math.abs(seg.dx) >= Math.abs(seg.dy)) {
          dirVi = seg.dx > 0 ? 'đi về phía bên phải theo hành lang chính' : 'đi về phía bên trái theo hành lang chính';
          dirEn = seg.dx > 0 ? 'walk right along the main corridor' : 'walk left along the main corridor';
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
        const cross = prev.dx * seg.dy - prev.dy * seg.dx;
        const turnVi = cross > 0 ? 'Rẽ phải' : 'Rẽ trái';
        const turnEn = cross > 0 ? 'Turn right' : 'Turn left';
        const hallNoteVi = crossingAB ? ' để sang khu Hall B' : '';
        const hallNoteEn = crossingAB ? ' to enter Hall B' : '';
        stepsVi.push(`${turnVi}${hallNoteVi}, đi thẳng khoảng ${seg.m}m.`);
        stepsEn.push(`${turnEn}${hallNoteEn} and continue straight for ${seg.m} meters.`);
      }
    });

    if (amenity) {
      stepsVi.push(`Tới đích: ${amenity.noteVi}${arrivalSideVi}.`);
      stepsEn.push(`Arrive at ${amenity.noteEn}${arrivalSideEn}.`);
    } else if (booth.outdoor) {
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

    return { stepsVi, stepsEn, summaryVi: stepsVi.join(' '), summaryEn: stepsEn.join(' '), meters, timeLabelVi, timeLabelEn };
  }

  // ===================== STATE & WAKE LOCK CONTROLLER =====================
  const navState = {
    activeDesk: 'info_left',
    searchQuery: '',
    hallFilter: 'all',
    countryFilter: 'all',
    sectorFilter: 'all',
    selectedBooth: null,
    highlightBooths: [],
    selectedExhibitor: null,
    currentRoute: null,
    currentDirs: null,
    vb: { x: 0, y: 0, w: VIEW_W, h: VIEW_H },
    isFullscreen: false,
    recentBooths: [],
    wakeLockEnabled: false,
    wakeLockSentinel: null,
    mobileListOpen: false
  };

  function setMobileListOpen(isOpen) {
    navState.mobileListOpen = !!isOpen;
    const drawer = document.getElementById('fp-results-drawer');
    const toggleBtn = document.getElementById('fp-toggle-list-btn');
    if (drawer) {
      drawer.classList.toggle('hidden', !navState.mobileListOpen);
    }
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', navState.mobileListOpen ? 'true' : 'false');
      toggleBtn.className = navState.mobileListOpen
        ? 'lg:hidden min-h-[44px] px-3 py-2 rounded-xl bg-red-600 text-white text-xs font-extrabold shadow-sm flex items-center gap-1.5 shrink-0 transition'
        : 'lg:hidden min-h-[44px] px-3 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-amber-300 text-xs font-extrabold shadow-sm flex items-center gap-1.5 shrink-0 transition';
    }
  }

  const RECENT_STORAGE_KEY = 'vn_defence_2026_fp_recent_v1';
  const HOT_SHORTCUTS = [
    { code: 'A151', label: '🇻🇳 A151 Bộ QP' },
    { code: 'A231', label: '📡 A231 Viettel' },
    { code: 'B229', label: '🛡️ B229 Bộ CA' },
    { code: 'A169', label: '🇷🇺 A169 Nga' },
    { code: 'A72',  label: '🇺🇸 A72 Lockheed' },
    { code: 'A91',  label: '🇫🇷 A91 Airbus' },
    { code: 'A30',  label: '🇯🇵 A30 Nhật Bản' }
  ];
  const AMENITY_SHORTCUTS = ['WC-A', 'WC-B', 'OUTDOOR', 'GATE-MAIN', 'NETWORKING', 'CONFERENCE'];

  function loadRecentBooths() {
    try {
      const raw = localStorage.getItem(RECENT_STORAGE_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) navState.recentBooths = arr.filter(c => FLOORPLAN_BOOTHS[c] || AMENITIES[c]).slice(0, 5);
      }
    } catch (_) {}
  }

  function pushRecentBooth(code) {
    if (!FLOORPLAN_BOOTHS[code] && !AMENITIES[code]) return;
    navState.recentBooths = [code, ...navState.recentBooths.filter(c => c !== code)].slice(0, 5);
    try { localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(navState.recentBooths)); } catch (_) {}
  }

  // Wake Lock API (keeps iPhone 13 Pro Max awake during rush-hour desk duty)
  async function toggleWakeLock() {
    const btn = document.getElementById('fp-wakelock-btn');
    if (navState.wakeLockEnabled) {
      navState.wakeLockEnabled = false;
      if (navState.wakeLockSentinel) {
        try { await navState.wakeLockSentinel.release(); } catch (_) {}
        navState.wakeLockSentinel = null;
      }
      renderWakeLockBtn();
      if (typeof window.showToast === 'function') window.showToast('Đã tắt chế độ giữ sáng màn hình.');
      return;
    }
    if (!navigator.wakeLock || typeof navigator.wakeLock.request !== 'function') {
      if (typeof window.showToast === 'function') window.showToast('Trình duyệt không hỗ trợ Wake Lock (hãy chỉnh Auto-Lock trên iOS).', 'warn');
      return;
    }
    try {
      navState.wakeLockSentinel = await navigator.wakeLock.request('screen');
      navState.wakeLockEnabled = true;
      navState.wakeLockSentinel.addEventListener('release', () => {
        navState.wakeLockSentinel = null;
      });
      renderWakeLockBtn();
      if (typeof window.showToast === 'function') window.showToast('Đã bật Giữ sáng màn hình khi trực quầy!', 'success');
    } catch (_) {
      navState.wakeLockEnabled = false;
      renderWakeLockBtn();
      if (typeof window.showToast === 'function') window.showToast('Không thể bật giữ sáng ở chế độ tiết kiệm pin.', 'warn');
    }
  }

  function renderWakeLockBtn() {
    const btn = document.getElementById('fp-wakelock-btn');
    if (!btn) return;
    btn.className = navState.wakeLockEnabled
      ? 'min-h-[32px] px-2.5 py-1 rounded-lg bg-emerald-500 text-white text-xs font-extrabold transition shrink-0 flex items-center gap-1 shadow-sm'
      : 'min-h-[32px] px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-slate-200 text-xs font-bold transition shrink-0 flex items-center gap-1';
    btn.innerHTML = navState.wakeLockEnabled ? '<span>☀️ Đang sáng</span>' : '<span>🌙 Giữ sáng</span>';
  }

  document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState === 'visible' && navState.wakeLockEnabled && !navState.wakeLockSentinel && navigator.wakeLock) {
      try { navState.wakeLockSentinel = await navigator.wakeLock.request('screen'); } catch (_) {}
    }
  });

  // ===================== VIEWBOX & PAN-ZOOM =====================
  function clampViewBox(vb) {
    const minW = 360;
    const maxW = VIEW_W;
    const w = Math.max(minW, Math.min(maxW, vb.w));
    const h = w * (VIEW_H / VIEW_W);
    const padX = 40;
    const padY = 25;
    return {
      x: Math.max(-padX, Math.min(VIEW_W - w + padX, vb.x)),
      y: Math.max(-padY, Math.min(VIEW_H - h + padY, vb.y)),
      w, h
    };
  }

  function applyViewBox(svgEl, vb) {
    if (!svgEl) return;
    const c = clampViewBox(vb);
    navState.vb = c;
    svgEl.setAttribute('viewBox', `${c.x.toFixed(1)} ${c.y.toFixed(1)} ${c.w.toFixed(1)} ${c.h.toFixed(1)}`);
  }

  function fitPointsBox(svgEl, points, extraPadX = 140, extraPadY = 80) {
    if (!svgEl || !points.length) return;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    points.forEach(([x, y]) => {
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    });
    const padX = Math.max(extraPadX, (maxX - minX) * 0.22);
    const padY = Math.max(extraPadY, (maxY - minY) * 0.28);
    let rw = (maxX - minX) + padX * 2;
    let rh = (maxY - minY) + padY * 2;
    const aspect = VIEW_W / VIEW_H;
    if (rw / rh < aspect) rw = rh * aspect;
    else rh = rw / aspect;
    applyViewBox(svgEl, { x: (minX + maxX) / 2 - rw / 2, y: (minY + maxY) / 2 - rh / 2, w: rw, h: rh });
  }

  function fitRouteInView(svgEl, route) {
    if (!svgEl || !route) return;
    const pts = route.points.slice();
    navState.highlightBooths.forEach(code => {
      const b = FLOORPLAN_BOOTHS[code];
      if (!b || b.outdoor) return;
      pts.push([b.x, b.y], [b.x + b.w, b.y + b.h]);
    });
    fitPointsBox(svgEl, pts, 120, 70);
  }

  function fitBoothSetInView(svgEl, codes) {
    if (!svgEl || !codes || !codes.size) return;
    const pts = [];
    codes.forEach(code => {
      const b = FLOORPLAN_BOOTHS[code];
      if (!b || b.outdoor) return;
      pts.push([b.x, b.y], [b.x + b.w, b.y + b.h]);
    });
    fitPointsBox(svgEl, pts, 160, 90);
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
    applyViewBox(svgEl, { x: anchorX - newW * centerFracX, y: anchorY - newH * centerFracY, w: newW, h: newH });
  }

  // ===================== SVG MAP RENDERING =====================
  function buildSvgMarkup() {
    const boothEls = [];
    const seenPrimary = new Set();
    const countrySet = (navState.countryFilter !== 'all' && COUNTRY_BOOTHS[navState.countryFilter])
      ? COUNTRY_BOOTHS[navState.countryFilter] : null;
    const sectorSet = (navState.sectorFilter !== 'all' && SECTOR_BOOTHS[navState.sectorFilter])
      ? SECTOR_BOOTHS[navState.sectorFilter] : null;

    let filterBoothSet = null;
    if (countrySet && sectorSet) {
      filterBoothSet = new Set([...countrySet].filter(c => sectorSet.has(c)));
    } else if (countrySet) {
      filterBoothSet = countrySet;
    } else if (sectorSet) {
      filterBoothSet = sectorSet;
    }

    const primaryCode = navState.selectedBooth && FLOORPLAN_BOOTHS[navState.selectedBooth] && FLOORPLAN_BOOTHS[navState.selectedBooth].aliasOf
      ? FLOORPLAN_BOOTHS[navState.selectedBooth].aliasOf
      : navState.selectedBooth;

    Object.keys(FLOORPLAN_BOOTHS).forEach(code => {
      const b = FLOORPLAN_BOOTHS[code];
      if (b.outdoor || b.aliasOf) return;
      const key = `${b.x},${b.y},${b.w},${b.h}`;
      if (seenPrimary.has(key)) return;
      seenPrimary.add(key);

      const isTarget = navState.highlightBooths.includes(code);
      const isPrimary = primaryCode === code;
      const isFilterMatch = !isTarget && filterBoothSet && filterBoothSet.has(code);

      const exList = BOOTH_TO_EXHIBITORS[code] || [];
      const titleTxt = exList.length
        ? `${code} — ${exList.slice(0, 3).map(e => e.name).join(', ')}${exList.length > 3 ? ` (+${exList.length - 3})` : ''}`
        : code;

      const fillCol = isTarget
        ? 'rgba(220, 38, 38, 0.30)'
        : (isFilterMatch ? 'rgba(245, 158, 11, 0.28)' : 'transparent');
      const strokeCol = isPrimary
        ? '#DC2626'
        : (isTarget ? '#EF4444' : (isFilterMatch ? '#D97706' : 'transparent'));
      const strokeW = isPrimary ? '4.5' : (isTarget ? '3' : (isFilterMatch ? '2.5' : '0'));

      boothEls.push(`
        <g class="fp-booth-hit ${isTarget ? 'is-target' : ''} ${isFilterMatch ? 'is-country-match' : ''}" data-fp-booth="${esc(code)}" role="button" tabindex="0" aria-label="${esc(titleTxt)}">
          <title>${esc(titleTxt)}</title>
          <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="2"
            fill="${fillCol}" stroke="${strokeCol}" stroke-width="${strokeW}"
            class="${isPrimary ? 'fp-target-pulse' : ''}"/>
        </g>
      `);
    });

    // Amenity clickable pins on the map (subtle blue/teal markers)
    const amenityPins = Object.values(AMENITIES).map(am => {
      const isSel = navState.selectedBooth === am.code;
      return `
        <g data-fp-amenity="${esc(am.code)}" style="cursor:pointer;" role="button" tabindex="0" aria-label="${esc(am.label)}">
          <title>${esc(am.noteVi)}</title>
          <circle cx="${am.x}" cy="${am.y}" r="${isSel ? 14 : 10}" fill="${isSel ? '#DC2626' : 'rgba(14, 116, 144, 0.90)'}" stroke="#FFFFFF" stroke-width="2.5"/>
          <text x="${am.x}" y="${am.y + 3.5}" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="800">${esc(am.short.slice(0, 2).toUpperCase() === 'WC' ? 'WC' : (am.code === 'OUTDOOR' ? 'NT' : (am.code.startsWith('GATE') ? 'C' : '★')))}</text>
        </g>
      `;
    }).join('');

    // Red route path
    let routeSvg = '';
    if (navState.currentRoute && navState.currentRoute.points.length >= 2) {
      const ptsStr = navState.currentRoute.points.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      const endPt = navState.currentRoute.points[navState.currentRoute.points.length - 1];
      const b = navState.currentRoute.booth;
      const pinX = (b.outdoor || b.isAmenity) ? endPt[0] : (b.x + b.w / 2);
      const pinY = (b.outdoor || b.isAmenity) ? endPt[1] : (b.y + b.h / 2);
      const labelTxt = navState.currentRoute.amenity ? navState.currentRoute.amenity.short : navState.selectedBooth;
      const pillW = Math.max(58, labelTxt.length * 11 + 22);
      const badgeX = Math.max(pillW / 2 + 8, Math.min(VIEW_W - pillW / 2 - 8, pinX));
      const badgeY = pinY < 56 ? (pinY + 34) : (pinY - 26);

      routeSvg = `
        <g class="fp-route-layer" pointer-events="none">
          <polyline points="${ptsStr}" fill="none" stroke="rgba(220, 38, 38, 0.28)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="${ptsStr}" fill="none" stroke="#DC2626" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="${ptsStr}" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="10 14" class="fp-route-flow"/>
          <circle cx="${pinX.toFixed(1)}" cy="${pinY.toFixed(1)}" r="16" fill="rgba(220, 38, 38, 0.28)" class="fp-beacon-ring"/>
          <circle cx="${pinX.toFixed(1)}" cy="${pinY.toFixed(1)}" r="8.5" fill="#DC2626" stroke="#FFFFFF" stroke-width="3"/>
          <g transform="translate(${badgeX.toFixed(1)}, ${badgeY.toFixed(1)})">
            <rect x="${(-pillW / 2).toFixed(1)}" y="-18" width="${pillW}" height="24" rx="12" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.5"/>
            <text x="0" y="-1.5" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="800" font-family="-apple-system, BlinkMacSystemFont, sans-serif">${esc(labelTxt)}</text>
          </g>
        </g>
      `;
    }

    // 3 Information Desk markers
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
        <g id="fp-amenities-layer">${amenityPins}</g>
        ${routeSvg}
        <g id="fp-desks-layer">${deskEls}</g>
      </svg>
    `;
  }

  // ===================== SNAPSHOT CARD (CANVAS PNG FOR VISITOR PHOTO / AIRDROP) =====================
  function openSnapshotModal() {
    const modal = document.getElementById('fp-snapshot-modal');
    const canvas = document.getElementById('fp-snapshot-canvas');
    if (!modal || !canvas || !navState.currentRoute || !navState.currentDirs) return;

    const r = navState.currentRoute;
    const d = navState.currentDirs;
    const targetTitle = r.amenity
      ? r.amenity.label
      : (navState.selectedExhibitor ? `${r.boothCode} — ${navState.selectedExhibitor.name}` : `Booth ${r.boothCode}`);

    const W = 1080, H = 760;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Background card
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, W, H);

    // Header band
    ctx.fillStyle = '#991B1B';
    ctx.fillRect(0, 0, W, 86);
    ctx.fillStyle = '#FBBF24';
    ctx.fillRect(0, 86, W, 4);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 28px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(`🗺️ ${targetTitle}`.slice(0, 56), 28, 42);
    ctx.fillStyle = '#FDE68A';
    ctx.font = '600 18px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(`From: ${r.desk.nameEn}  •  ~${d.meters}m (${d.timeLabelEn} walk)`, 28, 72);

    // Map viewport box
    const mapX = 28, mapY = 108, mapW = W - 56, mapH = 380;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(mapX, mapY, mapW, mapH);

    // Compute exact aspect-locked crop box within [0..VIEW_W, 0..VIEW_H] so image & polyline align 1:1 without distortion
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    r.points.forEach(([x, y]) => {
      if (x < minX) minX = x; if (y < minY) minY = y;
      if (x > maxX) maxX = x; if (y > maxY) maxY = y;
    });
    const padX = Math.max(130, (maxX - minX) * 0.2);
    const padY = Math.max(80, (maxY - minY) * 0.25);
    // Fit route tightly without ever clipping start/end or stretching aspect ratio (letterbox cleanly if ultra-wide)
    const needW = Math.min(VIEW_W, (maxX - minX) + padX * 2);
    const needH = Math.min(VIEW_H, (maxY - minY) + padY * 2);
    const boxAspect = mapW / mapH;
    let sw = needW;
    let sh = needH;
    if (sw / sh < boxAspect) {
      sw = Math.min(VIEW_W, sh * boxAspect);
    } else {
      sh = Math.min(VIEW_H, sw / boxAspect);
    }
    const sx = Math.max(0, Math.min(VIEW_W - sw, (minX + maxX) / 2 - sw / 2));
    const sy = Math.max(0, Math.min(VIEW_H - sh, (minY + maxY) / 2 - sh / 2));
    const scaleFit = Math.min(mapW / sw, mapH / sh);
    const drawW = sw * scaleFit;
    const drawH = sh * scaleFit;
    const drawX = mapX + (mapW - drawW) / 2;
    const drawY = mapY + (mapH - drawH) / 2;
    const toCx = x => drawX + ((x - sx) / sw) * drawW;
    const toCy = y => drawY + ((y - sy) / sh) * drawH;

    const drawOverlay = () => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(mapX, mapY, mapW, mapH);
      ctx.clip();

      ctx.strokeStyle = 'rgba(220, 38, 38, 0.28)';
      ctx.lineWidth = 16;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      r.points.forEach((p, idx) => idx === 0 ? ctx.moveTo(toCx(p[0]), toCy(p[1])) : ctx.lineTo(toCx(p[0]), toCy(p[1])));
      ctx.stroke();

      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 7;
      ctx.beginPath();
      r.points.forEach((p, idx) => idx === 0 ? ctx.moveTo(toCx(p[0]), toCy(p[1])) : ctx.lineTo(toCx(p[0]), toCy(p[1])));
      ctx.stroke();

      const startP = r.points[0];
      const endP = r.points[r.points.length - 1];
      ctx.fillStyle = '#0F172A';
      ctx.beginPath(); ctx.arc(toCx(startP[0]), toCy(startP[1]), 10, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FBBF24'; ctx.lineWidth = 3; ctx.stroke();

      ctx.fillStyle = '#DC2626';
      ctx.beginPath(); ctx.arc(toCx(endP[0]), toCy(endP[1]), 11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#1E293B';
      ctx.fillRect(28, 504, W - 56, 228);

      const wrapText = (txt, x, y, maxW, lineH, maxLines) => {
        const words = txt.split(' ');
        let line = '';
        let cy = y;
        let count = 0;
        for (let i = 0; i < words.length; i++) {
          const test = line ? line + ' ' + words[i] : words[i];
          if (ctx.measureText(test).width > maxW && line) {
            ctx.fillText(line, x, cy);
            cy += lineH;
            line = words[i];
            count++;
            if (count >= maxLines) return;
          } else {
            line = test;
          }
        }
        if (line && count < maxLines) ctx.fillText(line, x, cy);
      };

      ctx.fillStyle = '#FBBF24';
      ctx.font = 'bold 18px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText('DIRECTIONS (ENGLISH):', 46, 534);
      ctx.fillStyle = '#F8FAFC';
      ctx.font = '500 18px -apple-system, BlinkMacSystemFont, sans-serif';
      wrapText(d.summaryEn, 46, 562, W - 92, 24, 3);

      ctx.fillStyle = '#FCA5A5';
      ctx.font = 'bold 17px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText('HƯỚNG DẪN (TIẾNG VIỆT):', 46, 650);
      ctx.fillStyle = '#CBD5E1';
      ctx.font = '500 17px -apple-system, BlinkMacSystemFont, sans-serif';
      wrapText(d.summaryVi, 46, 676, W - 92, 23, 2);
    };

    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, sx, sy, sw, sh, drawX, drawY, drawW, drawH);
      drawOverlay();
    };
    img.onerror = drawOverlay;
    img.src = FLOORPLAN_META.image;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeSnapshotModal() {
    const modal = document.getElementById('fp-snapshot-modal');
    if (modal) modal.classList.add('hidden');
    if (!navState.isFullscreen) document.body.style.overflow = '';
  }

  function shareOrDownloadSnapshot() {
    const canvas = document.getElementById('fp-snapshot-canvas');
    if (!canvas) return;
    const filename = `VNDE2026-Route-${navState.selectedBooth || 'Map'}.png`;
    if (canvas.toBlob) {
      try {
      canvas.toBlob(async blob => {
        if (!blob) return;
        const file = typeof File === 'function' ? new File([blob], filename, { type: 'image/png' }) : null;
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({ files: [file], title: `Vietnam Defence Expo 2026 — ${navState.selectedBooth}` });
            return;
          } catch (_) {}
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }, 'image/png');
      } catch (_) {
        if (typeof window.showToast === 'function') window.showToast('Hãy chụp màn hình thẻ này hoặc mở qua HTTPS để tải ảnh PNG.', 'warn');
      }
    }
  }

  // ===================== FILTERING & UI RENDERING =====================
  function getFilteredExhibitors() {
    const qRaw = navState.searchQuery.trim();
    const q = norm(qRaw);
    const exactCode = matchBoothCode(qRaw);

    let list = FLOORPLAN_EXHIBITORS;
    if (navState.countryFilter !== 'all') {
      list = list.filter(e => e.country === navState.countryFilter);
    }
    if (navState.sectorFilter !== 'all') {
      list = list.filter(e => e._sectors && e._sectors.includes(navState.sectorFilter));
    }
    if (navState.hallFilter === 'A') {
      list = list.filter(e => e.booths.some(b => b.startsWith('A')));
    } else if (navState.hallFilter === 'B') {
      list = list.filter(e => e.booths.some(b => b.startsWith('B')));
    }

    if (!q) return list;

    const scored = [];
    for (let i = 0; i < list.length; i++) {
      const ex = list[i];
      const cm = getCountryMeta(ex.country);
      const nName = norm(ex.name);
      const nCountry = norm(`${ex.country} ${cm.vi} ${cm.aliases}`);
      const nBooths = ex.booths.map(b => b.toLowerCase());
      let score = 0;
      if (exactCode && ex.booths.includes(exactCode)) score = 100;
      else if (nBooths.some(b => b === q)) score = 95;
      else if (nBooths.some(b => b.startsWith(q))) score = 80;
      else if (nName.startsWith(q)) score = 70;
      else if (nName.includes(q)) score = 50;
      else if (nCountry.includes(q)) score = 38;
      else if (nBooths.some(b => b.includes(q))) score = 30;
      if (score > 0) scored.push({ ex, score });
    }
    scored.sort((a, b) => b.score - a.score || a.ex.no - b.ex.no);
    return scored.map(s => s.ex);
  }

  function renderCountryControls() {
    const selEl = document.getElementById('fp-country-select');
    if (selEl) {
      if (!selEl.dataset.populated) {
        const opts = [`<option value="all">🌍 Tất cả 37 quốc gia (${FLOORPLAN_EXHIBITORS.length})</option>`];
        SORTED_COUNTRIES.forEach(c => {
          const m = getCountryMeta(c);
          opts.push(`<option value="${esc(c)}">${m.flag} ${esc(m.vi)} — ${esc(c)} (${COUNTRY_COUNTS[c]})</option>`);
        });
        selEl.innerHTML = opts.join('');
        selEl.dataset.populated = '1';
      }
      selEl.value = navState.countryFilter;
    }

    const secSelEl = document.getElementById('fp-sector-select');
    if (secSelEl) {
      if (!secSelEl.dataset.populated) {
        secSelEl.innerHTML = SECTORS.map(s => `<option value="${esc(s.id)}">${esc(s.label)}</option>`).join('');
        secSelEl.dataset.populated = '1';
      }
      secSelEl.value = navState.sectorFilter;
    }

    const pillsEl = document.getElementById('fp-country-pills');
    if (pillsEl) {
      const topList = SORTED_COUNTRIES.slice(0, 14);
      if (navState.countryFilter !== 'all' && !topList.includes(navState.countryFilter)) {
        topList.unshift(navState.countryFilter);
      }
      const allBtn = `
        <button type="button" data-fp-country="all" class="fp-country-pill shrink-0 px-3 py-2 rounded-full text-xs font-bold transition flex items-center gap-1.5 ${
          navState.countryFilter === 'all'
            ? 'bg-red-600 text-white shadow-sm ring-1 ring-red-500'
            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
        }"><span>🌍</span><span>Tất cả</span><span class="opacity-75 text-[11px]">${FLOORPLAN_EXHIBITORS.length}</span></button>
      `;
      const countryBtns = topList.map(c => {
        const m = getCountryMeta(c);
        const active = navState.countryFilter === c;
        return `
          <button type="button" data-fp-country="${esc(c)}" class="fp-country-pill shrink-0 px-3 py-2 rounded-full text-xs font-bold transition flex items-center gap-1.5 ${
            active
              ? 'bg-red-600 text-white shadow-sm ring-1 ring-red-500'
              : 'bg-white text-slate-800 hover:border-red-400 border border-slate-200'
          }"><span>${m.flag}</span><span>${esc(m.vi)}</span><span class="opacity-75 text-[11px]">(${COUNTRY_COUNTS[c]})</span></button>
        `;
      }).join('');
      pillsEl.innerHTML = allBtn + countryBtns;
    }

    const activeStrip = document.getElementById('fp-active-filter-bar');
    if (activeStrip) {
      const hasFilter = navState.countryFilter !== 'all' || navState.sectorFilter !== 'all' || navState.hallFilter !== 'all' || !!navState.searchQuery.trim();
      if (!hasFilter) {
        activeStrip.classList.add('hidden');
        activeStrip.innerHTML = '';
      } else {
        activeStrip.classList.remove('hidden');
        const tags = [];
        if (navState.countryFilter !== 'all') {
          const m = getCountryMeta(navState.countryFilter);
          tags.push(`<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">${m.flag} ${esc(m.vi)}</span>`);
        }
        if (navState.sectorFilter !== 'all') {
          const s = SECTORS.find(x => x.id === navState.sectorFilter);
          if (s) tags.push(`<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold">${esc(s.label)}</span>`);
        }
        if (navState.hallFilter !== 'all') {
          tags.push(`<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-navy-900 text-amber-300 text-xs font-bold">Hall ${esc(navState.hallFilter)}</span>`);
        }
        activeStrip.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-amber-50/80 border border-amber-200">
            <div class="flex flex-wrap items-center gap-1.5">${tags.join('')}</div>
            <button id="fp-reset-filters-btn" type="button" class="px-3 py-1.5 rounded-lg bg-white hover:bg-red-50 text-red-700 border border-red-200 text-xs font-bold transition shrink-0">✕ Bỏ lọc</button>
          </div>
        `;
      }
    }
  }

  function renderShortcutsBar() {
    const bar = document.getElementById('fp-shortcuts-bar');
    if (!bar) return;
    const recentHtml = navState.recentBooths.map(c => {
      const active = navState.selectedBooth === c;
      const lbl = AMENITIES[c] ? AMENITIES[c].short : c;
      return `<button type="button" data-fp-select-booth="${esc(c)}" class="shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold transition flex items-center gap-1 ${
        active ? 'bg-red-600 text-white shadow-sm' : 'bg-amber-100 text-amber-900 hover:bg-amber-200 border border-amber-200'
      }"><span>🕒</span><span>${esc(lbl)}</span></button>`;
    }).join('');
    const amenityHtml = AMENITY_SHORTCUTS.map(code => {
      const am = AMENITIES[code];
      const active = navState.selectedBooth === code;
      return `<button type="button" data-fp-select-booth="${esc(code)}" class="shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition ${
        active ? 'bg-red-600 text-white shadow-sm' : 'bg-cyan-50 text-cyan-800 hover:bg-cyan-100 border border-cyan-200'
      }">${esc(am.label)}</button>`;
    }).join('');
    const hotHtml = HOT_SHORTCUTS.map(h => {
      const active = navState.selectedBooth === h.code;
      return `<button type="button" data-fp-select-booth="${esc(h.code)}" class="shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition ${
        active ? 'bg-red-600 text-white shadow-sm' : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
      }">${esc(h.label)}</button>`;
    }).join('');
    bar.innerHTML = `<span class="text-[11px] font-extrabold text-slate-500 shrink-0">⚡ Lối tắt:</span>${recentHtml}${amenityHtml}${hotHtml}`;
  }

  function renderMapStatusBar() {
    const statusEl = document.getElementById('fp-map-status-text');
    if (!statusEl) return;
    const desk = FLOORPLAN_DESKS[navState.activeDesk] || FLOORPLAN_DESKS.info_left;
    if (navState.currentRoute && navState.currentDirs) {
      const lbl = navState.currentRoute.amenity ? navState.currentRoute.amenity.short : navState.selectedBooth;
      statusEl.innerHTML = `
        <span class="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shrink-0"></span>
        <span class="truncate font-extrabold text-white">${esc(lbl)}</span>
        <span class="text-amber-300 font-bold shrink-0">• ~${navState.currentDirs.meters}m (${esc(navState.currentDirs.timeLabelVi)})</span>
      `;
    } else if (navState.countryFilter !== 'all' || navState.sectorFilter !== 'all') {
      statusEl.innerHTML = `
        <span class="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0"></span>
        <span class="truncate font-bold text-amber-200">Đang tô vàng các gian phù hợp — chạm để vẽ đường đỏ</span>
      `;
    } else {
      statusEl.innerHTML = `
        <span class="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0"></span>
        <span class="truncate text-slate-200 font-semibold">Từ <strong class="text-amber-300">${esc(desk.shortVi)}</strong> • Chạm gian bất kỳ</span>
      `;
    }
  }

  function renderExhibitorList() {
    const listEl = document.getElementById('fp-exhibitor-list');
    const countEl = document.getElementById('fp-result-count');
    if (!listEl) return;

    const filtered = getFilteredExhibitors();
    if (countEl) countEl.textContent = `${filtered.length} / ${FLOORPLAN_EXHIBITORS.length}`;
    const toggleLbl = document.getElementById('fp-toggle-list-label');
    if (toggleLbl) toggleLbl.textContent = String(filtered.length);

    const directCode = matchBoothCode(navState.searchQuery.trim());
    let directBanner = '';
    if (directCode) {
      const am = AMENITIES[directCode];
      const b = FLOORPLAN_BOOTHS[directCode];
      const exCount = (BOOTH_TO_EXHIBITORS[directCode] || []).length;
      directBanner = `
        <button type="button" data-fp-select-booth="${esc(directCode)}" class="w-full text-left p-3 rounded-xl bg-red-600 hover:bg-red-700 text-white shadow-sm flex items-center justify-between gap-2 transition min-h-[48px]">
          <div class="min-w-0">
            <div class="text-xs sm:text-sm font-extrabold flex items-center gap-1.5">
              <span>🎯 Tìm đường ngay tới ${esc(am ? am.label : 'gian ' + directCode)}</span>
              <span class="px-1.5 py-0.5 rounded bg-white/20 text-[10px]">${(b && b.hall === 'OUTDOOR') || (am && am.hall === 'OUTDOOR') ? 'Ngoài trời' : 'Hall ' + (am ? am.hall : b.hall)}</span>
            </div>
            <div class="text-[11px] text-red-100 truncate mt-0.5">${am ? am.noteVi : exCount + ' đơn vị tại gian này • Chạm để vẽ đường đỏ'}</div>
          </div>
          <span class="text-xs font-extrabold shrink-0 px-2.5 py-1.5 rounded-lg bg-white text-red-700">Chỉ đường →</span>
        </button>
      `;
    }

    if (!filtered.length && !directBanner) {
      listEl.innerHTML = `<div class="text-center py-6 text-xs text-slate-500">Không tìm thấy đơn vị khớp bộ lọc. Thử bấm <strong>✕ Bỏ lọc</strong> hoặc gõ mã gian (VD: <strong>A151</strong>, <strong>B229</strong>).</div>`;
      return;
    }

    const MAX_SHOW = 70;
    const shown = filtered.slice(0, MAX_SHOW);
    const itemsHtml = shown.map(ex => {
      const cm = getCountryMeta(ex.country);
      const isActive = (navState.selectedExhibitor && navState.selectedExhibitor.no === ex.no)
        || (!navState.selectedExhibitor && navState.selectedBooth && ex.booths.includes(navState.selectedBooth));
      const boothPills = ex.booths.map(code => {
        const isCodeSel = navState.selectedBooth === code;
        return `<span data-fp-select-booth="${esc(code)}" data-fp-ex-no="${ex.no}" class="inline-flex items-center justify-center min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-extrabold transition cursor-pointer ${
          isCodeSel ? 'bg-red-600 text-white shadow-sm' : 'bg-red-50 text-red-700 border border-red-200 hover:bg-red-600 hover:text-white'
        }">${esc(code)}</span>`;
      }).join('');

      return `
        <div data-fp-select-ex="${ex.no}" role="button" tabindex="0"
          class="p-3 rounded-xl border transition cursor-pointer flex items-center justify-between gap-2.5 min-h-[54px] ${
            isActive ? 'bg-red-50/90 border-red-500 ring-1 ring-red-400' : 'bg-white border-slate-200 hover:border-red-400 hover:bg-red-50/30'
          }">
          <div class="min-w-0 flex-1">
            <div class="text-xs sm:text-[13px] font-bold text-navy-900 leading-snug break-words">${esc(ex.name)}</div>
            <div class="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1.5">
              <span>${cm.flag} ${esc(cm.vi)}</span>
              <span class="opacity-60">•</span>
              <span class="opacity-80">${esc(ex.country)}</span>
            </div>
          </div>
          <div class="flex flex-wrap justify-end gap-1 shrink-0 max-w-[42%]">
            ${boothPills}
          </div>
        </div>
      `;
    }).join('');

    const moreNote = filtered.length > MAX_SHOW
      ? `<div class="text-center py-2.5 text-xs text-slate-500">Đang hiển thị ${MAX_SHOW}/${filtered.length} đơn vị. Chọn quốc gia/lĩnh vực hoặc gõ tên để thu gọn.</div>`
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
            <span class="font-extrabold text-red-700">📍 Xuất phát:</span>
            <strong>${esc(desk.nameVi)}</strong>.
            <span class="text-slate-600">Chọn quốc gia, lĩnh vực, tiện ích (WC/Ngoài trời) hoặc chạm gian hàng để vẽ đường màu đỏ.</span>
          </div>
        </div>
      `;
      return;
    }

    const r = navState.currentRoute;
    const d = navState.currentDirs;
    const boothExs = BOOTH_TO_EXHIBITORS[r.boothCode] || [];
    const primaryTitle = r.amenity
      ? r.amenity.label
      : (navState.selectedExhibitor
          ? navState.selectedExhibitor.name
          : (boothExs.length === 1 ? boothExs[0].name : `Gian hàng ${r.boothCode} (${boothExs.length} đơn vị)`));
    const primaryCountryKey = navState.selectedExhibitor
      ? navState.selectedExhibitor.country
      : (boothExs.length ? boothExs[0].country : '');
    const primaryCm = (!r.amenity && primaryCountryKey) ? getCountryMeta(primaryCountryKey) : null;

    let multiBoothHtml = '';
    if (navState.selectedExhibitor && navState.selectedExhibitor.booths.length > 1) {
      multiBoothHtml = `
        <div class="flex flex-wrap items-center gap-1.5 pt-1">
          <span class="text-[11px] text-slate-300 font-semibold">Các gian của đơn vị:</span>
          ${navState.selectedExhibitor.booths.map(c => `
            <button type="button" data-fp-select-booth="${esc(c)}" data-fp-ex-no="${navState.selectedExhibitor.no}"
              class="px-2.5 py-1 rounded-lg text-xs font-extrabold transition ${
                c === r.boothCode ? 'bg-red-600 text-white ring-1 ring-amber-300' : 'bg-white/15 text-slate-100 hover:bg-red-600'
              }">${esc(c)}</button>
          `).join('')}
        </div>
      `;
    }

    let sharedListHtml = '';
    if (boothExs.length > 1) {
      const chips = boothExs.slice(0, 8).map(e => {
        const sel = navState.selectedExhibitor && navState.selectedExhibitor.no === e.no;
        return `<button type="button" data-fp-select-booth="${esc(r.boothCode)}" data-fp-ex-no="${e.no}" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
          sel ? 'bg-red-600 text-white' : 'bg-white/10 hover:bg-white/20 text-slate-200'
        }">${esc(e.name)}</button>`;
      }).join('');
      const extra = boothExs.length > 8 ? `<span class="text-[11px] text-amber-300 font-semibold px-1">+${boothExs.length - 8} đơn vị khác</span>` : '';
      sharedListHtml = `
        <div class="text-[11px] text-slate-300 bg-white/5 rounded-xl p-2.5 border border-white/10 space-y-1.5">
          <div class="font-bold text-amber-300">Cùng gian ${esc(r.boothCode)} (${boothExs.length} đơn vị):</div>
          <div class="flex flex-wrap gap-1.5">${chips}${extra}</div>
        </div>
      `;
    }

    cardEl.innerHTML = `
      <div class="p-4 rounded-2xl bg-navy-900 text-white border border-red-500/50 shadow-md space-y-3">
        <div class="flex flex-wrap items-start justify-between gap-2.5">
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-1.5 mb-1.5">
              <span class="px-2.5 py-0.5 rounded-full bg-red-600 text-white text-xs font-extrabold tracking-wide shadow-sm">
                ${esc(r.amenity ? r.amenity.short : r.boothCode)}
              </span>
              <span class="px-2 py-0.5 rounded-full bg-white/15 text-amber-300 text-[11px] font-bold">
                ${r.booth.hall === 'OUTDOOR' ? 'Ngoài trời' : 'Hall ' + r.booth.hall}
              </span>
              <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                ~${d.meters}m • ${esc(d.timeLabelVi)}
              </span>
              ${primaryCm ? `<span class="text-xs text-slate-200 font-semibold">${primaryCm.flag} ${esc(primaryCm.vi)}</span>` : ''}
            </div>
            <h4 class="font-extrabold text-sm sm:text-base text-white leading-snug">${esc(primaryTitle)}</h4>
            ${multiBoothHtml}
          </div>
          <div class="grid grid-cols-3 sm:flex items-center gap-1.5 shrink-0 w-full sm:w-auto">
            <button id="fp-snapshot-btn" type="button" class="justify-center min-h-[40px] px-2.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1 transition">
              <span>📸</span><span>Khách chụp</span>
            </button>
            <button id="fp-field-display-btn" type="button" class="justify-center min-h-[40px] px-2.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center gap-1 transition">
              <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i><span>Giơ thẻ</span>
            </button>
            <button id="fp-speak-dir-btn" type="button" class="justify-center min-h-[40px] px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-navy-950 text-xs font-extrabold flex items-center gap-1 transition">
              <i data-lucide="volume-2" class="w-3.5 h-3.5"></i><span>Đọc (EN)</span>
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
          <div class="p-3 rounded-xl bg-white/10 border border-white/10 space-y-1">
            <div class="text-[10px] uppercase tracking-wider text-amber-300 font-bold">Chỉ đường Tiếng Việt (${esc(desk.shortVi)})</div>
            <ol class="list-decimal list-inside space-y-1 text-slate-100 leading-relaxed">
              ${d.stepsVi.map(s => `<li>${esc(s)}</li>`).join('')}
            </ol>
          </div>
          <div class="p-3 rounded-xl bg-white/10 border border-white/10 space-y-1">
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
        ? 'fp-desk-btn flex-1 sm:flex-none min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-extrabold bg-red-600 text-white shadow-sm transition text-center'
        : 'fp-desk-btn flex-1 sm:flex-none min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-navy-900 transition text-center';
    });
  }

  function renderHallPills() {
    document.querySelectorAll('.fp-filter-btn').forEach(btn => {
      const active = btn.dataset.fpFilter === navState.hallFilter;
      btn.className = active
        ? 'fp-filter-btn min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-extrabold bg-navy-900 text-amber-300 shadow-sm transition shrink-0'
        : 'fp-filter-btn min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition shrink-0';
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
    renderMapStatusBar();
  }

  // ===================== SELECTION ACTIONS =====================
  function selectDestination(boothCode, exhibitorObj = null, shouldAutoFit = true) {
    const normCode = matchBoothCode(boothCode) || String(boothCode || '').toUpperCase().trim();
    if (!FLOORPLAN_BOOTHS[normCode] && !AMENITIES[normCode]) return false;

    let ex = exhibitorObj;
    if (!ex && !AMENITIES[normCode]) {
      const list = BOOTH_TO_EXHIBITORS[normCode] || [];
      if (list.length === 1) ex = list[0];
    }

    navState.selectedBooth = normCode;
    navState.selectedExhibitor = ex;

    const hl = new Set([normCode]);
    if (FLOORPLAN_BOOTHS[normCode] && FLOORPLAN_BOOTHS[normCode].aliasOf) hl.add(FLOORPLAN_BOOTHS[normCode].aliasOf);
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

    pushRecentBooth(normCode);
    setMobileListOpen(false);
    const sInp = document.getElementById('fp-search-input');
    if (sInp && typeof sInp.blur === 'function') sInp.blur();
    renderShortcutsBar();
    renderMapOnly(shouldAutoFit);
    renderDirectionCard();
    renderExhibitorList();
    return true;
  }

  function selectExhibitor(exhibitorNo) {
    const ex = FLOORPLAN_EXHIBITORS.find(e => e.no === Number(exhibitorNo));
    if (!ex || !ex.booths.length) return false;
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

  function fitActiveFilterOnMap() {
    const svgEl = document.getElementById('fp-interactive-svg');
    if (navState.currentRoute) return;
    const countrySet = navState.countryFilter !== 'all' ? COUNTRY_BOOTHS[navState.countryFilter] : null;
    const sectorSet = navState.sectorFilter !== 'all' ? SECTOR_BOOTHS[navState.sectorFilter] : null;
    if (countrySet && sectorSet) {
      const inter = new Set([...countrySet].filter(c => sectorSet.has(c)));
      if (inter.size) fitBoothSetInView(svgEl, inter);
      else resetFullView(svgEl);
    } else if (countrySet) {
      fitBoothSetInView(svgEl, countrySet);
    } else if (sectorSet) {
      fitBoothSetInView(svgEl, sectorSet);
    } else {
      resetFullView(svgEl);
    }
  }

  function setCountryFilter(countryKey) {
    navState.countryFilter = (countryKey && COUNTRY_COUNTS[countryKey]) ? countryKey : 'all';
    renderCountryControls();
    renderExhibitorList();
    renderMapOnly(false);
    fitActiveFilterOnMap();
    if (navState.countryFilter !== 'all') setMobileListOpen(true);
    else if (navState.sectorFilter === 'all' && navState.hallFilter === 'all' && !navState.searchQuery.trim()) setMobileListOpen(false);
  }

  function setSectorFilter(sectorId) {
    navState.sectorFilter = SECTORS.some(s => s.id === sectorId) ? sectorId : 'all';
    renderCountryControls();
    renderExhibitorList();
    renderMapOnly(false);
    fitActiveFilterOnMap();
    if (navState.sectorFilter !== 'all') setMobileListOpen(true);
    else if (navState.countryFilter === 'all' && navState.hallFilter === 'all' && !navState.searchQuery.trim()) setMobileListOpen(false);
  }

  function resetAllFilters() {
    navState.countryFilter = 'all';
    navState.sectorFilter = 'all';
    navState.hallFilter = 'all';
    navState.searchQuery = '';
    const searchInput = document.getElementById('fp-search-input');
    const clearSearchBtn = document.getElementById('fp-search-clear');
    if (searchInput) searchInput.value = '';
    if (clearSearchBtn) clearSearchBtn.classList.add('hidden');
    renderCountryControls();
    renderHallPills();
    renderExhibitorList();
    setMobileListOpen(false);
    renderMapOnly(false);
    if (!navState.currentRoute) resetFullView(document.getElementById('fp-interactive-svg'));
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

  function copyDeskShareLink() {
    const base = window.location.href.split('#')[0];
    const hash = navState.selectedBooth
      ? `#map=${navState.selectedBooth}&desk=${navState.activeDesk}`
      : `#map&desk=${navState.activeDesk}`;
    const url = base + hash;
    if (typeof window.copyText === 'function') {
      window.copyText(url);
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    if (typeof window.showToast === 'function') {
      const desk = FLOORPLAN_DESKS[navState.activeDesk];
      window.showToast(`Đã chép link định vị ${desk ? desk.shortVi : navState.activeDesk}!`, 'success');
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
    let pinchStartDist = 0;
    let pinchStartVb = null;
    let pinchCenterFrac = { x: 0.5, y: 0.5 };

    svgEl.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch' || e.button !== 0) return;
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
      applyViewBox(svgEl, { x: startVb.x - dx * scaleX, y: startVb.y - dy * scaleY, w: startVb.w, h: startVb.h });
    });

    svgEl.addEventListener('pointerup', e => {
      if (e.pointerType === 'touch') return;
      if (isPanning && movedDist < 6) handleSvgTap(e.target);
      isPanning = false;
    });

    svgEl.addEventListener('pointercancel', () => { isPanning = false; });

    svgEl.addEventListener('wheel', e => {
      e.preventDefault();
      const rect = svgEl.getBoundingClientRect();
      const fx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const fy = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      zoomBy(svgEl, e.deltaY > 0 ? 1.18 : 0.85, fx, fy);
    }, { passive: false });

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
          applyViewBox(svgEl, { x: startVb.x - dx * scaleX, y: startVb.y - dy * scaleY, w: startVb.w, h: startVb.h });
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
        applyViewBox(svgEl, { x: anchorX - newW * pinchCenterFrac.x, y: anchorY - newH * pinchCenterFrac.y, w: newW, h: newH });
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
    if (deskHit) { setDesk(deskHit.dataset.fpDesk); return; }
    const boothHit = targetEl.closest('[data-fp-booth]');
    if (boothHit) { selectDestination(boothHit.dataset.fpBooth, null, true); return; }
    const amHit = targetEl.closest('[data-fp-amenity]');
    if (amHit) { selectDestination(amHit.dataset.fpAmenity, null, true); }
  }

  // ===================== INITIALIZATION & EVENT BINDING =====================
  function initFloorplanNav() {
    const root = document.getElementById('floorplan-nav-card');
    if (!root) return;

    const searchInput = document.getElementById('fp-search-input');
    const clearSearchBtn = document.getElementById('fp-search-clear');
    let searchTimer = null;
    if (searchInput) {
      searchInput.addEventListener('input', e => {
        navState.searchQuery = e.target.value;
        if (clearSearchBtn) clearSearchBtn.classList.toggle('hidden', !navState.searchQuery);
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
          renderCountryControls();
          renderExhibitorList();
          if (navState.searchQuery.trim().length > 0) {
            setMobileListOpen(true);
          } else if (navState.countryFilter === 'all' && navState.sectorFilter === 'all' && navState.hallFilter === 'all') {
            setMobileListOpen(false);
          }
        }, 90);
      });
      searchInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const direct = matchBoothCode(navState.searchQuery.trim());
          if (direct) selectDestination(direct, null, true);
          else {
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
        renderCountryControls();
        renderExhibitorList();
        if (navState.countryFilter === 'all' && navState.sectorFilter === 'all' && navState.hallFilter === 'all') {
          setMobileListOpen(false);
        }
      });
    }

    document.getElementById('fp-country-select')?.addEventListener('change', e => setCountryFilter(e.target.value));
    document.getElementById('fp-sector-select')?.addEventListener('change', e => setSectorFilter(e.target.value));
    document.getElementById('fp-snapshot-close')?.addEventListener('click', closeSnapshotModal);
    document.getElementById('fp-snapshot-share')?.addEventListener('click', shareOrDownloadSnapshot);
    document.getElementById('fp-snapshot-modal')?.addEventListener('click', e => {
      if (e.target && e.target.id === 'fp-snapshot-modal') closeSnapshotModal();
    });

    root.addEventListener('click', e => {
      const deskBtn = e.target.closest('[data-fp-set-desk]');
      if (deskBtn) { setDesk(deskBtn.dataset.fpSetDesk); return; }

      const countryBtn = e.target.closest('[data-fp-country]');
      if (countryBtn) { setCountryFilter(countryBtn.dataset.fpCountry); return; }

      if (e.target.closest('#fp-reset-filters-btn')) { resetAllFilters(); return; }
      if (e.target.closest('#fp-copy-desk-link-btn')) { copyDeskShareLink(); return; }
      if (e.target.closest('#fp-wakelock-btn')) { toggleWakeLock(); return; }
      if (e.target.closest('#fp-snapshot-btn')) { openSnapshotModal(); return; }

      if (e.target.closest('#fp-toggle-list-btn')) {
        setMobileListOpen(!navState.mobileListOpen);
        return;
      }
      if (e.target.closest('#fp-collapse-list-btn')) {
        setMobileListOpen(false);
        return;
      }

      const filterBtn = e.target.closest('[data-fp-filter]');
      if (filterBtn) {
        navState.hallFilter = filterBtn.dataset.fpFilter;
        renderHallPills();
        renderCountryControls();
        renderExhibitorList();
        if (navState.hallFilter !== 'all') setMobileListOpen(true);
        else if (navState.countryFilter === 'all' && navState.sectorFilter === 'all' && !navState.searchQuery.trim()) setMobileListOpen(false);
        return;
      }

      const boothBtn = e.target.closest('[data-fp-select-booth]');
      if (boothBtn) {
        const exNo = boothBtn.dataset.fpExNo ? Number(boothBtn.dataset.fpExNo) : null;
        const exObj = exNo ? FLOORPLAN_EXHIBITORS.find(x => x.no === exNo) : null;
        selectDestination(boothBtn.dataset.fpSelectBooth, exObj, true);
        const stage = document.getElementById('fp-map-container');
        if (stage && window.innerWidth < 1024) stage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }

      const exBtn = e.target.closest('[data-fp-select-ex]');
      if (exBtn) {
        selectExhibitor(Number(exBtn.dataset.fpSelectEx));
        const stage = document.getElementById('fp-map-container');
        if (stage && window.innerWidth < 1024) stage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }

      if (e.target.closest('#fp-zoom-in-btn')) { zoomBy(document.getElementById('fp-interactive-svg'), 0.72); return; }
      if (e.target.closest('#fp-zoom-out-btn')) { zoomBy(document.getElementById('fp-interactive-svg'), 1.38); return; }
      if (e.target.closest('#fp-fit-route-btn')) {
        const svgEl = document.getElementById('fp-interactive-svg');
        if (navState.currentRoute) fitRouteInView(svgEl, navState.currentRoute);
        else fitActiveFilterOnMap();
        return;
      }
      if (e.target.closest('#fp-reset-view-btn')) { resetFullView(document.getElementById('fp-interactive-svg')); return; }
      if (e.target.closest('#fp-clear-route-btn')) { clearRoute(); return; }
      if (e.target.closest('#fp-fullscreen-btn')) {
        const container = document.getElementById('fp-map-container');
        if (container) {
          navState.isFullscreen = !navState.isFullscreen;
          container.classList.toggle('fp-is-fullscreen', navState.isFullscreen);
          document.body.style.overflow = navState.isFullscreen ? 'hidden' : '';
          const lbl = document.getElementById('fp-fullscreen-label');
          if (lbl) lbl.textContent = navState.isFullscreen ? 'Đóng' : 'Toàn màn hình';
        }
        return;
      }
      if (e.target.closest('#fp-speak-dir-btn')) {
        if (navState.currentDirs && typeof window.speakText === 'function') window.speakText(navState.currentDirs.summaryEn);
        return;
      }
      if (e.target.closest('#fp-field-display-btn')) {
        if (navState.currentDirs && navState.currentRoute && typeof window.openFieldDisplay === 'function') {
          const title = navState.currentRoute.amenity
            ? navState.currentRoute.amenity.label
            : (navState.selectedExhibitor ? `${navState.selectedBooth} — ${navState.selectedExhibitor.name}` : `Booth ${navState.selectedBooth}`);
          window.openFieldDisplay(
            navState.currentDirs.summaryEn,
            `${title} • ~${navState.currentDirs.meters}m (${navState.currentDirs.timeLabelVi})`,
            `${navState.currentRoute.desk.nameEn} • VN Defence Expo 2026`
          );
        }
        return;
      }
    });

    root.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const target = e.target;
      if (!target || target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT') return;
      const deskHit = target.closest('[data-fp-desk]');
      if (deskHit) { e.preventDefault(); setDesk(deskHit.dataset.fpDesk); return; }
      const boothHit = target.closest('[data-fp-booth]');
      if (boothHit) { e.preventDefault(); selectDestination(boothHit.dataset.fpBooth, null, true); return; }
      const amHit = target.closest('[data-fp-amenity]');
      if (amHit) { e.preventDefault(); selectDestination(amHit.dataset.fpAmenity, null, true); return; }
      const exHit = target.closest('[data-fp-select-ex]');
      if (exHit && !target.closest('button')) { e.preventDefault(); selectExhibitor(Number(exHit.dataset.fpSelectEx)); }
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeSnapshotModal();
        if (navState.isFullscreen) {
          navState.isFullscreen = false;
          document.body.style.overflow = '';
          const container = document.getElementById('fp-map-container');
          if (container) container.classList.remove('fp-is-fullscreen');
          const lbl = document.getElementById('fp-fullscreen-label');
          if (lbl) lbl.textContent = 'Toàn màn hình';
        }
      }
    });

    loadRecentBooths();
    renderDeskPills();
    renderHallPills();
    renderCountryControls();
    renderShortcutsBar();
    renderWakeLockBtn();

    if (window.__pendingFloorplanDesk && FLOORPLAN_DESKS[window.__pendingFloorplanDesk]) {
      navState.activeDesk = window.__pendingFloorplanDesk;
      delete window.__pendingFloorplanDesk;
      renderDeskPills();
    }
    if (window.__pendingFloorplanBooth) {
      const pending = window.__pendingFloorplanBooth;
      delete window.__pendingFloorplanBooth;
      if (selectDestination(pending, null, true)) return;
    }
    renderMapOnly(false);
    renderDirectionCard();
    renderExhibitorList();
  }

  window.FloorplanNav = {
    init: initFloorplanNav,
    selectBooth: (code, exNo = null) => {
      const exObj = exNo ? FLOORPLAN_EXHIBITORS.find(x => x.no === Number(exNo)) : null;
      return selectDestination(code, exObj, true);
    },
    selectExhibitor,
    setCountryFilter,
    setSectorFilter,
    setDesk,
    setMobileListOpen,
    clearRoute,
    findRoute,
    getCountries: () => SORTED_COUNTRIES.map(c => ({ key: c, count: COUNTRY_COUNTS[c], ...getCountryMeta(c) })),
    getSectors: () => SECTORS.slice(),
    getAmenities: () => Object.values(AMENITIES),
    searchExhibitors: (rawQuery, limit = 8) => {
      const q = norm(rawQuery);
      if (!q) return [];
      const exactCode = matchBoothCode(rawQuery);
      const out = [];
      for (let i = 0; i < FLOORPLAN_EXHIBITORS.length; i++) {
        const ex = FLOORPLAN_EXHIBITORS[i];
        const cm = getCountryMeta(ex.country);
        const nName = norm(ex.name);
        const nCountry = norm(`${ex.country} ${cm.vi} ${cm.aliases}`);
        const nBooths = ex.booths.map(b => b.toLowerCase());
        let score = 0;
        if (exactCode && ex.booths.includes(exactCode)) score = 100;
        else if (nBooths.some(b => b === q)) score = 95;
        else if (nBooths.some(b => b.startsWith(q))) score = 80;
        else if (nName.startsWith(q)) score = 70;
        else if (nName.includes(q)) score = 50;
        else if (nCountry.includes(q)) score = 38;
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
