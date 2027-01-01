# AutoSlot – Email notifications (free, no server)

When a customer enters an email on the booking form they automatically receive:

* a **booking confirmation** (booking number, date, time, service + a professional message), and
* a **cancellation notice** if the booking is cancelled (by the customer, or by staff – the wording differs).

The emails are in English. The customer's email is optional.
Nothing is sent if the field is left empty. WhatsApp is not included (there is no free way to automate it).

The page sends the emails itself through **EmailJS** (free plan ≈ 200 emails/month – check their current limits).
No Firebase Cloud Functions, no Blaze plan, no credit card.

## One-time setup (≈10 minutes)

1. Create a free account at https://www.emailjs.com
2. **Email Services → Add New Service** → connect the Gmail (or Outlook, etc.) account the emails should come from. Copy the **Service ID**.
3. **Email Templates → Create New Template**
   * To Email: `{{to_email}}`   Subject: `{{subject}}`   From Name: `{{business}}`
   * Content: open the code editor and paste everything from `emailjs-template.html` (in this project).
   * Save and copy the **Template ID**.
4. **Account → General** → copy your **Public Key**.
5. **Account → Security** → restrict the key to your website's domain (e.g. `autoslot-74d52.web.app`) so others can't use your quota from another site.
6. Open `indexCopy.html`, find `const EMAILJS = {` and fill in:
   ```js
   serviceId: "service_xxxxxxx",
   templateId: "template_xxxxxxx",
   publicKey: "xxxxxxxxxxxxxxxx",
   business: "ISZ Auto Exhaust"
   ```
7. Deploy **the page and the rules together**:
   ```bash
   firebase deploy --only firestore:rules,hosting
   ```
   (The GitHub Action only deploys hosting, so run the rules deploy yourself. The new rules add validation of the email field; bookings still work on the old rules, but deploy both.)

Until step 6 is done, nothing breaks: the page just logs "Email notices are not configured yet".

## Owner-only date blocking

The owner signs in through **Staff Page** with their existing employee ID and password. To enable the **Block** / **Unblock** controls for that account, set `role: "owner"` on its `employees/{employeeId}` Firestore document (keep `active: true`). Other active staff can still use the staff calendar but cannot change blocked dates. Deploy the updated Firestore rules together with the page:

```bash
firebase deploy --only firestore:rules,hosting
```

Blocking a date disables new bookings, cancels existing appointments, and sends the existing cancellation email to customers who supplied an email address. EmailJS must be configured for those notices to send.

## Testing
* Make a booking with your own email → the confirmation screen shows "Sending your confirmation… please wait", which turns into "Confirmation sent" (or a "couldn't send" note) and the email arrives within seconds.
* Cancel it from **Cancel my booking** → cancellation email. Also try cancelling from the staff page.
* If nothing arrives, open the browser console (F12): failures are logged as `Email notice failed: …`
  (wrong IDs, domain restriction, or monthly quota reached). Check the spam folder too.

## Things to be aware of
* **The email is stored on the booking record.** In this app `bookings` is publicly readable (it already
  exposes name and phone number), so the email is readable the same way. A server is the only way to keep it
  fully private, because the browser has to read it back to send the cancellation notice. If that matters to you,
  tell me and I'll switch to the Cloud Functions version (it needs a card on file, but stays inside the free quota).
* **Sent from the customer's browser.** If they close the tab in the first second after booking, the email may not go out.
  The booking is never affected by an email failure.
* **Quota:** each notice uses one email. If you run out, notices silently stop until the month resets or you upgrade.
* The privacy consent text now mentions being emailed about the booking.
* Rules tests for the email field are in `tests/rules.test.js`; run with
  `firebase emulators:exec --only firestore "node tests/rules.test.js"`.
