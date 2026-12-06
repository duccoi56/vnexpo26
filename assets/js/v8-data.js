/* ==========================================================================
   VN DEFENCE EXPO 2026 — V8 DATA MODULE
   - 20 New Specialized Terms (VN 2026 Equipment, Naval/NATO Ranks, Protocol, Customs)
   - 4-Day Bilingual Official Schedule (10-13/12/2026)
   - Gia Lam Airport Interactive Venue Map Zones & 3-Desk Turn-by-Turn Directions
   - Multilingual Mini SOS Cards (7 Languages: EN, RU, ZH, FR, JA, KO, AR)
   - Cross-Cultural Protocol Guide (37 Countries)
   - 6 VN 2026 Defence Showcase 30-Second Elevator Pitches
   - Hanoi Emergency & Medical Reference
   ========================================================================== */

const V8_EXTRA_VOCAB = [
  { id: 'v281', cat: 'land', en: 'XCB-01 Infantry Fighting Vehicle', ipa: '/eks.siː.biː oʊ wʌn ˈɪn.fən.tri ˈfaɪ.tɪŋ ˈviː.ə.kəl/', vi: 'Xe chiến đấu bộ binh XCB-01 (Việt Nam tự nghiên cứu chế tạo)', exEn: 'The domestically produced XCB-01 IFV features a 73mm smoothbore gun and anti-tank missiles.', exVi: 'Xe chiến đấu bộ binh XCB-01 do Việt Nam chế tạo trang bị pháo nòng trơn 73mm và tên lửa chống tăng.' },
  { id: 'v282', cat: 'land', en: 'XTC-02 Armored Personnel Carrier', ipa: '/eks.tiː.siː oʊ tuː ˈɑːr.mərd ˈpɜːr.sən.el ˈkær.i.ər/', vi: 'Xe thiết giáp chở quân bánh lốp XTC-02', exEn: 'The amphibious XTC-02 APC offers high mobility across riverine and coastal terrain.', exVi: 'Xe thiết giáp lội nước XTC-02 có khả năng cơ động cao trên địa hình sông nước và ven biển.' },
  { id: 'v283', cat: 'land', en: 'STV-380 / STV-215 assault rifle', ipa: '/es.tiː.viː əˈsɔːlt ˈraɪ.fəl/', vi: 'Súng trường tiến công STV-380 / STV-215 (Nhà máy Z111)', exEn: 'Factory Z111 showcases the standard-issue STV-380 assault rifle with Picatinny rails.', exVi: 'Nhà máy Z111 giới thiệu súng trường tiến công tiêu chuẩn STV-380 tích hợp thanh ray Picatinny.' },
  { id: 'v284', cat: 'naval', en: 'VCS-01 Truong Son coastal missile complex', ipa: '/viː.siː.es oʊ wʌn ˈkoʊ.stəl ˈmɪs.aɪl ˈkɒm.pleks/', vi: 'Tổ hợp tên lửa phòng thủ bờ biển VCS-01 Trường Sơn (Viettel)', exEn: 'The VCS-01 Truong Son system combines mobile launchers, command vehicles, and target acquisition radar.', exVi: 'Tổ hợp VCS-01 Trường Sơn kết hợp xe bệ phóng cơ động, xe chỉ huy và radar bắt mục tiêu.' },
  { id: 'v285', cat: 'naval', en: 'Fast attack missile craft', ipa: '/fæst əˈtæk ˈmɪs.aɪl krɑːft/', vi: 'Tàu tên lửa tấn công nhanh', exEn: 'Domestic shipyards build fast attack missile craft for littoral defence missions.', exVi: 'Các nhà máy đóng tàu trong nước đóng mới tàu tên lửa tấn công nhanh phục vụ phòng thủ ven bờ.' },
  { id: 'v286', cat: 'cyber', en: 'Software-Defined Radio (SDR)', ipa: '/ˈsɒft.weər dɪˈfaɪnd ˈreɪ.di.oʊ/', vi: 'Máy thông tin vô tuyến định nghĩa bằng phần mềm (SDR)', exEn: 'Our tactical Software-Defined Radio supports frequency hopping and encrypted voice.', exVi: 'Máy vô tuyến SDR chiến thuật của chúng tôi hỗ trợ nhảy tần và thoại mã hóa.' },
  { id: 'v287', cat: 'cyber', en: 'Electro-optical / Infrared (EO/IR) turret', ipa: '/ɪˌlek.troʊ ˈɒp.tɪ.kəl ˈtʌr.ɪt/', vi: 'Cụm cảm biến quang điện tử / hồng ngoại (EO/IR)', exEn: 'The stabilized EO/IR turret enables day-night target tracking from maritime patrol UAVs.', exVi: 'Cụm cảm biến quang điện tử ổn định cho phép bám bắt mục tiêu ngày đêm trên UAV tuần tra biển.' },
  { id: 'v288', cat: 'ranks_vocab', en: 'Commodore / Air Commodore (OF-6)', ipa: '/ˈkɒm.ə.dɔːr / eər ˈkɒm.ə.dɔːr/', vi: 'Đề đốc Hải quân / Chuẩn tướng Không quân (cấp 1 sao NATO/Anh — VN không có)', exEn: 'A Royal Navy Commodore holds the one-star NATO OF-6 rank between Captain and Rear Admiral.', exVi: 'Cấp Đề đốc Hải quân Anh mang quân hàm 1 sao OF-6, nằm giữa Đại tá HQ và Chuẩn Đô đốc.' },
  { id: 'v289', cat: 'ranks_vocab', en: 'Naval Captain (OF-5)', ipa: '/ˈneɪ.vəl ˈkæp.tɪn/', vi: 'Đại tá Hải quân (Lưu ý: Captain Hải quân = Đại tá, KHÔNG phải Đại úy)', exEn: 'In international navies, a Captain (OF-5) is equivalent to a Senior Colonel in the Army.', exVi: 'Trong hải quân quốc tế, Captain (OF-5) tương đương Đại tá Lục quân chứ không phải Đại úy.' },
  { id: 'v290', cat: 'ranks_vocab', en: 'Commander / Lieutenant Commander (Navy)', ipa: '/kəˈmɑːn.dər / lefˈten.ənt kəˈmɑːn.dər/', vi: 'Trung tá Hải quân (OF-4) / Thiếu tá Hải quân (OF-3)', exEn: 'Commander Smith is the Commanding Officer of the visiting frigate.', exVi: 'Trung tá Hải quân Smith là Thuyền trưởng tàu hộ vệ đang thăm hữu nghị.' },
  { id: 'v291', cat: 'ranks_vocab', en: 'Ensign / Sub-Lieutenant (OF-1 Navy)', ipa: '/ˈen.saɪn / sʌb lefˈten.ənt/', vi: 'Thiếu úy / Trung úy Hải quân (chuẩn Mỹ / Anh)', exEn: 'An Ensign in the US Navy corresponds to a Second Lieutenant in the Army.', exVi: 'Cấp Ensign trong Hải quân Mỹ tương đương cấp Thiếu úy Lục quân.' },
  { id: 'v292', cat: 'protocol', en: 'Chargé d’affaires', ipa: '/ˌʃɑːr.ʒeɪ dəˈfeər/', vi: 'Đại biện (người đứng đầu Đại sứ quán khi vắng mặt Đại sứ)', exEn: 'The Chargé d’affaires led the embassy delegation at the opening ceremony.', exVi: 'Ngài Đại biện đã dẫn đầu đoàn Đại sứ quán tham dự lễ khai mạc.' },
  { id: 'v293', cat: 'protocol', en: 'Permanent Secretary of Defence', ipa: '/ˈpɜːr.mə.nənt ˈsek.rə.tər.i əv dɪˈfens/', vi: 'Thứ trưởng Thường trực Bộ Quốc phòng (thường gặp ở đoàn ASEAN / Châu Âu)', exEn: 'The Permanent Secretary of Defence co-chaired the bilateral defence policy dialogue.', exVi: 'Thứ trưởng Thường trực Bộ Quốc phòng đồng chủ trì đối thoại chính sách quốc phòng song phương.' },
  { id: 'v294', cat: 'protocol', en: 'Consular section / Emergency travel document', ipa: '/ˈkɒn.sjʊ.lər ˈsek.ʃən/', vi: 'Phòng Lãnh sự / Giấy thông hành khẩn cấp (khi khách mất hộ chiếu)', exEn: 'Please contact your embassy’s consular section for an emergency travel document.', exVi: 'Quý khách vui lòng liên hệ Phòng Lãnh sự Đại sứ quán để được cấp giấy thông hành khẩn cấp.' },
  { id: 'v295', cat: 'procurement', en: 'Deactivated / Inert display weapon', ipa: '/diːˈæk.tɪ.veɪ.tɪd / ɪˈnɜːrt ˈwep.ən/', vi: 'Vũ khí trưng bày đã vô hiệu hóa / mô hình trơ (yêu cầu an ninh triển lãm)', exEn: 'All small arms on static display must be certified as deactivated or inert prior to entry.', exVi: 'Mọi súng bộ binh trưng bày phải có chứng nhận đã vô hiệu hóa hoặc là mô hình trơ trước khi vào khu triển lãm.' },
  { id: 'v296', cat: 'procurement', en: 'Radio frequency allocation permit', ipa: '/ˈreɪ.di.oʊ ˈfriː.kwən.si ˌæl.əˈkeɪ.ʃən ˈpɜːr.mɪt/', vi: 'Giấy phép đăng ký tần số vô tuyến (trình diễn radar, C-UAS, bộ đàm)', exEn: 'Exhibitors operating live radar or RF jammers require a radio frequency allocation permit.', exVi: 'Đơn vị vận hành radar hoặc thiết bị gây nhiễu phát sóng thật phải có giấy phép cấp tần số.' },
  { id: 'v297', cat: 'procurement', en: 'Co-production / Local assembly', ipa: '/koʊ prəˈdʌk.ʃən / ˈloʊ.kəl əˈsem.bli/', vi: 'Hợp tác đồng sản xuất / Lắp ráp nội địa hóa', exEn: 'We welcome long-term partnerships involving co-production and local assembly in Viet Nam.', exVi: 'Chúng tôi hoan nghênh hợp tác dài hạn gắn với đồng sản xuất và lắp ráp nội địa hóa tại Việt Nam.' },
  { id: 'v298', cat: 'infodesk_vocab', en: 'Prayer room & Qibla direction', ipa: '/preər ruːm ænd ˈkɪb.lə dɪˈrek.ʃən/', vi: 'Phòng cầu nguyện & hướng Qibla (hỗ trợ đoàn Hồi giáo)', exEn: 'A quiet prayer room with Qibla direction markers is available near Hall B.', exVi: 'Phòng cầu nguyện yên tĩnh có chỉ hướng Qibla được bố trí gần Nhà trưng bày B.' },
  { id: 'v299', cat: 'infodesk_vocab', en: 'Halal-certified catering', ipa: '/həˈlɑːl ˈsɜːr.tɪ.faɪd ˈkeɪ.tər.ɪŋ/', vi: 'Suất ăn / Ẩm thực đạt chứng nhận Halal', exEn: 'Halal-certified meals and vegetarian options are served in the international food court.', exVi: 'Suất ăn đạt chuẩn Halal và thực đơn chay được phục vụ tại khu ẩm thực quốc tế.' },
  { id: 'v300', cat: 'infodesk_vocab', en: 'Consular assistance', ipa: '/ˈkɒn.sjʊ.lər əˈsɪs.təns/', vi: 'Hỗ trợ lãnh sự khẩn cấp (cho công dân nước ngoài gặp sự cố)', exEn: 'Our security desk can assist you in calling your embassy for immediate consular assistance.', exVi: 'Tổ An ninh có thể hỗ trợ quý khách gọi cho Đại sứ quán để nhận trợ giúp lãnh sự ngay lập tức.' }
];

