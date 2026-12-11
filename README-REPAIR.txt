GKPACKERS REPAIRED PACKAGE

WHAT WAS FIXED
- Kept the original React JavaScript bundle and CSS design unchanged apart from asset URL references.
- The downloaded archive omitted the original hashed image/PDF files. References to those missing files now point to the original site's /assets/ path on https://www.gkpackers.in so the browser can request the original files.
- Local index.html continues to load the included JS and CSS from this package.

RUN LOCALLY IN VS CODE (Node.js required)
1. Open this folder in VS Code (the folder containing index.html).
2. Open Terminal > New Terminal.
3. Run: npx serve .
4. Open the localhost URL printed by the command.

IMPORTANT
- This is a repaired offline copy with external image/PDF asset references. Internet access is required for those missing original assets.
- The original site host must still serve those exact hashed asset filenames. If the owner has replaced the live build and removed old filenames, the matching images must be supplied from the original hosting backup to guarantee exact appearance.
- Contact forms may depend on the external FormSubmit service and may require email confirmation.
