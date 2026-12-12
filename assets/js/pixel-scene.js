/**
 * wl102.github.io — 8-Bit Pixel Boy & Little Cat Living Background Canvas
 * Crisp integer-scaled pixel art world with Day/Night sky, campfire, stars/clouds,
 * autonomous boy & cat animations, and interactive click/pet events.
 */

(function () {
  'use strict';

  const canvas = document.getElementById('pixel-scene');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Logical pixel size (chunky crisp 8-bit pixels)
  let PX = 4;
  let VW = 320;
  let VH = 180;
  let groundY = 148;

  // =========================================================================
  // Pixel Sprite Matrices
  // =========================================================================

  const BOY_PAL = {
    H: '#1E1B2E', // dark hair
    h: '#3B3355', // hair highlight
    S: '#FAD4B8', // skin
    s: '#E5B293', // skin shadow
    B: '#F48FB1', // blush
    E: '#18181B', // eyes
    C: '#38BDF8', // cyan hoodie
    c: '#0284C7', // hoodie shade
    W: '#E0F2FE', // hoodie strings/shine
    P: '#334155', // pants
    p: '#1E293B', // pants shadow
    K: '#F8FAFC', // sneakers
    k: '#94A3B8', // sneaker sole
  };

  // Sitting little boy (16x20)
  const BOY_SIT = [
    '....HHHHHH......',
    '...HHhhHHHH.....',
    '..HHHhhHHHHH....',
    '..HHHHHHHHHH....',
    '..HHSSSSSSHH....',
    '..HSSSSSSSS.....',
    '..HSSESSSES.....',
    '..HSBSSSSBS.....',
    '...SSSSSSSS.....',
    '....ssSSss......',
    '...cCCCCCCc.....',
    '..cCCWCCWCCc....',
    '..cCCCCCCCCc....',
    '..cCCcCCcCCc....',
    '..SScCCCCcSS....',
    '...cCCCCCCc.....',
    '...PPPPPPPPPP...',
    '...PPppPPPPPPK..',
    '...ppp..ppKKk...',
    '..........kkk...',
  ];

  // Boy waving / smiling happily (16x20)
  const BOY_WAVE = [
    '....HHHHHH......',
    '...HHhhHHHH...SS',
    '..HHHhhHHHHH..SS',
    '..HHHHHHHHHH.cCc',
    '..HHSSSSSSHHcCC.',
    '..HSSSSSSSScCC..',
    '..HSSsSSSsSCC...',
    '..HSBSSSSBSc....',
    '...SSSSSSSS.....',
    '....ssSSss......',
    '...cCCCCCCc.....',
    '..cCCWCCWCCc....',
    '..cCCCCCCCCc....',
    '..cCCcCCcCCc....',
    '..SScCCCCc......',
    '...cCCCCCCc.....',
    '...PPPPPPPPPP...',
    '...PPppPPPPPPK..',
    '...ppp..ppKKk...',
    '..........kkk...',
  ];

  const CAT_PAL = {
    O: '#F59E0B', // ginger fur
    o: '#D97706', // darker stripe
    L: '#FEF3C7', // cream belly/muzzle
    P: '#FB7185', // pink ears/nose
    E: '#18181B', // eyes
    W: '#FFFFFF', // eye glint
  };

  // Sitting little cat (15x13)
  const CAT_SIT = [
    '..O.....O......',
    '.OPO...OPO.....',
    '.OOOoOoOOO.....',
    '.OOOOOOOOO.....',
    '.OOEOOOEOO.....',
    '.OOLOPOLOO.....',
    '..OOOOOOO......',
    '..OOLLLOO......',
    '.oOOLLLOOo.....',
    '.OOLLLLLOO.....',
    '.OOLLLLLOO.....',
    '..OOLLLOO......',
    '..LL...LL......',
  ];

  const CAT_NAP = [
    '..O.....O......',
    '.OPO...OPO.....',
    '.OOOoOoOOO.....',
    '.OOOOOOOOO.....',
    '.OOoOOOoOO.....',
    '.OOLOPOLOO.....',
    '..OOOOOOO......',
    '..OOLLLOO......',
    '.oOOLLLOOo.....',
    '.OOLLLLLOO.....',
    '.OOLLLLLOO.....',
    '..OOLLLOO......',
    '..LL...LL......',
  ];

  // Walking cat (15x12, facing right) - 2 frames
  const CAT_WALK_1 = [
    '........O..O...',
    '.......OPOOPO..',
    '..O....OOOOOO..',
    '.O.....OOEOEO..',
    '.O..oOoOOLOPL..',
    '..OOOOOOOOOO...',
    '..oOOoOOoOO....',
    '...OOLLLLOO....',
    '...OOOOOOOO....',
    '...OO....OO....',
    '..LL......LL...',
    '...............',
  ];

  const CAT_WALK_2 = [
    '........O..O...',
    '.......OPOOPO..',
    '.O.....OOOOOO..',
    '..O....OOEOEO..',
    '..O.oOoOOLOPL..',
    '..OOOOOOOOOO...',
    '..oOOoOOoOO....',
    '...OOLLLLOO....',
    '...OOOOOOOO....',
    '....OO..OO.....',
    '....LL..LL.....',
    '...............',
  ];

  const CAT_TAILS = [
    [[10, 10, 'o'], [11, 10, 'O'], [12, 9, 'O'], [13, 8, 'O'], [13, 7, 'L']],
    [[10, 10, 'o'], [11, 10, 'O'], [12, 10, 'O'], [13, 9, 'O'], [14, 8, 'L']],
    [[10, 10, 'o'], [11, 9, 'O'], [12, 8, 'O'], [12, 7, 'O'], [11, 6, 'L']],
  ];

  const FIRE_PAL = {
    Y: '#FEF08A',
    O: '#FB923C',
    R: '#EF4444',
    W: '#78350F',
    w: '#451A03',
  };

  const FIRE_FRAMES = [
    [
      '....Y....',
      '...OYO...',
      '..ROYOR..',
      '..RYYOR..',
      '...ROR...',
      '..wwwww..',
      '.WWwwwWW.',
      'WW.....WW',
    ],
    [
      '...Y.....',
      '..OYO....',
      '..RYYOR..',
      '...OYOR..',
      '..RROOR..',
      '..wwwww..',
      '.WWwwwWW.',
      'WW.....WW',
    ],
    [
      '.....Y...',
      '...OYO...',
      '..RYYRO..',
      '..ROYYR..',
      '...OOR...',
      '..wwwww..',
      '.WWwwwWW.',
      'WW.....WW',
    ],
  ];

  const HEART_SPRITE = [
    '.RR.RR.',
    'RRRRRRR',
    'RRRRRRR',
    '.RRRRR.',
    '..RRR..',
    '...R...',
  ];

  const CLOUD_BIG = [
    '.....CCCCCC.....',
    '...CCCCCCCCCC...',
    '..CCCCCCCCCCCC..',
    '.CCCCCCCCCCCCCC.',
    'CCCCCCCCCCCCCCCC',
    '.cccccccccccccc.',
  ];

  const CLOUD_SMALL = [
    '...CCCCC...',
    '.CCCCCCCCC.',
    'CCCCCCCCCCC',
    '.ccccccccc.',
  ];

  // =========================================================================
  // World State
  // =========================================================================

  let mouseRatioX = 0; // -1..1 for gentle parallax
  let time = 0;
  let lastTs = 0;

  let stars = [];
  let clouds = [];
  let fireflies = [];
  let butterflies = [];
  let embers = [];
  let floaters = []; // hearts, zZz, meows
  let flowers = [];
  let buildings = [];
  let shootingStar = null;
  let nextShootTime = 4.5;

  const boy = {
    x: 0,
    blinkTimer: 2.8,
    blinking: false,
    waveTimer: 0,
  };

  const cat = {
    x: 0,
    homeX: 0,
    targetX: 0,
    facing: 1, // 1 right, -1 left
    state: 'sit', // sit | nap | stroll | happy
    stateTimer: 5.5,
    hopY: 0,
    hopVel: 0,
    walkFrame: 0,
    walkAccum: 0,
    blinkTimer: 3.4,
    blinking: false,
    zzzTimer: 0,
  };

  function isDark() {
    return (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark';
  }

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    PX = w < 640 ? 3 : 4;
    VW = Math.ceil(w / PX);
    VH = Math.ceil(h / PX);
    canvas.width = VW;
    canvas.height = VH;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.imageSmoothingEnabled = false;

    groundY = VH - Math.max(24, Math.round(VH * 0.14));

    // Anchor Boy & Cat prominently in the lower center-right meadow stage
    const anchorX = Math.round(VW * (w < 640 ? 0.42 : 0.56));
    boy.x = anchorX;
    cat.homeX = anchorX + 22;
    if (cat.x === 0 || Math.abs(cat.x - cat.homeX) > 70) {
      cat.x = cat.homeX;
      cat.targetX = cat.homeX;
    }

    initWorldObjects();
  }

  function initWorldObjects() {
    // Stars
    stars = [];
    const starCount = Math.min(80, Math.max(36, Math.round(VW * 0.22)));
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.floor(Math.random() * VW),
        y: Math.floor(Math.random() * Math.max(20, groundY - 36)),
        phase: Math.random() * Math.PI * 2,
        speed: 1.2 + Math.random() * 2.2,
        color: ['#FFFFFF', '#FEF08A', '#BAE6FD', '#E0F2FE'][i % 4],
        big: i % 9 === 0,
      });
    }

    // Clouds
    clouds = [];
    for (let i = 0; i < 6; i++) {
      clouds.push({
        x: Math.random() * VW,
        y: 10 + Math.floor(Math.random() * Math.max(20, groundY * 0.42)),
        speed: 1.4 + Math.random() * 2.2,
        big: i % 2 === 0,
      });
    }

    // Distant retro skyline buildings
    buildings = [];
    let bx = -8;
    while (bx < VW + 24) {
      const bw = 8 + Math.floor(Math.random() * 11);
      const bh = 12 + Math.floor(Math.random() * 24);
      const wins = [];
      for (let wy = 3; wy < bh - 4; wy += 4) {
        for (let wx = 2; wx < bw - 2; wx += 3) {
          if (Math.random() > 0.52) {
            wins.push({ wx, wy, lit: Math.random() > 0.35 });
          }
        }
      }
      buildings.push({ x: bx, w: bw, h: bh, wins });
      bx += bw + 1 + Math.floor(Math.random() * 4);
    }

    // Pixel meadow flowers
    flowers = [];
    const fColors = ['#F472B6', '#FACC15', '#FFFFFF', '#38BDF8', '#C084FC'];
    for (let x = 6; x < VW - 6; x += 9 + Math.floor(Math.random() * 12)) {
      if (Math.abs(x - boy.x) < 28) continue; // keep campfire & boy spot neat
      flowers.push({
        x,
        color: fColors[Math.floor(Math.random() * fColors.length)],
        tall: Math.random() > 0.5,
      });
    }

    // Fireflies (night)
    fireflies = [];
    for (let i = 0; i < 18; i++) {
      fireflies.push({
        x: Math.random() * VW,
        y: groundY - 6 - Math.random() * 44,
        vx: (Math.random() - 0.5) * 4.5,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Butterflies (day)
    butterflies = [];
    for (let i = 0; i < 5; i++) {
      butterflies.push({
        x: Math.random() * VW,
        y: groundY - 12 - Math.random() * 34,
        vx: (Math.random() > 0.5 ? 1 : -1) * (4 + Math.random() * 4),
        phase: Math.random() * Math.PI * 2,
        color: i % 2 === 0 ? '#FACC15' : '#F472B6',
      });
    }
  }

  // =========================================================================
  // Drawing Helpers
  // =========================================================================

  function drawSprite(grid, pal, ox, oy, flipX) {
    const x0 = Math.round(ox);
    const y0 = Math.round(oy);
    const w = grid[0].length;
    for (let r = 0; r < grid.length; r++) {
      const row = grid[r];
      for (let c = 0; c < row.length; c++) {
        const ch = row[c];
        const color = pal[ch];
        if (!color) continue;
        ctx.fillStyle = color;
        const dc = flipX ? w - 1 - c : c;
        ctx.fillRect(x0 + dc, y0 + r, 1, 1);
      }
    }
  }

  function drawPoints(pts, pal, ox, oy) {
    const x0 = Math.round(ox);
    const y0 = Math.round(oy);
    for (let i = 0; i < pts.length; i++) {
      const [c, r, ch] = pts[i];
      ctx.fillStyle = pal[ch];
      ctx.fillRect(x0 + c, y0 + r, 1, 1);
    }
  }

  function spawnHeart(x, y) {
    floaters.push({
      kind: 'heart',
      x: x + (Math.random() - 0.5) * 6,
      y,
      vy: -9 - Math.random() * 4,
      life: 1.45,
      maxLife: 1.45,
    });
  }

  function spawnZzz(x, y) {
    floaters.push({
      kind: 'z',
      x,
      y,
      vy: -6,
      life: 1.8,
      maxLife: 1.8,
    });
  }

  function triggerPetInteraction(targetClientX) {
    boy.waveTimer = 2.2;
    cat.state = 'happy';
    cat.stateTimer = 2.2;
    cat.hopVel = -34;
    if (typeof targetClientX === 'number') {
      const vx = Math.round(targetClientX / PX);
      cat.facing = vx >= cat.x ? 1 : -1;
    }
    spawnHeart(cat.x + 4, groundY - 16);
    setTimeout(() => spawnHeart(boy.x + 8, groundY - 23), 180);
    setTimeout(() => spawnHeart(cat.x + 7, groundY - 19), 340);
  }

  // Expose interaction API to main.js
  window.wl102PixelScene = {
    petCat: function () {
      triggerPetInteraction();
    },
    callCatTo: function (clientX) {
      const vx = Math.round(clientX / PX);
      const minX = Math.max(12, boy.x - 44);
      const maxX = Math.min(VW - 20, boy.x + 62);
      const clamped = Math.max(minX, Math.min(maxX, vx - 7));
      if (Math.abs(clamped - cat.x) < 14) {
        triggerPetInteraction(clientX);
      } else {
        cat.state = 'stroll';
        cat.targetX = clamped;
        cat.stateTimer = 4.5;
        cat.facing = clamped >= cat.x ? 1 : -1;
        spawnHeart(cat.x + 5, groundY - 16);
      }
    },
  };

  // =========================================================================
  // Update Simulation
  // =========================================================================

  function update(dt) {
    time += dt;

    // Boy blink & wave
    boy.blinkTimer -= dt;
    if (boy.blinkTimer <= 0) {
      boy.blinking = !boy.blinking;
      boy.blinkTimer = boy.blinking ? 0.16 : 2.6 + Math.random() * 2.8;
    }
    if (boy.waveTimer > 0) boy.waveTimer -= dt;

    // Cat hop physics
    if (cat.hopY < 0 || cat.hopVel < 0) {
      cat.hopY += cat.hopVel * dt;
      cat.hopVel += 120 * dt;
      if (cat.hopY >= 0) {
        cat.hopY = 0;
        cat.hopVel = 0;
      }
    }

    // Cat blink
    cat.blinkTimer -= dt;
    if (cat.blinkTimer <= 0) {
      cat.blinking = !cat.blinking;
      cat.blinkTimer = cat.blinking ? 0.16 : 2.2 + Math.random() * 3.0;
    }

    // Cat autonomous life cycle
    cat.stateTimer -= dt;
    if (cat.state === 'stroll') {
      const dx = cat.targetX - cat.x;
      if (Math.abs(dx) < 1.2) {
        cat.x = cat.targetX;
        cat.state = 'sit';
        cat.stateTimer = 4.5 + Math.random() * 4;
        cat.facing = cat.x >= boy.x ? -1 : 1;
      } else {
        const dir = dx > 0 ? 1 : -1;
        cat.facing = dir;
        cat.x += dir * 13 * dt;
        cat.walkAccum += dt;
        if (cat.walkAccum > 0.22) {
          cat.walkAccum = 0;
          cat.walkFrame = 1 - cat.walkFrame;
        }
      }
    } else if (cat.state === 'nap') {
      cat.zzzTimer -= dt;
      if (cat.zzzTimer <= 0) {
        cat.zzzTimer = 1.4;
        spawnZzz(cat.x + 8, groundY - 14);
      }
      if (cat.stateTimer <= 0) {
        cat.state = 'sit';
        cat.stateTimer = 4 + Math.random() * 3;
      }
    } else if (cat.state === 'happy') {
      if (cat.stateTimer <= 0) {
        cat.state = 'sit';
        cat.stateTimer = 4.5 + Math.random() * 3.5;
      }
    } else if (cat.stateTimer <= 0) {
      // Pick next cozy behavior
      const roll = Math.random();
      if (roll < 0.42) {
        cat.state = 'stroll';
        // Either return beside boy or explore nearby meadow
        const goHome = Math.abs(cat.x - cat.homeX) > 10;
        const offset = (Math.random() > 0.5 ? 1 : -1) * (16 + Math.random() * 24);
        const dest = goHome ? cat.homeX : Math.max(14, Math.min(VW - 20, cat.homeX + offset));
        cat.targetX = dest;
        cat.stateTimer = 6;
      } else if (roll < 0.72) {
        cat.state = 'nap';
        cat.stateTimer = 5.5 + Math.random() * 3;
        cat.zzzTimer = 0.4;
      } else {
        // Spontaneous happy heart beside the boy
        cat.hopVel = -24;
        spawnHeart(cat.x + 4, groundY - 15);
        cat.stateTimer = 4 + Math.random() * 4;
      }
    }

    // Clouds drift
    for (let i = 0; i < clouds.length; i++) {
      const cl = clouds[i];
      cl.x += cl.speed * dt;
      if (cl.x > VW + 20) cl.x = -24;
    }

    // Shooting star (night)
    if (isDark()) {
      nextShootTime -= dt;
      if (!shootingStar && nextShootTime <= 0) {
        shootingStar = {
          x: Math.floor(VW * (0.25 + Math.random() * 0.65)),
          y: Math.floor(8 + Math.random() * 26),
          vx: -68,
          vy: 26,
          life: 0.75,
        };
        nextShootTime = 6 + Math.random() * 9;
      }
      if (shootingStar) {
        shootingStar.x += shootingStar.vx * dt;
        shootingStar.y += shootingStar.vy * dt;
        shootingStar.life -= dt;
        if (shootingStar.life <= 0) shootingStar = null;
      }

      // Campfire embers
      if (Math.random() < dt * 4.5) {
        embers.push({
          x: boy.x - 16 + Math.random() * 6,
          y: groundY - 6,
          vx: (Math.random() - 0.5) * 4,
          vy: -8 - Math.random() * 7,
          life: 1.2 + Math.random() * 0.7,
        });
      }
      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i];
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        e.life -= dt;
        if (e.life <= 0) embers.splice(i, 1);
      }

      // Fireflies
      for (let i = 0; i < fireflies.length; i++) {
        const f = fireflies[i];
        f.x += f.vx * dt;
        if (f.x < -4) f.x = VW + 3;
        if (f.x > VW + 4) f.x = -3;
      }
    } else {
      // Butterflies (day)
      for (let i = 0; i < butterflies.length; i++) {
        const b = butterflies[i];
        b.x += b.vx * dt;
        if (b.x < -4) b.x = VW + 3;
        if (b.x > VW + 4) b.x = -3;
      }
    }

    // Floating hearts / zZz
    for (let i = floaters.length - 1; i >= 0; i--) {
      const fl = floaters[i];
      fl.y += fl.vy * dt;
      fl.x += Math.sin(time * 4 + i) * 3 * dt;
      fl.life -= dt;
      if (fl.life <= 0) floaters.splice(i, 1);
    }
  }

  // =========================================================================
  // Render Pixel World
  // =========================================================================

  function render() {
    const dark = isDark();
    const pxFar = Math.round(mouseRatioX * -4);
    const pxMid = Math.round(mouseRatioX * -8);

    // 1. Stepped Retro Sky Bands
    const bands = dark
      ? ['#080C1C', '#0F1630', '#182246', '#222F5C']
      : ['#299CE8', '#5BC0F8', '#9AE0FF', '#DFF6FF'];

    const bandH = Math.ceil(groundY / bands.length);
    for (let i = 0; i < bands.length; i++) {
      ctx.fillStyle = bands[i];
      ctx.fillRect(0, i * bandH, VW, bandH + 1);
      // 1-pixel Bayer-style checkerboard dither seam between sky bands
      if (i > 0) {
        const seamY = i * bandH;
        ctx.fillStyle = bands[i - 1];
        for (let x = 0; x < VW; x += 2) {
          ctx.fillRect(x, seamY, 1, 1);
        }
      }
    }

    // 2. Celestial Body & Sky Life
    if (dark) {
      // Twinkling Pixel Stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const alpha = 0.35 + 0.65 * Math.abs(Math.sin(time * s.speed + s.phase));
        ctx.globalAlpha = alpha > 0.72 ? 1 : 0.4;
        ctx.fillStyle = s.color;
        ctx.fillRect(s.x + Math.round(pxFar * 0.4), s.y, 1, 1);
        if (s.big && alpha > 0.8) {
          ctx.fillRect(s.x + Math.round(pxFar * 0.4) - 1, s.y, 3, 1);
          ctx.fillRect(s.x + Math.round(pxFar * 0.4), s.y - 1, 1, 3);
        }
      }
      ctx.globalAlpha = 1;

      // Pixel Crescent Moon (placed in open sky zone visible below hero cards)
      const mx = Math.round(VW * 0.85) + pxFar;
      const my = Math.max(16, groundY - 58);
      ctx.fillStyle = '#FEF08A';
      ctx.fillRect(mx + 2, my, 4, 1);
      ctx.fillRect(mx + 1, my + 1, 3, 1);
      ctx.fillRect(mx, my + 2, 3, 4);
      ctx.fillRect(mx + 1, my + 6, 3, 1);
      ctx.fillRect(mx + 2, my + 7, 4, 1);
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(mx + 5, my + 1, 2, 1);
      ctx.fillRect(mx + 5, my + 6, 2, 1);

      // Shooting Star
      if (shootingStar) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(Math.round(shootingStar.x), Math.round(shootingStar.y), 2, 1);
        ctx.fillStyle = '#7DD3FC';
        ctx.fillRect(Math.round(shootingStar.x + 2), Math.round(shootingStar.y - 1), 2, 1);
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(Math.round(shootingStar.x + 5), Math.round(shootingStar.y - 2), 2, 1);
      }
    } else {
      // Pixel Sun (placed in open sky zone visible below hero cards)
      const sx = Math.round(VW * 0.85) + pxFar;
      const sy = Math.max(16, groundY - 58);
      ctx.fillStyle = '#FEF08A';
      ctx.fillRect(sx - 1, sy + 2, 10, 4);
      ctx.fillRect(sx + 2, sy - 1, 4, 10);
      ctx.fillStyle = '#FDE047';
      ctx.fillRect(sx, sy, 8, 8);
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(sx + 2, sy + 2, 4, 4);
    }

    // Drifting Pixel Clouds
    const cloudPal = dark
      ? { C: '#26335C', c: '#1A2444' }
      : { C: '#FFFFFF', c: '#BAE6FD' };
    for (let i = 0; i < clouds.length; i++) {
      const cl = clouds[i];
      drawSprite(cl.big ? CLOUD_BIG : CLOUD_SMALL, cloudPal, cl.x + pxFar, cl.y, false);
    }

    // 3. Distant Pixel City Skyline / Mountain Silhouettes
    const bldgColor = dark ? '#111A36' : '#7BC4FA';
    for (let i = 0; i < buildings.length; i++) {
      const b = buildings[i];
      const bx = b.x + pxFar;
      const by = groundY - b.h;
      ctx.fillStyle = bldgColor;
      ctx.fillRect(bx, by, b.w, b.h);
      if (dark) {
        for (let j = 0; j < b.wins.length; j++) {
          const wn = b.wins[j];
          ctx.fillStyle = wn.lit ? '#FDE047' : '#1E293B';
          ctx.fillRect(bx + wn.wx, by + wn.wy, 1, 2);
        }
      }
    }

    // 4. Midground Pixel Hills & Pine Trees
    const hillColor = dark ? '#16253E' : '#34D399';
    const treeColor = dark ? '#112036' : '#10B981';
    ctx.fillStyle = hillColor;
    for (let x = -12; x < VW + 20; x += 48) {
      const hx = x + pxMid;
      ctx.fillRect(hx, groundY - 9, 44, 9);
      ctx.fillRect(hx + 6, groundY - 13, 30, 4);
      ctx.fillRect(hx + 14, groundY - 16, 14, 3);
    }
    // Pixel Pine Trees along horizon
    ctx.fillStyle = treeColor;
    for (let x = 10; x < VW + 12; x += 34) {
      const tx = x + pxMid;
      ctx.fillRect(tx + 3, groundY - 20, 2, 2);
      ctx.fillRect(tx + 2, groundY - 18, 4, 3);
      ctx.fillRect(tx + 1, groundY - 15, 6, 4);
      ctx.fillRect(tx, groundY - 11, 8, 5);
    }

    // 5. Foreground Pixel Meadow Ground
    ctx.fillStyle = dark ? '#22C55E' : '#4ADE80';
    ctx.fillRect(0, groundY, VW, 3);
    ctx.fillStyle = dark ? '#15803D' : '#22C55E';
    ctx.fillRect(0, groundY + 3, VW, 4);
    ctx.fillStyle = dark ? '#0F172A' : '#78350F';
    ctx.fillRect(0, groundY + 7, VW, VH - groundY - 7);
    // Subtle soil pixel texture
    ctx.fillStyle = dark ? '#1E293B' : '#92400E';
    for (let y = groundY + 10; y < VH; y += 6) {
      for (let x = (y % 12 === 0 ? 4 : 11); x < VW; x += 18) {
        ctx.fillRect(x, y, 3, 2);
      }
    }

    // Gently swaying pixel grass tufts & flowers
    const sway = Math.sin(time * 2.2) > 0 ? 1 : 0;
    ctx.fillStyle = dark ? '#22C55E' : '#4ADE80';
    for (let x = 4; x < VW; x += 14) {
      ctx.fillRect(x + sway, groundY - 1, 2, 1);
    }
    for (let i = 0; i < flowers.length; i++) {
      const fl = flowers[i];
      ctx.fillStyle = dark ? '#15803D' : '#16A34A';
      ctx.fillRect(fl.x, groundY - (fl.tall ? 3 : 2), 1, fl.tall ? 3 : 2);
      ctx.fillStyle = fl.color;
      ctx.fillRect(fl.x - 1, groundY - (fl.tall ? 4 : 3), 3, 1);
      ctx.fillRect(fl.x, groundY - (fl.tall ? 5 : 4), 1, 3);
    }

    // 6. Campfire (Night) or Cozy Pixel Lantern/Signpost (Day)
    const fireX = boy.x - 18;
    if (dark) {
      // Soft stepped pixel-ellipse campfire glow (no harsh box edges)
      const flicker = Math.floor(time * 7) % 3;
      const gcx = fireX + 4;
      const gcy = groundY - 2;
      ctx.fillStyle = 'rgba(251, 146, 60, 0.08)';
      ctx.fillRect(gcx - 10, gcy - 6, 20 + flicker, 2);
      ctx.fillRect(gcx - 13, gcy - 4, 26 + flicker, 5);
      ctx.fillRect(gcx - 10, gcy + 1, 20 + flicker, 2);
      ctx.fillStyle = 'rgba(254, 240, 138, 0.10)';
      ctx.fillRect(gcx - 6, gcy - 4, 12, 4);
      ctx.fillRect(gcx - 4, gcy - 5, 8, 6);
      drawSprite(FIRE_FRAMES[flicker], FIRE_PAL, fireX, groundY - 7, false);

      // Rising pixel embers
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        ctx.fillStyle = e.life > 0.5 ? '#FEF08A' : '#FB923C';
        ctx.fillRect(Math.round(e.x), Math.round(e.y), 1, 1);
      }
    } else {
      // Cute Pixel Wooden Signpost
      const signX = fireX + 2;
      ctx.fillStyle = '#78350F';
      ctx.fillRect(signX + 3, groundY - 10, 2, 10);
      ctx.fillStyle = '#B45309';
      ctx.fillRect(signX - 1, groundY - 13, 10, 5);
      ctx.fillStyle = '#FEF3C7';
      ctx.fillRect(signX + 1, groundY - 11, 6, 1);
    }

    // 7. The Little Boy (with subtle breathing bob, blinking & waving!)
    const boyBob = Math.floor(time * 1.4) % 2 === 0 ? 0 : -1;
    const boySprite = boy.waveTimer > 0 ? BOY_WAVE : BOY_SIT;
    drawSprite(boySprite, BOY_PAL, boy.x, groundY - 19 + boyBob, false);
    if (boy.blinking && boy.waveTimer <= 0) {
      // Close eyes on row 6
      ctx.fillStyle = BOY_PAL.s;
      ctx.fillRect(boy.x + 5, groundY - 19 + boyBob + 6, 1, 1);
      ctx.fillRect(boy.x + 9, groundY - 19 + boyBob + 6, 1, 1);
    }

    // 8. The Little Cat (sitting with wagging tail / napping / strolling / hopping!)
    const catBob = cat.state === 'sit' && Math.floor(time * 1.8) % 2 === 0 ? 0 : 0;
    const catDrawY = groundY - 12 + Math.round(cat.hopY) + catBob;
    if (cat.state === 'stroll') {
      const sprite = cat.walkFrame === 0 ? CAT_WALK_1 : CAT_WALK_2;
      drawSprite(sprite, CAT_PAL, cat.x, catDrawY + 1, cat.facing < 0);
    } else {
      const sprite = cat.state === 'nap' ? CAT_NAP : CAT_SIT;
      drawSprite(sprite, CAT_PAL, cat.x, catDrawY, false);
      if (cat.blinking && cat.state !== 'nap') {
        ctx.fillStyle = CAT_PAL.o;
        ctx.fillRect(Math.round(cat.x) + 3, catDrawY + 4, 1, 1);
        ctx.fillRect(Math.round(cat.x) + 7, catDrawY + 4, 1, 1);
      }
      // Animated 3-frame wagging pixel tail
      const tailIdx = Math.floor(time * (cat.state === 'happy' ? 8 : 2.6)) % CAT_TAILS.length;
      drawPoints(CAT_TAILS[tailIdx], CAT_PAL, cat.x, catDrawY);
    }

    // 9. Ambient Fireflies (Night) or Butterflies (Day)
    if (dark) {
      for (let i = 0; i < fireflies.length; i++) {
        const f = fireflies[i];
        const fy = f.y + Math.sin(time * 2.1 + f.phase) * 3;
        const glow = Math.sin(time * 3.5 + f.phase) > -0.2;
        if (glow) {
          ctx.fillStyle = 'rgba(253, 224, 71, 0.25)';
          ctx.fillRect(Math.round(f.x) - 1, Math.round(fy) - 1, 3, 3);
          ctx.fillStyle = '#FEF08A';
          ctx.fillRect(Math.round(f.x), Math.round(fy), 1, 1);
        }
      }
    } else {
      const wingUp = Math.floor(time * 9) % 2 === 0;
      for (let i = 0; i < butterflies.length; i++) {
        const b = butterflies[i];
        const bx = Math.round(b.x);
        const by = Math.round(b.y + Math.sin(time * 3 + b.phase) * 3);
        ctx.fillStyle = b.color;
        if (wingUp) {
          ctx.fillRect(bx - 1, by - 1, 1, 2);
          ctx.fillRect(bx + 1, by - 1, 1, 2);
        } else {
          ctx.fillRect(bx - 1, by, 1, 1);
          ctx.fillRect(bx + 1, by, 1, 1);
        }
        ctx.fillStyle = '#18181B';
        ctx.fillRect(bx, by, 1, 1);
      }
    }

    // 10. Floating Hearts & zZz
    for (let i = 0; i < floaters.length; i++) {
      const fl = floaters[i];
      ctx.globalAlpha = Math.max(0, Math.min(1, fl.life / fl.maxLife));
      if (fl.kind === 'heart') {
        drawSprite(HEART_SPRITE, { R: '#FB7185' }, fl.x, fl.y, false);
      } else if (fl.kind === 'z') {
        const zx = Math.round(fl.x);
        const zy = Math.round(fl.y);
        ctx.fillStyle = dark ? '#BAE6FD' : '#0284C7';
        ctx.fillRect(zx, zy, 3, 1);
        ctx.fillRect(zx + 1, zy + 1, 1, 1);
        ctx.fillRect(zx, zy + 2, 3, 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', function (e) {
    mouseRatioX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
  });

  // Allow clicking open background area (including directly on the boy/cat!) to interact
  document.addEventListener('click', function (e) {
    if (e.target.closest('a, button, .rpg-panel, .navbar, .footer')) return;
    if (window.wl102PixelScene) {
      window.wl102PixelScene.callCatTo(e.clientX);
    }
  });

  resize();
  requestAnimationFrame(loop);
})();
