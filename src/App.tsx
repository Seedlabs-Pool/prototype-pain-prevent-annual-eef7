import { useMemo, useRef, useState } from "react";
import { c, globalCss } from "./theme";
import { STEPS, bundle, cohort, questions, scoreAssessment, vignettes } from "./assessment";
import type { Answers } from "./assessment";

type IconName =
  | "moon"
  | "wave"
  | "steps"
  | "check"
  | "clock"
  | "shield"
  | "arrow"
  | "chart"
  | "users"
  | "list";

function Icon({ name, size = 20, color = c.teal }: { name: IconName; size?: number; color?: string }) {
  const s = {
    fill: "none",
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flex: "0 0 auto" }}>
      {name === "moon" && <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" {...s} />}
      {name === "wave" && <path d="M3 12c2-3.2 4-3.2 6 0s4 3.2 6 0 4-3.2 6 0" {...s} />}
      {name === "steps" && <path d="M4 20h4v-4h4v-4h4V8h4" {...s} />}
      {name === "check" && <path d="M5 13l4 4L19 7" {...s} />}
      {name === "clock" && (
        <>
          <circle cx="12" cy="12" r="8.5" {...s} />
          <path d="M12 8v4.5l3 2" {...s} />
        </>
      )}
      {name === "shield" && <path d="M12 3l7 3v6c0 4.6-3 7.6-7 9-4-1.4-7-4.4-7-9V6l7-3Z" {...s} />}
      {name === "arrow" && <path d="M5 12h14M13 6l6 6-6 6" {...s} />}
      {name === "chart" && <path d="M4 20V10M10 20V4M16 20v-7M2 20h20" {...s} />}
      {name === "users" && (
        <>
          <circle cx="9" cy="8" r="3.2" {...s} />
          <path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6" {...s} />
          <path d="M16 5.2a3.2 3.2 0 0 1 0 5.9M17.5 14.6c2.3.5 3.6 2 4 4.4" {...s} />
        </>
      )}
      {name === "list" && (
        <>
          <path d="M9 6h11M9 12h11M9 18h11" {...s} />
          <path d="M4 6h.01M4 12h.01M4 18h.01" {...s} strokeWidth={2.6} />
        </>
      )}
    </svg>
  );
}

function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 34 34" role="img" aria-label="Pain-Prevent logo">
      <rect x="1.5" y="1.5" width="31" height="31" rx="9" fill={c.teal} />
      <path
        d="M7 17h4.5l2.5-6 3.5 12 3-6H27"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionHead({ eyebrow, title, blurb }: { eyebrow: string; title: string; blurb: string }) {
  return (
    <div style={{ maxWidth: 740 }}>
      <span className="pp-chip" style={{ background: c.tealTint, color: c.teal, marginBottom: 14 }}>
        {eyebrow}
      </span>
      <h2 style={{ fontSize: "clamp(26px, 3.6vw, 36px)", lineHeight: 1.18, letterSpacing: "-0.3px", marginBottom: 12 }}>
        {title}
      </h2>
      <p style={{ fontSize: 17, color: c.inkSoft }}>{blurb}</p>
    </div>
  );
}

