gsap.registerPlugin(ScrollTrigger);


gsap.to(".rocket", {
  y: -500,
  scale: 1.2,
  scrollTrigger: {
    trigger: ".launch",
    start: "top center",
    end: "bottom top",
    scrub: true
  }
});

// 🚀 Replay button (REAL interaction)
document.getElementById("launchBtn").addEventListener("click", () => {
  gsap.fromTo(".rocket",
    { y: 0 },
    { y: -500, duration: 2, ease: "power2.out" }
  );
});

// 🌌 Mouse parallax
const space = document.querySelector(".space");
const stars = document.querySelector(".stars");
const planet = document.querySelector(".planet");

space.addEventListener("mousemove", (e) => {
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;

  gsap.to(stars, {
    x: x * -100,
    y: y * -100,
    duration: 1
  });

  gsap.to(planet, {
    x: x * -50,
    y: y * -50,
    duration: 1
  });
});

gsap.to(".planet", {
  y: 80,
  repeat: -1,
  yoyo: true,
  duration: 3,
  ease: "power1.inOut"
});


gsap.from(".mars", {
  scale: 0,
  opacity: 0,
  duration: 1,
  scrollTrigger: {
    trigger: ".landing",
    start: "top 80%"
  }
});


const rover = document.querySelector(".rover");

document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 200;
  const y = (e.clientY / window.innerHeight - 0.5) * 100;

  gsap.to(rover, {
    x: x,
    y: y,
    duration: 0.5,
    ease: "power2.out"
  });
});
