const envelopeSection = document.querySelector(".envelope-section");
const envelope = envelopeSection.querySelector(".envelope");
const topFlap = envelope.querySelector(".top");
const card = envelope.querySelector(".card");
const shadow = envelope.querySelector(".shadow");
const closeBtn = envelope.querySelector(".close");

let t1 = gsap.timeline({ paused: true });
let t2 = gsap.timeline({ paused: true });

t1.to(topFlap, {
  duration: 0.8,
  ease: "back",
  transformOrigin: "top",
  rotateX: 180,
  borderTop: "1px solid rgb(132, 128, 177)",
  zIndex: 1,
})
  .set(card, { zIndex: 2 })
  .to(card, { duration: 0.3, left: 30, top: 30, width: 440, height: 260 }) // немного меньше конверта
  .to(card, { top: -350 }) // поднимаем письмо выше для вылета
  .set(card, { zIndex: 10 })
  .to(card, { duration: 0.7, scaleX: 1.4, scaleY: 1.6, top: 20, ease: "back" });

t2.to(shadow, { delay: 1.6, duration: 0.7, scaleX: 2.5 });

envelope.addEventListener("click", () => {
  t1.play();
  t2.play();
});

closeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  t1.reverse();
  t2.reverse();
});
const cardInner = document.querySelector(".card-inner");

t1.to(cardInner, {
  rotateY: 180,
  duration: 1,
});
document.querySelector(".envelope").addEventListener("click", function (e) {
  if (e.target.tagName === "A") return;

  t1.play();
  t2.play();
});
