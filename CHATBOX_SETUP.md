# Help chat setup (one time)
1. Firebase console (project autoslot-74d52) > AI Logic > Get started > choose **Gemini Developer API**.
2. Google Cloud console > reCAPTCHA: create a **score-based website** key for `autoslot-74d52.web.app`, `autoslot-74d52.firebaseapp.com` and any custom domain.
3. Firebase console > App Check > Apps: register the web app with **reCAPTCHA Enterprise** and that key. Keep enforcement on for AI Logic only, unless you have tested the others.
4. Paste the key into `RECAPTCHA_SITE_KEY` in `chat.js`, then `firebase deploy --only hosting`.
5. Local testing: open the browser console, copy the App Check debug token, and add it under App Check > Manage debug tokens.

To change what the assistant knows, edit `instructions()` in `chat.js`.
