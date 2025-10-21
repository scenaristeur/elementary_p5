let gui, bdr,
    temps = [90, 45, 30, 36],
    steps = [8, 4, 6, 12],
    notes = {
        0: [{ note: 60, velocity: 40, offset: -10 }],
        1: [],
        2: [],
        3: []
    }
isRotating = false; // Global variable to control rotation
reset = false,
    edit = null


function setup() {
    let p5canvas = createCanvas(640, 310);
    p5canvas.parent('p5-knobs')
    gui = GUI.get(p5canvas);
    createGUI();
}

function draw() {
    gui.draw();
}

function createGUI() {
    gui.scheme('yellow').textSize(16);
    let grid = gui.grid(70, 50, 550, 260).cols(8); // Increase columns to 8
    console.log("grid", grid)
    grid.insets(8, 3).size([20, 5, 20, 5, 20, 5, 20, 5], [30, 30, 150]); // Reduce knob size to 20

    // temps 0 rouge
    gui.label('rouge', ...grid.cell(0, 0, 1, 1)).scheme('red').text('ROUGE');
    gui.label('lblRouge', ...grid.cell(0, 1, 1, 1)).scheme('red').text(temps[0]);

    gui.knob('knbRouge', ...grid.cell(0, 2, 1, 1));
    gui.$('knbRouge').scheme('red').transparent().track(16).mode('a')
        .limits(0, 360).value(temps[0]).ticks(8, 3)
        .setAction(info => {
            temps[0] = round(info.value % 360); gui.$('lblRouge').text(nfs(temps[0], 0, 0));
        })

    // temps 1 vert
    gui.label('vert', ...grid.cell(2, 0, 1, 1)).scheme('green').text('VERT');
    gui.label('lblVert', ...grid.cell(2, 1, 1, 1)).scheme('green').text(temps[1]);
    gui.knob('knbVert', ...grid.cell(2, 2, 1, 1));
    gui.$('knbVert').scheme('green').transparent().track(16).mode('a')
        .limits(0, 360).value(temps[1]).ticks(8, 3)
        .setAction(info => {
            temps[1] = round(info.value % 360); gui.$('lblVert').text(nfs(temps[1], 0, 0));
        })

    // temps 2 bleu
    gui.label('bleu', ...grid.cell(4, 0, 1, 1)).scheme('blue').text('BLEU');
    gui.label('lblBleu', ...grid.cell(4, 1, 1, 1)).scheme('blue').text(temps[2]);
    gui.knob('knbBleu', ...grid.cell(4, 2, 1, 1));
    gui.$('knbBleu').scheme('blue').transparent().track(16).mode('a')
        .limits(0, 360).value(temps[2]).ticks(8, 3)
        .setAction(info => {
            temps[2] = round(info.value % 360); gui.$('lblBleu').text(nfs(temps[2], 0, 0));
        })

    // temps 3 jaune
    gui.label('jaune', ...grid.cell(6, 0, 1, 1)).scheme('yellow').text('JAUNE');
    gui.label('lblJaune', ...grid.cell(6, 1, 1, 1)).scheme('yellow').text(temps[3]);
    gui.knob('knbJaune', ...grid.cell(6, 2, 1, 1));
    gui.$('knbJaune').scheme('yellow').transparent().track(16).mode('a')
        .limits(0, 360).value(temps[3]).ticks(8, 3)
        .setAction(info => {
            temps[3] = round(info.value % 360); gui.$('lblJaune').text(nfs(temps[3], 0, 0));
        })

    // Start/Stop button
    gui.button('startStopBtn', 50, 10, 200, 26)
        .text(isRotating ? 'Stop' : 'Start')
        .scheme(isRotating ? 'red' : 'green')
        .setAction((info) => {
            isRotating = !isRotating;
            gui.$('startStopBtn').text(isRotating ? 'Stop' : 'Start').scheme(isRotating ? 'red' : 'green');
        });

    // Reset button
    gui.button('resetBtn', 250, 10, 200, 26)
        .text('Reset')
        .scheme('gray')
        .setAction((info) => {
            reset = true
        });

    // sliders
    gui.slider('sldRouge', 50, 270, width - 100, 10).scheme('red')
        .opaque() // make the control background opaque
        .ticks(2, 10) // Make major and minor ticks
        .limits(1, 24) // Set the min and max permitted value 
        .value(steps[0])
        .setAction((info) => {
            steps[0] = round(info.value % 24)
        }
        );
    gui.slider('sldVert', 50, 280, width - 100, 10).scheme('green')
        .opaque() // make the control background opaque
        .ticks(2, 10) // Make major and minor ticks
        .limits(1, 24) // Set the min and max permitted value 
        .value(steps[1])
        .setAction((info) => {
            steps[1] = round(info.value % 24)
        }
        );
    gui.slider('sldBleu', 50, 290, width - 100, 10).scheme('blue')
        .opaque() // make the control background opaque
        .ticks(2, 10) // Make major and minor ticks
        .limits(1, 24) // Set the min and max permitted value 
        .value(steps[2])
        .setAction((info) => {
            steps[2] = round(info.value % 24)
        }
        );
    gui.slider('slJaune', 50, 300, width - 100, 10).scheme('yellow')
        .opaque() // make the control background opaque
        .ticks(2, 10) // Make major and minor ticks
        .limits(1, 24) // Set the min and max permitted value 
        .value(steps[3])
        .setAction((info) => {
            steps[3] = round(info.value % 24)
        }
        );

    gui.button('editRouge', 0, 20, 20, 20)
        .text('edit')
        .scheme('red')
        .setAction((info) => {
            edit == 0 ? edit = null : edit = 0
        });
    gui.button('editVert', 0, 50, 20, 20)
        .text('edit')
        .scheme('green')
        .setAction((info) => {
            edit == 1 ? edit = null : edit = 1
        });
    gui.button('editBleu', 0, 80, 20, 20)
        .text('edit')
        .scheme('blue')
        .setAction((info) => {
            edit == 2 ? edit = null : edit = 2
        });
    gui.button('editJaune', 0, 110, 20, 26)
        .text('edit')
        .scheme('yellow')
        .setAction((info) => {
            edit == 3 ? edit = null : edit = 3
        });

    // gui.knob('note1', 0, 110);
    // gui.$('note1').scheme('orange').transparent().track(16).mode('a')
    //     .limits(0, 360).value(temps[3]).ticks(8, 3)
    //     .setAction(info => {
    //         console.log(info)
    //         // temps[3] = round(info.value % 360);
    //         //gui.$('lblJaune').text(nfs(temps[3], 0, 0));
    //     })

    // Grid border
    bdr = grid.border(0, 0, grid.nbrCols, grid.nbrRows);
}
