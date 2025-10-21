let synth = new WebAudioTinySynth({ quality: 1, useReverb: 0 });
// const timbres = {
//     0: '[{ w: "sine", v: .4, d: 0.7, r: 0.1, }, { w: "triangle", v: 3, d: 0.7, s: 0.1, g: 1, a: 0.01, k: -1.2 }]', // grand piano
//     1: '[{w:"sine",v:0.3,d:0.5,f:1,},{w:"triangle",v:5,t:3,f:-1,d:1,s:0.1,g:1,}]', // 25 accostic guitar nylon
//     2: '[{w:"sine",v:0.3,d:0.2,r:0.2,},{w:"sine",v:7,t:11,d:0.03,g:1,}]', //xylophone
//     3: '[{w:"sine",v:0.7,d:0.1,r:0.1,},{w:"sine",v:22,t:7,d:0.05,g:1,}]' // agogo
// }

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
        this.select = null
        synth.setProgram(this.id, this.id)
        // https://github.com/g200kg/webaudio-tinysynth/blob/master/soundedit.html
        this.select = this.p.createSelect();
        this.select.position(20 + this.id * 200, 400);
        for (var i = 0; i < 128; ++i) {
            // o.innerHTML = (i + 1) + " : " + synth.getTimbreName(0, i);
            // document.getElementById("prog").appendChild(o);
            this.select.option((i + 1) + " : " + synth.getTimbreName(0, i), i);
        }
        // this.select.color = this.color
        this.select.selected(this.id * 4);
        // console.log(this.select)
        // console.log(this.select.elt)//.parent()
        this.select.changed(this.stopSound)
        this.lastNote = 60
    }

    init() {
        this.lastStepIndex = 0;
        this.angle = 0
        this.stopSound()
        // synth.setTimbre(timbres[this.id])

    }
    drawCircle(x, y) {
        this.p.noFill();
        this.p.stroke(this.color);
        this.p.circle(x, y, this.radius);
        this.p.text(temps[this.id], this.afficheX, this.afficheY + this.id * 20);
        this.p.text(steps[this.id], this.afficheX + 30, this.afficheY + this.id * 20);
        this.p.text(this.lastNote, this.afficheX + 60, this.afficheY + this.id * 20);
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
        this.p.fill(this.color)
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
            // const midiNote = 60 + (this.radius / 50) * 2; // Different MIDI note for each circle
            // this.noteEmitter.emit("play", { midiNote, instrument: this.instrument });
            // setTimeout(() => {
            //     this.noteEmitter.emit("stop", { midiNote, instrument: this.instrument });
            //     console.log("stop");
            // }, 100);
            // let note = this.lastNote + this.getRandomIntInclusive(-2, 2)
            let note = this.getDoMaj()
            let prog = synth.getTimbreName(0, this.select.selected())
            synth.send([0xc0, this.select.selected()]);
            synth.send([0x90, note, this.getRandomIntInclusive(20, 60)]); // channel/note, velocity
            // console.log("send", this.select.selected(), prog, note)
            this.lastStepIndex = currentStepIndex;
            this.lastNote = note
        }
    }
    stopSound() {
        if (synth) {
            // synth.send([0xc0, p]);
            synth = new WebAudioTinySynth({ quality: 1, useReverb: 0 });
            synth.setProgram(this.id, this.id)
        }
    }

    updateAngle(frameRate) {
        this.angle += (temps[this.id] / frameRate);
    }

    getDoMaj() {
        // let dogamme = [60, 64, 67, 71]
        let dogamme = [60, 62, 64, 65, 69, 71]
        return dogamme[Math.floor(Math.random() * dogamme.length)];
    }
    getRandomIntInclusive(min, max) {
        const minCeiled = Math.ceil(min);
        const maxFloored = Math.floor(max);
        return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled); // The maximum is inclusive and the minimum is inclusive
    }


}

export default Cercle;
