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
    badge: 'Mở cửa tự do (Miễn phí)',
    badgeType: 'public',
    hours: '09:00 – 17:00',
    accessVi: 'Mở cửa tự do cho Nhân dân & khách quốc tế (không giới hạn độ tuổi; đăng ký QR qua Viettel Tammi + mang CCCD/Hộ chiếu).',
    accessEn: 'Free public admission (09:00–17:00). Register QR pass via Viettel Tammi/Expo portal and bring Passport or ID.',
    events: [
      { time: '09:00', titleVi: 'Mở cửa đón khách tham quan tự do tại Cổng A & Cổng B', titleEn: 'Gates Open for Free Public Admission (Gate A & Gate B)', announce: 'Welcome! Today is a free public admission day. The expo is open from 09:00 to 17:00.' },
      { time: '09:30 – 10:30', titleVi: 'Trình diễn Võ thuật Đặc công & Huấn luyện Quân khuyển Biên phòng (Khu Ngoài trời)', titleEn: 'Special Forces Martial Arts & Border Guard K9 Live Demo (Outdoor Arena)', announce: 'The Special Forces and K9 live demonstration is scheduled for 09:30 at the Outdoor Demonstration Arena.' },
      { time: '10:00 – 16:30', titleVi: 'Tham quan Khí tài Ngoài trời (PTH-01, T-1, XCB-01, UAV/UUV), Trải nghiệm VR & Múa rối nước', titleEn: 'Outdoor Static Display, VR Simulators & Cultural Performances', announce: 'Explore the outdoor static display, MiG-21 VR simulator, and water puppetry shows throughout the day.' },
      { time: '16:30 – 17:00', titleVi: 'Thông báo kết thúc ngày tham quan & Điều phối xe trung chuyển', titleEn: 'Closing Announcement & Shuttle Bus Coordination', announce: 'The exhibition closes at 17:00. Please head toward the Shuttle Pick-up Zone at Gate A.' }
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
    en: 'Gate A, Security Screening & Registration',
    vi: 'Cổng A, Soi chiếu An ninh & Quầy Cấp/In thẻ',
    svg: { x: 20, y: 245, w: 125, h: 65, fill: '#B91C1C' },
    descVi: 'Điểm kiểm tra QR/Hộ chiếu, quầy in lại thẻ thương mại bị lỗi, và làn ưu tiên cho người cao tuổi/xe lăn.',
    dirs: {
      desk1: {
        vi: 'Ngay phía sau lưng Quầy 1 (cách 20m về phía cổng chính).',
        en: 'Right behind Information Desk 1, just 20 meters toward the main entrance.'
      },
      desk2: {
        vi: 'Đi thẳng ra sảnh chính Nhà A, rẽ trái đi khoảng 150m ra Cổng A.',
        en: 'Exit the Main Hall straight ahead, turn left, and walk about 150 meters to Gate A.'
      },
      desk3: {
        vi: 'Đi dọc lối đi bộ có mái che hướng về Nhà A khoảng 220m, Cổng A nằm bên phải.',
        en: 'Follow the shaded walkway toward Hall A for about 220 meters; Gate A is on your right.'
      }
    }
  },
  {
    id: 'hall_a',
    short: 'Nhà trưng bày A',
    en: 'Indoor Exhibition Hall A (Vietnam & Main Pavilions)',
    vi: 'Nhà trưng bày trong nhà A (Gian hàng VN & Quốc tế chính)',
    svg: { x: 165, y: 125, w: 165, h: 95, fill: '#183B23' },
    descVi: 'Khu trưng bày các doanh nghiệp QP Việt Nam (Viettel, Tổng cục CNQP, Z111, Z181...), khí tài điện tử, radar và gian hàng quốc tế.',
    dirs: {
      desk1: {
        vi: 'Đi thẳng từ Quầy 1 khoảng 60m là tới cửa chính Nhà trưng bày A.',
        en: 'Walk straight ahead from Desk 1 for about 60 meters to reach the main entrance of Hall A.'
      },
      desk2: {
        vi: 'Quý khách đang ở ngay sảnh kết nối Nhà A — đi vào cửa bên trái.',
        en: 'You are right next to Hall A — simply enter through the doors on your left.'
      },
      desk3: {
        vi: 'Đi từ khu ngoài trời vào cửa sau của Nhà A (cách 90m về hướng Bắc).',
        en: 'Walk 90 meters toward the indoor complex and enter Hall A via the south connecting doors.'
      }
    }
  },
  {
    id: 'hall_b',
    short: 'Nhà trưng bày B',
    en: 'Indoor Exhibition Hall B (International & B2B)',
    vi: 'Nhà trưng bày trong nhà B (Gian hàng Quốc tế & Phòng cầu nguyện)',
    svg: { x: 350, y: 125, w: 155, h: 95, fill: '#235331' },
    descVi: 'Cụm gian hàng quốc gia từ 37 nước, khu vực kết nối đối tác và Phòng cầu nguyện (Prayer Room) yên tĩnh.',
    dirs: {
      desk1: {
        vi: 'Đi thẳng qua Nhà A (hoặc lối hành lang nối bên phải) khoảng 150m để sang Nhà B.',
        en: 'Go straight through Hall A or take the right-hand corridor for 150 meters to reach Hall B.'
      },
      desk2: {
        vi: 'Rẽ phải từ Quầy 2, đi thẳng 40m là tới cửa vào Nhà B.',
        en: 'Turn right from Desk 2 and walk straight 40 meters to the Hall B entrance.'
      },
      desk3: {
        vi: 'Đi hướng lên tòa nhà bên phải từ khu ngoài trời (khoảng 110m).',
        en: 'Head toward the indoor building on your right from the apron, about 110 meters away.'
      }
    }
  },
  {
    id: 'vip_b2b',
    short: 'VIP Lounge & B2B',
    en: 'VIP Reception Lounge, Bilateral Rooms & B2B Center',
    vi: 'Khu VIP, Phòng Họp Song phương & Trung tâm B2B',
    svg: { x: 165, y: 20, w: 195, h: 80, fill: '#92400E' },
    descVi: 'Khu vực dành riêng cho Đoàn Lãnh đạo, Tùy viên Quốc phòng, ký kết MoU và hội thảo quốc tế. Yêu cầu thẻ VIP/B2B.',
    dirs: {
      desk1: {
        vi: 'Quý khách vui lòng chờ 1 phút để Sĩ quan Liên lạc đón, hoặc đi theo làn VIP bên trái Nhà A (120m).',
        en: 'Please follow the dedicated VIP lane along the left side of Hall A for 120 meters, or allow me to call a Liaison Officer to escort you.'
      },
      desk2: {
        vi: 'Đi lên cầu thang/thang máy ngay phía sau Quầy 2 theo biển chỉ dẫn VIP & B2B.',
        en: 'Take the VIP corridor directly behind Desk 2 following the gold “VIP & B2B Center” signs.'
      },
      desk3: {
        vi: 'Đi vào khu trong nhà tới Quầy 2 rồi rẽ theo hành lang VIP phía Bắc (160m).',
        en: 'Enter the main indoor concourse toward Desk 2, then follow the VIP signs to the north wing (160m).'
      }
    }
  },
  {
    id: 'media',
    short: 'Trung tâm Báo chí',
    en: 'International Media Center (Press Room)',
    vi: 'Trung tâm Báo chí (Media Center)',
    svg: { x: 380, y: 20, w: 125, h: 80, fill: '#1D4ED8' },
    descVi: 'Nơi cấp Press Kit, hỗ trợ phỏng vấn chính thức, Wi-Fi tốc độ cao cho phóng viên trong nước & quốc tế.',
    dirs: {
      desk1: {
        vi: 'Đi qua sảnh nối Nhà A–B tới Quầy 2, rẽ trái đi tiếp 50m về phía góc Đông Bắc.',
        en: 'Walk through the central concourse to Desk 2, then continue 50 meters to the Media Center on the northeast wing.'
      },
      desk2: {
        vi: 'Đi thẳng hướng cổng nối phía sau bên phải Quầy 2 khoảng 50m (có biển xanh Media Center).',
        en: 'Walk straight 50 meters behind Desk 2 to your right; look for the blue “Media Center” signage.'
      },
      desk3: {
        vi: 'Vào cửa Nhà B, đi xuyên thẳng lên góc phía sau bên phải (140m).',
        en: 'Enter Hall B and walk straight through to the rear right corner (about 140 meters).'
      }
    }
  },
  {
    id: 'cultural',
    short: 'Khu Văn hóa & VR',
    en: 'Cultural Space “Viet Nam Gam Hoa” & VR MiG-21 Zone',
    vi: 'Không gian Văn hóa “Việt Nam gấm hoa” & Trải nghiệm VR',
    svg: { x: 525, y: 125, w: 135, h: 95, fill: '#7C3AED' },
    descVi: 'Trình diễn múa rối nước, nghệ thuật điêu khắc ánh sáng, biểu tượng Thánh Gióng, mô phỏng bay VR MiG-21 và Cờ Tư lệnh.',
    dirs: {
      desk1: {
        vi: 'Đi thẳng qua khu sảnh giữa Nhà A và Nhà B, khu Văn hóa nằm ngay tiếp giáp cuối Nhà B (200m).',
        en: 'Walk straight along the main concourse past Hall A and Hall B; the Cultural Space is right at the far end (200m).'
      },
      desk2: {
        vi: 'Rẽ phải đi dọc hành lang Nhà B khoảng 90m là tới Không gian Văn hóa & VR.',
        en: 'Turn right and walk 90 meters past Hall B to reach the Cultural Space and VR simulator zone.'
      },
      desk3: {
        vi: 'Rẽ phải dọc sân trưng bày ngoài trời khoảng 80m, khu Văn hóa nằm ngay bên trái.',
        en: 'Walk 80 meters to the right along the outdoor apron; the Cultural Pavilion is directly on your left.'
      }
    }
  },
  {
    id: 'outdoor',
    short: 'Khu Tĩnh Ngoài trời',
    en: 'Outdoor Static Display & Live Demo Arena',
    vi: 'Khu Trưng bày Tĩnh Ngoài trời & Sân Thao diễn',
    svg: { x: 220, y: 240, w: 300, h: 105, fill: '#334155' },
    descVi: 'Khu vực máy bay, trực thăng, pháo tự hành PTH-01, xe tăng T-1, XCB-01, VCS-01, tên lửa phòng không và sân biểu diễn Đặc công.',
    dirs: {
      desk1: {
        vi: 'Rẽ phải ngay sau Quầy 1, đi thẳng 80m ra sân đỗ máy bay ngoài trời.',
        en: 'Turn right right past Desk 1 and walk 80 meters straight onto the outdoor airfield apron.'
      },
      desk2: {
        vi: 'Đi thẳng ra cửa phía Nam giữa Nhà A và Nhà B (cách 50m).',
        en: 'Exit via the South doors between Hall A and Hall B — the outdoor static display is 50 meters straight ahead.'
      },
      desk3: {
        vi: 'Quý khách đang đứng ngay trung tâm Khu Trưng bày Tĩnh Ngoài trời!',
        en: 'You are right in the heart of the Outdoor Static Display! Heavy armor is to your left and air defence/aircraft are straight ahead.'
      }
    }
  },
  {
    id: 'firstaid',
    short: 'Y tế & Mẹ và Bé',
    en: 'First Aid Station & Mother-and-Baby Room',
    vi: 'Trạm Y tế Cấp cứu (First Aid) & Phòng Mẹ và Bé',
    svg: { x: 20, y: 125, w: 125, h: 65, fill: '#DC2626' },
    descVi: 'Trạm quân y trực 24/7 trong giờ mở cửa, có xe cứu thương chờ sẵn, nước bù điện giải và phòng nghỉ cho mẹ và bé.',
    dirs: {
      desk1: {
        vi: 'Rẽ trái từ Quầy 1 đi dọc sảnh Nhà A khoảng 45m (có biển chữ thập đỏ).',
        en: 'Turn left from Desk 1 and walk 45 meters along the west side of Hall A — look for the red cross First Aid sign.'
      },
      desk2: {
        vi: 'Đi qua Nhà A về phía cửa Tây khoảng 100m; nếu khẩn cấp, hãy ngồi đây để chúng tôi gọi Tổ Y tế ra ngay.',
        en: 'Walk 100 meters through Hall A to the west side. If this is urgent, please sit right here and I will call our medical team immediately.'
      },
      desk3: {
        vi: 'Đi hướng về Cổng A theo lối râm bên trái Nhà A (140m). Nếu khách mệt, hãy ngồi tại Quầy 3 để xe y tế tới đón.',
        en: 'Head 140 meters toward Gate A along the shaded side of Hall A. If anyone feels unwell, please stay seated here and we will dispatch First Aid.'
      }
    }
  },
  {
    id: 'food_restroom',
    short: 'Ẩm thực, Halal & WC',
    en: 'Food Court (Halal/Veg), Restrooms & Prayer Room',
    vi: 'Khu Ẩm thực (Có Halal/Chay), Nhà vệ sinh & Phòng cầu nguyện',
    svg: { x: 540, y: 240, w: 120, h: 105, fill: '#0F766E' },
    descVi: 'Khu ăn uống quốc tế có quầy Halal & đồ chay, cụm nhà vệ sinh sạch sẽ có lối xe lăn, và phòng cầu nguyện gần góc Nhà B.',
    dirs: {
      desk1: {
        vi: 'Nhà vệ sinh gần nhất ở cạnh Trạm Y tế (bên trái 50m). Khu Ẩm thực & Halal ở cuối dãy bên phải ngoài trời (220m).',
        en: 'The nearest restrooms are 50m to your left next to First Aid. The Food Court with Halal and vegetarian options is 220m to the right past Hall B.'
      },
      desk2: {
        vi: 'Đi thẳng hướng Nhà B ra cửa Đông Nam khoảng 95m tới Khu Ẩm thực, Halal và cụm Nhà vệ sinh lớn.',
        en: 'Walk 95 meters southeast past Hall B to reach the Food Court (Halal/Vegetarian), Prayer Room, and main restrooms.'
      },
      desk3: {
        vi: 'Đi thẳng về phía bên phải khu ngoài trời khoảng 65m là tới Khu Ẩm thực và cụm Nhà vệ sinh.',
        en: 'Walk straight 65 meters to the right edge of the outdoor apron for the Food Court, Halal counter, and restrooms.'
      }
    }
  },
  {
    id: 'shuttle',
    short: 'Xe buýt & Grab/Taxi',
    en: 'Shuttle Bus Pick-up & Taxi / Grab Drop-off Zone',
    vi: 'Bến Xe trung chuyển Miễn phí & Điểm đón Grab / Taxi',
    svg: { x: 20, y: 325, w: 175, h: 48, fill: '#0369A1' },
    descVi: 'Xe buýt trung chuyển chạy mỗi 10–15 phút ra bãi đỗ xe chính & điểm đón Grab/Taxi ngoài khu vực phân luồng.',
    dirs: {
      desk1: {
        vi: 'Đi ra ngoài Cổng A rồi rẽ phải 30m là tới Bến xe trung chuyển và điểm đón Taxi/Grab.',
        en: 'Exit Gate A and turn right for 30 meters to reach the complimentary Shuttle Bus bays and Taxi/Grab pick-up zone.'
      },
      desk2: {
        vi: 'Đi ra hướng Cổng A (160m), qua cổng kiểm soát rẽ phải 30m tới Bến xe trung chuyển.',
        en: 'Head 160 meters toward Gate A; once outside the gate, turn right for 30 meters to the Shuttle Pick-up Zone.'
      },
      desk3: {
        vi: 'Đi dọc lối đi bộ về hướng Cổng A (230m) để ra Bến xe trung chuyển và điểm đón Taxi/Grab.',
        en: 'Follow the main exit path 230 meters toward Gate A for the Shuttle Bus bays and Taxi/Grab pick-up point.'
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

const SHOWCASE_PITCHES_2026 = [
  {
    id: 'sp1',
    tag: 'Tổng quan Expo 2026',
    title: 'Giới thiệu nhanh Triển lãm 2026 (30 giây)',
    en: 'Welcome to the third Vietnam International Defence Expo 2026 at Gia Lam Airport, Hanoi. Spanning over 123,000 square meters with 282 exhibitors from 37 countries, this year’s Expo highlights Vietnam’s growing defence self-reliance under the theme “Peace, Friendship, Cooperation for Mutual Development.”',
    vi: 'Chào mừng quý vị đến với Triển lãm Quốc phòng quốc tế Việt Nam lần thứ 3 năm 2026 tại Sân bay Gia Lâm, Hà Nội. Trên diện tích hơn 123.000 m² với 282 đầu mối từ 37 quốc gia, triển lãm tôn vinh bước tiến tự chủ công nghiệp quốc phòng của Việt Nam theo chủ đề “Hòa bình, Hữu nghị, Hợp tác cùng phát triển”.'
  },
  {
    id: 'sp2',
    tag: 'Lục quân & Tăng Thiết giáp',
    title: 'Pháo tự hành PTH-01, Tăng nhẹ T-1 & XCB-01 / XTC-02',
    en: 'At our outdoor static display, Vietnam’s domestic defence factories unveil next-generation land platforms, including the PTH-01 self-propelled howitzer, the debut T-1 light tank, the amphibious XCB-01 infantry fighting vehicle, and the XTC-02 armored personnel carrier — all engineered for high tactical mobility.',
    vi: 'Tại khu trưng bày tĩnh ngoài trời, các nhà máy quốc phòng Việt Nam giới thiệu các nền tảng lục quân thế hệ mới gồm pháo tự hành PTH-01, xe tăng hạng nhẹ T-1 ra mắt lần đầu, xe chiến đấu bộ binh lội nước XCB-01 và xe thiết giáp XTC-02 với khả năng cơ động chiến thuật cao.'
  },
  {
    id: 'sp3',
    tag: 'Tên lửa & Phòng không',
    title: 'Tổ hợp VCS-01 Trường Sơn & Phòng không S-125-VT',
    en: 'Viettel High Tech presents Vietnam’s domestically developed VCS-01 Truong Son coastal defence missile complex alongside the modernized S-125-VT air defence system and 3D surveillance radars, offering integrated, network-centric coastal and airspace protection.',
    vi: 'Viettel High Tech giới thiệu tổ hợp tên lửa phòng thủ bờ biển VCS-01 Trường Sơn do Việt Nam tự phát triển, cùng tổ hợp phòng không nâng cấp S-125-VT và các đài radar cảnh giới 3D, tạo lá chắn bảo vệ vùng biển và bầu trời đồng bộ theo mạng.'
  },
  {
    id: 'sp4',
    tag: 'UAV, UUV & Chống UAV',
    title: 'Hệ sinh thái Không người lái & C-UAS (Nhà máy Z181)',
    en: 'Unmanned and counter-unmanned technologies take center stage in 2026, featuring reconnaissance and glide-bomb UAVs, unmanned underwater vehicles (UUVs), and Factory Z181’s new handheld RF drone jammers and CMOS digital sights.',
    vi: 'Công nghệ không người lái và phòng chống UAV là tâm điểm năm 2026, gồm UAV trinh sát và mang bom lượn, phương tiện ngầm UUV, cùng thiết bị gây nhiễu UAV cầm tay và kính ngắm số CMOS mới nhất của Nhà máy Z181.'
  },
  {
    id: 'sp5',
    tag: 'Vũ khí Bộ binh & Mô phỏng VR',
    title: 'Súng STV (Z111) & Trải nghiệm Mô phỏng VR MiG-21',
    en: 'Inside Hall A and the Cultural Space, guests can inspect Factory Z111’s STV-380 and STV-215 assault rifle family and experience our cutting-edge VR combat simulators, including a virtual MiG-21 flight cockpit and armored vehicle crew trainers.',
    vi: 'Trong Nhà A và Khu Văn hóa, khách tham quan có thể xem dòng súng trường tiến công STV-380/STV-215 của Nhà máy Z111 và trực tiếp trải nghiệm hệ thống mô phỏng tác chiến thực tế ảo VR, gồm buồng lái MiG-21 và huấn luyện kíp xe thiết giáp.'
  },
  {
    id: 'sp6',
    tag: 'Ngoại giao Quốc phòng',
    title: 'Thông điệp Chính sách “4 Không” & Hợp tác CNQP',
    en: 'Vietnam pursues an independent, peaceful, and self-defence military policy anchored in our “Four No’s” principle. Through this Expo, we welcome transparent defence cooperation, technology transfer, and co-production with partners worldwide for regional peace and stability.',
    vi: 'Việt Nam kiên trì đường lối quốc phòng độc lập, hòa bình, tự vệ gắn với nguyên tắc “4 Không”. Thông qua triển lãm này, chúng tôi hoan nghênh hợp tác quốc phòng minh bạch, chuyển giao công nghệ và đồng sản xuất với các đối tác quốc tế vì hòa bình, ổn định khu vực.'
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
