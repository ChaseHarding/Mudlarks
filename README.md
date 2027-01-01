# Mudlarks

A 3D squad shooter that runs in the browser. You are a rifle soldier with the Mudlarks, marsh infantry pushing through robot lines in a dust storm. First or third person, with mouse and keyboard or touch.

## Play

Open `index.html` in a browser. It needs an internet connection the first time, to load three.js and the font.

To play it from a link, turn on GitHub Pages: Settings > Pages > Deploy from a branch > `main`, `/ (root)`.

## Missions

1. The bell yard: push through the line in a dust storm.
2. The Iron Strand: ride the first boat of a beach landing, breach the sea wall and bring down a walking furnace.

## Controls

| Key | Action |
|---|---|
| WASD, Shift, Space | Move, sprint, jump |
| C | Crouch, or slide while sprinting |
| Left click, right click | Fire, aim |
| R, G | Reload, throw a charge |
| F | Send the squad forward or call it back |
| E | Help someone up, set the mortar charge |
| V | Switch view |

## Files

- `index.html`: the whole game, ready to run. Make changes here.
- `robot.js`: the enemy robot model.
- `soldier.js`: the soldier and rifle models.
- `army.js`: tiny versions of both, used for the crowds in mission two.
- `source/`: the mission code (`war.js`), dust storm (`vol.js`), air battle (`sky.js`) sound and music (`snd.js`) and mission two (`l2.js`) on their own, for reading. The game does not load them.

## Credits

- Enemy robots: [Robot M.A.N.U.L.](https://sketchfab.com/3d-models/robot-manul-9e95bc80bfa643d8b890cfa4f83e8b3d) by [Milin Andrei](https://sketchfab.com/milinam2002), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Modified: recoloured, re-posed and re-equipped. Keep this credit if you share the game.
- [three.js](https://threejs.org), MIT licence.
