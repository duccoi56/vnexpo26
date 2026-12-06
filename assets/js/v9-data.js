/* ==========================================================================
   VN DEFENCE EXPO 2026 — V9 PHASE 3 DATA MODULE
   - 4 New High-Difficulty Role-Play Scenarios (rp11–rp14, total 14 scenarios)
   - Role Categorization for All 14 Roleplays
   - 40 New Role-Based Quiz Questions (total 80 questions: 20 per track)
   - 10 Comprehensive VN 2026 Equipment Elevator Pitches with Technical SVG Silhouettes
   - 10 Military & Diplomatic Pronunciation Traps Guide
   - Visual Rank Insignia Helpers (SVG Stars / Bars / Naval Stripes)
   ========================================================================== */

const V9_ROLEPLAY_CATS = [
  { id: 'all', label: 'Tất cả (14)' },
  { id: 'liaison', label: 'Đối ngoại & VIP (5)' },
  { id: 'exhibitor', label: 'Gian hàng & B2B (4)' },
  { id: 'infodesk', label: 'Quầy Thông tin (3)' },
  { id: 'security', label: 'An ninh & Khẩn cấp (2)' }
];

const V9_ROLEPLAY_CAT_MAP = {
  rp1: 'liaison',
  rp2: 'exhibitor',
  rp3: 'security',
  rp4: 'liaison',
  rp5: 'exhibitor',
  rp6: 'liaison',
  rp7: 'liaison',
  rp8: 'infodesk',
  rp9: 'infodesk',
  rp10: 'infodesk',
  rp11: 'exhibitor',
  rp12: 'exhibitor',
  rp13: 'liaison',
  rp14: 'security'
};

