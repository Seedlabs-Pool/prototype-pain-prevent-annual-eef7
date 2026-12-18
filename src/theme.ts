export const c = {
  ink: "#13252F",
  inkSoft: "#43596B",
  teal: "#0E5A55",
  tealDeep: "#0A403C",
  tealTint: "#E2EFEE",
  cream: "#F7F4EE",
  white: "#FFFFFF",
  line: "#DCE4E3",
  amber: "#9A3F12",
  amberTint: "#F6E7DA",
  green: "#1F6B4A",
  greenTint: "#E3F0E8",
};

export const globalCss = `
  html { scroll-behavior: smooth; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
    background: ${c.cream};
    color: ${c.ink};
    font-size: 16px;
    line-height: 1.55;
    -webkit-font-smoothing: antialiased;
  }
  .pp-wrap { max-width: 1120px; margin: 0 auto; padding: 0 20px; }
  h1, h2, h3, h4, p { margin: 0; }
  ul { margin: 0; }
  button { font: inherit; color: inherit; }
  section[id] { scroll-margin-top: 92px; }
  .pp-card { background: ${c.white}; border: 1px solid ${c.line}; border-radius: 18px; }
  .pp-btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    border-radius: 12px; border: 1.5px solid transparent; padding: 12px 20px;
    font-weight: 600; font-size: 16px; cursor: pointer; text-decoration: none;
    transition: background 0.15s ease, transform 0.1s ease;
  }
  .pp-btn:active { transform: translateY(1px); }
  .pp-btn-primary { background: ${c.teal}; color: #fff; }
  .pp-btn-primary:hover { background: ${c.tealDeep}; }
  .pp-btn-ghost { background: transparent; color: ${c.teal}; border-color: ${c.teal}; }
  .pp-btn-ghost:hover { background: ${c.tealTint}; }
  .pp-btn[disabled] { opacity: 0.45; cursor: not-allowed; }
  .pp-chip {
    display: inline-flex; align-items: center; gap: 6px;
    border-radius: 999px; padding: 4px 12px; font-size: 13px; font-weight: 700;
  }
  .pp-navlink { font-size: 16px; color: ${c.inkSoft}; text-decoration: none; font-weight: 600; }
  .pp-navlink:hover { color: ${c.teal}; }
  .pp-hero {
    display: grid; gap: 40px; grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    align-items: center;
  }
  .pp-grid-2 { display: grid; gap: 20px; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }
  .pp-grid-3 { display: grid; gap: 20px; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); }
  .pp-questions { display: grid; gap: 26px; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
  fieldset { border: none; padding: 0; margin: 0; min-width: 0; }
  legend { padding: 0; }
  :focus-visible { outline: 3px solid #7FB5B1; outline-offset: 2px; }
  @media (max-width: 920px) {
    .pp-nav { display: none; }
    .pp-hero { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  }
`;
