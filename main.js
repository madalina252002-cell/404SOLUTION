const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;

  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  // recalcular centro
  w = window.innerWidth;
  h = window.innerHeight;
  cx = w / 2;
  cy = h / 2;

  ctx.font = '13px SpaceGrotesk';
  ui.width = ctx.measureText(ui.text).width;
  ui.height = 20;
  uiRadial.width = ctx.measureText(uiRadial.text).width;
  uiRadial.height = 20;
  uiPhyllotaxis.width = ctx.measureText(uiPhyllotaxis.text).width;
  uiPhyllotaxis.height = 20;
  uiFractal.width = ctx.measureText(uiFractal.text).width;
  uiFractal.height = 20;
}

let zoom = 1;
let mouse = {x: 0, y: 0};
let hoverWave = false;
let audioCtx;
let lastScene = null;
let hoverIndexacionStart = null;
let wasHoverIndexacion = false;


let lastNodeTrigger = -1;
/////////ENTRADA CON TÍTUTLO////////
const title = document.querySelector(".glitch");
const splash = document.getElementById("boot-screen");

function updateTypingWithSound(panel) {

  if (panel.progress >= panel.text.length) return;

  const oldChar =
    Math.floor(panel.progress);

  panel.progress += panel.speed;

  const newChar =
    Math.floor(panel.progress);

  panel.typed =
    panel.text.substring(0, newChar);

  if (newChar > oldChar) {

    const now = performance.now();

    if (
      !window.lastTypeSound ||
      now - window.lastTypeSound > 30
    ) {
      playTypeClick();
      window.lastTypeSound = now;
    }
  }
}


const positions = [
  [0, 0],
  [250, 0],
  [-250, 0],
  [0, -150],
  [0, 150],
  [180, -120],
  [-180, 120]
];

const glitchInterval = setInterval(() => {

  const p =
    positions[
      Math.floor(Math.random() * positions.length)
    ];

  const jitterX = (Math.random() - 0.5) * 30;
  const jitterY = (Math.random() - 0.5) * 20;

  title.style.transform =
    `translate(${p[0] + jitterX}px, ${p[1] + jitterY}px)`;

  title.style.opacity =
    Math.random() > 0.15 ? 1 : 0;

}, 80);

setTimeout(() => {

  clearInterval(glitchInterval);

  splash.classList.add("hideBoot");

}, 3500);
//////////////////////////////////////
const zigRomboInfoPanel = {
  visible: false,
  width: 420,
  height: 200,

  text:
`Cuando transmites la imagen durante 2 
o 3 segundos, el router trabaja ligeramente 
más: recibe la señal eléctrica, la organiza 
en paquetes IP y la convierte en pulsos de luz.

Esto ocurre gracias a un pequeño láser 
semiconductor interno que modula la información 
digital y la inyecta en la fibra óptica.`,

  typed: "",
  progress: 0,
  speed: 0.8
};


////TEXTO QUE APARECE EN CADA PÁGINA////
const sceneDescriptions = {
  zigomorfa:
`La flor organiza sus
pétalos alrededor de un
único plano de simetría.

Aquí es el momento en el
que a tu archivo le toca
decidir por qué lado va.
El de la antena o el del
router.`,

  radial:
`Nos encontramos en el
momento final del
recorrido del archivo.

La flor simboliza una
arquitectura distri-
buida donde cada 
pétalo actúa como un 
nodo conectado al 
núcleo central de 
procesamiento.`,

  filotaxis:
`Como en la estructura 
de una flor, cada 
elemento ocupa una 
posición precisa 
dentro del conjunto. 

Siguiendo patrones de 
organización natural, 
la información encuentra 
el lugar que le 
corresponde.`,

  fractal:
`En esta estrcutura 
observas cómo las 
hojas repiten su
forma una y otra vez.

Es el momento del 
viaje donde te das 
cuenta que tu foto 
"borrada" no desapa-
rece del todo.`
};


const infoPanel = {
  visible: false,
  x: 0, y: 0,
  width: 420, height: 155,

  text:
`Sistema circulatorio de Internet:
RED TRONCAL.

En esta fase, la imagen ya no viaja como 
un archivo reconocible, si no fragmentada 
en paquetes IP que se mueven a través de 
equiposde altísima capacidad.`,

  typed: "", progress: 0, speed: 0.80
};

let hoverPentagon = false;
let hoverPentagonSmall = false;
let hoverCentralRadial = false;
let hoverZigSmallLeft = false;
let hoverZigSmallRight = false;
let hoverBottomBigLeft = false;
let hoverBottomBigRight = false;
let zigBottomBigY = 0;
let pentagonVertices = [];

const zigConnectionPanel = {
  visible: false,
  width: 420, height: 245,

  text:
`Cuando se pulsa “subir”, el teléfono activa una 
infraestructura que ya estaba funcionando, pero 
que ahora entra en relación directa con mi archivo.

La conexión puede producirse de dos maneras: 
red móvil (4G/5G) o fibra doméstica (FTTH).
En el caso de la fibra doméstica, el teléfono activa 
su chip WiFi y envía paquetes digitales en ondas 
de radio de baja potencia.
El router/antena recibe la señal.`,

  typed: "", progress: 0, speed: 0.80
};
const lightPulsePanel = {
  visible: false,
  width: 420,
  height: 180,

  text:
`La información ya no viaja como electricidad.

Dentro de la fibra óptica, los datos son
convertidos en pulsos de luz generados
por pequeños láseres semiconductores.

Cada destello transporta paquetes digitales
a través del núcleo de vidrio.`,

  typed: "",
  progress: 0,
  speed: 0.8
};

// ====================================
// DATOS DE LOS ROMBOS DE FILOTAXIS
// ====================================

const phyllotaxisNodes = [
  {
    title: "CELDAS",
    text: 
  `Cada celda representa 
  bits (0 y 1) según la 
  cantidad de carga que retiene.`
  },
  {
    title: "CELDAS",
    text: 
  `Las cargas eléctricas
  que vemos en los bordes
  son los datos del archivo.`
  },
  {
    title: "CELDAS",
    text: 
  `Las cargas(los datos) se 
  almacenan mediante estas celdas 
  de memoria flash.`
  }
];
///INFO DEL CUADRADO-FILOTAXIS///
const squareFrameInfo = {
  title: "controlador del SSD",
  text:
`Es el que decide:
- en qué celdas escribir
- cómo distribuir la escritura 
para evitar desgaste (wear leveling)
- cómo gestionar errores`
};

function drawLightPulseInterface() {

  if (!hoverBottomBigLeft && !hoverBottomBigRight) {

    lightPulsePanel.progress = 0;
    lightPulsePanel.typed = "";
    return;
  }

  const leftActive = hoverBottomBigLeft;

  const leftCircleX = cx - 40;
  const rightCircleX = cx + 40;

  const circleY = zigBottomBigY;

  let activeX;
  let activeY;
  let staticX;
  let staticY;

  if (leftActive) {

    activeX = mouse.x;
    activeY = mouse.y;

    staticX = rightCircleX;
    staticY = circleY;

  } else {

    activeX = mouse.x;
    activeY = mouse.y;

    staticX = leftCircleX;
    staticY = circleY;
  }

  const panelX =
    leftActive ? cx + 260 : cx - 530;

  const panelY =
    cy + 120;

  updateTypingWithSound(lightPulsePanel);

  ctx.save();

  // línea al panel
  ctx.beginPath();
  ctx.moveTo(activeX, activeY);
  ctx.lineTo(panelX, panelY + 20);

  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // cursor
  ctx.strokeStyle = "white";
  ctx.strokeRect(
    activeX - 10,
    activeY - 10,
    20,
    20
  );

  // texto cursor
  ctx.font = "13px SpaceGrotesk";
  ctx.fillStyle = "white";
  ctx.textAlign = "left";

  ctx.fillText(
    "pulsos de luz",
    activeX,
    activeY - 20
  );

  // círculo opuesto
  ctx.strokeRect(
    staticX - 10,
    staticY - 10,
    20,
    20
  );

  ctx.beginPath();
  ctx.moveTo(activeX, activeY);
  ctx.lineTo(staticX, staticY);

  ctx.strokeStyle =
    "rgba(255,255,255,0.6)";
  ctx.stroke();

  ctx.fillText(
    "pulsos de luz",
    staticX,
    staticY - 20
  );

  // panel
  ctx.fillStyle =
    "rgba(0,0,0,0.9)";

  ctx.fillRect(
    panelX,
    panelY,
    lightPulsePanel.width,
    lightPulsePanel.height
  );

  ctx.strokeStyle =
    "rgba(255,255,255,0.95)";

  ctx.strokeRect(
    panelX,
    panelY,
    lightPulsePanel.width,
    lightPulsePanel.height
  );

  ctx.strokeRect(
    panelX - 10,
    panelY + 10,
    20,
    20
  );

  // texto panel
  ctx.font = "15px SpaceGrotesk";
  ctx.fillStyle = "white";
  ctx.textBaseline = "top";
  ctx.shadowBlur = 20;
  ctx.shadowColor = "white";

  const lines =
    lightPulsePanel.typed.split("\n");

  for (let i = 0; i < lines.length; i++) {

    ctx.fillText(
      lines[i],
      panelX + 18,
      panelY + 18 + i * 18
    );
  }

  ctx.restore();
}

const pentagonPanel = {
  visible: false,
  width: 330, height: 220,

  text:
`Cuando tu archivo llega, ocurre primero
el proceso de escritura en disco.

El servidor asigna espacio físico en una unidad de 
almacenamiento y graba los datos, ya sea magnetizando
microscópicas áreas en un HDD o cargando eléctricamente 
celdas de memoria en un SSD.

En milisegundos, la imagen deja de ser tránsito y pasa
a ser almacenamiento persistente.`,

  typed: "", progress: 0, speed: 0.80
};

const centralRadialPanel = {
  visible: false,
  x: 0,
  y: 0,

  width: 400,

  topHeight: 210,
  bottomHeight: 70,

  topText:
`Pero el archivo no se queda en una 
sola máquina. Automáticamente se activa 
la replicación geográfica: el sistema 
crea dos o tres copias adicionales en 
servidores distintos, a veces en la misma 
instalación y otras en centros situados 
en países diferentes.`,

  bottomText:
`Después entra en juego la indexación: 
se registra en bases de datos que permiten 
localizarlo rápidamente cuando quieras visualizarlo.`,

  typedTop: "",
  typedBottom: "",

  progressTop: 0,
  progressBottom: 0,

  speed: 0.80
};

///PANEL DE MATERIALES///
const materialPanels = {
  radial: {
    title: "MATERIALES",
    lines: [
      "RACKS METÁLICOS",
      "Acero                        90%",
      "Aluminio                    10%",
      "68kg – 120kg por rack",
      ">>>>>>1000kg en total",
      "",
      "SERVIDORES",
      "CPU:                          1–3g",
      "RAM:                    25–30g",
    ]
  },

  zigomorfa: {
    title: "MATERIALES",
    lines: [
      "FIBRA ÓPTICA FTTH",
      "(SiO₂):          0,1–1g",
      "Router/Cableado",
      "(Cu):     0,05–0,3g",
      "",
      "ANTENAS",
      "(Al):            0,5–3g",
      "(Cu):           0,2–1g",
      "ACERO",
      "(torres):     5–30g", 
    ]
  },

  filotaxis: {
    title: "MATERIALES",
    lines: [
      "ALMACENAMIENTO",
      "celdas NAND",
      "(Si):    0,001–0,01g",
      "(SiO₂):         0,001g",
      "",
      "MEMORIA NAND",
      "(Si):                 1–5g",
      "(SiO₂):         0,5–2g",
    ]
  },

  fractal: {
    title: "MATERIALES",
    lines: [
      "chips CPU/GPU",
      "(Si):             8–25g",
      "(SiO₂):          3–12g",
      "",
      "CHIPS DRAM",
      "(Si):           20–60g",
      "",
      "NAND FLASH",
      "(Si):           30–80g",
      "(Ni, Co, Li):       10g",
    ]
  }
};

const pentagonEnergy = {a: 0.05, b: 0.01};

let w, h;
let cx, cy;
let ellipseOffset = 2.4; // controla el giro adicional compartido
let scene = "radial";

const ui = {x: 30, y: 40, text: `Zigomorfa`, width: 0, height: 20};
const uiRadial = {x: 30, y: 75, text: `Radial`, width: 0, height: 20};
const uiPhyllotaxis = {x: 30, y: 110, text: `Filotaxis`, width: 200, height: 20};
const uiFractal = {x: 30, y: 145, text: `Fractal`, width: 200, height: 20};

let typing = {
  active: false,
  text: "",
  progress: 0,
  speed: 0.5, // caracteres por frame
  x: 50, y: 80,
  life: 0,        
  maxLife: 600    // ~4 segundos a 60fps
};

let signalLabels = [];

function playTypeClick() {

  if (!audioCtx) {
    audioCtx = new AudioContext();
  }

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "square";
  osc.frequency.value = 1800;

  gain.gain.value = 0.01;

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();

  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    audioCtx.currentTime + 0.03
  );

  osc.stop(audioCtx.currentTime + 0.03);
}


///PANEL DE MATERIALES///
function drawMaterialPanel() {

  ctx.save();

  ctx.shadowBlur = 1;
  ctx.shadowColor = "transparent";
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";

  const data = materialPanels[scene];
  if (!data) return;

  const x = 15;
  const y = 610; // debajo de los botones
  const wPanel = 170;
  const lineH = 20;

  const hPanel =
    30 + data.lines.length * lineH;

  // fondo
  ctx.fillStyle = "rgba(0,0,0,0.92)";
  ctx.fillRect(x, y, wPanel, hPanel);

  // MARCO PRINCIPAL
  ctx.strokeStyle = "rgba(0, 255, 183, 0.9)";
  ctx.lineWidth = 1;
  ctx.shadowBlur = 0;
  ctx.shadowColor = "rgba(0, 255, 183, 0.9)";


  // ESQUINAS TÉCNICAS
  const corner = 10;

  ctx.beginPath();

  // superior izquierda
  ctx.moveTo(x, y + corner);
  ctx.lineTo(x, y);
  ctx.lineTo(x + corner, y);

  // superior derecha
  ctx.moveTo(x + wPanel - corner, y);
  ctx.lineTo(x + wPanel, y);
  ctx.lineTo(x + wPanel, y + corner);

  // inferior izquierda
  ctx.moveTo(x, y + hPanel - corner);
  ctx.lineTo(x, y + hPanel);
  ctx.lineTo(x + corner, y + hPanel);

  // inferior derecha
  ctx.moveTo(x + wPanel - corner, y + hPanel);
  ctx.lineTo(x + wPanel, y + hPanel);
  ctx.lineTo(x + wPanel, y + hPanel - corner);

  ctx.stroke();

  // línea superior brillante
  ctx.beginPath();
  ctx.moveTo(x, y + 18);
  ctx.lineTo(x + wPanel, y + 18);
  ctx.stroke();

  // título
  ctx.font = '14px SpaceGrotesk';
  ctx.fillStyle = "rgb(255, 255, 255)";
  ctx.fillText(data.title, x + 8, y + 12);

  // contenido
  ctx.font = '14px SpaceGrotesk';

  data.lines.forEach((line, i) => {

    const yy =
      y + 34 + i * lineH;

    if (line === "") {

      ctx.beginPath();
      ctx.moveTo(x + 6, yy - 4);
      ctx.lineTo(x + wPanel - 6, yy - 4);
      ctx.stroke();

      return;
    }

    ctx.fillText(
      line,
      x + 10,
      yy
    );
  });

  ctx.restore();
}

function globalPhase(speed = 1) {return time * speed;}

