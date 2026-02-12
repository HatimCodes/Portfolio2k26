import React, { useEffect, useMemo, useRef, useState } from "react";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(!!mq.matches);
    update();

    if (mq.addEventListener) mq.addEventListener("change", update);
    else mq.addListener(update);

    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", update);
      else mq.removeListener(update);
    };
  }, []);

  return reduced;
}

function Cursor({ char = "▍" }) {
  return (
    <span
      aria-hidden="true"
      className="tw-cursor inline-block align-baseline"
      style={{ width: "0.75ch" }}
    >
      {char}
    </span>
  );
}

export function Typewriter({
  text,
  start = true,
  speed = 22,
  showCursor = false,
  cursorChar = "▍",
  className = "",
}) {
  const reduced = usePrefersReducedMotion();
  const [out, setOut] = useState(reduced ? text : "");
  const iRef = useRef(0);
  const tRef = useRef(null);

  useEffect(() => {
    if (reduced) {
      setOut(text);
      return;
    }
    if (!start) return;

    iRef.current = 0;
    setOut("");

    const tick = () => {
      iRef.current += 1;
      setOut(text.slice(0, iRef.current));
      if (iRef.current < text.length) {
        tRef.current = window.setTimeout(tick, speed);
      }
    };

    tRef.current = window.setTimeout(tick, speed);

    return () => {
      if (tRef.current) window.clearTimeout(tRef.current);
    };
  }, [text, start, speed, reduced]);

  return (
    <span className={className}>
      {start || reduced ? out : ""}
      {showCursor && (start || reduced) ? <Cursor char={cursorChar} /> : null}
    </span>
  );
}

export function RotatingTypewriter({
  phrases,
  start = true,
  typeSpeed = 32,
  deleteSpeed = 18,
  holdDelay = 2000,
  cursorChar = "▍",
  className = "",
}) {
  const reduced = usePrefersReducedMotion();

  const safePhrases = useMemo(() => {
    const arr = Array.isArray(phrases) ? phrases.filter(Boolean) : [];
    return arr.length ? arr : [""];
  }, [phrases]);

  const [index, setIndex] = useState(0);
  const [out, setOut] = useState(reduced ? safePhrases[0] : "");
  const [mode, setMode] = useState("typing"); // typing | hold | deleting
  const tRef = useRef(null);

  useEffect(() => {
    if (reduced) {
      setOut(safePhrases[0] ?? "");
      return;
    }
    if (!start) return;

    setIndex(0);
    setOut("");
    setMode("typing");
  }, [start, reduced, safePhrases]);

  useEffect(() => {
    if (reduced || !start) return;

    const current = safePhrases[index] ?? "";

    const clear = () => {
      if (tRef.current) window.clearTimeout(tRef.current);
    };
    const schedule = (fn, ms) => {
      tRef.current = window.setTimeout(fn, ms);
    };

    clear();

    if (mode === "typing") {
      if (out.length < current.length) {
        schedule(() => setOut(current.slice(0, out.length + 1)), typeSpeed);
      } else {
        schedule(() => setMode("hold"), holdDelay);
      }
    } else if (mode === "hold") {
      schedule(() => setMode("deleting"), holdDelay);
    } else if (mode === "deleting") {
      if (out.length > 0) {
        schedule(() => setOut(current.slice(0, out.length - 1)), deleteSpeed);
      } else {
        setIndex((prev) => (prev + 1) % safePhrases.length);
        setMode("typing");
      }
    }

    return clear;
  }, [start, reduced, safePhrases, index, out, mode, typeSpeed, deleteSpeed, holdDelay]);

  const display = reduced ? (safePhrases[0] ?? "") : (start ? out : "");

  return (
    <span className={className}>
      {display}
      {!reduced ? <Cursor char={cursorChar} /> : null}
    </span>
  );
}
