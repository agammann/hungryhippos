# Changelog

## 1.0.4

- Play the marble arena in a browser. Windows builds preserve existing checksums.

## 1.0.3

- Redirect the last marble on its next wall bounce after eight seconds out of reach.
- Show **HELD** in the multiplayer lobby when a player holds a chomp key.

## 1.0.2

- Show “Player 1: Hold SPACE to chomp” during the three-second countdown.

## 1.0.1

- Make the documented MinGW GCC fallback build cleanly with warnings treated as errors. Gameplay and controls are unchanged.

## 1.0.0

- Versioned Windows x64 and C11 source packages with a shared release commit and checksums.
- Windows file version and window title match the source version.
- Source builds keep the previous successful executable until compilation and simulation/native checks pass.
- Clear play, controls, build, upgrade and troubleshooting instructions, with MIT and toolchain notices.
- A repeatable native round checks capture accounting, pause, focus loss, results and restart; release checks exercise the actual packaged game and source.