///FUNCION ROMBOS BRILLANTES///
function drawSingleRombo(time, reverseGlow = false) {

  const smallRadius = 38;
  const phase = (time * 1) % 1;

  const c1 = { x: -20, y: 50 };
  const c2 = { x: 20, y: 50 };

  const dx = c2.x - c1.x;
  const dy = c2.y - c1.y;
  const d = Math.hypot(dx, dy);

  if (d <= 0.0001 || d >= smallRadius * 2) return;

  const safeD = Math.max(d, 0.0001);

  const mx = (c1.x + c2.x) * 0.5;
  const my = (c1.y + c2.y) * 0.5;

  const h2 =
    smallRadius * smallRadius -
    (d * 0.5) * (d * 0.5);

  const h = h2 > 0 ? Math.sqrt(h2) : 0;

  const nx = -dy / safeD;
  const ny = dx / safeD;

  const top = {
    x: mx + nx * h,
    y: my + ny * h
  };

  const bottom = {
    x: mx - nx * h,
    y: my - ny * h
  };

  const left = c1;
  const right = c2;

  ctx.beginPath();
  ctx.moveTo(top.x, top.y);
  ctx.lineTo(right.x, right.y);
  ctx.lineTo(bottom.x, bottom.y);
  ctx.lineTo(left.x, left.y);
  ctx.closePath();

  drawDiamondPath(
    ctx,
    top,
    right,
    bottom,
    left,
    4
  );

  const metal =
    ctx.createLinearGradient(
      left.x,
      top.y,
      right.x,
      bottom.y
    );

  metal.addColorStop(0, "#22272e");
  metal.addColorStop(0.5, "#63696e");
  metal.addColorStop(1, "#1e2328");

  ctx.fillStyle = metal;
  ctx.fill();

  const shine =
    ctx.createRadialGradient(
      mx,
      my,
      0,
      mx,
      my,
      90
    );

  shine.addColorStop(
    0,
    "rgba(37,37,37,0.2)"
  );

  shine.addColorStop(
    1,
    "rgba(255,255,255,0)"
  );

  ctx.fillStyle = shine;
  ctx.fill();

  const glowPhase =
    reverseGlow
      ? 1 - phase
      : phase;

  const edgeGlow =
    ctx.createLinearGradient(
      top.x,
      top.y,
      bottom.x,
      bottom.y
    );

  const width = 0.15;

  [glowPhase, glowPhase - 1, glowPhase + 1]
    .forEach(g => {

      if (
        g + width < 0 ||
        g - width > 1
      ) return;

      edgeGlow.addColorStop(
        Math.max(0, g - width),
        "rgba(0,0,0,0)"
      );

      edgeGlow.addColorStop(
        Math.min(1, Math.max(0, g)),
        "rgb(255, 145, 0)"
      );

      edgeGlow.addColorStop(
        Math.min(1, g + width),
        "rgba(0,0,0,0)"
      );
    });

  ctx.strokeStyle = edgeGlow;
  ctx.lineWidth = 2;
  ctx.shadowBlur = 30;
  ctx.shadowColor = "#ff0059";
  ctx.stroke();

  const pulse =
    0.5 + 0.5 * Math.sin(time * 2);

  const edgePoints = reverseGlow
    ? [top, left, bottom, right, top]
    : [top, right, bottom, left, top];

  const t = phase * 4;
  const i = Math.floor(t);
  const f = t - i;

  const p1 = edgePoints[i];
  const p2 = edgePoints[i + 1];

  const lx =
    p1.x +
    (p2.x - p1.x) * f;

  const ly =
    p1.y +
    (p2.y - p1.y) * f;

  const dirx = mx - lx;
  const diry = my - ly;

  const len =
    Math.hypot(dirx, diry) || 1;

  const nx2 = dirx / len;
  const ny2 = diry / len;

  const lightX = lx + nx2 * 25;
  const lightY = ly + ny2 * 25;

  const innerGlow =
    ctx.createRadialGradient(
      lightX,
      lightY,
      0,
      mx,
      my,
      140
    );

  innerGlow.addColorStop(
    0,
    `rgba(150,220,255,${0.25 + pulse * 0.2})`
  );

  innerGlow.addColorStop(
    1,
    "rgba(0,0,0,0)"
  );

  ctx.globalCompositeOperation =
    "lighter";

  ctx.fillStyle = innerGlow;
  ctx.fill();

  ctx.globalCompositeOperation =
    "source-over";
}

function drawBorderLines() {
  ctx.save();

  ctx.strokeStyle = "rgba(255,255,255,0.6)";
  ctx.lineWidth = 0.8;
  ctx.shadowBlur = 10;
  ctx.shadowColor = "rgba(255,255,255,0.6)";

  // TOP
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.lineTo(w, 10);
  ctx.stroke();

  // BOTTOM
  ctx.beginPath();
  ctx.moveTo(0, h - 10);
  ctx.lineTo(w, h - 10);
  ctx.stroke();

  // LEFT
  ctx.beginPath();
  ctx.moveTo(200, 0);
  ctx.lineTo(200, h);
  ctx.stroke();

  ctx.restore();
}

/// ESTRUCTURA ZIGOMORFA ///
function drawZigomorfaScene(time) {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 0.25;
  const zigOffsetY = -80; // ← mueve todo hacia arriba

  // CÍRCULOS GRANDES //
  const bigRadius = 230;
  const leftBigX = cx - 140;
  const rightBigX = cx + 140;
  // izquierdo
  ctx.beginPath();
  ctx.arc(leftBigX, cy + zigOffsetY, bigRadius, 0, Math.PI * 2);
  ctx.stroke();
  // derecho
  ctx.beginPath();
  ctx.arc(rightBigX, cy + zigOffsetY, bigRadius, 0, Math.PI * 2);
  ctx.stroke();

  /// ONDA AZUL EN ARCO SUPERIOR///
  // derecha
  drawArcWave(rightBigX, cy + zigOffsetY, bigRadius, -2.8, -1.5, time, 210);
  // izquierda
  drawArcWave(leftBigX, cy + zigOffsetY, bigRadius, mirrorAngle(-2.8), mirrorAngle(-1.5), time, 210);

  /// CÍRCULO SUPERIOR CENTRAL ///
  const topRadius = 81;
  ctx.beginPath();
  ctx.arc(cx, cy + zigOffsetY - 50, topRadius, 0, Math.PI * 2);
  ctx.stroke();

  /// ONDAS AZULES EN CÍRCULO SUPERIOR CENTRAL ///
  // mitad izquierda
  drawArcWave(cx, cy + zigOffsetY - 50, topRadius, Math.PI * 0.65, Math.PI * 1.20, time, 210, -1);
  // mitad derecha (espejo exacto)
  drawArcWave(cx, cy + zigOffsetY - 50, topRadius, mirrorAngle(Math.PI * 0.65), mirrorAngle(Math.PI * 1.20), time, 210, 1);

  /// CÍRCULOS MEDIOS IZQ / DER ///
  const middleRadius = 145;
  // izquierdo
  ctx.beginPath();
  ctx.arc(cx - 70, cy + zigOffsetY + 47, middleRadius, 0, Math.PI * 2);
  ctx.stroke();
  // derecho
  ctx.beginPath();
  ctx.arc(cx + 70, cy + zigOffsetY + 47, middleRadius, 0, Math.PI * 2);
  ctx.stroke();

  /// CÍRCULOS PEQUEÑOS CENTRALES ///
  const innerRadius = 70;
  const orbitPhase = globalPhase(50);
  // pequeño izquierdo
  ctx.beginPath();
  ctx.arc(cx - 40, cy + zigOffsetY + 15, innerRadius, 0, Math.PI * 2);
  ctx.stroke();
  // pequeño derecho
  ctx.beginPath();
  ctx.arc(cx + 40, cy + zigOffsetY + 15, innerRadius, 0, Math.PI * 2);
  ctx.stroke();
  /// HOVER CÍRCULOS CENTRALES ///
  const leftSmallX = cx - 40;
  const rightSmallX = cx + 40;
  const smallY = cy + zigOffsetY + 15;

  hoverZigSmallLeft = Math.hypot(mouse.x - leftSmallX, mouse.y - smallY) < innerRadius;
  hoverZigSmallRight = Math.hypot(mouse.x - rightSmallX, mouse.y - smallY) < innerRadius;
  
  /// LUZ GIRATORIA ROSA ///
  // izquierda
  drawMirrorOrbitLight({
    centerX: cx - 40,
    centerY: cy + zigOffsetY + 15,
    radius: innerRadius,
    phase: orbitPhase,
    mirror: 1,
    hue: 0
  });

  // derecha
  drawMirrorOrbitLight({
    centerX: cx + 40,
    centerY: cy + zigOffsetY + 15,
    radius: innerRadius,
    phase: orbitPhase,
    mirror: -1,
    hue: 0
  });

  /// ESTRUCTURA INFERIOR ///
  // círculo inferior exterior
  ctx.beginPath();
  ctx.arc(cx, cy + zigOffsetY + 147, 75, 0, Math.PI * 2);
  ctx.stroke();

  /// LUCES EN CÍRCULO INFERIOR EXTERIOR ///
  // lado izquierdo → baja por izquierda
  drawPulseArcLight(cx, cy + zigOffsetY + 147, 75, time,
    {
      hue: 340,
      startAngle: -Math.PI / 2,       // empiezan arriba-centro
      arcLength: Math.PI,       // recorrido hasta abajo
      direction: -1,       // izquierda
      trailSegments: 120       // más suave
    }
  );
  // lado derecho → baja por derecha
  drawPulseArcLight(cx, cy + zigOffsetY + 147, 75, time,
    {
      hue: 340,
      startAngle: -Math.PI / 2,       // mismo inicio
      arcLength: Math.PI,       // mismo recorrido
      direction: 1,       // derecha
      trailSegments: 120
    }
  );

  // círculo central inferior
  ctx.beginPath();
  ctx.arc(cx, cy + zigOffsetY + 112, 40, 0, Math.PI * 2);
  ctx.stroke();

  // círculo pequeño inferior izquierdo
  ctx.beginPath();
  ctx.arc(cx - 17, cy + zigOffsetY + 122, 45, 0, Math.PI * 2);
  ctx.stroke();

  // círculo pequeño inferior derecho
  ctx.beginPath();
  ctx.arc(cx + 17, cy + zigOffsetY + 122, 45, 0, Math.PI * 2);
  ctx.stroke();

  /// PULSOS EN CÍRCULOS PEQUEÑOS INFERIORES ///
  // izquierdo
  drawPulseArcLight(cx - 17, cy + zigOffsetY + 122, 45, time + 2,
    {
      hue: 340,
      startAngle: -Math.PI / 2,       // empieza abajo-izquierda
      arcLength: Math.PI,       // recorrido parcial
      blinkSpeed: 4.5,       // velocidad del blink
      direction: -1       // dirección normal
    }
  );

  // derecho
  drawPulseArcLight(cx + 17, cy + zigOffsetY + 122, 45, time + 2,
    {
      hue: 340,
      startAngle: -Math.PI / 2, 
      arcLength: Math.PI,
      blinkSpeed: 4.5,
      direction: 1
    }
  );

  /// 5 CÍRCULOS GRANDES INFERIORES (NUEVOS) ///
  const bottomBigRadius = 260;
  const bottomOffsetY = 260;
  const secondLevelRadius = 90; // ← más pequeño
  const secondLevelRadius2 = 118; // ← más pequeño

  // centro inferior principal
  ctx.beginPath();
  ctx.arc(cx, cy + zigOffsetY + bottomOffsetY + 72, bottomBigRadius, 0, Math.PI * 2);
  ctx.stroke();

  /// LUCES EN CENTRO INFERIOR PRINCIPAL ///
  // lado izquierdo
  drawPulseArcLight(cx, cy + zigOffsetY + bottomOffsetY + 72, bottomBigRadius, time + 1,
    {
      hue: 340,
      startAngle: -Math.PI / 2,       // empieza arriba-centro
      arcLength: Math.PI,       // recorrido hasta abajo
      direction: -1,       // baja por izquierda
      trailSegments: 180       // cola más larga
    }
  );

  // lado derecho
  drawPulseArcLight(cx, cy + zigOffsetY + bottomOffsetY + 72, bottomBigRadius, time + 1,
    {
      hue: 340,
      startAngle: -Math.PI / 2,
      arcLength: Math.PI,
      direction: 1,       // baja por derecha
      trailSegments: 180       // baja por derecha
    }
  );

  // izquierdo
  ctx.beginPath();
  ctx.arc(cx - 40, cy + zigOffsetY + bottomOffsetY + 45, bottomBigRadius, 0, Math.PI * 2);
  ctx.stroke();

  // derecho
  ctx.beginPath();
  ctx.arc(cx + 40, cy + zigOffsetY + bottomOffsetY + 45, bottomBigRadius, 0, Math.PI * 2);
  ctx.stroke();

  /// LUCES EN CÍRCULOS GRANDES INFERIORES ///
  const lowerBigY = cy + zigOffsetY + bottomOffsetY + 45;
  zigBottomBigY = lowerBigY;

  // DETECCIÓN HOVER LATERAL
  const leftCenterX = cx - 40;
  const rightCenterX = cx + 40;

  hoverBottomBigLeft =
    mouse.x > leftCenterX - 260 &&
    mouse.x < leftCenterX - 80 &&
    mouse.y > lowerBigY - 80 &&
    mouse.y < lowerBigY + 80;

  hoverBottomBigRight =
    mouse.x > rightCenterX + 80 &&
    mouse.x < rightCenterX + 260 &&
    mouse.y > lowerBigY - 80 &&
    mouse.y < lowerBigY + 80;

  // CÍRCULO IZQUIERDO //
  // baja por izquierda
  drawPulseArcLight(cx - 40, lowerBigY, bottomBigRadius, time,
    {
      hue: 340,
      startAngle: -Math.PI / 2,       // empieza arriba-centro
      arcLength: Math.PI,       // hasta abajo
      direction: -1,       // lado izquierdo
      trailSegments: 140       // lado izquierdo
    }
  );

  // CÍRCULO DERECHO //
  // baja por derecha
  drawPulseArcLight(cx + 40, lowerBigY, bottomBigRadius, time,
    {
      hue: 340,
      startAngle: -Math.PI / 2,
      arcLength: Math.PI,
      direction: 1,
      trailSegments: 140
    }
  );

  // segundo nivel izquierdo (más abierto)
  ctx.beginPath();
  ctx.arc(cx - 57, cy + zigOffsetY + bottomOffsetY - 159, secondLevelRadius, 0, Math.PI * 2);
  ctx.stroke();

  // segundo nivel derecho (más abierto)
  ctx.beginPath();
  ctx.arc(cx + 57, cy + zigOffsetY + bottomOffsetY - 159, secondLevelRadius, 0, Math.PI * 2);
  ctx.stroke();

  // segundo nivel izquierdo (más abierto)
  ctx.beginPath();
  ctx.arc(cx - 57, cy + zigOffsetY + bottomOffsetY - 159, secondLevelRadius, 0, Math.PI * 2);
  ctx.stroke();

  // segundo nivel derecho (más abierto)
  ctx.beginPath();
  ctx.arc(cx + 57, cy + zigOffsetY + bottomOffsetY - 159, secondLevelRadius, 0, Math.PI * 2);
  ctx.stroke();

  /// ROMBO CENTRAL ZIGOMORFO ///
  const zigPulse =
    0.5 + 0.5 * Math.sin(time * 2.5);

  const zigGlow =
    Math.pow(zigPulse, 3);

  // 🔷 ROMBO CENTRAL ZIGOMORFO
  const romboX = cx;
  const romboY = cy - 89;

  ctx.save();
  ctx.translate(romboX, romboY);
  ctx.scale(1.8, 2.18);
  drawSingleRombo(time, true);
  ctx.restore();

  const hoverCenterX = romboX;
  const hoverCenterY = romboY + 109;

  const romboW = 36;
  const romboH = 71;

  const hoveringZigRombo =
    mouse.x > hoverCenterX - romboW &&
    mouse.x < hoverCenterX + romboW &&
    mouse.y > hoverCenterY - romboH &&
    mouse.y < hoverCenterY + romboH;

  zigRomboInfoPanel.visible = hoveringZigRombo;

  ctx.stroke();

  // segundo nivel izquierdo 2(más abierto)
  ctx.beginPath();
  ctx.arc(cx - 118, cy + zigOffsetY + bottomOffsetY - 150, secondLevelRadius2, 0, Math.PI * 2);
  ctx.stroke();

  // segundo nivel derecho 2(más abierto)
  ctx.beginPath();
  ctx.arc(cx + 118, cy + zigOffsetY + bottomOffsetY - 150, secondLevelRadius2, 0, Math.PI * 2);
  ctx.stroke();

  // PULSOS EN SEGUNDO NIVEL 2 //
  // izquierdo
  drawPulseArcLight(cx - 118, cy + zigOffsetY + bottomOffsetY - 150, secondLevelRadius2, time,
    {
      hue: 35,
      startAngle: Math.PI * 0.85,
      arcLength: Math.PI * 1.45,
      direction: 1
    }
  );

  // derecho
  drawPulseArcLight(cx + 118, cy + zigOffsetY + bottomOffsetY - 150, secondLevelRadius2, time,
    {
      hue: 35,
      startAngle: Math.PI * 0.15,
      arcLength: Math.PI * 1.45,
      direction: -1
    }
  );
}

