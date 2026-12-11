const title = document.querySelector(".title-box h1");
const letters = title.querySelector("span");
function fitName() {
  if (letters.offsetWidth) {
    title.style.setProperty("--fit", title.clientWidth / letters.offsetWidth);
  }
}
new ResizeObserver(fitName).observe(title);
document.fonts.ready.then(fitName);
fitName();

const menu = document.querySelector("#mobile-menu");
const openers = document.querySelectorAll('[aria-controls="mobile-menu"]');
let opener;
openers.forEach((button) =>
  button.addEventListener("click", () => {
    opener = button;
    button.setAttribute("aria-expanded", "true");
    menu.showModal();
  }),
);
menu.querySelector("button").addEventListener("click", () => menu.close());
menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    menu.close();
    const target = link.hash && document.querySelector(link.hash);
    if (target) {
      target.tabIndex = -1;
      requestAnimationFrame(() => target.focus({ preventScroll: true }));
    }
  }),
);
menu.addEventListener("close", () =>
  opener?.setAttribute("aria-expanded", "false"),
);
menu.addEventListener("click", (event) => {
  if (
    event.target === menu &&
    event.clientX < menu.getBoundingClientRect().left
  )
    menu.close();
});
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const contactButton = document.querySelector(".contact-cta");
const contactFace = document.querySelector(".contact-face");
for (const type of ["pointerenter", "focus"])
  contactButton.addEventListener(type, () => {
    if (!motion.matches) contactFace.src = "assets/hero-smile.webp";
  });
for (const type of ["pointerleave", "blur"])
  contactButton.addEventListener(type, () => {
    contactFace.src = "assets/hero-portrait.webp";
  });

const footerSvg = document.querySelector(".footer-name svg");
const footerText = footerSvg.querySelector("text");
function alignFooterName() {
  const ctx = document.createElement("canvas").getContext("2d");
  const style = getComputedStyle(footerText);
  ctx.font = "600 100px 'DM Sans'";
  // The range accounts for tracking, and the canvas gives the actual ink at each end.
  ctx.letterSpacing = style.letterSpacing;
  const ink = ctx.measureText(footerText.textContent);
  const width = ink.actualBoundingBoxLeft + ink.actualBoundingBoxRight;
  const height = ink.actualBoundingBoxAscent + ink.actualBoundingBoxDescent;
  if (width && height)
    footerSvg.setAttribute(
      "viewBox",
      [
        -ink.actualBoundingBoxLeft - 1,
        -ink.actualBoundingBoxAscent - 2,
        width + 2,
        height + 4,
      ].join(" "),
    );
}
document.fonts.ready.then(alignFooterName);
const expertise = [
  [
    "reddit-features.png",
    "Feature importance from the Reddit project notebook.",
  ],
  ["movies.webp", "Movie recommendations built from MovieLens ratings."],
  [
    "review-rankings.png",
    "Review probabilities from the sentiment analysis notebook.",
  ],
  ["reviews.webp", "Exploring patterns across a collection of film reviews."],
  [
    "air-community.webp",
    "Young makers with their robot. Photo from AIR Innovation Tech.",
  ],
];
const expertPhoto = document.getElementById("expertise-photo");
const expertCaption = document.getElementById("expertise-caption");
document.querySelectorAll(".skill-list details").forEach((item, index) => {
  item.name = "expertise";
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    const [asset, caption] = expertise[index];
    expertPhoto.src = "assets/" + asset;
    expertPhoto.alt = caption;
    expertCaption.textContent = caption;
  });
});

// Photo glimpses in the introduction echo the subjects featured further down.
const intro = document.querySelector(".intro");
const trail = intro.querySelector(".photo-trail");
const finePointer = matchMedia("(hover:hover) and (pointer:fine)");
const photoNames = [
  "headshot",
  "air-community",
  "archive-portrait",
  "air-challenge",
];
let previousPoint,
  nextPhoto = 0;
intro.addEventListener(
  "pointermove",
  (event) => {
    if (motion.matches || !finePointer.matches || event.pointerType !== "mouse")
      return;
    if (
      previousPoint &&
      Math.hypot(
        event.clientX - previousPoint.x,
        event.clientY - previousPoint.y,
      ) < 115
    )
      return;
    previousPoint = { x: event.clientX, y: event.clientY };
    const box = intro.getBoundingClientRect();
    let photo = trail.children[nextPhoto];
    if (!photo) {
      photo = new Image();
      photo.alt = "";
      photo.src = "assets/" + photoNames[nextPhoto] + ".webp";
      trail.append(photo);
    }
    photo.style.left = event.clientX - box.left + "px";
    photo.style.top = event.clientY - box.top + "px";
    for (const animation of photo.getAnimations()) animation.cancel();
    photo.animate(
      [
        { opacity: 0, transform: "translate(-50%,-54%) scale(.94)" },
        {
          opacity: 0.55,
          transform: "translate(-50%,-50%) scale(1)",
          offset: 0.2,
        },
        { opacity: 0, transform: "translate(-50%,-38%) scale(1)" },
      ],
      { duration: 720, easing: "ease-out" },
    );
    nextPhoto = (nextPhoto + 1) % photoNames.length;
  },
  { passive: true },
);
intro.addEventListener("pointerleave", () => {
  previousPoint = undefined;
});
