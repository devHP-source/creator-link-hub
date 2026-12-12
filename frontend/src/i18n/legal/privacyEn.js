// Final legal text, kept verbatim: never reword or shorten it; replace the whole text when it
// changes. Format (a small Markdown subset): see utils/legalMarkup.js.
export const privacyEn = `# Privacy & Cookie Policy

**PauHD Films** — https://pauhdfilms.vercel.app
Last updated: 11 December 2026

### 1. Data controller

The data controller is **Paulo Del Poso**, a private individual residing in Italy, who runs this personal, non-commercial website.
Contact: pauhdfilms.contact@gmail.com

### 2. In short

- The site **uses no cookies** and no analytics, advertising or profiling tools.
- At most three technical items can be saved in your browser: the **language** you choose, your **acceptance of the Terms** (only if you press "Agree" in the notice about YouTube data) and, only if you use the check for the Discord invite and press "Continue", a **Cloudflare security identifier**.
- The site has no accounts, sign-ups, forms or database of visitor data.

### 3. Data processed, purposes and legal bases

**3.1 Browsing data**
When you visit the site, your browser automatically sends some technical data to the servers: IP address, browser and device type (user agent), date and time, and the page or resource requested. This is needed to show you the site and keep it secure.
Legal basis: the controller's legitimate interest in operating and securing the site (Art. 6(1)(f) GDPR).

**3.2 Request limiting**
To prevent abuse, the site's server counts requests from each IP address for a few minutes (for example, at most 10 Discord verification attempts every 10 minutes). The count is kept only in the server's memory and resets automatically at the end of the 10–15 minute window; it is not saved in any file or database.
Legal basis: legitimate interest in the site's security (Art. 6(1)(f) GDPR).

**3.3 Language preference**
If you choose EN or IT, the site saves your choice in your browser (localStorage, key \`clh.lang\`, value \`en\` or \`it\`) to show you the same language on your next visit. It does not identify you and is not sent to the server. It is a technical tool necessary for the function you requested, so no consent is needed (Art. 122 of the Italian Privacy Code and the Italian Data Protection Authority's cookie guidelines of 10 June 2021). It stays in your browser until you change language or delete the site's data.

**3.4 Security check for the Discord invite (Cloudflare Turnstile)**
Only if you open the "Discord" window and press **"Continue"**, the site loads Cloudflare Turnstile, a service of Cloudflare, Inc. that tells people apart from automated programs (bots). Turnstile:
- processes your IP address and some technical signals from your browser and device;
- saves a technical identifier in your browser (localStorage, key \`cf.turnstile.u\`, on the domain challenges.cloudflare.com). Cloudflare does not publish how long this item is kept; you can delete it at any time by clearing site data in your browser settings.

After the check, the site's server sends the result (token) together with your IP address to Cloudflare to confirm it. The invite is shown only if the check succeeds.
Purpose: protecting the Discord invite, which has a limited number of places, from automated use.
Legal basis: your **consent**, given by pressing "Continue" (Art. 6(1)(a) GDPR and Art. 122 of the Italian Privacy Code).
The check is **optional**: if you prefer not to use it, you can ask for the invite by writing to pauhdfilms.contact@gmail.com. You can withdraw your consent at any time by clearing site data in your browser; withdrawal does not affect checks already carried out.
The check is an automated security test and has no legal effects on you: if it fails, you can try again or ask for the invite by email.
Cloudflare acts as a processor to provide the check to this site and, according to its own notice, also as an independent controller to improve the Turnstile service: https://www.cloudflare.com/turnstile-privacy-policy/

**3.5 Contact by email**
If you write to pauhdfilms.contact@gmail.com (for example to receive the Discord invite or to exercise your rights), the controller processes your email address and message only to reply to you. Legal basis: your request and the legitimate interest in replying (Art. 6(1)(b) and (f) GDPR). Messages are kept as long as needed to handle the request and deleted within 12 months at the latest. The email service is provided by Google (Gmail).

**3.6 Content from YouTube (YouTube API Services)**
The site uses **YouTube API Services** to show public information about the PauHD Films channel: the subscriber count and the latest video with its thumbnail. This information is shown only after you press **"Agree"** in the notice that appears on your first visit, accepting the Terms of Use (which include the YouTube Terms of Service) and this policy, as YouTube's developer policies require. This acceptance is not consent under the GDPR: the legal bases of the processing remain those stated in this policy. If you do not agree, the site still works, without YouTube data.
The information is requested from Google by the site's server, not by your browser; the thumbnail is also downloaded by the server and shown from there. Your browser therefore does not contact YouTube or Google for this content, and none of your data is sent to Google. The server keeps this data only in its memory, for no more than 24 hours, and refreshes it regularly.
When you press "Agree", the site saves your choice in your browser (localStorage, key \`clh.terms\`, value: the date of the Terms version) so that the notice is not shown again. It does not identify you and is not sent to the server. It is a technical tool necessary for the function you requested, so no consent is needed (Art. 122 of the Italian Privacy Code). If the Terms change, the notice is shown again.
YouTube Terms of Service: https://www.youtube.com/t/terms
Google Privacy Policy: http://www.google.com/policies/privacy

**3.7 QR code**
The site's QR code is generated directly in your browser, without any external service.

**3.8 External links**
The site contains links to YouTube, TikTok, Instagram, Facebook and Discord. When you click them you leave the site, and those platforms' own privacy policies apply; the controller has no control over them.

### 4. Providers and recipients

- **Vercel Inc.** (USA) — website hosting. Processes browsing data to provide its service, under its own privacy notice: https://vercel.com/legal/privacy-policy
- **Render Services, Inc.** (USA; servers in Frankfurt, Germany) — hosting of the site's server, as a processor under its Data Processing Addendum. Privacy policy: https://render.com/privacy. Requests to the server may also pass through Cloudflare's network, which Render uses.
- **Cloudflare, Inc.** (USA) — Turnstile check (section 3.4). Privacy policy: https://www.cloudflare.com/privacypolicy/
- **Google LLC** — receives the YouTube API Services requests from the site's server, with no visitor data; also provides the email service (section 3.5).

Data is not sold or disclosed to anyone else, except where required by law.

### 5. Transfers outside the European Union

Vercel, Render and Cloudflare are based in the United States. Vercel and Render are certified under the EU-U.S. Data Privacy Framework, found adequate by the European Commission's decision of 10 July 2023 (Art. 45 GDPR). For Cloudflare, transfers take place under the safeguards described in its privacy policy and Data Processing Addendum (EU-U.S. Data Privacy Framework and/or Standard Contractual Clauses, Art. 46 GDPR).

### 6. Retention

- Vercel technical logs: available for 1 hour on the plan in use; Vercel may keep service data under its own privacy notice.
- Application logs on Render: 7 days; they do not contain visitors' IP addresses. Render may keep service data under its own privacy notice.
- Request counting (section 3.2): 10–15 minutes, in memory only.
- YouTube API Services data on the server (section 3.6): 24 hours at most, in memory only.
- Language preference: until you change language or delete the site's data.
- Acceptance of the Terms (\`clh.terms\`): until you delete the site's data; asked again if the Terms change.
- \`cf.turnstile.u\` identifier: under Cloudflare's rules; you can delete it from your browser at any time.
- Emails: 12 months at the latest.

### 7. Whether providing data is required

Browsing data is needed to display the site. Choosing a language, accepting the Terms for YouTube data and the Turnstile check are optional: without accepting, the site works without YouTube data; without the check you can still ask for the Discord invite by email.

### 8. Your rights

Under Articles 15–22 GDPR you can request access to your data, rectification, erasure, restriction of processing and, where applicable, portability; you can object to processing based on legitimate interest and withdraw at any time the consent given for the Turnstile check. Because the site keeps no data that identifies you, in some cases the controller may not be able to identify you (Art. 11 GDPR).
To exercise your rights, write to: pauhdfilms.contact@gmail.com
You also have the right to lodge a complaint with the Italian Data Protection Authority (Garante per la protezione dei dati personali): https://www.garanteprivacy.it

### 9. Minors

The site is not specifically directed at children under 14 and does not knowingly collect data about them.

### 10. Changes

This policy may be updated if the site, the services used or the law change. The date at the top shows the latest change.
`;
