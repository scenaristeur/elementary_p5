let p5canvas

class P5SketchNotes {
    constructor(p, noteEmitter) {
        this.p = p;
        this.radius = 50;

        this.gui = null;

        this.noteEmitter = noteEmitter;

        // this.p5canvas = null

    }

    async setup() {
        p5canvas = this.p.createCanvas(1000, 200);


    }

    draw() {
        this.p.background(25);

        if (edit != null) {
            this.p.text(edit, 100, 100);
        }
    }
}

export default P5SketchNotes;
