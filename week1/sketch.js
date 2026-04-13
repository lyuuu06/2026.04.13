/**
 * p5_audio_visualizer
 * 這是一個結合 p5.js 與 p5.sound 的程式，載入音樂並循環播放，畫面上會有多個隨機生成的多邊形在視窗內移動反彈，且其大小會跟隨音樂的振幅（音量）即時縮放。
 */

// 全域變數
let shapes = [];
let song;
let amplitude;
// 外部定義的二維陣列，做為多邊形頂點的基礎座標
let points = [[-3, 5], [3, 7], [1, 5], [2, 4], [4, 3], [5, 2], [6, 2], [8, 4], [8, -1], [6, 0], [0, -3], [2, -6], [-2, -3], [-4, -2], [-5, -1], [-6, 1], [-6, 2]];

function preload() {
  // 使用 loadSound() 載入音檔並將其賦值給全域變數 song
  // 請確保 'midnight-quirk-255361.mp3' 檔案存在於專案目錄中
  song = loadSound('midnight-quirk-255361.mp3');
}

function setup() {
  // 使用 createCanvas(windowWidth, windowHeight) 建立符合視窗大小的畫布
  createCanvas(windowWidth, windowHeight);

  // 將變數 amplitude 初始化為 new p5.Amplitude()
  amplitude = new p5.Amplitude();

  // 循環播放音樂 (根據描述)
  // 注意：現代瀏覽器通常需要使用者互動（如點擊）後才能播放音訊
  if (song.isLoaded()) {
    song.loop();
  }

  // 使用 for 迴圈產生 10 個形狀物件，並 push 到 shapes 陣列中
  for (let i = 0; i < 10; i++) {
    // 產生一個隨機的縮放比例，讓魚的大小不同但形狀保持
    let shapeScale = random(10, 30);
    let shapePoints = points.map(pt => {
      return {
        x: pt[0] * shapeScale,
        y: pt[1] * shapeScale
      };
    });

    let shape = {
      x: random(0, windowWidth), // 0 到 windowWidth 之間的隨機亂數
      y: random(0, windowHeight), // 0 到 windowHeight 之間的隨機亂數
      dx: random(-3, 3), // -3 到 3 之間的隨機亂數
      dy: random(-3, 3), // -3 到 3 之間的隨機亂數
      scale: random(1, 10), // 1 到 10 之間的隨機亂數
      color: color(random(255), random(255), random(255)), // 隨機生成的 RGB 顏色
      points: shapePoints
    };

    shapes.push(shape);
  }
}

function draw() {
  // 設定背景顏色為 '#ade8f4'
  background('#ade8f4');
  
  // 設定邊框粗細 strokeWeight(2)
  strokeWeight(2);

  // 透過 amplitude.getLevel() 取得當前音量大小（數值介於 0 到 1），存入變數 level
  let level = amplitude.getLevel();

  // 使用 map() 函式將 level 從 (0, 1) 的範圍映射到 (0.5, 2) 的範圍，並存入變數 sizeFactor 做為音量縮放倍率
  let sizeFactor = map(level, 0, 1, 0.5, 2);

  // 使用 for...of 迴圈走訪 shapes 陣列中的每個 shape 進行更新與繪製
  for (let shape of shapes) {
    // 位置更新：將 shape.x 加上 shape.dx，shape.y 加上 shape.dy
    shape.x += shape.dx;
    shape.y += shape.dy;

    // 邊緣反彈檢查
    if (shape.x < 0 || shape.x > windowWidth) {
      shape.dx *= -1;
    }
    if (shape.y < 0 || shape.y > windowHeight) {
      shape.dy *= -1;
    }

    // 設定外觀：呼叫 fill(shape.color) 與 stroke(shape.color)
    fill(shape.color);
    stroke(shape.color);

    // 座標轉換與縮放
    push();
    // translate(shape.x, shape.y) 將原點移動到形狀座標
    translate(shape.x, shape.y);
    // 圖案往右移動時，圖片可以左右顛倒，改變圖案方向
    if (shape.dx > 0) {
      scale(-1, 1);
    }
    // 使用 scale(sizeFactor) 依照音樂音量縮放圖形
    scale(sizeFactor);

    // 繪製多邊形
    beginShape();
    // 利用 for 迴圈走訪 shape.points，使用 vertex(x, y) 畫出所有頂點
    for (let pt of shape.points) {
      vertex(pt.x, pt.y);
    }
    // 最後呼叫 endShape(CLOSE) 封閉圖形
    endShape(CLOSE);

    // 狀態還原：呼叫 pop() 還原座標系
    pop();
  }
}

// 額外加入：點擊滑鼠控制播放/暫停，以符合瀏覽器自動播放策略並提供互動
function mousePressed() {
  if (song.isPlaying()) {
    song.pause();
  } else {
    song.loop();
  }
}

// 額外加入：視窗大小改變時調整畫布，確保全螢幕體驗
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
