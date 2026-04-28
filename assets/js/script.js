gsap.registerPlugin(ScrollTrigger);

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const progressLine = document.getElementById("progressLine");
    const cursor = document.getElementById("cursor");

    const lenis = typeof Lenis !== "undefined"
      ? new Lenis({
          duration: isMobile ? 0.9 : 1.2,
          smoothWheel: true,
          wheelMultiplier: isMobile ? 0.9 : 1,
          touchMultiplier: isMobile ? 1 : 1.2
        })
      : null;

    if (lenis) {
      lenis.on("scroll", ({ progress }) => {
        progressLine.style.transform = `scaleX(${Math.max(0, Math.min(1, progress))})`;
        ScrollTrigger.update();
      });

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      const onNativeScroll = () => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        progressLine.style.transform = `scaleX(${Math.max(0, Math.min(1, progress))})`;
        ScrollTrigger.update();
      };
      window.addEventListener("scroll", onNativeScroll, { passive: true });
      onNativeScroll();
    }

    gsap.fromTo(
      ".hero-line",
      { autoAlpha: 0, y: 64, filter: "blur(11px)", scale: 0.96 },
      { autoAlpha: 1, y: 0, filter: "blur(0px)", scale: 1, duration: 1, stagger: 0.12, ease: "power3.out" }
    );

    gsap.fromTo(
      ".enter-indicator",
      { autoAlpha: 0, y: 16 },
      { autoAlpha: 1, y: 0, duration: 0.9, delay: 0.6, ease: "power2.out" }
    );

    gsap.utils.toArray(".reveal").forEach((section) => {
      gsap.fromTo(
        section,
        { autoAlpha: 0, y: 70, scale: 0.98 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            end: "top 48%",
            scrub: prefersReducedMotion
          }
        }
      );
    });

    gsap.utils.toArray(".skill-card").forEach((card) => {
      const cardNumber = Number(card.querySelector(".skill-no")?.textContent?.trim() || 0);
      const fromX = cardNumber % 2 === 1 ? 72 : -72;

      gsap.fromTo(
        card,
        { autoAlpha: 0, x: fromX },
        {
          autoAlpha: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            end: "top 60%",
            scrub: true
          }
        }
      );
    });

    gsap.fromTo(
      ".tech-card",
      { autoAlpha: 0, y: 42, scale: 0.95 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".tech-grid",
          start: "top 80%",
          end: "top 50%",
          scrub: true
        }
      }
    );

    gsap.utils.toArray(".parallax-media").forEach((media) => {
      gsap.fromTo(
        media,
        { y: "-10%" },
        {
          y: "10%",
          ease: "none",
          scrollTrigger: {
            trigger: media.closest(".showcase-item"),
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    });

    gsap.fromTo(
      ".hero-parallax",
      { y: "0%" },
      {
        y: "25%",
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      }
    );

    if (!isMobile) {
      const processTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".process-shell",
          start: "top top",
          end: "+=250%",
          scrub: true,
          pin: true
        }
      });

      processTimeline
        .to(".process-progress", { height: "100%", ease: "power1.inOut" })
        .fromTo(
          ".step",
          { autoAlpha: 0.35, y: 22 },
          { autoAlpha: 1, y: 0, stagger: 0.2, ease: "power2.out" },
          "<20%"
        );
    }

    document.querySelectorAll(".faq-q").forEach((button) => {
      const answer = button.nextElementSibling;
      const icon = button.querySelector(".faq-icon");
      let isOpen = false;

      const tl = gsap.timeline({ paused: true, reversed: true });
      tl.fromTo(answer, { height: 0 }, { height: "auto", duration: 0.3, ease: "power2.out" })
        .fromTo(answer.querySelector("p"), { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: 0.22 }, "-=0.2");

      button.addEventListener("click", () => {
        isOpen = !isOpen;
        icon.textContent = isOpen ? "−" : "+";
        gsap.to(icon, { rotation: isOpen ? 180 : 0, duration: 0.3, ease: "power2.inOut" });
        tl.reversed(!isOpen);
      });
    });

    if (cursor && !isMobile) {
      const interactiveElements = "a, button, .tech-card, .faq-q";
      document.addEventListener("pointermove", (e) => {
        gsap.to(cursor, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.2,
          ease: "power3.out"
        });
      });

      document.body.addEventListener("mouseenter", () => gsap.to(cursor, { autoAlpha: 1 }));
      document.body.addEventListener("mouseleave", () => gsap.to(cursor, { autoAlpha: 0 }));

      document.querySelectorAll(interactiveElements).forEach((el) => {
        el.addEventListener("mouseenter", () => cursor.classList.add("is-large"));
        el.addEventListener("mouseleave", () => cursor.classList.remove("is-large"));
      });
    }

    const menuToggle = document.querySelector('.menu-toggle');
    const navOverlay = document.querySelector('.nav-overlay');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
      const isActive = navOverlay.classList.toggle('is-active');
      menuToggle.classList.toggle('is-active');
      menuToggle.setAttribute('aria-expanded', isActive);
      document.body.style.overflow = isActive ? 'hidden' : '';
      if (lenis) {
        isActive ? lenis.stop() : lenis.start();
      }
    };

    menuToggle.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        
        if (navOverlay.classList.contains('is-active')) {
          toggleMenu();
        }
        
        // Use a short delay to ensure the menu is closed before scrolling
        setTimeout(() => {
          if (lenis) {
            lenis.scrollTo(targetId, { offset: 0, duration: 1.5 });
          } else {
            document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      });
    });