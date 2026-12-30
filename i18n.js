/* AutoSlot language switcher: English / Bahasa Melayu / 中文
   Add <script src="i18n.js"></script> just before </body> in index.html. */
(function () {
  var LANGS = { en: "English", ms: "Bahasa Melayu", zh: "中文" };
  var LOCALES = { en: "en-GB", ms: "ms-MY", zh: "zh-CN" };
  var lang = "en";
  try { lang = localStorage.getItem("autoslot-lang") || "en"; } catch (e) {}
  if (!LANGS[lang]) lang = "en";
  document.documentElement.lang = lang;
  window.AUTOSLOT_LANG = lang;
  window.AUTOSLOT_EMAIL_COPY = {
    ms: {
      labels: { ref: "Nombor tempahan", date: "Tarikh", time: "Masa", service: "Servis" },
      hello: "Salam sejahtera {name},", signoff: "Yang benar,",
      autoNote: "Ini ialah mesej automatik. Sila jangan balas e-mel ini.",
      confirmed: { subject: "Tempahan disahkan - {ref} | {biz}", badge: "TEMPAHAN DISAHKAN",
        intro: "Terima kasih kerana menempah dengan {biz}. Temu janji anda telah disahkan - berikut butirannya:",
        outro: "Sila tiba 10 minit lebih awal dan nyatakan nombor tempahan semasa daftar masuk. Jika perlu membatalkan, anda boleh berbuat demikian di halaman tempahan sehingga 2 jam sebelum slot melalui \"Batalkan tempahan saya\" (nombor tempahan + nombor telefon)." },
      cancelledByCustomer: { subject: "Tempahan dibatalkan - {ref} | {biz}", badge: "TEMPAHAN DIBATALKAN",
        intro: "E-mel ini mengesahkan bahawa anda telah membatalkan tempahan dengan {biz}. Tempahan yang dibatalkan:",
        outro: "Slot anda telah dilepaskan. Anda dialu-alukan membuat tempahan baharu pada bila-bila masa." },
      cancelledByStaff: { subject: "Tempahan dibatalkan - {ref} | {biz}", badge: "TEMPAHAN DIBATALKAN",
        intro: "Dukacita dimaklumkan bahawa tempahan anda dengan {biz} telah dibatalkan oleh bengkel. Tempahan yang dibatalkan:",
        outro: "Kami memohon maaf atas kesulitan ini. Sila hubungi kami atau buat tempahan baharu pada masa yang sesuai." }
    },
    zh: {
      labels: { ref: "预约编号", date: "日期", time: "时间", service: "服务" },
      hello: "{name} 您好，", signoff: "此致，",
      autoNote: "这是系统自动发送的邮件，请勿回复。",
      confirmed: { subject: "预约确认 - {ref} | {biz}", badge: "预约已确认",
        intro: "感谢您向 {biz} 预约。您的预约已确认，详情如下：",
        outro: "请提前 10 分钟到达，并在登记时出示预约编号。如需取消，可在预约时段前 2 小时通过预约页面的“取消我的预约”（预约编号 + 手机号码）办理。" },
      cancelledByCustomer: { subject: "预约已取消 - {ref} | {biz}", badge: "预约已取消",
        intro: "此邮件确认您已取消在 {biz} 的预约。已取消的预约：",
        outro: "您的时段已释放，欢迎随时重新预约。" },
      cancelledByStaff: { subject: "预约已取消 - {ref} | {biz}", badge: "预约已取消",
        intro: "很抱歉通知您，您在 {biz} 的预约已被车间取消。已取消的预约：",
        outro: "对此造成的不便深表歉意。请与我们联系，或在方便的时间重新预约。" }
    }
  };


  // Dates: swap the hard-coded "en-GB" locale (runs before the app's own script)
  var origDate = Date.prototype.toLocaleDateString;
  Date.prototype.toLocaleDateString = function (loc, opts) {
    return origDate.call(this, loc === "en-GB" ? LOCALES[lang] : loc, opts);
  };

  // key = exact English text, value = [Malay, Mandarin]
  var T = {
    "Past dates cannot be blocked. Select today or a later date.": ["Tarikh lepas tidak boleh disekat. Pilih hari ini atau tarikh selepasnya.", "过去的日期无法封锁。请选择今天或之后的日期。"],
    "Unavailable on this date": ["Tidak tersedia pada tarikh ini", "当天暂停预约"],
    "Sorry, the workshop is not taking bookings on this date. Please choose another date.": ["Maaf, bengkel tidak menerima tempahan pada tarikh ini. Sila pilih tarikh lain.", "抱歉，车间当天不接受预约，请选择其他日期。"],
    "Blocked": ["Disekat", "已封锁"],
    "This date is blocked. Customers cannot book it.": ["Tarikh ini disekat. Pelanggan tidak boleh menempahnya.", "此日期已封锁，客户无法预约。"],
    "This date is open for booking.": ["Tarikh ini dibuka untuk tempahan.", "此日期开放预约。"],
    "Block this date": ["Sekat tarikh ini", "封锁此日期"],
    "Unblock this date": ["Buka semula tarikh ini", "解除封锁"],
    "Block this date?": ["Sekat tarikh ini?", "封锁此日期？"],
    "Unblock this date?": ["Buka semula tarikh ini?", "解除此日期的封锁？"],
    "Customers will not be able to book any slot on this date.": ["Pelanggan tidak akan dapat menempah sebarang slot pada tarikh ini.", "客户将无法预约当天的任何时段。"],
    "Customers will be able to book this date again.": ["Pelanggan akan dapat menempah tarikh ini semula.", "客户将可以重新预约此日期。"],
    "Yes, block": ["Ya, sekat", "是，封锁"],
    "Yes, unblock": ["Ya, buka", "是，解除"],
    "You don't have permission to block dates.": ["Anda tidak mempunyai kebenaran untuk menyekat tarikh.", "您没有权限封锁日期。"],
    "Could not update this date. Check your connection and try again.": ["Tidak dapat mengemas kini tarikh ini. Semak sambungan anda dan cuba lagi.", "无法更新此日期。请检查网络连接后重试。"],
    "Staff Live View": ["Paparan Langsung Staf", "员工实时视图"],
    "Calendar": ["Kalendar", "日历"],
    "Password": ["Kata laluan", "密码"],
    "Log Out": ["Log Keluar", "退出登录"],
    "Cancel a booking": ["Batalkan tempahan", "取消预约"],
    "Find": ["Cari", "查找"],
    "Select Date": ["Pilih Tarikh", "选择日期"],
    "No bookings on this date.": ["Tiada tempahan pada tarikh ini.", "当天没有预约。"],
    "Staff Login": ["Log Masuk Staf", "员工登录"],
    "Sign in with your employee ID and password.": ["Log masuk dengan ID pekerja dan kata laluan.", "请使用员工编号和密码登录。"],
    "Employee ID": ["ID Pekerja", "员工编号"],
    "Sign in": ["Log masuk", "登录"],
    "Cancel": ["Batal", "取消"],
    "Close": ["Tutup", "关闭"],
    "Update": ["Kemas kini", "更新"],
    "Change password": ["Tukar kata laluan", "修改密码"],
    "Booking Details": ["Butiran Tempahan", "预约详情"],
    "Attendance": ["Kehadiran", "出席状态"],
    "Attendance:": ["Kehadiran:", "出席状态："],
    "Pending": ["Menunggu", "待处理"],
    "Arrived": ["Tiba", "已到达"],
    "Completed": ["Selesai", "已完成"],
    "No-show": ["Tidak hadir", "未到场"],
    "You don't have permission to update attendance.": ["Anda tidak mempunyai kebenaran untuk mengemas kini kehadiran.", "您没有权限更新出席状态。"],
    "Could not update attendance. Check your connection and try again.": ["Tidak dapat mengemas kini kehadiran. Semak sambungan anda dan cuba lagi.", "无法更新出席状态。请检查网络连接后重试。"],
    "Customer": ["Pelanggan", "客户"],
    "Phone": ["Telefon", "电话"],
    "Invalid employee ID or password.": ["ID pekerja atau kata laluan tidak sah.", "员工编号或密码无效。"],
    "Enter your employee ID and password.": ["Masukkan ID pekerja dan kata laluan.", "请输入员工编号和密码。"],
    "Cancel booking": ["Batalkan tempahan", "取消预约"],
    "Cancel this booking?": ["Batalkan tempahan ini?", "取消此预约？"],
    "Closed on Fridays": ["Tutup pada hari Jumaat", "星期五休息"],
    "Workshop bookings": ["Tempahan bengkel", "车间预约"],
    "Vehicle Care Manual": ["Manual Penjagaan Kenderaan", "车辆保养手册"],
    "Community · First-time owners": ["Komuniti · Pemilik kali pertama", "社区 · 新车主"],
    "Beginner’s Vehicle Care Manual": ["Manual Penjagaan Kenderaan untuk Pemula", "新手车辆保养手册"],
    "Easy tips for cars and motorcycles — oil, tyres, warning lights, and what to do in an emergency.": ["Tip mudah untuk kereta dan motosikal — minyak, tayar, lampu amaran dan apa perlu dibuat semasa kecemasan.", "汽车和摩托车的简易小贴士——机油、轮胎、警示灯以及紧急情况处理。"],
    "Open the manual →": ["Buka manual →", "打开手册 →"],
    "SULAM community guide": ["Panduan komuniti SULAM", "SULAM 社区指南"],
    "Written for first-time car and motorcycle owners. Short, practical checks you can do before a workshop visit.": ["Ditulis untuk pemilik kereta dan motosikal kali pertama. Semakan ringkas dan praktikal sebelum ke bengkel.", "为首次拥有汽车和摩托车的车主编写。前往车间之前可自行完成的简单检查。"],
    "Pick a date": ["Pilih tarikh", "选择日期"],
    "Available slots": ["Slot tersedia", "可预约时段"],
    "Closed on Fridays": ["Tutup pada hari Jumaat", "星期五休息"],
    "The workshop is not taking bookings this day. Please choose another date.": ["Bengkel tidak menerima tempahan pada hari ini. Sila pilih tarikh lain.", "车间当天不接受预约，请选择其他日期。"],
    "Cancel my booking": ["Batalkan tempahan saya", "取消我的预约"],
    "Staff Page": ["Halaman Staf", "员工页面"],
    "Available": ["Tersedia", "可预约"],
    "Taken": ["Telah ditempah", "已被预约"],
    "Passed": ["Telah berlalu", "已过时"],
    "Closed": ["Tutup", "休息"],
    "Select →": ["Pilih →", "选择 →"],
    "← Back to Home": ["← Kembali ke Utama", "← 返回首页"],
    "← Back": ["← Kembali", "← 返回"],
    "All": ["Semua", "全部"],
    "Car Care": ["Penjagaan Kereta", "汽车保养"],
    "Motorcycle Care": ["Penjagaan Motosikal", "摩托车保养"],
    "Warning Lights": ["Lampu Amaran", "警示灯"],
    "Emergency Tips": ["Tip Kecemasan", "紧急提示"],
    "Engine oil": ["Minyak enjin", "机油"],
    "Tyre pressure & tread": ["Tekanan & bunga tayar", "胎压与胎纹"],
    "Brakes": ["Brek", "刹车"],
    "Coolant": ["Penyejuk", "冷却液"],
    "Battery": ["Bateri", "电池"],
    "Motorcycle chain care": ["Penjagaan rantai motosikal", "摩托车链条保养"],
    "Common warning lights": ["Lampu amaran biasa", "常见警示灯"],
    "Flat tyre": ["Tayar pancit", "爆胎"],
    "Overheating": ["Terlalu panas", "引擎过热"],
    "Dead battery": ["Bateri mati", "电池没电"],
    "Unsure about a noise, leak, or warning light?": ["Tidak pasti tentang bunyi, kebocoran atau lampu amaran?", "对异响、漏油或警示灯有疑问？"],
    "ISZ Auto Exhaust can inspect it for you.": ["ISZ Auto Exhaust boleh memeriksanya untuk anda.", "ISZ Auto Exhaust 可为您检查。"],
    "Need a check-up? Book a Workshop Slot": ["Perlu pemeriksaan? Tempah slot bengkel", "需要检查？预约车间时段"],
    "Enter your booking number and the phone number you booked with. Bookings can be cancelled up to 2 hours before the slot.": ["Masukkan nombor tempahan dan nombor telefon yang digunakan. Tempahan boleh dibatalkan sehingga 2 jam sebelum slot.", "请输入预约编号和预约时使用的手机号码。可在预约时段前 2 小时取消。"],
    "Booking number": ["Nombor tempahan", "预约编号"],
    "Phone number": ["Nombor telefon", "手机号码"],
    "Find my booking": ["Cari tempahan saya", "查找我的预约"],
    "Confirm booking": ["Sahkan tempahan", "确认预约"],
    "Confirming...": ["Mengesahkan...", "确认中..."],
    "Selected slot": ["Slot dipilih", "已选时段"],
    "Name": ["Nama", "姓名"],
    "Phone Number": ["Nombor Telefon", "手机号码"],
    "Email": ["E-mel", "电子邮件"],
    "(optional)": ["(pilihan)", "(选填)"],
    "Plate Number": ["Nombor Plat", "车牌号码"],
    "Car Model": ["Model Kereta", "车型"],
    "Service Type": ["Jenis Servis", "服务类型"],
    "Select a service": ["Pilih servis", "请选择服务"],
    "General Service": ["Servis Am", "常规保养"],
    "Exhaust Repair": ["Pembaikan Ekzos", "排气管维修"],
    "Inspection": ["Pemeriksaan", "检查"],
    "Notes": ["Nota", "备注"],
    "We'll email your booking confirmation to this address. If you cancel, we'll email you a cancellation notice too.": ["Pengesahan tempahan akan dihantar ke e-mel ini. Jika anda membatalkan, notis pembatalan juga akan dihantar.", "预约确认邮件将发送至此邮箱。如取消预约，也会收到取消通知。"],
    "I agree to AutoSlot storing my booking details and emailing me about this booking. Privacy consent is required to continue.": ["Saya bersetuju AutoSlot menyimpan butiran tempahan saya dan menghantar e-mel tentang tempahan ini. Persetujuan privasi diperlukan.", "我同意 AutoSlot 保存我的预约资料并就此预约向我发送邮件。需同意隐私条款方可继续。"],
    "Booking confirmed": ["Tempahan disahkan", "预约成功"],
    "Your booking reference is": ["Rujukan tempahan anda ialah", "您的预约编号是"],
    "Please arrive 10 minutes early. Save your booking reference for arrival check-in.": ["Sila tiba 10 minit lebih awal. Simpan rujukan tempahan untuk daftar masuk.", "请提前 10 分钟到达，并保存预约编号以便到店登记。"],
    "Back to Home": ["Kembali ke Utama", "返回首页"],
    "Cancel this booking": ["Batalkan tempahan ini", "取消此预约"],
    "Cancel this booking? The slot will be open for other customers.": ["Batalkan tempahan ini? Slot akan dibuka untuk pelanggan lain.", "取消此预约？该时段将开放给其他客户。"],
    "Keep booking": ["Kekalkan tempahan", "保留预约"],
    "Yes, cancel": ["Ya, batalkan", "是，取消"],
    "Sorry, this slot was just booked by another customer or is no longer valid. Please pick another time.": ["Maaf, slot ini baru sahaja ditempah oleh pelanggan lain. Sila pilih masa lain.", "抱歉，该时段刚被其他客户预约或已失效，请选择其他时间。"],
    "This time slot has already passed. Please choose an upcoming slot.": ["Slot masa ini telah berlalu. Sila pilih slot akan datang.", "该时段已过，请选择之后的时段。"],
    "Network error while saving your booking. You can safely click Confirm again.": ["Ralat rangkaian semasa menyimpan tempahan. Anda boleh klik Sahkan sekali lagi.", "保存预约时网络出错，您可以放心再次点击确认。"],
    "Enter a valid booking number, e.g. AS-1029.": ["Masukkan nombor tempahan yang sah, cth. AS-1029.", "请输入有效的预约编号，例如 AS-1029。"],
    "Enter the phone number you used when booking.": ["Masukkan nombor telefon yang digunakan semasa menempah.", "请输入预约时使用的手机号码。"],
    "We couldn't find a booking with that booking number and phone number. Please check both and try again.": ["Tiada tempahan ditemui dengan nombor tempahan dan telefon tersebut. Sila semak dan cuba lagi.", "找不到该预约编号和手机号码对应的预约，请核对后重试。"],
    "Name can only contain letters and spaces (no numbers or symbols).": ["Nama hanya boleh mengandungi huruf dan ruang.", "姓名只能包含字母和空格（不含数字或符号）。"],
    "Phone number must be digits only, 9 to 12 numbers (e.g. 0123456789).": ["Nombor telefon mesti 9 hingga 12 digit sahaja.", "手机号码必须为 9 至 12 位数字。"],
    "Please enter a valid email address.": ["Sila masukkan alamat e-mel yang sah.", "请输入有效的电子邮件地址。"],
    // --- Sprint 3: manual body text, About Us & Services, footer ---
    "Check the dipstick when the engine is cool. Oil should sit between MIN and MAX and look amber, not black sludge. Most cars need a change every 5,000–10,000 km.": ["Semak dipstik apabila enjin sejuk. Paras minyak perlu berada antara MIN dan MAX dan berwarna kuning keemasan, bukan hitam pekat. Kebanyakan kereta perlu menukar minyak setiap 5,000–10,000 km.", "在引擎冷却时检查机油尺。油面应在 MIN 与 MAX 之间，颜色呈琥珀色，而不是黑色油泥。大多数汽车每 5,000–10,000 公里需要更换一次机油。"],
    "Check pressure monthly (door sticker or owner’s manual). Tread should be above 1.6 mm for cars. Replace tyres that are cracked, bald, or unevenly worn.": ["Semak tekanan tayar setiap bulan (pada pelekat pintu atau buku manual pemilik). Kedalaman bunga tayar kereta mesti melebihi 1.6 mm. Tukar tayar yang retak, botak atau haus tidak sekata.", "每月检查胎压（见车门贴纸或车主手册）。汽车胎纹深度应大于 1.6 毫米。轮胎若有裂纹、磨平或磨损不均，请更换。"],
    "Squealing, a spongy pedal, or a longer stopping distance means a workshop visit. Do not wait — brakes are safety-critical for both cars and motorcycles.": ["Bunyi berdecit, pedal terasa lembik, atau jarak brek yang lebih panjang bermakna anda perlu ke bengkel. Jangan tangguh — brek penting untuk keselamatan, baik kereta mahupun motosikal.", "刹车发出尖叫声、踏板发软或刹车距离变长，都表示需要到车厂检查。请勿拖延——刹车关系到安全，汽车和摩托车都一样。"],
    "Look at the translucent reservoir when the engine is cold. Keep it between the marks. Never open a hot radiator cap — steam can cause burns.": ["Lihat tangki penyejuk lut sinar apabila enjin sejuk. Pastikan paras berada di antara tanda yang ditetapkan. Jangan sekali-kali membuka penutup radiator yang panas — wap boleh menyebabkan lecur.", "在引擎冷却时查看半透明的冷却液水箱，液位应保持在刻度线之间。切勿打开过热的水箱盖——蒸汽可能造成烫伤。"],
    "Slow cranking or dim lights often mean a weak battery. Keep terminals clean and tight. Most batteries last 2–4 years in hot weather.": ["Enjin sukar dihidupkan atau lampu malap selalunya bermakna bateri lemah. Pastikan terminal bersih dan ketat. Kebanyakan bateri bertahan 2–4 tahun dalam cuaca panas.", "启动无力或灯光变暗，通常表示电池电量不足。请保持电极端子清洁并拧紧。在炎热天气下，大多数电池可使用 2–4 年。"],
    "Clean and lube the chain every 500–800 km, or after rain. Check slack against the owner’s manual. A dry, rusty, or overly tight chain can snap or wear the sprocket.": ["Bersihkan dan lincirkan rantai setiap 500–800 km, atau selepas hujan. Semak kekenduran rantai mengikut buku manual pemilik. Rantai yang kering, berkarat atau terlalu ketat boleh putus atau merosakkan sprocket.", "每行驶 500–800 公里或雨后，请清洁并润滑链条。按车主手册检查链条松紧度。链条干燥、生锈或过紧，可能断裂或磨损链轮。"],
    "Check engine": ["Periksa enjin", "发动机故障灯"],
    "— book a scan; it can be a sensor or a real fault.": ["— tempah imbasan; ia mungkin masalah sensor atau kerosakan sebenar.", "— 请预约检测；可能是传感器问题，也可能是真正的故障。"],
    "Oil can": ["Lampu minyak", "机油警示灯"],
    "— stop safely; running with low oil can destroy the engine.": ["— berhenti dengan selamat; memandu dengan minyak rendah boleh merosakkan enjin.", "— 请安全停车；机油不足时继续行驶可能损坏发动机。"],
    "— charging problem; you may stall soon.": ["— masalah pengecasan; kenderaan mungkin mati tidak lama lagi.", "— 充电系统故障；车辆可能很快熄火。"],
    "Temperature": ["Suhu", "水温灯"],
    "— overheating; pull over and let it cool.": ["— terlalu panas; berhenti di tepi jalan dan biarkan sejuk.", "— 过热；请靠边停车并等待冷却。"],
    "ABS / brake": ["ABS / brek", "ABS / 刹车"],
    "— reduced braking safety; get it checked.": ["— keselamatan brek berkurang; sila dapatkan pemeriksaan.", "— 刹车安全性下降；请尽快检查。"],
    "Hazard lights on, pull well off the road, and use a spare or call assistance. Do not drive far on a flat — it can wreck the rim. Motorcycles: walk the bike to a safe spot.": ["Hidupkan lampu kecemasan, berhenti jauh dari jalan, dan guna tayar ganti atau minta bantuan. Jangan memandu jauh dengan tayar pancit — ia boleh merosakkan rim. Motosikal: tolak motosikal ke tempat yang selamat.", "打开危险警示灯，把车开到远离车道的位置，使用备胎或呼叫救援。不要在爆胎状态下行驶太远——可能损坏轮圈。摩托车：请推车到安全地点。"],
    "Turn off the AC, turn on the heater to pull heat from the engine, and stop as soon as it is safe. Wait until cold before checking coolant. If you see steam, stay back.": ["Matikan penghawa dingin, hidupkan pemanas untuk menyalurkan haba dari enjin, dan berhenti sebaik sahaja selamat. Tunggu sehingga sejuk sebelum menyemak penyejuk. Jika nampak wap, jauhkan diri.", "关闭空调，打开暖风以帮助散发引擎热量，并在安全时尽快停车。等引擎完全冷却后再检查冷却液。如看到蒸汽，请远离。"],
    "Try jump-start cables (red to positive, black to a metal ground) or a portable pack. If it dies again the same day, the battery or alternator needs a workshop check.": ["Cuba kabel penyambung bateri (merah ke positif, hitam ke bahagian logam sebagai bumi) atau pek kuasa mudah alih. Jika bateri mati lagi pada hari yang sama, bateri atau alternator perlu diperiksa di bengkel.", "可使用跳线（红色接正极，黑色接金属接地处）或便携式启动电源。如果当天再次无法启动，说明电池或发电机需要到车厂检查。"],
    "About Us & Services": ["Tentang Kami & Perkhidmatan", "关于我们与服务"],
    "See what we offer and how to reach us.": ["Lihat perkhidmatan kami dan cara menghubungi kami.", "了解我们的服务及联系方式。"],
    "View services →": ["Lihat perkhidmatan →", "查看服务 →"],
    "About ISZ Auto Exhaust": ["Tentang ISZ Auto Exhaust", "关于 ISZ Auto Exhaust"],
    "ISZ Auto Exhaust is an exhaust workshop in Taman Hormat, Johor Bahru. We repair, replace and custom-build exhaust systems, and we also handle general vehicle servicing and repairs. You can book a slot online instead of calling or messaging.": ["ISZ Auto Exhaust ialah bengkel ekzos di Taman Hormat, Johor Bahru. Kami membaiki, menggantikan dan membuat sistem ekzos tersuai, dan turut mengendalikan servis serta pembaikan kenderaan am. Anda boleh menempah slot dalam talian tanpa perlu menelefon atau menghantar mesej.", "ISZ Auto Exhaust 是位于新山 Taman Hormat 的排气管车厂。我们提供排气管维修、更换和定制服务，也承接一般车辆保养与维修。您可以在线预约时段，无需致电或发送消息。"],
    "Exhaust services": ["Perkhidmatan ekzos", "排气管服务"],
    "General vehicle services": ["Perkhidmatan kenderaan am", "一般车辆服务"],
    "Standard exhaust replacement": ["Penggantian ekzos standard", "标准排气管更换"],
    "Full standard sets and silent rear mufflers for rusted, broken or leaking exhausts.": ["Set ekzos standard lengkap dan muffler belakang senyap untuk ekzos yang berkarat, rosak atau bocor.", "为生锈、损坏或漏气的排气管提供整套标准排气管及静音后消音器。"],
    "Custom piping and fabrication": ["Paip tersuai dan fabrikasi", "定制排气管与加工"],
    "Full or partial custom piping in steel or stainless steel, plus custom brackets and flanges.": ["Paip tersuai penuh atau separa dalam keluli atau keluli tahan karat, termasuk braket dan bebibir tersuai.", "全段或部分定制钢管或不锈钢管，并可定制支架和法兰。"],
    "Extractors and flexi pipes": ["Extractor dan paip fleksi", "排气歧管与软管"],
    "4-2-1 and 4-1 extractors, extractor gaskets and flexible exhaust pipes.": ["Extractor 4-2-1 dan 4-1, gasket extractor dan paip ekzos fleksibel.", "4-2-1 和 4-1 排气歧管、歧管垫片及柔性排气管。"],
    "Mufflers, bullets and tips": ["Muffler, bullet dan hujung ekzos", "消音器、中段及尾喉"],
    "S-flow, straight-flow and twin-tip mufflers, centre boxes (bullets), and resonators.": ["Muffler S-flow, straight-flow dan hujung berkembar, kotak tengah (bullet) dan resonator.", "S-flow、直通式及双尾喉消音器、中段（bullet）和共鸣器。"],
    "Welding and leak repair": ["Kimpalan dan baiki kebocoran", "焊接与漏气维修"],
    "Patching leaking pipes, replacing blown gaskets, fixing broken brackets and pipes that knock against the car body.": ["Menampal paip bocor, menukar gasket yang rosak, membaiki braket patah dan paip yang berlaga dengan badan kereta.", "修补漏气管道、更换损坏的垫片、修理断裂的支架，以及处理碰撞车身的排气管。"],
    "Vehicle servicing": ["Servis kenderaan", "车辆保养"],
    "Routine periodic maintenance and oil and filter servicing.": ["Penyelenggaraan berkala dan servis minyak serta penapis.", "定期保养，以及机油和滤清器更换。"],
    "Car air-conditioning": ["Penghawa dingin kereta", "汽车空调"],
    "Aircond diagnostics, servicing and repairs.": ["Diagnostik, servis dan pembaikan aircond.", "空调检测、保养与维修。"],
    "Suspension and brakes": ["Suspensi dan brek", "悬挂与刹车"],
    "Undercarriage suspension work and brake servicing.": ["Kerja suspensi bahagian bawah kenderaan dan servis brek.", "底盘悬挂作业及刹车保养。"],
    "Engine repair": ["Pembaikan enjin", "发动机维修"],
    "General mechanical troubleshooting and engine repair.": ["Diagnosis mekanikal am dan pembaikan enjin.", "一般机械故障排查与发动机维修。"],
    "Ready to book?": ["Sedia untuk menempah?", "准备预约了吗？"],
    "Choose a date and slot on the home page.": ["Pilih tarikh dan slot di halaman utama.", "请在首页选择日期和时段。"],
    "Book a Workshop Slot": ["Tempah Slot Bengkel", "预约车间时段"],
    "Opening hours": ["Waktu operasi", "营业时间"],
    "Call": ["Telefon", "致电"],
    "Open in Google Maps": ["Buka dalam Google Maps", "在 Google 地图中打开"],
    "Welcome to ISZ Auto Exhaust": ["Selamat datang ke ISZ Auto Exhaust", "欢迎来到 ISZ Auto Exhaust"],
    "Workshop care you can count on.": ["Perkhidmatan bengkel yang boleh anda harapkan.", "值得信赖的车间服务。"],
    "Exhaust solutions, vehicle servicing and practical repairs — with convenient online workshop bookings.": ["Penyelesaian ekzos, servis kenderaan dan pembaikan praktikal — dengan tempahan bengkel dalam talian yang mudah.", "提供排气管解决方案、车辆保养及实用维修服务，并可方便地在线预约。"],
    "Get to know us": ["Kenali kami", "认识我们"],
    "ISZ Auto Exhaust is an exhaust workshop in Taman Hormat, Johor Bahru. We repair, replace and custom-build exhaust systems, and also handle general vehicle servicing and repairs. AutoSlot makes it easier to choose an available date and book a workshop slot online.": ["ISZ Auto Exhaust ialah bengkel ekzos di Taman Hormat, Johor Bahru. Kami membaiki, menggantikan dan menghasilkan sistem ekzos tersuai, serta menyediakan servis dan pembaikan kenderaan am. AutoSlot memudahkan anda memilih tarikh yang tersedia dan menempah slot bengkel secara dalam talian.", "ISZ Auto Exhaust 是位于新山 Taman Hormat 的排气管维修车厂。我们提供排气系统维修、更换及定制，也处理一般车辆保养与维修。AutoSlot 让您更方便地选择可预约日期并在线预订时段。"],
    "Visit our workshop": ["Kunjungi bengkel kami", "欢迎到访我们的车间"],
    "Need help with your vehicle?": ["Perlukan bantuan untuk kenderaan anda?", "您的车辆需要帮助吗？"],
    "Contact the workshop if you would like to ask about a service before making a booking.": ["Hubungi bengkel jika anda ingin bertanya tentang perkhidmatan sebelum membuat tempahan.", "如果您想在预约前了解服务详情，请联系车间。"],
    "Get directions": ["Dapatkan arah", "获取路线"],
    "What we do": ["Perkhidmatan kami", "我们的服务"],
    "Our services": ["Perkhidmatan kami", "我们的服务"],
    "From exhaust work to everyday vehicle maintenance, explore some of the services available at our workshop.": ["Daripada kerja ekzos hingga penyelenggaraan kenderaan harian, lihat antara perkhidmatan yang tersedia di bengkel kami.", "从排气管维修到日常车辆保养，欢迎了解我们车间提供的各项服务。"],
    "Exhaust replacement": ["Penggantian ekzos", "排气管更换"],
    "Standard exhaust sets and rear mufflers for worn, damaged or leaking exhaust systems.": ["Set ekzos standard dan muffler belakang untuk sistem ekzos yang haus, rosak atau bocor.", "为磨损、损坏或漏气的排气系统更换标准排气管套件及后消音器。"],
    "Custom piping & fabrication": ["Paip tersuai & fabrikasi", "定制管道与加工"],
    "Custom exhaust piping, brackets and flanges to suit the vehicle and required setup.": ["Paip ekzos, braket dan bebibir tersuai mengikut kesesuaian kenderaan dan pemasangan yang diperlukan.", "根据车辆及安装需求定制排气管、支架和法兰。"],
    "Extractors & flexi pipes": ["Extractor & paip fleksibel", "排气歧管与软管"],
    "Extractor systems, gaskets and flexible exhaust pipe replacement.": ["Sistem extractor, gasket dan penggantian paip ekzos fleksibel.", "排气歧管系统、垫片及柔性排气管更换。"],
    "Mufflers & exhaust tips": ["Muffler & hujung ekzos", "消音器与排气尾管"],
    "Mufflers, centre boxes, resonators and exhaust tips.": ["Muffler, kotak tengah, resonator dan hujung ekzos.", "消音器、中段消音箱、共鸣器及排气尾管。"],
    "Welding & leak repairs": ["Kimpalan & pembaikan kebocoran", "焊接与漏气维修"],
    "Repairing exhaust leaks, damaged pipes, gaskets and loose brackets.": ["Membaiki kebocoran ekzos, paip yang rosak, gasket dan braket yang longgar.", "维修排气管漏气、损坏管道、垫片及松脱支架。"],
    "Routine maintenance, engine oil and filter servicing.": ["Penyelenggaraan berkala serta servis minyak enjin dan penapis.", "定期保养、更换机油及滤清器。"],
    "Air-conditioning checks, servicing and repairs.": ["Pemeriksaan, servis dan pembaikan penghawa dingin.", "汽车空调检查、保养与维修。"],
    "Suspension & brakes": ["Suspensi & brek", "悬挂与刹车"],
    "Undercarriage, suspension and brake servicing.": ["Servis bahagian bawah kenderaan, suspensi dan brek.", "底盘、悬挂及刹车保养。"],
    "Engine repairs": ["Pembaikan enjin", "发动机维修"],
    "Book with AutoSlot": ["Tempah dengan AutoSlot", "使用 AutoSlot 预约"],
    "Ready to visit the workshop?": ["Bersedia untuk mengunjungi bengkel?", "准备好到访车间了吗？"],
    "Choose a date and available time slot to make your booking.": ["Pilih tarikh dan slot masa yang tersedia untuk membuat tempahan.", "选择日期和可用时段以完成预约。"],
  };
  var PLACEHOLDERS = {
    "Full name": ["Nama penuh", "全名"],
    "e.g. 0123456789": ["cth. 0123456789", "例如 0123456789"],
    "e.g. name@example.com": ["cth. nama@contoh.com", "例如 name@example.com"],
    "e.g. JQV 1234": ["cth. JQV 1234", "例如 JQV 1234"],
    "e.g. Honda Civic": ["cth. Honda Civic", "例如 Honda Civic"],
    "Anything the mechanic should know": ["Apa-apa yang perlu diketahui mekanik", "需要告知技师的事项"],
    "e.g. AS-1029": ["cth. AS-1029", "例如 AS-1029"]
  };
  // Messages with variable parts
  var PATTERNS = [
    [/^Existing bookings on this date: (\d+)\. They are NOT cancelled automatically.*$/,
      ["Tempahan sedia ada pada tarikh ini: $1. Ia TIDAK dibatalkan secara automatik, jadi sila batalkan atau hubungi pelanggan.", "当天现有预约：$1。系统不会自动取消，请手动取消或联系客户。"]],
    [/^Sending your confirmation to (.+?)\u2026 please wait a moment and keep this page open\.$/,
      ["Menghantar pengesahan ke $1\u2026 sila tunggu dan biarkan halaman ini terbuka.", "正在发送确认邮件至 $1\u2026 请稍候并保持此页面开启。"]],
    [/^Confirmation sent to (.+?)\. Please check your inbox \(and spam folder\)\.$/,
      ["Pengesahan dihantar ke $1. Sila semak peti masuk (dan folder spam).", "确认邮件已发送至 $1，请查看收件箱（及垃圾邮件夹）。"]],
    [/^We couldn't send the confirmation email.*$/,
      ["Kami tidak dapat menghantar e-mel pengesahan, tetapi tempahan anda telah disahkan. Sila simpan nombor tempahan.", "确认邮件发送失败，但您的预约已成功。请保存预约编号。"]],
    [/^Booking (#?AS-\d{4}) has been cancelled\. The slot is open again\.( A cancellation notice is being emailed to you\.)?$/,
      ["Tempahan $1 telah dibatalkan. Slot dibuka semula.$2", "预约 $1 已取消，该时段已重新开放。$2"]],
    [/^This booking is less than 2 hours away.*$/,
      ["Tempahan ini kurang 2 jam lagi, jadi tidak boleh dibatalkan dalam talian. Sila hubungi bengkel.", "距离预约不足 2 小时，无法在线取消。请致电或 WhatsApp 车间。"]]
  ];
  var IDX = { ms: 0, zh: 1 };

  // 12-hour times: "10:30 AM" -> "10:30 PG" (Malay) / "上午10:30" (Mandarin). Only used on elements with data-time.
  function tl(s) {
    if (lang === "ms") return s.replace(/(\d{1,2}:\d{2}) AM\b/g, "$1 PG").replace(/(\d{1,2}:\d{2}) PM\b/g, "$1 PTG");
    if (lang === "zh") return s.replace(/(\d{1,2}:\d{2}) AM\b/g, "上午$1").replace(/(\d{1,2}:\d{2}) PM\b/g, "下午$1");
    return s;
  }

  function tr(s) {
    var i = IDX[lang];
    if (i === undefined) return s;
    var t = s.trim();
    if (!t) return s;
    var hit = T[t] || PLACEHOLDERS[t];
    if (hit) return s.replace(t, hit[i]);
    for (var k = 0; k < PATTERNS.length; k++) {
      if (PATTERNS[k][0].test(t)) {
        var out = t.replace(PATTERNS[k][0], PATTERNS[k][1][i]);
        return s.replace(t, out.replace(/undefined/g, ""));
      }
    }
    return s;
  }

  function walk(root) {
    if (lang === "en") return;
    if (root.nodeType === 3) {
      var v = tr(root.nodeValue);
      var par = root.parentNode;
      if (par && par.hasAttribute && par.hasAttribute("data-time")) v = tl(v);
      if (v !== root.nodeValue) root.nodeValue = v;
      return;
    }
    if (root.nodeType !== 1) return;
    var tag = root.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA") return;
    if (root.hasAttribute && root.hasAttribute("placeholder")) {
      root.setAttribute("placeholder", tr(root.getAttribute("placeholder")));
    }
    for (var c = root.firstChild; c; c = c.nextSibling) walk(c);
  }

  function init() {
    // Keep <option> values in English so the saved service type never changes
    document.querySelectorAll("option").forEach(function (o) {
      if (!o.hasAttribute("value")) o.setAttribute("value", o.textContent.trim());
    });

    // Language picker, placed next to the theme button
    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      var sel = document.createElement("select");
      sel.id = "lang-select";
      sel.setAttribute("aria-label", "Language");
      sel.className = "h-10 rounded-full border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-600 outline-none dark:border-line dark:bg-panel dark:text-slate-300";
      Object.keys(LANGS).forEach(function (code) {
        var o = document.createElement("option");
        o.value = code; o.textContent = LANGS[code];
        if (code === lang) o.selected = true;
        sel.appendChild(o);
      });
      sel.addEventListener("change", function () {
        try { localStorage.setItem("autoslot-lang", sel.value); } catch (e) {}
        location.reload();
      });
      themeBtn.parentNode.insertBefore(sel, themeBtn);
    }

    walk(document.body);
    if (lang !== "en") {
      new MutationObserver(function (muts) {
        muts.forEach(function (m) {
          if (m.type === "characterData") walk(m.target);
          m.addedNodes.forEach(walk);
        });
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
