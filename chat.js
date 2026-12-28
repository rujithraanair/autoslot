/* AutoSlot help chat (Firebase AI Logic + Gemini). Setup: see CHATBOX_SETUP.md */
const RECAPTCHA_SITE_KEY = "6LcjRlIuAAAAAAVOEtqSbuknqNXllcF4nXwUwXZ3"; // paste your reCAPTCHA Enterprise site key here
const MODEL = "gemini-3.5-flash-lite";
const SDK = "https://www.gstatic.com/firebasejs/13.4.0";
const firebaseConfig = {
  apiKey: "AIzaSyC_BCHU4hNnEBnDA3A2dE1UqxDVWPbJKPQ",
  authDomain: "autoslot-74d52.firebaseapp.com",
  projectId: "autoslot-74d52",
  appId: "1:510173401641:web:ffbcf2d8535222f97cc238"
};

const UI = {
  en: { open: "Ask us", title: "AutoSlot help", hello: "Hi! Ask me about opening hours, booking, cancelling or notifications. Please don't type personal details.", input: "Type your question", send: "Send", close: "Close", wait: "Typing…", fail: "I can't answer that right now. Please contact the workshop:",
        chips: ["What is this website?", "When are you open?", "Where do I get notifications?"] },
  ms: { open: "Tanya kami", title: "Bantuan AutoSlot", hello: "Hai! Tanya tentang waktu buka, tempahan, pembatalan atau notifikasi. Jangan taip maklumat peribadi.", input: "Taip soalan anda", send: "Hantar", close: "Tutup", wait: "Menaip…", fail: "Saya tidak dapat menjawab sekarang. Sila hubungi bengkel:",
        chips: ["Apakah laman web ini?", "Bila bengkel dibuka?", "Di mana saya terima notifikasi?"] },
  zh: { open: "在线咨询", title: "AutoSlot 帮助", hello: "您好！可以询问营业时间、预约、取消或通知。请勿输入个人资料。", input: "输入您的问题", send: "发送", close: "关闭", wait: "输入中…", fail: "暂时无法回答，请联系车间：",
        chips: ["这个网站是做什么的？", "营业时间是几点？", "我在哪里收到通知？"] }
};
const t = UI[window.AUTOSLOT_LANG] || UI.en;

// Contact details and hours are read from the page, so they stay in sync with the app
const biz = (key) => document.querySelector(`[data-biz-text="${key}"]`)?.textContent || "";
const contact = () => `Phone / WhatsApp: ${biz("phoneDisplay")}\n${biz("address")}`;
const hours = () => [...document.querySelectorAll("#footer-hours-list li")]
  .map((li) => [...li.children].map((c) => c.textContent).join(": ")).join("; ");

const instructions = () => `You are the help assistant on AutoSlot, the online booking website of ISZ Auto Exhaust, an exhaust workshop in Johor Bahru that also does general vehicle servicing.
Answer briefly (under 80 words), in plain text, in the user's language. Use ONLY the facts below. Never guess or invent prices, durations, stock, warranties or policies.
If the facts do not answer the question, say you don't have that information and give the contact details. You cannot view, make, change or cancel bookings.

FACTS
Current time in Malaysia: ${new Date().toLocaleString("en-GB", { timeZone: "Asia/Kuala_Lumpur", weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })}
Opening hours: ${hours()}. Public holiday hours are not listed.
Contact: ${contact()}. A Google Maps link and WhatsApp button are at the bottom of every page.
Booking: on the home page pick a date (up to 30 days ahead) and an available 1-hour slot, then enter name, phone, plate number, car model and service (General Service, Exhaust Repair or Inspection). Email and notes are optional. Privacy consent is required. A booking number like AS-1029 is shown; arrive 10 minutes early.
Notifications: by email only, to the address typed on the booking form: a confirmation after booking and a notice if the booking is cancelled by the customer or the workshop. Check spam too. No email entered means no notifications. There are no SMS, WhatsApp or reminder notifications and no notification inbox on the website.
Cancelling: "Cancel my booking" on the home page, with booking number and phone number, up to 2 hours before the slot. Later than that, contact the workshop. There is no reschedule button: cancel and book again. Lost booking number: check the confirmation email, otherwise contact the workshop.
Services: exhaust replacement, custom piping and fabrication, extractors and flexi pipes, mufflers and tips, welding and leak repairs, vehicle servicing, car air-conditioning, suspension and brakes, engine repairs.
Other features: Beginner's Vehicle Care Manual (cars, motorcycles, warning lights, emergencies), About Us & Services page, English / Bahasa Melayu / Chinese, light and dark mode. "Staff Page" is for employees only.`;

