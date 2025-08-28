# Taylor Engagement — Arcade Prototype

This is a small Vite + React prototype that recreates an arcade-style engagement flow:
- Press ENTER to walk step-by-step
- Arrive at the garden → BF appears → dialog types out
- A ring appears with the popup "Will you marry me?" and a single YES button
- On YES → confetti, ring animation, and final message

## How to run

1. Unzip `taylor-engagement-arcade.zip` (already generated in the root of the archive).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open the URL printed by Vite (usually http://localhost:5173).

## Notes & files included

- `src/assets` contains:
  - Cropped sprite frames (taylor / bf / ring)
  - `walk.wav`, `proposal.wav`, `victory.wav` placeholder audio files (replace them later if you want to refine the audio)
- Keyboard controls:
  - `Enter` to advance/walk (first user gesture should also allow audio to play)
  - `M` to mute/unmute
- This prototype uses simple image frames for the characters. You can replace `src/assets/*.png` with updated sprite frames if you want to refine appearance.

If you want I can also:
- Add mobile tap controls
- Add social share / screenshot button after the YES moment
- Replace the simple confetti library with a custom pixel confetti
