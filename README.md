# Solano Heat

An open-city crime sandbox that runs in the browser. You arrive in Port Solano, a sunny island city, with $250 and a cousin's phone number. Steal cars, take jobs from a garage owner and a dockside fixer, earn money, and stay ahead of the police.

Built with [Three.js](https://threejs.org/) and made to be played on phones first (iOS and Android), with full keyboard and mouse support on desktop. The city, cars, aircraft, textures, sound and music are generated in code. The people and the pistol/shotgun models are free CC0 assets by [Quaternius](https://quaternius.com), see `models/LICENSE.md`; if they fail to load, the game falls back to its own procedural people.

## Play

- **Locally:** run `npm install && npm run build`, then serve the folder with any static server, for example `python3 -m http.server 8080`, and open <http://localhost:8080>.
- **GitHub Pages:** either serve a branch directly (*Settings → Pages → Source: Deploy from a branch*, pick the branch and `/ (root)`; the built game is committed and `.nojekyll` keeps the files as they are), or let `.github/workflows/pages.yml` build and publish on every push to `master` (*Source: GitHub Actions*). The game then lives at `https://<user>.github.io/<repo>/`.

The built bundle (`dist/game.js`) is committed, so the folder also works as-is on any static host.

### On a phone

- **Install it as an app (PWA):** open the hosted game in Chrome on Android and choose *Install app*, or in Safari on iPhone/iPad tap *Share → Add to Home Screen*. It then launches fullscreen in landscape and works offline (`sw.js` caches the game and models).
- **Native iOS / Android builds:** the repo includes a [Capacitor](https://capacitorjs.com/) config. On a Mac with Xcode (iOS) or any machine with Android Studio:

  ```
  npm install
  npm install @capacitor/core @capacitor/cli @capacitor/ios @capacitor/android
  npx cap add android      # and/or: npx cap add ios
  npm run android          # or: npm run ios  (builds www/, syncs, opens the IDE)
  ```

  `npm run www` alone copies the playable web build into `www/` for any static host.

## Play with a friend (co-op)

1. One player taps **Play with a Friend → Host new game** (or **Host my saved game**). A five-letter room code appears; you can also host mid-game from the pause menu with **Invite a Friend**.
2. The other player taps **Play with a Friend**, types the code and taps **Join**. They spawn next to the host.

How it works:

- **Inside the claude.ai page** the game can't use WebRTC, so it uses the page's built-in live "room" instead. Share the page with your friend as **Contributor** or **Editor** (Viewers can watch the page but can't send moves), and both of you must be signed in.
- The host's device runs the city (traffic, people, police, missions) and streams it to the guest; each player drives their own character and car, so controls feel instant on both phones. It is peer-to-peer over WebRTC using the free [PeerJS](https://peerjs.com/) matchmaking and relay servers, so there is no game server to run. Both players need an internet connection.
- **Jobs:** both players have to stand in the job circle to start one. Either player can complete objectives (steal the car, reach the drop, stop the target), story dialogue and objectives show on both screens, and both get the reward. The Street Race counts the host's car; the guest can ride along.
- **Shared rides:** press **F** / **ENTER** next to your partner's car to ride shotgun and shoot out the window (**SHOOT** on touch). In the Hornet chopper or the Vortex jet, the passenger is the **gunner**: machine guns on **LMB** / **GUNS**, homing missiles on **RMB** / **MSL**, while the other player flies.
- **Map:** your partner is the pulsing green circle on the minimap and the full map. Scroll (or pinch) on the full map to zoom and drag to pan; **+ / -** (or tapping the minimap) zooms the minimap.
- The wanted level is shared, and cops go after whichever of you is closer. The game keeps running for both when someone opens the pause menu. Only the host's progress is saved.

## Controls

| Action | Keyboard / mouse | Touch |
| --- | --- | --- |
| Move / drive | WASD or arrow keys | Left-side joystick |
| Look / aim | Mouse (click to capture) | Drag on the right side |
| Sprint | Shift | RUN (or push the stick fully) |
| Drive-by | Right mouse + left mouse | SHOOT |
| Jump / handbrake | Space | JUMP |
| Enter / exit vehicle | F | ENTER |
| Attack / shoot | Left mouse | FIRE |
| Aim down sights | Right mouse | AIM |
| Switch weapon | Q / E, mouse wheel, 1-7 | WPN |
| Reload (on foot) / radio station (in car) | R | RADIO |
| Horn / police siren | H / G | |
| Start taxi fares (in a taxi) | T | JOB |
| Map (click to set a waypoint, scroll to zoom, drag to pan) | M | MAP (pinch to zoom) |
| Minimap zoom | + / - | tap the minimap |
| Pause | Esc or P | II |
| **Planes:** throttle up / down | Shift / Space | THR+ / THR− |
| **Planes:** pitch / roll | S pull up, W nose down / A, D | joystick |
| **Helicopter:** climb / descend, tilt, turn | Shift / Space, W/S, A/D | UP / DOWN, joystick |
| **Jet / attack heli:** machine guns | Left mouse | GUNS |
| **Jet / attack heli:** homing missile (locks onto the boxed target) | Right mouse, Ctrl or X | MSL |
| Bail out (parachute opens automatically) | F | BAIL |

On touch screens the buttons relabel themselves for walking, driving and flying, the game goes fullscreen and locks to landscape on the first tap where the browser allows it, and supported Android phones give haptic feedback for shots, hits and explosions.
| FPS counter | ` | |

If mouse capture is blocked (for example inside an embedded frame), hold any mouse button and drag to look.

## What's in it

- **A procedural island city** with an irregular street grid (tight blocks downtown, big suburban blocks), palm-lined avenues with planted medians, side streets with parked cars, traffic lights, crosswalks and stop lines.
  - **Downtown** glass towers, **Solano Plaza** with its fountain, rooftop billboards, an arena in Midtown, gas stations, strip malls, parking garages.
  - **Vista Heights**: steep hills with terraced villas, pools, hedges and an observatory on the summit. Hit the flat intersections fast and you catch air.
  - **Southside**: brick walk-ups with fire escapes and water tanks, graffiti, motels, a basketball court with a mural, burning barrels and gang turf (don't point guns at the locals).
  - **West Palms** suburbs, **Coral Beach** hotels with a Ferris wheel pier and a lighthouse, **The Docks** with cranes and container yards.
  - **Solano Freeway**: an elevated ring road around the island with ocean views; it comes down to ground level in the middle of each side.
  - **Solano International**: an airport island reached by a causeway off the freeway, with a terminal, hangars, a control tower, a lit runway and aircraft to steal.
  - A full day/night cycle, rain, lit windows, neon and street-light pools.
- **Flying.** A Skylark prop plane, a Vortex jet, an Albatross cargo plane and a Hornet helicopter wait at the airport. Taking one brings airport security after you. The Vortex and the Hornet carry machine guns and homing missiles, with a gunsight and a lock-on box in the HUD.
- **Driving.** Ten vehicle types, from the Pico compact to the Hauler truck and the Strongbox armored van, with arcade handling, handbrake drifts, crash damage, smoke, fire and explosions. Six stunt ramps pay unique stunt bonuses. The car you're driving takes less than half the damage other cars do.
- **A living street.** Lane-following traffic that stops at red lights and honks when blocked, pedestrians who walk the sidewalks, cross streets, dive out of your way and flee gunfire. Most people avoid trouble: bump into them and they step aside or tell you off, ram their car and they floor it. A rare hothead fights back on foot, or turns road-rage and chases you down to ram you, and gets out to fight if you stop. You can shoot drivers through their windows; their car rolls on with nobody at the wheel.
- **Witnesses.** If no cop sees a crime, the nearest bystander with a clear view runs a few steps, pulls out a phone and calls it in (a red phone icon floats over them). Stop the call in time, or point a gun at them and they hang up, and no stars.
- **Wanted system.** Five stars. Cops witness crimes, chase you through the street grid, box you in, get out and shoot or arrest you. SWAT trucks show up at four stars, and so does a helicopter with a searchlight that you can shoot down. Break line of sight long enough and the stars fade. A respray shop clears your record for $250.
- **People.** Skinned, recoloured characters (casual, suits, workers, punks, SWAT...) animated by a procedural rig: walking, running, aiming, carrying rifles across the body, driving, surrendering, ragdoll-style falls.
- **Weapons.** Fists, pistol, SMG, shotgun, assault rifle, rocket launcher and grenades, each with a visible model in the character's hand, aim assist, headshots and drive-by shooting. Buy them at Iron & Lead gun shops or find them around the city.
- **Story.** Ten jobs for two contacts, Ines at her garage and Dex at the docks: steal a sports car, collect a debt, deliver a hot package with the cops on your tail, repossess two cars from owners with short fuses, win a street race, drive getaway for a jewellery-store crew, take back a truck from the Red Tide crew, stop an informant before he reaches Police HQ, steal a jet and blow up three supply trucks, and the final armored-truck heist and escape by boat.
- **Side activities.** Taxi fares with tips and streak bonuses (press T in a taxi), vigilante missions (press T in a police car), 20 hidden packages, unique stunt jumps.
- **Weather.** Rain rolls in now and then: darker skies, shorter view distance, slippery roads. Police set up roadblocks at three stars and up.
- **Radio.** Three procedurally composed stations (synthwave, hip-hop, island pop) play in cars.
- **Saving.** Walk into the green **H** marker at your safehouse. Progress is also saved after each job.
- **Phones and tablets.** Installable fullscreen app, context-aware on-screen controls, haptics, a compact landscape layout and a lighter graphics preset.

## Cheats

Type these while playing: `GUNSMITH` (all weapons), `PATCHUP` (health and armor), `COOLDOWN` (clear wanted level), `MOREHEAT` (add a star), `BIGBUCKS` (+$25,000), `NITRO` (spawn a sports car).

## Project layout

```
index.html         page shell and HUD markup
style.css          HUD, menus and touch controls
src/main.js        entry point
src/game.js        game loop, sky and day/night, traffic spawning, shops, saving
src/world.js       procedural city, collision grid, terrain queries, minimap image
src/vehicle.js     car models, driving physics, crash handling
src/ai.js          traffic driver and grid-navigating chase/flee/race driver
src/npc.js         pedestrians, cops and gang members
src/player.js      on-foot movement, vehicles, shooting
src/police.js      wanted levels, police dispatch, helicopter
src/missions.js    story jobs and taxi side job
src/weapons.js     weapon stats, hit tracing, rockets and grenades
src/effects.js     particles, tracers, explosions
src/audio.js       synthesized sound effects and radio stations
src/hud.js         HUD, minimap with GPS route, full map, shop menu
src/lights.js      traffic signals
src/camera.js      third-person camera
src/input.js       keyboard, mouse and touch input, haptics, fullscreen
src/net.js         co-op: PeerJS transport, host world streaming, guest mirroring, partner avatar
src/character.js   people: procedural animation, skinned-model path and outfits
src/models.js      model loader, recolouring and the bone rig adapter
src/guns.js        weapon models held in the hand
src/aircraft.js    planes and helicopter, flight model, guns and missiles
models/            CC0 character and gun models (see models/LICENSE.md)
sw.js, manifest.webmanifest, icons/   installable app (PWA)
capacitor.config.json                 native iOS / Android wrapper config
tools/prep-models.mjs    converts downloaded .glb models for the game
tools/build-www.mjs      copies the playable build into www/
tools/make-artifact.js   builds a self-contained HTML page
```

`npm run dev` starts esbuild in watch-and-serve mode on port 8080.
