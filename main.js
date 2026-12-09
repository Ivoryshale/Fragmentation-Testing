//Setup
import CreateWall from "./CreateWall.js"

//Canvas
const Canvas = document.createElement("canvas");
Canvas.height = "800";
Canvas.width = "1600"
document.body.append(Canvas);

CreateWall(Canvas, 20, 10, 100, 100, 0.8);
