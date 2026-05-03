# Activity 13 — Motion Fun

> **🛠️ Stack for this lesson** — Expo SDK 54 / React Native 0.79 + `expo-sensors` · runs in Expo Go on a real phone.
> 📥 Template: [/learn/m1/template/activity-13-motion-fun](/learn/m1/template/activity-13-motion-fun)

A motion playground: live accelerometer + gyroscope readouts, a shake counter, and a screen background that reacts to how the phone is tilted. The sensor subscriptions, update intervals, cleanup, and UI are wired up — you'll add the two reaction rules: *what counts as a shake* and *what tilt maps to what color*.

**Time:** ~75 minutes · **Concept:** Concept 13 — Device Sensors and Motion

> Sensors require a real phone. Expo Go web preview will render the screen but never emit motion data.

---

## What You'll Build

| # | TODO | File |
|---|------|------|
| 1 | Detect a shake from accelerometer data and bump `shakeCount` by one | `App.js` |
| 2 | Map gyroscope tilt to a screen background color | `App.js` |

A reasonable shake threshold is ~1.5 on `Math.abs(data.x | y | z)`; a reasonable tilt threshold is ~0.3 to avoid flicker. Pick numbers that feel right on *your* device and note them in your reflection.

## Run It

```bash
npm install --legacy-peer-deps
npx expo start
```

Scan the QR code with **Expo Go** on a phone that's on the same Wi-Fi as your computer.

## Verify

Your activity is done when, on a real device:

- [ ] The screen shows live x/y/z readouts that change as you move the phone.
- [ ] A vigorous shake bumps the shake counter; resting on the table doesn't.
- [ ] Tilting the phone left, right, forward, and back produces four distinct background colors.
- [ ] When the phone is roughly flat, the background returns to the default gray.
- [ ] The counter doesn't tick up multiple times per second when the phone is still — your threshold is high enough.
- [ ] Closing and reopening the app stops and restarts the listeners cleanly (no console warnings).

## Stretch

Pick one and write what you tried in your reflection:
- Add a Reset button that zeroes the shake counter and resets the background to gray.
- Pulse a vibration on shake using `expo-haptics`.
- Add a "balance the ball" mini-game: a circle that drifts in the direction of tilt, with the goal to keep it centered for 5 seconds.

## 🪞 Reflect on Your Work

Answer in 2-3 sentences each, in this README under your TODO commits. Your tutor reads these as part of grading.

1. **What did you learn that you didn't know before?** Name the most surprising thing — a bug you hit, a syntax quirk, a way the simulator and real device differ.
2. **How did you collaborate with AI?** If you used Claude / ChatGPT / Cursor / Copilot, what part of the work did *you* contribute — the prompt, the verification, the design decision, the bug-fix? If you didn't use AI, what was the hardest thing to figure out alone?
3. **How do you know your code works?** Describe one specific thing you did to confirm — a test you ran, a screenshot you took, a behavior you watched on the device.

> AI is a great collaborator. Owning your thinking, verifying the output, and explaining your design choices is what *learning* looks like in this course.

## Submit

When the Verify checklist is green, head to **[/learn/m1/certification](/learn/m1/certification)** and submit your activity link. Include 1–2 screenshots / a short clip of the shake counter and the tilt-color flip on a real device.

<!-- claude-template-fix: readme-v3 -->
