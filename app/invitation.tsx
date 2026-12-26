"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { nikah } from "@/lib/wedding";

function activate(main: HTMLElement, sound: HTMLButtonElement | null) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const phone = matchMedia("(max-width: 760px)");
  const runway = main.querySelector<HTMLElement>(".runway")!;
  const stage = main.querySelector<HTMLElement>(".stage")!;
  const rail = main.querySelector<HTMLElement>(".rail")!;
  const cards = rail.querySelectorAll(".event");
  const listeners = new AbortController();
  const { signal } = listeners;
  let observer: IntersectionObserver | undefined;
  let distance = 0,
    pin = 0,
    travel = 0,
    frame = 0,
    ticking = false;
  function reveal() {
    const targets = Array.from(main.querySelectorAll<HTMLElement>(".reveal,.night"));
    if (reduce.matches || !window.IntersectionObserver) {
      targets.forEach((n) => n.classList.add("seen"));
      return;
    }
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("seen");
          observer?.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    targets.forEach((node, i) => {
      const previous = targets[i - 1];
      if (previous && previous.parentElement === node.parentElement) {
        const delay = parseFloat(previous.style.getPropertyValue("--delay")) || 0;
        node.style.setProperty("--delay", Math.min(delay + 0.12, 0.46) + "s");
      }
      observer?.observe(node);
    });
    main
      .querySelectorAll(".kin")
      .forEach((n) =>
        n
          .querySelectorAll<HTMLElement>(":scope > *")
          .forEach((item, i) => item.style.setProperty("--order", String(i))),
      );
  }

  // Convert vertical travel over the pinned section to three centered cards.
  // Phones, short screens, and reduced-motion mode use native horizontal swipe instead.
  const clamp = (n: number) => Math.min(1, Math.max(0, n));
  function render() {
    ticking = false;
    if (travel) {
      const p = clamp((pin - runway.getBoundingClientRect().top) / travel);
      const slide = 0.5 * (clamp((p - 0.04) / 0.34) + clamp((p - 0.52) / 0.34));
      rail.scrollLeft = distance * slide;
    }
    const under = document.elementFromPoint(20, innerHeight - 36);
    sound?.classList.toggle("on-light", !!under?.closest(".paper,.reply,footer"));
  }
  function schedule() {
    if (!ticking) {
      ticking = true;
      frame = requestAnimationFrame(render);
    }
  }
  function size() {
    const h = stage.offsetHeight;
    pin = Math.max(12, (innerHeight - h) / 2);
    distance = rail.scrollWidth - rail.clientWidth;
    travel =
      !reduce.matches && !phone.matches && innerHeight > h + 32 && distance > 10
        ? Math.max(distance * 1.31, innerHeight * 0.95)
        : 0;
    runway.classList.toggle("pinned", travel > 0);
    runway.style.setProperty("--pin", pin + "px");
    runway.style.height = travel ? travel + h + "px" : "";
    schedule();
  }
  function choose(step: number) {
    const current = Math.round((2 * rail.scrollLeft) / Math.max(1, distance));
    const next = Math.max(0, Math.min(cards.length - 1, current + step));
    if (!travel) rail.scrollTo({ left: (next * distance) / 2, behavior: reduce.matches ? "auto" : "smooth" });
    else {
      const y = scrollY + runway.getBoundingClientRect().top - pin;
      window.scrollTo({ top: y + [0, 0.45, 0.91][next] * travel, behavior: "smooth" });
    }
  }
  function keydown(e: KeyboardEvent) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    choose(e.key === "ArrowLeft" ? -1 : 1);
  }
  let touch: Touch | null = null;
  rail.addEventListener(
    "touchstart",
    (e) => {
      touch = e.touches[0];
    },
    { passive: true, signal },
  );
  rail.addEventListener(
    "touchend",
    (e) => {
      if (!touch || !travel) return;
      const dx = touch.clientX - e.changedTouches[0].clientX;
      const dy = touch.clientY - e.changedTouches[0].clientY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) choose(Math.sign(dx));
      touch = null;
    },
    { passive: true, signal },
  );

  reveal();
  size();
  rail.addEventListener("keydown", keydown, { signal });
  window.addEventListener("scroll", schedule, { passive: true, signal });
  window.addEventListener("resize", size, { signal });
  reduce.addEventListener?.("change", size, { signal });
  phone.addEventListener?.("change", size, { signal });
  document.fonts.ready.then(() => {
    if (!signal.aborted) size();
  });
  return () => {
    listeners.abort();
    observer?.disconnect();
    cancelAnimationFrame(frame);
  };
}