///panel info rombo///
function drawZigRomboInfoPanel() {

  if (!zigRomboInfoPanel.visible) {
    zigRomboInfoPanel.progress = 0;
    zigRomboInfoPanel.typed = "";
    return;
  }

  const panelX = cx + 260;
  const panelY = cy - 380;

  zigRomboInfoPanel.x = panelX;
  zigRomboInfoPanel.y = panelY;

  // typing
  updateTypingWithSound(zigRomboInfoPanel);

  ctx.save();

  // =========================
  // LÍNEA DESDE CURSOR
  // =========================
  ctx.beginPath();
  ctx.moveTo(mouse.x, mouse.y);
  ctx.lineTo(panelX, panelY + 20);

  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 1;
  ctx.shadowBlur = 15;
  ctx.shadowColor = "rgb(255, 255, 255)";
  ctx.stroke();

  // =========================
  // CUADRADO CURSOR
  // =========================
  const cursorSize = 18;

  ctx.strokeStyle = "white";
  ctx.shadowBlur = 0;

  ctx.strokeRect(
    mouse.x - cursorSize / 2,
    mouse.y - cursorSize / 2,
    cursorSize,
    cursorSize
  );

  // =========================
  // DATOS ANIMADOS SOBRE CURSOR
  // =========================

  const osc = Math.sin(time * 0.8) * 0.5 + 0.5;

  // 4Wh → 15Wh → 4Wh
  const wh = 4 + (15 - 4) * osc;

  // 0.05W → 0.5W → 0.05W
  const watts = 0.05 + (0.5 - 0.05) * osc;

  ctx.font = "13px SpaceGrotesk";
  ctx.fillStyle = "rgb(255, 255, 255)";
  ctx.textAlign = "center";

  ctx.fillText(
    `${wh.toFixed(1)} Wh`,
    mouse.x + 13,
    mouse.y - 42
  );

  ctx.fillText(
    `${watts.toFixed(2)} W`,
    mouse.x + 13,
    mouse.y - 26
  );

  // =========================
  // PANEL
  // =========================
  ctx.fillStyle = "rgba(0,0,0,0.9)";
  ctx.fillRect(panelX, panelY, zigRomboInfoPanel.width, zigRomboInfoPanel.height);

  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.strokeRect(panelX, panelY, zigRomboInfoPanel.width, zigRomboInfoPanel.height);

  // cuadrado del panel
  ctx.strokeRect(panelX - 10, panelY + 10, 20, 20);

  // =========================
  // TEXTO
  // =========================
  ctx.font = "15px SpaceGrotesk";
  ctx.fillStyle = "rgb(255, 255, 255)";
  ctx.shadowBlur = 20;
  ctx.shadowColor = "rgb(255, 255, 255)";
  ctx.textBaseline = "top";
  ctx.textAlign = "left"; // ← añadir esto

  const lines = zigRomboInfoPanel.typed.split("\n");

  for (let i = 0; i < lines.length; i++) {
    ctx.fillText(lines[i], panelX + 18, panelY + 10 + i * 18);
  }

  ctx.restore();
}

///PANEL INFO ZIGOMORFA///
function drawZigConnectionInterface() {
  if (!hoverZigSmallLeft && !hoverZigSmallRight) {
    zigConnectionPanel.progress = 0;
    zigConnectionPanel.typed = "";
    return;
  }

  const leftActive = hoverZigSmallLeft;
  // POSICIONES //
  const leftCircleX = cx - 40;
  const rightCircleX = cx + 40;
  const circleY = cy - 80 + 15;

  // POSICIÓN DINÁMICA //
  let activeX;
  let activeY;
  let staticX;
  let staticY;

  // el círculo activo sigue al ratón
  if (leftActive) {
    activeX = mouse.x;
    activeY = mouse.y;
    staticX = rightCircleX;
    staticY = circleY;

  } else {
    activeX = mouse.x;
    activeY = mouse.y;
    staticX = leftCircleX;
    staticY = circleY;
  }

  // panel estático
  const panelX = leftActive ? cx + 260 : cx - 530;
  const panelY = cy + 100;

  // TYPING //
  updateTypingWithSound(zigConnectionPanel);

  ctx.save();

  // LÍNEA BLANCA //
  ctx.beginPath();
  ctx.moveTo(activeX, activeY);
  ctx.lineTo(panelX, panelY + 20);

  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 1;
  ctx.shadowBlur = 15;
  ctx.shadowColor = "rgb(255, 255, 255)";

  ctx.stroke();

  // CUADRADO CURSOR //
  ctx.strokeStyle = "rgba(255,255,255,1)";
  ctx.strokeRect(activeX - 10, activeY - 10, 20, 20);

  // TEXTO SUPERIOR //
  ctx.font = '13px SpaceGrotesk';
  ctx.textAlign = "left";
  ctx.fillStyle = "rgb(255, 255, 255)";
  ctx.shadowBlur = 20;
  ctx.fillText(leftActive ? "antena" : "router", activeX + 0, activeY - 20);

  // CUADRADO SECUNDARIO //
  ctx.strokeRect(staticX - 10, staticY - 10, 20, 20);
  // LÍNEA ENTRE CUADRADOS //
  ctx.beginPath();
  ctx.moveTo(activeX, activeY);
  ctx.lineTo(staticX, staticY);

  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 1;
  ctx.shadowBlur = 15;
  ctx.shadowColor = "rgb(255, 255, 255)";

  ctx.stroke();
  ctx.fillText(leftActive ? "router" : "antena", staticX + 0, staticY - 20);

  // PANEL //
  ctx.strokeStyle = "rgba(255,255,255,0.95)";
  ctx.shadowBlur = 0;
  ctx.shadowColor = "rgb(0, 0, 0)";

  ctx.fillStyle = "rgba(0,0,0,0.9)";
  ctx.fillRect(
    panelX,
    panelY,
    zigConnectionPanel.width,
    zigConnectionPanel.height
  );
  ctx.strokeRect(panelX, panelY, zigConnectionPanel.width, zigConnectionPanel.height);

  // pequeño square unión
  ctx.strokeRect(panelX - 10, panelY + 10, 20, 20);

  // TEXTO PANEL //
  ctx.font = '15px SpaceGrotesk';
  ctx.fillStyle = "rgb(255, 255, 255)";
  ctx.shadowBlur = 20;
  ctx.shadowColor = "rgb(255, 255, 255)";
  ctx.textBaseline = "top";

  const lines = zigConnectionPanel.typed.split("\n");
  for (let i = 0; i < lines.length; i++) {ctx.fillText(lines[i], panelX + 18, panelY + 18 + i * 18);}

  // DATOS ANIMADOS //
  const t = Math.sin(time * 2.2) * 0.5 + 0.5;
  const ghz = 2.4 + (5 - 2.4) * t;
  const kw = 0.0006 + (0.002 - 0.0006) * t;

  ctx.font = '13px SpaceGrotesk';
  ctx.fillStyle = "rgb(255, 255, 255)";
  

  // arriba
  ctx.fillText(`${ghz.toFixed(1)} GHz`, panelX, panelY - 18);
  // extremo contrario
  ctx.fillText(`${kw.toFixed(4)} kW`,  panelX + 355, panelY - 18);

  ctx.restore();
}

