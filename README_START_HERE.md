# Jeluxshan — Engineering Portfolio (updated)

This is the portfolio source, ready for GitHub Pages. It is **not yet published**.

## What is featured

- **12-DOF quadruped** — original video + photos, CAD, telemetry gallery, experiment summaries.
- **Siemens PLC + WinCC HMI bottle-filling simulation** — original HMI screenshots and ladder diagrams from the April 2026 university presentation; not a real filling machine.
- **6-DOF robotic arm** — Idea8 industrial training, physical prototype and CAD.
- **Engineering R&D** — SLT Digital Lab work on electricity-demand analysis and speech analytics.
- Pill Pal is in an unobtrusive additional-project link rather than a flagship project until stronger photos/test evidence is available.

## Add your 20 MB bottle-filling video (Media2.mp4)

The video was **not uploaded here**, so it is **not included** in this ZIP. The website has a ready-to-use optional player that stays invisible until the real file is available:

1. Extract this ZIP.
2. Copy your `Media2.mp4` file into `assets/` — **exact filename and capitalization:** `Media2.mp4`.
3. Open `projects/plc-hmi.html` in a browser. The video player will appear above the ladder-logic section once the file can be loaded.
4. When publishing, upload the entire extracted folder including the new `assets/Media2.mp4`.

If your video is not MP4/H.264 compatible in Chrome/Safari, export a web-friendly H.264 MP4 (AAC optional) and keep the filename. Your source file stays on your computer unless you upload it yourself. Large videos can alternatively be published to YouTube (unlisted) and embedded later.

## See the website locally

Extract the ZIP and double-click `index.html`. Links to `projects/` work without installing software. On the quadruped page the original video plays from `assets/quadruped-demo.mp4`.

## Publish on GitHub Pages

1. Sign into GitHub as `jeyajeluxshan08`.
2. Create a **public** repository named `jeyajeluxshan08.github.io`.
3. Upload the contents of the extracted folder (not the ZIP): `index.html`, `projects/`, `assets/`, `.nojekyll`, and `Jeluxshan_Engineering_CV.pdf`.
4. Under **Settings → Pages** choose **Deploy from a branch → main → /(root)** and Save.
5. Once Pages publishes, the expected address will be `https://jeyajeluxshan08.github.io`.

Keep the directory structure and asset filenames exactly as provided. Make sure Media2.mp4 is added before uploading if you want the PLC demo visible.

## Media integrity and permissions

- `assets/quadruped-editorial-cover.webp` is **designed promotional artwork** derived from project visuals; it is **not** an unedited photograph. The quadruped project page includes the actual video, frame and CAD images as primary technical evidence.
- WinCC HMI and ladder screenshots were extracted from your own April 2026 university presentation. They show a **software-only simulation**; no hardware deployment or calibrated 500 mL/1000 mL output is claimed.
- The published portfolio should only contain media you own or are authorized to share. Review Idea8 media and team-authored quadruped work for approvals.
- The academic manuscript remains **submitted/reviewed, not verified as accepted or published**. Advanced ROS 2/Gazebo and autonomous navigation are still ongoing work.
- Some older firmware files reportedly contained a hardcoded Wi-Fi password; do not publish them. Rotate any reused credentials.
- The PDF CV included here is intended for public sharing and does not include a phone number. Private job-application versions can be different.
- The site is static and uses no visitor tracking, no backend and no contact-form data collection.
