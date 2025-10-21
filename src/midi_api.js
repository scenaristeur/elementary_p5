let channel, value, on;

export class MidiApi {
    noteEmitter;
    selectedInput;

    constructor(noteEmitter) {
        this.noteEmitter = noteEmitter;
        this.selectedInput = null;
    }


    async initialize() {
        try {
            if (navigator.requestMIDIAccess) {
                console.log('This browser supports WebMIDI!');
            } else {
                console.log('WebMIDI is not supported in this browser.');
            }

            navigator.requestMIDIAccess()
                .then(this.onMIDISuccess, this.onMIDIFailure);
        } catch (e) {
            console.log(e)
        }
    }


    onMIDISuccess(midiAccess) {

        console.log("midiAccess ok", midiAccess);

        var inputs = midiAccess.inputs;
        var outputs = midiAccess.outputs;
    }

    onMIDIFailure() {
        console.log('Could not access your MIDI devices.');
    }
    getMIDIMessage(midiMessage) {
        value = midiMessage.data[2];
        channel = midiMessage.data[1];

        on = midiMessage.data[0];
        console.log(value, channel, on)

    }
    onMIDISuccess(midiAccess) {
        let getMIDIMessage = this.getMIDIMessage
        console.log(midiAccess)
        for (var input of midiAccess.inputs.values()) {
            input.onmidimessage = getMIDIMessage;
            console.log(input);
        }
    }


}