const V9_EXTRA_ROLEPLAYS = [
  {
    id: 'rp11',
    role: 'Cán bộ Hậu cần & Hải quan Gian hàng',
    title: 'Xử lý Vướng mắc ATA Carnet, Vũ khí Vô hiệu hóa & Tần số Vô tuyến',
    partner: 'Foreign Exhibitor Logistics Lead (EU Defence Firm)',
    context: 'Cổng kỹ thuật Sân bay Gia Lâm — Sáng ngày dàn dựng gian hàng trước khai mạc.',
    turns: [
      {
        partnerText: 'Good morning. Our shipment of demonstration small arms and an anti-drone jammer just arrived. We have our ATA Carnet, but customs asked for an extra verification document.',
        partnerVi: 'Chào buổi sáng. Lô hàng súng trưng bày và thiết bị gây nhiễu UAV của chúng tôi vừa tới. Chúng tôi có sổ ATA Carnet nhưng hải quan yêu cầu thêm giấy xác nhận.',
        options: [
          {
            text: 'Welcome to Gia Lam Airport. For display firearms under an ATA Carnet, our security team also requires a deactivation or inert-display certificate prior to hall entry. May I review your paperwork and connect you with our appointed freight forwarder?',
            score: 10,
            feedback: 'Rất chuyên nghiệp! Nêu đúng quy định chứng nhận vũ khí vô hiệu hóa (deactivation/inert certificate) song song với ATA Carnet và chủ động kết nối đơn vị giao nhận chỉ định.'
          },
          {
            text: 'ATA Carnet is enough for normal goods, so maybe wait here and ask customs again later.',
            score: 5,
            feedback: 'Chấp nhận được ở mức cơ bản nhưng thiếu chính xác vì khí tài/súng trưng bày luôn cần thêm giấy xác nhận đã vô hiệu hóa.'
          },
          {
            text: 'No problem, just carry the guns directly into Hall B right now.',
            score: 0,
            feedback: 'Vi phạm nghiêm trọng quy định an ninh triển lãm quốc phòng!'
          }
        ]
      },
      {
        partnerText: 'Here is our deactivation certificate signed by our national authority. Also, we plan to turn on our RF drone jammer for live indoor demos at 2.4 GHz. Is that permitted?',
        partnerVi: 'Đây là giấy chứng nhận vô hiệu hóa do cơ quan chức năng nước tôi ký. Ngoài ra chúng tôi định bật thiết bị gây nhiễu UAV ở dải 2.4 GHz trong nhà để trình diễn trực tiếp. Có được phép không?',
        options: [
          {
            text: 'Thank you for the certificate. However, live RF jamming inside the exhibition hall is strictly prohibited without a dedicated radio frequency allocation permit, as it disrupts Wi-Fi, Expo security radios, and nearby booths. You may run a simulated software demo instead.',
            score: 10,
            feedback: 'Chuẩn xác tuyệt đối! Giải thích rõ yêu cầu giấy phép tần số vô tuyến và đề xuất phương án trình diễn mô phỏng an toàn.'
          },
          {
            text: 'Please turn it on only for five minutes so nobody notices.',
            score: 0,
            feedback: 'Nguy hiểm — gây nhiễu bộ đàm an ninh và hệ thống mạng triển lãm là vi phạm nghiêm trọng.'
          },
          {
            text: 'I am not sure about frequency rules, maybe ask your neighbor booth first.',
            score: 5,
            feedback: 'Chưa thể hiện vai trò điều phối chuyên nghiệp; cần khẳng định rõ quy định cấp phép tần số.'
          }
        ]
      },
      {
        partnerText: 'Understood, we will use our offline simulation mode only. Where should we store our empty heavy shipping crates during the four exhibition days?',
        partnerVi: 'Đã rõ, chúng tôi sẽ chỉ chạy chế độ mô phỏng offline. Chúng tôi nên cất các thùng hàng vận chuyển rỗng cỡ lớn ở đâu trong 4 ngày triển lãm?',
        options: [
          {
            text: 'All empty shipping crates must be labeled with your booth number and moved to the designated bonded warehouse by our official logistics contractor before 18:00 today.',
            score: 10,
            feedback: 'Chuẩn mực vận hành triển lãm quốc tế: nhắc dán mã gian hàng, đưa vào kho ngoại quan (bonded warehouse) đúng hạn.'
          },
          {
            text: 'Just stack the wooden crates behind your booth in the fire exit corridor.',
            score: 0,
            feedback: 'Vi phạm nghiêm trọng quy định PCCC và lối thoát hiểm trong nhà trưng bày.'
          },
          {
            text: 'You can keep them in the outdoor parking lot if there is space.',
            score: 5,
            feedback: 'Chưa đúng quy chuẩn hải quan đối với hàng tạm nhập – tái xuất (cần lưu kho ngoại quan có quản lý).'
          }
        ]
      },
      {
        partnerText: 'One last question: when can our team begin dismantling and re-exporting our display units on the final day, December 13?',
        partnerVi: 'Câu hỏi cuối: đội của chúng tôi có thể bắt đầu tháo dỡ và làm thủ tục tái xuất thiết bị trưng bày vào lúc nào trong ngày cuối 13/12?',
        options: [
          {
            text: 'The exhibition closes to the public at 15:00 on December 13. Dismantling and crate return will officially begin after 15:30 once all public visitors have exited the halls, and customs re-export inspection starts immediately thereafter.',
            score: 10,
            feedback: 'Xuất sắc! Nhớ đúng giờ đóng cửa sớm 15:00 ngày 13/12 và đảm bảo an toàn khách tham quan trước khi tháo dỡ.'
          },
          {
            text: 'You can start packing up at 13:00 while visitors are still walking around.',
            score: 0,
            feedback: 'Sai quy định — không được tháo dỡ gian hàng khi khách vẫn đang tham quan.'
          },
          {
            text: 'Probably sometime around 17:00 or 18:00 like the other days.',
            score: 5,
            feedback: 'Chưa cập nhật chính xác lịch đóng cửa sớm 15:00 của ngày bế mạc 13/12.'
          }
        ]
      }
    ]
  },
  {
    id: 'rp12',
    role: 'Chuyên viên Hợp tác CNQP & Đàm phán B2B',
    title: 'Đàm phán Chuyển giao Công nghệ (ToT), Đồng sản xuất & ILS/MRO',
    partner: 'VP of Business Development (International Aerospace Group)',
    context: 'Phòng họp B2B số 3 — Thảo luận hợp tác dài hạn với doanh nghiệp quốc phòng Việt Nam.',
    turns: [
      {
        partnerText: 'Thank you for meeting with us. Beyond off-the-shelf procurement, what cooperation model does your organization prioritize for 2026 and beyond?',
        partnerVi: 'Cảm ơn đã gặp chúng tôi. Ngoài mua sắm nguyên chiếc, đơn vị các ông ưu tiên mô hình hợp tác nào cho giai đoạn 2026 trở đi?',
        options: [
          {
            text: 'We prioritize strategic defence-industrial partnerships centered on Technology Transfer (ToT), local assembly, and phased co-production in Viet Nam, rather than one-off off-the-shelf purchases.',
            score: 10,
            feedback: 'Rất chuẩn xác! Dùng đúng các thuật ngữ B2B quốc phòng chiến lược (ToT, local assembly, co-production).'
          },
          {
            text: 'We only want to buy the cheapest products immediately.',
            score: 0,
            feedback: 'Kém chuyên nghiệp — rơi vào bẫy từ “cheapest” và không phản ánh định hướng tự chủ CNQP.'
          },
          {
            text: 'We can discuss buying some units first and maybe repairing them later.',
            score: 5,
            feedback: 'Hợp lý nhưng chưa nêu bật mục tiêu chuyển giao công nghệ và đồng sản xuất.'
          }
        ]
      },
      {
        partnerText: 'Our board is open to phased local assembly. However, our export control authority will require an End-User Certificate (EUC) and clarity on dual-use optical subsystems.',
        partnerVi: 'Hội đồng của chúng tôi sẵn sàng lắp ráp nội địa theo giai đoạn. Tuy nhiên cơ quan kiểm soát xuất khẩu sẽ yêu cầu Giấy chứng nhận Người sử dụng cuối (EUC) và làm rõ cụm quang học lưỡng dụng.',
        options: [
          {
            text: 'We fully respect international export compliance. Our authorized agency under the Ministry of National Defence handles all End-User Certificates transparently, and our legal teams can define clear end-use boundaries for dual-use subsystems.',
            score: 10,
            feedback: 'Chuẩn mực ngoại giao & pháp lý quốc tế! Khẳng định sự minh bạch và thẩm quyền cấp EUC của Bộ Quốc phòng.'
          },
          {
            text: 'Can we skip the End-User Certificate to save time?',
            score: 0,
            feedback: 'Tuyệt đối tránh — yêu cầu bỏ qua EUC là vi phạm nghiêm trọng nguyên tắc tuân thủ xuất khẩu quốc tế.'
          },
          {
            text: 'Okay, send us the paperwork by email and we will see.',
            score: 5,
            feedback: 'Hơi bị động; cần thể hiện rõ quy trình minh bạch để tạo niềm tin cho đối tác.'
          }
        ]
      },
      {
        partnerText: 'Excellent. How do you evaluate lifecycle support — specifically Integrated Logistics Support (ILS), spare parts, and MRO capability?',
        partnerVi: 'Tuyệt vời. Các ông đánh giá thế nào về bảo đảm vòng đời — cụ thể là Hậu cần tích hợp (ILS), phụ tùng và năng lực bảo dưỡng đại tu (MRO)?',
        options: [
          {
            text: 'Competitive lifecycle cost is decisive for us. We require a comprehensive ILS package including in-country MRO capability, technical documentation, and train-the-trainer programs for our engineers.',
            score: 10,
            feedback: 'Xuất sắc! Nhấn mạnh chi phí vòng đời (lifecycle cost), năng lực MRO trong nước và đào tạo chuyển giao.'
          },
          {
            text: 'We will just ship every broken part back to Europe whenever needed.',
            score: 0,
            feedback: 'Không phù hợp với yêu cầu tự chủ bảo đảm kỹ thuật và sẵn sàng chiến đấu.'
          },
          {
            text: 'A standard one-year warranty is probably enough for now.',
            score: 5,
            feedback: 'Còn sơ sài đối với hợp đồng khí tài có vòng đời 15–30 năm.'
          }
        ]
      },
      {
        partnerText: 'That aligns well with our regional roadmap. Would your leadership consider signing a non-binding Memorandum of Understanding (MoU) during the Expo to establish a joint working group?',
        partnerVi: 'Điều đó rất khớp với lộ trình khu vực của chúng tôi. Lãnh đạo các ông có cân nhắc ký Bản ghi nhớ (MoU) không ràng buộc trong triển lãm để lập nhóm công tác chung không?',
        options: [
          {
            text: 'A framework MoU to form a joint technical working group is a very constructive next step. Allow us to submit the draft scope to our leadership and coordinate with the B2B Protocol team for a tentative signing slot on December 11.',
            score: 10,
            feedback: 'Hoàn hảo! Biết phân định thẩm quyền báo cáo lãnh đạo, nêu rõ MoU khung và đề xuất mốc thời gian cụ thể.'
          },
          {
            text: 'Yes, I can sign the binding purchase contract right now at this table.',
            score: 0,
            feedback: 'Vượt thẩm quyền và nhầm lẫn giữa MoU khung với hợp đồng mua sắm ràng buộc.'
          },
          {
            text: 'Maybe next year, we are too busy during the Expo.',
            score: 5,
            feedback: 'Bỏ lỡ cơ hội kết nối B2B ngay tại sự kiện.'
          }
        ]
      }
    ]
  },
  {
    id: 'rp13',
    role: 'Sĩ quan Liên lạc & Lễ tân VIP Quốc tế',
    title: 'Đón Đoàn Hải quân & Cấp 1 sao NATO (Brigadier General / Captain OF-5)',
    partner: 'Multinational Visiting Delegation (UK/ASEAN Navy & Ministry Officials)',
    context: 'Sảnh VIP Cổng A — Đón liên tiếp lãnh đạo quân sự & dân sự có cấp bậc dễ nhầm lẫn.',
    turns: [
      {
        partnerText: 'Good morning! Let me introduce our Naval Attaché, Captain James Thornton of the Royal Navy, who commands a guided-missile frigate.',
        partnerVi: 'Chào buổi sáng! Xin giới thiệu Tùy viên Hải quân của chúng tôi, Đại tá Hải quân James Thornton thuộc Hải quân Hoàng gia Anh, Thuyền trưởng tàu hộ vệ tên lửa.',
        options: [
          {
            text: 'Good morning, Captain Thornton. It is an honor to welcome you to Vietnam Defence Expo 2026. (Note internally: Naval Captain OF-5 = Đại tá Hải quân, seat at Senior Colonel protocol level.)',
            score: 10,
            feedback: 'Tuyệt vời! Xưng hô đúng “Captain Thornton” và nắm chắc Captain Hải quân (OF-5) tương đương Đại tá Lục quân để xếp nghi thức chuẩn xác.'
          },
          {
            text: 'Hello Captain, since you are a junior company officer like an Army Captain, please wait in the general lobby.',
            score: 0,
            feedback: 'Sai sót lễ tân nghiêm trọng! Captain Hải quân là ĐẠI TÁ (OF-5), không phải Đại úy!'
          },
          {
            text: 'Good morning, Major Thornton, welcome to Hanoi.',
            score: 0,
            feedback: 'Gọi sai cấp bậc sĩ quan nước ngoài là lỗi cấm kỵ trong lễ tân quân sự.'
          }
        ]
      },
      {
        partnerText: 'Our Head of Delegation arriving next is Brigadier General Rajeev Sharma (1-star, OF-6), accompanied by the Permanent Secretary of Defence.',
        partnerVi: 'Trưởng đoàn sắp tới của chúng tôi là Chuẩn tướng Rajeev Sharma (1 sao, OF-6), tháp tùng có Thứ trưởng Thường trực Bộ Quốc phòng.',
        options: [
          {
            text: 'We are fully prepared to receive Brigadier General Sharma and Mr. Permanent Secretary. When briefing our Vietnamese hosts, I will translate Brigadier General accurately as “Chuẩn tướng (1 sao OF-6)” and Permanent Secretary as “Thứ trưởng Thường trực Bộ Quốc phòng”.',
            score: 10,
            feedback: 'Đỉnh cao nghiệp vụ phiên dịch đối ngoại! Tránh được cả 2 bẫy lớn: không dịch nhầm Brigadier (1 sao) thành Thiếu tướng (2 sao) và dịch chuẩn Permanent Secretary.'
          },
          {
            text: 'I will introduce Brigadier General Sharma as Major General (Thiếu tướng) since Vietnam does not have a one-star rank.',
            score: 5,
            feedback: 'Dễ gây hiểu lầm về cấp bậc chính thức trong biên bản song phương; nên dịch đúng “Chuẩn tướng (cấp 1 sao OF-6)”.'
          },
          {
            text: 'I will tell our Minister that the Secretary (Thư ký văn phòng) is arriving.',
            score: 0,
            feedback: 'Sai sót nặng! “Permanent Secretary of Defence” là Thứ trưởng Thường trực cấp cao, tuyệt đối không phải thư ký văn phòng.'
          }
        ]
      },
      {
        partnerText: 'Several senior members of our visiting ASEAN delegation observe Islamic dietary rules and will need a quiet place for midday prayer.',
        partnerVi: 'Một số thành viên cấp cao trong đoàn ASEAN theo quy định ẩm thực Hồi giáo và sẽ cần nơi yên tĩnh để cầu nguyện buổi trưa.',
        options: [
          {
            text: 'We have arranged Halal-certified refreshments in the VIP Lounge, and a dedicated Prayer Room with Qibla direction markers is ready near Hall B. Allow me to escort your delegation there whenever convenient.',
            score: 10,
            feedback: 'Rất tinh tế và chu đáo về nghi thức đa văn hóa (Halal + Prayer Room & Qibla).'
          },
          {
            text: 'They can just pick around the pork dishes at the regular buffet.',
            score: 0,
            feedback: 'Thiếu tôn trọng quy chuẩn tôn giáo Halal của đoàn quốc tế.'
          },
          {
            text: 'Maybe they can pray in the crowded main hallway behind Booth A10.',
            score: 0,
            feedback: 'Không đảm bảo sự trang nghiêm và riêng tư cho đoàn khách VIP.'
          }
        ]
      },
      {
        partnerText: 'Before we enter the bilateral room, our East Asian partner representative would like to exchange business cards with your Director.',
        partnerVi: 'Trước khi vào phòng họp song phương, đại diện đối tác Đông Á muốn trao danh thiếp với Cục trưởng của các bạn.',
        options: [
          {
            text: 'Certainly! (Present and receive the card with both hands, pause briefly to read the title respectfully, and place it neatly in a cardholder or on the conference table during the meeting.)',
            score: 10,
            feedback: 'Chuẩn mực lễ tân Đông Á (Nhật/Hàn/Trung) — tạo ấn tượng rất chuyên nghiệp.'
          },
          {
            text: 'Take the card with one hand without looking and stuff it directly into your back trouser pocket.',
            score: 0,
            feedback: 'Bị coi là thiếu tôn trọng nghiêm trọng trong văn hóa giao tiếp Nhật/Hàn/Trung.'
          },
          {
            text: 'Write a quick reminder note on the front of their business card right in front of them.',
            score: 0,
            feedback: 'Không bao giờ viết lên danh thiếp của đối tác trước mặt họ.'
          }
        ]
      }
    ]
  },
  {
    id: 'rp14',
    role: 'Tổ Điều phối An ninh – Y tế & Hỗ trợ Lãnh sự',
    title: 'Xử lý Khủng hoảng Y tế Nặng, Chuyển viện BV 108 & Liên hệ Đại sứ quán',
    partner: 'Colleague of an Ill International Delegate (Outdoor Apron)',
    context: 'Khu Trưng bày Ngoài trời gần Quầy 3 — Một đại biểu nước ngoài đột ngột khó thở do dị ứng nặng & choáng ngất.',
    turns: [
      {
        partnerText: 'Help! My colleague just collapsed near the artillery display! He has a severe peanut allergy and is struggling to breathe!',
        partnerVi: 'Cứu với! Đồng nghiệp tôi vừa gục xuống gần khu pháo! Anh ấy bị dị ứng đậu phộng nặng và đang rất khó thở!',
        options: [
          {
            text: 'Stay right with him — I am calling our First Aid medical team and ambulance via radio immediately! Please clear space around him, and let me know if he carries an EpiPen or emergency medication.',
            score: 10,
            feedback: 'Phản xạ cấp cứu cực kỳ chuẩn xác! Gọi First Aid/xe cứu thương ngay, giữ thông thoáng và hỏi ngay thuốc tiêm EpiPen.'
          },
          {
            text: 'Give him a big glass of cold iced coffee and tell him to walk to Gate A.',
            score: 0,
            feedback: 'Cực kỳ nguy hiểm — người sốc phản vệ/khó thở tuyệt đối không được ép uống hay tự đi bộ!'
          },
          {
            text: 'Please fill out this incident form at Desk 3 first before I call the doctor.',
            score: 0,
            feedback: 'Sai thứ tự ưu tiên — cứu người luôn là ưu tiên số 1 tuyệt đối.'
          }
        ]
      },
      {
        partnerText: 'The medical team stabilized him with oxygen, and the doctor recommends transferring him immediately to a major hospital. Which hospital is closest and has English-speaking doctors?',
        partnerVi: 'Tổ Y tế đã cho anh ấy thở oxy ổn định và bác sĩ khuyên chuyển ngay tới bệnh viện lớn. Bệnh viện nào gần nhất và có bác sĩ nói tiếng Anh?',
        options: [
          {
            text: 'Our expo ambulance can transfer him in 15 minutes to 108 Military Central Hospital (top-tier trauma & military hospital) or Duc Giang General Hospital (10 minutes), or Hanoi French Hospital if he prefers international insurance billing.',
            score: 10,
            feedback: 'Nắm cực chắc thực địa Hà Nội xung quanh Sân bay Gia Lâm (BV TWQĐ 108, BV Đức Giang, BV Việt Pháp)!'
          },
          {
            text: 'I don’t know any hospitals in Hanoi — please search online yourself.',
            score: 0,
            feedback: 'Thiếu chuẩn bị phương án y tế thực địa.'
          },
          {
            text: 'Let’s call a regular motorbike taxi to take him to Noi Bai Airport.',
            score: 0,
            feedback: 'Hoàn toàn sai — phải chuyển viện bằng xe cứu thương có nhân viên y tế đi kèm.'
          }
        ]
      },
      {
        partnerText: 'Thank you, we will go to 108 Military Central Hospital with the ambulance. Should we notify our Embassy’s Consular Section or Defence Attaché?',
        partnerVi: 'Cảm ơn, chúng tôi sẽ tới Bệnh viện TWQĐ 108 bằng xe cứu thương. Chúng tôi có nên báo Phòng Lãnh sự Đại sứ quán hay Tùy viên Quốc phòng không?',
        options: [
          {
            text: 'Yes, absolutely. Our Protocol Liaison can help contact your Embassy’s Consular Section and Defence Attaché right away, and our officer will accompany you to assist with hospital admission.',
            score: 10,
            feedback: 'Rất nhân văn và đúng quy trình đối ngoại: hỗ trợ kết nối Đại sứ quán/Tùy viên QP và cử cán bộ hỗ trợ thủ tục nhập viện.'
          },
          {
            text: 'No, don’t tell your embassy because we want to keep it quiet.',
            score: 0,
            feedback: 'Sai nguyên tắc hỗ trợ công dân & ngoại giao quốc tế.'
          },
          {
            text: 'You can call them tomorrow morning if he feels better.',
            score: 5,
            feedback: 'Quá chậm trễ đối với tình huống cấp cứu chuyển viện.'
          }
        ]
      },
      {
        partnerText: 'In the rush, his laptop bag and VIP accreditation badge were left at Desk 3. How will they be kept safe?',
        partnerVi: 'Lúc vội vàng, túi laptop và thẻ đại biểu VIP của anh ấy còn để quên ở Quầy 3. Làm sao giữ an toàn?',
        options: [
          {
            text: 'Rest assured. I am sealing and logging his bag and VIP badge in our official Security Shift Log with witness verification, and our Liaison Officer will deliver them directly to you or your Embassy representative against a signed receipt.',
            score: 10,
            feedback: 'Hoàn hảo! Quy trình niêm phong – ghi sổ trực – bàn giao có ký nhận đảm bảo an toàn tài sản và thẻ VIP tuyệt đối.'
          },
          {
            text: 'We will leave the bag unlocked under the counter until the end of the week.',
            score: 0,
            feedback: 'Rủi ro mất tài sản và lộ lọt thẻ VIP rất cao.'
          },
          {
            text: 'Give it to any random visitor walking toward the exit.',
            score: 0,
            feedback: 'Tuyệt đối không được giao tài sản & thẻ VIP cho người không có thẩm quyền.'
          }
        ]
      }
    ]
  }
];

