/* Optional enhancements. Without this file the page still works: the menu, the
   night switch and the nine stories are all HTML and CSS. */

const toggle = document.getElementById("theme-toggle");
const menu = document.getElementById("main-nav");
const links = [...menu.querySelectorAll("a")];


/* 1. Remember the night switch, and match the browser's own toolbar to it. */
const themeColour = document.querySelector('meta[name="theme-color"]');

function matchToolbar() {
  themeColour.content = getComputedStyle(document.documentElement).getPropertyValue("--page").trim();
}

toggle.addEventListener("change", () => {
  try { localStorage.setItem("night", toggle.checked ? "1" : "0"); } catch (e) { /* private mode */ }
  matchToolbar();
});
matchToolbar();


/* 2. Close the phone menu once a link is chosen. */
links.forEach((link) => link.addEventListener("click", () => {
  if (menu.matches(":popover-open")) menu.hidePopover();
}));


/* 3. Mark the section on screen in the navigation. */
function markLink(id) {
  links.forEach((link) => {
    if (link.hash === "#" + id) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

const watcher = new IntersectionObserver((entries) => {
  entries.filter((entry) => entry.isIntersecting).forEach((entry) => markLink(entry.target.id));
}, { rootMargin: "-30% 0px -65% 0px" });

document.querySelectorAll("main > section").forEach((section) => watcher.observe(section));

/* Contact is short, so it counts as current once the footer is in view. */
new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) markLink("contact");
}).observe(document.getElementById("site-footer"));


/* 4. Turn the table.
      The table was rendered from a range of angles. Moving the pointer picks the
      matching picture and draws it on the canvas, like a flip book. */
const table = document.getElementById("table");
const film = document.getElementById("film");
const pen = film.getContext("2d");
const phone = matchMedia("(max-width: 47.99rem)");

/* The same camera numbers that were used to render the pictures, so each dot
   can follow its object. "object" is that object's place on the table. */
const cameras = {
  wide: { distance: 12.9, height: 4.7, target: [0.12, 0.72, 0], angle: 20, shape: 2, frames: 25, swing: 0.32, size: [1400, 700] },
  phone: { distance: 15.2, height: 7.6, target: [0, 0.45, 0], angle: 20.5, shape: 0.9, frames: 17, swing: 0.3, size: [720, 800] },
};
const objects = {
  "pin-hyrox": { wide: [-3.05, 0.75, -0.2], phone: [-1.55, 0.7, -1.8] },
  "pin-mainsurge": { wide: [-0.03, 1.48, -0.18], phone: [-0.06, 1.21, 0.18] },
  "pin-chess": { wide: [-1.95, 1.4, -2.1], phone: [-0.05, 1.2, -2.5] },
  "pin-f9": { wide: [1.35, 0.9, -0.5], phone: [0.78, 0.8, 0] },
  "pin-shooting": { wide: [3.35, 1, -1.25], phone: [1.35, 1, -2.65] },
  "pin-gold": { wide: [-2, 0.34, 1.6], phone: [-1.35, 0.3, 1.98] },
  "pin-pratham": { wide: [-0.55, 1.13, 1.75], phone: [-0.12, 0.98, 2.25] },
  "pin-triathlon": { wide: [1, 0.25, 0.75], phone: [0.55, 0.2, 0.85] },
  "pin-venture": { wide: [2.45, 0.2, 1.75], phone: [1.33, 0.12, 2.15] },
};

let view = "wide";
let frames = [];
let ready = false;
let position = 0; /* where the table is, from -1 (left) to 1 (right) */
let goal = 0;     /* where it is heading */
let moving = false;

