//Setup
import CreateWall from "./CreateWall.js"

//Settings
let SettingsPanel = document.createElement("div");
SettingsPanel.style.width = "200px";
SettingsPanel.style.position = "fixed";
SettingsPanel.style.left = "0px";
SettingsPanel.style.top = "0px";
SettingsPanel.style.outline = "2px solid #000000";
document.body.append(SettingsPanel);

setInterval(() => {
    SettingsPanel.style.height = window.innerHeight + "px";
});

//FragmentWidth
let FragmentWidthLabel = document.createElement("label");
FragmentWidthLabel.innerHTML = "Fragment Width: ";

let FragmentWidthInput = document.createElement("input");
FragmentWidthInput.type = "number";
FragmentWidthInput.value = 50;

FragmentWidthLabel.append(FragmentWidthInput);
SettingsPanel.append(FragmentWidthInput);

//FragmentHeight
let FragmentHeightLabel = document.createElement("label");
FragmentHeightLabel.innerHTML = "Fragment Height: ";

let FragmentHeightInput = document.createElement("input");
FragmentHeightInput.type = "number";
FragmentHeightInput.value = 50;

FragmentHeightLabel.append(FragmentHeightInput);
SettingsPanel.append(FragmentHeightInput);

//Create Wall
let CreateWallButton = document.createElement("button");
CreateWallButton.innerHTML = "CreateWall"
CreateWallButton.addEventListener("click", () => {
    Canvas.getContext("2d").clearRect(0, 0, Canvas.width, Canvas.height)
    CreateWall(Canvas, 40, 20, FragmentWidthInput.value, 50, 0.8);
});
SettingsPanel.append(CreateWallButton);

  
//Canvas
let Canvas = document.createElement("canvas");
Canvas.style.position = "fixed";
Canvas.style.left = "200px"
Canvas.height = "800";
Canvas.width = "1600";
document.body.append(Canvas);