function Header() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 30,
        background: "rgba(247,244,238,0.94)",
        backdropFilter: "blur(8px)",
        borderBottom: `1px solid ${c.line}`,
      }}
    >
      <div
        className="pp-wrap"
        style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap", padding: "12px 20px" }}
      >
        <a
          href="#top"
          style={{ display: "flex", alignItems: "center", gap: 11, textDecoration: "none", color: "inherit", marginRight: "auto" }}
        >
          <Logo />
          <span>
            <strong style={{ fontSize: 18, letterSpacing: "-0.2px", display: "block", lineHeight: 1.2 }}>Pain-Prevent</strong>
            <span style={{ fontSize: 13, color: c.inkSoft, display: "block", lineHeight: 1.3 }}>
              Annual chronic-pain risk visit · adult ADHD
            </span>
          </span>
        </a>
        <nav className="pp-nav" aria-label="Main navigation" style={{ display: "flex", gap: 20, alignItems: "center" }}>
          <a className="pp-navlink" href="#how">How it works</a>
          <a className="pp-navlink" href="#screen">The screen</a>
          <a className="pp-navlink" href="#program">Program view</a>
          <a className="pp-navlink" href="#evidence">Evidence</a>
          <a className="pp-navlink" href="#faq">FAQ</a>
        </nav>
        <a
          href="#screen"
          className="pp-btn pp-btn-primary"
          data-cta="header-run-screen"
          style={{ textDecoration: "none", padding: "10px 16px", fontSize: 15.5 }}
        >
          Run the screen
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section style={{ padding: "72px 0 64px", background: `linear-gradient(180deg, ${c.tealTint} 0%, ${c.cream} 100%)` }}>
      <div className="pp-wrap pp-hero">
        <div>
          <span className="pp-chip" style={{ background: c.teal, color: "#FFFFFF", marginBottom: 18 }}>
            <Icon name="shield" size={15} color="#FFFFFF" /> Preventive add-on for adult ADHD programs
          </span>
          <h1
            style={{
              fontSize: "clamp(32px, 5.4vw, 50px)",
              lineHeight: 1.12,
              letterSpacing: "-0.5px",
              marginBottom: 18,
            }}
          >
            Stop chronic pain before it starts — inside the annual ADHD visit.
          </h1>
          <p style={{ fontSize: "clamp(16px, 2vw, 19px)", color: c.inkSoft, maxWidth: 560, marginBottom: 26 }}>
            Pain-Prevent adds a four-minute risk screen to routine adult ADHD care, stratifies each patient into two
            tracks, and starts low-intensity prevention — sleep, stress, graded activity — where the at-risk
            population already sits.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
            <a
              href="#screen"
              className="pp-btn pp-btn-primary"
              data-cta="hero-run-screen"
              style={{ textDecoration: "none", fontSize: 17, padding: "14px 24px" }}
            >
              Run the demo screen <Icon name="arrow" size={18} color="#FFFFFF" />
            </a>
            <a href="#how" className="pp-btn pp-btn-ghost" style={{ textDecoration: "none" }}>
              See how it works
            </a>
          </div>
          <p style={{ fontSize: 15, color: c.inkSoft, display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
            <Icon name="check" size={16} /> Questionnaire-based · no blood tests · no new medications
          </p>
        </div>
        <div className="pp-card" style={{ padding: 22, boxShadow: "0 20px 44px rgba(19,37,47,0.12)" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 10,
              flexWrap: "wrap",
              marginBottom: 14,
            }}
          >
            <span className="pp-chip" style={{ background: c.tealTint, color: c.teal }}>Annual visit · output preview</span>
            <span style={{ fontSize: 14, color: c.inkSoft, fontWeight: 600 }}>4-minute screen</span>
          </div>
          <p style={{ fontWeight: 700, fontSize: 17 }}>Jordan T. · 22 · first adult-program visit</p>
          <p style={{ fontSize: 15, color: c.inkSoft, marginBottom: 16 }}>
            Transition-age hand-off from pediatric ADHD care
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              flexWrap: "wrap",
              padding: "14px 16px",
              background: c.amberTint,
              borderRadius: 14,
              marginBottom: 16,
            }}
          >
            <span style={{ fontSize: 34, fontWeight: 800, color: c.amber, lineHeight: 1 }}>7</span>
            <div>
              <strong style={{ fontSize: 15.5, color: c.amber }}>of 25 · Elevated risk</strong>
              <p style={{ fontSize: 15, color: c.inkSoft }}>Widespread pain · under 6 hours sleep · study overload</p>
            </div>
          </div>
          <div style={{ display: "grid", gap: 8 }}>
            {bundle.map((m) => (
              <div key={m.id} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15, fontWeight: 600 }}>
                <span
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 9,
                    background: c.tealTint,
                    color: c.teal,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon name={m.icon} size={17} />
                </span>
                {m.title}
              </div>
            ))}
          </div>
          <p style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${c.line}`, fontSize: 15, color: c.inkSoft }}>
            Bundle starts today · re-assessed at the next annual ADHD visit
          </p>
        </div>
      </div>
    </section>
  );
}

const flow: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "list",
    title: "Screen at the annual visit",
    text: "A four-minute questionnaire completed during rooming: pain sites and duration, sensitization signs, sleep quality, and stress load.",
  },
  {
    icon: "chart",
    title: "Stratify into two tracks",
    text: "A transparent point score places each patient in Track A (low risk, annual re-screen) or Track B (elevated risk, early intervention).",
  },
  {
    icon: "shield",
    title: "Act on modifiable factors",
    text: "Track B starts a 12-week bundle — sleep regularization, stress reduction, graded activity — coordinated with existing ADHD treatment.",
  },
  {
    icon: "clock",
    title: "Re-assess next year",
    text: "Both tracks repeat the screen at the next annual visit, so prevention rides the cadence the program already runs.",
  },
];

function HowItWorks() {
  return (
    <section id="how" style={{ padding: "72px 0" }}>
      <div className="pp-wrap">
        <SectionHead
          eyebrow="How it works"
          title="Prevention that rides the visit you already run"
          blurb="No new clinic, no new infrastructure. The module plugs into the annual adult ADHD visit — with transition-age patients as the natural first screen."
        />
        <div className="pp-grid-3" style={{ marginTop: 28 }}>
          {flow.map((f, i) => (
            <div key={f.title} className="pp-card" style={{ padding: 22 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <span
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    background: c.tealTint,
                    color: c.teal,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon name={f.icon} size={22} />
                </span>
                <span style={{ fontSize: 13, fontWeight: 800, color: c.inkSoft }}>STEP {i + 1}</span>
              </div>
              <h3 style={{ fontSize: 17.5, marginBottom: 8 }}>{f.title}</h3>
              <p style={{ fontSize: 15.5, color: c.inkSoft }}>{f.text}</p>
            </div>
          ))}
        </div>
        <h3 style={{ fontSize: 20, marginTop: 36, marginBottom: 6 }}>Two tracks, one cadence</h3>
        <div className="pp-grid-2" style={{ marginTop: 14 }}>
          <div className="pp-card" style={{ padding: 22, borderTop: `4px solid ${c.green}` }}>
            <span className="pp-chip" style={{ background: c.greenTint, color: c.green, marginBottom: 12 }}>
              Track A · low risk
            </span>
            <h4 style={{ fontSize: 17, marginBottom: 8 }}>Annual re-screen</h4>
            <p style={{ fontSize: 15.5, color: c.inkSoft }}>
              No extra appointments. The screen repeats at next year's visit, with a one-page sleep and stress handout
              given today.
            </p>
          </div>
          <div className="pp-card" style={{ padding: 22, borderTop: `4px solid ${c.amber}` }}>
            <span className="pp-chip" style={{ background: c.amberTint, color: c.amber, marginBottom: 12 }}>
              Track B · elevated risk
            </span>
            <h4 style={{ fontSize: 17, marginBottom: 8 }}>Early-intervention bundle</h4>
            <p style={{ fontSize: 15.5, color: c.inkSoft }}>
              Twelve weeks of sleep regularization, stress reduction and graded activity — low-intensity,
              questionnaire-driven, and coordinated with existing ADHD care.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScreenDemo() {
  const [answers, setAnswers] = useState<Answers>({});
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement | null>(null);

  const stepQuestions = questions.filter((q) => q.step === step);
  const current = STEPS.find((s) => s.n === step);
  const result = useMemo(() => scoreAssessment(answers), [answers]);
  const progress = done ? 100 : Math.round(((step - 1) / 3) * 100);

  function toggle(qid: string, choiceId: string, multi: boolean, noneId?: string) {
    setError("");
    setAnswers((prev) => {
      const cur = prev[qid] ?? [];
      if (!multi) return { ...prev, [qid]: [choiceId] };
      if (noneId && choiceId === noneId) return { ...prev, [qid]: [noneId] };
      const next = cur.includes(choiceId)
        ? cur.filter((x) => x !== choiceId)
        : [...cur.filter((x) => x !== noneId), choiceId];
      return { ...prev, [qid]: next };
    });
  }

  function nextStep() {
    const unanswered = stepQuestions.filter((q) => (answers[q.id] ?? []).length === 0);
    if (unanswered.length > 0) {
      setError("Please answer every question on this step to continue.");
      return;
    }
    setError("");
    if (step < 3) {
      setStep(step + 1);
    } else {
      setDone(true);
      window.setTimeout(() => {
        if (resultRef.current) resultRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  }

  function restart() {
    setAnswers({});
    setStep(1);
    setDone(false);
    setError("");
    setCopied(false);
  }

  async function copySummary() {
    const lines = [
      "PAIN-PREVENT — ANNUAL CHRONIC-PAIN RISK SCREEN",
      `Risk score: ${result.total} of ${result.maxTotal}`,
      `Track: ${result.elevated ? "B — Elevated risk, early-intervention bundle" : "A — Low risk, annual re-screen"}`,
      ...(result.reasons.length > 0
        ? ["Flagged factors:", ...result.reasons.map((r) => `- ${r}`)]
        : ["No modifiable risk factors flagged."]),
      result.elevated
        ? "Plan: 12-week bundle — sleep regularization, stress reduction, graded activity. Re-assess at next annual ADHD visit."
        : "Plan: re-screen at next annual ADHD visit. Sleep and stress handout given.",
    ].join("\n");
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(lines);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } else {
        setError("Copying is not available in this browser — the summary is shown on screen.");
      }
    } catch {
      setError("Copying is not available in this browser — the summary is shown on screen.");
    }
  }

  return (
    <section id="screen" style={{ padding: "72px 0", background: c.white }}>
      <div className="pp-wrap">
        <SectionHead
          eyebrow="Interactive demo"
          title="The four-minute screen, as a patient sees it"
          blurb="Answer as a hypothetical patient — every option carries a transparent point weight, and the track plus plan appear the moment you finish."
        />
        <div className="pp-card" style={{ padding: "clamp(18px, 4vw, 32px)", marginTop: 28 }}>
          {!done ? (
            <>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 10,
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 16,
                }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {STEPS.map((s) => (
                    <span
                      key={s.n}
                      className="pp-chip"
                      style={{ background: s.n === step ? c.teal : c.tealTint, color: s.n === step ? "#FFFFFF" : c.teal }}
                    >
                      {s.n}. {s.title}
                    </span>
                  ))}
                </div>
                <span style={{ fontSize: 15, color: c.inkSoft, fontWeight: 600 }}>Step {step} of 3</span>
              </div>
              <div style={{ height: 8, background: c.tealTint, borderRadius: 999, marginBottom: 14, overflow: "hidden" }}>
                <div
                  style={{
                    width: `${progress}%`,
                    height: "100%",
                    background: c.teal,
                    borderRadius: 999,
                    transition: "width 0.3s ease",
                  }}
                />
              </div>
              {current ? (
                <p style={{ fontSize: 15, color: c.inkSoft, marginBottom: 22 }}>{current.blurb}</p>
              ) : null}

              <div className="pp-questions">
                {stepQuestions.map((q) => (
                  <fieldset key={q.id}>
                    <legend style={{ fontWeight: 700, fontSize: 16.5, lineHeight: 1.35 }}>{q.prompt}</legend>
                    <p style={{ color: c.inkSoft, fontSize: 15, marginTop: 6, marginBottom: 12 }}>{q.help}</p>
                    <div style={{ display: "grid", gap: 8 }}>
                      {q.choices.map((ch) => {
                        const checked = (answers[q.id] ?? []).includes(ch.id);
                        return (
                          <label
                            key={ch.id}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 10,
                              padding: "12px 14px",
                              border: `1.5px solid ${checked ? c.teal : c.line}`,
                              borderRadius: 12,
                              background: checked ? c.tealTint : c.white,
                              cursor: "pointer",
                              fontSize: 15.5,
                              lineHeight: 1.4,
                            }}
                          >
                            <input
                              type={q.multi ? "checkbox" : "radio"}
                              name={q.id}
                              checked={checked}
                              onChange={() => toggle(q.id, ch.id, q.multi, q.noneId)}
                              style={{ accentColor: c.teal, width: 18, height: 18, flex: "0 0 auto", margin: 0 }}
                            />
                            <span>{ch.label}</span>
                            {ch.points > 0 ? (
                              <span
                                style={{
                                  marginLeft: "auto",
                                  fontSize: 12.5,
                                  fontWeight: 800,
                                  color: c.teal,
                                  background: c.tealTint,
                                  borderRadius: 999,
                                  padding: "2px 8px",
                                  flex: "0 0 auto",
                                }}
                              >
                                +{ch.points}
                              </span>
                            ) : null}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                ))}
              </div>

              {error ? (
                <p role="alert" style={{ marginTop: 16, color: c.amber, fontWeight: 600, fontSize: 15 }}>
                  {error}
                </p>
              ) : null}

              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
                <button className="pp-btn pp-btn-ghost" onClick={() => setStep(step - 1)} disabled={step === 1}>
                  Back
                </button>
                <button className="pp-btn pp-btn-primary" onClick={nextStep}>
                  {step < 3 ? "Continue" : "See risk track"} <Icon name="arrow" size={18} color="#FFFFFF" />
                </button>
              </div>
            </>
          ) : (
            <div ref={resultRef} style={{ display: "grid", gap: 24 }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14 }}>
                <span
                  className="pp-chip"
                  style={{
                    background: result.elevated ? c.amberTint : c.greenTint,
                    color: result.elevated ? c.amber : c.green,
                    fontSize: 14,
                    padding: "6px 14px",
                  }}
                >
                  {result.elevated ? "Track B — Elevated risk" : "Track A — Low risk"}
                </span>
                <strong style={{ fontSize: 19 }}>{result.headline}</strong>
              </div>

              <div className="pp-grid-2">
                <div className="pp-card" style={{ padding: 20 }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
                    <span
                      style={{
                        fontSize: 40,
                        fontWeight: 800,
                        color: result.elevated ? c.amber : c.green,
                        lineHeight: 1,
                      }}
                    >
                      {result.total}
                    </span>
                    <span style={{ color: c.inkSoft, fontWeight: 600, fontSize: 15.5 }}>
                      of {result.maxTotal} risk points
                    </span>
                  </div>
                  <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
                    {result.byDomain.map((d) => (
                      <div key={d.domain}>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: 15, marginBottom: 4 }}>
                          <span style={{ fontWeight: 600 }}>{d.domain}</span>
                          <span style={{ color: c.inkSoft, whiteSpace: "nowrap" }}>
                            {d.points} / {d.max}
                          </span>
                        </div>
                        <div style={{ height: 8, background: c.tealTint, borderRadius: 999, overflow: "hidden" }}>
                          <div
                            style={{
                              width: `${d.max > 0 ? Math.round((d.points / d.max) * 100) : 0}%`,
                              height: "100%",
                              background: c.teal,
                              borderRadius: 999,
                              transition: "width 0.3s ease",
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <p style={{ marginTop: 16, fontSize: 14.5, color: c.inkSoft }}>
                    Elevated track at 4 or more points, or two or more sensitization signs.
                  </p>
                </div>

                <div className="pp-card" style={{ padding: 20 }}>
                  <h3 style={{ fontSize: 17, marginBottom: 10 }}>What drove this result</h3>
                  {result.reasons.length > 0 ? (
                    <ul style={{ paddingLeft: 20, display: "grid", gap: 8, fontSize: 15.5 }}>
                      {result.reasons.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  ) : (
                    <p style={{ fontSize: 15.5, color: c.inkSoft }}>
                      No modifiable risk factors flagged at this visit. Re-screen in 12 months.
                    </p>
                  )}
                  {result.sensitizationCount >= 2 ? (
                    <p style={{ marginTop: 12, fontSize: 15, color: c.amber, fontWeight: 600 }}>
                      Two or more sensitization signs elevate the track on their own, regardless of total score.
                    </p>
                  ) : null}
                </div>
              </div>

              {result.elevated ? (
                <div>
                  <h3 style={{ fontSize: 19, marginBottom: 6 }}>The early-intervention bundle</h3>
                  <p style={{ color: c.inkSoft, fontSize: 15.5, marginBottom: 16 }}>
                    Twelve weeks of low-intensity action on the modifiable factors — coordinated with the patient's
                    existing ADHD treatment, with no new prescriptions.
                  </p>
                  <div className="pp-grid-3">
                    {bundle.map((m) => (
                      <div key={m.id} className="pp-card" style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span
                            style={{
                              width: 40,
                              height: 40,
                              borderRadius: 12,
                              background: c.tealTint,
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: c.teal,
                              flex: "0 0 auto",
                            }}
                          >
                            <Icon name={m.icon} size={22} />
                          </span>
                          <h4 style={{ fontSize: 17 }}>{m.title}</h4>
                        </div>
                        <p style={{ fontSize: 15, color: c.inkSoft }}>{m.what}</p>
                        <ul style={{ paddingLeft: 18, display: "grid", gap: 8, fontSize: 15 }}>
                          {m.actions.map((a) => (
                            <li key={a}>{a}</li>
                          ))}
                        </ul>
                        <p style={{ fontSize: 13.5, fontWeight: 700, color: c.teal, marginTop: "auto" }}>{m.cadence}</p>
                      </div>
                    ))}
                  </div>
                  <div
                    className="pp-card"
                    style={{ marginTop: 16, padding: 16, background: c.tealTint, border: "none", display: "flex", gap: 10, alignItems: "flex-start" }}
                  >
                    <span style={{ marginTop: 2, color: c.teal }}>
                      <Icon name="clock" size={20} />
                    </span>
                    <p style={{ fontSize: 15.5 }}>
                      <strong>Re-assessment:</strong> repeat the full screen at the next annual ADHD visit
                      {result.total >= 8 ? " — and at 6 months, because this score is high" : ""}. Escalate to
                      specialty pain care only if pain persists or worsens despite the bundle.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="pp-card" style={{ padding: 22, display: "grid", gap: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                    <span className="pp-chip" style={{ background: c.greenTint, color: c.green, fontSize: 14, padding: "6px 14px" }}>
                      Track A
                    </span>
                    <h3 style={{ fontSize: 19 }}>Annual re-screen</h3>
                  </div>
                  <p style={{ fontSize: 15.5, color: c.inkSoft }}>
                    Low-risk patients stay on the annual cadence already built into the ADHD visit — no extra
                    appointments, no monitoring burden.
                  </p>
                  <ul style={{ paddingLeft: 20, display: "grid", gap: 8, fontSize: 15.5 }}>
                    <li>Re-screen at the next annual ADHD visit, in 12 months</li>
                    <li>One-page sleep and stress handout given today</li>
                    <li>Standing advice: consistent wake time and regular movement breaks</li>
                    <li>Earlier re-screen if any pain lasts beyond four weeks or sleep collapses</li>
                  </ul>
                </div>
              )}

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <button className="pp-btn pp-btn-ghost" onClick={copySummary}>
                  <Icon name="check" size={18} /> {copied ? "Summary copied" : "Copy clinician summary"}
                </button>
                <button className="pp-btn pp-btn-ghost" onClick={restart}>
                  Start over
                </button>
              </div>
              <p style={{ fontSize: 14.5, color: c.inkSoft }}>
                Prototype only — scores, thresholds and plans shown here are illustrative, not clinical guidance.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ProgramView() {
  const stats = [
    { value: String(cohort.screened), label: "adults screened per year" },
    { value: `${cohort.elevatedPct}%`, label: "stratified to Track B" },
    { value: `${cohort.medianMinutes} min`, label: "median screen time" },
    { value: String(cohort.labOrders), label: "lab orders or new prescriptions" },
  ];
  return (
    <section id="program" style={{ padding: "72px 0", background: c.tealTint }}>
      <div className="pp-wrap">
        <SectionHead
          eyebrow="Program view"
          title="What one program's annual cycle looks like"
          blurb="Illustrative panel data for a single adult ADHD practice running Pain-Prevent across its annual visits."
        />
        <div className="pp-grid-3" style={{ marginTop: 28 }}>
          {stats.map((s) => (
            <div key={s.label} className="pp-card" style={{ padding: 20 }}>
              <p style={{ fontSize: 34, fontWeight: 800, color: c.teal, lineHeight: 1.1 }}>{s.value}</p>
              <p style={{ fontSize: 15, color: c.inkSoft, marginTop: 6 }}>{s.label}</p>
            </div>
          ))}
        </div>
        <div className="pp-card" style={{ padding: 22, marginTop: 20 }}>
          <h3 style={{ fontSize: 18 }}>Most common modifiable factors in Track B patients</h3>
          <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
            {cohort.factors.map((f) => (
              <div key={f.label}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: 15, marginBottom: 4 }}>
                  <span style={{ fontWeight: 600 }}>{f.label}</span>
                  <span style={{ color: c.inkSoft, whiteSpace: "nowrap" }}>{f.pct}%</span>
                </div>
                <div style={{ height: 10, background: c.tealTint, borderRadius: 999 }}>
                  <div style={{ width: `${f.pct}%`, height: "100%", background: c.teal, borderRadius: 999 }} />
                </div>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 16, fontSize: 14.5, color: c.inkSoft }}>
            Illustrative data for the prototype — a single adult ADHD program's annual cycle.
          </p>
        </div>
        <div className="pp-grid-3" style={{ marginTop: 20 }}>
          {vignettes.map((v) => (
            <div key={v.name} className="pp-card" style={{ padding: 20, display: "grid", gap: 10 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 8,
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                }}
              >
                <strong style={{ fontSize: 16.5 }}>{v.name}</strong>
                <span
                  className="pp-chip"
                  style={{
                    background: v.track === "Elevated" ? c.amberTint : c.greenTint,
                    color: v.track === "Elevated" ? c.amber : c.green,
                  }}
                >
                  {v.track}
                </span>
              </div>
              <p style={{ fontSize: 15, color: c.inkSoft }}>{v.context}</p>
              <p style={{ fontSize: 15 }}>{v.note}</p>
              <p style={{ fontSize: 14, fontWeight: 700, color: c.teal }}>Screen score {v.score}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const evidence: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "chart",
    title: "The comorbidity is already established",
    text: "Chronic pain in adults with ADHD is well documented, and recent reviews propose preventing chronic-pain development in this population as a deliberate clinical strategy — delivered where those patients already receive care.",
  },
  {
    icon: "list",
    title: "Symptoms, not blood tests",
    text: "Meta-analyses of peripheral inflammatory markers in ADHD report mixed results. That is exactly why Pain-Prevent stratifies on reported symptoms and risk factors — pain duration, sensitization signs, sleep and stress — rather than on lab values.",
  },
  {
    icon: "shield",
    title: "Modifiable, measurable targets",
    text: "Chronic and childhood stress and a pro-inflammatory state are tied to ADHD. Sleep and stress are measurable at every visit and modifiable with low-intensity behavioral steps — the bundle acts only there.",
  },
];

function Evidence() {
  return (
    <section id="evidence" style={{ padding: "72px 0" }}>
      <div className="pp-wrap">
        <SectionHead
          eyebrow="Why this design"
          title="Built to the shape of the evidence"
          blurb="Three design decisions follow directly from the current literature on ADHD, inflammation and chronic pain."
        />
        <div className="pp-grid-3" style={{ marginTop: 28 }}>
          {evidence.map((e) => (
            <div key={e.title} className="pp-card" style={{ padding: 22 }}>
              <span
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: c.tealTint,
                  color: c.teal,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 14,
                }}
              >
                <Icon name={e.icon} size={22} />
              </span>
              <h3 style={{ fontSize: 17.5, marginBottom: 8 }}>{e.title}</h3>
              <p style={{ fontSize: 15.5, color: c.inkSoft }}>{e.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "Does this replace pain treatment?",
    a: "No. Pain-Prevent is a prevention layer for patients who do not yet have chronic pain, plus early action for those trending toward it. Anyone with persistent or worsening pain despite the bundle is escalated to specialty care.",
  },
  {
    q: "Why deliver it inside an ADHD program?",
    a: "Adult ADHD practices already hold the identifiable at-risk population, and transition-age patients moving from pediatric to adult care are a natural first screen. Prevention rides the annual visit that already exists — no new infrastructure.",
  },
  {
    q: "What about the mixed evidence on inflammatory markers?",
    a: "That evidence is precisely the design constraint. The module depends on no blood test and no unproven drug — only systematic risk assessment and early, low-intensity behavioral action on sleep, stress and activity.",
  },
  {
    q: "How long does the bundle take?",
    a: "Twelve weeks, with re-assessment at the next annual ADHD visit. Every element is designed to be coordinated with existing ADHD treatment — medication timing reviews, coaching, CBT and focus timers — not to run parallel to it.",
  },
];

function Faq() {
  return (
    <section id="faq" style={{ padding: "72px 0", background: c.white }}>
      <div className="pp-wrap">
        <SectionHead
          eyebrow="FAQ"
          title="Questions clinics ask first"
          blurb="The practical objections — and where the module deliberately stays narrow."
        />
        <div style={{ display: "grid", gap: 12, marginTop: 28, maxWidth: 800 }}>
          {faqs.map((f, i) => (
            <details key={f.q} className="pp-card" style={{ padding: "16px 20px" }} open={i === 0}>
              <summary style={{ cursor: "pointer", fontWeight: 700, fontSize: 16.5 }}>{f.q}</summary>
              <p style={{ marginTop: 10, fontSize: 15.5, color: c.inkSoft }}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: c.tealDeep, color: "#FFFFFF", padding: "44px 0 36px" }}>
      <div
        className="pp-wrap"
        style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between", alignItems: "center" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Logo size={38} />
          <div>
            <strong style={{ fontSize: 17, display: "block", lineHeight: 1.3 }}>Pain-Prevent</strong>
            <span style={{ fontSize: 14, color: "#BFD8D5", display: "block", lineHeight: 1.4 }}>
              Annual chronic-pain risk visit for adults with ADHD
            </span>
          </div>
        </div>
        <p style={{ fontSize: 15, color: "#BFD8D5", maxWidth: 460, lineHeight: 1.5 }}>
          Interactive prototype for demonstration. Not medical advice, not a diagnostic device, and not affiliated
          with any named institution or provider.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div id="top" style={{ minHeight: "100vh" }}>
      <style>{globalCss}</style>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <ScreenDemo />
        <ProgramView />
        <Evidence />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