export function Entrance({ hasMusic, children }: { hasMusic: boolean; children: ReactNode }) {
  const [entered, setEntered] = useState(false);
  const [music, setMusic] = useState(true);
  const main = useRef<HTMLElement>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const sound = useRef<HTMLButtonElement>(null);
  const track = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    const restoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    root.classList.add("live");
    const content = main.current!;
    content.inert = true;
    return () => {
      root.classList.remove("live", "entered");
      history.scrollRestoration = restoration;
      content.inert = false;
    };
  }, []);
  useEffect(() => {
    if (!entered) return;
    document.documentElement.classList.add("entered");
    const content = main.current!;
    content.inert = false;
    content.querySelector<HTMLElement>(".court")?.focus({ preventScroll: true });
    const cover = curtain.current!;
    const timer = window.setTimeout(
      () => {
        cover.hidden = true;
      },
      matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1270,
    );
    const cleanup = activate(content, sound.current);
    return () => {
      window.clearTimeout(timer);
      cleanup();
    };
  }, [entered]);

  function play() {
    const audio = track.current;
    if (!audio) return;
    audio.volume = 0.48;
    audio.play().catch(() => setMusic(false));
  }
  function toggleMusic() {
    setMusic(!music);
    if (music) track.current?.pause();
    else if (entered) play();
  }
  function enter() {
    if (entered) return;
    if (music) play();
    setEntered(true);
  }
  return (
    <>
      <div
        ref={curtain}
        className="curtain"
        aria-hidden={entered}
        role="region"
        aria-label="Wedding invitation"
      >
        <div>
          <p lang="ar" className="verse" data-verse="﴿وَخَلَقْنَاكُمْ أَزْوَاجًا﴾">
            ﴿وَخَلَقْنَاكُمْ أَزْوَاجًا﴾
          </p>
          <p className="meaning">“And We created you in pairs.”</p>
          <p className="citation">— Surah An-Naba (78:8)</p>
          <button className="enter" onClick={enter}>
            Enter Invitation
          </button>
        </div>
      </div>
      {hasMusic && (
        <button
          ref={sound}
          onClick={toggleMusic}
          type="button"
          className="music"
          aria-pressed={music}
          aria-label={music ? "Turn the music off" : "Turn the music on"}
        >
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 9h4l5-5v16l-5-5H3Z" />
            <path className="playing" d="M16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14" />
            <path className="muted" d="m16 9 6 6m0-6-6 6" />
          </svg>
        </button>
      )}
      <div className="atmosphere" aria-hidden="true">
        <i className="wander"></i>
        <i className="wander"></i>
        <i className="wander"></i>
        {[6, 19, 32, 44, 56, 68, 81, 93, 9, 35, 59, 84].map((left, i) => (
          <i
            key={left}
            className="spark"
            style={
              {
                left: left + "%",
                width: 8 + (i % 4),
                "--lag": -((i * 7.4) % 23) + "s",
                "--time": 18 + (i % 8) + "s",
              } as CSSProperties
            }
          />
        ))}
      </div>
      <main ref={main}>{children}</main>
      {hasMusic && <audio ref={track} id="instrumental" loop preload="none" src="/music.mp3" />}
    </>
  );
}

const target = Date.parse(nikah.start);

export function Countdown() {
  const [seconds, setSeconds] = useState<number | null>(null);
  useEffect(() => {
    function tick() {
      const left = Math.max(0, Math.ceil((target - Date.now()) / 1000));
      setSeconds(left);
      if (!left) window.clearInterval(timer);
    }
    const timer = window.setInterval(tick, 1000);
    tick();
    return () => window.clearInterval(timer);
  }, []);

  const remaining = seconds ?? 0;
  const values = [
    Math.floor(remaining / 86400),
    Math.floor(remaining / 3600) % 24,
    Math.floor(remaining / 60) % 60,
    remaining % 60,
  ];

  return (
    <div className="digits reveal" role="timer" data-start={nikah.start}>
      {seconds === 0
        ? "The Nikah has begun"
        : ["Days", "Hours", "Minutes", "Seconds"].map((unit, i) => (
            <p key={unit}>
              <b>{String(values[i]).padStart(2, "0")}</b>
              {unit}
            </p>
          ))}
    </div>
  );
}
