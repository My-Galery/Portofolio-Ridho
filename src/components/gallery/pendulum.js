// Pendulum teredam: satu requestAnimationFrame untuk semua kertas, berhenti saat semuanya diam.
const active = new Set();
let frame = 0;
let last = 0;

function step(now) {
  const dt = Math.min((now - last) / 1000, 1 / 30);
  last = now;
  for (const body of active) {
    const dragging = body.target !== null;
    // Saat ditarik: pegas kuat menuju pointer. Saat lepas: gravitasi menuju titik seimbang.
    const force = dragging
      ? 170 * (body.target - body.angle) - 20 * body.velocity
      : -body.gravity * (180 / Math.PI) * Math.sin((body.angle - body.rest - body.lean) * Math.PI / 180) - body.damping * body.velocity;
    body.velocity += force * dt;
    body.angle += body.velocity * dt;
    if (Math.abs(body.angle) > 60) { body.angle = Math.sign(body.angle) * 60; body.velocity *= -0.3; }
    const still = !dragging && Math.abs(body.velocity) < 0.08 && Math.abs(body.angle - body.rest - body.lean) < 0.05;
    if (still) { body.angle = body.rest + body.lean; body.velocity = 0; active.delete(body); }
    paint(body);
  }
  frame = active.size ? requestAnimationFrame(step) : 0;
}

export function paint(body) {
  body.node.style.transform = `rotate(${body.angle.toFixed(3)}deg)`;
  body.node.style.setProperty('--tilt', body.angle.toFixed(2));
}

export function wake(body) {
  active.add(body);
  if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); }
}

export function remove(body) {
  active.delete(body);
  if (!active.size && frame) { cancelAnimationFrame(frame); frame = 0; }
}
