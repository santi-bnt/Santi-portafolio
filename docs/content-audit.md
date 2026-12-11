# Content sources and evidence boundaries

Project content is maintained in `data/projects.ts`. Sources are linked on each
detail page. Repository implementations can evolve; review the current source
before changing a claim.

Profile details and public links are maintained in `data/profile.ts`.
Unverified optional credentials and contact fields are omitted.

## Internship Radar

Sources: [README](https://github.com/santi-bnt/internship-radar/blob/main/README.md),
[Greenhouse adapter](https://github.com/santi-bnt/internship-radar/blob/main/backend/app/sources/greenhouse.py),
frontend components, and backend documentation.

A personal full stack project, with Next.js/TypeScript, FastAPI/Python,
PostgreSQL, source adapters, persistent tracking, and resume generation.
Discovery and generation depend on a configured installation. Public demo mode
is read-only. Fictional candidate data is not personal profile evidence.
The portfolio does not claim a verified public application demo or rerun source
application tests.

## C.U.T.Y.

Sources: [README](https://github.com/santi-bnt/C.U.T.Y/blob/main/README.md),
[architecture](https://github.com/santi-bnt/C.U.T.Y/blob/main/docs/architecture.md),
[STM32 firmware](https://github.com/santi-bnt/C.U.T.Y/blob/main/stm32/blackpill_uart/README.md),
[FreeRTOS motion control](https://github.com/santi-bnt/C.U.T.Y/blob/main/docs/firmware/freertos-motion-control.md),
[carrier PCB](https://github.com/santi-bnt/C.U.T.Y/blob/main/hardware/electronics/kicad/cuty_carrier/README.md),
[web experience](https://github.com/santi-bnt/C.U.T.Y/blob/main/web/README.md),
[physical validation guide](https://github.com/santi-bnt/C.U.T.Y/blob/main/docs/guides/robot-validation.md),
and [team credits](https://github.com/santi-bnt/C.U.T.Y/blob/main/CITATION.cff).

C.U.T.Y. is a credited team robotics project. The portfolio describes the shared
system and does not claim individual ownership of subsystems. Raspberry Pi voice,
camera tracking, touchscreen face, UART V2 bridge, STM32F401/FreeRTOS firmware,
trajectory and safety logic, the React/Three.js digital twin, KiCad carrier design,
and enclosure sources are implemented in the repository. PWM output is build/profile
gated; UART, STM32 motion firmware, and control must not be described as future
features. The web digital twin is a frontend simulation and its motion demos do not
command the hardware.

Repository-reported hardware observations include Pi audio/Gemini interaction,
screen/touch and camera initialization, plus earlier Pi-to-STM32 UART communication
and movement on three servo channels. These reports do not verify the current
calibrated profile or final integrated behavior, and were not repeated for this
portfolio. The latest repository CI run (2026-12-04, current main commit
`727fc0e`) passed Raspberry tests, STM32 host tests/build, and web lint/tests/build;
those are software checks, not physical qualification. Per-axis calibration,
supervised end-to-end validation, and electrical checks remain open. A bounded PID
appears only in the optional visual head-follow path; it is not body stabilization
or measured servo-angle feedback.

The project page uses the repository's assembled-robot photo, current CAD renders,
an annotated carrier bring-up photo, a Gerber design preview, and two repository-linked
video demos. Captions distinguish photographs, renders, and design previews.

## TUKI

Sources: [README](https://github.com/santi-bnt/T.U.K.I./blob/main/README.md),
[filter/control documentation](https://github.com/santi-bnt/T.U.K.I./blob/main/docs/CONTROL_AND_FILTERS.md),
[hand processing](https://github.com/santi-bnt/T.U.K.I./blob/main/web/src/lib/hand-tracking.ts),
[Signal Lab](https://github.com/santi-bnt/T.U.K.I./blob/main/web/src/components/filter-playground.tsx),
[firmware overview](https://github.com/santi-bnt/T.U.K.I./blob/main/firmware/README.md),
[servo control](https://github.com/santi-bnt/T.U.K.I./blob/main/firmware/kl25z/src/servo_control.c),
and [watchdog/main loop](https://github.com/santi-bnt/T.U.K.I./blob/main/firmware/kl25z/src/main.c).

The browser implements five independent finger controls, gestures, playback,
MediaPipe inference, per-finger visual calibration, adaptive One Euro filtering,
and Signal Lab using the same processor. Next.js, React Three Fiber, and Three.js
are source-project dependencies, not new portfolio dependencies.

The firmware sources provide an ESP32 UART bridge and FRDM-KL25Z C application
with PWM targets, ramps, timeout handling, watchdog refresh, STOP and DISARM.
The portfolio does not attribute PID, closed-loop finger control, measured angular
feedback, or undocumented performance to TUKI. The browser and embedded firmware
are separate paths in the architecture. A brief prototype-scope note appears
only on the technical detail page; the card summarizes implemented technical work.

The V2N + V4 R1 render and viewer capture are unchanged repository images; see
[image provenance](../public/images/README.md). Reviewing source is not a firmware
build or physical test, and earlier release notes are not substituted for the
current README and control implementation.

## SkiliAir

Sources: [README](https://github.com/santi-bnt/raspberrypi-air-quality-monitor/blob/main/README.md),
[app.py](https://github.com/santi-bnt/raspberrypi-air-quality-monitor/blob/main/app.py).

Code provides Flask, I2C acquisition, MySQL logging, LCD output, and threshold
logic. Chart.js is documented. The README mentions PM2.5/PM10, while the code
derives one dust value from one ADC channel. No independent particle-size
validation, calibration accuracy, or performance metric is asserted.

## DC Motor Position Control

Sources: [ESP32 README](https://github.com/santi-bnt/Analysis-of-Control-Systems/blob/main/Project/ESP32/README.md),
[control code](https://github.com/santi-bnt/Analysis-of-Control-Systems/blob/main/Project/ESP32/src/ControlPosicion.cpp),
[web interface](https://github.com/santi-bnt/Analysis-of-Control-Systems/blob/main/Project/ESP_Web_page/README.md),
[WebXR](https://github.com/santi-bnt/Analysis-of-Control-Systems/blob/main/Project/quest3/README.md).

A 10 ms FreeRTOS task, encoder feedback, PWM bounds, and control branches are
implemented. P control is enabled; PI/PID gains and encoder scaling need
validation for the actual motor. No tuned response or certified timing claim
is made.

## satzivo

Sources: [README](https://github.com/santi-bnt/satzivo/blob/main/README.md),
[package manifest](https://github.com/santi-bnt/satzivo/blob/main/package.json),
[study API](https://github.com/santi-bnt/satzivo/blob/main/server/cloud/study.js),
[authentication](https://github.com/santi-bnt/satzivo/blob/main/server/cloud/authenticate.js),
[RLS migration](https://github.com/santi-bnt/satzivo/blob/main/supabase/migrations/202611080001_initial_private_data.sql),
[dictionary inventory](https://github.com/santi-bnt/satzivo/blob/main/reports/dictionary-coverage.json),
and [verification report](https://github.com/santi-bnt/satzivo/blob/main/docs/verification.md).

The React/TypeScript entry point loads the A2 application. Express/Node.js serves
study routes; verified access tokens and PostgreSQL RLS scope user data.
The dictionary audit records 301 entries, with partial local coverage and an
attributed external fallback. This is separate from the smaller curated initial
flashcard set. AI writing feedback and transcription depend on configuration;
fallback checklists are indicative, not official scores. Physical mobile/audio
checks and independent linguistic review remain outstanding in source docs.

The deployed public page returned HTTP 200 and its sign-in screen during review.
No account was created and no authenticated learner data was accessed. Source
verification reports are attributed, not presented as tests rerun for this site.
The architecture artwork is not an application screenshot. The corrected source
repository is `santi-bnt/satzivo`; the older `Satzora` URL is not used.

## Additional projects

- [FPGA](https://github.com/santi-bnt/Verilog): RTL, UART, simulation artifacts,
  accelerometer work, and MAX 10 targets. No claim that every design was
  physically implemented or that simulations were rerun for this portfolio.
- [Tic-Cat-Toe](https://github.com/santi-bnt/Analysis-of-Control-Systems/tree/main/game):
  homing, feedback control, and communication work. Calibration limitations,
  team contribution, and credited upstream Quest work remain explicit.
- [MATT](https://github.com/santi-bnt/-MATT-): ESP32/Firebase and UART handling.
  Vision correction, localization, and trajectory improvements remain future
  work. Illustrative scan and recognition overlays are not implementation
  evidence.

Image origins and reconstruction limits are recorded in
[image provenance](../public/images/README.md).
