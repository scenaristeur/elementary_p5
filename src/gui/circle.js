class Cercle {
    constructor(p, id, color, radius, noteEmitter, afficheX, afficheY, instrument = "piano") {
        this.p = p;
        this.id = id;
        this.color = color;
        this.radius = radius * (this.id + 1);
        this.angle = 0;
        this.lastStepIndex = 0;
        this.noteEmitter = noteEmitter;
        this.afficheX = afficheX;
        this.afficheY = afficheY;
        this.instrument = instrument;
    }

    init() {
        this.lastStepIndex = 0;
        this.angle = 0
    }
    drawCircle(x, y) {
        this.p.noFill();
        this.p.stroke(this.color);
        this.p.circle(x, y, this.radius);
        this.p.text(temps[this.id], this.afficheX, this.afficheY + this.id * 20);
        this.p.text(steps[this.id], this.afficheX + 30, this.afficheY + this.id * 20);
    }

    drawNeedle(x, y) {
        this.p.push();
        this.p.translate(x, y);
        this.p.rotate(this.p.radians(this.angle) - Math.PI);
        this.p.line(0, 0, 0, this.radius / 2); // Adjust needle size to half the radius
        this.p.pop();
    }

    drawSteps(x, y) {
        const stepAngle = 360 / steps[this.id];
        for (let i = 0; i < steps[this.id]; i++) {
            this.p.push();
            this.p.translate(x, y);
            this.p.rotate(this.p.radians(i * stepAngle) - Math.PI / 2);
            this.p.rect(this.radius / 2, -2.5, 10, 10); // Draw a small square as a step
            this.p.pop();
        }
    }

    detectAndEmitTic() {
        const stepAngle = 360 / steps[this.id];
        const currentStepIndex = Math.floor(this.angle / stepAngle);
        if (steps[this.id] != 0 && currentStepIndex !== this.lastStepIndex) {
            const midiNote = 60 + (this.radius / 50) * 2; // Different MIDI note for each circle
            this.noteEmitter.emit("play", { midiNote, instrument: this.instrument });
            setTimeout(() => {
                this.noteEmitter.emit("stop", { midiNote, instrument: this.instrument });
                console.log("stop");
            }, 100);
            this.lastStepIndex = currentStepIndex;
        }
    }

    updateAngle(frameRate) {
        this.angle += (temps[this.id] / frameRate);
    }
}

export default Cercle;
