let input;
let slider;
let button;
let isBouncing = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  // 建立文字輸入框，並設定預設文字與位置
  input = createInput('Hello');
  input.position(20, 20);
  input.style('font-size', '30px');
  input.style('background-color', '#f7e1d7');
  input.style('color', '#0077b6');
  
  // 建立滑桿：最小值15，最大值80，預設值30
  slider = createSlider(15, 80, 30);
  // 設定滑桿位置：位於輸入框右側 20px，並垂直置中
  slider.position(input.x + input.elt.offsetWidth + 20, input.y + (input.elt.offsetHeight - slider.elt.offsetHeight) / 2);
  
  // 建立跳動按鈕
  button = createButton('跳動');
  button.position(slider.x + slider.elt.offsetWidth + 20, 20);
  button.mousePressed(() => {
    isBouncing = !isBouncing;
  });
}

function draw() {
  background(220);
  
  let txt = input.value();
  textSize(slider.value());
  textAlign(LEFT, CENTER); // 設定文字垂直置中
  
  let w = textWidth(txt) + 10; // 計算文字寬度並加上 10px 的間距
  
  // 若有輸入文字，則使用迴圈在水平方向重複繪製直到填滿寬度
  if (txt.length > 0) {
    for (let y = 100; y < height; y += 50) {
      for (let x = 0; x < width; x += w) {
        // 如果開啟跳動模式，計算 Y 軸偏移量
        let yOffset = 0;
        if (isBouncing) {
          yOffset = sin(frameCount * 0.1) * 10;
        }
        text(txt, x, y + yOffset);
      }
    }
  }
}
