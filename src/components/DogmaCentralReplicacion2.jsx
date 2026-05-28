import { useState, useEffect, useRef } from "react";

const steps = [
  {
    id: 0,
    label: "DNA",
    sublabel: "Ácido desoxirribonucleico",
    color: "#1a6b5a",
    accent: "#2dd4a0",
    bg: "#0a2e28",
    icon: "🧬",
    proceso: "Replicación",
    title: "El punto de partida",
    description:
      "El DNA (ácido desoxirribonucleico) es la molécula maestra que contiene toda la información genética de un organismo. Está formada por dos cadenas antiparalelas enrolladas en una doble hélice, unidas por pares de bases nitrogenadas: Adenina-Timina y Guanina-Citosina.",
    detalles: [
      { label: "Estructura", value: "Doble hélice" },
      { label: "Bases", value: "A, T, G, C" },
      { label: "Ubicación", value: "Núcleo celular" },
      { label: "Función", value: "Almacenar información" },
    ],
    enzima: null,
  },
  {
    id: 1,
    label: "Replicación",
    sublabel: "DNA → DNA",
    color: "#5a3d8a",
    accent: "#b388ff",
    bg: "#1e1230",
    icon: "⟳",
    proceso: "DNA Polimerasa",
    title: "Copia fiel del genoma",
    description:
      "Antes de que una célula se divida, debe duplicar su información genética. La replicación del DNA produce dos moléculas idénticas a partir de una original. Este proceso es semiconservativo: cada nueva molécula conserva una cadena parental y sintetiza una nueva.",
    detalles: [
      { label: "Enzima clave", value: "DNA Polimerasa" },
      { label: "Dirección", value: "5' → 3'" },
      { label: "Fidelidad", value: "1 error / 10⁹ bases" },
      { label: "Resultado", value: "2 copias idénticas" },
    ],
    enzima: "DNA Polimerasa III",
  },
  {
    id: 2,
    label: "Transcripción",
    sublabel: "DNA → mRNA",
    color: "#1a4a8a",
    accent: "#60a5fa",
    bg: "#0a1e3a",
    icon: "→",
    proceso: "RNA Polimerasa",
    title: "De DNA a mensaje",
    description:
      "La transcripción convierte la información del DNA en RNA mensajero (mRNA). La RNA polimerasa lee la cadena molde del DNA en dirección 3' → 5' y sintetiza una cadena de mRNA complementaria en dirección 5' → 3'. La Uracilo reemplaza a la Timina en el RNA.",
    detalles: [
      { label: "Enzima clave", value: "RNA Polimerasa" },
      { label: "Producto", value: "mRNA" },
      { label: "Cambio clave", value: "T → U" },
      { label: "Lugar", value: "Núcleo (eucariotas)" },
    ],
    enzima: "RNA Polimerasa II",
  },
  {
    id: 3,
    label: "Procesamiento",
    sublabel: "pre-mRNA → mRNA maduro",
    color: "#7a4a10",
    accent: "#fbbf24",
    bg: "#2e1a05",
    icon: "✂",
    proceso: "Splicing",
    title: "Edición del mensaje",
    description:
      "En células eucariotas, el pre-mRNA inicial debe ser procesado antes de salir del núcleo. Se añade un cap de 7-metilguanosina en 5', una cola de poli-A en 3', y se eliminan los intrones mediante el spliceosoma. Los exones se unen para formar el mRNA maduro.",
    detalles: [
      { label: "Cap 5'", value: "7-metilguanosina" },
      { label: "Cola 3'", value: "Poli-A (~200 As)" },
      { label: "Spliceosoma", value: "Elimina intrones" },
      { label: "Resultado", value: "mRNA maduro" },
    ],
    enzima: "Spliceosoma",
  },
  {
    id: 4,
    label: "Traducción",
    sublabel: "mRNA → Proteína",
    color: "#8a1a2a",
    accent: "#f87171",
    bg: "#2e080f",
    icon: "◈",
    proceso: "Ribosoma",
    title: "Del código a la proteína",
    description:
      "La traducción ocurre en los ribosomas, donde el mRNA es leído de a 3 bases (codones). El tRNA transporta los aminoácidos correspondientes a cada codón. La cadena polipeptídica crece hasta que el ribosoma encuentra un codón de stop (UAA, UAG, UGA).",
    detalles: [
      { label: "Sitios", value: "A, P, E del ribosoma" },
      { label: "Codón", value: "3 bases = 1 aminoácido" },
      { label: "Inicio", value: "AUG (Met)" },
      { label: "Stop", value: "UAA, UAG, UGA" },
    ],
    enzima: "Ribosoma + tRNA",
  },
  {
    id: 5,
    label: "Proteína",
    sublabel: "Producto final",
    color: "#1a5a2e",
    accent: "#4ade80",
    bg: "#081e10",
    icon: "◉",
    proceso: "Plegamiento",
    title: "La molécula funcional",
    description:
      "La cadena polipeptídica recién sintetizada debe plegarse en una estructura tridimensional específica para ser funcional. Este plegamiento está asistido por chaperonas moleculares y determina la función de la proteína. La secuencia de aminoácidos (estructura 1°) dicta la forma final.",
    detalles: [
      { label: "Estructura 1°", value: "Secuencia lineal" },
      { label: "Estructura 2°", value: "α-hélice, β-lámina" },
      { label: "Estructura 3°", value: "Plegamiento 3D" },
      { label: "Chaperonas", value: "Asisten el plegamiento" },
    ],
    enzima: "Chaperonas (Hsp70)",
  },
];

