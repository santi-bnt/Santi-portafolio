# Image provenance

Only assets used by the portfolio are retained here. Captions and alt text are
maintained in `data/projects.ts`. Illustrations and design renders do not
establish hardware completion or validation.

## Repository design assets

### C.U.T.Y.

- `cuty-real.png`: unchanged repository photograph of the assembled robot
  ([source](https://github.com/santi-bnt/C.U.T.Y/blob/main/web/public/assembly/cuty-real.png)).
- `cuty-v17-front-render.png` and `cuty-v17-xray-render.png`: unchanged current CAD
  renders of the enclosure ([front](https://github.com/santi-bnt/C.U.T.Y/blob/main/hardware/cad/carcasa_v17_fija/renders/frente_34.png),
  [X-ray](https://github.com/santi-bnt/C.U.T.Y/blob/main/hardware/cad/carcasa_v17_fija/renders/rayos_x.png)); these are design images, not photographs.
- `cuty-pcb-bringup.jpg`: unchanged annotated photograph from the repository's
  electrical continuity guide ([source](https://github.com/santi-bnt/C.U.T.Y/blob/main/docs/guides/puesta-en-marcha-electrica/img/donde-medir-cortos.jpg)).
  The annotations identify measurement locations; the image is not a validation result.
- `cuty-carrier-gerber-top.png`: unchanged top-layer Gerber preview
  ([source](https://github.com/santi-bnt/C.U.T.Y/blob/main/hardware/electronics/kicad/cuty_carrier/fab/preview/cuty_carrier_top.png)),
  not a photograph of the physical board.
- `cuty-video-menu.jpg` and `cuty-video-face.jpg`: unchanged thumbnails from the
  repository's documented Raspberry Pi videos ([menu](https://github.com/santi-bnt/C.U.T.Y/blob/main/media/initial-tests/thumb-menu.jpg),
  [face/camera](https://github.com/santi-bnt/C.U.T.Y/blob/main/media/initial-tests/thumb-face.jpg)).
  The linked videos are the Google Drive targets paired with those thumbnails in the root README.

### TUKI V2N + V4 R1

- `tuki-v2n-v4-r1.webp`: unchanged three-quarter digital-twin render from
  [the active assembly hero image](https://github.com/santi-bnt/T.U.K.I./blob/main/web/public/images/tuki-v2n-v4-r1-technology-hero-3q.webp),
  273 × 749 pixels.
- `tuki-v2n-v4-r1-exterior.png`: unchanged viewer capture from
  [the original exterior image](https://github.com/santi-bnt/T.U.K.I./blob/main/web/public/images/tuki-v4-r1-exterior.png),
  959 × 590 pixels.

Both show the project's V2N + V4 R1 visual assembly. They are authentic project
render/viewer assets, not generated substitutes or physical prototype photos.
Model provenance and historical credits remain in the source project's
[asset record](https://github.com/santi-bnt/T.U.K.I./blob/main/docs/ASSET_LICENSES.md).
No model geometry, manufacturing files, Three.js runtime, or MediaPipe runtime
is copied into this portfolio.

### FPGA reference

- `de10-lite-reference.jpg`: unchanged
  [Terasic DE10-Lite manufacturer image](https://www.terasic.com.cn/attachment/archive/1021/image/DE10-Lite_layout_top.jpg).
  A reference board, not a photograph of the project's setup.
- `fpga-de10-lite-concept.webp`: generated stylized illustration based on that
  image. Not an exact pinout, running design, or endorsement.
  [Tool and prompt record](../../docs/illustration-prompts.md).

## Interface previews

### Internship Radar

`radar-interface.png` uses the source Dashboard/AppShell components and original
CSS in their initial loading state, rendered without backend data, authentication,
candidate records, or replacement metrics.

Sources:
[Dashboard](https://github.com/santi-bnt/internship-radar/blob/main/frontend/app/page.tsx),
[AppShell](https://github.com/santi-bnt/internship-radar/blob/main/frontend/components/AppShell.tsx),
[Navigation](https://github.com/santi-bnt/internship-radar/blob/main/frontend/components/Navigation.tsx),
[CSS](https://github.com/santi-bnt/internship-radar/blob/main/frontend/app/globals.css).

It is a source-interface preview, not a live production screenshot.

### MATT

`matt-interface.png` captures the unchanged
[repository HTML/CSS](https://github.com/santi-bnt/-MATT-/blob/main/HTTML/index.html)
at 1440 × 1000 with JavaScript disabled and network requests blocked.
Firebase, robot hardware, and camera were disconnected. Decorative artwork
belongs to the interface source and is not a physical robot photograph.

## Hand-authored SVG illustrations

- `satzivo-system.svg`: an architecture and learning-domain illustration based on
  the [satzivo README](https://github.com/santi-bnt/satzivo/blob/main/README.md),
  React/TypeScript frontend, Express study routes, and Supabase RLS migration.
  German/Spanish/English text is illustrative. No dashboard metrics, learner
  records, official certification, or authenticated product screenshot is implied.
- `skiliair-system.svg`: generic Raspberry Pi, analog dust acquisition, ADC/I2C,
  LCD, local outputs, and ventilation. Based on the
  [README](https://github.com/santi-bnt/raspberrypi-air-quality-monitor/blob/main/README.md)
  and [code](https://github.com/santi-bnt/raspberrypi-air-quality-monitor/blob/main/app.py).
  No exact Pi model, sensor part, calibration, or fabricated reading is asserted.
- `webxr-motor-interaction.svg`: reconstructed controller interaction based on
  [WebXR source](https://github.com/santi-bnt/Analysis-of-Control-Systems/blob/main/Project/quest3/src/escena.ts)
  and its documentation. Not a headset screenshot; unavailable telemetry is
  shown as dashes.
- `tic-cat-toe-vr.svg`: reconstructed board, controller ray, and Cartesian
  interaction based on the
  [game documentation](https://github.com/santi-bnt/Analysis-of-Control-Systems/blob/main/game/README.md).
  Geometry and displayed game state are illustrative; they do not establish
  calibration or sole authorship.
- `matt-system-illustration.svg`: writer and camera observer based on the
  project owner's prototype photos and layout sketch. The lid and eraser follow
  the owner's description. Earlier writing, the unfinished letter, scan,
  recognition points, and target-command flow are conceptual artwork.
  They are not evidence of working OCR, localization, or completed vision
  integration. No stereo camera specification is inferred. The scan respects
  reduced motion. [Project source](https://github.com/santi-bnt/-MATT-).

Local capture helpers, original reference photos, and intermediate artwork stay
outside tracked source. No stock photographs or unrelated project images are
used.

### satzivo

- `satzivo-ui-screenshot-crop.webp`: cropped, authentic capture of the public production sign-in screen, with no authenticated account or learner progress shown. Captured from [satzivo.vercel.app](https://satzivo.vercel.app) on 22 December 2026 and converted to WebP.
- `satzivo-system.svg`: architecture illustration remains in the project detail gallery with its original README attribution and caveat.