const V8_RANK_ADDITIONS = [
  { group: 'foreign_special', nato: 'OF-6', vi: 'Chuẩn tướng / Đề đốc 1 sao (Mỹ, Anh, Pháp, Ấn, NATO)', en: 'Brigadier General (Army/AF) / Commodore / Rear Admiral (Lower Half)', address: 'General / Brigadier / Commodore [Surname]', note: 'CẢNH BÁO DỄ NHẦM: QĐND VN không có cấp 1 sao này! Không dịch nhầm thành Thiếu tướng (2 sao OF-7).' },
  { group: 'navy_intl', nato: 'OF-9', vi: 'Đô đốc Hải quân (4 sao quốc tế)', en: 'Admiral (ADM — 4-star Navy)', address: 'Admiral [Surname] / Sir', note: 'Tương đương Đại tướng 4 sao (Mỹ/NATO). Tại VN, Đô đốc tương đương Thượng tướng.' },
  { group: 'navy_intl', nato: 'OF-8', vi: 'Phó Đô đốc (3 sao Hải quân)', en: 'Vice Admiral (VADM — 3-star Navy)', address: 'Admiral [Surname]', note: 'Tư lệnh Hạm đội / Tư lệnh Quân chủng Hải quân.' },
  { group: 'navy_intl', nato: 'OF-7', vi: 'Chuẩn Đô đốc (2 sao Hải quân)', en: 'Rear Admiral (RADM — 2-star Navy)', address: 'Admiral [Surname]', note: 'Tư lệnh Vùng Hải quân / Cụm tàu sân bay.' },
  { group: 'navy_intl', nato: 'OF-5', vi: 'Đại tá Hải quân (Quốc tế — RẤT DỄ NHẦM)', en: 'Captain (CAPT — Navy OF-5)', address: 'Captain [Surname]', note: 'QUAN TRỌNG: Trong Hải quân Mỹ/Anh/NATO, “Captain” là ĐẠI TÁ (ngang Đại tá Lục quân), tuyệt đối không dịch là Đại úy!' },
  { group: 'navy_intl', nato: 'OF-4', vi: 'Trung tá Hải quân (Quốc tế)', en: 'Commander (CDR — Navy OF-4)', address: 'Commander [Surname]', note: 'Thường là Thuyền trưởng tàu hộ vệ / tàu khu trục / tàu ngầm.' },
  { group: 'navy_intl', nato: 'OF-3', vi: 'Thiếu tá Hải quân (Quốc tế)', en: 'Lieutenant Commander (LCDR — Navy OF-3)', address: 'Commander / Sir', note: 'Phó Thuyền trưởng hoặc Trưởng ngành trên chiến hạm.' },
  { group: 'navy_intl', nato: 'OF-2', vi: 'Đại úy Hải quân (Quốc tế)', en: 'Lieutenant (LT — Navy OF-2)', address: 'Lieutenant [Surname]', note: 'Tương đương Đại úy Lục quân (Captain Army).' },
  { group: 'navy_intl', nato: 'OF-1', vi: 'Trung úy / Thiếu úy Hải quân (Quốc tế)', en: 'Lieutenant Junior Grade (LTJG) / Ensign / Sub-Lieutenant', address: 'Lieutenant / Ensign [Surname]', note: 'Sĩ quan trẻ Hải quân mới tốt nghiệp học viện.' },
  { group: 'foreign_special', nato: 'VIP', vi: 'Bộ trưởng Bộ Quốc phòng / Đại sứ Đặc mệnh Toàn quyền', en: 'Minister of National Defence / Ambassador Extraordinary and Plenipotentiary', address: 'Your Excellency / Minister / Ambassador', note: 'Nghi thức ngoại giao cao nhất; dùng “Your Excellency” khi thưa trực tiếp lần đầu.' },
  { group: 'foreign_special', nato: 'VIP', vi: 'Thứ trưởng Thường trực Bộ Quốc phòng (ASEAN / Châu Âu)', en: 'Permanent Secretary of Defence / State Secretary of Defence', address: 'Mr./Madam Permanent Secretary / Sir / Ma’am', note: 'Chức danh lãnh đạo dân sự cấp cao rất phổ biến trong các đoàn Singapore, Malaysia, Anh, Đức, Pháp.' },
  { group: 'foreign_special', nato: 'VIP', vi: 'Tùy viên Quốc phòng / Đại biện Đại sứ quán', en: 'Defence Attaché (DA) / Chargé d’affaires', address: 'Colonel / Captain [Surname] (DA) • Mr./Madam Chargé d’affaires', note: 'Đầu mối thường trực làm việc với Sĩ quan Liên lạc và Quầy VIP trong suốt 4 ngày.' }
];

