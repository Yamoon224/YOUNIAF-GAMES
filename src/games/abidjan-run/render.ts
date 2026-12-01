import { GROUND, H, PLAYER, W, type State } from './engine';

const towers = [[0, 90, 150], [70, 60, 110], [120, 80, 190], [210, 50, 130], [270, 100, 230], [390, 60, 120], [450, 70, 170], [530, 90, 140], [630, 55, 200], [700, 80, 120]] as const;
const TAU = Math.PI * 2;

export function draw(ctx: CanvasRenderingContext2D, s: State, best: number) {
  const t = s.distance;
  const sky = ctx.createLinearGradient(0, 0, 0, GROUND);
  sky.addColorStop(0, '#1b1038'); sky.addColorStop(0.6, '#5b2a7a'); sky.addColorStop(1, '#f08a3c');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#ffd36b'; ctx.beginPath(); ctx.arc(600, 250, 55, 0, TAU); ctx.fill();
  // skyline du Plateau (parallaxe lente)
  const off = (t * 0.15) % W;
  for (let k = -1; k <= 1; k++) for (const [x, w, h] of towers) {
    const bx = x - off + k * W;
    ctx.fillStyle = '#2a1546'; ctx.fillRect(bx, GROUND - h, w, h);
    ctx.fillStyle = '#ffd36b66';
    for (let wy = GROUND - h + 10; wy < GROUND - 10; wy += 18) for (let wx = bx + 8; wx < bx + w - 8; wx += 16) ctx.fillRect(wx, wy, 4, 6);
  }
  // palmiers
  const poff = (t * 0.5) % 260;
  for (let x = -poff; x < W + 260; x += 260) {
    ctx.fillStyle = '#1d0f33'; ctx.fillRect(x + 100, GROUND - 90, 6, 90);
    ctx.strokeStyle = '#1d0f33'; ctx.lineWidth = 5; ctx.beginPath();
    for (let a = 0; a < 5; a++) { const an = -2.9 + a * 0.6; ctx.moveTo(x + 103, GROUND - 90); ctx.quadraticCurveTo(x + 103 + Math.cos(an) * 25, GROUND - 100 + Math.sin(an) * 30, x + 103 + Math.cos(an) * 48, GROUND - 76 + Math.sin(an) * 40); }
    ctx.stroke();
  }
  // route
  ctx.fillStyle = '#1a1420'; ctx.fillRect(0, GROUND, W, H - GROUND);
  ctx.fillStyle = '#d9a441'; ctx.fillRect(0, GROUND, W, 4);
  ctx.fillStyle = '#ffffff55';
  for (let x = -(t % 90); x < W; x += 90) ctx.fillRect(x, GROUND + 40, 46, 5);

  for (const c of s.coinList) {
    ctx.fillStyle = '#ffc83d'; ctx.beginPath(); ctx.arc(c.x, c.y, 9, 0, TAU); ctx.fill();
    ctx.fillStyle = '#b8801a'; ctx.fillRect(c.x - 1.5, c.y - 5, 3, 10);
  }
  for (const o of s.obstacles) drawObstacle(ctx, o, t);
  drawPlayer(ctx, s);

  ctx.fillStyle = '#fff'; ctx.font = '700 22px Manrope, sans-serif'; ctx.textAlign = 'left';
  ctx.fillText(`Score ${s.score}`, 16, 32);
  ctx.fillStyle = '#ffc83d'; ctx.font = '600 15px Manrope, sans-serif';
  ctx.fillText(`● ${s.coins}`, 16, 54);
  ctx.textAlign = 'right'; ctx.fillStyle = '#ffffffcc'; ctx.fillText(`Record ${Math.max(best, s.score)}`, W - 16, 30);
}

