# elementary-webmidi-demo

![alt text](image.png)

# docs

- https://www.youtube.com/watch?v=xIOpQbL9tAM
- https://synth.playtronica.com/
- https://www.theaudioprogrammer.com/tutorials
- https://github.com/g200kg/webaudio-tinysynth web audio synths
- https://github.com/jazz-soft/test-midi-files
- 128 instruments https://musicordes.fr/tableau-des-128-instruments-general-midi/
- p5js controlled by midi keyboard https://editor.p5js.org/mrbombmusic/sketches/AHwJyjCaH
- p5js onion https://www.youtube.com/watch?v=cRzHaiL9HCE pendulum https://www.youtube.com/watch?v=GqVyz-8AGcA, rainbow pendulum https://www.youtube.com/watch?v=WeSytBEVtL8 , hexagonal https://www.youtube.com/watch?v=6ZOn9nCIjVc
- coding adventure https://www.youtube.com/watch?v=4fkRdKQ3DSM&list=PLnJOmsprq3bErSNvxK0OV-Adh1uxRhVdo

# midi all messages

webmidi lib does not catch knobs messages
-> https://editor.p5js.org/mrbombmusic/sketches/AHwJyjCaH

- minilab mk2 manual : https://www.arturia.com/fr/products/hybrid-synths/minilab-mkii/resources

# timbre editor :

https://g200kg.github.io/webaudio-tinysynth/soundedit.html

This repository demonstrates how to use Elementary Audio with the Web MIDI API in a web app. For a tour of the app, see the [tutorial](https://www.elementary.audio/docs/tutorials/web-midi) which is also available in [TUTORIAL.md](TUTORIAL.md).

## Setup

Install dependencies.

```shell
npm install
```

## Develop

Work on the application in local development.

```shell
npm run dev
```

Navigate to `localhost:5173` in your web browser.

## Build

Export a static build.

```shell
npm run build
```

The build outputs a static site to the `dist` directory.