const EXPO_SCHEDULE_2026 = [
  {
    dayId: 'd1',
    date: '10/12/2026',
    label: 'Ngày 1 (10/12)',
    badge: 'Khai mạc & Thương mại',
    badgeType: 'trade',
    hours: '10:00 – 17:00 (sau Lễ Khai mạc)',
    accessVi: 'Chỉ dành cho đoàn VIP, đại biểu chính thức, khách thương mại & báo chí có thẻ.',
    accessEn: 'Trade visitors, official delegations, VIPs, and accredited media only (10:00–17:00 after the Opening Ceremony).',
    events: [
      { time: '08:00 – 09:00', titleVi: 'Đón tiếp Đoàn VIP & Đại biểu quốc tế tại Cổng A / VIP Lounge', titleEn: 'VIP & International Delegation Arrival at Gate A / VIP Lounge', announce: 'Official delegations and VIP guests are kindly escorted to the Ceremonial Stand via Gate A.' },
      { time: '09:00 – 10:00', titleVi: 'Lễ Khai mạc, Bay chào mừng Không quân (Su-30MK2 / Trực thăng) & Biểu diễn Đặc công – Quân khuyển', titleEn: 'Opening Ceremony, Air Force Flypast & Special Forces / K9 Live Demonstration', announce: 'The Opening Ceremony, Air Force flypast, and Special Forces demonstration take place from 09:00 to 10:00 on the main apron.' },
      { time: '10:00 – 17:00', titleVi: 'Mở cửa tham quan Gian hàng Trong nhà, Khu Ngoài trời & Không gian Văn hóa “Việt Nam gấm hoa”', titleEn: 'Exhibition Halls, Outdoor Static Display & Cultural Space Open for Trade Visitors', announce: 'All indoor halls and outdoor static display zones are open for trade visitors from 10:00 to 17:00.' },
      { time: '13:30 – 16:30', titleVi: 'Các cuộc gặp Song phương VIP & Kết nối Doanh nghiệp B2B (Phòng họp B2B)', titleEn: 'Bilateral VIP Meetings & B2B Defence Industry Matchmaking', announce: 'Scheduled bilateral meetings and B2B sessions are hosted at the B2B Center throughout the afternoon.' },
      { time: '17:00', titleVi: 'Đóng cửa Ngày 1 — Xe trung chuyển chuyến cuối lúc 17:30', titleEn: 'Day 1 Closing — Last Shuttle Bus at 17:30', announce: 'Today’s exhibition closes at 17:00. The final shuttle bus departs Gate A at 17:30.' }
    ]
  },
  {
    dayId: 'd2',
    date: '11/12/2026',
    label: 'Ngày 2 (11/12)',
    badge: 'Thương mại & Hội thảo QT',
    badgeType: 'trade',
    hours: '09:00 – 17:00',
    accessVi: 'Dành cho khách thương mại, doanh nghiệp quốc phòng, đoàn đại biểu & hội thảo quốc tế.',
    accessEn: 'Trade & professional visitors only (09:00–17:00). Public admission starts tomorrow, December 12.',
    events: [
      { time: '09:00 – 11:30', titleVi: 'Hội thảo Khoa học Quốc tế (KHCN & Đổi mới sáng tạo vì hòa bình)', titleEn: 'International Scientific Conference (Science, Technology & Innovation for Peace)', announce: 'The International Scientific Conference is held this morning from 09:00 to 11:30 in the Main Conference Hall.' },
      { time: '09:30 – 16:30', titleVi: 'Thuyết minh Kỹ thuật tại Gian hàng, Ký kết MoU & Giao thương B2B', titleEn: 'Technical Briefings, MoU Signing Ceremonies & B2B Networking', announce: 'Technical briefings and MoU signing ceremonies run continuously in Hall A, Hall B, and the B2B Center.' },
      { time: '10:00 & 15:00', titleVi: 'Biểu diễn nghệ thuật Múa rối nước & Trải nghiệm VR MiG-21 / Cờ Tư lệnh', titleEn: 'Traditional Water Puppetry, VR MiG-21 Simulator & Commander Chess', announce: 'Cultural performances and the MiG-21 VR flight simulator are open in the Vietnamese Cultural Space.' },
      { time: '17:00', titleVi: 'Đóng cửa Ngày Thương mại thứ 2 — Xe buýt chuyến cuối 17:30', titleEn: 'Day 2 Closing — Last Shuttle Bus at 17:30', announce: 'The exhibition closes at 17:00 today. Public free admission opens tomorrow at 09:00.' }
    ]
  },
  {
    dayId: 'd3',
    date: '12/12/2026',
    label: 'Ngày 3 (12/12)',
    badge: 'Sáng Thương mại • Chiều Tự do',
    badgeType: 'public',
    hours: 'Sáng 09:00–13:00 (Thương mại) • Chiều 13:00–17:00 (Nhân dân)',
    accessVi: 'Sáng dành cho khách thương mại & đoàn đại biểu; từ 13:00–17:00 mở cửa tự do đón Nhân dân & khách quốc tế (đăng ký QR qua Viettel Tammi/cổng BTC + mang CCCD/Hộ chiếu).',
    accessEn: 'Trade visitors in the morning (09:00–13:00); free public admission from 13:00 to 17:00. Register QR pass via Viettel Tammi/Expo portal and bring Passport or ID.',
    events: [
      { time: '09:00 – 12:30', titleVi: 'Tham quan Thương mại, Kết nối B2B & Trình diễn Đặc công – Quân khuyển', titleEn: 'Morning Trade Access, B2B Meetings & Special Forces / K9 Live Demo', announce: 'Morning hours from 09:00 to 13:00 are reserved for trade visitors and delegations; free public admission begins at 13:00.' },
      { time: '13:00', titleVi: 'Mở cửa tự do đón Nhân dân qua 2 cổng kiểm soát (Cổng A & Cổng B)', titleEn: 'Gates Open for Free Public Admission (Gate A & Gate B)', announce: 'Welcome! Free public admission is now open from 13:00 to 17:00. Please have your QR code and ID ready.' },
      { time: '13:00 – 16:30', titleVi: 'Tham quan Khí tài Ngoài trời, Khu Trải nghiệm QP 11.000 m², VR MiG-21 & Múa rối nước', titleEn: 'Outdoor Static Display, 11,000 m² Defence Experience Zone, VR & Cultural Shows', announce: 'Explore the outdoor static display, the new Defence Experience Zone, MiG-21 VR simulator, and cultural shows.' },
      { time: '16:30 – 17:00', titleVi: 'Thông báo kết thúc ngày tham quan & Phân luồng ra Cổng Tạ Đông Trung', titleEn: 'Closing Notice & Exit Flow via Ta Dong Trung Gate / Shuttle Zone', announce: 'The exhibition closes at 17:00. Please exit via Ta Dong Trung Gate for the Shuttle Bus and Taxi/Grab pick-up zone.' }
    ]
  },
  {
    dayId: 'd4',
    date: '13/12/2026',
    label: 'Ngày 4 (13/12)',
    badge: 'Ngày cuối • Đóng cửa 15:00',
    badgeType: 'closing',
    hours: '09:00 – 15:00 (ĐÓNG CỬA SỚM)',
    accessVi: 'Mở cửa tự do đến 15:00. Lưu ý nhắc khách về giờ đóng cửa sớm hơn 2 tiếng so với các ngày trước!',
    accessEn: 'Final day! Free public admission from 09:00 to 15:00 only (closes 2 hours earlier for dismantling).',
    events: [
      { time: '09:00', titleVi: 'Mở cửa ngày cuối cùng Triển lãm Quốc phòng quốc tế Việt Nam 2026', titleEn: 'Final Day Opening — Vietnam International Defence Expo 2026', announce: 'Welcome to the final day of Vietnam Defence Expo 2026. Please note we close early at 15:00 today.' },
      { time: '09:30 – 11:30', titleVi: 'Các suất trình diễn văn hóa cuối cùng, chụp ảnh lưu niệm Khu Tĩnh Ngoài trời', titleEn: 'Final Cultural Shows & Outdoor Static Display Photo Opportunities', announce: 'Final cultural performances and VR experiences conclude before 14:30.' },
      { time: '14:30', titleVi: 'Nhắc khách hoàn tất tham quan & kiểm tra đồ thất lạc tại 3 Quầy TT', titleEn: '30-Minute Closing Notice & Final Lost-and-Found Check', announce: 'Attention please: the exhibition closes in 30 minutes at 15:00. Please collect any lost items at Information Desk 1.' },
      { time: '15:00', titleVi: 'Bế mạc & Bắt đầu tháo dỡ gian hàng (Dismantling) sau khi khách rời hết', titleEn: 'Official Closing & Booth Dismantling (After All Public Visitors Exit)', announce: 'Thank you for visiting Vietnam Defence Expo 2026. The venue is now closed; shuttle buses remain available until 15:45.' }
    ]
  }
];

