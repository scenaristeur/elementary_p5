console.log('Chargement de p5');

class P5Sketch {
    constructor(p) {
        this.p = p;
        this.radius = 50;

        this.gui = null;
        this.startButton = this.p.createButton('Start');
        this.startButton.position(10, 10);
        this.startButton.mousePressed(() => this.toggleRotation(true));

        this.stopButton = this.p.createButton('Stop');
        this.stopButton.position(100, 10);
        this.stopButton.mousePressed(() => this.toggleRotation(false));

        this.isRotating = false;
        this.angle = [0, 0, 0, 0];
    }

    drawNeedle(x, y, radius, angle) {
        this.p.push();
        this.p.translate(x, y);
        this.p.rotate(this.p.radians(angle));
        this.p.line(0, -radius, 0, radius);
        this.p.pop();
    }

    setup() {
        let p5canvas = this.p.createCanvas(800, 600);
        console.log('Création du canvas en 800*600');
    }

    draw() {
        this.p.background(255);
        const centerX = this.p.width / 2;
        const centerY = this.p.height / 2;

        this.p.noFill();

        this.p.stroke(255, 0, 0);
        this.p.circle(centerX, centerY, this.radius);
        this.drawNeedle(centerX, centerY, this.radius, this.angle[0]);
        // this.p.fill(255, 0, 0);
        this.p.text(temps[0], centerX + 120, centerY - 40);

        this.p.stroke(0, 255, 0);
        this.p.circle(centerX, centerY, this.radius * 2);
        this.drawNeedle(centerX, centerY, this.radius * 2, this.angle[1]);
        // this.p.fill(0, 255, 0);
        this.p.text(temps[1], centerX + 120, centerY - 20);

        this.p.stroke(0, 0, 255);
        this.p.circle(centerX, centerY, this.radius * 3);
        this.drawNeedle(centerX, centerY, this.radius * 3, this.angle[2]);
        // this.p.fill(0, 0, 255);
        this.p.text(temps[2], centerX + 120, centerY + 20);

        this.p.stroke(255, 255, 0);
        this.p.circle(centerX, centerY, this.radius * 4);
        this.drawNeedle(centerX, centerY, this.radius * 4, this.angle[3]);
        // this.p.fill(255, 255, 0);
        this.p.text(temps[3], centerX + 120, centerY + 40);

        if (this.isRotating) {
            const frameRate = this.p.frameRate();
            this.angle[0] += (temps[0] / frameRate);
            this.angle[1] += (temps[1] / frameRate);
            this.angle[2] += (temps[2] / frameRate);
            this.angle[3] += (temps[3] / frameRate);
        }
    }

    toggleRotation(start) {
        this.isRotating = start;
    }
}

export default P5Sketch;