/* ===================== 80 ROLE-BASED QUIZ BANK (20 PER TRACK) ===================== */
const V9_QUIZ_TRACKS = [
  { id: 'all', label: 'Tất cả (80 câu)' },
  { id: 'liaison', label: 'Sĩ quan Liên lạc & VIP (20)' },
  { id: 'exhibitor', label: 'Gian hàng & B2B (20)' },
  { id: 'infodesk', label: 'Quầy Thông tin & SOS (20)' },
  { id: 'technical', label: 'Quân sự, Đơn vị & Viết tắt (20)' }
];

// Map existing 40 QUIZ_DATA items (0-indexed) to the 4 role tracks:
// liaison: 11, exhibitor: 9, infodesk: 6, technical: 14 -> total 40
const V9_EXISTING_QUIZ_ROLES = [
  'liaison',   // 1. Theme
  'exhibitor', // 2. Self-propelled howitzer
  'exhibitor', // 3. Classified specs
  'exhibitor', // 4. UUV
  'liaison',   // 5. Lieutenant General address
  'exhibitor', // 6. Dual-use technology
  'liaison',   // 7. Escort VIP
  'exhibitor', // 8. MRO
  'infodesk',  // 9. Static display
  'liaison',   // 10. Defence Attaché
  'liaison',   // 11. Clarifying technical numbers while interpreting
  'technical', // 12. IFF
  'exhibitor', // 13. EUC
  'technical', // 14. CBRN
  'technical', // 15. Interoperability
  'technical', // 16. HADR
  'liaison',   // 17. On the record
  'liaison',   // 18. Commander (Navy)
  'technical', // 19. GDDI
  'liaison',   // 20. Political Commissar
  'technical', // 21. Battery (Artillery)
  'technical', // 22. NCOs
  'technical', // 23. Brigade
  'technical', // 24. Air Wing
  'liaison',   // 25. Four No's partnership wording
  'technical', // 26. CEP
  'exhibitor', // 27. FAT / SAT
  'technical', // 28. 30 knots to km/h
  'technical', // 29. NATO B12
  'liaison',   // 30. Banquet toast
  'infodesk',  // 31. Lost child
  'infodesk',  // 32. Journalist at info desk
  'infodesk',  // 33. Lost passport
  'infodesk',  // 34. 24-hour clock format
  'technical', // 35. PGM
  'technical', // 36. APS
  'infodesk',  // 37. Dec 13 closing 15:00
  'exhibitor', // 38. ATA Carnet
  'exhibitor', // 39. C-UAS & RF jammer
  'liaison'    // 40. Senior Colonel VPA
];

