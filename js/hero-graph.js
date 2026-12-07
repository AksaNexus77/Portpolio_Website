/**
 * hero-graph.js — the interactive agent graph in the hero.
 *
 * It is a literal diagram of a three-agent decision architecture: three
 * specialist nodes feed an executive node, which resolves their verdicts into
 * a recommendation. Interaction is pointer parallax plus node focus; a single
 * signal travels along an edge at a time. Motion stops entirely when the user
 * prefers reduced motion, and the animation pauses when the tab is hidden.
 */

const NS = 'http://www.w3.org/2000/svg';

const NODES = [
  { id: 'sentiment', label: 'AGENT A', name: 'Sentiment', x: 96, y: 112, r: 17 },
  { id: 'technical', label: 'AGENT B', name: 'Technical', x: 96, y: 200, r: 17 },
  { id: 'risk', label: 'AGENT C', name: 'Risk', x: 96, y: 288, r: 17 },
  { id: 'exec', label: 'EXECUTIVE', name: 'Resolve', x: 332, y: 200, r: 30 }
];

const VERDICTS = [
  { text: 'decision: hold', tone: 'neutral' },
  { text: 'decision: buy', tone: 'pos' },
  { text: 'decision: hold', tone: 'neutral' },
  { text: 'decision: sell', tone: 'neg' },
  { text: 'decision: hold', tone: 'neutral' }
];

function el(tag, attrs = {}) {
  const node = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
  return node;
}

/** Quadratic path from a node to the executive node. */
function edgePath(from, to) {
  const mx = (from.x + to.x) / 2;
  return `M ${from.x} ${from.y} C ${mx} ${from.y}, ${mx} ${to.y}, ${to.x - to.r - 6} ${to.y}`;
}

