import Emittery from "emittery";
import "./style.css";
import * as ui from "./ui";
import { Engine } from "./audio/engine";
import { Midi } from "./midi";
import { Synth, computeFrequency } from "./audio/synth";
import P5Sketch from "./gui/sketch";
import P5SketchNotes from "./gui/sketch-notes";



const noteEmitter = new Emittery();
const engine = new Engine();
const midi = new Midi(noteEmitter);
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
