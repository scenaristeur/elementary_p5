import Cercle from "./circle";


console.log('Chargement de p5');
let afficheX = 310
let afficheY = 30
let selects = []

class P5Sketch {
    constructor(p, noteEmitter) {
        this.p = p;
        this.radius = 50;

        this.gui = null;

        this.noteEmitter = noteEmitter;

        this.circles = [
            new Cercle(p, 0, "red", this.radius, this.noteEmitter, afficheX, afficheY, "piano"),
            new Cercle(p, 1, "green", this.radius, this.noteEmitter, afficheX, afficheY, "guitar"),
            new Cercle(p, 2, "blue", this.radius, this.noteEmitter, afficheX, afficheY),
            new Cercle(p, 3, "yellow", this.radius, this.noteEmitter, afficheX, afficheY),
        ];

    }

    async setup() {
        let p5canvas = this.p.createCanvas(400, 300);
        for (const circle of this.circles) {
            await circle.init();
            // selects[circle.id] = createSelect();
            // selects[circle.id].position(0 + circle.id * 150, 500);
        }
    }

    draw() {
        this.p.background(25);
        if (reset == true) {
            this.circles.forEach(circle => {
                circle.init();
            })
            reset = false;
        }
        const centerX = this.p.width / 2;
        const centerY = this.p.height / 2;

        this.p.noFill();

        this.circles.forEach(circle => {
            // circle.updateAngle(this.p.frameRate(), temps[this.circles.indexOf(circle)]);
            circle.drawCircle(centerX, centerY);
            circle.drawNeedle(centerX, centerY);
            circle.drawSteps(centerX, centerY);
            circle.detectAndEmitTic(centerX, centerY);
        });



        if (isRotating) { // Use global isRotating variable
            this.circles.forEach(circle => {
                circle.updateAngle(this.p.frameRate());
            });
        }

    }
}

export default P5Sketch;
