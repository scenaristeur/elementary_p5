
// import MakeKnobC from "./KnobMakerC";

// let colorKnob,
// let firstKnob
let guiNotes;

// knob https://editor.p5js.org/malavikahp/sketches/wEIO_7VzK

class P5SketchNotes {
    constructor(p, noteEmitter) {
        this.p = p;
        this.radius = 50;

        this.gui = null;

        this.noteEmitter = noteEmitter;

        // this.p5canvas = null

    }

    async setup() {
        let p5canvas2 = this.p.createCanvas(1024, 200);
        p5canvas2.parent("p5-notes")
        // guiNotes = GUI.get(p5canvas2);
        this.p.fill(240)
        // guiNotes.button('btn0', 50, 600, 100, 25).text('Click me!')
        //     .textSize(15).scheme('red');
        // colorKnob = new MakeKnobC("red", 100, 100, 700, 0, 255, 0, 1, "Background", [0, 200, 200], 18);
    }

    draw() {
        this.p.background(25);
        push();
        if (edit != null) {
            this.p.text(edit, 100, 10);
            if (sliders[edit] == undefined) {
                sliders[edit] = []
            }
            this.p.text("STEPS : " + steps[edit], 10, 190)
            this.p.text(JSON.stringify(notes[edit]), 100, 50)
            for (let i = 0; i < Math.max(notes[edit].length, steps[edit]); i++) {
                let note = notes[edit][i] || { note: 60, velocity: 40, offset: -10 }
                console.log(note)
                let x = 100
                let n = note.note
                let v = note.velocity
                let o = note.offset
                this.p.text(n, x, 100)
                this.p.text(v, x, 110)
                this.p.text(o, x, 120)
                // if (sliders[edit][i] == undefined) {
                //     sliders[edit][i] = createSlider(0, 255);
                //     sliders[edit][i].position(200 + x * i + 1, 500);
                //     sliders[edit][i].size(80);
                // }

                // firstKnob = new MakeKnobC("red", 100, x, 330, 0, 255, 0, 1, "Background", [0, 200, 200], 18);
                // firstKnob.update()
            }
            // for (const circle of circles) {
            //     await circle.init();
            //     // selects[circle.id] = createSelect();
            //     // selects[circle.id].position(0 + circle.id * 150, 500);
            // }
        }
        pop()
        // guiNotes.draw();
        // colorKnob.update();

    }

    mousePressed() {
        // colorKnob.active();
        // firstKnob.active()
    }

    mouseReleased() {
        // colorKnob.inactive();
        // firstKnob.inactive()
    }
}

export default P5SketchNotes;