// 40 NEW questions: liaison (+9 = 20), exhibitor (+11 = 20), infodesk (+14 = 20), technical (+6 = 20)
const V9_EXTRA_QUIZ = [
  // ---- LIAISON (+9) ----
  {
    role: 'liaison',
    q: 'Trong Hải quân Mỹ, Anh và NATO, cấp bậc “Captain (OF-5)” tương đương quân hàm nào của QĐND Việt Nam?',
    options: ['Đại úy Hải quân', 'Đại tá Hải quân', 'Trung tá Hải quân', 'Chuẩn Đô đốc'],
    ans: 1,
    exp: 'Bẫy dịch cực kỳ phổ biến: Trong Hải quân quốc tế, Captain (OF-5) tương đương Đại tá (ngang Senior Colonel Lục quân), KHÔNG phải Đại úy!',
    speak: 'Captain, Royal Navy, OF-5'
  },
  {
    role: 'liaison',
    q: 'Cấp bậc 1 sao NATO “Brigadier General / Commodore (OF-6)” nên hiểu và dịch thế nào khi đón đoàn nước ngoài?',
    options: ['Thiếu tướng (2 sao)', 'Chuẩn tướng / Đề đốc (cấp 1 sao NATO, VN không có)', 'Thượng tá', 'Chuẩn úy'],
    ans: 1,
    exp: 'Brigadier General (Lục/Không quân) và Commodore (Hải quân) là cấp tướng 1 sao OF-6 nằm giữa Đại tá và Thiếu tướng (2 sao OF-7).',
    speak: 'Brigadier General and Commodore'
  },
  {
    role: 'liaison',
    q: 'Chức danh “Permanent Secretary of Defence” thường gặp trong đoàn Singapore, Malaysia, Anh nên dịch là gì?',
    options: ['Thư ký văn phòng Bộ Quốc phòng', 'Thứ trưởng Thường trực Bộ Quốc phòng', 'Trợ lý báo chí', 'Phiên dịch viên chính'],
    ans: 1,
    exp: 'Permanent Secretary of Defence là lãnh đạo dân sự cao cấp tương đương Thứ trưởng Thường trực Bộ Quốc phòng.'
  },
  {
    role: 'liaison',
    q: 'Khi Đại sứ nước bạn vắng mặt, người tạm thời đứng đầu Đại sứ quán gọi là gì trong tiếng Anh/Pháp ngoại giao?',
    options: ['Chargé d’affaires', 'Protocol Clerk', 'Field Marshal', 'Security Escort'],
    ans: 0,
    exp: '“Chargé d’affaires” là Đại biện — chức danh ngoại giao chuẩn mực theo Công ước Viên.',
    speak: 'Chargé d’affaires'
  },
  {
    role: 'liaison',
    q: 'Theo Thông tư 05/2026/TT-BNG, Quốc hiệu tiếng Anh chuẩn của nước ta viết như thế nào?',
    options: ['Socialist Republic of Vietnam', 'The Socialist Republic of Viet Nam', 'People’s Republic of Vietnam', 'Democratic Republic of Viet Nam'],
    ans: 1,
    exp: 'Chuẩn đối ngoại viết tách hai từ “Viet Nam” (The Socialist Republic of Viet Nam).'
  },
  {
    role: 'liaison',
    q: 'Khi đón đoàn Hồi giáo (Trung Đông, Malaysia, Indonesia, Brunei...), phép lịch sự khi chào hỏi khách khác giới là gì?',
    options: ['Chủ động bắt tay thật chặt trước', 'Chờ đối phương chủ động đưa tay; nếu họ đặt tay lên ngực thì gật đầu trang trọng đáp lại', 'Vỗ vai thân mật', 'Bỏ qua không chào'],
    ans: 1,
    exp: 'Nhiều đại biểu Hồi giáo kiêng bắt tay khác giới; chờ họ chủ động hoặc đáp lại bằng cử chỉ đặt tay phải lên ngực và gật đầu rất tinh tế.'
  },
  {
    role: 'liaison',
    q: 'Nghi thức trao nhận danh thiếp chuẩn mực với đoàn Nhật Bản, Hàn Quốc, Trung Quốc là gì?',
    options: ['Nhận bằng một tay và đút ngay vào túi quần sau', 'Trao và nhận bằng hai tay, đọc lướt chức danh 2–3 giây rồi đặt ngay ngắn vào hộp/trên bàn', 'Ghi chú ngay bằng bút bi lên mặt trước danh thiếp', 'Đẩy trượt danh thiếp qua mặt bàn'],
    ans: 1,
    exp: 'Trao nhận 2 tay và nâng niu danh thiếp thể hiện sự tôn trọng cao đối với đối tác Đông Á.'
  },
  {
    role: 'liaison',
    q: 'Cách phát âm tiếng Anh chuẩn của từ “Colonel” (Đại tá) là gì?',
    options: ['/ˈkɒl.oʊ.nel/', '/ˈkɜːr.nəl/ (đọc giống “kernel”)', '/kəˈloʊn/', '/ˈkɔːr.pə.rəl/'],
    ans: 1,
    exp: '“Colonel” phát âm là /ˈkɜːr.nəl/ (có âm “r” dù mặt chữ không có “r”) — rất cần nhớ để không đọc nhầm thành “cô-lô-neo”!',
    speak: 'Colonel'
  },
  {
    role: 'liaison',
    q: 'Khi nói về chính sách quốc phòng Việt Nam với báo chí nước ngoài, cặp từ nào tránh được “cạm bẫy ngôn từ”?',
    options: ['Arms race & Military alliance', 'Force modernization & Defence partnership', 'Buy weapons & Top secret', 'Enemy & Attack first'],
    ans: 1,
    exp: 'Dùng “force modernization” (hiện đại hóa lực lượng) và “defence partnership” (đối tác quốc phòng) hoàn toàn phù hợp chính sách “4 Không”.'
  },

  // ---- EXHIBITOR (+11) ----
  {
    role: 'exhibitor',
    q: 'Tổ hợp tên lửa phòng thủ bờ biển do Viettel nghiên cứu chế tạo trưng bày tại Triển lãm có tên gọi là gì?',
    options: ['PTH-01', 'VCS-01 Trường Sơn', 'STV-380', 'XTC-02'],
    ans: 1,
    exp: 'VCS-01 Trường Sơn (Vietnam Coastal Defence Missile System) là tổ hợp tên lửa bờ hiện đại do Viettel phát triển.'
  },
  {
    role: 'exhibitor',
    q: 'Mẫu xe chiến đấu bộ binh lội nước do Việt Nam tự nghiên cứu chế tạo mang ký hiệu nào?',
    options: ['XCB-01', 'S-125-VT', 'T-1', 'Z181'],
    ans: 0,
    exp: 'XCB-01 là xe chiến đấu bộ binh (IFV) nội địa của Việt Nam, trang bị pháo nòng trơn 73mm và tên lửa chống tăng.'
  },
  {
    role: 'exhibitor',
    q: 'Súng trường tiến công tiêu chuẩn STV-380 và STV-215 là sản phẩm chủ lực của nhà máy quốc phòng nào?',
    options: ['Nhà máy Z111', 'Nhà máy Z189', 'Nhà máy Z173', 'Nhà máy Z181'],
    ans: 0,
    exp: 'Nhà máy Z111 (Tổng cục CNQP) sản xuất dòng súng trường tiến công STV-380 / STV-215.'
  },
  {
    role: 'exhibitor',
    q: 'Nhà máy Z181 giới thiệu nổi bật hai dòng sản phẩm quang điện tử & tác chiến mới nào tại Expo 2026?',
    options: ['Tàu hộ vệ và tàu ngầm', 'Thiết bị gây nhiễu UAV cầm tay & Kính ngắm số CMOS', 'Xe tăng hạng nhẹ T-1', 'Pháo tự hành PTH-01'],
    ans: 1,
    exp: 'Nhà máy Z181 nổi bật với thiết bị gây nhiễu UAV cầm tay (Handheld RF drone jammer) và kính ngắm kỹ thuật số CMOS.'
  },
  {
    role: 'exhibitor',
    q: 'Khi đưa súng thật vào trưng bày tĩnh tại triển lãm quốc tế, yêu cầu an ninh bắt buộc là gì?',
    options: ['Giữ nguyên khả năng bắn đạn thật để khách thử', 'Phải có chứng nhận đã vô hiệu hóa (Deactivated / Inert display weapon)', 'Chỉ cần tháo băng đạn là đủ', 'Không cần khai báo với BTC'],
    ans: 1,
    exp: 'Mọi súng bộ binh trưng bày bắt buộc phải vô hiệu hóa (deactivated) hoặc là mô hình trơ (inert) có xác nhận của cơ quan chức năng.'
  },
  {
    role: 'exhibitor',
    q: 'Doanh nghiệp nước ngoài muốn bật radar hoặc thiết bị gây nhiễu phát sóng thật tại gian hàng cần giấy phép nào?',
    options: ['Giấy phép đăng ký tần số vô tuyến (Radio frequency allocation permit)', 'Thẻ khách tham quan tự do', 'Hóa đơn khách sạn', 'Giấy phép lái xe quốc tế'],
    ans: 0,
    exp: 'Phát sóng RF/gây nhiễu không có giấy phép tần số sẽ gây nhiễu bộ đàm an ninh và hệ thống mạng của toàn triển lãm.'
  },
  {
    role: 'exhibitor',
    q: 'Cụm từ “Co-production and local assembly” trong đàm phán công nghiệp quốc phòng mang nghĩa gì?',
    options: ['Mua đứt bán đoạn không bảo hành', 'Hợp tác đồng sản xuất và lắp ráp nội địa hóa', 'Thanh lý khí tài cũ', 'Thuê mướn gian hàng triển lãm'],
    ans: 1,
    exp: 'Đây là mô hình hợp tác chuyển giao công nghệ và nâng tỷ lệ nội địa hóa mà CNQP Việt Nam ưu tiên.'
  },
  {
    role: 'exhibitor',
    q: 'Trong đàm phán B2B quốc phòng, “Offset agreement” là thỏa thuận về nội dung gì?',
    options: ['Bồi hoàn / bù đắp công nghiệp (đầu tư ngược, chuyển giao công nghệ, gia công linh kiện tại nước mua)', 'Giảm giá vé vào cổng triển lãm', 'Đổi múi giờ họp song phương', 'Thuê kho bãi ngoài trời'],
    ans: 0,
    exp: 'Offset agreement là thỏa thuận bồi hoàn công nghiệp rất phổ biến trong các hợp đồng mua sắm quốc phòng lớn.'
  },
  {
    role: 'exhibitor',
    q: 'Tổ hợp tên lửa phòng không “S-125-VT” tại gian hàng Việt Nam là gì?',
    options: ['Tàu tuần tra xa bờ', 'Tổ hợp tên lửa phòng không S-125 do Viettel hiện đại hóa', 'Xe bọc thép kháng mìn', 'Hệ thống mô phỏng lái xe tăng'],
    ans: 1,
    exp: 'S-125-VT là gói hiện đại hóa sâu tổ hợp phòng không S-125 của Viettel High Tech, nâng cao khả năng chống nhiễu và điều khiển.'
  },
  {
    role: 'exhibitor',
    q: 'Khi thuyết minh giá thành sản phẩm với đối tác quốc tế, cụm từ nào chuyên nghiệp hơn “very cheap”?',
    options: ['Super low price', 'Cost-effective with competitive lifecycle cost', 'Almost free', 'Second-hand quality'],
    ans: 1,
    exp: '“Cost-effective / competitive lifecycle cost” nhấn mạnh hiệu quả đầu tư dài hạn mà không tạo cảm giác chất lượng thấp.'
  },
  {
    role: 'exhibitor',
    q: 'Khách hỏi vỏ thùng gỗ vận chuyển thiết bị trưng bày (empty shipping crates) cất ở đâu trong 4 ngày triển lãm?',
    options: ['Xếp ngay lối thoát hiểm sau gian hàng', 'Lưu giữ tại Kho ngoại quan chỉ định (Designated bonded warehouse)', 'Vứt bỏ ra ngoài Cổng A', 'Đem về phòng khách sạn'],
    ans: 1,
    exp: 'Hàng tạm nhập – tái xuất theo ATA Carnet phải dán nhãn mã gian hàng và lưu vỏ kiện tại kho ngoại quan có quản lý.'
  },

  // ---- INFODESK (+14) ----
  {
    role: 'infodesk',
    q: 'Hai ngày 10/12 và 11/12/2026 tại Triển lãm Quốc phòng quốc tế Việt Nam dành cho đối tượng khách nào?',
    options: ['Mở cửa tự do cho toàn bộ người dân không cần đăng ký', 'Đoàn VIP, đại biểu chính thức, khách thương mại & báo chí có thẻ', 'Chỉ dành cho học sinh, sinh viên', 'Chỉ mở cửa buổi tối'],
    ans: 1,
    exp: 'Ngày 10/12 (10:00–17:00 sau Khai mạc) và 11/12 (09:00–17:00) là ngày thương mại; mở cửa tự do vào 12–13/12.'
  },
  {
    role: 'infodesk',
    q: 'Ngày 10/12/2026 (ngày Khai mạc), khách thương mại bắt đầu vào tham quan các gian hàng từ mấy giờ?',
    options: ['07:00', '10:00 (sau Lễ Khai mạc 09:00–10:00)', '13:30', '15:00'],
    ans: 1,
    exp: 'Lễ Khai mạc & bay chào mừng diễn ra 09:00–10:00; các khu gian hàng mở cửa từ 10:00 đến 17:00.'
  },
  {
    role: 'infodesk',
    q: 'Khách tham quan tự do ngày 12–13/12 đăng ký xác minh ảnh chân dung và lấy mã QR qua ứng dụng/cổng nào?',
    options: ['Ứng dụng Viettel Tammi / cổng đăng ký chính thức BTC + mang CCCD/Hộ chiếu', 'Không cần bất kỳ giấy tờ gì', 'Chỉ cần mua vé chợ đen ngoài cổng', 'Gọi số 114 để đăng ký'],
    ans: 0,
    exp: 'Khách tham quan tự do miễn phí đăng ký qua Viettel Tammi/cổng BTC và mang theo CCCD hoặc Hộ chiếu đối chiếu.'
  },
  {
    role: 'infodesk',
    q: 'Khi khách bị nghẽn mạng 4G tại cổng và không tải được mã QR trên điện thoại, Quầy Thông tin hướng dẫn thế nào?',
    options: ['Từ chối cho vào luôn', 'Nhắc kiểm tra ảnh chụp màn hình/email xác nhận và hướng dẫn tới Quầy Đăng ký Cổng A cầm sẵn Hộ chiếu/CCCD để tra cứu cấp lại', 'Mượn điện thoại khách tự cài lại máy', 'Bảo khách về nhà hôm sau quay lại'],
    ans: 1,
    exp: 'Luôn kiểm tra ảnh chụp màn hình trước, sau đó chuyển đúng đầu mối Quầy Đăng ký (Registration Counter) kèm Hộ chiếu/CCCD.'
  },
  {
    role: 'infodesk',
    q: 'Khi chỉ đường cho khách quốc tế tại Quầy Thông tin, ngôn ngữ cơ thể nào chuẩn mực ngoại giao nhất?',
    options: ['Chỉ một ngón tay trỏ thẳng vào mặt khách', 'Hơi nghiêng người và chỉ hướng bằng cả bàn tay mở (open palm)', 'Ngồi tựa ghế và hất hàm chỉ hướng', 'Quay lưng lại khi đang nói'],
    ans: 1,
    exp: 'Chỉ bằng cả bàn tay mở thể hiện tác phong lịch sự, chuyên nghiệp quốc tế.'
  },
  {
    role: 'infodesk',
    q: 'Một khách lớn tuổi có dấu hiệu say nắng, chóng mặt gần Quầy 3 ngoài trời. Bước xử lý đúng nhất là gì?',
    options: ['Đưa vào chỗ râm/ghế ngồi, cho uống từng ngụm nước mát và gọi bộ đàm Tổ Y tế (First Aid) tới ngay', 'Bảo khách tự đi bộ 300m về Cổng A tìm trạm y tế', 'Bắt khách đứng chờ xếp hàng trước', 'Để khách tự xử lý vì không phải việc của Quầy TT'],
    ans: 0,
    exp: 'Ưu tiên an toàn sức khỏe: đưa vào bóng râm, ghế ngồi, cung cấp nước và gọi First Aid tới tận nơi.'
  },
  {
    role: 'infodesk',
    q: 'Hai bệnh viện lớn gần Sân bay Gia Lâm nhất khi cần chuyển viện cấp cứu là bệnh viện nào?',
    options: ['BV Đa khoa Đức Giang (~4.5 km) và BV TWQĐ 108 (~6 km)', 'BV Chợ Rẫy và BV 175', 'BV Đà Nẵng và BV Huế', 'Chỉ có phòng khám ở Nội Bài'],
    ans: 0,
    exp: 'BV Đa khoa Đức Giang ở Long Biên (~10 phút) và BV TWQĐ 108 (~15 phút qua cầu Chương Dương/Vĩnh Tuy); ngoài ra BV Việt Pháp hỗ trợ bảo hiểm quốc tế.'
  },
  {
    role: 'infodesk',
    q: 'Đoàn khách Hồi giáo hỏi chỗ ăn trưa và cầu nguyện tại Triển lãm. Câu trả lời tiếng Anh nào chính xác nhất?',
    options: ['We do not have those facilities.', 'Halal-certified meals are served in the Food Court, and a quiet Prayer Room with Qibla direction is near Hall B.', 'Please go back to your hotel.', 'Only Vietnamese pork dishes are available.'],
    ans: 1,
    exp: 'Hướng dẫn rõ Khu ẩm thực có quầy Halal/chay và Phòng cầu nguyện có chỉ hướng Qibla gần Nhà B.'
  },
  {
    role: 'infodesk',
    q: 'Khách nước ngoài mang flycam cá nhân bị chặn tại cổng soi chiếu và bức xúc. Câu giải thích chuẩn mực là gì?',
    options: ['Why did you bring that? It is illegal!', 'For aviation and airspace safety at Gia Lam Airport, personal drones are strictly prohibited; security can guide you to check it in safely.', 'Just hide it inside your backpack.', 'Pay a fine directly to me.'],
    ans: 1,
    exp: 'Giải thích bình tĩnh, lịch sự dựa trên quy định an toàn hàng không Sân bay Gia Lâm và hướng dẫn gửi ký gửi an toàn.'
  },
  {
    role: 'infodesk',
    q: 'Khách muốn bắt Grab hoặc Taxi về trung tâm Hà Nội khi khu vực cổng chính đang phân luồng giao thông. Nên hướng dẫn thế nào?',
    options: ['Đi xe buýt trung chuyển miễn phí ra điểm đón ngoài vùng phân luồng rồi đặt Grab hoặc đón Taxi chính hãng', 'Đứng chặn xe giữa đường băng', 'Đi bộ 7 km qua cầu Chương Dương', 'Không có phương tiện nào về trung tâm'],
    ans: 0,
    exp: 'Xe trung chuyển miễn phí kết nối Cổng A với điểm đón Taxi/Grab bên ngoài khu vực phân luồng.'
  },
  {
    role: 'infodesk',
    q: 'Không gian văn hóa đặc sắc tại VN Defence Expo 2026 giới thiệu những trải nghiệm mới nào cho khách quốc tế?',
    options: ['Múa rối nước (Water puppetry), Cờ Tư lệnh (Commander Chess), điêu khắc ánh sáng & mô phỏng bay VR MiG-21', 'Chỉ bán đồ lưu niệm nhựa', 'Rạp chiếu phim thương mại', 'Khu trượt băng'],
    ans: 0,
    exp: 'Không gian “Việt Nam gấm hoa - khát vọng vươn xa” có múa rối nước, điêu khắc ánh sáng, Cờ Tư lệnh và trải nghiệm VR MiG-21.'
  },
  {
    role: 'infodesk',
    q: 'Khi khách nói tiếng Anh quá nhanh hoặc giọng địa phương khó nghe giữa khu vực ồn, câu “cứu cánh” lịch sự nhất là gì?',
    options: ['Speak better English!', 'I beg your pardon, it is a bit noisy here — could you kindly speak a little slower or write the booth name down for me?', 'I cannot understand you, go to Desk 2.', 'Just point on the floor.'],
    ans: 1,
    exp: 'Lịch sự giải thích do môi trường ồn, xin khách nói chậm lại hoặc viết tên công ty/mã gian hàng ra giấy nháp.'
  },
  {
    role: 'infodesk',
    q: 'Mọi thay đổi đột xuất về giờ bay chào mừng, sự cố mất hộ chiếu hoặc lạc trẻ em cần được xử lý phối hợp thế nào?',
    options: ['Giữ bí mật riêng ở Quầy 1', 'Đồng bộ tức thời lên nhóm chung cả 3 Quầy Thông tin & Tổ An ninh để mọi quầy trả lời thống nhất 100%', 'Chờ cuối ngày tổng kết mới báo', 'Đăng lên mạng xã hội cá nhân'],
    ans: 1,
    exp: 'Nguyên tắc số 4: Đồng bộ tức thời giữa cả 3 Quầy Thông tin và đầu mối An ninh.'
  },
  {
    role: 'infodesk',
    q: 'Khách đi xe lăn hoặc phụ nữ mang thai tới cổng đông người cần hỗ trợ. Thuật ngữ tiếng Anh chỉ lối đi và làn ưu tiên là gì?',
    options: ['Restricted zone & Security lane', 'Wheelchair-accessible route & Priority lane', 'Cargo lane & Bonded warehouse', 'Dismantling route'],
    ans: 1,
    exp: '“Wheelchair-accessible route” (lối đi không bậc cho xe lăn) và “Priority lane” (làn ưu tiên).'
  },

  // ---- TECHNICAL (+6) ----
  {
    role: 'technical',
    q: 'Trong quân sự, “05:30 sáng giờ Hà Nội (GMT+7)” đổi sang Giờ Zulu (UTC) viết chuẩn là gì?',
    options: ['1230Z', '2230Z (hôm trước D-1)', '0530Z', '0030Z'],
    ans: 1,
    exp: 'Hà Nội là GMT+7 nên lấy giờ địa phương trừ 7 tiếng: 05:30 − 7h = 22:30 ngày hôm trước (2230Z, D-1).'
  },
  {
    role: 'technical',
    q: 'Trong tiếng Anh quân sự, từ “Army Corps” (Quân đoàn) phát âm chữ “Corps” như thế nào?',
    options: ['/kɔːrps/ (đọc rõ âm p và s)', '/kɔːr/ (câm cả chữ p và s)', '/kɔːrp/', '/koʊ.ɔːps/'],
    ans: 1,
    exp: 'Bẫy phát âm kinh điển: “Corps” đọc là /kɔːr/ (câm cả “p” và “s”); số nhiều đọc /kɔːrz/. Đọc thành /kɔːrps/ sẽ thành “corpse” (thi thể)!',
    speak: 'Army Corps'
  },
  {
    role: 'technical',
    q: 'Viết tắt “SDR” trong thiết bị thông tin liên lạc quân sự hiện đại có nghĩa là gì?',
    options: ['Short Distance Radar', 'Software-Defined Radio (Máy vô tuyến định nghĩa bằng phần mềm)', 'Surface Defence Rocket', 'Standard Deployment Report'],
    ans: 1,
    exp: 'SDR (Software-Defined Radio) cho phép thay đổi dạng sóng, mã hóa và nhảy tần linh hoạt bằng phần mềm.'
  },
  {
    role: 'technical',
    q: 'Trong bảng chữ cái phiên âm quân sự NATO, chữ số “9” và chữ cái “J” được đọc chuẩn qua bộ đàm là gì?',
    options: ['Nine & Jack', 'Niner & Juliett', 'Nino & Junior', 'Nine & Japan'],
    ans: 1,
    exp: 'NATO quy định đọc “Niner” để tránh nhầm với “Five” hoặc “Nein” (tiếng Đức), và “Juliett” cho chữ J.',
    speak: 'Juliett, Niner'
  },
  {
    role: 'technical',
    q: 'Cụm cảm biến “EO/IR” gắn trên UAV trinh sát và tàu tuần tra viết tắt của cụm từ nào?',
    options: ['Electronic Operations / Internal Radar', 'Electro-Optical / Infrared (Quang điện tử / Hồng ngoại)', 'Emergency Output / Immediate Response', 'Engine Oil / Intake Regulator'],
    ans: 1,
    exp: 'EO/IR (Electro-Optical / Infrared) là cụm khí tài quang điện tử – ảnh nhiệt giúp quan sát và bám mục tiêu ngày đêm.'
  },
  {
    role: 'technical',
    q: 'Phương tiện không người lái chạy trên mặt nước (xuồng không người lái) viết tắt chuẩn tiếng Anh là gì?',
    options: ['UUV', 'USV (Unmanned Surface Vessel)', 'UAV', 'IFV'],
    ans: 1,
    exp: 'UAV = bay trên không, USV = mặt nước (Surface), UUV = ngầm dưới nước (Underwater).'
  }
];

