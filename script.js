(() => {
  'use strict';

  // Fallback copy synced with 7intelligence.json so file:// works without CORS errors.
  // Over HTTP/HTTPS, fetch('./7intelligence.json') overrides this as the live source of truth.
  const FALLBACK_DATA = {
    domain: '7intelligence.guide',
    appTitle: 'The 7 Levels of Intelligence',
    appSubtitle: 'From gathering raw facts to combining knowledge, humility, and judgment in real life.',
    chat: {
      name: 'Intelligence Guide',
      status: 'Explains all 7 levels',
      greeting: 'Hi! Ask me about any of the 7 levels of intelligence, where most people plateau, or a real-life example.',
      placeholder: 'Ask about a level…',
      chips: [
        { label: 'All 7 levels', prompt: 'What are all 7 levels?' },
        { label: 'Where do people plateau?', prompt: 'Where do many people plateau?' },
        { label: 'This level', prompt: 'Explain this level simply' },
        { label: 'Real-life example', prompt: 'Give me another example' }
      ]
    },
    overview: {
      centerTitle: 'Growth Path',
      centerSubtitle: 'Collector → Wisdom'
    },
    levels: [
      {
        id: 1,
        slug: '01-collector',
        shortTitle: 'Collector',
        title: 'The Collector',
        subtitle: 'Level 01 of 07 · Gathering Information',
        scene: 'collector',
        pose: 'collect',
        color: '#46729f',
        statement: 'The Collector – Gathers facts, quotes, trivia, and information without necessarily connecting or applying them.',
        description: 'Gathers facts, quotes, trivia, and information without necessarily connecting or applying them.',
        note: '',
        exampleLabel: 'Example —',
        example: 'Saving dozens of articles, quotes, and statistics about productivity without stopping to understand why they work or using them.',
        summary: 'Gathers facts, quotes, and trivia without connecting or applying them.',
        narration: 'Level one starts with gathering—facts, quotes, and trivia neatly piled up, not yet connected.',
        tip: 'Collecting is a useful starting point, as long as you do not mistake bookmarks for understanding.',
        otherExample: 'Memorizing historical dates and famous quotes without exploring the causes behind those events.',
        keywords: ['collect', 'collector', 'fact', 'quote', 'trivia', 'gather', 'memoriz', '1', 'one', 'first']
      },
      {
        id: 2,
        slug: '02-understander',
        shortTitle: 'Understander',
        title: 'The Understander',
        subtitle: 'Level 02 of 07 · Grasping How & Why',
        scene: 'understander',
        pose: 'magnify',
        color: '#5b7a6b',
        statement: 'The Understander – Moves past memorizing facts to grasp how and why things actually work.',
        description: 'Moves past memorizing facts to grasp how and why things actually work.',
        note: '',
        exampleLabel: 'Example —',
        example: 'Instead of memorizing a physics formula, tracing how each variable pushes and pulls on the outcome.',
        summary: 'Moves past memorizing facts to grasp how and why things actually work.',
        narration: 'Now we look inside the gears—moving past memorizing facts to grasp how and why things work.',
        tip: 'A quick test of true understanding: try explaining the idea in plain words without jargon.',
        otherExample: 'Understanding how compound interest grows from interest earning interest, not just reciting the equation.',
        keywords: ['understand', 'understander', 'how', 'why', 'mechanism', 'grasp', '2', 'two', 'second']
      },
      {
        id: 3,
        slug: '03-problem-solver',
        shortTitle: 'Problem Solver',
        title: 'The Problem Solver',
        subtitle: 'Level 03 of 07 · Practical Results',
        scene: 'solver',
        pose: 'wrench',
        color: '#c98234',
        statement: 'The Problem Solver – Applies that understanding to fix issues, debug systems, and get practical results. (Where many capable people plateau.)',
        description: 'Applies that understanding to fix issues, debug systems, and get practical results.',
        note: 'Where many capable people plateau.',
        exampleLabel: 'Example —',
        example: 'Diagnosing a slow web app down to one unindexed database query and fixing it so pages load in milliseconds.',
        summary: 'Applies understanding to fix issues, debug systems, and get results.',
        narration: 'Here understanding turns into action—debugging issues and getting results. Many capable people stop right here.',
        tip: 'Problem solving brings visible rewards, which is exactly why it is easy to plateau before building humility and perspective.',
        otherExample: 'Fixing a recurring household budget shortfall by tracking leaks and automating bill timing.',
        keywords: ['problem', 'solver', 'fix', 'debug', 'practical', 'result', 'plateau', '3', 'three', 'third']
      },
      {
        id: 4,
        slug: '04-self-awareness',
        shortTitle: 'Self-Awareness',
        title: "The One Who Knows What They Don't Know",
        subtitle: 'Level 04 of 07 · Intellectual Humility',
        scene: 'humility',
        pose: 'point',
        color: '#46729f',
        statement: "The One Who Knows What They Don't Know – Develops self-awareness and intellectual humility, clearly spotting their own blind spots and limits.",
        description: 'Develops self-awareness and intellectual humility, clearly spotting their own blind spots and limits.',
        note: '',
        exampleLabel: 'Example —',
        example: 'Pausing before giving advice outside your expertise and naming the assumptions you might be missing.',
        summary: 'Builds self-awareness and intellectual humility to spot blind spots.',
        narration: 'Past the plateau comes humility—seeing clearly what sits inside your circle of knowledge, and what lies beyond it.',
        tip: 'Knowing the edge of your knowledge turns blind spots into questions you can actually explore.',
        otherExample: 'A skilled engineer admitting they lack medical training and deferring to a clinician on a diagnosis.',
        keywords: ["don't know", 'dont know', 'blind spot', 'humility', 'self-aware', 'limit', '4', 'four', 'fourth']
      },
      {
        id: 5,
        slug: '05-updater',
        shortTitle: 'Updater',
        title: 'The Updater',
        subtitle: 'Level 05 of 07 · Adapting Mental Models',
        scene: 'updater',
        pose: 'swap',
        color: '#4c8b57',
        statement: 'The Updater – Actively changes their beliefs, habits, and mental models when better evidence appears.',
        description: 'Actively changes their beliefs, habits, and mental models when better evidence appears.',
        note: '',
        exampleLabel: 'Example —',
        example: 'Retiring a favorite workflow once real data shows a simpler approach consistently produces better outcomes.',
        summary: 'Actively updates beliefs, habits, and models when better evidence arrives.',
        narration: 'Spotting a blind spot only helps if you adapt—replacing old assumptions when stronger evidence arrives.',
        tip: 'Treat your beliefs like software versions: updating them is a sign of strength, not inconsistency.',
        otherExample: 'Changing your sleep routine after tracking shows late-night screens genuinely worsen your morning focus.',
        keywords: ['update', 'updater', 'belief', 'habit', 'mental model', 'evidence', 'change', '5', 'five', 'fifth']
      },
      {
        id: 6,
        slug: '06-connector',
        shortTitle: 'Connector',
        title: 'The Connector',
        subtitle: 'Level 06 of 07 · Cross-Field Patterns',
        scene: 'connector',
        pose: 'point',
        color: '#b8762c',
        statement: 'The Connector – Links ideas across completely different fields and spots deeper patterns others miss.',
        description: 'Links ideas across completely different fields and spots deeper patterns others miss.',
        note: '',
        exampleLabel: 'Example —',
        example: 'Recognizing that a bottleneck in software teams mirrors congestion dynamics from urban traffic engineering.',
        summary: 'Links ideas across unrelated fields and spots deeper hidden patterns.',
        narration: 'With sharper models, you start linking completely different fields—revealing deep patterns others overlook.',
        tip: 'Reading widely across unrelated subjects gives your mind more bridges to build.',
        otherExample: 'Applying feedback-loop ideas from ecology to design healthier online communities.',
        keywords: ['connect', 'connector', 'link', 'pattern', 'field', 'cross', '6', 'six', 'sixth']
      },
      {
        id: 7,
        slug: '07-wisdom',
        shortTitle: 'Wisdom',
        title: 'Wisdom',
        subtitle: 'Level 07 of 07 · Judgment Over Time',
        scene: 'wisdom',
        pose: 'wisdom',
        color: '#3f5e4d',
        statement: 'Wisdom – Combines knowledge, humility, and judgment to make sound long-term decisions in real life.',
        description: 'Combines knowledge, humility, and judgment to make sound long-term decisions in real life.',
        note: '',
        exampleLabel: 'Example —',
        example: "Choosing a slower, sustainable path that protects your team's trust and health rather than chasing a quick win.",
        summary: 'Combines knowledge, humility, and judgment for sound long-term decisions.',
        narration: 'Finally comes wisdom—bringing knowledge, humility, and judgment together for choices that hold up over time.',
        tip: 'Short-term cleverness wins today; wisdom considers what still looks right years from now.',
        otherExample: 'Investing steadily in relationships and reputation instead of sacrificing them for a temporary advantage.',
        keywords: ['wisdom', 'wise', 'judgment', 'long-term', 'decision', 'real life', '7', 'seven', 'last']
      }
    ]
  };

  // Palette echoing theme.png's pure white + charcoal + sage oak
  const PAL = {
    ground: '#ecece7',
    shadow: '#e1e1da',
    shadowDark: '#d0d0c7',

    hairDark: '#1f1d1b',
    hairMid: '#36322e',
    hairHi: '#4e4842',

    skin: '#f2c9a8',
    skinShade: '#dca984',
    blush: '#e79e90',
    eye: '#18181b',
    brow: '#2c2623',
    mouth: '#9f584b',
    mouthDark: '#6e342b',

    collar: '#f5f5f2',
    sweater: '#3f5e4d',
    sweaterHi: '#567c66',
    sweaterDark: '#2c4437',
    sweaterHem: '#273d31',

    pants: '#2e3136',
    pantsDark: '#1f2226',
    shoe: '#4c382a',
    shoeHi: '#6c513e',

    wood: '#a3896d',
    woodDark: '#75604a',
    woodLight: '#c4ab8d',

    boardBg: '#f9f9f6',
    boardLine: '#e2e2db',
    paper: '#fcfcfa',
    paperEdge: '#d4d4cc',

    slate: '#46729f',
    slateHi: '#74a2cf',
    slateSoft: '#dce9f4',
    slateDark: '#2e4e70',

    green: '#4c8b57',
    greenHi: '#79b574',
    greenMid: '#5ea062',
    greenSoft: '#dfeee0',
    greenDark: '#305e3a',

    amber: '#cf8735',
    amberHi: '#f0bb6c',
    amberSoft: '#fbf0dc',
    amberDark: '#965d1c',

    coral: '#c9574b',
    coralHi: '#e68c82',
    coralSoft: '#f9e2de',
    coralDark: '#8c332b',

    metal: '#8d9196',
    metalHi: '#c4c7ca',
    metalDark: '#585c61'
  };

  // Logical pixel grid (148 x 56 upscaled cleanly 3x -> 444 x 168)
  const LW = 148;
  const LH = 56;
  const SCALE = 3;
  const GROUND_Y = 50;

  const bufferCanvas = document.createElement('canvas');
  bufferCanvas.width = LW;
  bufferCanvas.height = LH;
  const bctx = bufferCanvas.getContext('2d');
  bctx.imageSmoothingEnabled = false;

  // Pixel primitives
  function px(x, y, c) {
    const ix = Math.round(x);
    const iy = Math.round(y);
    if (ix < 0 || ix >= LW || iy < 0 || iy >= LH) return;
    bctx.fillStyle = c;
    bctx.fillRect(ix, iy, 1, 1);
  }

  function rect(x, y, w, h, c) {
    bctx.fillStyle = c;
    bctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function box(x, y, w, h, fill, border) {
    rect(x, y, w, h, border);
    if (w > 2 && h > 2) rect(x + 1, y + 1, w - 2, h - 2, fill);
  }

  function hline(x, y, len, c) {
    rect(x, y, len, 1, c);
  }

  function vline(x, y, len, c) {
    rect(x, y, 1, len, c);
  }

  function line(x0, y0, x1, y1, c) {
    let ix0 = Math.round(x0);
    let iy0 = Math.round(y0);
    const ix1 = Math.round(x1);
    const iy1 = Math.round(y1);
    const dx = Math.abs(ix1 - ix0);
    const dy = Math.abs(iy1 - iy0);
    const sx = ix0 < ix1 ? 1 : -1;
    const sy = iy0 < iy1 ? 1 : -1;
    let err = dx - dy;
    while (true) {
      px(ix0, iy0, c);
      if (ix0 === ix1 && iy0 === iy1) break;
      const e2 = err * 2;
      if (e2 > -dy) { err -= dy; ix0 += sx; }
      if (e2 < dx) { err += dx; iy0 += sy; }
    }
  }

  function circleRing(cx, cy, r, c, dotted = false, phase = 0) {
    const steps = Math.max(16, Math.round(r * 7));
    for (let i = 0; i < steps; i++) {
      if (dotted && ((i + phase) % 3 !== 0)) continue;
      const a = (i / steps) * Math.PI * 2;
      px(cx + Math.cos(a) * r, cy + Math.sin(a) * r, c);
    }
  }

  function circleFill(cx, cy, r, c) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (dx * dx + dy * dy <= r * r + 0.4) px(cx + dx, cy + dy, c);
      }
    }
  }

  function qCurvePoint(p0, p1, p2, t) {
    const u = 1 - t;
    return {
      x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
      y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y
    };
  }

  function drawDottedCurve(p0, p1, p2, c, steps = 16, phase = 0) {
    for (let i = 0; i <= steps; i++) {
      if (((i + phase) % 3) === 0) {
        const pt = qCurvePoint(p0, p1, p2, i / steps);
        px(pt.x, pt.y, c);
      }
    }
  }

  function drawCheck(x, y, c) {
    px(x, y + 2, c);
    px(x + 1, y + 3, c);
    px(x + 2, y + 2, c);
    px(x + 3, y + 1, c);
    px(x + 4, y, c);
  }

  function drawCross(x, y, c) {
    px(x, y, c); px(x + 2, y, c);
    px(x + 1, y + 1, c);
    px(x, y + 2, c); px(x + 2, y + 2, c);
  }

  function drawMiniQuestion(x, y, c) {
    hline(x, y, 3, c);
    px(x + 2, y + 1, c);
    px(x + 1, y + 2, c);
    px(x + 1, y + 4, c);
  }

  function drawSparkle(x, y, c) {
    px(x, y, c);
    px(x - 1, y, c); px(x + 1, y, c);
    px(x, y - 1, c); px(x, y + 1, c);
  }

  function drawShadow(cx, w, y = GROUND_Y) {
    const x = Math.round(cx - w / 2);
    hline(x + 1, y, w - 2, PAL.shadowDark);
    hline(x, y + 1, w, PAL.shadow);
  }

  function drawGroundLine() {
    hline(4, GROUND_Y, LW - 8, PAL.ground);
    px(10, GROUND_Y + 2, '#f1f1ec');
    px(48, GROUND_Y + 2, '#efefea');
    px(96, GROUND_Y + 2, '#f1f1ec');
    px(136, GROUND_Y + 2, '#efefea');
  }

  // Pixel-art presenter head (14 x 14)
  const HEAD_ROWS = [
    '....HHHHHH....',
    '..HHhhHHhhHH..',
    '.HHhhHHHHHHhH.',
    '.HHHhhhhHHHHH.',
    '.HHSSSSSSSSHH.',
    '.HSSSSSSSSSSH.',
    '.SSSSSSSSSSSS.',
    '.SSSSSSSSSSSS.',
    '.ssSSSSSSSSss.',
    '.ssSSSSSSSSss.',
    '..sSSSSSSSSs..',
    '..ssSSSSSSss..',
    '...ssssssss...',
    '....sSSSSs....'
  ];

  const HEAD_COLOR_MAP = {
    H: PAL.hairDark,
    h: PAL.hairMid,
    S: PAL.skin,
    s: PAL.skinShade
  };

  function drawPresenterHead(hx, hy, opts) {
    for (let r = 0; r < HEAD_ROWS.length; r++) {
      const row = HEAD_ROWS[r];
      for (let c = 0; c < row.length; c++) {
        if (row[c] !== '.') px(hx + c, hy + r, HEAD_COLOR_MAP[row[c]]);
      }
    }
    hline(hx + 4, hy + 1, 2, PAL.hairHi);
    px(hx + 8, hy + 2, PAL.hairHi);
    px(hx, hy + 7, PAL.skinShade); px(hx, hy + 8, PAL.skinShade);
    px(hx + 13, hy + 7, PAL.skinShade); px(hx + 13, hy + 8, PAL.skinShade);

    px(hx + 2, hy + 5, PAL.hairMid); px(hx + 11, hy + 5, PAL.hairDark);
    px(hx + 3, hy + 4, PAL.hairDark); px(hx + 4, hy + 4, PAL.hairMid);
    px(hx + 9, hy + 4, PAL.hairDark);

    const browY = hy + (opts.browLift ? 5 : 6);
    hline(hx + 4, browY, 2, PAL.brow);
    hline(hx + 8, browY, 2, PAL.brow);

    const eyeShift = opts.lookRight ? 1 : 0;
    if (opts.blink) {
      hline(hx + 4 + eyeShift, hy + 8, 2, PAL.brow);
      hline(hx + 8 + eyeShift, hy + 8, 2, PAL.brow);
    } else {
      px(hx + 4 + eyeShift, hy + 7, PAL.eye); px(hx + 4 + eyeShift, hy + 8, PAL.eye);
      px(hx + 8 + eyeShift, hy + 7, PAL.eye); px(hx + 8 + eyeShift, hy + 8, PAL.eye);
    }

    px(hx + 3, hy + 9, PAL.blush);
    px(hx + 10, hy + 9, PAL.blush);

    const mx = hx + 6 + eyeShift;
    if (opts.happy) {
      px(mx - 1, hy + 10, PAL.mouth);
      hline(mx, hy + 11, 2, PAL.mouth);
      px(mx + 2, hy + 10, PAL.mouth);
    } else if (opts.mouthState === 2) {
      hline(mx, hy + 10, 2, PAL.mouthDark);
      hline(mx, hy + 11, 2, PAL.mouth);
    } else if (opts.mouthState === 1) {
      hline(mx, hy + 10, 2, PAL.mouth);
      px(mx, hy + 11, PAL.mouthDark);
    } else {
      hline(mx, hy + 10, 2, PAL.mouth);
      px(mx + 2, hy + 10, PAL.skinShade);
    }
  }

  function drawPresenter(cx, t, opts) {
    const hop = opts.hopOffset;
    const breath = Math.round(Math.sin(t * 2.6) * 0.45);
    const talkNod = opts.isTalking ? Math.round(Math.sin(t * 14) * 0.48) : 0;
    const bodyY = GROUND_Y - 22 - hop;
    const headY = bodyY - 13 + breath + talkNod;
    const headX = Math.round(cx - 7);
    const tx = Math.round(cx - 5);

    drawShadow(cx, hop > 1 ? 10 : 14);

    // Legs & shoes
    const legSwing = hop > 1 ? 1 : 0;
    rect(tx + 1, bodyY + 12, 4, 8 - legSwing, PAL.pantsDark);
    rect(tx + 1, bodyY + 12, 3, 7 - legSwing, PAL.pants);
    rect(tx + 6, bodyY + 12, 4, 8 - legSwing, PAL.pants);
    rect(tx + 8, bodyY + 12, 2, 7 - legSwing, PAL.pantsDark);
    vline(tx + 5, bodyY + 14, 6, '#ffffff');
    hline(tx, bodyY + 20 - legSwing, 5, PAL.shoe);
    hline(tx + 1, bodyY + 21 - legSwing, 4, PAL.shoe);
    px(tx + 3, bodyY + 20 - legSwing, PAL.shoeHi);
    hline(tx + 6, bodyY + 20 - legSwing, 5, PAL.shoe);
    hline(tx + 6, bodyY + 21 - legSwing, 4, PAL.shoe);
    px(tx + 9, bodyY + 20 - legSwing, PAL.shoeHi);

    // Cozy sage-oak crewneck sweater
    const sy = bodyY + breath;
    rect(tx - 1, sy + 1, 13, 11, PAL.sweaterDark);
    rect(tx, sy, 11, 12, PAL.sweater);
    hline(tx + 1, sy, 9, PAL.sweaterHi);
    rect(tx + 1, sy + 1, 4, 9, PAL.sweaterHi);
    vline(tx + 10, sy + 2, 9, PAL.sweaterDark);
    hline(tx, sy + 11, 11, PAL.sweaterHem);
    px(tx + 2, sy + 11, PAL.sweaterDark);
    px(tx + 5, sy + 11, PAL.sweaterDark);
    px(tx + 8, sy + 11, PAL.sweaterDark);
    hline(tx + 3, sy, 5, PAL.collar);
    hline(tx + 4, sy + 1, 3, PAL.collar);
    px(tx + 5, sy + 2, PAL.sweaterDark);

    // Left arm
    const leftSway = Math.round(Math.sin(t * 2.2) * 0.45);
    rect(tx - 3, sy + 1, 3, 9 + leftSway, PAL.sweaterDark);
    rect(tx - 2, sy + 1, 2, 8 + leftSway, PAL.sweater);
    rect(tx - 3, sy + 10 + leftSway, 2, 2, PAL.skin);
    px(tx - 3, sy + 11 + leftSway, PAL.skinShade);

    // Right arm pose
    const pose = opts.waving ? 'wave' : opts.pose;
    const bob = Math.round(Math.sin(t * 4.8) * 0.55);

    if (pose === 'wave') {
      const waveX = Math.round(Math.sin(t * 16) * 1.1);
      rect(tx + 11, sy + 1, 3, 4, PAL.sweater);
      rect(tx + 13, sy - 3, 3, 5, PAL.sweater);
      rect(tx + 13 + waveX, sy - 6, 3, 3, PAL.skin);
      px(tx + 15 + waveX, sy - 6, PAL.skinShade);
    } else if (pose === 'collect') {
      rect(tx + 11, sy + 2, 4, 3, PAL.sweater);
      hline(tx + 11, sy + 2, 4, PAL.sweaterHi);
      rect(tx + 15, sy + 3 + bob, 2, 2, PAL.skin);
      // Small open notebook of collected quotes
      box(tx + 17, sy - 1 + bob, 7, 7, PAL.paper, PAL.slateDark);
      hline(tx + 19, sy + 1 + bob, 3, PAL.amber);
      hline(tx + 19, sy + 3 + bob, 4, PAL.slateHi);
      hline(tx + 19, sy + 5 + bob, 2, PAL.green);
    } else if (pose === 'magnify') {
      rect(tx + 11, sy + 2, 5, 3, PAL.sweater);
      hline(tx + 11, sy + 2, 5, PAL.sweaterHi);
      rect(tx + 15, sy + 1 + bob, 3, 2, PAL.skin);
      const gx = tx + 18;
      const gy = sy - 5 + bob;
      line(tx + 17, sy + 2 + bob, gx + 1, gy + 4, PAL.woodDark);
      hline(gx + 1, gy, 4, PAL.slateDark);
      hline(gx + 1, gy + 5, 4, PAL.slateDark);
      vline(gx, gy + 1, 4, PAL.slateDark);
      vline(gx + 5, gy + 1, 4, PAL.slateDark);
      rect(gx + 1, gy + 1, 4, 4, PAL.slateSoft);
      px(gx + 1, gy + 1, '#ffffff'); px(gx + 2, gy + 1, '#ffffff');
      px(gx + 1, gy + 2, '#ffffff'); px(gx + 4, gy + 4, PAL.slateHi);
    } else if (pose === 'wrench') {
      rect(tx + 11, sy + 2, 5, 3, PAL.sweater);
      hline(tx + 11, sy + 2, 5, PAL.sweaterHi);
      rect(tx + 15, sy + 2 + bob, 3, 2, PAL.skin);
      // Tiny silver wrench
      line(tx + 17, sy + 3 + bob, tx + 22, sy - 2 + bob, PAL.metalDark);
      rect(tx + 21, sy - 4 + bob, 3, 3, PAL.metal);
      px(tx + 23, sy - 4 + bob, '#ffffff');
    } else if (pose === 'swap') {
      rect(tx + 11, sy + 2, 5, 3, PAL.sweater);
      hline(tx + 11, sy + 2, 5, PAL.sweaterHi);
      rect(tx + 16, sy + 2 + bob, 2, 2, PAL.skin);
      // Crisp fresh card being held up
      box(tx + 18, sy - 2 + bob, 6, 7, PAL.greenSoft, PAL.green);
      drawCheck(tx + 18, sy + bob, PAL.greenDark);
    } else if (pose === 'wisdom') {
      rect(tx + 11, sy + 2, 4, 3, PAL.sweater);
      rect(tx + 14, sy + 3 + bob, 2, 2, PAL.skin);
      // Warm little golden lantern/book of wisdom
      box(tx + 16, sy - 3 + bob, 7, 8, PAL.amberSoft, PAL.woodDark);
      rect(tx + 18, sy - 1 + bob, 3, 4, PAL.amberHi);
      px(tx + 19, sy + bob, '#fffef4');
    } else {
      // Pointing stylus
      rect(tx + 11, sy + 2, 4, 3, PAL.sweater);
      hline(tx + 11, sy + 2, 4, PAL.sweaterHi);
      rect(tx + 15, sy + 2 + bob, 4, 2, PAL.sweaterDark);
      rect(tx + 18, sy + 2 + bob, 3, 2, PAL.skin);
      line(tx + 20, sy + 2 + bob, tx + 26, sy - 3 + bob, PAL.amber);
      px(tx + 26, sy - 3 + bob, PAL.amberHi);
    }

    drawPresenterHead(headX, headY, {
      blink: opts.blink,
      mouthState: opts.mouthState,
      lookRight: true,
      browLift: opts.browLift || opts.waving,
      happy: opts.waving || (opts.isWisdom && !opts.isTalking)
    });
  }

  // ---- 7 Custom Animated Pixel-Art Scenes for the 7 Levels of Intelligence ----

  // Level 1: The Collector — Bookshelf + drifting disconnected facts, quotes & trivia cards
  function drawSceneCollector(t) {
    // Wooden bookshelf frame
    const sx = 64;
    const sy = 12;
    drawShadow(sx + 28, 58);
    box(sx, sy, 56, 38, '#f7f5f0', PAL.woodDark);
    hline(sx + 1, sy + 1, 54, PAL.woodLight);
    // Horizontal shelves
    hline(sx + 1, sy + 12, 54, PAL.wood);
    hline(sx + 1, sy + 24, 54, PAL.wood);
    hline(sx, sy + 37, 56, PAL.woodDark);

    // Top shelf: neat disconnected trivia books & blocks
    rect(sx + 5, sy + 4, 4, 8, PAL.slate);
    rect(sx + 10, sy + 5, 3, 7, PAL.amber);
    rect(sx + 14, sy + 3, 4, 9, PAL.green);
    // Small separate quote card
    box(sx + 28, sy + 4, 11, 7, PAL.paper, PAL.paperEdge);
    px(sx + 30, sy + 6, PAL.amber); px(sx + 32, sy + 6, PAL.amber);
    hline(sx + 30, sy + 8, 7, PAL.boardLine);
    // Tiny trophy/trivia star sitting solo
    px(sx + 48, sy + 5, PAL.amberHi);
    hline(sx + 47, sy + 6, 3, PAL.amber);
    hline(sx + 46, sy + 7, 5, PAL.amberHi);

    // Middle shelf: more isolated piles (no lines linking them!)
    rect(sx + 6, sy + 17, 9, 7, PAL.coralSoft);
    hline(sx + 6, sy + 17, 9, PAL.coral);
    hline(sx + 6, sy + 20, 9, PAL.paper);
    rect(sx + 22, sy + 15, 4, 9, PAL.slateDark);
    rect(sx + 27, sy + 16, 4, 8, PAL.slateHi);
    rect(sx + 39, sy + 16, 12, 8, PAL.paper);
    hline(sx + 40, sy + 18, 9, PAL.boardLine);
    hline(sx + 40, sy + 21, 7, PAL.slateHi);

    // Bottom shelf: unorganized loose stacks
    rect(sx + 7, sy + 29, 10, 8, PAL.amberSoft);
    hline(sx + 7, sy + 29, 10, PAL.amber);
    rect(sx + 24, sy + 28, 12, 9, PAL.greenSoft);
    hline(sx + 24, sy + 28, 12, PAL.green);
    rect(sx + 43, sy + 30, 8, 7, PAL.slateSoft);
    hline(sx + 43, sy + 30, 8, PAL.slate);

    // New loose fact cards gently drifting in from upper right
    const u1 = (t * 0.36) % 1;
    const fx1 = Math.round(138 - u1 * 22);
    const fy1 = Math.round(14 + Math.sin(u1 * 5) * 3 + u1 * 8);
    if (u1 < 0.85) {
      box(fx1, fy1, 7, 5, PAL.paper, PAL.slate);
      hline(fx1 + 2, fy1 + 2, 3, PAL.slateHi);
    }

    const u2 = (t * 0.36 + 0.5) % 1;
    const fx2 = Math.round(138 - u2 * 18);
    const fy2 = Math.round(28 + Math.cos(u2 * 4) * 3 + u2 * 6);
    if (u2 < 0.85) {
      box(fx2, fy2, 7, 5, PAL.amberSoft, PAL.amber);
      px(fx2 + 2, fy2 + 2, PAL.amberDark);
      px(fx2 + 4, fy2 + 2, PAL.amberDark);
    }
  }

  // Helper to draw a rotating pixel gear
  function drawGear(cx, cy, r, c, dark, phase) {
    circleFill(cx, cy, r, c);
    circleFill(cx, cy, Math.max(1, r - 3), '#f7f7f4');
    const teeth = 8;
    for (let i = 0; i < teeth; i++) {
      const a = (i / teeth) * Math.PI * 2 + phase;
      const tx = cx + Math.cos(a) * (r + 1.1);
      const ty = cy + Math.sin(a) * (r + 1.1);
      rect(tx - 1, ty - 1, 2, 2, dark);
    }
    px(cx, cy, dark);
  }

  // Level 2: The Understander — Cutaway mechanism with interlocking gears & aha lightbulb
  function drawSceneUnderstander(t) {
    const bx = 62;
    const by = 14;
    drawShadow(bx + 35, 68);
    box(bx, by, 70, 32, '#f7f7f4', PAL.metalDark);
    hline(bx + 1, by + 1, 68, '#ffffff');
    // Subtle cutaway glass sheen
    line(bx + 4, by + 4, bx + 11, by + 11, '#ecece6');
    line(bx + 8, by + 4, bx + 13, by + 9, '#ecece6');

    // Two interlocking gears rotating in opposite directions!
    drawGear(bx + 21, by + 17, 6, PAL.slate, PAL.slateDark, t * 1.6);
    drawGear(bx + 35, by + 14, 5, PAL.green, PAL.greenDark, -t * 1.9 + 0.3);

    // Output energy pulse gliding right along track
    hline(bx + 44, by + 15, 19, PAL.boardLine);
    const pulseX = bx + 44 + Math.round(((t * 18) % 19));
    rect(pulseX, by + 14, 3, 3, PAL.amberHi);
    px(pulseX + 1, by + 15, '#ffffff');

    // Cause -> Effect indicator lamp on right of cutaway box
    const lit = Math.sin(t * 3.5) > -0.2;
    box(bx + 59, by + 10, 7, 11, lit ? PAL.amberSoft : '#eeeee9', lit ? PAL.amber : PAL.metal);
    rect(bx + 61, by + 12, 3, 4, lit ? PAL.amberHi : PAL.metalHi);
    if (lit) px(bx + 62, by + 13, '#fffef4');

    // Lightbulb floating gently above the interlocking gears
    const ly = by - 9 + Math.round(Math.sin(t * 3) * 0.5);
    const lx = bx + 28;
    rect(lx - 1, ly + 1, 5, 4, PAL.amberHi);
    hline(lx, ly, 3, PAL.amberHi);
    hline(lx, ly + 5, 3, PAL.metal);
    px(lx + 1, ly + 2, '#fffef6');
    if (Math.floor(t * 4) % 2 === 0) {
      px(lx - 3, ly + 2, PAL.amber);
      px(lx + 5, ly + 2, PAL.amber);
      px(lx + 1, ly - 2, PAL.amber);
    }
  }

  // Level 3: The Problem Solver — Debugging a system + subtle plateau step visual
  function drawSceneSolver(t) {
    const cycle = (t + 2.2) % 5.6;
    const fixed = cycle > 1.5;

    // System panel / machine left
    const mx = 58;
    const my = 15;
    drawShadow(mx + 20, 40);
    box(mx, my, 40, 29, '#262b30', '#16191c');
    // Header dots
    px(mx + 3, my + 3, PAL.coralHi);
    px(mx + 6, my + 3, PAL.amberHi);
    px(mx + 9, my + 3, PAL.greenHi);
    hline(mx + 1, my + 6, 38, '#384047');

    // Code / system rows
    hline(mx + 4, my + 10, 18, PAL.slateHi);
    hline(mx + 4, my + 15, fixed ? 22 : 14, fixed ? PAL.greenHi : PAL.coralHi);
    hline(mx + 4, my + 20, 16, PAL.slateHi);
    hline(mx + 4, my + 24, 24, fixed ? PAL.green : '#58626b');

    // Bug indicator turns into crisp green checkmark
    if (fixed) {
      rect(mx + 29, my + 12, 7, 7, PAL.green);
      drawCheck(mx + 30, my + 14, '#ffffff');
    } else {
      rect(mx + 29, my + 12, 7, 7, PAL.coral);
      drawCross(mx + 31, my + 14, '#ffffff');
    }

    // Subtle staircase / plateau ridge on right nodding to "(Where many capable people plateau.)"
    const px0 = 104;
    drawShadow(px0 + 18, 36);
    // Steps rising to level 3
    rect(px0, 42, 8, 8, '#dcdcd5');
    rect(px0 + 8, 34, 8, 16, '#d2d2ca');
    rect(px0 + 16, 26, 22, 24, PAL.amberSoft);
    hline(px0 + 16, 26, 22, PAL.amber);
    hline(px0 + 16, 27, 22, PAL.amberHi);
    // Small dashed "next level?" upward path above plateau
    for (let i = 0; i < 4; i++) {
      px(px0 + 36 + i * 2, 23 - i * 2, '#d5d5cc');
    }
    // Little steady dot resting on the plateau
    rect(px0 + 25, 21, 4, 4, fixed ? PAL.green : PAL.amber);
    px(px0 + 26, 22, '#ffffff');
    // Tiny flag marker
    vline(px0 + 21, 17, 9, PAL.amberDark);
    rect(px0 + 22, 17, 5, 3, PAL.amber);
  }

  // Level 4: The One Who Knows What They Don't Know — Small known circle vs vast unknown horizon
  function drawSceneHumility(t) {
    // Sleek framed board
    const bx = 58;
    const by = 9;
    drawShadow(bx + 40, 74);
    box(bx, by, 80, 38, '#fbfbf9', PAL.boardLine);
    hline(bx, by + 37, 80, PAL.paperEdge);

    const cx = bx + 40;
    const cy = by + 19;
    const phase = Math.floor(t * 2);

    // Outer dashed ring representing the vast "what I don't know"
    circleRing(cx, cy, 16, '#c7cdd2', true, phase);
    circleRing(cx, cy, 12, '#d9dee2', true, -phase);

    // Small calm lit inner circle: "what I know"
    circleFill(cx, cy, 6, PAL.greenSoft);
    circleRing(cx, cy, 6, PAL.green, false);
    drawCheck(cx - 2, cy - 1, PAL.greenDark);

    // Quiet floating "?" blind-spot markers in the outer unknown space
    const spots = [
      { x: cx - 22, y: cy - 11, off: 0 },
      { x: cx + 20, y: cy - 10, off: 1 },
      { x: cx - 24, y: cy + 5, off: 2 },
      { x: cx + 22, y: cy + 4, off: 3 }
    ];
    spots.forEach((s) => {
      const bright = (Math.floor(t * 1.8) + s.off) % 3 === 0;
      drawMiniQuestion(s.x, s.y, bright ? PAL.slate : '#b8c0c7');
    });

    // Subtle dot traveling carefully along the edge of the known circle
    const a = t * 1.1;
    px(cx + Math.cos(a) * 6, cy + Math.sin(a) * 6, PAL.amber);
  }

  // Level 5: The Updater — Old belief v1 card replaced smoothly by evidence-backed v2 card
  function drawSceneUpdater(t) {
    const cycle = (t + 2.0) % 5.4;
    const updated = cycle > 1.3;

    // Old mental model card (v1) left — dims & gets gently crossed out
    const ox = 60;
    const oy = 18;
    drawShadow(ox + 12, 24);
    box(ox, oy, 24, 24, updated ? '#f2f2ee' : PAL.paper, updated ? '#d6d6ce' : PAL.coral);
    hline(ox + 4, oy + 6, 12, updated ? '#c9c9c0' : PAL.coralHi);
    hline(ox + 4, oy + 11, 16, updated ? '#d5d5cd' : PAL.boardLine);
    hline(ox + 4, oy + 15, 10, updated ? '#d5d5cd' : PAL.boardLine);
    if (updated) {
      drawCross(ox + 17, oy + 3, PAL.coralHi);
      line(ox + 4, oy + 18, ox + 18, oy + 6, '#cbcbc2');
    }

    // Smooth curved update arc (top & bottom arrows hinting active revision)
    const phase = -Math.floor(t * 4);
    const topP0 = { x: 86, y: 20 };
    const topP1 = { x: 98, y: 11 };
    const topP2 = { x: 110, y: 20 };
    drawDottedCurve(topP0, topP1, topP2, PAL.greenHi, 14, phase);
    const u = (t * 0.65) % 1;
    const pt = qCurvePoint(topP0, topP1, topP2, u);
    rect(pt.x - 1, pt.y - 1, 3, 3, PAL.green);
    px(pt.x, pt.y, '#ffffff');

    // Bottom subtle evidence feed dot
    const evP0 = { x: 86, y: 40 };
    const evP1 = { x: 98, y: 47 };
    const evP2 = { x: 110, y: 40 };
    drawDottedCurve(evP0, evP1, evP2, '#d8cfb8', 14, phase);

    // New evidence-backed card (v2) right — pops bright & slightly lifted
    const ny = updated ? 14 : 18;
    const nx = 112;
    drawShadow(nx + 13, 26);
    box(nx, ny, 26, 28, updated ? PAL.greenSoft : PAL.paper, updated ? PAL.green : PAL.paperEdge);
    hline(nx + 1, ny + 1, 24, updated ? '#eef7ef' : '#ffffff');
    hline(nx + 4, ny + 7, 14, PAL.greenDark);
    hline(nx + 4, ny + 12, 18, PAL.green);
    hline(nx + 4, ny + 16, 12, PAL.greenHi);
    rect(nx + 15, ny + 19, 7, 6, '#ffffff');
    drawCheck(nx + 16, ny + 20, PAL.green);

    if (updated && Math.floor(t * 4) % 2 === 0) {
      drawSparkle(nx + 27, ny - 1, PAL.amberHi);
    }
  }

  // Level 6: The Connector — Linking 3 unrelated fields (Nature, Tech, Art) to spot deeper patterns
  function drawSceneConnector(t) {
    const bx = 58;
    const by = 9;
    drawShadow(bx + 40, 76);
    box(bx, by, 80, 38, '#fbfbf8', PAL.paperEdge);
    hline(bx, by + 37, 80, PAL.boardLine);

    const n1 = { x: bx + 16, y: by + 13 }; // Nature / leaf
    const n2 = { x: bx + 64, y: by + 13 }; // Tech / gear
    const n3 = { x: bx + 40, y: by + 29 }; // Art / music note
    const mid = { x: bx + 40, y: by + 18 };

    const cycle = (t + 2.8) % 5.6;

    // Connecting threads linking completely different fields!
    if (cycle > 0.5) line(n1.x, n1.y, n2.x, n2.y, PAL.amberHi);
    if (cycle > 1.2) line(n2.x, n2.y, n3.x, n3.y, PAL.amberHi);
    if (cycle > 1.9) line(n3.x, n3.y, n1.x, n1.y, PAL.amberHi);

    // Center glowing deeper pattern node
    if (cycle > 2.2) {
      line(n1.x, n1.y, mid.x, mid.y, PAL.greenHi);
      line(n2.x, n2.y, mid.x, mid.y, PAL.greenHi);
      line(n3.x, n3.y, mid.x, mid.y, PAL.greenHi);
      rect(mid.x - 2, mid.y - 2, 5, 5, PAL.amberSoft);
      rect(mid.x - 1, mid.y - 1, 3, 3, PAL.amber);
      px(mid.x, mid.y, '#fffef4');
      if (Math.floor(t * 5) % 2 === 0) drawSparkle(mid.x, mid.y, PAL.amberHi);
    }

    // Badge 1: Nature (pixel leaf)
    box(n1.x - 6, n1.y - 6, 12, 12, PAL.greenSoft, PAL.green);
    rect(n1.x - 2, n1.y - 2, 4, 4, PAL.green);
    px(n1.x - 3, n1.y + 1, PAL.greenDark);
    px(n1.x + 2, n1.y - 3, PAL.greenHi);
    px(n1.x - 1, n1.y - 1, PAL.greenHi);

    // Badge 2: Tech (mini pixel gear)
    box(n2.x - 6, n2.y - 6, 12, 12, PAL.slateSoft, PAL.slate);
    rect(n2.x - 2, n2.y - 2, 5, 5, PAL.slate);
    rect(n2.x - 1, n2.y - 1, 3, 3, PAL.slateSoft);
    px(n2.x, n2.y - 3, PAL.slateDark); px(n2.x, n2.y + 3, PAL.slateDark);
    px(n2.x - 3, n2.y, PAL.slateDark); px(n2.x + 3, n2.y, PAL.slateDark);

    // Badge 3: Art / Music (pixel eighth note)
    box(n3.x - 6, n3.y - 6, 12, 12, PAL.amberSoft, PAL.amber);
    vline(n3.x, n3.y - 3, 6, PAL.amberDark);
    hline(n3.x, n3.y - 3, 3, PAL.amberDark);
    px(n3.x + 3, n3.y - 2, PAL.amberDark);
    rect(n3.x - 2, n3.y + 1, 3, 2, PAL.amberDark);
  }

  // Level 7: Wisdom — Balance scale (humility & judgment) + Oak tree (homage to theme.png!)
  function drawSceneWisdom(t) {
    // Calm horizon & balance scale on left
    const sx = 72;
    drawShadow(sx, 26);
    // Stand base
    hline(sx - 6, 48, 13, PAL.woodDark);
    hline(sx - 4, 47, 9, PAL.wood);
    vline(sx, 24, 24, PAL.woodDark);
    // Gentle equilibrium sway
    const tilt = Math.round(Math.sin(t * 1.4) * 0.8);
    line(sx - 12, 26 + tilt, sx + 12, 26 - tilt, PAL.amberDark);
    px(sx, 25, PAL.amberHi);
    // Left pan (Knowledge — tiny blue book)
    line(sx - 11, 27 + tilt, sx - 13, 34 + tilt, PAL.metal);
    line(sx - 11, 27 + tilt, sx - 9, 34 + tilt, PAL.metal);
    hline(sx - 14, 34 + tilt, 7, PAL.amberDark);
    rect(sx - 13, 31 + tilt, 5, 3, PAL.slate);
    // Right pan (Humility — tiny golden heart/compass dot)
    line(sx + 11, 27 - tilt, sx + 9, 34 - tilt, PAL.metal);
    line(sx + 11, 27 - tilt, sx + 13, 34 - tilt, PAL.metal);
    hline(sx + 8, 34 - tilt, 7, PAL.amberDark);
    rect(sx + 10, 31 - tilt, 3, 3, PAL.amberHi);

    // Subtle lush oak tree on right (direct visual homage to the tree in theme.png!)
    const tx = 118;
    drawShadow(tx, 30);
    // Trunk & roots
    rect(tx - 2, 34, 5, 16, PAL.woodDark);
    rect(tx - 1, 34, 3, 15, PAL.wood);
    px(tx - 3, 49, PAL.woodDark); px(tx + 3, 49, PAL.woodDark);
    px(tx - 2, 38, PAL.woodLight);
    // Rich layered canopy pixels
    const sway = Math.round(Math.sin(t * 1.3) * 0.45);
    const lx = tx + sway;
    circleFill(lx, 22, 10, PAL.greenDark);
    circleFill(lx - 7, 26, 6, PAL.greenDark);
    circleFill(lx + 7, 26, 6, PAL.greenDark);
    circleFill(lx, 20, 9, PAL.green);
    circleFill(lx - 6, 25, 5, PAL.green);
    circleFill(lx + 6, 25, 5, PAL.green);
    circleFill(lx - 3, 17, 6, PAL.greenMid);
    circleFill(lx + 3, 19, 5, PAL.greenHi);
    // Sunlit leaf highlights
    hline(lx - 5, 14, 5, PAL.greenHi);
    px(lx - 7, 19, PAL.greenHi);
    px(lx + 6, 17, PAL.greenHi);
    px(lx + 2, 14, '#9dd08f');

    // Tiny calm floating golden leaves / wisdom motes
    const m1y = 14 + Math.round(Math.sin(t * 1.8) * 2);
    px(lx - 13, m1y + 3, PAL.greenHi);
    if (Math.floor(t * 2.5) % 2 === 0) {
      px(lx + 12, m1y, PAL.amberHi);
    } else {
      px(lx + 13, m1y + 1, PAL.amberHi);
    }
  }

  const SCENE_DRAWERS = {
    collector: drawSceneCollector,
    understander: drawSceneUnderstander,
    solver: drawSceneSolver,
    humility: drawSceneHumility,
    updater: drawSceneUpdater,
    connector: drawSceneConnector,
    wisdom: drawSceneWisdom
  };

  // Chat avatar (16x16 upscaled 2x)
  function drawChatAvatar() {
    const avatarCanvas = document.getElementById('chat-avatar');
    if (!avatarCanvas) return;
    const actx = avatarCanvas.getContext('2d');
    const tiny = document.createElement('canvas');
    tiny.width = 16;
    tiny.height = 16;
    const tctx = tiny.getContext('2d');
    tctx.imageSmoothingEnabled = false;
    const p = (x, y, c) => { tctx.fillStyle = c; tctx.fillRect(x, y, 1, 1); };

    tctx.fillStyle = PAL.sweater;
    tctx.fillRect(3, 13, 10, 3);
    tctx.fillStyle = PAL.collar;
    tctx.fillRect(6, 13, 4, 1);
    for (let r = 0; r < 12; r++) {
      const row = HEAD_ROWS[r];
      for (let c = 0; c < row.length; c++) {
        if (row[c] !== '.') p(c + 1, r + 1, HEAD_COLOR_MAP[row[c]]);
      }
    }
    p(5, 2, PAL.hairHi); p(6, 2, PAL.hairHi);
    p(5, 8, PAL.eye); p(5, 9, PAL.eye);
    p(10, 8, PAL.eye); p(10, 9, PAL.eye);
    p(4, 10, PAL.blush); p(11, 10, PAL.blush);
    p(7, 11, PAL.mouth); p(8, 11, PAL.mouth);

    actx.imageSmoothingEnabled = false;
    actx.clearRect(0, 0, avatarCanvas.width, avatarCanvas.height);
    actx.drawImage(tiny, 0, 0, avatarCanvas.width, avatarCanvas.height);
  }

  // ---- Runtime State ----
  let DATA = FALLBACK_DATA;
  let LEVELS = DATA.levels;

  const state = {
    levelIdx: 0,
    visited: new Set([0]),
    autoPlay: false,
    autoPlayElapsed: 0,
    autoPlayDuration: 7200,
    voiceEnabled: false,
    isTalking: false,
    waving: false,
    waveTimer: 0,
    hopTimer: 0,
    blinkTimer: 2.2,
    isBlinking: false,
    mouthTimer: 0,
    mouthState: 0,
    typeTimer: null,
    overviewOpen: false,
    chatOpen: false,
    clickTipMode: false
  };

  // DOM References
  const canvas = document.getElementById('stage-canvas');
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnRestart = document.getElementById('btn-restart');
  const btnBreadcrumb = document.getElementById('btn-breadcrumb');
  const crumbDomain = document.getElementById('crumb-domain');
  const crumbStage = document.getElementById('crumb-stage');
  const btnOverview = document.getElementById('btn-overview');
  const btnCloseOverview = document.getElementById('btn-close-overview');
  const overviewOverlay = document.getElementById('overview-overlay');
  const overviewTitle = document.getElementById('overview-title');
  const overviewSubtitle = document.getElementById('overview-subtitle');
  const cycleSvg = document.getElementById('cycle-svg');
  const overviewList = document.getElementById('overview-list');
  const btnLoopIndicator = document.getElementById('btn-loop-indicator');

  const btnChat = document.getElementById('btn-chat');
  const btnCloseChat = document.getElementById('btn-close-chat');
  const chatPopover = document.getElementById('chat-popover');
  const chatName = document.getElementById('chat-name');
  const chatStatus = document.getElementById('chat-status');
  const chatMessages = document.getElementById('chat-messages');
  const chatChips = document.getElementById('chat-chips');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');

  const canvasTrigger = document.getElementById('canvas-trigger');
  const speechText = document.getElementById('speech-text');
  const speechCaret = document.getElementById('speech-caret');
  const copyBlock = document.getElementById('copy-block');
  const stageTitle = document.getElementById('stage-title');
  const stageSubtitle = document.getElementById('stage-subtitle');
  const stageDescription = document.getElementById('stage-description');
  const stageNote = document.getElementById('stage-note');
  const stageExampleLabel = document.getElementById('stage-example-label');
  const stageExampleText = document.getElementById('stage-example-text');
  const stepDotsContainer = document.getElementById('step-dots');

  const btnAutoplay = document.getElementById('btn-autoplay');
  const iconPlay = document.getElementById('icon-play');
  const iconPause = document.getElementById('icon-pause');
  const autoplayLabel = document.getElementById('autoplay-label');

  const btnVoice = document.getElementById('btn-voice');
  const iconVoiceOff = document.getElementById('icon-voice-off');
  const iconVoiceOn = document.getElementById('icon-voice-on');

  let dotEls = [];
  let progressEls = [];

  function buildStepDots() {
    stepDotsContainer.innerHTML = '';
    dotEls = [];
    progressEls = [];
    LEVELS.forEach((lvl, i) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'step-dot';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', i === state.levelIdx ? 'true' : 'false');
      btn.setAttribute('aria-label', `Level ${lvl.id}: ${lvl.title}`);
      btn.title = `${lvl.id}. ${lvl.title}`;
      btn.textContent = String(lvl.id);

      const prog = document.createElement('span');
      prog.className = 'dot-progress';
      btn.appendChild(prog);

      btn.addEventListener('click', () => goToLevel(i, { fromUser: true }));
      li.appendChild(btn);
      stepDotsContainer.appendChild(li);
      dotEls.push(btn);
      progressEls.push(prog);
    });
  }

  function applyGlobalMetadata() {
    document.title = `${DATA.appTitle} — Interactive Guide`;
    if (crumbDomain && DATA.domain) crumbDomain.textContent = DATA.domain;
    if (overviewTitle && DATA.appTitle) overviewTitle.textContent = DATA.appTitle;
    if (overviewSubtitle && DATA.appSubtitle) overviewSubtitle.textContent = DATA.appSubtitle;
    if (DATA.chat) {
      if (chatName && DATA.chat.name) chatName.textContent = DATA.chat.name;
      if (chatStatus && DATA.chat.status) chatStatus.textContent = DATA.chat.status;
      if (chatInput && DATA.chat.placeholder) chatInput.placeholder = DATA.chat.placeholder;
      chatChips.innerHTML = '';
      (DATA.chat.chips || []).forEach((chip) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip-btn';
        b.dataset.prompt = chip.prompt;
        b.textContent = chip.label;
        chatChips.appendChild(b);
      });
    }
  }

  function stopVoice() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  function speakText(text) {
    if (!state.voiceEnabled || !('speechSynthesis' in window)) return;
    stopVoice();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1.02;
    utter.pitch = 1.0;
    window.speechSynthesis.speak(utter);
  }

  function playNarration(text, shouldSpeak = true) {
    if (state.typeTimer) {
      clearInterval(state.typeTimer);
      state.typeTimer = null;
    }
    speechText.textContent = '';
    speechCaret.classList.remove('done');
    state.isTalking = true;

    let idx = 0;
    state.typeTimer = setInterval(() => {
      idx++;
      speechText.textContent = text.slice(0, idx);
      if (idx >= text.length) {
        clearInterval(state.typeTimer);
        state.typeTimer = null;
        state.isTalking = false;
        state.mouthState = 0;
        speechCaret.classList.add('done');
      }
    }, 22);

    if (shouldSpeak) speakText(text);
  }

  function updateLevelContent(idx, options = {}) {
    const lvl = LEVELS[idx];
    crumbStage.textContent = lvl.slug;

    dotEls.forEach((btn, i) => {
      btn.setAttribute('aria-selected', i === idx ? 'true' : 'false');
      btn.classList.toggle('visited', state.visited.has(i));
      progressEls[i].style.width = '0%';
    });

    const applyCopy = () => {
      stageTitle.textContent = lvl.title;
      stageSubtitle.textContent = lvl.subtitle;
      stageDescription.textContent = lvl.description;

      if (lvl.note && lvl.note.trim()) {
        stageNote.textContent = lvl.note;
        stageNote.hidden = false;
      } else {
        stageNote.textContent = '';
        stageNote.hidden = true;
      }

      if (lvl.example && lvl.example.trim()) {
        stageExampleLabel.textContent = lvl.exampleLabel || 'Example —';
        stageExampleText.textContent = lvl.example;
        document.getElementById('stage-example').hidden = false;
      } else {
        document.getElementById('stage-example').hidden = true;
      }
      copyBlock.classList.remove('transitioning');
    };

    if (options.instant) {
      applyCopy();
    } else {
      copyBlock.classList.add('transitioning');
      window.setTimeout(applyCopy, 110);
    }

    syncOverviewActive();
    playNarration(lvl.narration, !options.silent);
  }

  function goToLevel(nextIdx, options = {}) {
    const count = LEVELS.length;
    const wrapped = ((nextIdx % count) + count) % count;
    state.levelIdx = wrapped;
    state.visited.add(wrapped);
    state.autoPlayElapsed = 0;
    state.clickTipMode = false;
    state.hopTimer = 0.22;
    updateLevelContent(wrapped, options);
  }

  function setAutoPlay(enabled) {
    state.autoPlay = enabled;
    state.autoPlayElapsed = 0;
    btnAutoplay.setAttribute('aria-pressed', String(enabled));
    iconPlay.hidden = enabled;
    iconPause.hidden = !enabled;
    autoplayLabel.textContent = enabled ? 'Pause' : 'Auto-play';
    if (!enabled) progressEls.forEach((el) => { el.style.width = '0%'; });
  }

  function setVoice(enabled) {
    state.voiceEnabled = enabled;
    btnVoice.setAttribute('aria-pressed', String(enabled));
    iconVoiceOff.hidden = enabled;
    iconVoiceOn.hidden = !enabled;
    if (enabled) speakText(LEVELS[state.levelIdx].narration);
    else stopVoice();
  }

  // ---- Overview Open Progression Arc SVG (01 Collector -> 07 Wisdom) ----
  function buildOverview() {
    const SVG_NS = 'http://www.w3.org/2000/svg';
    const el = (tag, attrs = {}) => {
      const node = document.createElementNS(SVG_NS, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
      return node;
    };

    cycleSvg.innerHTML = '';

    const defs = el('defs');
    const marker = el('marker', {
      id: 'prog-arrow',
      viewBox: '0 0 10 10',
      refX: '7',
      refY: '5',
      markerWidth: '5.5',
      markerHeight: '5.5',
      orient: 'auto'
    });
    marker.appendChild(el('path', { d: 'M 1 1.5 L 8.5 5 L 1 8.5 Z', fill: '#a6b5ab' }));
    defs.appendChild(marker);
    cycleSvg.appendChild(defs);

    const cx = 215;
    const cy = 192;
    const r = 108;
    const labelR = 136;

    // Open horseshoe arc starting bottom-left (145°) sweeping clockwise over top to bottom-right (35°)
    const startDeg = 148;
    const endDeg = 392; // 32° right of +x
    const angles = LEVELS.map((_, i) => {
      const deg = startDeg + (i / (LEVELS.length - 1)) * (endDeg - startDeg);
      return (deg * Math.PI) / 180;
    });
    const coords = angles.map((a) => ({
      x: cx + r * Math.cos(a),
      y: cy + r * Math.sin(a)
    }));

    // Subtle open baseline path guide
    const gStart = coords[0];
    const gEnd = coords[coords.length - 1];
    cycleSvg.appendChild(el('path', {
      d: `M ${gStart.x.toFixed(1)} ${gStart.y.toFixed(1)} A ${r} ${r} 0 1 1 ${gEnd.x.toFixed(1)} ${gEnd.y.toFixed(1)}`,
      fill: 'none',
      stroke: '#f0f0ec',
      'stroke-width': '1.2'
    }));

    // Center dynamic caption
    const centerTitleText = (DATA.overview && DATA.overview.centerTitle) || 'Growth Path';
    const centerSubText = (DATA.overview && DATA.overview.centerSubtitle) || 'Collector → Wisdom';

    const centerLabel = el('text', {
      x: cx,
      y: cy - 6,
      'text-anchor': 'middle',
      fill: '#111111',
      'font-size': '13.5',
      'font-weight': '600'
    });
    centerLabel.textContent = centerTitleText;

    const centerSub = el('text', {
      x: cx,
      y: cy + 12,
      'text-anchor': 'middle',
      fill: '#8a8a86',
      'font-size': '11.5'
    });
    centerSub.textContent = centerSubText;

    cycleSvg.appendChild(centerLabel);
    cycleSvg.appendChild(centerSub);

    // Directional arcs between consecutive levels (01->02 ... 06->07)
    for (let i = 0; i < LEVELS.length - 1; i++) {
      const a1 = angles[i] + 0.21;
      const a2 = angles[i + 1] - 0.23;
      const sx = cx + r * Math.cos(a1);
      const sy = cy + r * Math.sin(a1);
      const ex = cx + r * Math.cos(a2);
      const ey = cy + r * Math.sin(a2);
      cycleSvg.appendChild(el('path', {
        d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`,
        fill: 'none',
        stroke: i === 2 ? '#d7b585' : '#cdd6d0',
        'stroke-width': i === 2 ? '1.6' : '1.4',
        'stroke-dasharray': i === 2 ? '3.5 2.5' : 'none',
        'marker-end': 'url(#prog-arrow)'
      }));
    }

    overviewList.innerHTML = '';
    const nodeGroups = [];
    const listButtons = [];

    LEVELS.forEach((lvl, i) => {
      const pos = coords[i];
      const angle = angles[i];
      const lx = cx + labelR * Math.cos(angle);
      const ly = cy + labelR * Math.sin(angle);
      const cosA = Math.cos(angle);
      const anchor = cosA > 0.25 ? 'start' : (cosA < -0.25 ? 'end' : 'middle');
      const labelOffsetY = Math.sin(angle) < -0.8 ? -6 : (Math.sin(angle) > 0.45 ? 10 : 4);
      const isPlateau = Boolean(lvl.note && lvl.note.toLowerCase().includes('plateau'));

      const g = el('g', {
        class: 'cycle-node',
        role: 'button',
        tabindex: '0',
        'aria-label': `Jump to Level ${lvl.id}: ${lvl.title}`
      });

      const ring = el('circle', {
        class: 'node-ring',
        cx: pos.x.toFixed(1),
        cy: pos.y.toFixed(1),
        r: '18',
        fill: isPlateau ? '#fbf6ee' : '#ffffff',
        stroke: isPlateau ? '#e2c598' : '#dcdcd6',
        'stroke-width': '1.4'
      });

      const num = el('text', {
        x: pos.x.toFixed(1),
        y: (pos.y + 4).toFixed(1),
        'text-anchor': 'middle',
        fill: isPlateau ? '#965d1c' : '#111111',
        'font-size': '11.5',
        'font-weight': '600'
      });
      num.textContent = `0${lvl.id}`;

      const lbl = el('text', {
        x: lx.toFixed(1),
        y: (ly + labelOffsetY).toFixed(1),
        'text-anchor': anchor,
        fill: isPlateau ? '#965d1c' : '#6f6f6a',
        'font-size': '10.5',
        'font-weight': '500'
      });
      lbl.textContent = lvl.shortTitle;

      g.appendChild(ring);
      g.appendChild(num);
      g.appendChild(lbl);
      cycleSvg.appendChild(g);
      nodeGroups.push({ g, ring, num, lbl, isPlateau });

      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'overview-item';
      const summaryText = isPlateau ? `${lvl.summary} (Common plateau.)` : lvl.summary;
      btn.innerHTML = `
        <span class="ov-num">0${lvl.id}</span>
        <span>
          <span class="ov-title">${lvl.title}</span>
          <span class="ov-summary">${summaryText}</span>
        </span>
        <span class="ov-arrow" aria-hidden="true">→</span>
      `;
      li.appendChild(btn);
      overviewList.appendChild(li);
      listButtons.push(btn);

      const onHover = (hovering) => {
        if (hovering) {
          centerLabel.textContent = lvl.shortTitle;
          centerSub.textContent = `Level 0${lvl.id} of 0${LEVELS.length}`;
          btn.classList.add('is-hovered');
          ring.setAttribute('stroke', '#3f5e4d');
          ring.setAttribute('r', '20');
        } else {
          centerLabel.textContent = centerTitleText;
          centerSub.textContent = centerSubText;
          btn.classList.remove('is-hovered');
          syncOverviewActive();
        }
      };

      const onSelect = () => {
        toggleOverview(false);
        goToLevel(i, { fromUser: true });
      };

      g.addEventListener('mouseenter', () => onHover(true));
      g.addEventListener('mouseleave', () => onHover(false));
      g.addEventListener('click', onSelect);
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      });
      btn.addEventListener('mouseenter', () => onHover(true));
      btn.addEventListener('mouseleave', () => onHover(false));
      btn.addEventListener('click', onSelect);
    });

    buildOverview.refs = { nodeGroups, listButtons };
    syncOverviewActive();
  }

  function syncOverviewActive() {
    if (!buildOverview.refs) return;
    const { nodeGroups, listButtons } = buildOverview.refs;
    nodeGroups.forEach(({ ring, num, lbl, isPlateau }, i) => {
      const active = i === state.levelIdx;
      ring.setAttribute('fill', active ? '#e9f0eb' : (isPlateau ? '#fbf6ee' : '#ffffff'));
      ring.setAttribute('stroke', active ? '#3f5e4d' : (isPlateau ? '#e2c598' : '#dcdcd6'));
      ring.setAttribute('r', active ? '20' : '18');
      num.setAttribute('fill', active ? '#3f5e4d' : (isPlateau ? '#965d1c' : '#111111'));
      lbl.setAttribute('fill', active ? '#3f5e4d' : (isPlateau ? '#965d1c' : '#6f6f6a'));
    });
    listButtons.forEach((btn, i) => btn.classList.toggle('is-active', i === state.levelIdx));
  }

  function toggleOverview(force) {
    const next = typeof force === 'boolean' ? force : !state.overviewOpen;
    state.overviewOpen = next;
    overviewOverlay.hidden = !next;
    btnOverview.setAttribute('aria-expanded', String(next));
    if (next) {
      if (state.chatOpen) toggleChat(false);
      syncOverviewActive();
      btnCloseOverview.focus();
    }
  }

  // ---- Chat Popover ----
  function appendChatMsg(role, text, jumpIdx = null) {
    const msg = document.createElement('div');
    msg.className = `chat-msg ${role}`;
    msg.textContent = text;
    if (jumpIdx !== null && LEVELS[jumpIdx]) {
      const wrap = document.createElement('div');
      const jump = document.createElement('button');
      jump.type = 'button';
      jump.className = 'chat-jump-btn';
      jump.textContent = `Jump to 0${jumpIdx + 1} · ${LEVELS[jumpIdx].shortTitle} →`;
      jump.addEventListener('click', () => {
        toggleChat(false);
        goToLevel(jumpIdx, { fromUser: true });
      });
      wrap.appendChild(jump);
      msg.appendChild(wrap);
    }
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function answerQuestion(raw) {
    const q = raw.toLowerCase();
    const current = LEVELS[state.levelIdx];

    if (q.includes('all 7') || q.includes('all seven') || q.includes('what are the 7') || q.includes('list')) {
      return {
        text: 'The 7 levels of intelligence:\n' +
          LEVELS.map((l) => `${l.id}. ${l.title} — ${l.summary}`).join('\n'),
        jumpIdx: 0
      };
    }

    if (q.includes('plateau') || q.includes('stuck') || q.includes('stop')) {
      const pIdx = LEVELS.findIndex((l) => l.note && l.note.toLowerCase().includes('plateau'));
      const target = pIdx >= 0 ? LEVELS[pIdx] : LEVELS[2];
      return {
        text: `Many capable people plateau at Level 0${target.id} (${target.title}) because fixing issues earns immediate rewards—making it easy to stop before building intellectual humility, updating beliefs, connecting across fields, and cultivating wisdom.`,
        jumpIdx: pIdx >= 0 ? pIdx : 2
      };
    }

    if (q.includes('another example') || q.includes('real-life') || q.includes('other example')) {
      return {
        text: `Another example of ${current.title}:\n\n${current.otherExample || current.example}`,
        jumpIdx: null
      };
    }

    if (q.includes('this level') || q.includes('this stage') || q.includes('current') || q.includes('simply')) {
      return {
        text: `You are on Level 0${current.id} (${current.title}).\n\n${current.narration}\n\nTip: ${current.tip}`,
        jumpIdx: null
      };
    }

    for (let i = 0; i < LEVELS.length; i++) {
      const kws = LEVELS[i].keywords || [];
      if (kws.some((kw) => q.includes(kw))) {
        const l = LEVELS[i];
        return {
          text: `${l.statement}\n\nExample: ${l.example}`,
          jumpIdx: i
        };
      }
    }

    return {
      text: `Right now you're on Level 0${current.id} (${current.title}). Try asking about "all 7 levels", "where do people plateau?", or any level like "Updater", "Connector", or "Wisdom".`,
      jumpIdx: null
    };
  }

  function handleChatPrompt(prompt) {
    const clean = prompt.trim();
    if (!clean) return;
    appendChatMsg('user', clean);
    const reply = answerQuestion(clean);
    window.setTimeout(() => appendChatMsg('bot', reply.text, reply.jumpIdx), 180);
  }

  function toggleChat(force) {
    const next = typeof force === 'boolean' ? force : !state.chatOpen;
    state.chatOpen = next;
    chatPopover.hidden = !next;
    btnChat.setAttribute('aria-expanded', String(next));
    if (next) {
      if (state.overviewOpen) toggleOverview(false);
      if (chatMessages.children.length === 0) {
        const greeting = (DATA.chat && DATA.chat.greeting) || 'Hi! Ask me about any of the 7 levels of intelligence.';
        appendChatMsg('bot', greeting);
      }
      window.setTimeout(() => chatInput.focus(), 40);
    }
  }

  // ---- Event Listeners ----
  btnPrev.addEventListener('click', () => goToLevel(state.levelIdx - 1, { fromUser: true }));
  btnNext.addEventListener('click', () => goToLevel(state.levelIdx + 1, { fromUser: true }));
  btnRestart.addEventListener('click', () => {
    setAutoPlay(false);
    goToLevel(0, { fromUser: true });
    state.waving = true;
    state.waveTimer = 1.25;
  });

  btnBreadcrumb.addEventListener('click', () => toggleOverview());
  btnOverview.addEventListener('click', () => toggleOverview());
  btnLoopIndicator.addEventListener('click', () => toggleOverview(true));
  btnCloseOverview.addEventListener('click', () => toggleOverview(false));

  btnChat.addEventListener('click', () => toggleChat());
  btnCloseChat.addEventListener('click', () => toggleChat(false));

  chatChips.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip-btn');
    if (btn && btn.dataset.prompt) handleChatPrompt(btn.dataset.prompt);
  });

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = chatInput.value;
    chatInput.value = '';
    handleChatPrompt(val);
  });

  btnAutoplay.addEventListener('click', () => setAutoPlay(!state.autoPlay));
  btnVoice.addEventListener('click', () => setVoice(!state.voiceEnabled));

  canvasTrigger.addEventListener('click', () => {
    state.waving = true;
    state.waveTimer = 1.35;
    state.hopTimer = 0.28;
    state.clickTipMode = !state.clickTipMode;
    const lvl = LEVELS[state.levelIdx];
    playNarration(state.clickTipMode ? lvl.tip : lvl.narration, state.voiceEnabled);
  });

  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : '';
    const typingInInput = tag === 'INPUT' || tag === 'TEXTAREA';
    if (e.key === 'Escape') {
      if (state.chatOpen) toggleChat(false);
      else if (state.overviewOpen) toggleOverview(false);
      return;
    }
    if (typingInInput) return;

    if (e.key === 'ArrowRight') { e.preventDefault(); goToLevel(state.levelIdx + 1, { fromUser: true }); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); goToLevel(state.levelIdx - 1, { fromUser: true }); }
    else if (e.key === ' ') { e.preventDefault(); setAutoPlay(!state.autoPlay); }
    else if (e.key === 'r' || e.key === 'R') { goToLevel(0, { fromUser: true }); }
    else if (e.key === 'o' || e.key === 'O') { toggleOverview(); }
    else if (e.key === 'c' || e.key === 'C') { toggleChat(); }
    else if (e.key >= '1' && e.key <= '7') { goToLevel(Number(e.key) - 1, { fromUser: true }); }
  });

  // ---- Main 60fps Animation Loop ----
  let lastTs = performance.now();
  let elapsed = 0;

  function tick(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    elapsed += dt;

    state.blinkTimer -= dt;
    if (state.blinkTimer <= 0) {
      if (!state.isBlinking) { state.isBlinking = true; state.blinkTimer = 0.13; }
      else { state.isBlinking = false; state.blinkTimer = 2.6 + Math.random() * 1.9; }
    }

    if (state.isTalking) {
      state.mouthTimer -= dt;
      if (state.mouthTimer <= 0) {
        state.mouthTimer = 0.085;
        state.mouthState = state.mouthState === 2 ? 1 : (state.mouthState === 1 ? 0 : 2);
      }
    } else {
      state.mouthState = 0;
    }

    if (state.waveTimer > 0) {
      state.waveTimer = Math.max(0, state.waveTimer - dt);
      if (state.waveTimer === 0) state.waving = false;
    }
    if (state.hopTimer > 0) state.hopTimer = Math.max(0, state.hopTimer - dt);
    const hopOffset = state.hopTimer > 0 ? Math.round(Math.sin((state.hopTimer / 0.28) * Math.PI) * 3) : 0;

    if (state.autoPlay && !state.overviewOpen && !state.chatOpen) {
      state.autoPlayElapsed += dt * 1000;
      const pct = Math.min(100, (state.autoPlayElapsed / state.autoPlayDuration) * 100);
      if (progressEls[state.levelIdx]) progressEls[state.levelIdx].style.width = `${pct.toFixed(1)}%`;
      if (state.autoPlayElapsed >= state.autoPlayDuration) goToLevel(state.levelIdx + 1);
    }

    const lvl = LEVELS[state.levelIdx];
    const sceneFn = SCENE_DRAWERS[lvl.scene] || drawSceneCollector;

    bctx.fillStyle = '#ffffff';
    bctx.fillRect(0, 0, LW, LH);

    drawGroundLine();
    sceneFn(elapsed);
    drawPresenter(24, elapsed, {
      pose: lvl.pose || 'point',
      blink: state.isBlinking,
      isTalking: state.isTalking,
      mouthState: state.mouthState,
      waving: state.waving,
      hopOffset,
      browLift: lvl.id === 4 || lvl.id === 6,
      isWisdom: lvl.id === 7
    });

    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, LW * SCALE, LH * SCALE);
    ctx.drawImage(bufferCanvas, 0, 0, LW * SCALE, LH * SCALE);

    window.requestAnimationFrame(tick);
  }

  function applyHash() {
    const h = window.location.hash.replace('#', '').toLowerCase();
    if (h === 'overview') {
      updateLevelContent(state.levelIdx, { instant: true, silent: true });
      toggleOverview(true);
      return true;
    }
    if (h === 'chat') {
      updateLevelContent(state.levelIdx, { instant: true, silent: true });
      toggleChat(true);
      return true;
    }
    const num = Number(h);
    if (Number.isInteger(num) && num >= 1 && num <= LEVELS.length) {
      state.levelIdx = num - 1;
      state.visited.add(num - 1);
      updateLevelContent(num - 1, { instant: true, silent: true });
      return true;
    }
    return false;
  }

  async function init() {
    drawChatAvatar();
    try {
      const res = await fetch('./7intelligence.json', { cache: 'no-store' });
      if (res.ok) {
        const loaded = await res.json();
        if (loaded && Array.isArray(loaded.levels) && loaded.levels.length > 0) {
          DATA = loaded;
          LEVELS = loaded.levels;
        }
      }
    } catch {
      // Opening via file:// blocks fetch; synced FALLBACK_DATA keeps the guide working seamlessly.
    }

    applyGlobalMetadata();
    buildStepDots();
    buildOverview();
    if (!applyHash()) updateLevelContent(0, { instant: true, silent: true });
    window.addEventListener('hashchange', applyHash);
    window.requestAnimationFrame(tick);
  }

  init();
})();
