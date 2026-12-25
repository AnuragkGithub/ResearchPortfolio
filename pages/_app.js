import "../styles/globals.css";
import "../styles/homepage.css";
import { useState, useEffect, useRef } from "react";
import Head from "next/head";
import CustomCursor from "../components/CustomCursor";
import AcademicRail from "../components/AcademicRail";
import {
  playInteractionCue,
  startSoundscape,
  stopSoundscape,
} from "../components/soundscape";

function accentForeground(hex) {
  const channels = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
  const linear = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  );
  const luminance = 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  return luminance > 0.179 ? "#15201c" : "#ffffff";
}

export default function App({ Component, pageProps }) {
  const [mode, setMode] = useState("cyber");
  const [accent, setAccent] = useState("");
  const [highContrast, setHighContrast] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [preferencesReady, setPreferencesReady] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const welcomeRef = useRef(null);
  const showWelcome = preferencesReady && !hasEntered;

  useEffect(() => {
    try {
      const savedMode = window.localStorage.getItem("portfolio-theme");
      if (["light", "dark", "cyber"].includes(savedMode)) setMode(savedMode);
      const savedAccent = window.localStorage.getItem("portfolio-accent");
      if (/^#[0-9a-f]{6}$/i.test(savedAccent || "")) setAccent(savedAccent);
      setHighContrast(window.localStorage.getItem("portfolio-high-contrast") === "true");
      setSoundEnabled(window.localStorage.getItem("portfolio-sound") === "true");
    } catch {}
  }, []);

  useEffect(() => {
    setPreferencesReady(true);
  }, []);

  useEffect(() => {
    document.body.classList.remove(
      "cyber",
      "dark",
      "light"
    );

    document.body.classList.add("app", mode);
    try {
      window.localStorage.setItem("portfolio-theme", mode);
    } catch {}
  }, [mode]);

  useEffect(() => {
    try {
      if (accent) window.localStorage.setItem("portfolio-accent", accent);
      else window.localStorage.removeItem("portfolio-accent");
      window.localStorage.setItem("portfolio-high-contrast", String(highContrast));
      window.localStorage.setItem("portfolio-sound", String(soundEnabled));
    } catch {}
  }, [accent, highContrast, soundEnabled]);

  useEffect(() => {
    if (!showWelcome) return undefined;
    const buttons = welcomeRef.current?.querySelectorAll("button");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    buttons?.[0]?.focus();

    const trapFocus = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        return;
      }
      if (event.key !== "Tab" || !buttons?.length) return;
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", trapFocus);
    return () => {
      document.removeEventListener("keydown", trapFocus);
      document.body.style.overflow = previousOverflow;
    };
  }, [showWelcome]);

  useEffect(() => {
    if (!soundEnabled) {
      stopSoundscape();
      return undefined;
    }

    let previousScrollY = window.scrollY;
    let lastScrollCue = 0;
    let lastPointerCue = 0;

    const playScrollCue = () => {
      const nextScrollY = window.scrollY;
      if (Math.abs(nextScrollY - previousScrollY) < 70) return;
      previousScrollY = nextScrollY;
      const now = performance.now();
      if (now - lastScrollCue < 460) return;
      lastScrollCue = now;
      playInteractionCue("scroll");
    };

    const playPointerCue = (event) => {
      if (!event.isPrimary) return;
      if (event.pointerType === "mouse") {
        const element = event.target instanceof Element ? event.target : null;
        if (!element?.closest("a, button, summary, input, select")) return;
      }
      const now = performance.now();
      if (now - lastPointerCue < 240) return;
      lastPointerCue = now;
      playInteractionCue("touch");
    };

    window.addEventListener("scroll", playScrollCue, { passive: true });
    document.addEventListener("pointerdown", playPointerCue, { passive: true });
    return () => {
      window.removeEventListener("scroll", playScrollCue);
      document.removeEventListener("pointerdown", playPointerCue);
    };
  }, [soundEnabled]);

  const enterPortfolio = (withSound) => {
    setHasEntered(true);
    setSoundEnabled(withSound);
    try {
      window.localStorage.setItem("portfolio-start-choice", withSound ? "sound" : "silent");
    } catch {}
    if (withSound) startSoundscape();
    else stopSoundscape();
  };

  return (
    <div
      className={`app ${mode} ${accent ? "hasCustomAccent" : ""} ${highContrast ? "high-contrast" : ""}`}
      style={accent ? {
        "--user-accent": accent,
        "--user-accent-contrast": accentForeground(accent),
      } : undefined}
    >
      <Head>
        <title>Anurag Karmakar</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>
      <div className="appShellContent" aria-hidden={showWelcome ? "true" : undefined}>
        <AcademicRail />
        <div className="routeContent">
          <Component
            {...pageProps}
            mode={mode}
            setMode={setMode}
            accent={accent}
            setAccent={setAccent}
            highContrast={highContrast}
            setHighContrast={setHighContrast}
            soundEnabled={soundEnabled}
            setSoundEnabled={setSoundEnabled}
            startupDialogOpen={showWelcome}
          />
          <CustomCursor />
        </div>
      </div>
      {showWelcome && (
        <div className="welcomeGate">
          <section ref={welcomeRef} className="welcomeDialog" role="dialog" aria-modal="true" aria-labelledby="welcome-title">
            <div className="welcomeMark" aria-hidden="true">
              <img className="brandPortrait" src="/Formal%20Indian%20Business%20Portrait%20copy.png" alt="" />
            </div>
            <p className="welcomeEyebrow">ANURAG KARMAKAR / RESEARCH &amp; ENGINEERING</p>
            <h1 id="welcome-title">How would you like to enter?</h1>
            <div className="welcomeActions">
              <button type="button" className="welcomeQuiet" onClick={() => enterPortfolio(false)}>Enter quietly</button>
              <button type="button" className="welcomeSound" onClick={() => enterPortfolio(true)}>Enter with sound</button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}