function drawPhyllotaxisScene(time) {

  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 0.25;

  const total = 8;
  const radius = 170;
  const connectionRadius = 240;
  const circleRadius = 170;
  const points = [];
  const connectionPoints = [];

  for (let i = 0; i < total; i++) {
    const angle = (Math.PI * 2 / total) * i;

    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    points.push({ x, y });

    const cx2 = cx + Math.cos(angle) * connectionRadius;
    const cy2 = cy + Math.sin(angle) * connectionRadius;
    connectionPoints.push({ x: cx2, y: cy2 });
  }

  // conexiones
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.15)";
  ctx.lineWidth = 1;

  for (let i = 0; i < connectionPoints.length; i++) {
    for (let j = i + 1; j < connectionPoints.length; j++) {
      ctx.beginPath();
      ctx.moveTo(connectionPoints[i].x, connectionPoints[i].y);
      ctx.lineTo(connectionPoints[j].x, connectionPoints[j].y);
      ctx.stroke();
    }
  }
  ctx.restore();

  // círculos exteriores
  points.forEach((p, i) => {
    const pulse = Math.sin(time * 3 + i) * 0.5 + 0.5;

    ctx.save();
    ctx.beginPath();
    ctx.arc(p.x, p.y, circleRadius, 0, Math.PI * 2);

    ctx.strokeStyle = `rgba(255,255,255,${0.4 + pulse * 0.6})`;
    ctx.lineWidth = 1 + pulse * 1.5;
    ctx.shadowBlur = 0 * pulse;
    ctx.shadowColor = "rgba(120,180,255,1)";
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.shadowBlur = 25;
    ctx.shadowColor = "rgba(120,180,255,1)";
    ctx.fill();
  });

  // rosas
  const smallRadius = 38;
  const moveDown = 20;

  const pinkCircles = [
    { x: cx - 20, y: cy + moveDown },
    { x: cx + 20, y: cy + moveDown },
    { x: cx + 20, y: cy - 40 + moveDown },
    { x: cx - 20, y: cy - 40 + moveDown }
  ];

  pinkCircles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, smallRadius, 0, Math.PI * 2);
    ctx.stroke();
  });

  ctx.restore();

  // =========================
  // ROMBO ORIGINAL + COPIAS
  // =========================

  const phase = (time * 1) % 1;

  const drawSingleRombo = (reverseGlow = false) => {
    const c1 = { x: -20, y: 50 };
    const c2 = { x: 20, y: 50 };

    const dx = c2.x - c1.x;
    const dy = c2.y - c1.y;
    const d = Math.hypot(dx, dy);

    if (d <= 0.0001 || d >= smallRadius * 2) return;

    const safeD = Math.max(d, 0.0001);

    const mx = (c1.x + c2.x) * 0.5;
    const my = (c1.y + c2.y) * 0.5;

    const h2 = smallRadius * smallRadius - (d * 0.5) * (d * 0.5);
    const h = h2 > 0 ? Math.sqrt(h2) : 0;

    const nx = -dy / safeD;
    const ny = dx / safeD;

    const top = { x: mx + nx * h, y: my + ny * h };
    const bottom = { x: mx - nx * h, y: my - ny * h };

    const left = c1;
    const right = c2;

    ctx.beginPath();
    ctx.moveTo(top.x, top.y);
    ctx.lineTo(right.x, right.y);
    ctx.lineTo(bottom.x, bottom.y);
    ctx.lineTo(left.x, left.y);
    ctx.closePath();

    drawDiamondPath(ctx, top, right, bottom, left, 4);

    const metal = ctx.createLinearGradient(left.x, top.y, right.x, bottom.y);
    metal.addColorStop(0, "#22272e");
    metal.addColorStop(0.5, "#755d68");
    metal.addColorStop(1, "#1e2328");

    ctx.fillStyle = metal;
    ctx.fill();

    const shine = ctx.createRadialGradient(mx, my, 0, mx, my, 90);
    shine.addColorStop(0, "rgba(37,37,37,0.2)");
    shine.addColorStop(1, "rgba(255,255,255,0)");

    ctx.fillStyle = shine;
    ctx.fill();

    const glowPhase = reverseGlow ? 1 - phase : phase;

    const edgeGlow = ctx.createLinearGradient(top.x, top.y, bottom.x, bottom.y);
    const width = 0.15;
    [glowPhase, glowPhase - 1, glowPhase + 1].forEach(g => {

      if (g + width < 0 || g - width > 1) return;

      edgeGlow.addColorStop(
        Math.max(0, g - width),
        "rgba(0,0,0,0)"
      );

      edgeGlow.addColorStop(
        Math.min(1, Math.max(0, g)),
        "rgb(255, 0, 0)"
      );

      edgeGlow.addColorStop(
        Math.min(1, g + width),
        "rgba(0,0,0,0)"
      );

    });

    ctx.strokeStyle = edgeGlow;
    ctx.lineWidth = 2;
    ctx.shadowBlur = 30;
    ctx.shadowColor = "#ff0000";
    ctx.stroke();

    const pulse = 0.5 + 0.5 * Math.sin(time * 2);

    const edgePoints = reverseGlow
      ? [top, left, bottom, right, top]
      : [top, right, bottom, left, top];
      
    const t = phase * 4;
    const i = Math.floor(t);
    const f = t - i;

    const p1 = edgePoints[i];
    const p2 = edgePoints[i + 1];

    const lx = p1.x + (p2.x - p1.x) * f;
    const ly = p1.y + (p2.y - p1.y) * f;

    const dirx = mx - lx;
    const diry = my - ly;
    const len = Math.hypot(dirx, diry) || 1;

    const nx2 = dirx / len;
    const ny2 = diry / len;

    const lightX = lx + nx2 * 25;
    const lightY = ly + ny2 * 25;

    const innerGlow = ctx.createRadialGradient(
      lightX, lightY, 0,
      mx, my, 140
    );

    innerGlow.addColorStop(0, `rgba(150,220,255,${0.25 + pulse * 0.2})`);
    innerGlow.addColorStop(1, "rgba(0,0,0,0)");

    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = innerGlow;
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  };

  // =========================
  // 4 ROMBOS (CORRECTO)
  // =========================

  let hoveredNode = null;
  let romboIndex = 0;
  const drawAt = (
    x,
    y,
    rot = 0,
    scaleX = 1,
    scaleY = 1,
    reverseGlow = false
  ) => {

    const d = Math.hypot(
      mouse.x - x,
      mouse.y - y
    );

    if (d < 40) {

      hoveredNode = {
        x,
        y,
        info: phyllotaxisNodes[
          romboIndex % phyllotaxisNodes.length
        ]
      };
    }

    romboIndex++;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(scaleX, scaleY);

    drawSingleRombo(reverseGlow);

    ctx.restore();
  };

  // SEGUNDO ANILLO
  const bigRadius = 120;
  const bigOffset = 120;
  const outerMoveUp = 20;

  const outerCircles = [
    { x: cx - bigOffset, y: cy + moveDown - outerMoveUp },
    { x: cx + bigOffset, y: cy + moveDown - outerMoveUp },
    { x: cx, y: cy - bigOffset + moveDown - outerMoveUp },
    { x: cx, y: cy + bigOffset + moveDown - outerMoveUp }
  ];

  outerCircles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, bigRadius, 0, Math.PI * 2);
    ctx.stroke();
  });

  const nodeStep = Math.floor(time * 2,5);
  points.forEach(p => {

    const outwardAngle =
      Math.atan2(p.y - cy, p.x - cx);

    // semicírculo izquierdo
    drawPulseArcLight(
      p.x,
      p.y,
      circleRadius,
      time + 0.5,
      {
        hue: 1,
        startAngle: outwardAngle,
        arcLength: Math.PI,
        direction: 1,
        trailSegments: 120
      }
    );

    // semicírculo derecho
    drawPulseArcLight(
      p.x,
      p.y,
      circleRadius,
      time + 0.5,
      {
        hue: 5,
        startAngle: outwardAngle,
        arcLength: Math.PI,
        direction: -1,
        trailSegments: 120
      }
    );

  });


  // =========================
  // 4 ROMBOS DEL SEGUNDO ANILLO
  // =========================

  const ringCenterY = cy + moveDown - outerMoveUp;

  // distancia desde el centro del anillo
  const ringDiamondOffset = 60;
  const bigRomboOffset = 110;
  // =========================
  // COPIA GRANDE DEL SEGUNDO ANILLO
  // =========================

  // arriba izquierda
  drawAt(
    cx - 210,
    ringCenterY - 210,
    -Math.PI / 4,
    2.7,   // más ancho
    3.3    // más largo
  );

  // arriba derecha
  drawAt(
    cx + 210,
    ringCenterY - 210,
    Math.PI / 4,
    2.7,
    3.3
  );

  // abajo izquierda
  drawAt(
    cx + 23,
    cy - 23,
    Math.PI / 4,
    2.7,
    3.3,
    true
  );

  // abajo derecha
  drawAt(
    cx - 23,
    cy - 23,
    -Math.PI / 4,
    2.7,
    3.3,
    true
  );
  /////////////////////
  // =========================
  // 4 ROMBOS GRANDES
  // =========================


  // derecha
  drawAt(
    cx + bigRomboOffset,
    cy,
    Math.PI / 2,
    2.9,
    4.27,
    true
  );

  // izquierda
  drawAt(
    cx - bigRomboOffset,
    cy,
    -Math.PI / 2,
    2.9,
    4.27,
    true
  );

  // abajo
  drawAt(
    cx,
    cy + bigRomboOffset,
    Math.PI,
    2.9,
    4.27,
    true
  );

  // arriba
  drawAt(
    cx,
    cy - bigRomboOffset,
    0,
    2.9,
    4.27,
    true
  );
  ///////////////////
  // arriba izquierda
  drawAt(
    cx - 154,
    ringCenterY - 154,
    -Math.PI / 4,
    2,  // ancho
    2.6  // alto
  );

  // arriba derecha
  drawAt(
    cx + 154,
    ringCenterY - 154,
    Math.PI / 4,
    2,  // ancho
    2.6  // alto
  );

  // abajo izquierda
  drawAt(
    cx + 30,
    ringCenterY - 30,
    Math.PI / 4,
    2,  // ancho
    2.6,  // alto
    true
  );

  // abajo derecha
  drawAt(
    cx - 30,
    ringCenterY - 30,
    -Math.PI / 4,
    2,  // ancho
    2.6,  // alto
    true
  );

  //LOS MÁS PEQUEÑOS//
  // derecha
  drawAt(cx + 70, cy, Math.PI / 2);

  // izquierda
  drawAt(cx - 70, cy, -Math.PI / 2);

  // abajo
  drawAt(cx, cy + 70, Math.PI);

  // centro
  drawAt(cx, cy - 70, 0);

  /////cuadrado brillante/////
  const squareSize = 339;
  //Para detectar el marco///
  const halfSquare = squareSize * 0.5;
  // coordenadas del ratón relativas al centro
  const localX = mouse.x - cx;
  const localY = mouse.y - cy;

  const borderTolerance = 20;

  // dentro de la caja exterior
  const insideOuter =
    Math.abs(localX) <= halfSquare + borderTolerance &&
    Math.abs(localY) <= halfSquare + borderTolerance;

  // fuera de la caja interior
  const insideInner =
    Math.abs(localX) < halfSquare - borderTolerance &&
    Math.abs(localY) < halfSquare - borderTolerance;

  const hoverSquareFrame =
    insideOuter && !insideInner;

  if (hoverSquareFrame) {
    ctx.save();
    ctx.strokeStyle = "lime";
    ctx.lineWidth = 4;

    ctx.strokeRect(
      cx - halfSquare,
      cy - halfSquare,
      squareSize,
      squareSize
    );

    ctx.restore();
  }
  // pulso principal
  const pulse = 0.5 + 0.5 * Math.sin(time * 2.5);
  // refuerzo del brillo (más “energía” en picos)
  const glow = Math.pow(pulse, 3);
  // flicker eléctrico suave
  const flicker =
    0.8 + 0.2 * Math.sin(time * 20) + 0.1 * Math.sin(time * 47);

  const energy = glow * flicker;

  ctx.save();

  // centrado
  ctx.translate(cx, cy);

  // SOLO BORDES
  ctx.beginPath();
  ctx.rect(
    -squareSize / 2,
    -squareSize / 2,
    squareSize,
    squareSize
  );

  // importante: no rellenamos nada
  ctx.fillStyle = "transparent";

  // borde base tenue
  ctx.strokeStyle = `rgba(255, 0, 102,${0.2 + energy * 0.6})`;
  ctx.lineWidth = 2 + energy * 3;

  // glow SOLO en el stroke
  ctx.shadowColor = "rgb(255, 0, 102)";
  ctx.shadowBlur = 20 + energy * 100;

  ctx.stroke();

  // segundo stroke (refuerzo “eléctrico”)
  ctx.shadowBlur = 120;
  ctx.lineWidth = 1;

  ctx.strokeStyle = `rgba(255, 0, 102,${energy})`;
  ctx.stroke();

  ctx.restore();

  // centro global
  ctx.beginPath();
  ctx.arc(cx, cy, 12, 0, Math.PI * 2);
  ctx.fillStyle = "white";
  ctx.shadowBlur = 40;
  ctx.shadowColor = "rgb(255, 0, 102)";
  ctx.fill();

  //para el texto//
  if (hoveredNode) {

    const panelX = hoveredNode.x + 120;
    const panelY = hoveredNode.y - 80;

  // línea rombo -> cursor -> panel
  ctx.beginPath();

  ctx.moveTo(hoveredNode.x, hoveredNode.y);

  ctx.lineTo(
    mouse.x,
    mouse.y
  );

  ctx.lineTo(
    panelX,
    panelY + 50
  );

  ctx.strokeStyle = "rgba(255,255,255,0.6)";
  ctx.lineWidth = 1;

  ctx.stroke();

  // cursor cuadrado
  ctx.strokeRect(
    mouse.x - 6,
    mouse.y - 6,
    12,
    12
  );
  ctx.beginPath();
  ctx.arc(
    mouse.x,
    mouse.y,
    2,
    0,
    Math.PI * 2
  );
  ctx.fill();

  // coordenadas
  ctx.font = "15px SpaceGrotesk";
  ctx.fillStyle = "white";
  const rpmPulse =
    (Math.sin(time * 1.2) + 1) * 0.5;

  const rpm =
    Math.round(
      5400 + rpmPulse * (7200 - 5400)
    );
  ctx.fillText(
    `${rpm.toLocaleString("es-ES")} rpm`,
    mouse.x + 10,
    mouse.y - 10
  );


  // marco
  ctx.strokeRect(
    panelX,
    panelY,
    280,
    120
  );

  // título
  ctx.font = "15px SpaceGrotesk";
  ctx.fillText(
    hoveredNode.info.title,
    panelX + 15,
    panelY + 25
  );

  // texto
  const chars =
    Math.floor(time * 30) %
    (hoveredNode.info.text.length + 1);

  ctx.font = "15px SpaceGrotesk";
  //texto del marco///
  const visibleText =
    hoveredNode.info.text.slice(0, chars);

  const lines =
    visibleText.split("\n");

  ctx.font = "15px SpaceGrotesk";
  ctx.fillStyle = "white";

  lines.forEach((line, i) => {

    ctx.fillText(
      line,
      panelX + 15,
      panelY + 55 + i * 22
    );

  });
}
if (hoverSquareFrame) {

  const panelX = w - 420;
  const panelY = 80;

  // =====================
  // DATOS DINÁMICOS
  // =====================

  const tLow =
    (1 - Math.cos(time * 0.9)) * 0.5;

  const wattsLow =
    0.5 + (3 - 0.5) * tLow;

  const tHigh =
    (1 - Math.cos(time * 1.2)) * 0.5;

  const wattsHigh =
    3 + (15 - 3) * tHigh;

  ctx.save();

  // =====================
  // LÍNEA
  // =====================

  ctx.beginPath();

  ctx.moveTo(
    mouse.x,
    mouse.y
  );

  ctx.lineTo(
    panelX,
    panelY + 20
  );

  ctx.strokeStyle =
    "rgba(255,255,255,0.7)";

  ctx.lineWidth = 1;

  ctx.stroke();

  // =====================
  // CURSOR
  // =====================

  ctx.strokeStyle = "white";

  ctx.strokeRect(
    mouse.x - 8,
    mouse.y - 8,
    16,
    16
  );

  // =====================
  // CUADRADO PANEL
  // =====================

  ctx.strokeRect(
    panelX - 10,
    panelY + 10,
    20,
    20
  );

  // =====================
  // DATOS SOBRE CURSOR
  // =====================

  ctx.font = "13px SpaceGrotesk";
  ctx.fillStyle = "white";

  ctx.fillText(
    `${wattsHigh.toFixed(1)} W`,
    mouse.x + 14,
    mouse.y - 26
  );

  ctx.fillText(
    `${wattsLow.toFixed(1)} W`,
    mouse.x + 14,
    mouse.y - 10
  );

  // =====================
  // PANEL
  // =====================

  ctx.fillStyle = "rgba(0,0,0,0.92)";

  ctx.fillRect(
    panelX,
    panelY,
    340,
    140
  );

  ctx.strokeStyle = "white";

  ctx.strokeRect(
    panelX,
    panelY,
    340,
    140
  );

  // =====================
  // TÍTULO
  // =====================

  ctx.font = "15px SpaceGrotesk";
  ctx.fillStyle = "white";

  ctx.fillText(
    squareFrameInfo.title,
    panelX + 20,
    panelY + 25
  );

  // =====================
  // TEXTO
  // =====================

  // TEXTO TIPO WRITER
  const chars =
    Math.floor(time * 30) %
    (squareFrameInfo.text.length + 1);

  const visibleText =
    squareFrameInfo.text.slice(0, chars);

  const lines =
    visibleText.split("\n");

  ctx.font = "15px SpaceGrotesk";
  ctx.fillStyle = "white";

  lines.forEach((line, i) => {

    ctx.fillText(
      line,
      panelX + 20,
      panelY + 55 + i * 20
    );

  });

  ctx.restore();
}
}


function drawDiamondPath(ctx, top, right, bottom, left, bulge) {

    ctx.beginPath();

    ctx.moveTo(top.x, top.y);

    // lado derecho completo
    ctx.bezierCurveTo(
        right.x + bulge,
        top.y + (bottom.y - top.y) * 0.25,

        right.x + bulge,
        top.y + (bottom.y - top.y) * 0.75,

        bottom.x,
        bottom.y
    );

    // lado izquierdo completo
    ctx.bezierCurveTo(
        left.x - bulge,
        top.y + (bottom.y - top.y) * 0.75,

        left.x - bulge,
        top.y + (bottom.y - top.y) * 0.25,

        top.x,
        top.y
    );

    ctx.closePath();
}

