function setup() {
  //createCanvas(400, 400);
  createCanvas(windowWidth, windowHeight);
  background("#d7e3fc")
}

function draw() { // 畫圖中，每秒會執行60次
// background(220); // 背景顏色，顏色為灰色，數字越大越白(最大值到255)，數字越小越黑(最小值到0)
// background(255,255,0); // 背景顏色，顏色為黃色，RGB第一個數字為紅色的值，第二個數字為綠色的值，第三個數字為藍色的值
// background(255,0,255,127); // 背景顏色，顏色為紫色，RGB(紅、綠、藍、透明度)
// background("#ffd60a"); // /FF:255
//background("#d7e3fc"); // 背景顏色，顏色為藍色，使用十六進位的方式定義顏色

fill(0, mouseX % 255, mouseY % 255);
// 填充顏色，滑鼠X與Y座標影響顏色
// % 代表求餘數，mouseX滑鼠X座標除以255的餘數，數值會在0~254之間

ellipse(mouseX, mouseY, 50, 50);
// 畫圓：第一個數字是圓心的X座標，第二個是Y座標，第三第四是寬和高
}

function windowResized() {
resizeCanvas(windowWidth, windowHeight); // 畫布可以重新定義寬與高
}