const VENUE_ZONES_2026 = [
  {
    id: 'gate_a',
    short: 'Cổng A & Đăng ký',
    shortLines: ['Cổng A', '& Đăng ký'],
    en: 'Gate A (Nguyen Son St.), Security Screening & Registration',
    vi: 'Cổng A (Phía Đường Nguyễn Sơn), Soi chiếu An ninh & Cấp thẻ',
    svg: { x: 16, y: 144, w: 118, h: 96, fill: '#B91C1C' },
    descVi: 'Cổng vào chính phía Tây (hướng đường Nguyễn Sơn): kiểm tra mã QR/CCCD/Hộ chiếu, kiosk đăng ký tự động, quầy in lại thẻ thương mại và làn ưu tiên.',
    dirs: {
      desk1: {
        vi: 'Ngay phía sau lưng Quầy 1 (cách 15m về phía Tây, cửa kiểm soát Cổng A).',
        en: 'Right behind Information Desk 1, just 15 meters west at the Gate A screening lane.'
      },
      desk2: {
        vi: 'Đi về phía Tây (bên trái Quầy 2), đi xuyên qua Nhà A khoảng 120m ra Cổng A.',
        en: 'Head west through Hall A (to the left of Desk 2) for about 120 meters to reach Gate A.'
      },
      desk3: {
        vi: 'Đi về phía Tây dọc trục giữa qua Nhà B và Nhà A khoảng 240m để ra Cổng A.',
        en: 'Walk west along the central concourse past Hall B and Hall A for about 240 meters to Gate A.'
      }
    }
  },
  {
    id: 'firstaid',
    short: 'Y tế & Mẹ và Bé',
    shortLines: ['Trạm Y tế', '& Mẹ và Bé'],
    en: 'First Aid Station & Mother-and-Baby Room',
    vi: 'Trạm Y tế Cấp cứu (First Aid) & Phòng Mẹ và Bé',
    svg: { x: 16, y: 44, w: 118, h: 78, fill: '#DC2626' },
    descVi: 'Trạm quân y trực xuyên suốt giờ mở cửa ở góc Tây Bắc gần Cổng A, có xe cứu thương chờ sẵn chuyển BV TWQĐ 108 và phòng nghỉ cho mẹ và bé.',
    dirs: {
      desk1: {
        vi: 'Rẽ trái từ Quầy 1 về phía Bắc khoảng 45m (góc Tây Bắc cạnh Cổng A, biển chữ thập đỏ).',
        en: 'Turn left (north) from Desk 1 and walk 45 meters toward the northwest corner — look for the red cross First Aid sign.'
      },
      desk2: {
        vi: 'Đi về phía Tây qua Nhà A tới Quầy 1 rồi rẽ phải (hướng Bắc) 45m. Nếu khẩn cấp, mời ngồi tại Quầy 2 để gọi Tổ Y tế ra ngay.',
        en: 'Head west through Hall A to Desk 1, then turn right (north) for 45 meters. If urgent, please sit here and I will summon First Aid immediately.'
      },
      desk3: {
        vi: 'Đi về phía Tây xuyên qua Nhà B–A tới góc Tây Bắc (230m). Nếu khách mệt, hãy ngồi tại Quầy 3 để xe y tế tới hỗ trợ ngay.',
        en: 'Head west through Hall B and Hall A to the northwest corner (230m). If anyone feels unwell, please stay seated here and we will dispatch First Aid.'
      }
    }
  },
  {
    id: 'shuttle',
    short: 'Cổng B / Tạ Đông Trung',
    shortLines: ['Cổng B / Ra', 'Tạ Đông Trung', 'Xe buýt & Grab'],
    en: 'Gate B / Ta Dong Trung Exit, Shuttle Bus & Grab/Taxi Zone',
    vi: 'Cổng B / Lối ra Tạ Đông Trung, Bến Xe trung chuyển & Grab/Taxi',
    svg: { x: 16, y: 264, w: 118, h: 142, fill: '#0369A1' },
    descVi: 'Cổng kiểm soát thứ 2 & lối phân luồng ra về hướng đường Tạ Đông Trung – Nguyễn Văn Cừ – Nguyễn Sơn; bãi gửi xe miễn phí, xe buýt trung chuyển và điểm đón Grab/Taxi.',
    dirs: {
      desk1: {
        vi: 'Rẽ phải từ Quầy 1 về phía Nam khoảng 80m để ra Cổng B / lối ra Tạ Đông Trung và Bến xe trung chuyển.',
        en: 'Turn right (south) from Desk 1 and walk 80 meters to Gate B / Ta Dong Trung Exit for Shuttle Buses and Grab/Taxi pick-up.'
      },
      desk2: {
        vi: 'Đi về phía Tây Nam qua góc Nhà A và Khu Văn hóa khoảng 150m để ra Cổng B / Tạ Đông Trung.',
        en: 'Head southwest past Hall A and the Cultural Zone for about 150 meters to reach Gate B / Ta Dong Trung Exit and the Shuttle Zone.'
      },
      desk3: {
        vi: 'Đi về phía Tây dọc rìa Nam (qua Khu Trải nghiệm & Văn hóa) khoảng 230m ra Cổng B / Tạ Đông Trung.',
        en: 'Follow the southern walkway west past the Experience and Cultural Zones for 230 meters to Gate B / Ta Dong Trung Exit.'
      }
    }
  },
  {
    id: 'vip_b2b',
    short: 'VIP Lounge & B2B',
    shortLines: ['Khu VIP &', 'Phòng họp B2B'],
    en: 'VIP Reception Lounge, Bilateral Rooms & B2B Center',
    vi: 'Khu Đón tiếp VIP, Phòng Họp Song phương & Trung tâm B2B',
    svg: { x: 164, y: 44, w: 146, h: 72, fill: '#92400E' },
    descVi: 'Phân khu đón tiếp Đoàn Lãnh đạo, Tùy viên Quốc phòng, ký kết MoU và hội thảo quốc tế ở phía Bắc khu nhà trưng bày. Yêu cầu thẻ VIP/B2B.',
    dirs: {
      desk1: {
        vi: 'Mời quý khách chờ 1 phút để Sĩ quan Liên lạc ra đón, hoặc đi chếch trái (Đông Bắc) theo làn VIP phía Bắc Nhà A khoảng 95m.',
        en: 'Please allow me to call a Liaison Officer to escort you, or follow the dedicated VIP lane northeast along the north side of Hall A (95m).'
      },
      desk2: {
        vi: 'Đi thẳng về phía Bắc (trước mặt Quầy 2, hướng hành lang VIP) khoảng 45m theo biển vàng “VIP & B2B Center”.',
        en: 'Walk straight north from Desk 2 for about 45 meters following the gold “VIP & B2B Center” signs.'
      },
      desk3: {
        vi: 'Đi về phía Tây Bắc qua sảnh giữa tới Quầy 2, rồi rẽ phải (hướng Bắc) vào hành lang VIP (150m).',
        en: 'Walk northwest into the indoor concourse to Desk 2, then turn right (north) following the VIP signs (150m).'
      }
    }
  },
  {
    id: 'media',
    short: 'Trung tâm Báo chí',
    shortLines: ['Trung tâm', 'Báo chí (Media)'],
    en: 'International Media Center (Press Room)',
    vi: 'Trung tâm Báo chí Quốc tế (Media Center)',
    svg: { x: 322, y: 44, w: 102, h: 72, fill: '#1D4ED8' },
    descVi: 'Nơi cấp Press Kit, hỗ trợ phỏng vấn chính thức và Wi-Fi tốc độ cao cho phóng viên trong nước & quốc tế, nằm phía Bắc Nhà B.',
    dirs: {
      desk1: {
        vi: 'Đi thẳng hướng Đông qua Nhà A tới Quầy 2, sau đó rẽ trái đi về góc Đông Bắc khoảng 55m (tổng 175m).',
        en: 'Walk east through Hall A to Desk 2, then turn left (northeast) for 55 meters to the Media Center (175m total).'
      },
      desk2: {
        vi: 'Đi về phía Đông Bắc (chếch phải hướng lên phía sau Nhà B) khoảng 55m, có biển xanh Media Center.',
        en: 'Walk 55 meters northeast from Desk 2 toward the north side of Hall B; look for the blue “Media Center” signage.'
      },
      desk3: {
        vi: 'Đi về phía Tây Bắc dọc cạnh ngoài Nhà B khoảng 115m tới Trung tâm Báo chí.',
        en: 'Walk 115 meters northwest along the outer side of Hall B to reach the Media Center.'
      }
    }
  },
  {
    id: 'hall_a',
    short: 'Nhà trưng bày A',
    shortLines: ['Nhà trưng bày A', '(VN & Chính)'],
    en: 'Indoor Exhibition Hall A (Vietnam & Main Pavilions)',
    vi: 'Nhà trưng bày trong nhà A (Gian hàng VN & Khí tài chính)',
    svg: { x: 164, y: 132, w: 118, h: 104, fill: '#183B23' },
    descVi: 'Thuộc cụm Khu trưng bày trong nhà (~23.500 m²): gian hàng Tổng cục CNQP, Viettel, Z111, Z181, Z189, radar, tác chiến điện tử và gian hàng quốc tế.',
    dirs: {
      desk1: {
        vi: 'Đi thẳng về phía Đông từ Quầy 1 khoảng 25m là tới cửa Tây Nhà trưng bày A.',
        en: 'Walk straight east from Desk 1 for about 25 meters to enter the west doors of Hall A.'
      },
      desk2: {
        vi: 'Quý khách đang ở ngay sát Nhà A — đi vào cửa ngay phía Tây (bên trái khi nhìn về hướng VIP).',
        en: 'You are right beside Hall A — simply enter through the west doors right next to Desk 2.'
      },
      desk3: {
        vi: 'Đi về phía Tây xuyên qua Nhà B khoảng 135m để sang Nhà trưng bày A.',
        en: 'Walk west through Hall B for about 135 meters to reach Indoor Exhibition Hall A.'
      }
    }
  },
  {
    id: 'hall_b',
    short: 'Nhà trưng bày B',
    shortLines: ['Nhà trưng bày B', '(Quốc tế & B2B)'],
    en: 'Indoor Exhibition Hall B (International & B2B Pavilions)',
    vi: 'Nhà trưng bày trong nhà B (Gian hàng Quốc tế & Kết nối B2B)',
    svg: { x: 306, y: 132, w: 118, h: 104, fill: '#235331' },
    descVi: 'Thuộc cụm Khu trưng bày trong nhà (~23.500 m²): cụm gian hàng quốc gia từ 41 nước/370 doanh nghiệp và khu kết nối đối tác quốc phòng.',
    dirs: {
      desk1: {
        vi: 'Đi thẳng về phía Đông xuyên qua Nhà A và Quầy 2 khoảng 145m là tới Nhà trưng bày B.',
        en: 'Walk straight east through Hall A past Desk 2 for about 145 meters to reach Hall B.'
      },
      desk2: {
        vi: 'Đi vào cửa ngay phía Đông Quầy 2 (bên phải khi nhìn về hướng VIP, cách 15m).',
        en: 'Enter through the east doors right beside Desk 2, just 15 meters away.'
      },
      desk3: {
        vi: 'Đi về phía Tây Bắc khoảng 35m để vào cửa Đông của Nhà trưng bày B.',
        en: 'Walk 35 meters northwest from Desk 3 to enter the east doors of Hall B.'
      }
    }
  },
  {
    id: 'cultural',
    short: 'Văn hóa 3 miền & VR',
    shortLines: ['Văn hóa 3 miền', '& VR MiG-21'],
    en: 'Economic-Defence, 3-Region Cultural Space & VR MiG-21',
    vi: 'Khu Kinh tế – Quốc phòng, Văn hóa 3 miền & Trải nghiệm VR',
    svg: { x: 164, y: 256, w: 124, h: 76, fill: '#7C3AED' },
    descVi: 'Không gian “Việt Nam gấm hoa”, sản phẩm kinh tế – quốc phòng, văn hóa 3 miền, múa rối nước, biểu tượng Thánh Gióng, mô phỏng bay VR MiG-21 & Cờ Tư lệnh.',
    dirs: {
      desk1: {
        vi: 'Đi chếch phải (Đông Nam) dọc cạnh Nam Nhà A khoảng 80m là tới Khu Văn hóa 3 miền & VR.',
        en: 'Head southeast along the south side of Hall A for about 80 meters to reach the Cultural Space and VR zone.'
      },
      desk2: {
        vi: 'Đi về phía Nam từ Quầy 2 khoảng 65m, Khu Văn hóa 3 miền nằm ngay bên phải (phía Tây Nam).',
        en: 'Walk south from Desk 2 for about 65 meters; the Cultural Space and VR zone is on the southwest side.'
      },
      desk3: {
        vi: 'Đi về phía Tây qua Khu Trải nghiệm Quốc phòng khoảng 135m là tới Khu Văn hóa 3 miền & VR.',
        en: 'Walk west past the Defence Experience Zone for about 135 meters to reach the Cultural Space and VR zone.'
      }
    }
  },
  {
    id: 'experience',
    short: 'Trải nghiệm QP (Mới)',
    shortLines: ['Khu Trải nghiệm', 'Quốc phòng', '(~11.000 m²)'],
    en: 'Defence Experience & Military Games Zone (~11,000 m² — New 2026)',
    vi: 'Khu Trải nghiệm Quốc phòng & Trò chơi Quân sự (~11.000 m² — Mới 2026)',
    svg: { x: 300, y: 256, w: 124, h: 76, fill: '#0D9488' },
    descVi: 'Phân khu mới lần đầu tổ chức năm 2026 (~11.000 m²): trải nghiệm bắn súng mô phỏng, kỹ năng quân sự và trò chơi tương tác cho người dân & khách tham quan.',
    dirs: {
      desk1: {
        vi: 'Đi về phía Đông Nam qua cạnh Nam Nhà A và Khu Văn hóa khoảng 155m tới Khu Trải nghiệm Quốc phòng.',
        en: 'Walk southeast past Hall A and the Cultural Space for about 155 meters to reach the Defence Experience Zone.'
      },
      desk2: {
        vi: 'Đi thẳng về phía Nam khoảng 65m (sát cạnh Nam Nhà B) là tới Khu Trải nghiệm Quốc phòng.',
        en: 'Walk straight south from Desk 2 for about 65 meters, just south of Hall B, to the Defence Experience Zone.'
      },
      desk3: {
        vi: 'Đi về phía Tây Nam khoảng 40m là tới ngay lối vào Khu Trải nghiệm Quốc phòng 11.000 m².',
        en: 'Walk 40 meters southwest from Desk 3 to enter the 11,000 m² Defence Experience & Military Games Zone.'
      }
    }
  },
  {
    id: 'food_restroom',
    short: 'Ẩm thực, Halal & WC',
    shortLines: ['Khu Ẩm thực (Halal / Chay), Nhà vệ sinh & Phòng Cầu nguyện'],
    en: 'Food Court (Halal/Veg), Main Restrooms & Prayer Room',
    vi: 'Khu Ẩm thực (Có Halal/Chay), Nhà vệ sinh chính & Phòng Cầu nguyện',
    svg: { x: 164, y: 346, w: 260, h: 60, fill: '#0F766E' },
    descVi: 'Khu dịch vụ chung phía Nam: ẩm thực quốc tế có quầy Halal & đồ chay, cụm nhà vệ sinh lớn có lối xe lăn và phòng cầu nguyện (Prayer Room).',
    dirs: {
      desk1: {
        vi: 'Nhà vệ sinh gần nhất ở cạnh Trạm Y tế (bên trái 45m). Khu Ẩm thực, Halal & Phòng cầu nguyện đi chếch phải (Đông Nam) khoảng 165m.',
        en: 'The nearest restrooms are 45m north next to First Aid. The main Food Court (Halal/Vegetarian) and Prayer Room are 165m southeast.'
      },
      desk2: {
        vi: 'Đi thẳng về phía Nam xuyên qua khu Văn hóa / Trải nghiệm khoảng 120m là tới Khu Ẩm thực, Halal, WC & Phòng cầu nguyện.',
        en: 'Walk straight south from Desk 2 for about 120 meters past the Cultural and Experience Zones to reach the Food Court, Halal counter, Prayer Room, and main restrooms.'
      },
      desk3: {
        vi: 'Đi về phía Tây Nam khoảng 95m (ngay phía Nam Khu Trải nghiệm) là tới Khu Ẩm thực, Halal & cụm WC.',
        en: 'Walk 95 meters southwest (just south of the Experience Zone) for the Food Court, Halal counter, and restrooms.'
      }
    }
  },
  {
    id: 'grandstand',
    short: 'Khán đài & Biểu diễn',
    shortLines: ['Khu Khán đài &', 'Sân Biểu diễn', '(Khai mạc / Đặc công)'],
    en: 'Ceremonial Grandstand & Live Demonstration Arena',
    vi: 'Khu Khán đài & Sân Biểu diễn (Lễ Khai mạc, Bay chào mừng & Đặc công)',
    svg: { x: 448, y: 44, w: 168, h: 96, fill: '#B45309' },
    descVi: 'Phân khu Khán đài chính & Sân thao diễn giáp trục đường băng 02/20: nơi tổ chức Lễ Khai mạc “Bay lên Việt Nam”, đội hình trực thăng/UAV, Đặc công & Quân khuyển.',
    dirs: {
      desk1: {
        vi: 'Đi thẳng hướng Đông qua Nhà A–B tới sân đỗ ngoài trời rồi rẽ trái (hướng Bắc) lên Khán đài chính (tổng 260m).',
        en: 'Walk east through Halls A and B to the airfield apron, then turn left (north) to the Ceremonial Grandstand (260m total).'
      },
      desk2: {
        vi: 'Đi về phía Đông Bắc qua Nhà B và gần Trung tâm Báo chí khoảng 140m là tới Khu Khán đài & Sân biểu diễn.',
        en: 'Head northeast past Hall B and the Media Center for about 140 meters to reach the Ceremonial Grandstand and Live Demo Arena.'
      },
      desk3: {
        vi: 'Đi thẳng về phía Bắc dọc rìa sân đỗ khoảng 105m là tới Khu Khán đài & Sân biểu diễn.',
        en: 'Walk straight north along the apron edge for about 105 meters to the Ceremonial Grandstand and Live Demo Arena.'
      }
    }
  },
  {
    id: 'outdoor',
    short: 'Khu Tĩnh Ngoài trời',
    shortLines: ['Khu Trưng bày', 'Tĩnh Ngoài trời', '(~24.700 m²)', 'Khí tài & Máy bay'],
    en: 'Outdoor Static Display (~24,700 m² — Heavy Armor, SAMs & Aircraft)',
    vi: 'Khu Trưng bày Tĩnh Ngoài trời (~24.700 m² — Sân đỗ giáp Đường băng 02/20)',
    svg: { x: 448, y: 156, w: 168, h: 250, fill: '#334155' },
    descVi: 'Trưng bày 123 vũ khí, trang bị kỹ thuật (80 chủng loại): pháo tự hành PTH-01, xe tăng nhẹ T-1, XCB-01, XTC-02, VCS-01 Trường Sơn, S-125-VT, UAV/UUV và máy bay.',
    dirs: {
      desk1: {
        vi: 'Đi thẳng về phía Đông xuyên qua trục giữa Nhà A và Nhà B khoảng 220m là ra sân đỗ Khu Trưng bày Tĩnh Ngoài trời.',
        en: 'Walk straight east along the central corridor past Halls A and B for about 220 meters onto the Outdoor Static Display apron.'
      },
      desk2: {
        vi: 'Đi thẳng về phía Đông xuyên qua Nhà B khoảng 110m là ra ngay Khu Trưng bày Tĩnh Ngoài trời (gần Quầy 3).',
        en: 'Walk straight east through Hall B for about 110 meters to exit onto the Outdoor Static Display apron near Desk 3.'
      },
      desk3: {
        vi: 'Quý khách đang đứng ngay cửa vào Khu Trưng bày Tĩnh Ngoài trời (trước mặt hướng Đông giáp Đường băng 02/20)!',
        en: 'You are right at the entrance to the Outdoor Static Display — heavy armor, missiles, and aircraft are directly ahead to the east along Runway 02/20!'
      }
    }
  }
];

