let gui, bdr, s = 80, b = 55;
temps = [100, 100, 100, 100];

function setup() {
    let p5canvas = createCanvas(640, 310);
    p5canvas.parent('p5-panel')
    gui = GUI.get(p5canvas);
    createGUI();
}

function draw() {
    // push();
    // colorMode(HSB, 360, 100, 100);
    // background(temps[0], s, b);
    // colorMode(RGB, 255); noStroke(); fill(96);
    // rect(...bdr);
    // pop();
    gui.draw();
}

function createGUI() {
    gui.scheme('rouge').textSize(16);
    let grid = gui.grid(70, 50, 500, 210);
    grid.insets(6, 3).size([30, 5, 30, 5, 30], [30, 30, 150]);
    // temps 0 rouge
    // gui.label('lbl0', ...grid.cell(0, 0, 1, 1)).scheme('rouge').text('HUE');
    gui.label('lblRouge', ...grid.cell(0, 1, 1, 1)).scheme('red').text(temps[0]);
    gui.knob('knbRouge', ...grid.cell(0, 2, 1, 1));
    gui.$('knbRouge').scheme('red').transparent().track(16).mode('a')
        .limits(0, 360).value(temps[0]).ticks(8, 3)
        .setAction(info => {
            temps[0] = round(info.value % 360); gui.$('lblRouge').text(nfs(temps[0], 0, 0));
        })
    // temps 1 vert
    gui.label('lbl1', ...grid.cell(2, 0, 1, 1)).scheme('green').text('SATURATION');
    gui.label('lblSat', ...grid.cell(2, 1, 1, 1)).scheme('green').text(s);
    gui.knob('knbSat', ...grid.cell(2, 2, 1, 1));
    gui.$('knbSat').scheme('green').transparent().track(16).mode('a')
        // .turnangle(300)
        .limits(0, 100).value(s).ticks(10, 2)
        .setAction(info => {
            s = info.value; gui.$('lblSat').text(nfs(s, 1, 1));
        })
    // temps 2 bleu
    gui.label('lbl2', ...grid.cell(4, 0, 1, 1)).scheme('green').text('BRIGHTNESS');
    gui.label('lblBri', ...grid.cell(4, 1, 1, 1)).scheme('green').text(b);
    gui.knob('knbBri', ...grid.cell(4, 2, 1, 1));
    gui.$('knbBri').scheme('green').transparent().track(16).mode('a')
        // .turnangle(300)
        .limits(0, 100).value(b).ticks(10, 2)
        .setAction(info => {
            b = info.value; gui.$('lblBri').text(nfs(b, 1, 1));
        })
    // temps 3 jaune
    // ...

    // Grid border
    bdr = grid.border(0, 0, grid.nbrCols, grid.nbrRows);
}