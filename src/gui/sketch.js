
console.log('Chargement de p5');
let afficheX = 320
let afficheY = 30

class P5Sketch {
    constructor(p, noteEmitter) {
        this.p = p;
        this.radius = 50;

        this.gui = null;
        this.angle = [0, 0, 0, 0];
        this.lastStepIndex0 = -1;
        this.lastStepIndex1 = -1;
        this.lastStepIndex2 = -1;
        this.lastStepIndex3 = -1;

        this.noteEmitter = noteEmitter
    }

    drawNeedle(x, y, radius, angle) {
        this.p.push();
        this.p.translate(x, y);
        this.p.rotate(this.p.radians(angle) - Math.PI);
        this.p.line(0, 0, 0, radius / 2); // Adjust needle size to half the radius
        this.p.pop();
    }

    drawSteps(x, y, radius, numSteps) {
        const stepAngle = 360 / numSteps;
        for (let i = 0; i < numSteps; i++) {
            this.p.push();
            this.p.translate(x, y);
            this.p.rotate(this.p.radians(i * stepAngle) - Math.PI / 2);
            this.p.rect(radius / 2, -2.5, 10, 10); // Draw a small square as a step
            this.p.pop();
        }
    }

    setup() {
        let p5canvas = this.p.createCanvas(400, 300);
    }

    draw() {
        this.p.background(25);
        if (reset == true) {
            this.angle = [0, 0, 0, 0];
            this.lastStepIndex0 = -1;
            this.lastStepIndex1 = -1;
            this.lastStepIndex2 = -1;
            this.lastStepIndex3 = -1;
            reset = false;
        }
        const centerX = this.p.width / 2;
        const centerY = this.p.height / 2;

        this.p.noFill();

        this.p.stroke(255, 0, 0);
        this.p.circle(centerX, centerY, this.radius);
        this.drawNeedle(centerX, centerY, this.radius, this.angle[0]);
        this.drawSteps(centerX, centerY, this.radius, steps[0]);
        // this.p.fill(255, 0, 0);
        this.p.text(temps[0], afficheX, afficheY);
        this.p.text(steps[0], afficheX + 30, afficheY);

        this.p.stroke(0, 255, 0);
        this.p.circle(centerX, centerY, this.radius * 2);
        this.drawNeedle(centerX, centerY, this.radius * 2, this.angle[1]);
        this.drawSteps(centerX, centerY, this.radius * 2, steps[1]);
        // this.p.fill(0, 255, 0);
        this.p.text(temps[1], afficheX, afficheY + 20);
        this.p.text(steps[1], afficheX + 30, afficheY + 20);

        this.p.stroke(0, 0, 255);
        this.p.circle(centerX, centerY, this.radius * 3);
        this.drawNeedle(centerX, centerY, this.radius * 3, this.angle[2]);
        this.drawSteps(centerX, centerY, this.radius * 3, steps[2]);
        // this.p.fill(0, 0, 255);
        this.p.text(temps[2], afficheX, afficheY + 40);
        this.p.text(steps[2], afficheX + 30, afficheY + 40);

        this.p.stroke(255, 255, 0);
        this.p.circle(centerX, centerY, this.radius * 4);
        this.drawNeedle(centerX, centerY, this.radius * 4, this.angle[3]);
        this.drawSteps(centerX, centerY, this.radius * 4, steps[3]);
        // this.p.fill(255, 255, 0);
        this.p.text(temps[3], afficheX, afficheY + 60);
        this.p.text(steps[3], afficheX + 30, afficheY + 60);

        if (isRotating) { // Use global isRotating variable
            const frameRate = this.p.frameRate();
            this.angle[0] += (temps[0] / frameRate);
            this.angle[1] += (temps[1] / frameRate);
            this.angle[2] += (temps[2] / frameRate);
            this.angle[3] += (temps[3] / frameRate);

            // Detection logic for the first circle
            const stepAngle0 = 360 / steps[0];
            const currentStepIndex0 = Math.floor(this.angle[0] / stepAngle0);
            if (steps[0] != 0 && currentStepIndex0 !== this.lastStepIndex0) {
                console.log("tic")
                const midiNote = 60
                this.noteEmitter.emit("play", { midiNote })
                setTimeout(() => {
                    this.noteEmitter.emit("stop", { midiNote })
                    console.log("stop")
                }, "100");

                this.lastStepIndex0 = currentStepIndex0;
            }
            // if (this.angle[0] % 360 === 0) {
            //     const midiNote = 62
            //     this.noteEmitter.emit("play", { midiNote })
            // }

            // Detection logic for the second circle
            const stepAngle1 = 360 / steps[1];
            const currentStepIndex1 = Math.floor(this.angle[1] / stepAngle1);
            if (steps[1] != 0 && currentStepIndex1 !== this.lastStepIndex1) {

                const midiNote = 64
                this.noteEmitter.emit("play", { midiNote })
                setTimeout(() => {
                    this.noteEmitter.emit("stop", { midiNote })
                    console.log("stop")
                }, "100");
                this.lastStepIndex1 = currentStepIndex1;
            }
            // if (this.angle[1] % 360 === 0) {
            //     const midiNote = 66
            //     this.noteEmitter.emit("play", { midiNote })
            // }

            // Detection logic for the third circle
            const stepAngle2 = 360 / steps[2];
            const currentStepIndex2 = Math.floor(this.angle[2] / stepAngle2);
            if (steps[2] != 0 && currentStepIndex2 !== this.lastStepIndex2) {
                const midiNote = 68
                this.noteEmitter.emit("play", { midiNote })
                setTimeout(() => {
                    this.noteEmitter.emit("stop", { midiNote })
                    console.log("stop")
                }, "100");
                this.lastStepIndex2 = currentStepIndex2;
            }
            // if (this.angle[2] % 360 === 0) {
            //     const midiNote = 70
            //     this.noteEmitter.emit("play", { midiNote })
            // }

            // Detection logic for the fourth circle
            const stepAngle3 = 360 / steps[3];
            const currentStepIndex3 = Math.floor(this.angle[3] / stepAngle3);
            if (steps[3] != 0 && currentStepIndex3 !== this.lastStepIndex3) {
                const midiNote = 72
                this.noteEmitter.emit("play", { midiNote })
                setTimeout(() => {
                    this.noteEmitter.emit("stop", { midiNote })
                    console.log("stop")
                }, "100");
                this.lastStepIndex3 = currentStepIndex3;
            }
            // if (this.angle[3] % 360 === 0) {
            //     const midiNote = 74
            //     this.noteEmitter.emit("play", { midiNote })
            // }
        }
    }
}

export default P5Sketch;