const flowArrows = [
  { from: 0, to: 0, label: "Replica", special: "self" },
  { from: 0, to: 2, label: "Transcribe" },
  { from: 2, to: 3, label: "Procesa" },
  { from: 3, to: 4, label: "Traduce" },
  { from: 4, to: 5, label: "Pliega" },
];

function DNAHelix({ color, accent }) {
  return (
    <svg width="60" height="80" viewBox="0 0 60 80" style={{ opacity: 0.9 }}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const y = 10 + i * 12;
        const x1 = 10 + Math.sin((i / 6) * Math.PI * 2) * 18;
        const x2 = 50 + Math.sin((i / 6) * Math.PI * 2 + Math.PI) * 18;
        return (
          <g key={i}>
            <circle cx={x1} cy={y} r="4" fill={accent} opacity="0.8" />
            <circle cx={x2} cy={y} r="4" fill={color} opacity="0.8" />
            <line x1={x1} y1={y} x2={x2} y2={y} stroke="#ffffff30" strokeWidth="1.5" />
          </g>
        );
      })}
    </svg>
  );
}

function Ribosome({ accent }) {
  return (
    <svg width="70" height="60" viewBox="0 0 70 60">
      <ellipse cx="35" cy="20" rx="28" ry="14" fill={accent} opacity="0.3" stroke={accent} strokeWidth="1.5" />
      <ellipse cx="35" cy="42" rx="20" ry="10" fill={accent} opacity="0.2" stroke={accent} strokeWidth="1" />
      <line x1="10" y1="32" x2="60" y2="32" stroke={accent} strokeWidth="2" opacity="0.5" />
      {[15, 25, 35, 45, 55].map((x, i) => (
        <rect key={i} x={x - 2} y={29} width="4" height="6" fill={accent} opacity="0.6" />
      ))}
    </svg>
  );
}

function ProteinShape({ accent }) {
  return (
    <svg width="70" height="60" viewBox="0 0 70 60">
      <path
        d="M10 30 Q20 10 35 20 Q50 30 55 15 Q60 5 65 20 Q65 40 50 45 Q35 50 20 45 Q5 40 10 30Z"
        fill={accent}
        opacity="0.25"
        stroke={accent}
        strokeWidth="1.5"
      />
      <path d="M15 30 Q25 15 35 22 Q45 30 55 18" fill="none" stroke={accent} strokeWidth="2" opacity="0.7" strokeLinecap="round" />
      <circle cx="35" cy="30" r="5" fill={accent} opacity="0.5" />
    </svg>
  );
}

function StepIcon({ step, size = 52 }) {
  if (step.id === 0) return <DNAHelix color={step.color} accent={step.accent} />;
  if (step.id === 4 || step.id === 1) return <Ribosome accent={step.accent} />;
  if (step.id === 5) return <ProteinShape accent={step.accent} />;
  return (
    <div style={{ width: size, height: size, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.55, color: step.accent }}>
      {step.icon}
    </div>
  );
}

