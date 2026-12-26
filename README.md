# Hungry Hippos

A native Windows marble-scooping game for one to four local players, with computer opponents filling empty seats. It is written in C11, draws its own board and synthesizes its sound effects. This is an independent fan game.

**[Play the browser game](https://project-demos.alx21.chatgpt.site/hungryhippos/)** · [Demo source](https://github.com/agammann/hungryhippos/blob/main/docs/try-it.html)

Choose **Start round** to play as Mint against three computer opponents. Hold **Space** or **Chomp** when marbles come within reach. For local multiplayer, follow the Windows instructions below.

[Can Mint catch Sunny?](gameplay.png) In this Lively round, Mint trails **2 to 5** with 19 marbles left. In a one-player game, hold **Space** to keep Mint chomping against three computer opponents.

**[Download v1.0.3 for Windows x64](https://github.com/agammann/hungryhippos/releases/download/v1.0.3/hungryhippos_1.0.3_windows-x64.zip)** · **[Download matching C source](https://github.com/agammann/hungryhippos/releases/download/v1.0.3/hungryhippos_1.0.3_source.zip)** · **[SHA256SUMS](https://github.com/agammann/hungryhippos/releases/download/v1.0.3/SHA256SUMS)** · **[Verification](VERIFIED.md)**

![The game board and player controls](preview.png)

## First game

1. Download the Windows ZIP and extract the entire folder with Windows **Extract All**.
2. Open `HungryHippos.exe` or `Play.cmd` in the extracted folder. No installer, internet connection, account or additional game library is required. The portable executable targets Windows 10/11 x64 and is unsigned.
3. Leave **1 human player** selected and press **Enter**. After the three-second countdown, tap or hold **Space** to chomp as marbles approach Mint's mouth. The other three hippos are computers.
4. Scoop as many of the 28 marbles as possible. Each is one point. A round ends when all are eaten or after 60 seconds; the highest score wins and equal highest scores tie. Press **Enter** to play again.

In v1.0.3, if the last marble stays out of reach of all four hippos for eight seconds, its next wall bounce sends it in a new direction at the same speed. Passing within reach resets the eight-second count even if nobody chomps.

Choose one to four humans and Gentle, Lively or Quick computer pace in the lobby. Human seats fill in this order:

| Hippo | Position | Chomp key |
| :--- | :--- | :--- |
| Mint | Bottom | Space |
| Peach | Left | A |
| Sunny | Top | I |
| Bubbles | Right | L |

Every hippo has the same reach and recovery time. Tap for one chomp or hold to repeat.

| Control | Action |
| :--- | :--- |
| Enter | Start, replay, or resume |
| P | Pause or resume |
| R | Restart the round with a fresh countdown and scores |
| Esc | Return to the lobby |
| M | Toggle sound |
| 1, 2, 3, 4 | Choose humans in the lobby or results screen |
| D | Change computer pace in the lobby or results screen |

The window pauses when it loses focus. Click it and resume with **Enter** or **P**. Resize it freely; the board keeps its proportions. The minimum window size is 850 × 610.

### Check keyboard rollover before a multiplayer match

In the v1.0.3 lobby, choose two to four human players and hold their chomp keys together. The lobby shows **HELD** beside each chomp key it detects. For two players, hold **Space + A** and look for both labels at once. Release the keys before pressing **Enter**.

1. In the lobby, choose the number of human players. Press **Enter** for a practice round and wait for the countdown to finish.
2. Try each human key alone, then hold them together for a few seconds (**Space + A** for two players, add **I** for three and **L** for four). Watch for every human player’s mouth to chomp repeatedly.
3. Release the keys and press **Esc** to return to the lobby. If a key worked alone but stopped in the group, the keyboard may limit simultaneous presses. Try fewer human seats or another keyboard and repeat the check. Press **Enter** for a fresh match.

## Build and extend

Extract the source ZIP, then get the [LLVM MinGW 20260922 UCRT x64 toolchain](https://github.com/mstorsjo/llvm-mingw/releases/tag/20260922). In the source folder, run:

```powershell
powershell -ExecutionPolicy Bypass -File .\build.ps1 -Compiler C:\tools\llvm-mingw\bin\clang.exe
if ($LASTEXITCODE -eq 0) { .\Play.cmd }
```

Replace the example compiler path with the extracted toolchain's `bin\clang.exe`. The build uses Clang 23.1.2 and its sibling `windres.exe`, runs the simulation and native window checks, then writes `build/HungryHippos.exe`. A failed build keeps the previous successful game. You may omit `-Compiler` if a compatible compiler is on PATH or set in `CC`.

The source package contains C code rather than a prebuilt game. [Developer instructions](docs/development.md) cover the game loop, tests and release packaging. Win32, GDI and WinMM provide the Windows backend; Linux and macOS are not playable targets for this version.

## Upgrade and troubleshooting

Extract a new release into a separate folder and run its executable. There are no saved games, settings files or account data to migrate. Round scores, player count and sound selection reset on a fresh launch. Keep the old folder if you want to return to that version.

`RELEASE.json` identifies the source commit. In Windows, check the executable’s **Properties → Details** for version 1.0.3. To verify the Windows ZIP, run `Get-FileHash .\hungryhippos_1.0.3_windows-x64.zip -Algorithm SHA256` and compare the hash with the matching entry in `SHA256SUMS`.

- **Missing executable** — If `Play.cmd` reports a missing file, download the Windows ZIP linked above or build the source ZIP first.
- **Keys seem unresponsive:** click the game window, resume a paused round, and confirm the human player count. Seats marked COMPUTER do not use human keys.
- **No sound:** check the **SFX ON** indicator (**M** toggles it), Windows volume and output device. Programmatic sound submission is checked; physical speaker and keyboard checks depend on the computer used.
- **Build fails:** confirm the compiler path and its `windres.exe`, and read the first error. Keep the last successful game in `build/`. The release ZIP requires no compiler.

![An active round with scores and remaining marbles](gameplay.png)

The project is available under the [MIT license](LICENSE). [Third-party notices](THIRD_PARTY_NOTICES.md) accompany both packages.
