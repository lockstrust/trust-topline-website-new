TRUST TOPLINE — LUXURY PRODUCT CATALOGUE WEBSITE

This website has been populated from the 30-page TRUST TOPLINE product catalogue supplied in this conversation.
It includes 33 catalogue entries, product images cropped from the catalogue, category filters, search, individual product pages and WhatsApp enquiry links.

WHAT IS INCLUDED
- Warm white, beige, champagne and charcoal luxury visual theme.
- Homepage with a video slideshow placeholder (your videos are the remaining content to add).
- All products displayed together on one page, with category filters and search.
- Individual product detail pages.
- Product photographs extracted from the supplied catalogue.
- Product names, finishes, combinations, key types and sizes where stated in the catalogue.
- WhatsApp enquiry links; no cart, checkout or online payments.
- Responsive mobile and desktop layouts.
- No paid libraries or monthly website-builder subscription.

ADD YOUR ADVERTISEMENT VIDEOS
1. Copy your MP4 files into assets/videos/.
2. Open site-config.js.
3. Add one entry per video in the slides array, for example:
   { video: "assets/videos/brand-film.mp4", title: "TRUST TOPLINE brand film" }
4. Save and upload the updated files. Videos play muted and advance when each clip ends.
Use compressed MP4 files to keep the website fast. The slideshow is currently waiting for your video files.

EDIT CONTACT DETAILS
Open site-config.js and replace:
- email
- phoneDisplay
- phoneDigits
- whatsappDigits
For India, enter the country code plus mobile number in digits only (e.g. 91XXXXXXXXXX). Until these are added, contact/enquiry links remain hidden or route to the contact section.

EDIT PRODUCTS
Open products.js in a text editor.
Each product has an id, name, category, model, image, short description, full description, specifications and variants.
Edit existing details or duplicate a product object to add another item.
Product photos are in assets/products/.

LOGO
The header uses the TRUST TOPLINE logo cropped from the supplied catalogue. Replace assets/trust-topline-logo.png with your preferred clean, high-resolution logo if you have one.
Keep the same filename, or update the image path in index.html and product.html.

FREE HOSTING + GODADDY DOMAIN (WWW)
Recommended: GitHub Pages, a free static hosting option for public repositories.
1. Create a GitHub account and a new PUBLIC repository.
2. Upload the contents of this folder (all files and folders, not the ZIP itself).
3. In repository Settings > Pages, choose Deploy from a branch, select main and / (root), then Save.
4. When GitHub Pages is available, enter www.yourdomain.com under Settings > Pages > Custom domain (replace with your actual domain).
5. In GoDaddy DNS management, add a CNAME record: Host = www; Points to = your GitHub Pages hostname (e.g. username.github.io). Use the exact hostname shown by GitHub.
6. Wait for DNS propagation, then enable Enforce HTTPS in GitHub Pages.
Do not delete existing MX/TXT records used for email. Only change the web DNS records needed for this website.
If you also want the root domain without www to work, configure the apex records according to GitHub Pages documentation.

COSTS AND LIMITATIONS
- GitHub Pages hosting is free for public repositories, subject to GitHub's current terms and limits.
- Your GoDaddy domain renewal remains a separate cost.
- This is a static website. There is no admin dashboard; edit products.js and upload changed files when you want to update the catalogue.
- No e-commerce, online payment or ordering functionality is included.


VIDEO NOTE
The supplied videos are portrait-format MP4s. They are included as provided. Hosting limits and page loading speed depend on the free host's current terms and visitor connection; for faster loading, consider compressing videos before publishing.


TRUST TOPLINE PUBLISHING DETAILS (PRECONFIGURED)
- Website domain: www.trustlocks.in
- GoDaddy registered/root domain shown in the supplied screenshot: trustlocks.in
- Business email: lockstrust@gmail.com
- Mobile / WhatsApp: +91 98219 77565
- WhatsApp link is preconfigured to open a chat with +91 98219 77565.

GODADDY DNS FOR www.trustlocks.in
After deploying the site to GitHub Pages:
1. In GitHub repository Settings > Pages > Custom domain, enter www.trustlocks.in.
2. In GoDaddy, open the trustlocks.in domain > DNS > Manage DNS.
3. Add or update a CNAME record:
   Type: CNAME
   Name/Host: www
   Value/Points to: YOUR-GITHUB-USERNAME.github.io
   TTL: Default
   Replace the value with the exact GitHub Pages hostname shown for your repository.
4. Keep existing MX records and email-related TXT records so your email is not interrupted.
5. If GitHub Pages requests apex/root records for trustlocks.in, follow the exact current values shown in GitHub Pages documentation. The website's primary address is www.trustlocks.in.
6. Once DNS has propagated and GitHub Pages verifies the domain, enable Enforce HTTPS.

The supplied GoDaddy screenshot confirms that trustlocks.in appears in the Domains section and has a Manage button. It does not show the current DNS records, so those must be checked before changing anything. Do not start the Managed WordPress free trial for this static website setup.


LATEST WEBSITE UPDATE
- Orange and charcoal brand theme using the supplied TRUST TOPLINE logo.
- Category filters no longer include an All button; all products appear initially.
- New catalogue.html page collects name, company, pincode and mobile number.
- On successful FormSubmit email delivery, the customer can download the PDF catalogue.
- FormSubmit requires one-time activation of lockstrust@gmail.com from its confirmation email before live submissions can be delivered.
- Catalogue PDF is generated from the 33 product records and supplied product photographs.
- GitHub Pages remains static hosting; lead submissions are emailed through FormSubmit and are not stored in a website database.