const MULTILINGUAL_LANGS = [
  { code: 'ru', label: 'Русский (Nga)', tts: 'ru-RU', rtl: false },
  { code: 'zh', label: '中文 (Trung)', tts: 'zh-CN', rtl: false },
  { code: 'fr', label: 'Français (Pháp)', tts: 'fr-FR', rtl: false },
  { code: 'ja', label: '日本語 (Nhật)', tts: 'ja-JP', rtl: false },
  { code: 'ko', label: '한국어 (Hàn)', tts: 'ko-KR', rtl: false },
  { code: 'ar', label: 'العربية (Ả Rập)', tts: 'ar-SA', rtl: true }
];

const MULTILINGUAL_CARDS = [
  {
    id: 'ml1',
    vi: 'Xin chào! Tôi có thể giúp gì cho quý khách?',
    en: 'Welcome! How may I assist you?',
    ru: 'Добро пожаловать! Чем я могу вам помочь?',
    zh: '您好！请问有什么可以帮您？',
    fr: 'Bienvenue ! Comment puis-je vous aider ?',
    ja: 'ようこそ！何かお手伝いできますか？',
    ko: '환영합니다! 무엇을 도와드릴까요?',
    ar: 'أهلاً بكم! كيف يمكنني مساعدتكم؟'
  },
  {
    id: 'ml2',
    vi: 'Xin vui lòng chờ một chút — tôi đang gọi cán bộ / phiên dịch hỗ trợ.',
    en: 'Please wait one moment — I am calling an officer / interpreter to assist you.',
    ru: 'Пожалуйста, подождите минуту — я вызываю офицера связи / переводчика.',
    zh: '请稍等片刻，我正在为您联系工作人员/翻译。',
    fr: 'Veuillez patienter un instant — j’appelle un officier / interprète pour vous aider.',
    ja: '少々お待ちください。担当官・通訳をお呼びしております。',
    ko: '잠시만 기다려 주세요. 담당자/통역관을 부르고 있습니다.',
    ar: 'يرجى الانتظار لحظة — أنا أتصل بضابط الاتصال / المترجم لمساعدتكم.'
  },
  {
    id: 'ml3',
    vi: 'Vui lòng xuất trình Mã QR đăng ký và Hộ chiếu của quý khách.',
    en: 'Please show your registration QR code and passport.',
    ru: 'Пожалуйста, предъявите ваш QR-код регистрации и паспорт.',
    zh: '请出示您的注册二维码和护照。',
    fr: 'Veuillez présenter votre code QR d’inscription et votre passeport.',
    ja: '登録QRコードとパスポートをご提示ください。',
    ko: '등록 QR 코드와 여권을 보여 주세요.',
    ar: 'يرجى إظهار رمز التسجيل (QR) وجواز السفر الخاص بكم.'
  },
  {
    id: 'ml4',
    vi: 'Hôm nay (10–11/12) chỉ dành cho khách thương mại. Mở cửa tự do vào 12–13/12.',
    en: 'Dec 10–11 are for trade visitors only. Free public admission is on Dec 12–13.',
    ru: '10–11 декабря — только для специалистов. Свободный вход для всех — 12–13 декабря.',
    zh: '12月10–11日仅限专业观众，12月12–13日免费向公众开放。',
    fr: 'Les 10–11 décembre sont réservés aux professionnels. Entrée libre les 12–13 décembre.',
    ja: '12月10〜11日は関係者専用日です。一般公開は12月12〜13日です。',
    ko: '12월 10~11일은 비즈니스 관람일입니다. 일반 무료 개방은 12월 12~13일입니다.',
    ar: 'يومان 10 و11 ديسمبر للزوار التجاريين فقط. الدخول المجاني للجمهور يومي 12 و13 ديسمبر.'
  },
  {
    id: 'ml5',
    vi: 'Nhà vệ sinh ở lối này (đi thẳng / rẽ theo hướng tôi chỉ).',
    en: 'The restrooms are in this direction.',
    ru: 'Туалеты находятся в этом направлении.',
    zh: '洗手间在这个方向。',
    fr: 'Les toilettes se trouvent dans cette direction.',
    ja: 'お手洗いはこちらの方向です。',
    ko: '화장실은 이쪽 방향입니다.',
    ar: 'دورات المياه في هذا الاتجاه.'
  },
  {
    id: 'ml6',
    vi: 'Xin mời ngồi nghỉ — tôi đang gọi Tổ Y tế (First Aid) tới ngay!',
    en: 'Please sit and rest — I am calling the First Aid medical team right now!',
    ru: 'Пожалуйста, присядьте — я немедленно вызываю медицинскую службу!',
    zh: '请坐下休息，我正在立即呼叫医疗急救小组！',
    fr: 'Veuillez vous asseoir — j’appelle immédiatement l’équipe médicale !',
    ja: 'こちらにお座りください。ただいま救護班を呼んでいます！',
    ko: '여기에 앉아 쉬세요. 지금 바로 응급 의료팀을 부르고 있습니다!',
    ar: 'يرجى الجلوس والراحة — أنا أتصل بفريق الإسعافات الأولية فوراً!'
  },
  {
    id: 'ml7',
    vi: 'Khu vực hạn chế — xin vui lòng KHÔNG chụp ảnh hoặc quay phim tại đây.',
    en: 'Restricted area — photography and video recording are not permitted here.',
    ru: 'Ограниченная зона — фото- и видеосъёмка здесь запрещены.',
    zh: '此为限制区域，请勿拍照或录像。',
    fr: 'Zone réglementée — les photos et vidéos ne sont pas autorisées ici.',
    ja: '制限区域のため、ここでの写真・動画撮影はご遠慮ください。',
    ko: '제한 구역입니다. 이곳에서는 사진 및 동영상 촬영이 금지되어 있습니다.',
    ar: 'منطقة محظورة — يُمنع التصوير الفوتوغرافي أو الفيديو هنا.'
  },
  {
    id: 'ml8',
    vi: 'Mất đồ / Hộ chiếu: Xin giữ bình tĩnh, chúng tôi đang báo An ninh & 3 Quầy tìm ngay.',
    en: 'Lost item / passport: Please stay calm — we are alerting Security and all 3 desks now.',
    ru: 'Потеря вещей / паспорта: сохраняйте спокойствие, мы уже уведомили службу безопасности и все 3 стойки.',
    zh: '物品/护照遗失：请保持冷静，我们正在通知安保和全部3个咨询台寻找。',
    fr: 'Objet / passeport perdu : gardez votre calme, nous alertons la sécurité et les 3 comptoirs.',
    ja: '紛失物・パスポート：ご安心ください。警備隊と全3か所の案内所に連絡しています。',
    ko: '분실물/여권: 안심하세요. 보안팀과 3개 안내 데스크에 즉시 알리고 있습니다.',
    ar: 'فقدان غرض أو جواز سفر: يرجى الهدوء، نقوم الآن بإبلاغ الأمن وجميع مكاتب الاستعلامات الثلاثة.'
  },
  {
    id: 'ml9',
    vi: 'Lạc người thân / trẻ em: Xin ở yên tại quầy, chúng tôi đang phát thông báo tìm ngay.',
    en: 'Lost child / family member: Please stay right here — Security is searching immediately.',
    ru: 'Потерялся ребёнок / спутник: пожалуйста, оставайтесь здесь, служба безопасности уже ищет.',
    zh: '人员/儿童走失：请留在此处，安保人员正在立即寻找。',
    fr: 'Enfant / proche égaré : veuillez rester ici, la sécurité lance les recherches immédiatement.',
    ja: '迷子・はぐれた方：ここでお待ちください。警備チームが直ちに捜索しています。',
    ko: '미아/일행 분실: 이곳에 계세요. 보안팀이 즉시 찾고 있습니다.',
    ar: 'فقدان طفل أو فرد من العائلة: يرجى البقاء هنا، فريق الأمن يبحث الآن فوراً.'
  },
  {
    id: 'ml10',
    vi: 'Bến Xe buýt trung chuyển miễn phí & Điểm đón Taxi/Grab nằm ngoài Cổng A (rẽ phải).',
    en: 'Free Shuttle Bus & Taxi/Grab pick-up are outside Gate A, to the right.',
    ru: 'Бесплатный шаттл и стоянка такси/Grab — снаружи у Ворот А, справа.',
    zh: '免费接驳巴士及出租车/Grab上车点在A门外右侧。',
    fr: 'La navette gratuite et la zone Taxi/Grab se trouvent à l’extérieur de la Porte A, à droite.',
    ja: '無料シャトルバスとタクシー/Grab乗り場はAゲートを出て右側です。',
    ko: '무료 셔틀버스 및 택시/그랩 승차장은 A게이트 밖 오른쪽에 있습니다.',
    ar: 'الحافلة المجانية ونقطة التاكسي/Grab تقع خارج البوابة A إلى اليمين.'
  },
  {
    id: 'ml11',
    vi: 'Khu Ẩm thực có đồ Halal / đồ chay và Phòng cầu nguyện ở gần Nhà trưng bày B.',
    en: 'Halal & vegetarian food and the Prayer Room are located near Hall B.',
    ru: 'Зона питания (халяль / вегетарианское) и комната для молитвы находятся рядом с Залом B.',
    zh: '清真/素食餐饮区和祈祷室位于B馆附近。',
    fr: 'Les repas Halal/végétariens et la salle de prière se trouvent près du Hall B.',
    ja: 'ハラール・ベジタリアン対応のフードコートと礼拝室はBホールの近くです。',
    ko: '할랄/채식 푸드코트와 기도실은 B홀 근처에 있습니다.',
    ar: 'يتوفر الطعام الحلال والنباتي وغرفة الصلاة بالقرب من القاعة B.'
  },
  {
    id: 'ml12',
    vi: 'Triển lãm sắp đóng cửa (17:00 ngày 10–12/12; 15:00 ngày 13/12). Xin cảm ơn quý khách!',
    en: 'The expo is closing soon (17:00 on Dec 10–12; 15:00 on Dec 13). Thank you for visiting!',
    ru: 'Выставка скоро закрывается (17:00 — 10–12 дек.; 15:00 — 13 дек.). Спасибо за визит!',
    zh: '展览即将闭馆（12月10–12日17:00；12月13日15:00）。感谢您的参观！',
    fr: 'Le salon va bientôt fermer (17h00 du 10 au 12 déc. ; 15h00 le 13 déc.). Merci de votre visite !',
    ja: 'まもなく閉館時間です（12/10〜12は17:00、12/13は15:00）。ご来場ありがとうございました！',
    ko: '전시회가 곧 마감됩니다 (12/10~12 17:00, 12/13 15:00). 방문해 주셔서 감사합니다!',
    ar: 'سيُغلق المعرض قريباً (17:00 أيام 10–12 ديسمبر؛ 15:00 يوم 13 ديسمبر). شكراً لزيارتكم!'
  }
];

