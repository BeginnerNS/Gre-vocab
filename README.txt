GRE Word Flash - installable web app

Files: index.html (contains all the words), manifest.webmanifest, sw.js, icons/
The app must be served over HTTPS (not opened as a file) for "Install" to appear.

HOST IT FREE (pick one)
1. Netlify Drop: go to app.netlify.com/drop and drag this whole folder onto the page. You get an https URL.
2. GitHub Pages: create a repo, upload these files to the root, then Settings > Pages > deploy from the main branch. URL: https://YOURNAME.github.io/REPO/
3. Cloudflare Pages: Workers & Pages > Create > Pages > Upload assets, then upload this folder.

INSTALL ON YOUR PHONE
Android (Chrome): open the URL, menu (three dots) > Install app / Add to Home screen.
iPhone (Safari): open the URL, Share button > Add to Home Screen.

After the first load it works offline. Progress is stored on the phone itself; use the Backup tab to copy it out.
If you edit any file, change VERSION in sw.js so phones fetch the update.
