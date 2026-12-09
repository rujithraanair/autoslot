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
    "Please enter a valid email address.": ["Sila masukkan alamat e-mel yang sah.", "请输入有效的电子邮件地址。"]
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