const CROSS_CULTURAL_GUIDE = [
  {
    region: 'Đoàn Hồi giáo (Trung Đông, Malaysia, Indonesia, Brunei, Pakistan, Thổ Nhĩ Kỳ)',
    icon: 'moon',
    dos: [
      'Chủ động hướng dẫn Khu ẩm thực Halal và Phòng cầu nguyện (Prayer Room & Qibla) gần Nhà B.',
      'Chờ khách nữ/nam khác giới chủ động đưa tay ra trước khi bắt tay; nếu khách đặt tay lên ngực, đáp lại bằng cái gật đầu trang trọng kèm đặt tay phải lên ngực.',
      'Dùng tay phải (hoặc cả hai tay) khi trao tài liệu, danh thiếp, nước uống.'
    ],
    avoid: 'Tuyệt đối không mời đồ ăn có thịt heo hoặc đồ uống có cồn trong tiệc trà/tiệc nhẹ.'
  },
  {
    region: 'Đoàn Ấn Độ & Nam Á',
    icon: 'sparkles',
    dos: [
      'Gọi đúng học vị/quân hàm (chú ý Ấn Độ dùng hệ quân hàm Anh: Brigadier, Commodore, Air Commodore — cấp 1 sao OF-6).',
      'Xác nhận trước nhu cầu ăn chay (Vegetarian) khi mời tiệc hoặc chỉ điểm ăn uống.',
      'Cái lắc đầu nhẹ sang hai bên thường mang nghĩa “Đồng ý / Tôi hiểu” chứ không phải từ chối.'
    ],
    avoid: 'Tránh đề xuất thực đơn thịt bò; không gọi nhầm cấp Brigadier (Chuẩn tướng) thành Thiếu tướng.'
  },
  {
    region: 'Đoàn Đông Á (Nhật Bản, Hàn Quốc, Trung Quốc)',
    icon: 'handshake',
    dos: [
      'Trao và nhận danh thiếp bằng HAI TAY, đọc kỹ chức danh 2–3 giây rồi cất trang trọng vào hộp/túi áo ngực.',
      'Chú trọng đúng thứ tự cấp bậc khi đón tiếp, xếp chỗ ngồi và giới thiệu đoàn.',
      'Chuẩn bị sẵn bản in tiếng Anh rõ ràng thông số hoặc lịch họp để đối phương tiện đối chiếu.'
    ],
    avoid: 'Không đút danh thiếp ngay vào túi quần sau hoặc viết nguệch ngoạc lên danh thiếp trước mặt khách.'
  },
  {
    region: 'Đoàn Nga, Đông Âu & NATO / Phương Tây (Mỹ, Anh, Pháp, EU, Úc)',
    icon: 'shield',
    dos: [
      'Đúng giờ tuyệt đối theo định dạng 24h (09:00, 14:30); luôn xác nhận rõ nếu có thay đổi lịch trình.',
      'Phân biệt rõ quân hàm Hải quân (Captain = Đại tá HQ, Commander = Trung tá HQ) và chức danh Permanent Secretary.',
      'Thẳng thắn, lịch sự, trung lập khi trả lời về chính sách quốc phòng “4 Không” và quy định bảo mật.'
    ],
    avoid: 'Tránh nói chung chung “very cheap” hay “top secret” — hãy dùng “cost-effective” và “classified parameter”.'
  }
];

