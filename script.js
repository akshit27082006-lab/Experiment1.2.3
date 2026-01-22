const svg = document.getElementById("canvas");
const colorPicker = document.getElementById("colorPicker");

let drawing = false;
let line;
let elements = [];

svg.addEventListener("mousedown", (e) => {
    drawing = true;

    const pt = getMousePosition(e);

    line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", pt.x);
    line.setAttribute("y1", pt.y);
    line.setAttribute("x2", pt.x);
    line.setAttribute("y2", pt.y);
    line.setAttribute("stroke", colorPicker.value);
    line.setAttribute("stroke-width", 2);

    svg.appendChild(line);
    elements.push(line);
});

svg.addEventListener("mousemove", (e) => {
    if (!drawing) return;

    const pt = getMousePosition(e);
    line.setAttribute("x2", pt.x);
    line.setAttribute("y2", pt.y);
});

svg.addEventListener("mouseup", () => {
    drawing = false;
});

function getMousePosition(evt) {
    const pt = svg.createSVGPoint();
    pt.x = evt.clientX;
    pt.y = evt.clientY;

    return pt.matrixTransform(svg.getScreenCTM().inverse());
}

function undo() {
    const last = elements.pop();
    if (last) svg.removeChild(last);
}