/* ===================== 10 VN 2026 SHOWCASE ELEVATOR PITCHES WITH TECHNICAL SVG ===================== */
const V9_SHOWCASE_PITCHES = [
  {
    id: 'sp1',
    tag: 'Tổng quan Expo 2026',
    maker: 'Bộ Quốc phòng Việt Nam • Sân bay Gia Lâm',
    title: 'Giới thiệu nhanh Triển lãm Quốc phòng 2026 (30 giây)',
    specs: ['>123.000 m² (+20%)', '282 đầu mối • 37 quốc gia', '10–13/12/2026'],
    secNote: 'Công khai số liệu BTC công bố 11/2026; luôn gắn chủ đề “Peace, Friendship, Cooperation for Mutual Development”.',
    terms: [
      { en: 'Self-reliance', vi: 'Tự chủ' },
      { en: 'Defence partnership', vi: 'Đối tác quốc phòng' },
      { en: 'Mutual development', vi: 'Cùng phát triển' }
    ],
    svg: '<svg viewBox="0 0 180 72" class="w-full h-16"><rect width="180" height="72" rx="8" fill="#0E2416"/><path d="M12 56 H168 M24 56 V28 L90 14 L156 28 V56" fill="none" stroke="#FBBF24" stroke-width="1.8"/><path d="M44 56 V36 H76 V56 M104 56 V36 H136 V56" fill="none" stroke="#34D399" stroke-width="1.4"/><polygon points="90,19 92.5,25 99,25 93.8,28.8 95.8,35 90,31.2 84.2,35 86.2,28.8 81,25 87.5,25" fill="#FBBF24"/></svg>',
    en: 'Welcome to the third Vietnam International Defence Expo 2026 at Gia Lam Airport, Hanoi. Spanning over 123,000 square meters with 282 exhibitors from 37 countries, this year’s Expo highlights Vietnam’s growing defence self-reliance under the theme “Peace, Friendship, Cooperation for Mutual Development.”',
    vi: 'Chào mừng quý vị đến với Triển lãm Quốc phòng quốc tế Việt Nam lần thứ 3 năm 2026 tại Sân bay Gia Lâm, Hà Nội. Trên diện tích hơn 123.000 m² với 282 đầu mối từ 37 quốc gia, triển lãm tôn vinh bước tiến tự chủ công nghiệp quốc phòng của Việt Nam theo chủ đề “Hòa bình, Hữu nghị, Hợp tác cùng phát triển”.'
  },
  {
    id: 'sp2',
    tag: 'Pháo binh Cơ động',
    maker: 'Tổng cục CNQP • Nhà máy Z189 / Viện Vũ khí',
    title: 'Pháo tự hành PTH-01 (Self-Propelled Howitzer)',
    specs: ['Cơ động bánh lốp cao', 'Triển khai – thu hồi nhanh', 'Khu Tĩnh Ngoài trời'],
    secNote: 'Chỉ giới thiệu các thông số công khai trên bảng trưng bày; không tự suy đoán tầm bắn tối đa với đạn đặc chủng.',
    terms: [
      { en: 'Self-propelled howitzer', vi: 'Pháo tự hành' },
      { en: 'Shoot-and-scoot', vi: 'Bắn và cơ động nhanh' },
      { en: 'Fire control system', vi: 'Hệ thống điều khiển hỏa lực' }
    ],
    svg: '<svg viewBox="0 0 180 72" class="w-full h-16"><rect width="180" height="72" rx="8" fill="#0E2416"/><rect x="26" y="38" width="110" height="14" rx="3" fill="none" stroke="#FBBF24" stroke-width="1.8"/><path d="M110 38 V26 H134 L144 38" fill="none" stroke="#FBBF24" stroke-width="1.8"/><line x1="76" y1="36" x2="18" y2="16" stroke="#34D399" stroke-width="3" stroke-linecap="round"/><circle cx="44" cy="54" r="6" fill="none" stroke="#FCD34D" stroke-width="1.8"/><circle cx="64" cy="54" r="6" fill="none" stroke="#FCD34D" stroke-width="1.8"/><circle cx="104" cy="54" r="6" fill="none" stroke="#FCD34D" stroke-width="1.8"/><circle cx="124" cy="54" r="6" fill="none" stroke="#FCD34D" stroke-width="1.8"/></svg>',
    en: 'Here at the outdoor apron is Vietnam’s domestically integrated PTH-01 wheeled self-propelled howitzer. Engineered for rapid deployment and shoot-and-scoot tactical mobility, it combines automated fire control with rugged cross-country performance tailored to Vietnam’s diverse terrain.',
    vi: 'Tại khu ngoài trời là pháo tự hành bánh lốp PTH-01 do Việt Nam tích hợp chế tạo. Được thiết kế để triển khai nhanh và cơ động chiến thuật “bắn và rời vị trí”, tổ hợp kết hợp điều khiển hỏa lực hiện đại với khả năng việt dã phù hợp địa hình Việt Nam.'
  },
  {
    id: 'sp3',
    tag: 'Tăng Thiết giáp 2026',
    maker: 'Tổng cục CNQP • Nhà máy Z125',
    title: 'Xe tăng hạng nhẹ T-1 (Ra mắt lần đầu 2026)',
    specs: ['Debut 2026', 'Trọng lượng tối ưu cầu đường', 'Địa hình phức tạp'],
    secNote: 'Nhấn mạnh ưu thế cơ động trên địa hình đồi núi/cầu yếu; chuyển kỹ sư trực gian nếu khách hỏi sâu về giáp.',
    terms: [
      { en: 'Light tank', vi: 'Xe tăng hạng nhẹ' },
      { en: 'Tactical mobility', vi: 'Cơ động chiến thuật' },
      { en: 'Ballistic protection', vi: 'Bảo vệ chống đạn/mảnh' }
    ],
    svg: '<svg viewBox="0 0 180 72" class="w-full h-16"><rect width="180" height="72" rx="8" fill="#0E2416"/><path d="M36 46 L48 36 H126 L138 46 Z" fill="none" stroke="#FBBF24" stroke-width="1.8"/><path d="M68 36 L76 24 H112 L118 36" fill="none" stroke="#FBBF24" stroke-width="1.8"/><line x1="114" y1="29" x2="162" y2="25" stroke="#34D399" stroke-width="2.6" stroke-linecap="round"/><rect x="42" y="46" width="90" height="12" rx="6" fill="none" stroke="#FCD34D" stroke-width="1.8"/><circle cx="52" cy="52" r="3" fill="#FCD34D"/><circle cx="68" cy="52" r="3" fill="#FCD34D"/><circle cx="84" cy="52" r="3" fill="#FCD34D"/><circle cx="100" cy="52" r="3" fill="#FCD34D"/><circle cx="116" cy="52" r="3" fill="#FCD34D"/></svg>',
    en: 'Making its official debut at Expo 2026, the domestically developed T-1 Light Tank showcases Vietnam’s breakthroughs in armored vehicle engineering. Its balanced firepower, modern optics, and reduced combat weight enable rapid deployment across bridges and mountainous terrain.',
    vi: 'Lần đầu ra mắt chính thức tại Triển lãm 2026, xe tăng hạng nhẹ T-1 do Việt Nam tự nghiên cứu chế tạo thể hiện bước tiến vượt bậc về kỹ thuật tăng thiết giáp. Sự cân bằng giữa hỏa lực, kính ngắm hiện đại và trọng lượng hợp lý giúp xe cơ động nhanh qua cầu yếu và địa hình đồi núi.'
  },
  {
    id: 'sp4',
    tag: 'Bộ binh Cơ giới',
    maker: 'Tổng cục CNQP • Nghiên cứu nội địa',
    title: 'Xe chiến đấu bộ binh XCB-01 & Thiết giáp XTC-02',
    specs: ['Lội nước (Amphibious)', 'Pháo 73mm + ATGM (XCB-01)', 'Chở quân bánh lốp (XTC-02)'],
    secNote: 'Nổi bật khả năng tác chiến lội nước và tự chủ chế tạo khung gầm, tháp pháo trong nước.',
    terms: [
      { en: 'Infantry fighting vehicle (IFV)', vi: 'Xe chiến đấu bộ binh' },
      { en: 'Amphibious capability', vi: 'Khả năng lội nước' },
      { en: 'Armored personnel carrier (APC)', vi: 'Xe thiết giáp chở quân' }
    ],
    svg: '<svg viewBox="0 0 180 72" class="w-full h-16"><rect width="180" height="72" rx="8" fill="#0E2416"/><path d="M26 44 L42 32 H136 L150 44 L142 52 H34 Z" fill="none" stroke="#FBBF24" stroke-width="1.8"/><path d="M74 32 L80 22 H104 L110 32" fill="none" stroke="#34D399" stroke-width="1.8"/><line x1="106" y1="26" x2="146" y2="24" stroke="#34D399" stroke-width="2.2"/><path d="M18 58 Q38 54 58 58 T98 58 T138 58 T166 58" fill="none" stroke="#38BDF8" stroke-width="1.5"/></svg>',
    en: 'The XCB-01 infantry fighting vehicle and XTC-02 wheeled armored personnel carrier demonstrate Vietnam’s end-to-end domestic manufacturing of mechanized infantry platforms. Both offer amphibious mobility, integrated weapon stations, and enhanced crew protection.',
    vi: 'Xe chiến đấu bộ binh XCB-01 và xe thiết giáp chở quân XTC-02 khẳng định năng lực làm chủ thiết kế – chế tạo phương tiện bộ binh cơ giới trong nước. Cả hai đều có khả năng lội nước, tích hợp vũ khí đồng bộ và tăng cường bảo vệ kíp xe.'
  },
  {
    id: 'sp5',
    tag: 'Phòng thủ Bờ biển',
    maker: 'Viettel High Tech',
    title: 'Tổ hợp Tên lửa Phòng thủ Bờ biển VCS-01 Trường Sơn',
    specs: ['Xe chỉ huy + Radar + Bệ phóng', 'Tác chiến theo mạng', 'Tự chủ công nghệ lõi'],
    secNote: 'Nhấn mạnh tính chất phòng thủ bờ biển, bảo vệ chủ quyền biển đảo hòa bình.',
    terms: [
      { en: 'Coastal defence missile', vi: 'Tên lửa phòng thủ bờ biển' },
      { en: 'Mobile launcher', vi: 'Xe bệ phóng cơ động' },
      { en: 'Target acquisition radar', vi: 'Radar bắt mục tiêu' }
    ],
    svg: '<svg viewBox="0 0 180 72" class="w-full h-16"><rect width="180" height="72" rx="8" fill="#0E2416"/><rect x="26" y="42" width="112" height="12" rx="3" fill="none" stroke="#FBBF24" stroke-width="1.8"/><path d="M40 42 L86 16 L96 24 L54 42" fill="none" stroke="#34D399" stroke-width="2"/><path d="M56 42 L102 16 L112 24 L70 42" fill="none" stroke="#34D399" stroke-width="1.4"/><circle cx="44" cy="56" r="5" fill="none" stroke="#FCD34D" stroke-width="1.8"/><circle cx="72" cy="56" r="5" fill="none" stroke="#FCD34D" stroke-width="1.8"/><circle cx="116" cy="56" r="5" fill="none" stroke="#FCD34D" stroke-width="1.8"/></svg>',
    en: 'Developed by Viettel High Tech, the VCS-01 Truong Son coastal defence missile complex integrates mobile launchers, command-and-control vehicles, and target acquisition radars into one agile system dedicated to safeguarding maritime sovereignty.',
    vi: 'Do Viettel High Tech phát triển, tổ hợp tên lửa phòng thủ bờ biển VCS-01 Trường Sơn tích hợp đồng bộ xe bệ phóng cơ động, xe chỉ huy – kiểm soát và radar bắt mục tiêu, phục vụ nhiệm vụ bảo vệ vững chắc chủ quyền biển đảo.'
  },
  {
    id: 'sp6',
    tag: 'Phòng không & Radar',
    maker: 'Viettel High Tech',
    title: 'Tổ hợp Phòng không S-125-VT & Đài Radar Cảnh giới 3D',
    specs: ['Hiện đại hóa số toàn diện', 'Chống nhiễu điện tử cao', 'Giám sát 3D tầm xa'],
    secNote: 'Nhấn mạnh năng lực cải tiến, kéo dài vòng đời khí tài và tích hợp mạng chỉ huy C4ISR.',
    terms: [
      { en: 'Air defence missile system', vi: 'Tổ hợp tên lửa phòng không' },
      { en: '3D air surveillance radar', vi: 'Radar cảnh giới 3D' },
      { en: 'Jamming resistance', vi: 'Khả năng chống nhiễu' }
    ],
    svg: '<svg viewBox="0 0 180 72" class="w-full h-16"><rect width="180" height="72" rx="8" fill="#0E2416"/><path d="M56 54 H124 M90 54 V34" stroke="#FBBF24" stroke-width="2"/><path d="M68 22 Q90 12 112 22 L106 34 H74 Z" fill="none" stroke="#34D399" stroke-width="1.8"/><path d="M120 18 A18 18 0 0 1 132 34 M128 12 A26 26 0 0 1 144 36" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="3 2"/></svg>',
    en: 'Alongside our 3D air surveillance radars, the modernized S-125-VT air defence system demonstrates Vietnam’s mastery of digital fire control, electronic counter-countermeasures, and network-centric airspace protection.',
    vi: 'Cùng với các đài radar cảnh giới 3D, tổ hợp phòng không nâng cấp S-125-VT khẳng định năng lực làm chủ điều khiển hỏa lực số, kháng nhiễu điện tử và bảo vệ bầu trời theo mạng chỉ huy hợp nhất.'
  },
  {
    id: 'sp7',
    tag: 'Không người lái (UAV / UUV)',
    maker: 'Viettel / Các Viện nghiên cứu Quốc phòng',
    title: 'UAV Trinh sát – Bom lượn & Phương tiện Ngầm UUV',
    specs: ['Trinh sát tầm xa EO/IR', 'UAV mang bom lượn', 'Phương tiện ngầm UUV / USV'],
    secNote: 'Làm rõ ứng dụng lưỡng dụng của UUV/UAV trong tìm kiếm cứu nạn (SAR), tuần tra biển và khảo sát thủy văn.',
    terms: [
      { en: 'Unmanned underwater vehicle (UUV)', vi: 'Phương tiện ngầm không người lái' },
      { en: 'Glide-bomb UAV', vi: 'UAV mang bom lượn' },
      { en: 'EO/IR turret', vi: 'Cụm quang điện tử/hồng ngoại' }
    ],
    svg: '<svg viewBox="0 0 180 72" class="w-full h-16"><rect width="180" height="72" rx="8" fill="#0E2416"/><path d="M22 30 H158 M90 16 L84 44 L90 40 L96 44 Z" fill="none" stroke="#FBBF24" stroke-width="1.8"/><ellipse cx="90" cy="56" rx="34" ry="7" fill="none" stroke="#38BDF8" stroke-width="1.6"/><line x1="124" y1="56" x2="136" y2="56" stroke="#38BDF8" stroke-width="1.8"/></svg>',
    en: 'Unmanned systems are a signature highlight of Expo 2026 — spanning long-endurance reconnaissance UAVs, glide-bomb platforms, and Unmanned Underwater Vehicles (UUVs) supporting both maritime domain awareness and search-and-rescue operations.',
    vi: 'Hệ thống không người lái là điểm nhấn tiêu biểu năm 2026 — từ UAV trinh sát tầm xa, UAV mang bom lượn đến phương tiện ngầm không người lái (UUV) phục vụ cả nhận thức tình hình biển lẫn tìm kiếm cứu nạn.'
  },
  {
    id: 'sp8',
    tag: 'Chống UAV & Quang điện tử',
    maker: 'Nhà máy Z181 (Tổng cục CNQP)',
    title: 'Thiết bị Gây nhiễu UAV Cầm tay & Kính ngắm số CMOS',
    specs: ['Chế áp mềm (Soft-kill)', 'Cơ động cá nhân bảo vệ vành đai', 'Kính ngắm ngày–đêm CMOS'],
    secNote: 'Lưu ý thiết bị gây nhiễu tại gian hàng chỉ trưng bày tĩnh/mô phỏng, không phát sóng thật trong nhà trưng bày.',
    terms: [
      { en: 'Handheld RF drone jammer', vi: 'Thiết bị gây nhiễu UAV cầm tay' },
      { en: 'Soft-kill interception', vi: 'Chế áp mềm điện tử' },
      { en: 'CMOS digital sight', vi: 'Kính ngắm kỹ thuật số CMOS' }
    ],
    svg: '<svg viewBox="0 0 180 72" class="w-full h-16"><rect width="180" height="72" rx="8" fill="#0E2416"/><rect x="28" y="30" width="66" height="14" rx="4" fill="none" stroke="#FBBF24" stroke-width="1.8"/><path d="M46 44 L40 58 H52 L56 44" fill="none" stroke="#FBBF24" stroke-width="1.6"/><path d="M104 26 Q116 37 104 48 M116 20 Q132 37 116 54 M128 14 Q148 37 128 60" fill="none" stroke="#34D399" stroke-width="1.8"/></svg>',
    en: 'Factory Z181 introduces Vietnam’s latest Counter-UAS and electro-optical lineup, including a lightweight handheld RF drone jammer for soft-kill perimeter defence and CMOS digital sights combining day-night thermal imaging with laser rangefinding.',
    vi: 'Nhà máy Z181 giới thiệu loạt sản phẩm chống UAV và quang điện tử mới nhất, nổi bật với thiết bị gây nhiễu UAV cầm tay cơ động cho chế áp mềm bảo vệ mục tiêu và kính ngắm số CMOS tích hợp ảnh nhiệt ngày đêm, đo xa laser.'
  },
  {
    id: 'sp9',
    tag: 'Vũ khí Bộ binh',
    maker: 'Nhà máy Z111 (Tổng cục CNQP)',
    title: 'Dòng Súng trường Tiến công STV-380 & STV-215',
    specs: ['Cỡ đạn 7.62×39mm', 'Tích hợp ray Picatinny', 'Tiêu chuẩn hóa QĐND VN'],
    secNote: 'Mọi súng trưng bày đều đã vô hiệu hóa (deactivated); nhắc khách không chĩa nòng súng mô hình về phía người xung quanh khi chụp ảnh.',
    terms: [
      { en: 'Assault rifle', vi: 'Súng trường tiến công' },
      { en: 'Picatinny rail', vi: 'Thanh ray gắn phụ kiện' },
      { en: 'Ergonomic folding stock', vi: 'Báng gập công thái học' }
    ],
    svg: '<svg viewBox="0 0 180 72" class="w-full h-16"><rect width="180" height="72" rx="8" fill="#0E2416"/><path d="M22 34 H52 L60 28 H118 L126 32 H158 M118 32 V38 H60 L52 44 H22 Z" fill="none" stroke="#FBBF24" stroke-width="1.8"/><path d="M88 38 L94 56 H104 L98 38" fill="none" stroke="#34D399" stroke-width="1.8"/><rect x="74" y="22" width="26" height="5" rx="1.5" fill="none" stroke="#38BDF8" stroke-width="1.4"/></svg>',
    en: 'Manufactured by Factory Z111, the STV-380 and compact STV-215 assault rifles are Vietnam’s new standard-issue infantry rifles, combining proven 7.62mm reliability with modern Picatinny rails for domestic electro-optical sights and under-barrel grenade launchers.',
    vi: 'Do Nhà máy Z111 sản xuất, STV-380 và bản gọn STV-215 là dòng súng trường tiến công tiêu chuẩn mới của Việt Nam, kết hợp độ tin cậy cao của cỡ đạn 7.62mm với thanh ray Picatinny lắp kính ngắm quang điện tử và súng phóng lựu kẹp nòng.'
  },
  {
    id: 'sp10',
    tag: 'Mô phỏng VR & Văn hóa',
    maker: 'Khu Công nghệ Cao & Không gian “Việt Nam gấm hoa”',
    title: 'Mô phỏng Bay VR MiG-21, SDR & Văn hóa Quân sự Việt Nam',
    specs: ['Buồng lái VR MiG-21', 'Máy vô tuyến SDR mã hóa', 'Múa rối nước & Cờ Tư lệnh'],
    secNote: 'Rất phù hợp giới thiệu cho khách quốc tế, đoàn phóng viên và khách tham quan tự do ngày 12–13/12.',
    terms: [
      { en: 'VR flight simulator', vi: 'Mô phỏng bay thực tế ảo VR' },
      { en: 'Software-Defined Radio (SDR)', vi: 'Máy vô tuyến phần mềm SDR' },
      { en: 'Water puppetry & Commander Chess', vi: 'Múa rối nước & Cờ Tư lệnh' }
    ],
    svg: '<svg viewBox="0 0 180 72" class="w-full h-16"><rect width="180" height="72" rx="8" fill="#0E2416"/><rect x="44" y="20" width="92" height="32" rx="10" fill="none" stroke="#FBBF24" stroke-width="2"/><circle cx="72" cy="36" r="9" fill="none" stroke="#38BDF8" stroke-width="1.8"/><circle cx="108" cy="36" r="9" fill="none" stroke="#38BDF8" stroke-width="1.8"/><path d="M81 36 H99" stroke="#34D399" stroke-width="1.8"/></svg>',
    en: 'Beyond hardware, visitors can test our tactical Software-Defined Radios, pilot a virtual MiG-21 in the VR combat simulator, and explore the “Viet Nam Gam Hoa” cultural pavilion featuring traditional water puppetry, light sculptures, and Vietnamese Commander Chess.',
    vi: 'Bên cạnh khí tài, khách tham quan có thể trải nghiệm máy vô tuyến SDR chiến thuật, lái thử MiG-21 trong buồng mô phỏng thực tế ảo VR, và khám phá không gian văn hóa “Việt Nam gấm hoa” với múa rối nước, điêu khắc ánh sáng và Cờ Tư lệnh.'
  }
];

