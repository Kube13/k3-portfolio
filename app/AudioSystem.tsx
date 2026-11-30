"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SFX_ENABLED_KEY = "k3labs-sfx-enabled";
const SHELTER_VIDEO_ID = "HQnC1UHBvWA";

type SfxEngine = {
  context: AudioContext;
  master: GainNode;
  toneBus: GainNode;
};

function createSfxEngine(): SfxEngine {
  const context = new AudioContext();
  const master = context.createGain();
  const toneBus = context.createGain();
  const filter = context.createBiquadFilter();
  const delay = context.createDelay(0.8);
  const feedback = context.createGain();
  const wet = context.createGain();

  master.gain.value = 0.42;
  toneBus.gain.value = 1;

  filter.type = "lowpass";
  filter.frequency.value = 1800;
  filter.Q.value = 0.45;

  delay.delayTime.value = 0.16;
  feedback.gain.value = 0.18;
  wet.gain.value = 0.22;

  toneBus.connect(filter);
  filter.connect(master);

  filter.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(wet);
  wet.connect(master);

  master.connect(context.destination);

  return { context, master, toneBus };
}

function playTone(engine: SfxEngine, kind: "hover" | "click" | "boot" | "transition") {
  const { context, toneBus } = engine;
  if (context.state !== "running") return;
  const now = context.currentTime;

  const note = (
    frequency: number,
    start: number,
    duration: number,
    gainValue: number,
    type: OscillatorType = "sine",
    detune = 0,
  ) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.detune.value = detune;

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.028);
    gain.gain.exponentialRampToValueAtTime(Math.max(gainValue * 0.42, 0.0002), start + duration * 0.55);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    oscillator.connect(gain);
    gain.connect(toneBus);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.05);
  };

  const bloom = (
    root: number,
    start: number,
    duration: number,
    gainValue: number,
  ) => {
    note(root, start, duration, gainValue, "sine", -4);
    note(root * 1.5, start + 0.012, duration * 0.86, gainValue * 0.34, "triangle", 3);
    note(root * 2, start + 0.026, duration * 0.72, gainValue * 0.18, "sine", -2);
  };

  if (kind === "hover") {
    bloom(392, now, 0.18, 0.045);
    return;
  }

  if (kind === "click") {
    bloom(329.63, now, 0.24, 0.075);
    bloom(493.88, now + 0.055, 0.2, 0.032);
    return;
  }

  if (kind === "transition") {
    bloom(293.66, now, 0.3, 0.065);
    bloom(440, now + 0.07, 0.26, 0.045);
    return;
  }

  [261.63, 329.63, 392, 523.25].forEach((frequency, index) => {
    bloom(frequency, now + index * 0.085, 0.34, index === 3 ? 0.045 : 0.06);
  });
}

function getInteractiveTarget(target: Element) {
  return target.closest(
    "a[href], button:not([disabled]), [role='button'], summary, input:not([disabled]), select:not([disabled]), textarea:not([disabled]), label[for], [tabindex]:not([tabindex='-1']), [data-clickable='true']",
  );
}

export default function AudioSystem() {
  const introRef = useRef<HTMLDialogElement>(null);
  const sfxRef = useRef<SfxEngine | null>(null);
  const lastHoverRef = useRef(0);

  const [ready, setReady] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const [playerOpen, setPlayerOpen] = useState(false);

  const ensureSfx = useCallback(async () => {
    if (!sfxRef.current || sfxRef.current.context.state === "closed") {
      sfxRef.current = createSfxEngine();
    }
    if (sfxRef.current.context.state === "suspended") {
      await sfxRef.current.context.resume();
    }
    return sfxRef.current;
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        setSfxEnabled(window.localStorage.getItem(SFX_ENABLED_KEY) === "true");
      } catch {
        // The controls still work when storage is unavailable.
      }
      setReady(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(SFX_ENABLED_KEY, String(sfxEnabled));
    } catch {
      // The option remains active for this visit.
    }
    document.documentElement.dataset.sfxEnabled = String(sfxEnabled);
    window.dispatchEvent(new CustomEvent("k3:sfx-state", { detail: { enabled: sfxEnabled } }));
  }, [ready, sfxEnabled]);

  useEffect(() => {
    if (!ready || !sfxEnabled) return;

    const onClick = async (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const interactive = getInteractiveTarget(target);
      if (!interactive) return;

      try {
        const engine = await ensureSfx();
        const isNavigation = interactive.matches("a[href]") || interactive.getAttribute("role") === "link";
        playTone(engine, isNavigation ? "transition" : "click");
        const rect = interactive.getBoundingClientRect();
        window.dispatchEvent(new CustomEvent("k3:motion-ripple", {
          detail: {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
            kind: isNavigation ? "transition" : "click",
          },
        }));
      } catch {}
    };

    const onPointerOver = async (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const target = event.target;
      if (!(target instanceof Element)) return;

      const interactive = getInteractiveTarget(target);
      if (!interactive) return;

      const from = event.relatedTarget;
      if (from instanceof Node && interactive.contains(from)) return;

      const now = performance.now();
      if (now - lastHoverRef.current < 120) return;
      lastHoverRef.current = now;

      try {
        const engine = await ensureSfx();
        playTone(engine, "hover");
        const rect = interactive.getBoundingClientRect();
        window.dispatchEvent(new CustomEvent("k3:motion-ripple", {
          detail: {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
            kind: "hover",
          },
        }));
      } catch {}
    };

    document.addEventListener("click", onClick);
    document.addEventListener("pointerover", onPointerOver);

    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerover", onPointerOver);
    };
  }, [ensureSfx, ready, sfxEnabled]);

  useEffect(() => () => {
    if (sfxRef.current && sfxRef.current.context.state !== "closed") {
      void sfxRef.current.context.close();
    }
  }, []);

  const replayIntro = async () => {
    introRef.current?.showModal();
    if (sfxEnabled) {
      try {
        playTone(await ensureSfx(), "boot");
      } catch {}
    }
  };

  return (
    <footer className="site-extras shell" aria-label="Site extras">
      <details>
        <summary>Site effects &amp; soundtrack</summary>
        <div className="site-extras-actions">
          <button type="button" aria-pressed={sfxEnabled} disabled={!ready} onClick={() => setSfxEnabled(!sfxEnabled)}>
            Interface sounds
          </button>
          <button type="button" onClick={() => void replayIntro()}>Replay intro</button>
          <button type="button" aria-expanded={playerOpen} onClick={() => setPlayerOpen(!playerOpen)}>
            {playerOpen ? "Close soundtrack player" : "Open soundtrack player"}
          </button>
        </div>
        {playerOpen && (
          <iframe
            src={`https://www.youtube.com/embed/${SHELTER_VIDEO_ID}?playsinline=1&rel=0`}
            title="Porter Robinson and Madeon — Shelter"
            allow="encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
      </details>
      <dialog ref={introRef} className="site-intro-dialog" aria-labelledby="site-intro-title">
        <div className="k3-boot-mark" id="site-intro-title">K3LABS</div>
        <div className="k3-boot-bar" aria-hidden="true"><i /></div>
        <form method="dialog"><button type="submit">Return to portfolio</button></form>
      </dialog>
    </footer>
  );
}