export function initAgentGraph() {
  const svg = document.getElementById('agentGraph');
  if (!svg) return;

  const gridLayer = svg.querySelector('.viz__grid');
  const linkLayer = svg.querySelector('.viz__links');
  const nodeLayer = svg.querySelector('.viz__nodes');
  const decisionEl = document.getElementById('vizDecision');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- background grid ---------- */
  for (let x = 40; x <= 400; x += 40) {
    gridLayer.appendChild(el('line', { x1: x, y1: 32, x2: x, y2: 368 }));
  }
  for (let y = 32; y <= 368; y += 40) {
    gridLayer.appendChild(el('line', { x1: 40, y1: y, x2: 400, y2: y }));
  }

  /* ---------- edges ---------- */
  const exec = NODES.find((n) => n.id === 'exec');
  const links = new Map();

  NODES.filter((n) => n.id !== 'exec').forEach((node) => {
    const d = edgePath(node, exec);
    const path = el('path', { class: 'viz__link', d, 'data-from': node.id });
    linkLayer.appendChild(path);
    links.set(node.id, path);
  });

  /* ---------- nodes ---------- */
  const nodeEls = new Map();

  NODES.forEach((node) => {
    const g = el('g', {
      class: `viz__node${node.id === 'exec' ? ' viz__node--exec' : ''}`,
      'data-id': node.id,
      tabindex: '0',
      role: 'img',
      'aria-label':
        node.id === 'exec'
          ? 'Executive agent — resolves disagreement between specialists into one recommendation'
          : `${node.name} agent — contributes a verdict to the executive agent`
    });

    g.appendChild(el('circle', { class: 'viz__node-ring', cx: node.x, cy: node.y, r: node.r }));
    g.appendChild(el('circle', { class: 'viz__node-core', cx: node.x, cy: node.y, r: node.id === 'exec' ? 6 : 4 }));

    const labelY = node.id === 'exec' ? node.y + node.r + 16 : node.y - node.r - 10;
    const subY = node.id === 'exec' ? node.y + node.r + 29 : node.y + node.r + 16;

    const label = el('text', { class: 'viz__node-label', x: node.x, y: labelY });
    label.textContent = node.label;
    g.appendChild(label);

    const sub = el('text', { class: 'viz__node-sub', x: node.x, y: subY });
    sub.textContent = node.name;
    g.appendChild(sub);

    nodeLayer.appendChild(g);
    nodeEls.set(node.id, g);
  });

  /* ---------- signal ---------- */
  const signal = el('circle', { class: 'viz__signal', r: '2.6', cx: '-20', cy: '-20' });
  svg.appendChild(signal);

  /* ---------- verdict cycling ---------- */
  let verdictIndex = 0;
  function cycleVerdict() {
    const verdict = VERDICTS[verdictIndex % VERDICTS.length];
    verdictIndex += 1;
    if (decisionEl) {
      decisionEl.textContent = verdict.text;
      decisionEl.style.color =
        verdict.tone === 'pos'
          ? 'var(--ok)'
          : verdict.tone === 'neg'
            ? 'var(--accent)'
            : 'var(--text-faint)';
    }
  }

  /* ---------- parallax ---------- */
  const frame = svg.closest('.viz__frame');
  let pointer = { x: 0, y: 0 };
  let target = { x: 0, y: 0 };
  let rafId = null;

  function onPointerMove(event) {
    if (reduceMotion.matches || !frame) return;
    const rect = frame.getBoundingClientRect();
    target.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    target.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  }

  function onPointerLeave() {
    target.x = 0;
    target.y = 0;
  }

  /* ---------- node focus highlight ---------- */
  function highlight(id, on) {
    const link = links.get(id);
    if (link) link.classList.toggle('is-hot', on);
    const node = nodeEls.get(id);
    if (node) node.classList.toggle('is-active', on);
    if (id === 'exec') return;
    if (on) cycleVerdict();
  }

  nodeEls.forEach((g, id) => {
    if (id === 'exec') return;
    g.addEventListener('mouseenter', () => highlight(id, true));
    g.addEventListener('mouseleave', () => highlight(id, false));
    g.addEventListener('focus', () => highlight(id, true));
    g.addEventListener('blur', () => highlight(id, false));
  });

  /* ---------- signal animation along a random edge ---------- */
  const signalState = { path: null, t: 0, speed: 0.0075, length: 0 };

  function pickEdge() {
    const ids = Array.from(links.keys());
    const id = ids[Math.floor(Math.random() * ids.length)];
    const path = links.get(id);
    if (!path) return;
    signalState.path = path;
    signalState.length = path.getTotalLength();
    signalState.t = 0;
    highlight(id, true);
    window.setTimeout(() => highlight(id, false), 900);
  }

  let last = 0;
  let nextPick = 0;

  function tick(time) {
    rafId = requestAnimationFrame(tick);

    if (!last) last = time;
    const dt = Math.min(48, time - last);
    last = time;

    // parallax easing
    pointer.x += (target.x - pointer.x) * 0.06;
    pointer.y += (target.y - pointer.y) * 0.06;
    const shiftX = pointer.x * 5;
    const shiftY = pointer.y * 5;
    nodeLayer.setAttribute('transform', `translate(${shiftX.toFixed(2)} ${shiftY.toFixed(2)})`);
    linkLayer.setAttribute('transform', `translate(${shiftX * 0.55} ${shiftY * 0.55})`);

    // signal travel
    if (signalState.path) {
      signalState.t += dt * signalState.speed;
      if (signalState.t >= 1) {
        signalState.path = null;
        signal.setAttribute('cx', '-20');
        signal.setAttribute('cy', '-20');
        if (time > nextPick) cycleVerdict();
      } else {
        const point = signalState.path.getPointAtLength(signalState.length * signalState.t);
        signal.setAttribute('cx', point.x.toFixed(2));
        signal.setAttribute('cy', point.y.toFixed(2));
        signal.setAttribute('opacity', String(Math.sin(Math.PI * signalState.t).toFixed(2)));
      }
    } else if (time > nextPick) {
      pickEdge();
      nextPick = time + 2600;
    }
  }

  function start() {
    if (rafId !== null) return;
    last = 0;
    rafId = requestAnimationFrame(tick);
  }

  function stop() {
    if (rafId === null) return;
    cancelAnimationFrame(rafId);
    rafId = null;
  }

  function onMotionChange() {
    if (reduceMotion.matches) {
      stop();
      nodeLayer.removeAttribute('transform');
      linkLayer.removeAttribute('transform');
      signal.setAttribute('cx', '-20');
      signal.setAttribute('cy', '-20');
    } else if (!document.hidden) {
      start();
    }
  }

  if (frame) {
    frame.addEventListener('pointermove', onPointerMove);
    frame.addEventListener('pointerleave', onPointerLeave);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else if (!reduceMotion.matches) start();
  });

  if (typeof reduceMotion.addEventListener === 'function') {
    reduceMotion.addEventListener('change', onMotionChange);
  } else if (typeof reduceMotion.addListener === 'function') {
    reduceMotion.addListener(onMotionChange);
  }

  if (!reduceMotion.matches) start();
}