let chat;
async function getChat() {
  if (chat) return chat;
  if (!RECAPTCHA_SITE_KEY) throw new Error("reCAPTCHA site key not set in chat.js");
  const [{ initializeApp }, check, ai] = await Promise.all(
    ["app", "app-check", "ai"].map((m) => import(`${SDK}/firebase-${m}.js`)));
  const app = initializeApp(firebaseConfig, "assistant");
  if (["localhost", "127.0.0.1"].includes(location.hostname)) self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
  check.initializeAppCheck(app, { provider: new check.ReCaptchaEnterpriseProvider(RECAPTCHA_SITE_KEY), isTokenAutoRefreshEnabled: true });
  const model = ai.getGenerativeModel(ai.getAI(app, { backend: new ai.GoogleAIBackend() }),
    { model: MODEL, systemInstruction: instructions(), generationConfig: { maxOutputTokens: 1000 } });
  return (chat = model.startChat());
}

const root = document.createElement("div");
root.innerHTML = `<style>
#as-fab,#as-panel{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:40}
#as-fab{background:#FF6D04;color:#04141E;font-weight:700;border-radius:999px;padding:13px 20px;box-shadow:0 6px 18px #0005}
#as-panel{display:flex;flex-direction:column;width:min(360px,calc(100vw - 32px));height:min(520px,calc(100dvh - 32px));background:#FAF8F3;color:#04141E;border:1px solid #FF6D04;border-radius:16px;overflow:hidden;box-shadow:0 12px 36px #0006;font-size:14px}
#as-panel[hidden]{display:none}
.dark #as-panel{background:#0A2230;color:#f1f5f9;border-color:#174257}
#as-head{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:#04141E;color:#fff;font-weight:700}
#as-log{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
.as-msg{max-width:85%;padding:8px 12px;border-radius:14px;white-space:pre-wrap;overflow-wrap:anywhere;background:#8882;align-self:flex-start}
.as-me{align-self:flex-end;background:#FF6D04;color:#04141E}
.as-chip{align-self:flex-start;border:1px solid #FF6D04;border-radius:999px;padding:6px 12px;text-align:left}
#as-form{display:flex;gap:8px;padding:10px;border-top:1px solid #8884}
#as-q{flex:1;min-width:0;border:1px solid #8886;border-radius:10px;padding:9px;background:transparent;font-size:16px}
#as-send{background:#FF6D04;color:#04141E;font-weight:700;border-radius:10px;padding:0 14px}
#as-send:disabled{opacity:.5}
</style>
<button id="as-fab" type="button" aria-expanded="false">💬 ${t.open}</button>
<section id="as-panel" role="dialog" aria-label="${t.title}" hidden>
  <div id="as-head"><span>${t.title}</span><button id="as-x" type="button" aria-label="${t.close}">✕</button></div>
  <div id="as-log" aria-live="polite"></div>
  <form id="as-form"><input id="as-q" maxlength="300" autocomplete="off" aria-label="${t.input}" placeholder="${t.input}"><button id="as-send">${t.send}</button></form>
</section>`;
document.body.appendChild(root);
const $ = (id) => root.querySelector("#" + id);
const log = $("as-log"), input = $("as-q"), send = $("as-send");

function add(text, mine) {
  const el = document.createElement("div");
  el.className = "as-msg" + (mine ? " as-me" : "");
  el.textContent = text;
  log.appendChild(el);
  log.scrollTop = log.scrollHeight;
  return el;
}

async function ask(question) {
  question = question.trim();
  if (!question || send.disabled) return;
  add(question, true);
  input.value = "";
  send.disabled = true;
  const reply = add(t.wait);
  try {
    const result = await (await getChat()).sendMessage(question);
    reply.textContent = result.response.text().trim() || `${t.fail}\n${contact()}`;
  } catch (err) {
    console.warn("Help chat:", err.message);
    reply.textContent = `${t.fail}\n${contact()}`;
  }
  send.disabled = false;
  log.scrollTop = log.scrollHeight;
}

function toggle(open) {
  $("as-panel").hidden = !open;
  $("as-fab").hidden = open;
  $("as-fab").setAttribute("aria-expanded", open);
  (open ? input : $("as-fab")).focus();
}
add(t.hello);
t.chips.forEach((q) => {
  const b = document.createElement("button");
  b.type = "button"; b.className = "as-chip"; b.textContent = q;
  b.onclick = () => ask(q);
  log.appendChild(b);
});
$("as-fab").onclick = () => toggle(true);
$("as-x").onclick = () => toggle(false);
root.addEventListener("keydown", (e) => { if (e.key === "Escape") toggle(false); });
$("as-form").onsubmit = (e) => { e.preventDefault(); ask(input.value); };
