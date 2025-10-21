import Emittery from "emittery";
import "./style.css";
import * as ui from "./ui";
import { Engine } from "./audio/engine";
import { Midi } from "./midi";
// import { MidiApi } from "./midi_api";
import { Synth, computeFrequency } from "./audio/synth";
import P5Sketch from "./gui/sketch";
import P5SketchNotes from "./gui/sketch-notes";
import minilab_mk2_mapping from './midi_mapping/minilab_mk2.json';


if (navigator.requestMIDIAccess) {
  console.log('This browser supports WebMIDI!');
} else {
  console.log('WebMIDI is not supported in this browser.');
}

const noteEmitter = new Emittery();
const engine = new Engine();
const midi = new Midi(noteEmitter);
// const midiApi = new MidiApi(noteEmitter);
const synth = new Synth();

console.log('Initialisation de P5Sketch');
new p5((p) => {
  const p5Instance = new P5Sketch(p, noteEmitter);
  p.setup = p5Instance.setup.bind(p5Instance);
  p.draw = p5Instance.draw.bind(p5Instance);
}, document.getElementById('p5-panel'));

new p5((p) => {
  const p5Instance = new P5SketchNotes(p, noteEmitter);
  p.setup = p5Instance.setup.bind(p5Instance);
  p.draw = p5Instance.draw.bind(p5Instance);
}, document.getElementById('p5-notes'));

ui.init(getStarted);

// Play note and update indicators
noteEmitter.on("play", ({ midiNote, instrument }) => {
  console.log("noteemitter", midiNote)
  engine.render(synth.playNote(midiNote, instrument));
  ui.setMIDINote(midiNote);
  ui.setFrequency(computeFrequency(midiNote));
});

// Stop note
noteEmitter.on("stop", ({ midiNote, instrument }) => {
  engine.render(synth.stopNote(midiNote, instrument));
});

// Stop all notes
noteEmitter.on("stopAll", () => {
  engine.render(synth.stopAllNotes());
});

/** Initialize WebMidi, web audio, and Elementary audio on
 * first user interaction. Display MIDI note and frequency
 * indicators.
 *
 * @returns {void}
 */
async function getStarted() {
  await midi.initialize(displayControllers);
  // await midiApi.initialize(displayControllers)
  await engine.initialize();
  ui.getStarted();
}

/** Display available controllers and wire them up with
 * set controller event handlers.
 *
 * @param {string[]} controllers
 * @param {string} selectedController
 */
function displayControllers(controllers, selectedController) {
  ui.setControllers(controllers, selectedController, setController);
}

/** Set the active controller.
 *
 * @param {string} controller The selected controller.
 */
function setController(controller) {
  midi.setController(controller);
  ui.selectController(controller);
}

// Midi Navigator 

let type, device, value;


if (navigator.requestMIDIAccess) {
  console.log('This browser supports WebMIDI!');
} else {
  console.log('WebMIDI is not supported in this browser.');
}

navigator.requestMIDIAccess()
  .then(onMIDISuccess, onMIDIFailure);

function onMIDISuccess(midiAccess) {
  console.log(midiAccess);

  var inputs = midiAccess.inputs;
  var outputs = midiAccess.outputs;
  for (var input of midiAccess.inputs.values()) {
    input.onmidimessage = getMIDIMessage;
    console.log(input);
  }
}

function onMIDIFailure() {
  console.log('Could not access your MIDI devices.');
  access.onstatechange = (event) => {
    // Print information about the (dis)connected MIDI controller
    console.log(event.port.name, event.port.manufacturer, event.port.state);
  };
}


function getMIDIMessage(midiMessage) {
  // console.log(midiMessage)
  value = midiMessage.data[2];
  device = midiMessage.data[1];

  type = midiMessage.data[0];
  // console.log(midiMessage.target.name, "value", value, "channel", channel, "on", on)
  console.log(type, device, value)
  let actor = getMapping(type, device)
  actor.value = value
  console.table(actor)

}

function getMapping(type, device) {
  let t = undefined
  let octave = undefined
  switch (type) {
    case 176:
      t = "knobs"
      break;
    case 169:
    case 153:
    case 137:
      t = "pads"
      break;
    case 144:
    case 128:
      t = "notes"
      octave = Math.round(device / 12) // - 5
      device = device % 12
      break;
    default:
      console.log("unknown type ", type)
      break;
  }

  let actor = minilab_mk2_mapping[t][device] || { name: "device inconnu, verifiez le mapping " + type + " " + device, }
  if (octave != undefined) { actor.octave = octave }
  actor.device = device
  actor.type = t
  return actor
}
