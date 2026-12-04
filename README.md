# FaceFinder — Login-free public wedding gallery

This version is configured for one publicly shared Google Drive wedding folder, including its nested subfolders.
Clients do **not** sign in. They upload a reference selfie; face matching runs in
their browser using face-api.js.

## Setup

1. In Google Cloud, ensure **Google Drive API** is enabled.
2. Create/use an API key. Restrict it to the website referrer:
   `https://YOUR_GITHUB_USERNAME.github.io/*`
   and restrict API access to **Google Drive API**.
3. Open `script.js` and replace:
   `PASTE_YOUR_RESTRICTED_API_KEY_HERE`
   with your API key. Do not publish an unrestricted key.
4. Upload the contents of this folder to the root of your GitHub Pages repository.
5. The configured folder ID is `1RBn1cLmqBVhYZRhd0zKnzFCce5CculM7`.

## Important limitations

- The Google Drive folder must be shared as **Anyone with the link — Viewer**.
  This exposes the entire folder to anyone who has its link; it does not limit
  clients to only their matching photos.
- This browser-only build recursively lists the main folder and its subfolders, then requests public image bytes through
  the Google Drive API. Google API key restrictions, CORS behavior, file permissions,
  quota, and browser memory can affect whether large galleries work. Test with a
  small set first. 5,000 high-resolution images may take a long time and use
  substantial client memory.
- Face descriptors and matching run in the visitor's browser. The PC hosting the
  site does not need to stay on, but the visitor must keep the page open while
  scanning.
- Face matching can produce false matches or miss faces. It is not identity
  verification.
- No backend, server-side cache, or permanent index is included in this version.


This build recursively scans subfolders (including the seven wedding subfolders mentioned by the user).