/* ===================== 10 MILITARY & DIPLOMATIC PRONUNCIATION TRAPS ===================== */
const V9_PRONUNCIATION_TRAPS = [
  { term: 'Colonel', ipa: '/ˈkɜːr.nəl/', vi: 'Đại tá', trap: 'KHÔNG đọc “cô-lô-neo” — đọc giống “kernel” (có âm /r/ ẩn).' },
  { term: 'Lieutenant', ipa: 'US /luːˈten.ənt/ • UK /lefˈten.ənt/', vi: 'Cấp Úy / Trung tướng (Lt Gen)', trap: 'Đoàn Mỹ đọc “lu-te-nần”, đoàn Anh/Ấn/Úc đọc “lép-te-nần” — nghe cả hai đều là cùng 1 từ!' },
  { term: 'Army Corps', ipa: '/ˈɑːr.mi kɔːr/', vi: 'Quân đoàn', trap: 'CÂM cả chữ “p” và “s” (/kɔːr/). Nếu đọc /kɔːrps/ sẽ thành “corpse” (thi thể)!' },
  { term: 'Defence Attaché', ipa: '/dɪˈfens əˈtæʃ.eɪ/', vi: 'Tùy viên Quốc phòng', trap: 'Gốc Pháp — trọng âm rơi vào “tæʃ”, đuôi “é” đọc /eɪ/ (“ờ-tát-sây”).' },
  { term: 'Chargé d’affaires', ipa: '/ˌʃɑːr.ʒeɪ dəˈfeər/', vi: 'Đại biện Đại sứ quán', trap: 'Âm đầu đọc “sha-jây” (không đọc “cha-gơ”), “affaires” đọc “đờ-phe”.' },
  { term: 'ATA Carnet', ipa: '/ˌeɪ.tiːˈeɪ ˈkɑːr.neɪ/', vi: 'Sổ tạm quản hàng triển lãm', trap: 'Gốc Pháp — CÂM chữ “t” cuối (“ca-nây”, không đọc “ca-nét”).' },
  { term: 'Howitzer', ipa: '/ˈhaʊ.ɪt.sər/', vi: 'Lựu pháo / Pháo tự hành', trap: 'Đọc “hao-ít-xơ”, trọng âm âm tiết đầu.' },
  { term: 'Frigate', ipa: '/ˈfrɪɡ.ət/', vi: 'Tàu hộ vệ tên lửa', trap: 'Đọc “phri-gợt” (trọng âm đầu, KHÔNG đọc “phri-ghết”).' },
  { term: 'Reconnaissance', ipa: '/rɪˈkɒn.ɪ.səns/', vi: 'Trinh sát', trap: 'Trọng âm rơi vào âm tiết thứ 2 (“ri-co-ni-xần”).' },
  { term: 'Joint Communiqué', ipa: '/dʒɔɪnt kəˈmjuː.nɪ.keɪ/', vi: 'Thông cáo chung', trap: 'Đuôi “qué” gốc Pháp đọc /keɪ/ (“cơ-miu-ni-kây”).' }
];