export default function DogmaCentralStepper() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [visible, setVisible] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);
  const timerRef = useRef(null);

  const step = steps[current];

  function goTo(idx) {
    if (animating || idx === current) return;
    setAnimating(true);
    setVisible(false);
    setTimeout(() => {
      setCurrent(idx);
      setVisible(true);
      setTimeout(() => setAnimating(false), 400);
    }, 250);
  }

  function next() { if (current < steps.length - 1) goTo(current + 1); }
  function prev() { if (current > 0) goTo(current - 1); }

  useEffect(() => {
    if (autoPlay) {
      timerRef.current = setInterval(() => {
        setCurrent((c) => {
          if (c >= steps.length - 1) { setAutoPlay(false); return c; }
          setVisible(false);
          setTimeout(() => setVisible(true), 250);
          return c + 1;
        });
      }, 3200);
    }
    return () => clearInterval(timerRef.current);
  }, [autoPlay]);

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "#08100e",
      minHeight: "100vh",
      color: "#e8f0ee",
      padding: "0",
      display: "flex",
      flexDirection: "column",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@300;400;500&display=swap');
        
        * { box-sizing: border-box; margin: 0; padding: 0; }

        .dogma-root {
          font-family: 'DM Mono', monospace;
          background: #07100d;
          min-height: 100vh;
          color: #d4e8e0;
        }

        .header-bar {
          padding: 20px 28px 16px;
          border-bottom: 1px solid #ffffff12;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #0a1510;
        }

        .header-title {
          font-family: 'DM Serif Display', serif;
          font-size: 22px;
          font-style: italic;
          letter-spacing: -0.3px;
          color: #c8e8d8;
        }

        .header-subtitle {
          font-size: 11px;
          color: #6a9a80;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-top: 2px;
        }

        .autoplay-btn {
          background: transparent;
          border: 1px solid #2a4a38;
          color: #6abf88;
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 11px;
          font-family: 'DM Mono', monospace;
          letter-spacing: 1.5px;
          cursor: pointer;
          text-transform: uppercase;
          transition: all 0.2s;
        }
        .autoplay-btn:hover { background: #1a3028; border-color: #4a8a60; }
        .autoplay-btn.active { background: #1a3028; border-color: #4ade80; color: #4ade80; }

        /* Timeline nav */
        .timeline {
          display: flex;
          align-items: center;
          padding: 18px 28px;
          gap: 0;
          overflow-x: auto;
          background: #07100d;
          border-bottom: 1px solid #ffffff0a;
        }

        .tl-item {
          display: flex;
          align-items: center;
          gap: 0;
          flex-shrink: 0;
        }

        .tl-node {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          padding: 0 6px;
          transition: all 0.2s;
        }

        .tl-dot {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 500;
          border: 1.5px solid;
          transition: all 0.25s;
          position: relative;
        }

        .tl-dot.done { opacity: 0.9; }
        .tl-dot.active { transform: scale(1.2); box-shadow: 0 0 18px currentColor; }
        .tl-dot.pending { opacity: 0.3; }

        .tl-label {
          font-size: 9px;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          color: #6a9a80;
          max-width: 52px;
          text-align: center;
          line-height: 1.3;
          transition: color 0.2s;
        }

        .tl-label.active { color: #c8e8d8; }

        .tl-line {
          width: 36px;
          height: 1.5px;
          margin: 0 2px;
          margin-bottom: 20px;
          flex-shrink: 0;
          transition: background 0.3s;
        }

        /* Main content */
        .main-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
          flex: 1;
          min-height: 440px;
        }

        @media (max-width: 640px) {
          .main-content { grid-template-columns: 1fr; }
        }

        .panel-left {
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          border-right: 1px solid #ffffff0a;
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
        }

        .panel-left::before {
          content: '';
          position: absolute;
          top: -40px; left: -40px;
          width: 200px; height: 200px;
          border-radius: 50%;
          filter: blur(60px);
          opacity: 0.12;
          transition: background 0.5s;
          pointer-events: none;
        }

        .step-number {
          font-size: 11px;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          margin-bottom: 8px;
          opacity: 0.5;
        }

        .step-main-label {
          font-family: 'DM Serif Display', serif;
          font-size: 42px;
          font-style: italic;
          line-height: 1.1;
          margin-bottom: 6px;
          transition: color 0.3s;
        }

        .step-sublabel {
          font-size: 12px;
          letter-spacing: 1px;
          opacity: 0.5;
          margin-bottom: 24px;
          font-family: 'DM Mono', monospace;
        }

        .step-title {
          font-size: 13px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 10px;
          opacity: 0.6;
        }

        .step-description {
          font-size: 14px;
          line-height: 1.75;
          color: #a8c8bc;
          font-family: 'DM Mono', monospace;
          font-weight: 300;
        }

        .enzyme-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 20px;
          padding: 6px 14px;
          border-radius: 20px;
          border: 1px solid;
          font-size: 11px;
          letter-spacing: 1px;
          text-transform: uppercase;
          opacity: 0.8;
        }

        .panel-right {
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .icon-display {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 120px;
          margin-bottom: 24px;
        }

        .details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-bottom: 28px;
        }

        .detail-card {
          background: #0f1f18;
          border: 1px solid #1a3028;
          border-radius: 8px;
          padding: 12px 14px;
          transition: border-color 0.3s;
        }

        .detail-label {
          font-size: 9px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #5a8a70;
          margin-bottom: 5px;
        }

        .detail-value {
          font-size: 12px;
          color: #c8e8d8;
          font-weight: 400;
        }

        /* Nav buttons */
        .nav-row {
          padding: 18px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid #ffffff0a;
          background: #07100d;
        }

        .nav-btn {
          background: transparent;
          border: 1px solid #1a3028;
          color: #6abf88;
          padding: 10px 24px;
          border-radius: 4px;
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .nav-btn:hover:not(:disabled) { background: #112018; border-color: #3a6a50; color: #8ae8a8; }
        .nav-btn:disabled { opacity: 0.2; cursor: not-allowed; }
        .nav-btn.primary { background: #1a3028; border-color: #3a6048; }
        .nav-btn.primary:hover:not(:disabled) { background: #223a30; border-color: #5a8a68; }

        .progress-text {
          font-size: 11px;
          color: #4a7a60;
          letter-spacing: 1px;
        }

        /* Transition */
        .fade-content {
          transition: opacity 0.25s ease, transform 0.25s ease;
        }
        .fade-content.hidden {
          opacity: 0;
          transform: translateY(8px);
        }
        .fade-content.shown {
          opacity: 1;
          transform: translateY(0);
        }

        /* Proceso badge color */
        .proceso-indicator {
          display: inline-block;
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          padding: 3px 10px;
          border-radius: 2px;
          margin-bottom: 16px;
          font-family: 'DM Mono', monospace;
        }

        /* Reverse transcription note */
        .footnote {
          font-size: 10px;
          letter-spacing: 0.5px;
          color: #3a6a50;
          padding: 8px 28px;
          border-top: 1px solid #0f1f18;
          font-family: 'DM Mono', monospace;
        }
      `}</style>

      <div className="dogma-root">
        {/* Header */}
        <div className="header-bar">
          <div>
            <div className="header-title">Dogma Central de la Biología</div>
            <div className="header-subtitle">Flujo de información genética · F. Crick, 1958</div>
          </div>
          <button
            className={`autoplay-btn ${autoPlay ? "active" : ""}`}
            onClick={() => setAutoPlay((a) => !a)}
          >
            {autoPlay ? "⏸ Pausar" : "▶ Auto"}
          </button>
        </div>

        {/* Timeline */}
        <div className="timeline">
          {steps.map((s, i) => (
            <div key={s.id} className="tl-item">
              <div className="tl-node" onClick={() => goTo(i)}>
                <div
                  className={`tl-dot ${i < current ? "done" : i === current ? "active" : "pending"}`}
                  style={{
                    borderColor: i <= current ? s.accent : "#2a4a38",
                    background: i === current ? s.accent + "22" : i < current ? s.accent + "15" : "transparent",
                    color: i <= current ? s.accent : "#3a6a50",
                  }}
                >
                  {i < current ? "✓" : s.icon}
                </div>
                <div className={`tl-label ${i === current ? "active" : ""}`}>{s.label}</div>
              </div>
              {i < steps.length - 1 && (
                <div
                  className="tl-line"
                  style={{
                    background: i < current
                      ? `linear-gradient(90deg, ${steps[i].accent}80, ${steps[i + 1].accent}80)`
                      : "#1a2e22",
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Main */}
        <div className="main-content">
          {/* Left panel */}
          <div className="panel-left" style={{ "--glow-color": step.accent } }>
            <style>{`.panel-left::before { background: ${step.accent}; }`}</style>

            <div className={`fade-content ${visible ? "shown" : "hidden"}`}>
              <div className="step-number">Paso {current + 1} de {steps.length}</div>

              {step.proceso && (
                <div
                  className="proceso-indicator"
                  style={{
                    background: step.accent + "18",
                    color: step.accent,
                    border: `1px solid ${step.accent}40`,
                  }}
                >
                  {step.proceso}
                </div>
              )}

              <div className="step-main-label" style={{ color: step.accent }}>
                {step.label}
              </div>
              <div className="step-sublabel">{step.sublabel}</div>

              <div className="step-title">{step.title}</div>
              <p className="step-description">{step.description}</p>

              {step.enzima && (
                <div
                  className="enzyme-badge"
                  style={{
                    borderColor: step.accent + "40",
                    color: step.accent,
                    background: step.accent + "10",
                  }}
                >
                  <span>⚗</span>
                  <span>{step.enzima}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right panel */}
          <div className="panel-right">
            <div className={`fade-content ${visible ? "shown" : "hidden"}`}>
              <div className="icon-display">
                <StepIcon step={step} size={52} />
              </div>

              <div className="details-grid">
                {step.detalles.map((d, i) => (
                  <div
                    key={i}
                    className="detail-card"
                    style={{ borderColor: visible ? step.accent + "30" : "#1a3028" }}
                  >
                    <div className="detail-label">{d.label}</div>
                    <div className="detail-value">{d.value}</div>
                  </div>
                ))}
              </div>

              {/* Mini flow indicator */}
              <div style={{
                background: "#0f1f18",
                border: "1px solid #1a3028",
                borderRadius: "8px",
                padding: "14px 16px",
              }}>
                <div style={{ fontSize: 9, letterSpacing: "2px", textTransform: "uppercase", color: "#4a7a60", marginBottom: "10px" }}>
                  Flujo de información
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                  {["DNA", "mRNA", "Proteína"].map((node, i) => (
                    <span key={node} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <span style={{
                        fontSize: 11,
                        fontFamily: "'DM Mono', monospace",
                        padding: "3px 8px",
                        borderRadius: "3px",
                        background: node === "DNA" && current <= 1
                          ? step.accent + "25"
                          : node === "mRNA" && current >= 2 && current <= 3
                          ? step.accent + "25"
                          : node === "Proteína" && current >= 4
                          ? step.accent + "25"
                          : "#0a1510",
                        color: node === "DNA" && current <= 1
                          ? step.accent
                          : node === "mRNA" && current >= 2 && current <= 3
                          ? step.accent
                          : node === "Proteína" && current >= 4
                          ? step.accent
                          : "#3a6a50",
                        border: `1px solid ${
                          (node === "DNA" && current <= 1) ||
                          (node === "mRNA" && current >= 2 && current <= 3) ||
                          (node === "Proteína" && current >= 4)
                            ? step.accent + "50"
                            : "#1a3028"
                        }`,
                        transition: "all 0.3s",
                      }}>
                        {node}
                      </span>
                      {i < 2 && <span style={{ color: "#2a5a3a", fontSize: 14 }}>→</span>}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <div className="nav-row">
          <button className="nav-btn" onClick={prev} disabled={current === 0}>
            ← Anterior
          </button>
          <span className="progress-text">
            {current + 1} / {steps.length}
            {" · "}
            <span style={{ color: step.accent }}>{step.label}</span>
          </span>
          <button className="nav-btn primary" onClick={next} disabled={current === steps.length - 1}>
            Siguiente →
          </button>
        </div>

        <div className="footnote">
          * Excepción al dogma: retrovirus usan transcriptasa inversa (RNA → DNA) · Crick, 1970
        </div>
      </div>
    </div>
  );
}
