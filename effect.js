const $ = (id) => document.getElementById(id),
  stage = $("stage"),
  tilt = $("tilt");
const signature = new Image();
signature.src = "signature.svg";
const portrait = new Image();
portrait.src = "portrait.webp";
await Promise.all([signature.decode(), portrait.decode(), document.fonts.load("600 36px Inter")]);
const navy = "#253871",
  ink = "#252327";
function paint(side) {
  const g = $(side).getContext("2d");
  const line = (x, y, w, h = 2, color = navy) => {
    g.fillStyle = color;
    g.fillRect(x, y, w, h);
  };
  function text(s, x, y, size, weight = 600, color = ink, font = "Inter") {
    g.font = weight + " " + size + "px " + font;
    g.fillStyle = color;
    g.fillText(s, x, y);
  }
  function seal(x, y, r, color, count) {
    g.save();
    g.translate(x, y);
    g.strokeStyle = color;
    g.lineWidth = 1.4;
    for (let j = 0; j < count; j++) {
      g.rotate(Math.PI / count);
      g.beginPath();
      g.ellipse(0, 0, r, r * 0.46, 0, 0, Math.PI * 2);
      g.stroke();
    }
    g.restore();
  }
  const base = g.createLinearGradient(0, 0, 1100, 750);
  ["#c8bfa2", "#f3ecd7", "#ded9c2", "#f5efda", "#c9c1ab"].forEach((v, i) =>
    base.addColorStop(i / 4, v),
  );
  g.fillStyle = base;
  g.fillRect(0, 0, 1200, 750);
  seal(760, 470, 218, "#394f950f", 160);
  for (let i = 0; i < 185; i++) {
    g.beginPath();
    g.moveTo(-2, i * 4);
    g.bezierCurveTo(500, i * 4 + 115, 740, i * 4 - 112, 1202, i * 4);
    g.strokeStyle = i % 2 ? "#ac744a28" : "#3d75692e";
    g.stroke();
  }
  if (side === "front") {
    line(0, 0, 1200, 27, "#b4686244");
    function photo(x, y, w, h) {
      g.save();
      g.filter = "grayscale(1) contrast(1.14)";
      g.globalCompositeOperation = "multiply";
      g.drawImage(portrait, 252, 148, 426, 536, x, y, w, h);
      g.restore();
    }
    photo(43, 42, 386, 486);
    photo(1028, 559, 125, 158);
    g.textAlign = "center";
    text("nihal.digital", 817, 70, 32, 680, navy);
    g.save();
    g.translate(788, 148);
    g.scale(2.18, 1);
    text("SHIP", 0, 0, 85, 1000, navy, "Georgia,serif");
    g.restore();
    g.textAlign = "left";
    line(474, 170, 627, 4);
    line(474, 180, 627);
    for (const [k, v, y] of [
      ["ID NO.", "NG-2026-DEC", 246],
      ["NAME", "NIHAL GHOTALE", 302],
    ]) {
      text(k, 475, y, 19, 650, navy);
      text(v, 588, y, 45, 740);
    }
    text("WORKS IN", 475, 389, 19, 650, navy);
    text("DESIGN     /     PM     /     CODE", 696, 389, 20, 700);

    text("BASED IN", 475, 477, 20, 670, navy);
    text("EDITION", 832, 477, 20, 670, navy);
    text("Bengaluru", 475, 523, 40);
    text("DEC 2026", 832, 523, 40);
    text("01     PRODUCT DESIGNER", 475, 665, 18, 750);
    text("02     SCRUT AUTOMATION", 475, 703, 18, 750);
    g.drawImage(signature, 99, 509, 250, 180);
    text("nihalghotale", 49, 714, 49, "italic 850", navy);
    for (let i = 0; i < 65; i++) {
      g.save();
      g.translate(930, 614);
      g.rotate((i * Math.PI) / 65);
      g.strokeStyle = "hsla(" + ((i * 18) % 360) + ",80%,65%,.55)";
      g.beginPath();
      g.ellipse(0, 0, 80, 32, 0, 0, Math.PI * 2);
      g.stroke();
      g.restore();
    }
    seal(930, 614, 56, "#fff9", 15);
  } else {
    text("Endorsements", 45, 71, 38, 700, navy);
    line(45, 96, 1110, 4);
    line(45, 106, 1110);
    for (let i = 0; i <= 4; i++) line(45 + i * 277, 137, 2, 438, "#323d7255");
    for (let i = 0; i <= 2; i++) line(45, 137 + i * 219, 1110, 2, "#323d7255");
    ["DESIGN", "PM", "CODE"].forEach((s, i) => {
      g.save();
      g.translate(183 + 277 * i, 245);
      g.rotate([-0.12, 0.05, -0.21][i]);
      g.textAlign = "center";
      g.strokeStyle = navy;
      g.lineWidth = 3;
      g.globalAlpha = 0.78;
      {
        g.strokeRect(-109, -68, 218, 136);
        g.strokeRect(-102, -61, 204, 122);
      }
      text(s, 0, 8, 25, 850, navy);
      text("NG   /   0" + (i + 1), 0, 44, 15, 600, navy);
      g.restore();
    });
    text("P<GHOTALE<<NIHAL<<DESIGNER<<<<", 45, 648, 31, 700, ink, "monospace");
    text("NG2026DEC<SHIP<<<BENGALURU<<<<", 45, 698, 31, 700, ink, "monospace");
    for (let i = 795; i < 1150; i += 5 + Math.random() * 5)
      line(i, 604, 1 + Math.random() * 5, 65, ink);
    text("nihal.digital", 970, 701, 21);
  }
  if (side === "front") {
    g.translate(1146, 45);
    g.rotate(Math.PI / 2);
  } else {
    g.translate(982, 67);
  }
  text("NG · 2026 · DEC", 0, 0, 18, 650);
  g.resetTransform();
  line(805, 0, 7, 750, "#5745291f");
  line(812, 0, 3, 750, "#fff8");
  const image = g.getImageData(0, 0, 1200, 750),
    d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const noise = (Math.random() - 0.5) * 43 + Math.sin((i / 4800) * 2) * 4;
    for (let j = 0; j < 3; j++) d[i + j] += noise;
  }
  g.putImageData(image, 0, 0);
}
paint("front");
paint("back");
for (const pane of document.querySelectorAll(".glass")) {
  pane.setAttribute("aria-hidden", "true");
  const type = document.createElement("span");
  type.textContent = "NG   ✦   SHIP    26    ".repeat(160);
  pane.append(type);
}
let sweepStart = -1000;
for (const [id, name] of [
  ["flip", "flipped"],
  ["layers", "split"],
]) {
  $(id).onclick = () => {
    $(id).setAttribute("aria-pressed", String(stage.classList.toggle(name)));
    sweepStart = performance.now();
    aim(tx, ty);
  };
}
let x = 0,
  y = 0,
  tx = 0,
  ty = 0,
  frame = 0;
