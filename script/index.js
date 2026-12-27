const canvas = document.getElementById('bg');
const ctx = canvas.getContext('2d');

let gridPos = [0,0]
const gridSize = 100; 
const lineColor = '#e5e7eb31'; 

function drawGrid() {
  const dpr = window.devicePixelRatio || 1;
  const width = window.innerWidth + gridSize;
  const height = window.innerHeight + gridSize;

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.scale(dpr, dpr);

  ctx.clearRect(0, 0, width, height);

  ctx.beginPath();
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 1;

  for (let x = 0; x <= width; x += gridSize) {
    ctx.moveTo(x + 0.5, 0); 
    ctx.lineTo(x + 0.5, height);
  }

  for (let y = 0; y <= height; y += gridSize) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(width, y + 0.5);
  }

  ctx.stroke();
}

drawGrid();
window.addEventListener('resize', drawGrid);