function drawObstacle(ctx: CanvasRenderingContext2D, o: { kind: string; x: number; y: number; w: number; h: number }, t: number) {
  if (o.kind === 'pothole') {
    ctx.fillStyle = '#0a070d'; ctx.beginPath(); ctx.ellipse(o.x + o.w / 2, GROUND + 4, o.w / 2, 10, 0, 0, TAU); ctx.fill();
  } else if (o.kind === 'stall') { // étal de marché
    ctx.fillStyle = '#7a4a24'; ctx.fillRect(o.x + 4, o.y + 20, o.w - 8, o.h - 20);
    ctx.fillStyle = '#e04a3a'; ctx.fillRect(o.x, o.y, o.w, 18);
    ctx.fillStyle = '#ffffffcc'; for (let i = 0; i < o.w; i += 16) ctx.fillRect(o.x + i, o.y, 8, 18);
    ctx.fillStyle = '#ff9d2e'; ctx.beginPath();
    for (const dx of [18, 34, 50]) { ctx.moveTo(o.x + dx + 7, o.y + 24); ctx.arc(o.x + dx, o.y + 24, 7, 0, TAU); }
    ctx.fill();
  } else if (o.kind === 'gbaka') { // minibus
    ctx.fillStyle = '#f4b41a'; ctx.fillRect(o.x, o.y, o.w, o.h - 12);
    ctx.fillStyle = '#1a1420'; ctx.fillRect(o.x, o.y + o.h - 28, o.w, 5);
    ctx.fillStyle = '#9ad7ff'; for (let i = 0; i < 4; i++) ctx.fillRect(o.x + 10 + i * 28, o.y + 10, 20, 18);
    ctx.fillStyle = '#111'; ctx.beginPath();
    for (const cx of [o.x + 26, o.x + o.w - 26]) { ctx.moveTo(cx + 12, o.y + o.h - 8); ctx.arc(cx, o.y + o.h - 8, 12, 0, TAU); }
    ctx.fill();
    ctx.fillStyle = '#1a1420'; ctx.font = '700 10px Manrope, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('GBAKA', o.x + o.w / 2, o.y + o.h - 31);
  } else { // oiseau
    const flap = Math.sin(t / 12) * 12;
    ctx.fillStyle = '#e8e3f5'; ctx.beginPath(); ctx.ellipse(o.x + 23, o.y + 16, 18, 9, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(o.x + 12, o.y + 14); ctx.lineTo(o.x + 26, o.y - 2 - flap); ctx.lineTo(o.x + 34, o.y + 14); ctx.fill();
    ctx.fillStyle = '#ff9d2e'; ctx.beginPath(); ctx.moveTo(o.x + 40, o.y + 14); ctx.lineTo(o.x + 52, o.y + 17); ctx.lineTo(o.x + 40, o.y + 20); ctx.fill();
  }
}

function drawPlayer(ctx: CanvasRenderingContext2D, s: State) {
  const x = PLAYER.x, w = PLAYER.w, run = Math.sin(s.distance / 10);
  const h = s.ducking ? PLAYER.duckH : PLAYER.h, top = s.py - h;
  ctx.fillStyle = '#00000044'; ctx.beginPath(); ctx.ellipse(x + w / 2, GROUND + 4, 18, 4, 0, 0, TAU); ctx.fill();
  const bodyTop = top + (s.ducking ? 8 : 18);
  ctx.fillStyle = '#8f4ad8'; ctx.fillRect(x + 4, bodyTop, w - 8, h - (bodyTop - top) - 12); // boubou violet
  ctx.fillStyle = '#ffc83d'; ctx.fillRect(x + 4, bodyTop + 8, w - 8, 4); // bordure dorée
  ctx.fillStyle = '#6b3b22'; ctx.beginPath(); ctx.arc(x + w / 2 + 2, top + 9, 9, 0, TAU); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.fillRect(x + w / 2 + 6, top + 7, 3, 3);
  ctx.fillStyle = '#6b3b22';
  const l = s.onGround ? run * 8 : 6;
  ctx.fillRect(x + 8 + l, s.py - 12, 6, 12); ctx.fillRect(x + w - 14 - l, s.py - 12, 6, 12);
}
