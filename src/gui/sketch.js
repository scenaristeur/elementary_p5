console.log('Chargement de p5');

class P5Sketch {
    constructor(p) {
        this.p = p;
        this.radius = 50;

        this.gui = null;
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
        // this.p.fill(255, 0, 0);
        this.p.text(temps[0], centerX + 120, centerY - 40);

        this.p.stroke(0, 255, 0);
        this.p.circle(centerX, centerY, this.radius * 2);
        // this.p.fill(0, 255, 0);
        this.p.text(temps[1], centerX + 120, centerY - 20);

        this.p.stroke(0, 0, 255);
        this.p.circle(centerX, centerY, this.radius * 3);
        // this.p.fill(0, 0, 255);
        this.p.text(temps[2], centerX + 120, centerY + 20);

        this.p.stroke(255, 255, 0);
        this.p.circle(centerX, centerY, this.radius * 4);
        // this.p.fill(255, 255, 0);
        this.p.text(temps[3], centerX + 120, centerY + 40);
        this.p.text(s, centerX, centerY + 10);
    }

}

export default P5Sketch;