/* ===================== VISUAL RANK INSIGNIA SVG GENERATOR ===================== */
function getRankInsigniaSvg(rank) {
  const n = String(rank.nato || '');
  const g = rank.group || '';
  // Diplomatic / VIP
  if (n === 'VIP') {
    return '<svg viewBox="0 0 46 24" class="w-11 h-6 shrink-0" aria-hidden="true"><rect x="1" y="2" width="44" height="20" rx="4" fill="#581C87" stroke="#FBBF24" stroke-width="1.2"/><text x="23" y="15" text-anchor="middle" fill="#FDE68A" font-size="9" font-weight="800">VIP</text></svg>';
  }
  // International Navy stripes
  if (g === 'navy_intl') {
    let stripes = '';
    if (n === 'OF-9') stripes = '<rect x="6" y="15" width="34" height="4" fill="#FBBF24"/><rect x="6" y="11" width="34" height="2" fill="#FBBF24"/><rect x="6" y="7" width="34" height="2" fill="#FBBF24"/><rect x="6" y="3" width="34" height="2" fill="#FBBF24"/>';
    else if (n === 'OF-8') stripes = '<rect x="6" y="15" width="34" height="4" fill="#FBBF24"/><rect x="6" y="10" width="34" height="2" fill="#FBBF24"/><rect x="6" y="6" width="34" height="2" fill="#FBBF24"/>';
    else if (n === 'OF-7') stripes = '<rect x="6" y="14" width="34" height="4" fill="#FBBF24"/><rect x="6" y="9" width="34" height="2" fill="#FBBF24"/>';
    else if (n === 'OF-5') stripes = '<rect x="6" y="16" width="34" height="2" fill="#FBBF24"/><rect x="6" y="12" width="34" height="2" fill="#FBBF24"/><rect x="6" y="8" width="34" height="2" fill="#FBBF24"/><rect x="6" y="4" width="34" height="2" fill="#FBBF24"/>';
    else if (n === 'OF-4') stripes = '<rect x="6" y="15" width="34" height="2.2" fill="#FBBF24"/><rect x="6" y="10.5" width="34" height="2.2" fill="#FBBF24"/><rect x="6" y="6" width="34" height="2.2" fill="#FBBF24"/>';
    else if (n === 'OF-3') stripes = '<rect x="6" y="15" width="34" height="2.2" fill="#FBBF24"/><rect x="6" y="11" width="34" height="1.2" fill="#FBBF24"/><rect x="6" y="7" width="34" height="2.2" fill="#FBBF24"/>';
    else if (n === 'OF-2') stripes = '<rect x="6" y="14" width="34" height="2.2" fill="#FBBF24"/><rect x="6" y="9" width="34" height="2.2" fill="#FBBF24"/>';
    else stripes = '<rect x="6" y="12" width="34" height="2.2" fill="#FBBF24"/>';
    return `<svg viewBox="0 0 46 24" class="w-11 h-6 shrink-0" aria-hidden="true"><rect x="1" y="1" width="44" height="22" rx="4" fill="#0F172A" stroke="#38BDF8" stroke-width="1.2"/>${stripes}</svg>`;
  }
  // Foreign 1-star OF-6
  if (n === 'OF-6') {
    return '<svg viewBox="0 0 46 24" class="w-11 h-6 shrink-0" aria-hidden="true"><rect x="1" y="1" width="44" height="22" rx="4" fill="#7F1D1D" stroke="#FBBF24" stroke-width="1.4"/><text x="23" y="16" text-anchor="middle" fill="#FDE047" font-size="13">★</text></svg>';
  }
  // VPA Generals (4, 3, 2, 1 stars on authentic gold shoulder board with crimson border)
  if (g === 'general') {
    const stars = n === 'OF-9' ? '★★★★' : n === 'OF-8/9' ? '★★★' : n === 'OF-8' ? '★★' : '★';
    return `<svg viewBox="0 0 46 24" class="w-11 h-6 shrink-0" aria-hidden="true"><rect x="1" y="1" width="44" height="22" rx="4" fill="#EAB308" stroke="#B91C1C" stroke-width="2"/><text x="23" y="15.5" text-anchor="middle" fill="#FFFBEB" stroke="#991B1B" stroke-width="0.6" paint-order="stroke" font-size="${stars.length >= 4 ? '9' : '11'}" letter-spacing="0.5">${stars}</text></svg>`;
  }
  // VPA Field Officers (2 bars + 1..4 stars)
  if (g === 'field') {
    const stars = n === 'OF-5/6' ? '★★★★' : n === 'OF-5' ? '★★★' : n === 'OF-4' ? '★★' : '★';
    return `<svg viewBox="0 0 46 24" class="w-11 h-6 shrink-0" aria-hidden="true"><rect x="1" y="1" width="44" height="22" rx="4" fill="#B91C1C" stroke="#FBBF24" stroke-width="1.2"/><line x1="6" y1="3" x2="6" y2="21" stroke="#FBBF24" stroke-width="1.6"/><line x1="9.5" y1="3" x2="9.5" y2="21" stroke="#FBBF24" stroke-width="1.6"/><text x="27" y="15" text-anchor="middle" fill="#FDE047" font-size="${stars.length >= 4 ? '8' : '9.5'}">${stars}</text></svg>`;
  }
  // VPA Company Officers (1 bar + 1..4 stars)
  if (g === 'company') {
    const stars = n === 'OF-2' ? '★★★★' : rank.vi.includes('Thượng úy') ? '★★★' : rank.vi.includes('Trung úy') ? '★★' : '★';
    return `<svg viewBox="0 0 46 24" class="w-11 h-6 shrink-0" aria-hidden="true"><rect x="1" y="1" width="44" height="22" rx="4" fill="#B91C1C" stroke="#FBBF24" stroke-width="1.2"/><line x1="7" y1="3" x2="7" y2="21" stroke="#FBBF24" stroke-width="1.8"/><text x="26" y="15" text-anchor="middle" fill="#FDE047" font-size="${stars.length >= 4 ? '8' : '9.5'}">${stars}</text></svg>`;
  }
  // NCOs & Enlisted (chevrons/bars)
  const bars = n.includes('OR-7') ? 'III' : n === 'OR-5' ? 'II' : n === 'OR-4' ? 'I' : n.includes('OR-2') ? '‹‹' : n === 'OR-1' ? '‹' : 'WO';
  return `<svg viewBox="0 0 46 24" class="w-11 h-6 shrink-0" aria-hidden="true"><rect x="1" y="1" width="44" height="22" rx="4" fill="#183B23" stroke="#FBBF24" stroke-width="1.2"/><text x="23" y="15.5" text-anchor="middle" fill="#FDE047" font-size="10" font-weight="800">${bars}</text></svg>`;
}
