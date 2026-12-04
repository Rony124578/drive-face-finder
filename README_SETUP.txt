# FaceFinder connected to Google Apps Script

## 1) Update Apps Script
Copy `Code.gs` from this package into your Apps Script project, replacing its current contents.
Save, then Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy.
Keep Execute as: Me; Who has access: Anyone.
Copy the Web app URL.

## 2) Configure website
Open `drive-face-finder/script.js` and replace:
`PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE`
with your deployed Web app URL (keep the quotes).

## 3) Publish
Upload the updated `index.html`, `script.js`, `styles.css`, `face-api.js`, and `face-api.min.js`
to the root of your GitHub Pages repository and commit.

## Notes
- The backend scans all nested subfolders recursively.
- Clients do not sign in. The Apps Script runs as the owner.
- This build fetches each image as base64 from Apps Script for browser-side face matching.
- 2,261+ large originals can take a long time and may hit Apps Script execution/response quotas.
  Test with a small folder first. It is not a guaranteed high-volume production architecture.
- Anyone who can use the public web app endpoint can request the gallery file list and image bytes.
  Do not use this for private galleries without adding access controls.
