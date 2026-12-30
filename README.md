# Old programs

One offline page, `mis-programas.html`, with the owner's old Windows programs (2009–2013) rebuilt for the browser. Open it with a double click, or copy that single file to a phone.

Every program was read as data to understand it; none was ever run or changed. The ones below that a browser can reproduce are on the page. The rest are listed afterwards with the reason they are not.

## Third-party images

This is a personal nostalgia project. Some of its pictures are **not the author's own** and belong to their respective owners — screens from *Neon Genesis Evangelion* and *Death Note*, and artwork from the band *Audioslave*. They are kept only to preserve how the old programs looked. No ownership is claimed over them; if you own one and want it removed, open an issue. The author's photo and name, which were in Juego de Eva, have been removed from this version.

The original archives no longer exist: the owner deleted them on 2026-12-29.

### On the page

| Program | Original | What it is | How it was recovered |
|---|---|---|---|
| Carrera | `Carrera.exe` (VB.NET 2.0) | Horse-race betting game | Code and pictures read from the compiled program |
| Juego de Eva | `Juego.exe` = `JuegoEva` (VB6) | Scene-guessing game + exam | Original source (`.frm`, `.frx`) |
| Original | `Original.exe` (VB.NET) | One-picture gag | Code and picture read from the compiled program |
| Simulador de fórmula | `SimuladorFormula.exe` (VB6 native) | Distance = speed × time grapher | Machine code disassembled; form layout read from the file |
| Cifrador | `OkgoSelectorCuentas.hta` (VBScript) | Text cipher | The encrypt/decrypt algorithm, ported. **Without the owner's accounts** |
| Inventario del equipo | `InventarioPC.vbs` (WMI) | PC inventory | Rewritten against the browser's APIs; a browser sees far less than WMI did |
| Cambiar iconos | `CambiarIcono.vbs` | USB icon/label setter | The six icons, plus the `autorun.inf` it wrote (shown, not written) |
| Ocultar unidades | `OcultarUnidades.exe` (VB.NET) | Hide drives (`NoDrives`) | Demo: the checkboxes and the exact `REG ADD` it ran |
| Bloquear programas | `NoExe.bat` | Block an `.exe` (registry) | Demo: the `reg add`/`reg delete` it ran |
| Switch | `Switch.scr` (`u.bat`) | Launcher menu | Demo: the command each option launched |
| Run | `Run.exe` (VB.NET) | Mini command console | Demo: shows the `cmd /c` it would run; it does not run |
| Watcher | `Spy.scr` (`her.bat`) | USB virus cleaner (2009) | Explained; runs nothing |
| Live Messenger | `LiveMessenger.exe` (VB.NET) | Fake Messenger login | The screen only. It was a prank that saved what was typed; **this version stores and sends nothing** |

### Not on the page

| Program | Why |
|---|---|
| `App.exe` | An animated launcher that opened the others — this page's own menu is the same idea |
| `Set.exe`, `ChangeTema.scr`, `seu.exe`, `Instalador.vbs` | A Windows-theme installer; nothing to show in a browser |
| `ProyectoGradoCD` | A 2013 Flash teaching game (six minigames) plus an Android APK — a large separate project, and Flash no longer runs in browsers |
| `LimpiadorUsb.exe` | Packed with UPX and not unpacked, so its logic was not confirmed |

A few programs (Watcher/Spy, Switch, Run, OcultarUnidades, NoExe) touched the registry, disk or running processes — things a browser cannot and should not do. They appear as faithful demonstrations: the real command or behaviour and a short explanation, changing nothing on the computer.

## Build
`node src/build.js` joins `src/page.html`, `src/app.js`, `src/preguntas.json` and `src/img/` into the page. No dependencies.

## Kept as in the originals
- Texts keep their spelling. Rules, positions, speeds and quirks are the same.
- Eva, exam: question 24 is worth two points, so a perfect exam shows 51 right, -1 wrong and 5,1.
- Eva: after five misses the background turns black and a small box appears (`v` raises the speed bar to 500, `•` closes). After the exam, `back` returns to the game once with 250 on the clock.
- Simulator: distance = speed × time; the bike is drawn at distance × 4 twips; Random gives 1 to 70 every half second; Automatico adds 1 to both every 100 ms and starts again when both pass 60.

## Different from the originals
- A menu, a title bar with help and close, and a second arrangement of the controls for phones.
- Exam options can be tapped as well as typed; in Carrera the horse can be tapped to choose it.
- Values that made the originals stop with an error (text as a number, a bar above 1000) are ignored or limited.
- Simulator: moving the mouse over a graph sets one property that the machine code gives only by number; it is taken to be the border.
