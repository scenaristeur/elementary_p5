import Cercle from "./circle";


console.log('Chargement de p5');
let afficheX = 310
let afficheY = 30
let p5canvas
let circles = []

class P5Sketch {
    constructor(p, noteEmitter) {
        this.p = p;
        this.radius = 50;

        this.gui = null;

        this.noteEmitter = noteEmitter;

        circles = [
            new Cercle(p, 3, "yellow", this.radius, this.noteEmitter, afficheX, afficheY),
            new Cercle(p, 2, "blue", this.radius, this.noteEmitter, afficheX, afficheY),
            new Cercle(p, 1, "green", this.radius, this.noteEmitter, afficheX, afficheY, "guitar"),
            new Cercle(p, 0, "red", this.radius, this.noteEmitter, afficheX, afficheY, "piano"),
        ];
        // this.p5canvas = null

    }

    async setup() {
        p5canvas = this.p.createCanvas(400, 300);
        p5canvas.mouseClicked(this.handleClick)
        for (const circle of circles) {
            await circle.init();
            // selects[circle.id] = createSelect();
            // selects[circle.id].position(0 + circle.id * 150, 500);
        }
    }

    draw() {
        this.p.background(25);
        if (reset == true) {
            circles.forEach(circle => {
                circle.init();
            })
            reset = false;
        }
        const centerX = this.p.width / 2;
        const centerY = this.p.height / 2;

        this.p.noFill();

        circles.forEach(circle => {
            // circle.updateAngle(this.p.frameRate(), temps[circles.indexOf(circle)]);
            circle.drawCircle(centerX, centerY);
            circle.drawNeedle(centerX, centerY);
            circle.drawSteps(centerX, centerY);
            circle.detectAndEmitTic(centerX, centerY);
        });



        if (isRotating) { // Use global isRotating variable
            circles.forEach(circle => {
                circle.updateAngle(this.p.frameRate());
            });
        }


        this.p.fill(255)
        this.p.text(mouseX, 100, 200);
        this.p.text(mouseY, 100, 220);
    }

    handleClick(e) {
        console.log(e)
        loadPixels();
        console.log(pixels)
        // let c = p5canvas.pixels(mouseX, mouseY);
        // console.log(c)
        // for (const circle of circles) {
        //     console.l
        // }
    }
}

export default P5Sketch;
