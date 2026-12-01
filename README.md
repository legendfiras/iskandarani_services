# Iskandarani — Demo Website

A static demo of the Iskandarani site (Travel • Translation • Processing • Student Services). It has no backend. Requests are sent on WhatsApp.

## Open it
Double-click `index.html`, or serve the folder (for example `npx http-server .`).
- Arabic is the default (RTL).
- Use the EN / عربي button in the header to switch. `?lang=en` opens the English version.

## Structure
- `index.html`: page sections, modal and checkout drawer
- `css/styles.css`: navy and gold theme, RTL/LTR, responsive
- `js/data.js`: categories, services, required documents and form fields per service (bilingual)
- `js/app.js`: language switching, filters and search, "My requests" basket, WhatsApp message builder

## Before going live
- Put the real WhatsApp number in `window.ISK_WHATSAPP` in `js/data.js` (it is a placeholder now).
- Replace the placeholder phone, email, address and hours in the Contact section of `index.html`.
- Confirm the Travel and Sworn Translation services. They come from the logo, not from the client's list.