function drawFractal(x, y, scale = 1, rotation = 0) {

  const trunk = 120 * scale;

  const upperDiag = 70 * scale;
  const vertical = 70 * scale;
  const horizontal = 70 * scale;

  const leaf = 45 * scale;

  ctx.save();

  ctx.translate(x, y);
  ctx.rotate(rotation);

  ctx.strokeStyle = "white";
  ctx.lineWidth = 1 * scale;
  ctx.lineCap = "round";

  // =====================
  // NODO CENTRAL
  // =====================

  const cx = 0;
  const cy = 0;

  // tronco inferior
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx, cy + trunk);
  ctx.stroke();
  glowLine(
    cx, cy,
    cx, cy + trunk,
    0,
    time
  );

  // =====================
  // NODOS SUPERIORES
  // =====================

  const leftX = -upperDiag;
  const leftY = -upperDiag * 0.6;

  const rightX = upperDiag;
  const rightY = -upperDiag * 0.6;

  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(leftX, leftY);
  glowLine(
    cx, cy,
    leftX, leftY,
    3,
    time
  );

  ctx.moveTo(cx, cy);
  ctx.lineTo(rightX, rightY);
  ctx.stroke();
  glowLine(
    cx, cy,
    leftX, leftY,
    3,
    time
  );

  // =====================
  // BLOQUE IZQUIERDO
  // =====================

  const leftTopX = leftX;
  const leftTopY = leftY - vertical;

  const leftSideX = leftX - horizontal;
  const leftSideY = leftY;

  ctx.beginPath();

  ctx.moveTo(leftX, leftY);
  ctx.lineTo(leftTopX, leftTopY);
  glowLine(
    leftX, leftY,
    leftTopX, leftTopY,
    3,
    time
  );

  ctx.moveTo(leftX, leftY);
  ctx.lineTo(leftSideX, leftSideY);
  glowLine(
    leftX, leftY,
    leftSideX, leftSideY,
    3,
    time
  );

  ctx.stroke();

  // ramas finales arriba izquierda
  ctx.beginPath();

  ctx.moveTo(leftTopX, leftTopY);
  ctx.lineTo(leftTopX - leaf, leftTopY - leaf);
  glowLine(
    leftTopX, leftTopY,
    leftTopX - leaf, leftTopY - leaf,
    3,
    time
  );

  ctx.moveTo(leftTopX, leftTopY);
  ctx.lineTo(leftTopX + leaf, leftTopY - leaf);
  glowLine(
    leftTopX, leftTopY,
    leftTopX + leaf, leftTopY - leaf,
    3,
    time
  );

  ctx.stroke();


  // ramas finales extremo izquierdo
  ctx.beginPath();

  ctx.moveTo(leftSideX, leftSideY);
  ctx.lineTo(leftSideX - leaf, leftSideY - leaf);
  glowLine(
    leftSideX, leftSideY,
    leftSideX - leaf, leftSideY - leaf,
    2.5,
    time
  );

  ctx.moveTo(leftSideX, leftSideY);
  ctx.lineTo(leftSideX - leaf, leftSideY + leaf);
  glowLine(
    leftSideX, leftSideY,
    leftSideX - leaf, leftSideY + leaf,
    2.5,
    time
  );

  ctx.stroke();

  // =====================
  // RAMAS EXTRA EXTREMO IZQUIERDO
  // =====================

  const leaf2 = leaf * 0.9;

  // ===== RAMA SUPERIOR IZQUIERDA =====
  ctx.save();
  ctx.translate(leftSideX - leaf, leftSideY - leaf);
  ctx.rotate(-Math.PI / 4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    2.5,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    2.5,
    time
  );
  ctx.stroke();

  //////01//////
  ctx.translate(-40, -40);
  ctx.rotate(-Math.PI / 4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    2,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    2,
    time
  );
  ctx.stroke();
  //////02/////////
  ctx.translate(-40, -40);
  ctx.rotate(-Math.PI / 4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    2,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    2,
    time
  );
  ctx.stroke();
  ///////03////////
  ctx.translate(-64, -64);
  ctx.rotate(-Math.PI / 30); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1.5,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1.5,
    time
  );
  ctx.stroke();
  ///////04////////
  ctx.translate(-40, -40);
  ctx.rotate(-Math.PI / 4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1.5,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1.5,
    time
  );
  ctx.stroke();
  ///////05////////
  ctx.translate(-40, -40);
  ctx.rotate(-Math.PI / 4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1.3,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1.3,
    time
  );
  ctx.stroke();
  ///////06////////
  ctx.translate(-40, -40);
  ctx.rotate(-Math.PI / 4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1.3,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1.3,
    time
  );
  ctx.stroke();
  ///////07////////
  ctx.translate(-40, -40);
  ctx.rotate(-Math.PI / 4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1,
    time
  );
  ctx.stroke();

  ///////05////////
  ctx.translate(-97, 153);
  ctx.rotate(-Math.PI / 1); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1,
    time
  );
  ctx.stroke();

  ///////05.2////////
  ctx.translate(40, -40);
  ctx.rotate(-Math.PI / -4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1,
    time
  );
  ctx.stroke();

  ///////05.3////////
  ctx.translate(-40, -40);
  ctx.rotate(-Math.PI / 4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1,
    time
  );
  ctx.stroke();

  ///////05.4////////
  ctx.translate(-40, -40);
  ctx.rotate(-Math.PI / 4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    2,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    2,
    time
  );
  ctx.stroke();

  ///////05.5////////
  ctx.translate(-40, -40);
  ctx.rotate(-Math.PI / 4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    2,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    2,
    time
  );
  ctx.stroke();

  ///////05.6////////
  ctx.translate(-40, -40);
  ctx.rotate(-Math.PI / 4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    2,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    2,
    time
  );
  ctx.stroke();

  ctx.restore();

  // ===== RAMA INFERIOR IZQUIERDA =====
  ctx.save();
  ctx.translate(leftSideX - leaf, leftSideY + leaf);
  ctx.rotate(Math.PI / 4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, leaf2);
  glowLine(
    0, 0,
    -leaf2, leaf2,
    0.5,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, leaf2);
  glowLine(
    0, 0,
    leaf2, leaf2,
    0.5,
    time
  );
  ctx.stroke();
  //////////01//////
  ctx.translate(-40, 40);
  ctx.rotate(Math.PI / 4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, leaf2);
  glowLine(
    0, 0,
    -leaf2, leaf2,
    0.5,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, leaf2);
  glowLine(
    0, 0,
    leaf2, leaf2,
    0.5,
    time
  );
  ctx.stroke();
  //////////02//////
  ctx.translate(-40, 40);
  ctx.rotate(Math.PI / 4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, leaf2);
    glowLine(
    0, 0,
    -leaf2, leaf2,
    1,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, leaf2);
  glowLine(
    0, 0,
    leaf2, leaf2,
    1,
    time
  );
  ctx.stroke();
  ctx.lineTo(leaf2, leaf2);
  glowLine(
    0, 0,
    leaf2, leaf2,
    1,
    time
  );
  ctx.stroke();
  //////////03//////
  ctx.translate(40, 40);
  ctx.rotate(Math.PI / -4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, leaf2);
  glowLine(
    0, 0,
    -leaf2, leaf2,
    1,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, leaf2);
  glowLine(
    0, 0,
    leaf2, leaf2,
    1,
    time
  );
  ctx.stroke();
  //////////04//////
  ctx.translate(-40, 40);
  ctx.rotate(Math.PI / 4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, leaf2);
  glowLine(
    0, 0,
    -leaf2, leaf2,
    1,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, leaf2);
  glowLine(
    0, 0,
    leaf2, leaf2,
    1,
    time
  );
  ctx.stroke();
  //////////05//////
  ctx.translate(-40, 40);
  ctx.rotate(Math.PI / 4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, leaf2);
  glowLine(
    0, 0,
    -leaf2, leaf2,
    1,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, leaf2);
  glowLine(
    0, 0,
    leaf2, leaf2,
    1,
    time
  );
  ctx.stroke();
  //////////06//////
  ctx.translate(-40, 40);
  ctx.rotate(Math.PI / 4); // 🔥 gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, leaf2);
  glowLine(
    0, 0,
    -leaf2, leaf2,
    1,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, leaf2);
  glowLine(
    0, 0,
    leaf2, leaf2,
    1,
    time
  );
  ctx.stroke();

  ctx.restore();
  

  // =====================
  // BLOQUE DERECHO
  // =====================

  const rightTopX = rightX;
  const rightTopY = rightY - vertical;

  const rightSideX = rightX + horizontal;
  const rightSideY = rightY;

  ctx.beginPath();

  ctx.moveTo(rightX, rightY);
  ctx.lineTo(rightTopX, rightTopY);
  glowLine(
    rightX, rightY,
    rightTopX, rightTopY,
    3,
    time
  );

  ctx.moveTo(rightX, rightY);
  ctx.lineTo(rightSideX, rightSideY);
  glowLine(
    rightX, rightY,
    rightSideX, rightSideY,
    3,
    time
  );

  ctx.stroke();

  // ramas finales arriba derecha
  ctx.beginPath();

  ctx.moveTo(rightTopX, rightTopY);
  ctx.lineTo(rightTopX - leaf, rightTopY - leaf);
  glowLine(
    rightTopX, rightTopY,
    rightTopX - leaf, rightTopY - leaf,
    2.5,
    time
  );

  ctx.moveTo(rightTopX, rightTopY);
  ctx.lineTo(rightTopX + leaf, rightTopY - leaf);
  glowLine(
    rightTopX, rightTopY,
    rightTopX + leaf, rightTopY - leaf,
    2.5,
    time
  );

  ctx.stroke();

  // -----------------------------------
  // extremos de la V superior derecha
  // -----------------------------------

  const topLeftEndX = rightTopX - leaf;
  const topLeftEndY = rightTopY - leaf;

  const topRightEndX = rightTopX + leaf;
  const topRightEndY = rightTopY - leaf;

  // -----------------------------------
  // REPETICIÓN EN EL EXTREMO DERECHO
  // -----------------------------------

  ctx.save();

  ctx.translate(topRightEndX, topRightEndY);
  ctx.rotate(Math.PI / 4);

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1,
    time
  );

  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1,
    time
  );
  ctx.stroke();

  ctx.translate(40, -40);
  ctx.rotate(Math.PI / 4);

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1,
    time
  );

  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1,
    time
  );
  ctx.stroke();

  ctx.translate(-40, -40);
  ctx.rotate(Math.PI / -4);

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1,
    time
  );
  
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1,
    time
  );
  ctx.stroke();

  ctx.translate(-40, -40);
  ctx.rotate(Math.PI / -4);

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1,
    time
  );
  
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1.5,
    time
  );
  ctx.stroke();

  ctx.translate(-40, -40);
  ctx.rotate(Math.PI / -4);

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1.5,
    time
  );
  
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1.5,
    time
  );
  ctx.stroke();

  ctx.translate(-40, -40);
  ctx.rotate(Math.PI / -4);

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1.5,
    time
  );
  
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1.5,
    time
  );
  ctx.stroke();

  ctx.translate(-40, -40);
  ctx.rotate(Math.PI / -4);

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1,
    time
  );
  
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1,
    time
  );
  ctx.stroke();

  ctx.restore();
  

  // ramas finales extremo derecho
  ctx.beginPath();

  ctx.moveTo(rightSideX, rightSideY);
  ctx.lineTo(rightSideX + leaf, rightSideY - leaf);
  glowLine(
    rightSideX, rightSideY,
    rightSideX + leaf, rightSideY - leaf,
    2.5,
    time
  );

  ctx.moveTo(rightSideX, rightSideY);
  ctx.lineTo(rightSideX + leaf, rightSideY + leaf);
  glowLine(
    rightSideX, rightSideY,
    rightSideX + leaf, rightSideY + leaf,
    2.5,
    time
  );

  ctx.stroke();

  const leaf2Right = leaf * 0.7;
  

  // ===== RAMA SUPERIOR DERECHA =====
  ctx.save();
  ctx.translate(rightSideX + leaf, rightSideY - leaf);
  ctx.rotate(Math.PI / 4); // gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  ctx.stroke();
  //V HORIZONTAL 01//
  ctx.translate(40, -40);
  ctx.rotate(Math.PI / 4); // gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1,
    time
  );
  ctx.stroke();
  //V HORIZONTAL 01.1//
  ctx.translate(40, -40);
  ctx.rotate(Math.PI / 4); // gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  ctx.stroke();
  //V HORIZONTAL 01.2//
  ctx.translate(64, -64);
  ctx.rotate(Math.PI / 30); // gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1,
    time
  );
  ctx.stroke();
  //V HORIZONTAL 01.2.1//
  ctx.translate(40, -40);
  ctx.rotate(Math.PI / 4); // gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1.5,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1.5,
    time
  );
  ctx.stroke();
  //V HORIZONTAL 01.2.1//
  ctx.translate(40, -40);
  ctx.rotate(Math.PI / 4); // gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1.5,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1.5,
    time
  );
  ctx.stroke();
  //V HORIZONTAL 01.2.2//
  ctx.translate(40, -40);
  ctx.rotate(Math.PI / 4); // gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1.5,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1.5,
    time
  );
  ctx.stroke();
  //V HORIZONTAL 01.2.2//
  ctx.translate(40, -40);
  ctx.rotate(Math.PI / 4); // gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, -leaf2);
  glowLine(
    0, 0,
    leaf2, -leaf2,
    1.5,
    time
  );  
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, -leaf2);
  glowLine(
    0, 0,
    -leaf2, -leaf2,
    1.5,
    time
  );
  ctx.stroke();


  ctx.restore();

  
  // ===== RAMA INFERIOR DERECHA =====
  ctx.translate(rightSideX + leaf, rightSideY + leaf);
  ctx.rotate(-Math.PI / 4); // gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, leaf2);
  glowLine(
    0, 0,
    -leaf2, leaf2,
    2,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, leaf2);
  ctx.stroke();
  //V VERTICAL 01//
  ctx.translate(40, 40); //x//y-subir y baja//
  ctx.rotate(-Math.PI / 4); // gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, leaf2);
  glowLine(
    0, 0,
    -leaf2, leaf2,
    2,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, leaf2);
  glowLine(
    0, 0,
    leaf2, leaf2,
    2,
    time
  );
  ctx.stroke();
    //V VERTICAL 01.2//
  ctx.translate(40, 40); //x//y-subir y baja//
  ctx.rotate(-Math.PI / -4); // gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, leaf2);
  glowLine(
    0, 0,
    -leaf2, leaf2,
    2,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, leaf2);
  glowLine(
    0, 0,
    leaf2, leaf2,
    2,
    time
  );
  ctx.stroke();
    //V VERTICAL 01.2.1//
  ctx.translate(40, 40); //x//y-subir y baja//
  ctx.rotate(-Math.PI / 4); // gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, leaf2);
  glowLine(
    0, 0,
    -leaf2, leaf2,
    2,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, leaf2);
  glowLine(
    0, 0,
    leaf2, leaf2,
    2,
    time
  );
  ctx.stroke();
  
  //V VERTICAL 01.1//
  ctx.translate(40, 40); //x//y-subir y baja//
  ctx.rotate(-Math.PI / 4); // gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, leaf2);
  glowLine(
    0, 0,
    -leaf2, leaf2,
    2,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, leaf2);
  glowLine(
    0, 0,
    leaf2, leaf2,
    2,
    time
  );
  ctx.stroke();
    //V VERTICAL 01.1.2//
  ctx.translate(40, 40); //x//y-subir y baja//
  ctx.rotate(-Math.PI / 4); // gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, leaf2);
  glowLine(
    0, 0,
    -leaf2, leaf2,
    2,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, leaf2);
  glowLine(
    0, 0,
    leaf2, leaf2,
    2,
    time
  );
  ctx.stroke();
    //V VERTICAL 01.1.3//
  ctx.translate(40, 40); //x//y-subir y baja//
  ctx.rotate(-Math.PI / 4); // gira 30°

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-leaf2, leaf2);
  glowLine(
    0, 0,
    -leaf2, leaf2,
    2,
    time
  );
  ctx.moveTo(0, 0);
  ctx.lineTo(leaf2, leaf2);
  glowLine(
    0, 0,
    leaf2, leaf2,
    2,
    time
  );
  ctx.stroke();
  ctx.restore();
  // =====================
  // CÍRCULO INTERACTIVO DERECHO
  // =====================
  ctx.save();

  const circle = {
    x: w - 600,
    y: h * 0.4,
    r: 150
  };


  // =====================
  // HOVER INDEXACIÓN
  // =====================

  const dx = mouse.x - circle.x;
  const dy = mouse.y - circle.y;

  const hoverIndexacion =
    dx * dx + dy * dy <
    circle.r * circle.r;
  if (hoverIndexacion) {

    const panelW = 380;
    const panelH = 220;

    const panelX = w - 380;
    const panelY = 120;
    

    // -------------------
    // valores animados
    // -------------------

    const energyPhase =
      (Math.sin(time * 1.4) + 1) * 0.5;

    const wh =
      0.01 + energyPhase * (0.20 - 0.01);

    const power =
      200 + energyPhase * (800 - 200);

    // -------------------
    // linea
    // -------------------

    ctx.beginPath();

    ctx.moveTo(
      mouse.x,
      mouse.y
    );

    ctx.lineTo(
      panelX,
      panelY + panelH * 0.5
    );

    ctx.strokeStyle =
      "rgba(255,255,255,0.7)";

    ctx.lineWidth = 1;

    ctx.stroke();

    // -------------------
    // cursor cuadrado
    // -------------------

    ctx.strokeStyle = "#fff";

    ctx.strokeRect(
      mouse.x - 8,
      mouse.y - 8,
      16,
      16
    );

    ctx.font = "14px SpaceGrotesk";
    ctx.fillStyle = "#fff";

    ctx.fillText(
      "INDEXACIÓN",
      mouse.x - 38,
      mouse.y - 18
    );

    // -------------------
    // panel
    // -------------------

    ctx.fillStyle =
      "rgba(0,0,0,0.92)";

    ctx.fillRect(
      panelX,
      panelY,
      panelW,
      panelH
    );

    ctx.strokeStyle = "#fff";

    ctx.strokeRect(
      panelX,
      panelY,
      panelW,
      panelH
    );

    // -------------------
    // esquinas energéticas
    // -------------------
    
    ctx.font = "13px SpaceGrotesk";
    ctx.fillStyle = "#fff";

    // superior izquierda
    ctx.fillText(
      `${wh.toFixed(2)}Wh`,
      panelX + 10,
      panelY - 10
    );

    // superior derecha
    ctx.fillText(
      `${power.toFixed(0)}W`,
      panelX + panelW - 70,
      panelY - 10
    );

    // inferior izquierda
    ctx.fillText(
      `${wh.toFixed(2)}Wh`,
      panelX + 10,
      panelY + panelH + 20
    );

    // inferior derecha
    ctx.fillText(
      `${power.toFixed(0)}W`,
      panelX + panelW - 70,
      panelY + panelH + 20
    );


    // -------------------
    // efecto escritura
    // -------------------

    const indexText = [
      "Se registra información como:",
      "- ID archivo",
      "- fecha",
      "- usuario",
      "- tamaño",
      "- ubicación física",
      "- tipo MIME",
      "- checksum",
      "Todo esto se guarda en bases de datos distribuidas."
    ].join("\n");

    if (!wasHoverIndexacion) {
      hoverIndexacionStart = performance.now();
      wasHoverIndexacion = true;
    }

    const elapsed =
      (performance.now() - hoverIndexacionStart) / 1000;

    const chars = Math.min(
      indexText.length,
      Math.floor(elapsed * 35)
    );

    const visible =
      indexText.slice(0, chars);

    const lines =
      visible.split("\n");

    ctx.font = "14px SpaceGrotesk";

    lines.forEach((line, i) => {

      ctx.fillText(
        line,
        panelX + 20,
        panelY + 40 + i * 20
      );

    });
    ctx.restore();

  }

  // =====================
  // CÍRCULO INTERACTIVO IZQUIERDO
  // =====================

  const circleLeft = {
    x: 600,
    y: h * 0.4,
    r: 150
  };

  // =====================
  // HOVER
  // =====================

  const dxLeft = mouse.x - circleLeft.x;
  const dyLeft = mouse.y - circleLeft.y;

  const hoverLeft =
    dxLeft * dxLeft + dyLeft * dyLeft <
    circleLeft.r * circleLeft.r;

  if (hoverLeft) {

    const panelW = 380;
    const panelH = 220;

    const panelX = 300;
    const panelY = 600;

    // -------------------
    // valores animados
    // -------------------

    const energyPhase =
      (Math.sin(time * 1.4) + 1) * 0.5;

    const wh =
      0.01 + energyPhase * (0.02 - 0.01);

    const power =
      200 + energyPhase * (600 - 200);

    // -------------------
    // línea
    // -------------------

    ctx.beginPath();

    ctx.moveTo(
      mouse.x,
      mouse.y
    );

    ctx.lineTo(
      panelX + panelW,
      panelY + panelH * 0.5
    );

    ctx.strokeStyle =
      "rgba(255,255,255,0.7)";

    ctx.lineWidth = 1;
    ctx.stroke();

    // -------------------
    // cursor cuadrado
    // -------------------

    ctx.strokeStyle = "#fff";

    ctx.strokeRect(
      mouse.x - 8,
      mouse.y - 8,
      16,
      16
    );

    ctx.font = "14px SpaceGrotesk";
    ctx.fillStyle = "#fff";

    ctx.fillText(
      "REPLICACIÓN",
      mouse.x - 50,
      mouse.y - 18
    );

    // -------------------
    // panel
    // -------------------

    ctx.fillStyle =
      "rgba(0,0,0,0.92)";

    ctx.fillRect(
      panelX,
      panelY,
      panelW,
      panelH
    );

    ctx.strokeStyle = "#fff";

    ctx.strokeRect(
      panelX,
      panelY,
      panelW,
      panelH
    );

    // -------------------
    // esquinas energéticas
    // -------------------

    ctx.font = "13px SpaceGrotesk";
    ctx.fillStyle = "#fff";

    ctx.fillText(
      `${wh.toFixed(2)}Wh`,
      panelX + 10,
      panelY - 10
    );

    ctx.fillText(
      `${power.toFixed(0)}W`,
      panelX + panelW - 70,
      panelY - 10
    );

    ctx.fillText(
      `${wh.toFixed(2)}Wh`,
      panelX + 10,
     panelY + panelH + 20
    );

    ctx.fillText(
      `${power.toFixed(0)}W`,
      panelX + panelW - 70,
      panelY + panelH + 20
    );

    // -------------------
    // efecto escritura
    // -------------------

    const processText = [
      "Los datos se replican:",
      "- copia 1 creada",
      "- copia 2 creada",
      "- copia 3 creada",
      "- distribución entre nodos",
      "- verificación checksum",
      "- preparación para búsqueda",
      "La información queda protegida ante fallos."
    ].join("\n");

    const chars =
      Math.min(
        processText.length,
        Math.floor(time * 35)
      );

    const visible =
      processText.slice(0, chars);

    const lines =
      visible.split("\n");

    ctx.font = "14px SpaceGrotesk";

    lines.forEach((line, i) => {

      ctx.fillText(
        line,
        panelX + 20,
        panelY + 40 + i * 20
      );

    });

  }

  ctx.restore();
}
function glowLine(x1, y1, x2, y2, phase, time){

  const pulse =
    0.25 +
    0.75 *
    Math.abs(
      Math.sin(time * 3 + phase)
    );

  ctx.save();

  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);

  ctx.strokeStyle =
    `rgba(255,0,0,${pulse})`;

  ctx.lineWidth =
    2 + pulse * 4;

  ctx.shadowBlur =
    30 + pulse * 30;

  ctx.shadowColor =
    "#ff009d";

  ctx.stroke();

  ctx.restore();
}

