gsap.registerPlugin(ScrollTrigger);

// Hero Text
gsap.from(".hero-content", {
  opacity: 0,
  y: 80,
  duration: 1.2,
  ease: "power3.out"
});

// About Image
gsap.from(".about-img", {
  scrollTrigger: {
    trigger: ".about-img",
    start: "top 80%"
  },
  opacity: 0,
  scale: 0.8,
  duration: 1.2,
  ease: "power3.out"
});

// About Text
gsap.from(".about-text > *", {
  scrollTrigger: {
    trigger: ".about-text",
    start: "top 80%"
  },
  opacity: 0,
  y: 60,
  stagger: 0.15,
  duration: 0.8
});

// Products
gsap.from(".product-card", {
  scrollTrigger: {
    trigger: ".product-grid",
    start: "top 80%"
  },
  opacity: 0,
  y: 80,
  stagger: 0.15,
  duration: 0.8
});

// Reviews
gsap.from(".review-card", {
  scrollTrigger: {
    trigger: ".reviews-grid",
    start: "top 80%"
  },
  opacity: 0,
  y: 80,
  stagger: 0.15,
  duration: 0.8
});