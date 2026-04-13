
let seaweeds = []; // 儲存海草實例的陣列
let navBubbles = []; // 儲存導覽氣泡的陣列
let fishes = []; // 儲存小魚實例的陣列
let iframe;

function setup() {
  // 建立全螢幕畫布作為背景
  createCanvas(windowWidth, windowHeight);
  
  // 【技術結合點】：Class & 陣列
  // 增加海草數量，使其更茂密
  for (let i = 0; i < 60; i++) {
    // 隨機位置、隨機高度的海草
    seaweeds.push(new Seaweed(random(width), random(150, 400)));
  }

  // 初始化一些小魚
  for (let i = 0; i < 15; i++) {
    fishes.push(new Fish());
  }

  // 【技術結合點】：使用 Class 建立導覽氣泡
  // 參數：x, y, 半徑, 標籤, 作品路徑
  let bubbleY = 100; // 將導覽氣泡固定在上方，避免遮擋中間的作品畫面
  navBubbles.push(new NavBubble(width / 2 - 330, bubbleY, 150, '第一周作品', 'week1/index.html'));
  navBubbles.push(new NavBubble(width / 2 - 110, bubbleY, 150, '第二周作品', 'week2/index.html'));
  navBubbles.push(new NavBubble(width / 2 + 110, bubbleY, 150, '第三周作品', 'week3/index.html'));
  navBubbles.push(new NavBubble(width / 2 + 330, bubbleY, 150, '第四周作品', 'week4/index.html'));

  // 建立 iframe 用於在網頁上直接展示作品內容
  iframe = createElement('iframe');
  iframe.position(width * 0.05, height * 0.2); // 讓 iframe 從畫面 20% 高度開始
  iframe.size(width * 0.9, height * 0.75);    // 佔據 90% 寬度與 75% 高度
  iframe.style('border', 'none');
  iframe.style('background', 'transparent'); // 改為透明，消除白色區塊
  iframe.style('z-index', '1');
  iframe.attribute('src', ''); // 預設初始為空
}

function draw() {
  // 水底世界的深藍色背景
  background(10, 40, 80);

  // 【技術結合點】：利用 for 迴圈與陣列控制海草的搖擺
  for (let s of seaweeds) {
    s.display();
  }

  // 更新並顯示小魚
  for (let f of fishes) {
    f.update();
    f.display();
  }

  // 更新並顯示導覽氣泡
  for (let b of navBubbles) {
    b.update();
    b.display();
  }
}

// 定義導覽氣泡類別 (NavBubble)
class NavBubble {
  constructor(x, y, r, label, url) {
    this.baseX = x; // 紀錄初始 X 中心
    this.baseY = y; // 紀錄初始 Y 中心
    this.x = x;
    this.y = y;
    this.r = r;
    this.label = label;
    this.url = url;
    this.noiseOffset = random(1000); // 用於 noise 運動的隨機偏移

    // 建立 DOM 按鈕
    this.btn = createButton(this.label);
    this.btn.mousePressed(() => {
      iframe.attribute('src', this.url);
    });
    
    // 美化按鈕樣式，使其看起來像在氣泡內
    this.btn.style('background', 'transparent');
    this.btn.style('border', 'none');
    this.btn.style('color', 'white');
    this.btn.style('font-weight', 'bold');
    this.btn.style('font-size', '18px');
    this.btn.style('cursor', 'pointer');
    this.btn.style('text-shadow', '2px 2px 4px rgba(0,0,0,0.5)');
    this.btn.style('z-index', '10'); // 確保按鈕永遠在 iframe 之上，方便點擊
  }

  update() {
    // 降低偏移量增加速度，讓動作更緩慢平滑
    this.noiseOffset += 0.005;
    
    // 使用 noise 產生有機的水平與垂直位移，範圍設定在 50 像素內
    this.x = this.baseX + map(noise(this.noiseOffset), 0, 1, -50, 50);
    this.y = this.baseY + map(noise(this.noiseOffset + 1000), 0, 1, -50, 50);
    
    // 額外加上一個 sin 波，產生規律的上下浮動感（模擬水中浮力）
    this.y += sin(frameCount * 0.03 + this.noiseOffset * 10) * 12;
  }

  display() {
    // 繪製氣泡視覺
    noFill(); // 移除氣泡填充顏色，讓它更像透明的水中氣泡
    stroke(255, 255, 255, 180);
    strokeWeight(2);
    circle(this.x, this.y, this.r);
    
    // 將 DOM 按鈕位置與氣泡中心同步（考慮到按鈕自身寬度進行位移補償）
    this.btn.position(this.x - 50, this.y - 15);
  }
}

// 定義海草類別 (Class)
class Seaweed {
  constructor(x, h) {
    this.x = x;
    this.h = h;
    this.offset = random(100); // 隨機初始相位，讓每株海草搖擺不同步
  }

  display() {
    stroke(50, 160, 90, 200); // 海草綠色（帶透明度）
    strokeWeight(10);
    noFill();
    
    beginShape();
    // 使用 curveVertex 繪製平滑的曲線
    for (let i = -1; i <= 11; i++) {
      let step = constrain(i, 0, 10);
      let yPos = height - (step * this.h / 10);
      // 利用 sin 函數隨時間 (frameCount) 改變偏移量，模擬水流搖擺
      let xSway = sin(frameCount * 0.03 + this.offset + step * 0.3) * (step * 4);
      curveVertex(this.x + xSway, yPos);
    }
    endShape();
  }
}

// 新增小魚類別 (Fish)
class Fish {
  constructor() {
    this.reset();
    this.x = random(width); // 初始隨機分散在畫面上
  }

  reset() {
    this.y = random(height * 0.1, height * 0.9);
    this.size = random(10, 25);
    this.speed = random(1, 3);
    this.c = color(random(150, 255), random(100, 200), random(100, 255), 180);
    this.direction = random() > 0.5 ? 1 : -1;
    this.x = this.direction === 1 ? -this.size : width + this.size;
  }

  update() {
    this.x += this.speed * this.direction;
    // 加上一點垂直的波浪運動
    this.y += sin(frameCount * 0.05 + this.x * 0.01) * 0.5;
    
    // 當魚游出畫面後重置位置
    if (this.direction === 1 && this.x > width + this.size) this.reset();
    if (this.direction === -1 && this.x < -this.size) this.reset();
  }

  display() {
    push();
    translate(this.x, this.y);
    if (this.direction === -1) scale(-1, 1); // 如果向左游，翻轉圖像
    fill(this.c);
    noStroke();
    // 畫魚身
    ellipse(0, 0, this.size, this.size * 0.6);
    // 畫魚尾
    triangle(-this.size/2, 0, -this.size * 0.8, -this.size * 0.3, -this.size * 0.8, this.size * 0.3);
    pop();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  // 更新 iframe 的位置與大小
  iframe.position(width * 0.05, height * 0.2);
  iframe.size(width * 0.9, height * 0.75);

  // 視窗縮放時重新調整氣泡的基準位置
  let bubbleY = 100;
  if (navBubbles.length >= 4) {
    navBubbles[0].baseX = width / 2 - 330; navBubbles[0].baseY = bubbleY;
    navBubbles[1].baseX = width / 2 - 110; navBubbles[1].baseY = bubbleY;
    navBubbles[2].baseX = width / 2 + 110; navBubbles[2].baseY = bubbleY;
    navBubbles[3].baseX = width / 2 + 330; navBubbles[3].baseY = bubbleY;
  }
}