///PANEL PRINCIPAL DE LOS BOTONES///
function drawTopLeftFrame() {
  const frameX = 15;
  const frameY = 22;
  const frameWidth = 170;
  const frameHeight = 200;

  ctx.save();

  // MARCO PRINCIPAL //
  ctx.strokeStyle = scene === "zigomorfa" ? "rgba(0, 255, 183, 0.9)" : "rgba(0, 255, 183, 0.9)";
  ctx.lineWidth = 1;
  ctx.shadowBlur = scene === "zigomorfa" ? 20 : 0;
  ctx.shadowColor = "rgba(0, 255, 183, 0.9)";

  // ESQUINAS TÉCNICAS //
  const corner = 10;

  ctx.beginPath();

  // superior izquierda
  ctx.moveTo(frameX, frameY + corner);
  ctx.lineTo(frameX, frameY);
  ctx.lineTo(frameX + corner, frameY);

  // superior derecha
  ctx.moveTo(frameX + frameWidth - corner, frameY);
  ctx.lineTo(frameX + frameWidth, frameY);
  ctx.lineTo(frameX + frameWidth, frameY + corner);

  // inferior izquierda
  ctx.moveTo(frameX, frameY + frameHeight - corner);
  ctx.lineTo(frameX, frameY + frameHeight);
  ctx.lineTo(frameX + corner, frameY + frameHeight);

  // inferior derecha
  ctx.moveTo(frameX + frameWidth - corner, frameY + frameHeight);
  ctx.lineTo(frameX + frameWidth, frameY + frameHeight);
  ctx.lineTo(frameX + frameWidth, frameY + frameHeight - corner);

  ctx.stroke();
  ctx.restore();
}

function drawIntersectionFlash(time) {
  const zigOffsetY = -80;
  const bottomOffsetY = 260;
  const y = cy + zigOffsetY + bottomOffsetY - 159;

  // centros de los círculos
  const leftX = cx - 57;
  const rightX = cx + 57;
  const radius = 90;

  // PARPADEO ELÉCTRICO //
  const pulse = Math.pow(Math.sin(time * 30) * 0.5 + 0.5, 23);

  // pequeños cortes aleatorios
  const flicker = Math.random() > 0.93 ? 0 : 4;
  const intensity = pulse * flicker;

  if (intensity < 0.5) return;

  ctx.save();
  // CREAR INTERSECCIÓN //
  ctx.beginPath();
  // círculo izquierdo
  ctx.arc(leftX, y, radius, 0, Math.PI * 2);
  // recortar usando el derecho
  ctx.clip();
  ctx.beginPath();
  ctx.arc(rightX, y, radius, 0, Math.PI * 2);

  // GLOW ELÉCTRICO //
  const gradient = ctx.createRadialGradient(cx, y, 5, cx, y, 70);

  gradient.addColorStop(0, `rgba(255,255,255,${0.95 * intensity})`);
  gradient.addColorStop(0.25, `rgba(180,220,255,${0.8 * intensity})`);
  gradient.addColorStop(0.6, `rgba(120,180,255,${0.35 * intensity})`);
  gradient.addColorStop(1, `rgba(120,180,255,0)`);

  ctx.fillStyle = gradient;
  ctx.shadowBlur = 60 * intensity;
  ctx.shadowColor = `rgba(120,180,255,1)`;

  ctx.fill();
  ctx.restore();
}

function drawUI() {
  ctx.save();
  ctx.font = '20px SpaceGrotesk';
  ctx.fillStyle = scene === "zigomorfa" ? "#00ffb3" : "white";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.shadowBlur = scene === "zigomorfa" ? 15 : 0;
  ctx.shadowColor = "#00ffb3";
  ///celdas//
  const textWidth = ctx.measureText(ui.text).width;
  ctx.strokeStyle = "rgba(0, 255, 183, 0.9)";
  ctx.lineWidth = 1;
  ctx.strokeRect(
    ui.x - 4,
    ui.y - 4,
    textWidth + 8,
    28
  );
  ctx.fillText(ui.text, ui.x, ui.y);

  ui.width = ctx.measureText(ui.text).width;
  ui.height = 20;

  ctx.restore();
}

function drawUIRadial() {
  ctx.save();
  ctx.font = '20px SpaceGrotesk';
  ctx.fillStyle = scene === "radial" ? "#00ffb3" : "white";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.shadowBlur = scene === "radial" ? 15 : 0;
  ctx.shadowColor = "#00ffb3";
  ///celdas///
  const textWidth = ctx.measureText(uiRadial.text).width;
  ctx.strokeStyle = "rgba(0, 255, 183, 0.9)";
  ctx.lineWidth = 1;
  ctx.strokeRect(
    uiRadial.x - 4,
    uiRadial.y - 4,
    textWidth + 8,
    28
  );
  ctx.fillText(uiRadial.text, uiRadial.x, uiRadial.y);

  uiRadial.width = ctx.measureText(uiRadial.text).width;
  uiRadial.height = 20;

  ctx.restore();
}

function drawUIPhyllotaxis() {
  ctx.save();
  ctx.font = '20px SpaceGrotesk';
  ctx.fillStyle = scene === "filotaxis" ? "#00ffb3" : "white";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.shadowBlur = scene === "filotaxis" ? 15 : 0;
  ctx.shadowColor = "#00ffb3";
  ///celdas///
  const textWidth = ctx.measureText(uiPhyllotaxis.text).width;
  ctx.strokeStyle = "rgba(0, 255, 183, 0.9)";
  ctx.lineWidth = 1;
  ctx.strokeRect(
    uiPhyllotaxis.x - 4,
    uiPhyllotaxis.y - 4,
    textWidth + 8,
    28
  );
  ctx.fillText(uiPhyllotaxis.text, uiPhyllotaxis.x, uiPhyllotaxis.y);

  uiPhyllotaxis.width = ctx.measureText(uiPhyllotaxis.text).width;
  uiPhyllotaxis.height = 20;

  ctx.restore();
}

function drawUIFractal() {
  ctx.save();
  ctx.font = '20px SpaceGrotesk';
  ctx.fillStyle = scene === "fractal" ? "#00ffb3" : "white";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.shadowBlur = scene === "fractal" ? 15 : 0;
  ctx.shadowColor = "#00ffb3";
  ///celdas///
  const textWidth = ctx.measureText(uiFractal.text).width;
  ctx.strokeStyle = "rgba(0, 255, 183, 0.9)";
  ctx.lineWidth = 1;
  ctx.strokeRect(
    uiFractal.x - 4,
    uiFractal.y - 4,
    textWidth + 8,
    28
  );
  ctx.fillText(uiFractal.text, uiFractal.x, uiFractal.y);

  uiFractal.width = ctx.measureText(uiFractal.text).width;
  uiFractal.height = 20;

  ctx.restore();
}

function isHover(ui, x, y) {
  return (
    x >= ui.x &&
    x <= ui.x + ui.width &&
    y >= ui.y &&
    y <= ui.y + ui.height
  );
}

// CÍRCULO EXTERIOR //
function drawCircle(radius) {
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.strokeStyle = "white";
  ctx.lineWidth = 0.25;
  ctx.stroke();
}

function startTyping(text) {
  typing.active = true;
  typing.text = text;
  typing.progress = 0;
}

function drawTyping() {
  if (!typing.active) return;

  const oldChar =
    Math.floor(typing.progress);

  if (typing.progress < typing.text.length) {
    typing.progress += typing.speed;
  }

  const newChar =
    Math.floor(typing.progress);

  if (newChar > oldChar) {
    playTypeClick();   // ← AQUÍ
  }

  const visibleText =
    typing.text.substring(0, newChar);

  ctx.save();

  ctx.font = '15px SpaceGrotesk';
  ctx.fillStyle = "white";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  const lines = visibleText.split("\n");

  for (let i = 0; i < lines.length; i++) {
    ctx.fillText(
      lines[i],
      typing.x,
      typing.y + i * 18
    );
  }

  ctx.restore();
}

function updateTypingPosition() {
  const data = materialPanels[scene];
  if (!data) return;

  const x = 15;
  const y = - 50;
  const lineH = 30;

  const hPanel = 30 + data.lines.length * lineH;

  typing.x = x;
  typing.y = y + hPanel + 15; // justo debajo del panel
}

function drawSignalLabels() {

  for (let i = signalLabels.length - 1; i >= 0; i--) {

    const label = signalLabels[i];

    label.life--;

    if (label.life <= 0) {signalLabels.splice(i, 1); continue;}

    const alpha = label.life / label.maxLife;

    ctx.save();
    ctx.font = '13px SpaceGrotesk';
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.shadowBlur = 25;
    ctx.shadowColor = `rgba(120,180,255,${alpha})`;
    ctx.fillStyle = `rgba(180,220,255,${alpha})`;

    ctx.fillText(label.text, label.x, label.y);
    ctx.restore();
  }
}

// CÍRCULO MEDIANO //
function drawCircleMediano(radius) {
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.strokeStyle = "white";
  ctx.lineWidth = 0.25;
  ctx.stroke();
}

// Coordenadas polares //
function polar(radius, angle) {
  return {x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle)};
}

function ellipsePoint(centerX, centerY, radiusX, radiusY, rotation, angle) {
  const x = Math.cos(angle) * radiusX;
  const y = Math.sin(angle) * radiusY;
  return {
    x: centerX + x * Math.cos(rotation) - y * Math.sin(rotation),
    y: centerY + x * Math.sin(rotation) + y * Math.cos(rotation)
  };
}

function rotatePoint(x, y, angle) {
  return {
    x: x * Math.cos(angle) - y * Math.sin(angle),
    y: x * Math.sin(angle) + y * Math.cos(angle)
  };
}

const mirrorAngle = a => Math.PI - a;

// función de líneas luminosas //
function drawEnergyEllipse(centerX, centerY, radiusX, radiusY, rotation, time) {
  const segments = 120;
  for(let i = 0; i < segments; i++) {
    const t = i / segments;
    const a1 = t * Math.PI * 2 + time;
    const a2 = (t + 0.02) * Math.PI * 2 + time;
    const p1 = ellipsePoint(centerX, centerY, radiusX, radiusY, rotation, a1);
    const p2 = ellipsePoint(centerX, centerY, radiusX, radiusY, rotation, a2);

    const glow = Math.sin(t * 20 - time * 4) * 0.5 + 0.5;    // brillo pulsante
    const hue = 220 + glow * 40;     // color azul vivo

    ctx.strokeStyle = `rgba(0,120,255,${glow})`;
    ctx.lineWidth = 1 + glow * 2;
    ctx.shadowBlur = 30 * glow;
    ctx.shadowColor = "rgb(207, 0, 0)";

    ctx.beginPath();
    
    const noise =
        Math.sin(time * 3 + t * 40) * 3;

        p1.x += noise;
        p1.y += noise;
        p2.x += noise;
        p2.y += noise;

    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }
}

/// PNTÁGONO ///
function drawPentagon(radius) {

  ctx.beginPath();

  for(let i = 0; i < 5; i++) {
    const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
    const p = polar(radius, angle);

    if(i === 0) {ctx.moveTo(p.x, p.y);} else {ctx.lineTo(p.x, p.y);}
  }

  ctx.closePath();
  ctx.strokeStyle = "white";
  ctx.lineWidth = 0.25;
  ctx.stroke();
}

/// PNTÁGONO pequeño ///
function drawPentagonsmall(radius, time) {
  const pulse = sparkPulse(time, 10, 10);

  pentagonVertices = [];

  const points = [];

  // GENERAR VÉRTICES //
  for (let i = 0; i < 5; i++) {
    const rotation = 0.4;
    const angle = (Math.PI * 2 / 5) * i - Math.PI / 2 + rotation;
    const p = polar(radius, angle);

    pentagonVertices.push(p);
    points.push(p);
  }

  // cerrar forma
  points.push(points[0]);

  ctx.save();
  ctx.strokeStyle = `rgba(207, 0, 0,${0.12 + pulse})`;
  ctx.lineWidth = 0.6 + pulse * 1.8;
  ctx.shadowBlur = pulse * 35;
  ctx.shadowColor = `rgba(207, 0, 0,${pulse})`;

  ctx.restore();

  ctx.save();

  ctx.strokeStyle = `rgba(255,255,255,${0.12 + pulse})`;
  ctx.lineWidth = 0.6 + pulse * 1.8;
  ctx.shadowBlur = pulse * 35;
  ctx.shadowColor = `rgba(255,255,255,${pulse})`;

  ctx.beginPath();

  ctx.moveTo(points[0].x, points[0].y);

  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }

  ctx.closePath();
  ctx.stroke();

  ctx.restore();
}

/// PNTÁGONO más pequeño ///
function drawPentagonsmaller(radius, time) {

  const pulse = sparkPulse(time, 7, 14); // más rápido y más “flash”

  ctx.beginPath();

  for (let i = 0; i < 5; i++) {
    const rotation = 0.95;
    const angle = (Math.PI * 2 / 5) * i - Math.PI / 2 + rotation;
    const p = polar(radius, angle);

    if (i === 0) {ctx.moveTo(p.x, p.y);} else {ctx.lineTo(p.x, p.y);}
  }

  ctx.closePath();

  ctx.strokeStyle = `rgba(255,255,255,${0.05 + pulse})`;
  ctx.lineWidth = 0.4 + pulse * 2.2;
  ctx.shadowBlur = pulse * 40;
  ctx.shadowColor = `rgba(255,255,255,${pulse})`;

  ctx.stroke();
}

/// PULSOS EN LOS PENTÁGONOS ///
function sparkPulse(time, speed = 10, sharpness = 10) {
  return Math.pow(Math.sin(time * speed + Math.random() * 0.3) * 0.5 + 0.5, sharpness);
}

