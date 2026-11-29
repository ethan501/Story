# Solano Heat

An open-city crime sandbox that runs in the browser. You arrive in Port Solano, a sunny island city, with $250 and a cousin's phone number. Steal cars, take jobs from a garage owner and a dockside fixer, earn money, and stay ahead of the police.

Built with [Three.js](https://threejs.org/). Everything (city, cars, people, textures, sound, music) is generated in code. There are no asset files.

## Play

- **Locally:** run `npm install && npm run build`, then serve the folder with any static server, for example `python3 -m http.server 8080`, and open <http://localhost:8080>.
- **GitHub Pages:** the workflow in `.github/workflows/pages.yml` publishes the game on every push to `main`. Turn it on under *Settings → Pages → Source: GitHub Actions*.

The built bundle (`dist/game.js`) is committed, so the folder also works as-is on any static host.

## Controls

| Action | Keyboard / mouse | Touch |
| --- | --- | --- |
| Move / drive | WASD or arrow keys | Left-side joystick |
| Look / aim | Mouse (click to capture) | Drag on the right side |
| Sprint | Shift | RUN (or push the stick fully) |
| Jump / handbrake | Space | JUMP |
| Enter / exit vehicle | F | ENTER |
| Attack / shoot | Left mouse | FIRE |
| Aim down sights | Right mouse | AIM |
| Switch weapon | Q / E, mouse wheel, 1-7 | WPN |
| Reload (on foot) / radio station (in car) | R | RADIO |
| Horn / police siren | H / G | |
| Start taxi fares (in a taxi) | T | JOB |
| Map (click to set a waypoint) | M | MAP |
| Pause | Esc or P | II |
| **Planes:** throttle up / down | Shift / Space | RUN / JUMP |
| **Planes:** pitch / roll | S pull up, W nose down / A, D | joystick |
| **Helicopter:** climb / descend, tilt, turn | Shift / Space, W/S, A/D | RUN / JUMP, joystick |
| Bail out (parachute opens automatically) | F | ENTER |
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
- **Flying.** A Skylark prop plane, a Vortex jet, an Albatross cargo plane and a Hornet helicopter wait at the airport. Taking one brings airport security after you.
- **Driving.** Ten vehicle types, from the Pico compact to the Hauler truck and the Strongbox armored van, with arcade handling, handbrake drifts, crash damage, smoke, fire and explosions. Six stunt ramps pay unique stunt bonuses.
- **A living street.** Lane-following traffic that stops at red lights and honks when blocked, pedestrians who walk the sidewalks, cross streets, dive out of your way, flee gunfire and sometimes fight back. Drivers get out and run when you take their car.
- **Wanted system.** Five stars. Cops witness crimes, chase you through the street grid, box you in, get out and shoot or arrest you. SWAT trucks show up at four stars, and so does a helicopter with a searchlight that you can shoot down. Break line of sight long enough and the stars fade. A respray shop clears your record for $250.
- **Weapons.** Fists, pistol, SMG, shotgun, assault rifle, rocket launcher and grenades, with aim assist, headshots and drive-by shooting. Buy them at Iron & Lead gun shops or find them around the city.
- **Story.** Six jobs for two contacts, Ines at her garage and Dex at the docks: steal a sports car, collect a debt, deliver a hot package with the cops on your tail, win a street race, take back a truck from the Red Tide crew, and the final armored-truck heist and escape by boat.
- **Side activities.** Taxi fares with tips and streak bonuses (press T in a taxi), vigilante missions (press T in a police car), 20 hidden packages, unique stunt jumps.
- **Weather.** Rain rolls in now and then: darker skies, shorter view distance, slippery roads. Police set up roadblocks at three stars and up.
- **Radio.** Three procedurally composed stations (synthwave, hip-hop, island pop) play in cars.
- **Saving.** Walk into the green **H** marker at your safehouse. Progress is also saved after each job.
- **Phones and tablets.** On-screen controls, a compact landscape layout and a lower graphics preset.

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
src/input.js       keyboard, mouse and touch input
tools/make-artifact.js   builds a single self-contained HTML file
```

`npm run dev` starts esbuild in watch-and-serve mode on port 8080.
