/* The site's only script. The page is complete without it: this starts the
   animations, switches light/dark sections and sends the contact form. */
(() => {
  const root = document.documentElement;
  const all = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = matchMedia("(hover: hover) and (min-width: 640px)");

  /* ---- Entrance animations ---- */
  const start = (el) => {
    if (el.matches("[data-a]")) el.classList.add("in");
    if (el.dataset.g) all('[data-a="g"]', el).forEach((c) => c.classList.add("in"));
  };
  const watch = (els, margin) => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          start(e.target);
        }),
      { rootMargin: margin }
    );
    els.forEach((el) => io.observe(el));
    return io;
  };
  watch(all('[data-a=""]'), "0px");
  watch(all('[data-a="far"],[data-g="far"]'), "-100px");

  // "top:550" = the element's top is 550px from the top of the window.
  // "bottom:150" = its top is 150px above the bottom of the window.
  let lines = [];
  const pending = new Set(all('[data-g*=":"]'));
  const watchLines = () => {
    lines.forEach((io) => io.disconnect());
    lines = [...pending].map((el) => {
      const [edge, n] = el.dataset.g.split(":");
      const bottom = edge === "top" ? innerHeight - n : +n;
      const io = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return;
          io.disconnect();
          pending.delete(el);
          start(el);
        },
        { rootMargin: `100000px 0px ${-Math.round(bottom)}px 0px` }
      );
      io.observe(el);
      return io;
    });
  };
  watchLines();
  let height = innerHeight;
  addEventListener("resize", () => {
    if (innerHeight !== height) {
      height = innerHeight;
      watchLines();
    }
  });

  /* ---- Founder's moving picture: a silent video exactly over the photo ---- */
  const photo = document.querySelector(".photo");
  if (photo) {
    const picture = photo.querySelector("img");
    let video;
    let button;
    let ready = false; // the video has played and drawn a frame
    let inView = false;
    let stopped = false; // by the visitor

    const update = () => {
      if (!video) return;
      photo.classList.toggle("moving", ready && !calm.matches);
      // Refused (low power mode, for example): the photo simply stays.
      if (inView && !stopped && !document.hidden && !calm.matches) video.play()?.catch(() => {});
      else video.pause();
    };
    const label = () => button.setAttribute("aria-label", `${stopped ? "Play" : "Pause"} the moving picture of our founder`);

    const addVideo = () => {
      video = document.createElement("video");
      video.className = picture.className;
      video.muted = video.defaultMuted = video.playsInline = video.loop = true;
      video.preload = "auto";
      video.setAttribute("aria-hidden", "true");
      button = document.createElement("button");
      button.type = "button";
      label();
      button.addEventListener("click", () => {
        stopped = !stopped;
        label();
        update();
      });

      const show = () => {
        ready = true;
        update();
      };
      // "playing" can come just before the first frame is drawn, so wait for it.
      video.addEventListener(
        "playing",
        () => {
          if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(show);
          else video.addEventListener("timeupdate", show, { once: true });
        },
        { once: true }
      );
      video.addEventListener("error", () => {
        photo.classList.remove("moving");
        video.remove();
        button.remove();
        video = null;
      });

      video.src = photo.dataset.video;
      picture.after(video);
      photo.append(button);

      new IntersectionObserver(
        ([e]) => {
          // Below 1, the picture is taller than the window: most of it is enough.
          const room = e.rootBounds.height / e.boundingClientRect.height;
          inView = e.intersectionRatio >= (room >= 1 ? 0.99 : Math.min(0.7, room * 0.9));
          update();
        },
        {
          rootMargin: `-${document.querySelector(".site-header").offsetHeight}px 0px 0px`,
          threshold: [...Array(20).keys()].map((n) => n / 20).concat(0.99),
        }
      ).observe(photo);
      document.addEventListener("visibilitychange", update);
    };

    // The video is fetched only near the screen, and only after the photo.
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || calm.matches || navigator.connection?.saveData) return;
        near.disconnect();
        addVideo();
      },
      { rootMargin: "300px 0px" }
    );
    const watchPhoto = () => near.observe(photo);
    if (picture.complete && picture.naturalWidth) watchPhoto();
    else picture.addEventListener("load", watchPhoto, { once: true });
    calm.addEventListener("change", update);

    // The photo itself is fetched as soon as the page has loaded, so it does
    // not wait behind the project pictures when a visitor scrolls down.
    const fetchPhoto = () => {
      picture.fetchPriority = "low";
      picture.loading = "eager";
    };
    if (document.readyState === "complete") fetchPhoto();
    else addEventListener("load", fetchPhoto, { once: true });
  }

  /* ---- Scroll sign ---- */
  const sign = document.querySelector(".scroll-sign");
  if (sign) {
    const fade = () => root.classList.toggle("scrolled", scrollY > 8);
    addEventListener("scroll", fade, { passive: true });
    fade();
    sign.addEventListener("click", (e) => {
      e.preventDefault();
      const next = document.querySelector(sign.hash);
      next.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth" });
      next.focus({ preventScroll: true });
    });
  }

  /* ---- Light and dark sections ---- */
  const section = Object.fromEntries(all("[data-section]").map((el) => [el.dataset.section, el]));
  if (section.role) {
    const box = (name) => section[name].getBoundingClientRect();
    let queued = false;
    const paint = () => {
      queued = false;
      const middle = innerHeight / 2;
      const cert = box("registration");
      const dark =
        (box("role").top <= 375 && box("works").bottom > 300 && box("services").top > 375) ||
        (cert.top <= innerHeight * 0.6 && cert.bottom > middle && box("contact").top > 375);
      if (dark) root.dataset.theme = "dark";
      else if (root.dataset.theme) root.dataset.theme = "light";
    };
    const queue = () => {
      if (!queued) requestAnimationFrame(paint);
      queued = true;
    };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    queue();
  }

  /* ---- Smooth mouse-wheel scrolling ---- */
  let from = 0;
  let to = 0;
  let last = 0;
  let gliding = false;
  const glide = (now) => {
    if (!gliding) return;
    from += (to - from) * (1 - Math.exp((-6 * (now - last)) / 1000));
    last = now;
    if (Math.round(from) === Math.round(to)) {
      from = to;
      gliding = false;
    }
    scrollTo({ top: from, behavior: "instant" });
    if (gliding) requestAnimationFrame(glide);
  };
  addEventListener(
    "wheel",
    (e) => {
      if (calm.matches || e.ctrlKey || e.shiftKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const area = e.target.closest?.("textarea");
      if (area && area.scrollHeight > area.clientHeight) return;
      e.preventDefault();
      if (!gliding) from = to = scrollY;
      const unit = e.deltaMode === 1 ? 100 / 6 : e.deltaMode === 2 ? innerHeight : 1;
      to = Math.max(0, Math.min(root.scrollHeight - innerHeight, to + e.deltaY * unit));
      if (!gliding) {
        gliding = true;
        last = performance.now();
        requestAnimationFrame(glide);
      }
    },
    { passive: false }
  );
  // Keyboard, scrollbar and links always win over a glide in progress.
  for (const type of ["keydown", "mousedown", "touchstart"]) addEventListener(type, () => (gliding = false), { passive: true });

  /* ---- Cursor and project cards ---- */
  const cursor = document.querySelector(".cursor");
  if (cursor) {
    addEventListener("mousemove", (e) => (cursor.style.translate = `${e.clientX}px ${e.clientY}px`), { passive: true });
    all(".img").forEach((el) => {
      el.addEventListener("mouseenter", () => cursor.classList.add("big"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("big"));
    });
  }

  const tilt = (card) => {
    const plane = card.querySelector(".tilt-plane");
    const project = card.closest("[data-project]");
    const axis = [0, 1].map(() => ({ at: 0, speed: 0, goal: 0 }));
    let then = 0;
    let moving = false;
    let dots = [];
    const step = (now) => {
      let rest = true;
      // Spring: stiffness 500, damping 100, in small fixed steps.
      for (let left = Math.min(now - then, 64); left > 0; left -= 4) {
        for (const a of axis) {
          a.speed += (500 * (a.goal - a.at) - 100 * a.speed) * 0.004;
          a.at += a.speed * 0.004;
        }
      }
      then = now;
      for (const a of axis) if (Math.abs(a.goal - a.at) > 0.0005 || Math.abs(a.speed) > 0.001) rest = false;
      plane.style.transform = rest && !axis[0].goal && !axis[1].goal ? "" : `rotateX(${-35 * axis[1].at}deg) rotateY(${35 * axis[0].at}deg)`;
      moving = !rest;
      if (moving) requestAnimationFrame(step);
    };
    const go = (x, y) => {
      axis[0].goal = x;
      axis[1].goal = y;
      if (moving) return;
      moving = true;
      then = performance.now();
      requestAnimationFrame(step);
    };
    card.addEventListener("mousemove", (e) => {
      if (calm.matches || !mouse.matches) return;
      const r = card.getBoundingClientRect();
      go((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
    });
    card.addEventListener("mouseenter", () => {
      if (calm.matches || !mouse.matches) return;
      dots = Array.from({ length: 6 }, (_, i) => {
        const dot = document.createElement("div");
        dot.className = "particle";
        project.append(dot);
        const away = () => `calc(50% + ${Math.random() * 200 - 100}px)`;
        dot.animate(
          [
            { opacity: 0, transform: "translate(50%, 50%) scale(0)" },
            { opacity: 1, transform: `translate(${away()}, ${away()}) scale(1)` },
            { opacity: 0, transform: `translate(${away()}, ${away()}) scale(0)` },
          ],
          { duration: 2000, delay: i * 300, iterations: Infinity, easing: "ease-out", fill: "backwards" }
        );
        return dot;
      });
    });
    card.addEventListener("mouseleave", () => {
      go(0, 0);
      dots.forEach((dot) => dot.remove());
    });
  };
  all(".tilt").forEach(tilt);

  /* ---- Small details ---- */
  all("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  const clock = document.querySelector("[data-clock]");
  if (clock) {
    const tick = () => (clock.textContent = new Date().toLocaleTimeString([], { timeZone: "Africa/Lagos" }));
    tick();
    setInterval(tick, 1000);
  }
  document.querySelector("[data-top]")?.addEventListener("click", (e) => {
    e.preventDefault();
    scrollTo({ top: 0, behavior: calm.matches ? "auto" : "smooth" });
  });

  /* ---- Contact form ---- */
  const toast = (text, ok) => {
    document.querySelector(".toast")?.remove();
    const el = document.createElement("div");
    el.className = `toast ${ok ? "ok" : "error"}`;
    el.setAttribute("role", ok ? "status" : "alert");
    el.textContent = text;
    document.body.append(el);
    setTimeout(() => el.remove(), 6000);
  };
  const form = document.getElementById("contact-form");
  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const button = form.querySelector("[type=submit]");
    if (button.disabled) return;
    button.disabled = true;
    const data = Object.fromEntries(new FormData(form));
    data.seconds = Math.round(performance.now() / 1000);
    try {
      const res = await fetch("/api/project-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const reply = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(reply.message || "Something went wrong!");
      toast(`Thanks ${data.name} for reaching out! 🙌 We've received your message and will get back to you shortly.`, true);
      form.reset();
    } catch (err) {
      toast(err instanceof TypeError ? "Network error. Please check your internet connection." : err.message, false);
    } finally {
      button.disabled = false;
    }
  });
})();