const HANOI_EMERGENCY_INFO = [
  { name: 'Cấp cứu Y tế Quốc gia (Ambulance)', phone: '115', note: 'Gọi khẩn cấp ngoài phạm vi Trạm Y tế Gia Lâm' },
  { name: 'Cảnh sát Phản ứng nhanh (Police)', phone: '113', note: 'Hỗ trợ an ninh trật tự ngoài khu vực triển lãm' },
  { name: 'Cứu hỏa / PCCC (Fire & Rescue)', phone: '114', note: 'Sự cố cháy nổ, cứu nạn cứu hộ' },
  { name: 'Bệnh viện TWQĐ 108 (Số 1 Trần Hưng Đạo)', phone: '02462784126', note: 'Cách Sân bay Gia Lâm ~6 km (15–20 phút qua cầu Chương Dương / Vĩnh Tuy)' },
  { name: 'Bệnh viện Đa khoa Đức Giang (Long Biên)', phone: '02438271413', note: 'Gần nhất phía Gia Lâm / Long Biên (~4.5 km, 10–12 phút)' },
  { name: 'Bệnh viện Việt Pháp Hà Nội (Quốc tế)', phone: '02435771100', note: 'Có bác sĩ nói tiếng Anh/Pháp — hỗ trợ bảo hiểm du lịch quốc tế (~9 km)' }
];