const minus = (a, b) => a.map((n, i) => n - b[i]);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a) => a.map((n) => n / Math.hypot(...a));
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/* Where a point on the table appears on screen, as percentages. */
function project(point) {
  const c = cameras[view];
  const turn = position * c.swing;
  const eye = [c.distance * Math.sin(turn), c.height, c.distance * Math.cos(turn)];
  const forward = unit(minus(c.target, eye));
  const right = unit(cross(forward, [0, 1, 0]));
  const up = cross(right, forward);
  const ray = minus(point, eye);
  const depth = dot(ray, forward) * Math.tan((c.angle * Math.PI) / 360);
  return [50 + (50 * dot(ray, right)) / (depth * c.shape), 50 - (50 * dot(ray, up)) / depth];
}

function draw() {
  const frame = frames[Math.round(((position + 1) / 2) * (frames.length - 1))];
  pen.drawImage(frame, 0, 0);
  table.classList.toggle("turning", Math.abs(position) > 0.02);
  for (const [id, places] of Object.entries(objects)) {
    const [x, y] = project(places[view]);
    const pin = document.getElementById(id);
    pin.style.setProperty("--x", x + "%");
    pin.style.setProperty("--y", y + "%");
  }
}

function step() {
  position += (goal - position) * 0.09;
  moving = Math.abs(goal - position) > 0.002;
  if (!moving) position = goal;
  draw();
  if (moving) requestAnimationFrame(step);
}

function turnTo(value) {
  goal = Math.max(-1, Math.min(1, value));
  if (ready && !moving) {
    moving = true;
    requestAnimationFrame(step);
  }
}

async function loadFrames() {
  view = phone.matches ? "phone" : "wide";
  const mode = toggle.checked ? "night" : "day";
  const { frames: count, size } = cameras[view];
  ready = false;
  const images = Array.from({ length: count }, (_, i) => {
    const image = new Image();
    image.src = `assets/images/table/${view}-${mode}-${i}.webp`;
    return image;
  });
  frames = images;
  try { await Promise.all(images.map((image) => image.decode())); } catch (e) { return; }
  if (frames !== images) return; /* the theme or screen changed meanwhile */
  [film.width, film.height] = size;
  ready = true;
  draw();
}

function startTable() {
  let held = false;
  let startX = 0;
  let startGoal = 0;

  /* Hold still while a story is being read, so the dot stays under the finger. */
  const holdStill = (event) => {
    if (event.target.closest("button")) goal = position;
  };
  table.addEventListener("pointerover", holdStill);
  table.addEventListener("focusin", holdStill);

  table.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) {
      event.target.closest("button").focus(); /* Safari does not focus a tapped button */
      return;
    }
    held = true;
    startX = event.clientX;
    startGoal = goal;
    table.setPointerCapture(event.pointerId);
  });
  table.addEventListener("pointermove", (event) => {
    const box = table.getBoundingClientRect();
    if (held) turnTo(startGoal - ((event.clientX - startX) / box.width) * 2.4);
    else if (event.pointerType === "mouse" && !event.target.closest("button")) {
      turnTo(((event.clientX - box.left) / box.width - 0.5) * 1.5);
    }
  });
  ["pointerup", "pointercancel"].forEach((name) => table.addEventListener(name, () => { held = false; }));
  table.addEventListener("pointerleave", (event) => {
    if (!held && event.pointerType === "mouse") turnTo(0);
  });

  const restart = () => {
    position = goal = 0;
    table.classList.remove("turning");
    loadFrames();
  };
  toggle.addEventListener("change", restart);
  phone.addEventListener("change", restart);

  document.querySelector(".hint").textContent = "Nine objects, nine parts of my life so far. Turn the table, or pick one.";

  /* One short turn on arrival shows that the table moves. */
  loadFrames().then(() => {
    if (!ready || goal !== 0) return;
    turnTo(0.45);
    setTimeout(() => { if (goal === 0.45) turnTo(0); }, 900);
  });
}

/* Wait until the page has finished loading, and leave the table still for people
   who prefer less motion or are saving data. */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData;
if (!calm) {
  if (document.readyState === "complete") startTable();
  else window.addEventListener("load", startTable);
}
