# TOMO source-to-portfolio notes

Inputs: `tomo_portfolio_data.json` and `tomo_portfolio_copy_paste.md` supplied by the user on 28 November 2026.

The site includes select descriptive facts and aggregated measurements only; it does **not** include raw firmware, credentials, unpublished research assets, manuscript PDFs, private data or original telemetry files.

Verified from supplied data:
- 4 legs, 3 actuated joints/leg, twelve Feetech STS3215 servos, ESP32/FE-URT-1, MPU-6050, modular ~3 kg platform.
- Static standing 351.1 s, 3,319 combined records, max feedback variation 0.09° and maximum recorded servo current 0.228 A.
- Rear push-up active 388.4 s, ~95–97 upper rear joint cycles, ~73° excursion, highest servo-reported current 0.799 A, minimum reported voltage 7.70 V.
- Preliminary URDF 18 links, 17 joints, 12 revolute, mesh references without supplied meshes.

Not supported/claimed:
- Validated autonomous navigation or SLAM, quantitative walking benchmarks, accurate tracking or measured dynamic stability, published paper or DOI, exact individual module ownership, externally-calibrated power figures.

The previous user discussion gave a 3-member team size, but the TOMO handoff marks team size and individual contributions as unverified; the revised public site intentionally avoids numeric team-size claims.


## Physical demonstration clip
The owner supplied `Media1.mp4` (approximately 2:00, 1024×576 H.264). A frame sampled around 47 seconds was used for the hero image. Visual inspection at multiple timestamps shows physical leg movement and body posture variation on a tabletop. The video does not independently establish autonomous navigation, locomotion speed, stability metrics, particular firmware mode mapping or test conditions.