const HANOI_QUICK_GUIDE = [
  { title: 'Từ Sân bay Gia Lâm → Hồ Hoàn Kiếm / Trung tâm Hà Nội', detail: 'Khoảng 6–7 km (15–25 phút bằng Taxi/Grab qua cầu Chương Dương hoặc cầu Vĩnh Tuy; giờ tan tầm có thể 30–40 phút).' },
  { title: 'Từ Sân bay Gia Lâm → Sân bay Quốc tế Nội Bài (HAN)', detail: 'Khoảng 28–30 km (35–50 phút qua QL5 kéo dài – cầu Đông Trù – Võ Nguyên Giáp). Nên nhắc khách đi trước giờ bay quốc tế ít nhất 3 tiếng.' },
  { title: 'Đặt xe Taxi / Grab khi phân luồng giao thông', detail: 'Hướng dẫn khách đi xe buýt trung chuyển miễn phí ra ngoài vùng cấm dừng/đỗ (Nguyễn Văn Cừ / Nguyễn Sơn), sau đó đặt Grab hoặc đón Taxi chính hãng (Mai Linh, G7, Xanh SM).' },
  { title: 'Đổi tiền, Thanh toán & SIM 4G', detail: 'Chấp nhận thẻ Visa/Mastercard tại đa số khách sạn, trung tâm thương mại; tiền mặt VND nên dùng cho taxi/ăn nhẹ. Điểm mua eSIM/SIM 4G Viettel có tại sân bay và các cửa hàng trên phố Nguyễn Văn Cừ.' }
];
