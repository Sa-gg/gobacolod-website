# Contact form

The contact form in `src/components/Contact.tsx` is **frontend-only**. It does not transmit or store data on a server.

## Current behavior

1. Native HTML validation checks required fields and the email format before the submit handler runs.
2. On a valid submit, `buildMailtoUrl()` in `src/lib/mailto.ts` composes a `mailto:` URL:
   - To: `VITE_CONTACT_EMAIL` or the fallback `hello@gobacolod.com`
   - Subject: `Project inquiry — {organization or name}`
   - Body: name, organization, email, starting point, and the problem description
3. The browser opens the visitor's default email app with the message ready to review and send.
4. A status message is announced through `role="status"` with a direct-email fallback. If the visitor has no mail handler configured, they can still email the address shown in the contact section.

Fields:

| Field | Name | Required | Notes |
|---|---|---|---|
| Full name | `name` | Yes | `autocomplete="name"` |
| Organization | `organization` | No | Falls back to the sender's name in the subject |
| Email | `email` | Yes | Native email validation |
| Starting point | `interest` | Yes | Select with seven options |
| Problem description | `message` | Yes | Textarea |

## Before launch

- **Confirm the inbox.** `hello@gobacolod.com` is a placeholder default. Set `VITE_CONTACT_EMAIL` to a monitored address, or update the fallback in `src/data/site.ts`, `index.html` (`noscript` link), and this document.
- Confirm the social links in `src/data/site.ts` and matching JSON-LD `sameAs` in `index.html`: LinkedIn (`https://www.linkedin.com/company/gobacolod/`), Facebook (`https://www.facebook.com/profile.php?id=61597746277705`), and GitHub (`https://github.com/Sa-gg`). `Contact` and `Footer` read from the shared `socialLinks` array.

## Adding a real backend or form service

To send submissions without relying on the visitor's email client:

1. Create an endpoint or form service that accepts a `POST` with JSON:
   ```json
   {
     "name": "string",
     "organization": "string",
     "email": "string",
     "interest": "string",
     "message": "string"
   }
   ```
2. Keep secrets and provider keys on the server (or in the form provider's dashboard). Do not put private API keys in `VITE_*` variables; Vite inlines those into the client bundle.
3. In `Contact.tsx`, replace the `window.location.href = buildMailtoUrl(...)` call with an async `fetch`:
   - Disable the submit button and set `aria-busy="true"` while in flight; reserve its size so the layout does not jump.
   - On success, show a specific confirmation in the existing status region (for example, "Thanks — your brief was sent. We'll reply by email.") and reset the form.
   - On failure, keep the visitor's input and show an error with the direct email address as a fallback.
   - Guard against double submits and preserve keyboard focus.
4. Add server-side validation (types, lengths, email format), sanitization, rate limiting, and spam protection (honeypot field, CAPTCHA/Turnstile, or provider-side filtering). Never trust client-side validation alone.
5. Update the note under the button, the privacy/consent copy, and this document to describe what is collected and why. If you add analytics or spam filtering, disclose it.
6. Test the success path, validation errors, network failure, double-click, and keyboard-only submission at 390px and 1440px.

## Environment variables

| Variable | Default | Purpose |
|---|---|---|
| `VITE_CONTACT_EMAIL` | `hello@gobacolod.com` | Destination address for the mailto form and displayed email link |
| `VITE_SITE_URL` | `https://gobacolod.netlify.app/` | Site URL stored in `site.url` (update canonical/OG tags in `index.html`, `public/robots.txt`, and `public/sitemap.xml` together when moving to a custom domain) |