/// LÍNEAS RADIALES ///
function drawRadials(radius) {
  for(let i = 0; i < 5; i++) {
    const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
    const p = polar(radius, angle);

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(p.x, p.y);

    ctx.strokeStyle = "white";
    ctx.lineWidth = 0.25;

    ctx.stroke();
  }
}

/// 5 CÍRCULOS ORBITALES ///
function drawOrbitalCircles(radius) {
  for(let i = 0; i < 5; i++) {
    const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
    // posición del círculo
    const p = polar(radius * 0.55, angle);

    ctx.beginPath();
    ctx.arc(p.x, p.y, radius * 0.45, 0, Math.PI * 2);

    ctx.strokeStyle = "white";
    ctx.lineWidth = 0.25;

    ctx.stroke();
  }
}

/// elipses orbitales ///
function drawOrbitalEllipses(orbitRadius, ellipseSize, scaleX, scaleY) {
  const orbitRotation = 0.6;
  for (let i = 0; i < 5; i++) {
    const globalShift = -0.1;
    const angle =
      (Math.PI * 2 / 5) * i -
      Math.PI / 2 +
      orbitRotation +
      globalShift;

    const p = polar(orbitRadius, angle);

    // DIBUJO DE ELIPSE //
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(angle + ellipseOffset);
    ctx.scale(scaleX, scaleY);
    ctx.beginPath();
    ctx.arc(0, 0, ellipseSize, 0, Math.PI * 2);

    ctx.strokeStyle = "white";
    ctx.lineWidth = 0.25;

    ctx.stroke();
    ctx.restore();

    // LUZ GIRATORIA MORADA SOLO EN LAS PEQUEÑAS //
    if (orbitRadius === 20) {

        drawMiniOrbitLight(
            p.x,
            p.y,
            ellipseSize * scaleX,
            ellipseSize * scaleY,
            angle + ellipseOffset,
            time,
            300
        );
     }
  }
}

///ORBITALES PEQUEÑAS RADIAL///
function drawMiniOrbitLight(centerX, centerY, radiusX, radiusY, rotation, time, colorHue) {
  // velocidad
  const speed = 10;
  const angle = time * speed;

  // punto principal
  const p = ellipsePoint(centerX, centerY, radiusX, radiusY, rotation, angle);

  // COLA MÁS LARGA //
  const tailLength = 120;

  for(let i = 0; i < tailLength; i++) {

    // separación suave
    const tailAngle = angle - i * 0.035;
    const tail = ellipsePoint(centerX, centerY, radiusX, radiusY, rotation, tailAngle);
    const alpha = 1 - i / tailLength;

    ctx.beginPath();
    ctx.arc(tail.x, tail.y, 4 * alpha, 0, Math.PI * 2);

    ctx.fillStyle = `rgba(255, 0, 0,${alpha * 0.8})`;    
    ctx.shadowBlur = 35 * alpha;
    ctx.shadowColor = "rgb(255, 0, 0)";
    ctx.fill();
  }

  // NÚCLEO BRILLANTE //
  ctx.beginPath();
  ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);

  ctx.fillStyle = "rgb(255, 0, 0)";  
  ctx.shadowBlur = 70;
  ctx.shadowColor = "rgb(255, 0, 0)";
  ctx.fill();
}

///luces giratorias de los circulos///
function drawMirrorOrbitLight({centerX, centerY, radius, phase, mirror = 1, hue = 30, tailLength = 90, coreSize = 4}) {
  const angle = phase * mirror;

  // COLA //
  for (let i = 0; i < tailLength; i++) {

    const t = i / tailLength;
    const tailAngle = angle - (i * 0.045 * mirror);

    const x = centerX + Math.cos(tailAngle) * radius;
    const y = centerY + Math.sin(tailAngle) * radius;

    const alpha = 1 - t;
    const size = coreSize * alpha;

    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);

    ctx.fillStyle = `hsla(${hue},100%,60%,${alpha})`;
    ctx.shadowBlur = 45 * alpha;
    ctx.shadowColor = `hsla(${hue},100%,60%,1)`;

    ctx.fill();
  }

  // NÚCLEO //
  const coreX = centerX + Math.cos(angle) * radius;
  const coreY = centerY + Math.sin(angle) * radius;

  ctx.beginPath();
  ctx.arc(coreX, coreY, coreSize, 0, Math.PI * 2);

  ctx.fillStyle = `hsla(${hue},100%,60%,1)`;
  ctx.shadowBlur = 45;
  ctx.shadowColor = `hsla(${hue},100%,60%,1)`;

  ctx.fill();
}

function drawPulseArcLight(centerX, centerY, radius, time, options = {}) {
  const {
    hue = 30,
    startAngle = -Math.PI * 0.7,
    arcLength = Math.PI * 1.6,
    blinkSpeed = 2.2,
    trailSegments = 80,
    direction = 1
  } = options;

  // CICLO SINCRONIZADO //
  const cycle = (time * 2.2) % 1;
  const blink = Math.sin(cycle * Math.PI);  // brillo sincronizado
  const progress = cycle;   // recorrido REAL
  const justTriggered = cycle < 0.02; // trigger cuando empieza
  const travel = arcLength * progress; // recorrido parcial del arco

  // TRAZO LUMINOSO //
  for (let i = 0; i < trailSegments; i++) {
    const t = i / trailSegments;
    // cola hacia atrás
    const offset = t * Math.PI * 0.50;
    const angle = startAngle + travel * direction - offset * direction;

    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;

    const alpha = (1 - t) * blink;
    const size = 4 * (1 - t);

    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);

    ctx.fillStyle = `hsla(${hue},100%,60%,${alpha})`;
    ctx.shadowBlur = 40 * alpha;
    ctx.shadowColor = `hsla(${hue},100%,60%,1)`;

    ctx.fill();
  }

  // PUNTO NÚCLEO //
  const coreAngle = startAngle + travel * direction;
  const coreX = centerX + Math.cos(coreAngle) * radius;
  const coreY = centerY + Math.sin(coreAngle) * radius;

  ctx.beginPath();
  ctx.arc(coreX, coreY, 5, 0, Math.PI * 2);

  ctx.fillStyle = `hsla(${hue},100%,85%,1)`;
  ctx.shadowBlur = 60;
  ctx.shadowColor = `hsla(${hue},100%,75%,1)`;

  ctx.fill();
}

function drawRouterLabel(time) {

  // posición del círculo pequeño derecho
  const x = cx + 40;
  const y = cy - 90 + 15;
  const pulse = Math.sin(time * 7) * 0.5 + 0.5; // parpadeo suave
  const glow = 3 + pulse * 50; // brillo variable
  const alpha = 0.4 + pulse * 0.6; // opacidad variable

  ctx.save();

  ctx.font = '13px SpaceGrotesk';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowBlur = glow;   // glow azul
  ctx.shadowColor = `rgba(120,180,255,${alpha})`;
  ctx.fillStyle = `rgba(255,180,240,${alpha})`; // color texto

  const scale = 1 + pulse * 0.04;   // pequeño “latido” de escala

  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillText("router", 0, 0);
  ctx.restore();
}

function drawAntenaLabel(time) {

  // posición del círculo pequeño izquierdo
  const x = cx - 40;
  const y = cy - 90 + 15;
  const pulse = Math.sin(time * 7 + 1.5) * 0.5 + 0.5;    // parpadeo suave
  const glow = 3 + pulse * 50;    // brillo variable
  const alpha = 0.4 + pulse * 0.6;    // opacidad variable

  ctx.save();

  ctx.font = '13px SpaceGrotesk';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowBlur = glow;   // glow rosado/magenta
  ctx.shadowColor = `rgba(255,120,220,${alpha})`;
  ctx.fillStyle = `rgba(255,180,240,${alpha})`;    // color texto

  const scale = 1 + pulse * 0.04;    // pequeño “latido” de escala

  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillText("antena", 0, 0);
  ctx.restore();
}

// Funcion 1 // puntos sobre una curva//
function orbitPoint(radius, angle) {
  return {
    x: cx + Math.cos(angle) * radius,
    y: cy + Math.sin(angle) * radius
  };
}

// Funcion 2 // Dibujar una línea animada siguiendo la curva //
function drawEnergyOrbit(radius, time) {

  const segments = 120;

  for(let i = 0; i < segments; i++) {

    const t = i / segments;     // posición normalizada
    // movimiento
    const a1 = t * Math.PI * 2 + time;
    const a2 = (t + 0.01) * Math.PI * 2 + time;
    const p1 = orbitPoint(radius, a1);
    const p2 = orbitPoint(radius, a2);
    const glow = Math.sin(t * Math.PI * 6 - time * 4) * 0.5 + 0.5; // intensidad

    ctx.strokeStyle = `rgba(255, 0, 85,${glow})`;
    ctx.lineWidth = 1 + glow * 3;
    ctx.shadowBlur = 20 * glow;
    ctx.shadowColor = "rgb(255, 0, 85)";

    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }
}

