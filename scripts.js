gsap.to(".skill-float", {
    x: "random(-20, 20)",
    y: "random(-20, 20)",
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    duration: 2,
    stagger: {
        each: 0.15,
        from: "center"
    }
});