function animate() {
  frame = 0;
  x += (tx - x) * 0.19;
  y += (ty - y) * 0.19;
  tilt.style.transform =
    "rotateX(" + -y * 15 + "deg) rotateY(" + x * 21 + "deg)";
  const t = Math.min(1, (performance.now() - sweepStart) / 780);
  const sweep = Math.sin(t * Math.PI * 2) * (1 - t);
  const u = (stage.classList.contains("flipped") ? -x : x) + sweep;
  tilt.style.setProperty("--shine", 36 + 62 * u + 16 * y + "%");
  tilt.style.setProperty("--v", 32 + 56 * y + 28 * sweep + "%");
  tilt.style.setProperty("--angle", 113 + 19 * y - 11 * u + "deg");
  tilt.style.setProperty("--hue", 32 * u + 22 * y + "deg");
  if (t < 1 || Math.abs(x - tx) + Math.abs(y - ty) > 0.001)
    frame = requestAnimationFrame(animate);
}
function aim(a, b) {
  tx = Math.max(-1, Math.min(1, a));
  ty = Math.max(-1, Math.min(1, b));
  if (!frame) frame = requestAnimationFrame(animate);
}
function move(e) {
  const r = stage.getBoundingClientRect();
  aim(
    ((e.clientX - r.left) * 2) / r.width - 1,
    ((e.clientY - r.top) * 2) / r.height - 1,
  );
}
stage.onpointerdown = (e) => {
  stage.setPointerCapture(e.pointerId);
  move(e);
};
stage.onpointermove = move;
stage.onpointerleave = (e) => {
  if (!stage.hasPointerCapture(e.pointerId)) aim(0, 0);
};
stage.onlostpointercapture = () => aim(0, 0);
stage.onkeydown = (e) => {
  if (e.key.startsWith("Arrow")) {
    e.preventDefault();
    aim(
      tx + 0.25 * ((e.key === "ArrowRight") - (e.key === "ArrowLeft")),
      ty + 0.25 * ((e.key === "ArrowDown") - (e.key === "ArrowUp")),
    );
  } else if (e.key === "Home") aim(0, 0);
};