/// ONDA EN ARCO PARCIAL ///ZIGOMORFA///
function drawArcWave(centerX, centerY, radius, startAngle, endAngle, time, hue = 30, direction = 1) {
  ctx.save();
  const segments = 220;
  for (let i = 0; i < segments; i++) {
    const t1 = i / segments;
    const t2 = (i + 1) / segments;

    const a1 = startAngle + (endAngle - startAngle) * t1;
    const a2 = startAngle + (endAngle - startAngle) * t2;

    // MISMO FLUJO QUE RADIAL //
    const noise1 = Math.sin(direction * time * 5 + t1 * 30) * 3;
    const noise2 = Math.sin(direction * time * 5 + t2 * 30) * 3;

    const r1 = radius + noise1;
    const r2 = radius + noise2;

    const x1 = centerX + Math.cos(a1) * r1;
    const y1 = centerY + Math.sin(a1) * r1;
    const x2 = centerX + Math.cos(a2) * r2;
    const y2 = centerY + Math.sin(a2) * r2;

    // GLOW RADIAL //
    const glow = Math.sin(t1 * 40 + time * 15) * 0.5 + 0.6;
    const dynamicHue = 25 * (1 - t1);

    ctx.strokeStyle = `hsla(${dynamicHue},100%,60%,${glow})`;
    ctx.lineWidth = 1 + glow * 4;
    ctx.shadowBlur = 50 * glow;
    ctx.shadowColor = `hsla(${dynamicHue},100%,60%,1)`;

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  ctx.restore();
}

// Funcion 3 // Dibujar una línea energética sobre una curva //
function getQuadraticPoint(p0, p1, p2, t) {
  return {
    x: (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * p1.x + t * t * p2.x,
    y: (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * p1.y + t * t * p2.y
  };
}

///ONDAS MÁS LARGAS DE RADIAL///
function drawFlowLine(rotation, time) {
  // CURVA BASE (coordenadas locales)
  const startLocal = {x: 0, y: -300};
  const controlLocal = {x: -240, y: -130};
  const endLocal = {x: -10, y: -20};

  // ROTAR TODOS LOS PUNTOS
  const startRot = rotatePoint(startLocal.x, startLocal.y, rotation);
  const controlRot = rotatePoint(controlLocal.x, controlLocal.y, rotation);
  const endRot = rotatePoint(endLocal.x, endLocal.y, rotation);

  // PASAR A COORDENADAS GLOBALES
  const start = {x: cx + startRot.x,y: cy + startRot.y};
  const control = {x: cx + controlRot.x, y: cy + controlRot.y};
  const end = {x: cx + endRot.x, y: cy + endRot.y};

  // GUÍA SUAVE
  ctx.beginPath();
  ctx.moveTo(start.x, start.y);
  ctx.quadraticCurveTo(control.x, control.y, end.x, end.y);

  ctx.strokeStyle = "rgba(255,255,255,0.05)";
  ctx.lineWidth = 1;

  ctx.stroke();

  // ENERGÍA
  const segments = 100;

  for(let i = 0; i < segments; i++) {
    const t = ((i / segments) + time * 0.12) % 1;
    const t2 = (t + 0.015) % 1;

    const p1 = getQuadraticPoint(start, control, end, t);
    const p2 = getQuadraticPoint(start, control, end, t2);

    const glow = Math.sin(i * 0.3 - time * 8) * 0.5 + 0.5;
    const hue = 30 - (t * 20); // 30 (naranja) → 0 (rojo)

    ctx.strokeStyle = `hsla(${hue},100%,50%,${glow})`;
    ctx.lineWidth = 1 + glow * 4;
    ctx.shadowBlur = 30 * glow;
    ctx.shadowColor = `hsla(${hue},100%,50%,1)`;

    const noise = Math.sin(time * 5 + t * 40) * 2;

    ctx.beginPath();
    ctx.moveTo(p1.x + noise, p1.y + noise);
    ctx.lineTo(p2.x + noise, p2.y + noise);
    ctx.stroke();
  }
}

///ONDAS CORDAS DE RADIAL///
function drawInnerFlow(rotation, time) {
  // CURVA ORIGINAL (LOCAL) //
  const startLocal = {x: -110, y: -180};
  const controlLocal = {x: -190, y: -10};
  const endLocal = {x: -80, y: -5};

  // ROTACIÓN //
  const startRot = rotatePoint(startLocal.x, startLocal.y, rotation);
  const controlRot = rotatePoint(controlLocal.x, controlLocal.y, rotation);
  const endRot = rotatePoint(endLocal.x, endLocal.y, rotation);

  // POSICIÓN GLOBAL //
  const start = {x: cx + startRot.x, y: cy + startRot.y};
  const control = {x: cx + controlRot.x, y: cy + controlRot.y};
  const end = {x: cx + endRot.x, y: cy + endRot.y};

  // EFECTO LUMINOSO //
  const segments = 100;

  for(let i = 0; i < segments; i++) {
    const t = ((i / segments) + time * 0.12) % 1;
    const t2 = (t + 0.015) % 1;

    const p1 = getQuadraticPoint(start, control, end, t);
    const p2 = getQuadraticPoint(start, control, end, t2);

    const glow = Math.sin(i * 0.3 - time * 8) * 0.5 + 0.5;
    const hue = 350 - (t * 15); // 30 (naranja) → 0 (rojo)


    ctx.strokeStyle = `hsla(${hue},100%,50%,${glow})`;
    ctx.lineWidth = 1 + glow * 4;
    ctx.shadowBlur = 30 * glow;
    ctx.shadowColor = `hsla(${hue},100%,50%,1)`;

    const noise = Math.sin(time * 5 + t * 40) * 2;

    ctx.beginPath();
    ctx.moveTo(p1.x + noise, p1.y + noise);
    ctx.lineTo(p2.x + noise, p2.y + noise);
    ctx.stroke();
  }
}

/// PANEL FIJO SUPERIOR DERECHA (MODULAR) ///
function drawInfoPanel() {

  if (!hoverWave) {
    infoPanel.progress = 0;
    infoPanel.typed = "";
    return;
  }

  infoPanel.x = w - infoPanel.width - 40;
  infoPanel.y = 40;

  // typing
  updateTypingWithSound(infoPanel);

  const x = infoPanel.x;
  const y = infoPanel.y;

  ctx.save();

  /// =========================
  /// 1. FONDO
  /// =========================
  ctx.shadowBlur = 0;
  ctx.fillStyle = "rgba(0,0,0,0.9)";
  ctx.fillRect(x, y, infoPanel.width, infoPanel.height);

  /// =========================
  /// 2. MARCO SUPERIOR (SOLO BORDE)
  /// =========================
  ctx.shadowBlur = 0; // 👈 sin glow aquí (IMPORTANTE)
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 1;

  ctx.strokeRect(
    x,
    y,
    infoPanel.width,
    infoPanel.height
  );

  /// =========================
  /// 3. TEXTO SUPERIOR (BLOQUE)
  /// =========================
  ctx.shadowBlur = 50;
  ctx.shadowColor = "rgb(255, 255, 255)";
  ctx.fillStyle = "rgb(255, 255, 255)";
  ctx.font = "15px SpaceGrotesk";
  ctx.textBaseline = "top";

  const lines = infoPanel.typed.split("\n");

  const textX = x + 18;
  const textY = y + 18;
  const lineH = 17;

  for (let i = 0; i < lines.length; i++) {

    /// cada línea es un “sub-bloque”
    ctx.fillText(
      lines[i],
      textX,
      textY + i * lineH
    );
  }

  /// =========================
  /// 4. RESET ESTILOS (IMPORTANTE)
  /// =========================
  ctx.shadowBlur = 0;
  ctx.shadowColor = "transparent";

  ctx.restore();
}

/// PANEL FIJO INFERIOR IZQUIERDO ///
function drawPentagonPanel() {

  if (!hoverPentagon) {pentagonPanel.progress = 0; pentagonPanel.typed = ""; return;}

  const panelX = 220;
  const panelY = h - pentagonPanel.height - 70;

  // typing progresivo
  updateTypingWithSound(pentagonPanel);


  ctx.save();

  // fondo negro
  ctx.fillStyle = "rgba(0,0,0,0.95)";
  ctx.fillRect(
    panelX,
    panelY,
    pentagonPanel.width + 140,
    pentagonPanel.height
  );

  // marco
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 1;
  ctx.strokeRect(
    panelX,
    panelY,
    pentagonPanel.width + 140,
    pentagonPanel.height
  );

  // texto
  ctx.font = '15px SpaceGrotesk';
  ctx.fillStyle = "rgb(255, 255, 255)";
  ctx.shadowBlur = 20;
  ctx.shadowColor = "rgb(255, 255, 255)";
  ctx.textBaseline = "top";

  const lines = pentagonPanel.typed.split("\n");

  for (let i = 0; i < lines.length; i++) {
    ctx.fillText(lines[i], panelX + 25, panelY + 37 + i * 17);
  }

  ctx.restore();
}

///PANEL INFO NUMEROS PENTAGONO MEDIANO///
function drawPentagonHoverStats() {

  if (!hoverPentagon) return;

  const statsX = mouse.x - 10;
  const statsY = mouse.y - 26;

  // OSCILACIÓN SUAVE //
  const t = Math.sin(time * 4.2) * 0.5 + 0.5;

  // interpolación
  pentagonEnergy.a = 0.05 + (0.5 - 0.05) * t;
  pentagonEnergy.b = 0.01 + (0.4 - 0.01) * t;

  const textA = `${pentagonEnergy.a.toFixed(2)} J`;
  const textB = `${pentagonEnergy.b.toFixed(2)} J`;

  ctx.save();

  ctx.font = '13px SpaceGrotesk';
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";
  // glow blanco/azulado
  ctx.shadowBlur = 20;
  ctx.shadowColor = "rgb(255, 255, 255)";
  ctx.fillStyle = "rgb(255, 255, 255)";

  // línea superior
  ctx.fillText(textB, statsX, statsY - 16);
  // línea inferior
  ctx.fillText(textA, statsX, statsY);

  ctx.restore();
}

///PANEL INFO NUMEROS CENTRO///
function drawCentralRadialHoverStats() {

  if (!hoverPentagonSmall) return;

  const statsX = mouse.x - 10;
  const statsY = mouse.y - 10;

  // OSCILACIÓN CONTINUA //
  const t = Math.sin(time * 2.2) * 0.5 + 0.5;

  // energía almacenamiento
  const storageKwh = 0.002 + (0.005 - 0.002) * t;

  // energía refrigeración
  const coolingKwh = 0.0005 + (0.002 - 0.0005) * t;
  const storageText = `${storageKwh.toFixed(3)} kWh`;
  const coolingText = `${coolingKwh.toFixed(4)} kWh`;

  ctx.save();

  ctx.font = '13px SpaceGrotesk';
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";
  ctx.shadowBlur = 20;
  ctx.shadowColor = "rgb(255, 255, 255)";
  ctx.fillStyle = "rgb(255, 255, 255)";

  // REFRIGERACIÓN //
  ctx.fillText(coolingText, statsX, statsY - 32);
  // ALMACENAMIENTO //
  ctx.fillText(storageText, statsX, statsY - 16);

  ctx.restore();
}

function drawPentagonHoverInterface() {

  if (!hoverPentagon) return;

  const cursorSize = 18;
  const panelX = 220;
  const panelY = h - pentagonPanel.height - 40;

  ctx.save();
  

  // LÍNEA //
  ctx.beginPath();
  ctx.moveTo(mouse.x, mouse.y);
  ctx.lineTo(panelX + 10, panelY + 10);

  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 1;

  ctx.stroke();

  // CUADRADO CURSOR //
  ctx.strokeStyle = "white";

  ctx.strokeRect(
    mouse.x - cursorSize * 0.5,
    mouse.y - cursorSize * 0.5,
    cursorSize,
    cursorSize
  );

  // CUADRADO PANEL //
  ctx.strokeRect(panelX, panelY, 20, 20);

  ctx.restore();
}

/// RENDER DEL PANEL ROSA ///
function drawCentralRadialPanel() {

  if (!hoverPentagonSmall) {

    centralRadialPanel.progressTop = 0;
    centralRadialPanel.progressBottom = 0;

    centralRadialPanel.typedTop = "";
    centralRadialPanel.typedBottom = "";

    return;
  }

  const zigOffsetY = -80;
  const panelX = cx + 200;
  const panelY = cy + zigOffsetY + 200;

  centralRadialPanel.x = panelX;
  centralRadialPanel.y = panelY;

  // ESCRITURA PANEL SUPERIOR
  if (
    centralRadialPanel.progressTop <
    centralRadialPanel.topText.length
  ) {
    centralRadialPanel.progressTop += centralRadialPanel.speed;

    centralRadialPanel.typedTop =
      centralRadialPanel.topText.substring(
        0,
        Math.floor(centralRadialPanel.progressTop)
      );
  }

  // Cuando termina el superior empieza el inferior
  if (
    centralRadialPanel.progressBottom <
    centralRadialPanel.bottomText.length
  ) {
    centralRadialPanel.progressBottom += centralRadialPanel.speed;

    centralRadialPanel.typedBottom =
      centralRadialPanel.bottomText.substring(
        0,
        Math.floor(centralRadialPanel.progressBottom)
      );
  }

  ctx.save();

  const topX = panelX;
  const topY = panelY;

  const bottomX = panelX + 130;
  const bottomY =
    panelY +
    centralRadialPanel.topHeight; // pegado justo debajo

  ///marco superior///  
  ctx.fillStyle = "rgba(0,0,0,0.9)";
  ctx.fillRect(
    topX,
    topY - 30,
    centralRadialPanel.width,
    centralRadialPanel.topHeight
  );

  ctx.strokeStyle = "rgb(255, 255, 255)";
  ctx.lineWidth = 1;
  ctx.shadowBlur = 25;
  ctx.shadowColor = "rgb(255, 255, 255)";

  ctx.strokeRect(
    topX,
    topY - 30,
    centralRadialPanel.width,
    centralRadialPanel.topHeight
  );  

  ///texto superior///
  ctx.font = "15px SpaceGrotesk";
  ctx.fillStyle = "rgb(255, 255, 255)";
  ctx.textBaseline = "top";

  const topLines =
    centralRadialPanel.typedTop.split("\n");

  for (let i = 0; i < topLines.length; i++) {

    //aqui modifocas la posicion del texto//
    ctx.fillText(
      topLines[i],
      topX + 18,
      topY + 10 + i * 18
    );

  }

  ///marco inferior///
  ctx.fillStyle = "rgba(0,0,0,0.9)";
  ctx.fillRect(
    bottomX,
    bottomY - 30,
    centralRadialPanel.width,
    centralRadialPanel.bottomHeight
  );

  ctx.strokeRect(
    bottomX,
    bottomY - 30,
    centralRadialPanel.width,
    centralRadialPanel.bottomHeight
  );

  ///texto inferior///
  ctx.shadowBlur = 0;
  ctx.shadowColor = "transparent";
  ctx.font = "15px SpaceGrotesk";
  ctx.fillStyle = "rgb(255, 255, 255)";
  ctx.textBaseline = "bottom";

  const bottomLines =
    centralRadialPanel.typedBottom.split("\n");

  for (let i = 0; i < bottomLines.length; i++) {

    ctx.fillText(
      bottomLines[i],
      bottomX + 5,
      bottomY -10 + i * 18
    );

  }

  ctx.restore();
}

function drawCentralRadialHoverInterface() {

  if (!hoverPentagonSmall) return;

  const cursorSize = 18;
  const panelX = centralRadialPanel.x;
  const panelY = centralRadialPanel.y;

  ctx.save();

  // línea
  ctx.beginPath();
  ctx.moveTo(mouse.x, mouse.y);
  ctx.lineTo(panelX, panelY + 20);

  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.strokeRect(   // cursor square
    mouse.x - cursorSize * 0.5,
    mouse.y - cursorSize * 0.5,
    cursorSize,
    cursorSize
  );

  // panel marker square
  ctx.strokeRect(panelX - 10, panelY + 10, 20, 20);

  ctx.restore();
}

/// DATOS EN EL MARCO DEL CURSOR ///
function drawHoverStats() {

  if (!hoverWave) return;

  const cursorSize = 18;

  // POSICIÓN SOBRE EL CURSOR //
  const statsX = mouse.x - 10;
  const statsY = mouse.y - 26;

  // ANIMACIÓN PING-PONG //
  const t = Math.sin(time * 1.4) * 0.5 + 0.5;
  const kw = 5 + (20 - 5) * t;
  const kwh = 0.00001 + (0.00005 - 0.00001) * t;
  const kwText = `${kw.toFixed(1)} kW`;
  const kwhText = `${kwh.toFixed(5)} kWh`;

  ctx.save();

  ctx.font = '13px SpaceGrotesk';
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";
  ctx.shadowBlur = 20;
  ctx.shadowColor = "rgb(255, 255, 255)";

  // kW //
  ctx.fillStyle = "rgb(255, 255, 255)";
  ctx.fillText(kwText, statsX, statsY);

  // kWh //
  ctx.fillStyle = "rgb(255, 255, 255)";
  ctx.fillText(kwhText, statsX, statsY - 16);

  ctx.restore();
}

/// CURSOR CUADRADO + LÍNEA ///
function drawHoverInterface() {

  if (!hoverWave) return;

  const cursorSize = 18;
  const panelX = w - infoPanel.width - 40;
  const panelY = 40;

  ctx.save();

  // LINEA //
  ctx.beginPath();
  ctx.moveTo(mouse.x, mouse.y);
  ctx.lineTo(panelX, panelY + 20);

  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 1;

  ctx.stroke();

  // CUADRADO CURSOR //
  ctx.strokeStyle = "white";

  ctx.strokeRect(mouse.x - cursorSize * 0.5, mouse.y - cursorSize * 0.5, cursorSize, cursorSize);
  // CUADRADO PANEL //
  ctx.strokeRect(panelX - 10, panelY + 10, 20, 20);

  ctx.restore();
}

///FUNCIÓN PARA DISPARAR TEXTO DE ESCENA///
function triggerSceneText(newScene) {
  const text = sceneMessages[newScene];
  if (!text) return;

  startTyping(text);
}

/// RENDER ///
function draw() {

  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, w, h);

  // 🔵 ESCENA (ZOOMABLE) //
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(zoom, zoom);
  ctx.translate(-cx, -cy);

  if (scene === "radial") {

    hoverWave = false;
    hoverPentagon = false;
    hoverPentagonSmall = false;

    const distWave = Math.hypot(mouse.x - cx, mouse.y - cy);
    if (distWave > 250 && distWave < 340) hoverWave = true;

    const zigOffsetY = -80;
    const centerRadialX = cx;
    const centerRadialY = cy + zigOffsetY - 50;
    const topRadius = 81;
    const distCenter = Math.hypot(mouse.x - centerRadialX, mouse.y - centerRadialY);

    hoverCentralRadial = distCenter > topRadius - 15 && distCenter < topRadius + 15;

    for (const p of pentagonVertices) {
      const d = Math.hypot(mouse.x - p.x, mouse.y - p.y);
      if (d < 22) hoverPentagon = true;
    }

    drawCircle(300);
    drawPentagon(300);
    drawRadials(300);
    drawOrbitalCircles(270);
    drawPentagonsmall(140, time);
    drawCircleMediano(114);
    drawPentagonsmaller(80, time);
    const smallRadius = 80;
    const smallPentagonCenter = { x: cx, y: cy };
    const distSmall = Math.hypot(mouse.x - cx, mouse.y - cy);

    // más preciso: detecta cercanía general al centro del pentágono pequeño
    if (distSmall < smallRadius - 20) {hoverPentagonSmall = true;}

    for (let i = 0; i < 5; i++) {
      const rotation = (Math.PI * 2 / 5) * i;
      drawInnerFlow(rotation, time);
      drawFlowLine(rotation, time);
    }

    drawOrbitalEllipses(270 * 0.49, 270 * 0.24, 0.8, 1.4);
    drawOrbitalEllipses(20, 15, 0.8, 1.9);
  }

  if (scene === "zigomorfa") {
    drawZigomorfaScene(time);
  }
  if (scene === "filotaxis") {
    drawPhyllotaxisScene(time);
  }

  if (scene === "fractal") {
    drawFractal(cx, cy);;
  }

  if (typing.active) {
    typing.progress += typing.speed;

    if (typing.progress > typing.text.length) {
      typing.progress = typing.text.length;
    }
  }


  drawSignalLabels();

  ctx.restore();

  // ⚪ UI FIJA (NO ESCALA) //
  drawInfoPanel();
  drawHoverInterface();
  drawHoverStats();
  drawPentagonPanel();
  drawPentagonHoverInterface();
  drawPentagonHoverStats();
  drawTopLeftFrame();
  drawUI();
  drawUIRadial();
  drawUIPhyllotaxis();
  drawUIFractal();
  drawBorderLines();
  drawCentralRadialPanel();
  drawCentralRadialHoverInterface();
  drawCentralRadialHoverStats();
  drawZigConnectionInterface();
  drawBorderLines();
  drawMaterialPanel();
  updateTypingPosition();
  drawTyping();
  drawZigRomboInfoPanel();
  drawLightPulseInterface();
}

let time = 0;

function animate() {
  draw();
  time += 0.01;
  requestAnimationFrame(animate);
  if (scene !== lastScene) {

    startTyping(
      sceneDescriptions[scene]
    );

    lastScene = scene;
  }
}

document.fonts.ready.then(() => {

  console.log(document.fonts.check('13px SpaceGrotesk'));

  console.log(
    [...document.fonts].map(f => ({
      family: f.family,
      weight: f.weight,
      status: f.status
    }))
  );

  resizeCanvas();
  animate();
});

const font = new FontFace(
  "SpaceGrotesk",
  "url('./fonts/SpaceGrotesk-Light.ttf')"
);

font.load().then(f => {
  document.fonts.add(f);
});

fetch("./fonts/SpaceGrotesk-Light.ttf")
  .then(r => console.log(r.status));

window.addEventListener("resize", resizeCanvas);

canvas.addEventListener("click", () => {

  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
});

/// EVENTO CLICK ///
canvas.addEventListener("click", function(e) {

  const rect = canvas.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;

  if (isHover(ui, mouseX, mouseY)) {
    scene = "zigomorfa";
    triggerSceneText("zigomorfa");
  }

  if (isHover(uiRadial, mouseX, mouseY)) {
    scene = "radial";
    triggerSceneText("radial");
  }

  if (isHover(uiPhyllotaxis, mouseX, mouseY)) {
    scene = "filotaxis";
    triggerSceneText("filotaxis");
  }

  if (isHover(uiFractal, mouseX, mouseY)) {
    scene = "fractal";
    triggerSceneText("fractal");
  }

});

canvas.addEventListener("mousemove", e => {
  const rect = canvas.getBoundingClientRect();
  mouse.x = e.clientX - rect.left;
  mouse.y = e.clientY - rect.top;
});

canvas.addEventListener("dblclick", () => {
  if (!document.fullscreenElement) {canvas.requestFullscreen();} else {document.exitFullscreen();}
});

canvas.addEventListener("wheel", (e) => {
  e.preventDefault();
  const zoomSpeed = 0.0015;
  zoom += -e.deltaY * zoomSpeed;
  zoom = Math.min(Math.max(zoom, 0.6), 2.5);
});