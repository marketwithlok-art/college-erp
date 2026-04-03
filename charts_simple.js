function drawBarChart(canvasId, labels, values){
  const canvas = document.getElementById(canvasId);
  if(!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width = canvas.parentElement.clientWidth;
  const H = canvas.height = 260;

  ctx.clearRect(0,0,W,H);

  const padL = 48, padR = 16, padT = 16, padB = 48;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const maxVal = Math.max(1, ...values.map(v=>Number(v||0)));
  // grid
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 1;
  for(let i=0;i<=4;i++){
    const y = padT + plotH * i/4;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(padL+plotW, y);
    ctx.stroke();
    const val = Math.round(maxVal*(1 - i/4));
    ctx.globalAlpha = 0.9;
    ctx.fillText(val.toLocaleString("en-IN"), 6, y+4);
    ctx.globalAlpha = 0.35;
  }
  ctx.globalAlpha = 1.0;

  const n = labels.length;
  if(n === 0){
    ctx.fillText("No data", padL+10, padT+20);
    return;
  }
  const gap = Math.max(4, plotW / (n*10));
  const barW = (plotW - gap*(n+1)) / n;
  for(let i=0;i<n;i++){
    const v = Number(values[i]||0);
    const bh = (v/maxVal)*plotH;
    const x = padL + gap + i*(barW+gap);
    const y = padT + (plotH - bh);
    ctx.globalAlpha = 0.95;
    ctx.fillRect(x, y, barW, bh);
    ctx.globalAlpha = 1.0;

    // x labels (every 1 for small, else sparse)
    if(n <= 10 || i === 0 || i === n-1 || (n <= 20 && i%2===0) || (n>20 && i%5===0)){
      const lbl = labels[i];
      ctx.save();
      ctx.translate(x + barW/2, padT + plotH + 14);
      ctx.rotate(-0.35);
      ctx.textAlign = "center";
      ctx.fillText(lbl, 0, 0);
      ctx.restore();
    }
  }
}