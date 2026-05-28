import { useState, useEffect, useRef } from "react";

const steps = [
  {
    id: 0,
    title: "Iniciación y Reconocimiento",
    subtitle: "Unión al Promotor",
    enzyme: "RNA Polimerasa + Factores de Transcripción",
    color: "#0984e3",
    accent: "#74b9ff",
    bg: "#091724",
    icon: "🎯",
    description:
      "La transcripción comienza cuando los factores de transcripción identifican y se unen a una región promotora específica del ADN (comúnmente la 'caja TATA' en eucariotas). Esto permite que la RNA Polimerasa se posicione y se una al ADN de forma correcta. La polimerasa desenrolla y abre una pequeña porción de la doble hélice (~15-20 pares de bases), creando la 'burbuja de transcripción' y exponiendo la cadena molde que será leída.",
    detalles: [
      { label: "Promotor", value: "Caja TATA" },
      { label: "RNA Polimerasa", value: "Se une e inicia apertura" },
      { label: "Burbuja", value: "~15-20 pares de bases abiertas" },
      { label: "Cadena Molde", value: "Cadena de ADN leída de 3' ➔ 5'" },
    ],
  },
  {
    id: 1,
    title: "Elongación",
    subtitle: "Síntesis del pre-mRNA",
    enzyme: "RNA Polimerasa II",
    color: "#e84393",
    accent: "#fd79a8",
    bg: "#220e1a",
    icon: "🧶",
    description:
      "La RNA Polimerasa II avanza a lo largo de la cadena molde de ADN en dirección 3' ➔ 5'. A medida que avanza, va colocando ribonucleótidos complementarios para sintetizar la nueva cadena de ARN mensajero (pre-mRNA) en dirección 5' ➔ 3'. La Adenina (A) del ADN se empareja con el Uracilo (U) del ARN, la Timina (T) con la Adenina (A), la Citosina (C) con la Guanina (G) y viceversa. La doble hélice del ADN se va cerrando por detrás de la polimerasa.",
    detalles: [
      { label: "Lectura Molde", value: "Dirección 3' ➔ 5'" },
      { label: "Síntesis ARN", value: "Dirección 5' ➔ 3'" },
      { label: "Uracilo (U)", value: "Reemplaza a la Timina en el ARN" },
      { label: "Emparejamiento", value: "A-U, T-A, C-G, G-C" },
    ],
  },
  {
    id: 2,
    title: "Terminación",
    subtitle: "Fin de la síntesis y liberación del ARN",
    enzyme: "Secuencia de Terminación",
    color: "#00b894",
    accent: "#55efc4",
    bg: "#051e18",
    icon: "🏁",
    description:
      "La RNA Polimerasa continúa el copiado hasta que transcribe una secuencia específica en el ADN conocida como señal de terminación (como la señal de poliadenilación AAUAAA en eucariotas). Al transcribir esta señal, varias proteínas cortan el transcrito de ARN liberando la cadena de pre-mRNA. La RNA Polimerasa se desprende por completo del ADN molde y la doble hélice de ADN original se cierra por completo.",
    detalles: [
      { label: "Señal de corte", value: "Secuencia de poliadenilación" },
      { label: "Molécula liberada", value: "ARN mensajero inmaduro (pre-mRNA)" },
      { label: "Estado del ADN", value: "Se cierra y vuelve a su forma original" },
      { label: "RNA Polimerasa", value: "Se disocia para ser reutilizada" },
    ],
  },
  {
    id: 3,
    title: "Procesamiento y Maduración",
    subtitle: "Capping, Poliadenilación y Splicing",
    enzyme: "Spliceosoma + Enzimas Modificadoras",
    color: "#ff7b00",
    accent: "#ff9f43",
    bg: "#1e130c",
    icon: "✂️",
    description:
      "En eucariotas, el pre-mRNA inicial debe procesarse antes de poder salir al citoplasma. Se le añade una caperuza de 7-metilguanosina (Cap 5') en el extremo 5' para protegerlo de la degradación y guiar al ribosoma. Se le añade una cola Poli-A (~200 nucleótidos de Adenina) en el extremo 3' para darle estabilidad al exportarse. Por último, el Spliceosoma corta y remueve los intrones (secuencias no codificantes) y une los exones (secuencias codificantes) obteniéndose el mRNA maduro listo.",
    detalles: [
      { label: "Cap 5'", value: "Protección e inicio de traducción" },
      { label: "Cola Poli-A 3'", value: "Facilita la salida del núcleo" },
      { label: "Splicing", value: "Elimina intrones, une exones" },
      { label: "Resultado", value: "ARNm maduro listo para citoplasma" },
    ],
  },
];

// SVG Transcription bubble animation
function TranscriptionAnimation({ step }) {
  return (
    <svg width="100%" height="260" viewBox="0 0 600 260" style={{ background: "#090d10", borderRadius: "12px", border: "1px solid #14202a" }}>
      <defs>
        <filter id="glow-blue" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="glow-pink" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="glow-purple" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="glow-orange" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Grid lines background */}
      <g opacity="0.04" stroke="#74b9ff" strokeWidth="0.5">
        {[...Array(12)].map((_, i) => (
          <line key={`v-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="260" />
        ))}
        {[...Array(6)].map((_, i) => (
          <line key={`h-${i}`} x1="0" y1={i * 50} x2="600" y2={i * 50} />
        ))}
      </g>

      {/* Template DNA Strands (opening in the center to form a bubble) */}
      {/* Non-template Strand (top) */}
      <path
        d={step === 3 ? "M 50 130 L 550 130" : "M 50 130 L 180 130 Q 240 60 300 60 Q 360 60 420 130 L 550 130"}
        fill="none"
        stroke="#475569"
        strokeWidth="3.5"
      />
      {/* Template Strand (bottom) */}
      <path
        d={step === 3 ? "M 50 130 L 550 130" : "M 50 130 L 180 130 Q 240 200 300 200 Q 360 200 420 130 L 550 130"}
        fill="none"
        stroke="#1e3a8a"
        strokeWidth="4"
      />

      {/* TATA box label for Step 0 */}
      {step === 0 && (
        <g>
          <rect x="110" y="105" width="40" height="15" rx="3" fill="#0984e3" opacity="0.2" stroke="#0984e3" strokeWidth="1" />
          <text x="130" y="116" fill="#74b9ff" fontSize="8" textAnchor="middle" fontFamily="monospace" fontWeight="bold">TATA</text>
        </g>
      )}

      {/* STEP 0, 1, 2: RNA Polymerase Enzyme */}
      {step < 3 && (
        <g style={{
          transform: step === 0 ? "translateX(0px)" : step === 1 ? "translateX(110px)" : "translateX(200px)",
          transition: "transform 1.2s ease"
        }}>
          {/* RNA Polymerase Oval shape */}
          <ellipse cx="190" cy="130" rx="45" ry="32" fill="#8b5cf6" opacity="0.6" stroke="#c084fc" strokeWidth="1.5" filter="url(#glow-purple)" />
          <text x="190" y="133" fill="#fff" fontSize="10" textAnchor="middle" fontWeight="bold" fontFamily="monospace">RNA Pol</text>
        </g>
      )}

      {/* mRNA synthesis strand (Neon Pink) */}
      {/* Step 1: Small strand inside bubble */}
      {step === 1 && (
        <g>
          <path d="M 230 180 Q 260 180 290 180" fill="none" stroke="#e84393" strokeWidth="5" filter="url(#glow-pink)" />
          <text x="290" y="195" fill="#e84393" fontSize="8" fontFamily="monospace">5'</text>
          {/* Nucleotide matches in transcription bubble */}
          <line x1="240" y1="180" x2="240" y2="198" stroke="#fd79a8" strokeWidth="2" />
          <line x1="260" y1="180" x2="260" y2="198" stroke="#fd79a8" strokeWidth="2" />
          <line x1="280" y1="180" x2="280" y2="198" stroke="#fd79a8" strokeWidth="2" />
        </g>
      )}

      {/* Step 2: Strand grows larger and starts to hang out from bubble */}
      {step === 2 && (
        <g>
          <path d="M 200 135 Q 260 210 320 180 Q 350 180 380 180" fill="none" stroke="#e84393" strokeWidth="5" filter="url(#glow-pink)" />
          <text x="200" y="125" fill="#e84393" fontSize="8" fontFamily="monospace">5'</text>
        </g>
      )}

      {/* Step 3: mRNA completely synthesized and detached from DNA helix */}
      {step === 3 && (
        <g>
          {/* Single-stranded pre-mRNA floating below DNA */}
          <path d="M 120 200 C 180 230, 240 180, 480 200" fill="none" stroke="#e84393" strokeWidth="5" filter="url(#glow-pink)" />
          <text x="110" y="203" fill="#e84393" fontSize="9" fontFamily="monospace" fontWeight="bold">5' pre-mRNA</text>
          <text x="495" y="203" fill="#e84393" fontSize="9" fontFamily="monospace" fontWeight="bold">3'</text>
        </g>
      )}

      {/* Step 4: Splicing / Modification */}
      {step === 3 && (
        <g>
          {/* 5' Cap (Caperuza) adding */}
          <circle cx="100" cy="200" r="10" fill="#ff9f43" filter="url(#glow-orange)" />
          <text x="100" y="203" fill="#000" fontSize="8" textAnchor="middle" fontWeight="bold">CAP</text>
          <path d="M 90 200 L 110 200" stroke="#ff9f43" strokeWidth="2" />

          {/* Poly-A Tail adding */}
          <rect x="490" y="190" width="50" height="18" rx="4" fill="#2ecc71" opacity="0.9" />
          <text x="515" y="202" fill="#000" fontSize="8" textAnchor="middle" fontWeight="bold">Poli-A</text>

          {/* Intron splicing visualization: loop showing intron being removed */}
          <path d="M 230 205 Q 260 250 290 205" fill="none" stroke="#e84393" strokeWidth="3" strokeDasharray="3,3" opacity="0.6" />
          {/* Spliceosome circle */}
          <circle cx="260" cy="225" r="12" fill="#fff" opacity="0.15" stroke="#ff7b00" strokeWidth="1" />
          <text x="260" y="228" fill="#ff7b00" fontSize="6" textAnchor="middle" fontWeight="bold">SPLICING</text>
        </g>
      )}

      {/* Labels */}
      <text x="50" y="118" fill="#64748b" fontSize="8" fontFamily="monospace">ADN hebra complementaria 5'</text>
      <text x="50" y="148" fill="#3b82f6" fontSize="8" fontFamily="monospace">ADN hebra molde 3'</text>
    </svg>
  );
}

export default function DogmaTranscripcion() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [visible, setVisible] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);
  const [viewMode, setViewMode] = useState("interactive");
  const [isImageMaximized, setIsImageMaximized] = useState(false);
  const [is3DMaximized, setIs3DMaximized] = useState(false);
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

  function next() {
    if (current < steps.length - 1) goTo(current + 1);
  }
  function prev() {
    if (current > 0) goTo(current - 1);
  }

  useEffect(() => {
    if (autoPlay) {
      timerRef.current = setInterval(() => {
        setCurrent((c) => {
          if (c >= steps.length - 1) {
            setAutoPlay(false);
            return c;
          }
          setVisible(false);
          setTimeout(() => setVisible(true), 250);
          return c + 1;
        });
      }, 4500);
    }
    return () => clearInterval(timerRef.current);
  }, [autoPlay]);

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
      {/* Local Sub-header Control Bar */}
      <div style={{
        background: "#080d0b",
        borderBottom: "1px solid #142218",
        padding: "12px 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "10px"
      }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "14px", fontWeight: "600", color: "#a8c0b0" }}>
            Proceso 2: Transcripción del ADN a ARN Mensajero (ARN)
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div className="view-toggle">
            <button
              className={`toggle-btn ${viewMode === "interactive" ? "active" : ""}`}
              onClick={() => setViewMode("interactive")}
            >
              Explorador Interactivo
            </button>
            <button
              className={`toggle-btn ${viewMode === "diagram" ? "active" : ""}`}
              onClick={() => setViewMode("diagram")}
            >
              Diagrama Completo
            </button>
          </div>

          <button
            className={`autoplay-btn ${autoPlay ? "active" : ""}`}
            onClick={() => setAutoPlay((a) => !a)}
          >
            {autoPlay ? "⏸ Pausar" : "▶ Auto Reproducir"}
          </button>
        </div>
      </div>

      {/* Timeline */}
      <div className="replication-timeline" style={{ background: "#070c08" }}>
        {steps.map((s, i) => (
          <div key={s.id} className="time-node-container">
            <div className="time-node" onClick={() => goTo(i)}>
              <div
                className={`node-bubble ${i === current ? "active" : i < current ? "completed" : "future"}`}
                style={{
                  borderColor: i <= current ? s.accent : "#1e3223",
                  background: i === current ? s.accent + "22" : i < current ? s.accent + "10" : "transparent",
                  color: i <= current ? s.accent : "#638a71",
                }}
              >
                {i < current ? "✓" : s.icon}
              </div>
              <div className={`node-title ${i === current ? "active" : ""}`}>{s.title.split(" ")[0]} {s.title.split(" ").slice(1).join(" ")}</div>
            </div>
            {i < steps.length - 1 && (
              <div
                className="timeline-connector"
                style={{
                  background: i < current
                    ? `linear-gradient(90deg, ${steps[i].accent}, ${steps[i + 1].accent})`
                    : "#1e3223",
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Main Workspace Grid */}
      <div className="workspace-grid">
        {/* Left Panel */}
        <div className="info-panel" style={{ "--glow-color": step.accent }}>
          <style>{`.info-panel::before { background: ${step.accent}; }`}</style>
          <div className={`fade-block ${visible ? "shown" : "hidden"}`}>
            <div className="step-index-tag">Paso {current + 1} de {steps.length}</div>

            <div
              className="enzyme-pill"
              style={{
                color: step.accent,
                borderColor: step.accent + "40",
                background: step.accent + "12",
              }}
            >
              ⚙️ {step.enzyme}
            </div>

            <h2 className="step-heading" style={{ color: step.accent }}>{step.title}</h2>
            <h3 className="step-subheading">{step.subtitle}</h3>

            <p className="step-desc-text">{step.description}</p>
          </div>
        </div>

        {/* Right Visual Panel */}
        <div className="visual-panel">
          <div className="visual-container">
            {viewMode === "interactive" ? (
              <div style={{ width: "100%" }}>
                <div style={{ fontSize: 11, letterSpacing: 1.5, color: "#638a71", textTransform: "uppercase", marginBottom: 12, fontFamily: "JetBrains Mono" }}>
                  Estructura 3D de la Transcripción
                </div>
                <div style={{ position: "relative", width: "100%" }}>
                  <model-viewer
                    src="/transtripcion2.glb"
                    alt="Modelo 3D Interactivo de la Transcripción del ADN"
                    camera-controls
                    auto-rotate
                    shadow-intensity="1"
                    style={{ width: "100%", height: "260px", outline: "none", background: "#0c120e", borderRadius: "12px", border: "1px solid #1e2d22" }}
                  ></model-viewer>

                  {/* Floating zoom button */}
                  <button
                    onClick={() => setIs3DMaximized(true)}
                    style={{
                      position: "absolute",
                      bottom: "12px",
                      right: "12px",
                      background: "#10ffb0d0",
                      border: "none",
                      color: "#080c09",
                      padding: "8px 14px",
                      borderRadius: "6px",
                      fontSize: "11px",
                      fontWeight: "bold",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      boxShadow: "0 4px 10px rgba(16, 255, 176, 0.3)",
                      transition: "all 0.2s"
                    }}
                    onMouseOver={(e) => { e.currentTarget.style.background = "#10ffb0"; }}
                    onMouseOut={(e) => { e.currentTarget.style.background = "#10ffb0d0"; }}
                  >
                    🔍 Ampliar 3D
                  </button>
                </div>
              </div>
            ) : (
              <div className="diagram-view" style={{ position: "relative", width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ position: "relative", width: "100%", maxWidth: "500px" }}>
                  <img
                    className="diagram-img"
                    src="/captura-2.png"
                    alt="Diagrama de la Transcripción del ADN"
                    style={{ width: "100%", borderRadius: "12px", border: "1px solid #1b3223", cursor: "pointer" }}
                    onClick={() => setIsImageMaximized(true)}
                  />

                  {/* Floating zoom button */}
                  <button
                    onClick={() => setIsImageMaximized(true)}
                    style={{
                      position: "absolute",
                      bottom: "12px",
                      right: "12px",
                      background: "#10ffb0d0",
                      border: "none",
                      color: "#080c09",
                      padding: "8px 14px",
                      borderRadius: "6px",
                      fontSize: "11px",
                      fontWeight: "bold",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      boxShadow: "0 4px 10px rgba(16, 255, 176, 0.3)",
                      transition: "all 0.2s"
                    }}
                    onMouseOver={(e) => { e.currentTarget.style.background = "#10ffb0"; }}
                    onMouseOut={(e) => { e.currentTarget.style.background = "#10ffb0d0"; }}
                  >
                    🔍 Ampliar Imagen
                  </button>
                </div>
                <div className="diagram-caption" style={{ marginTop: "12px" }}>
                  Diagrama completo de la transcripción del ADN a ARN
                </div>
              </div>
            )}
          </div>

          <div className="cards-container">
            {step.detalles.map((d, idx) => (
              <div
                className="info-card"
                key={idx}
                style={{ borderColor: visible ? step.accent + "25" : "#1a2f20" }}
              >
                <div className="card-lbl">{d.label}</div>
                <div className="card-val">{d.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="bottom-nav">
        <button className="btn-navigation" onClick={prev} disabled={current === 0}>
          ← Anterior
        </button>

        <div className="step-indicator-text">
          Paso <span style={{ color: step.accent, fontWeight: "bold" }}>{current + 1}</span> / {steps.length}
        </div>

        <button className="btn-navigation primary" onClick={next} disabled={current === steps.length - 1}>
          Siguiente →
        </button>
      </div>

      {/* Maximized Fullscreen Image Overlay */}
      {isImageMaximized && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          background: "#080c09ef",
          backdropFilter: "blur(12px)",
          zIndex: 99999,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px",
          boxSizing: "border-box"
        }}>
          {/* Close button X */}
          <button
            onClick={() => setIsImageMaximized(false)}
            style={{
              position: "absolute",
              top: "24px",
              right: "24px",
              background: "#10ffb01b",
              border: "1px solid #10ffb040",
              color: "#10ffb0",
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              fontSize: "20px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s"
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = "#10ffb033"; }}
            onMouseOut={(e) => { e.currentTarget.style.background = "#10ffb01b"; }}
          >
            ✕
          </button>

          <img
            src="/captura-2.png"
            alt="Diagrama Maximizado de la Transcripción del ADN"
            style={{ maxWidth: "90%", maxHeight: "80%", objectFit: "contain", borderRadius: "12px", border: "1px solid #1b3223", boxShadow: "0 8px 32px rgba(16, 255, 176, 0.15)" }}
          />

          <div style={{
            color: "#638a71",
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "13px",
            marginTop: "16px",
            textAlign: "center"
          }}>
            Diagrama de Transcripción del ADN (Pantalla Completa) · Haz clic en la ✕ para cerrar
          </div>
        </div>
      )}

      {/* Maximized 3D Fullscreen Overlay */}
      {is3DMaximized && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          background: "#080c09ef",
          backdropFilter: "blur(12px)",
          zIndex: 99999,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px",
          boxSizing: "border-box"
        }}>
          {/* Close button X */}
          <button
            onClick={() => setIs3DMaximized(false)}
            style={{
              position: "absolute",
              top: "24px",
              right: "24px",
              background: "#10ffb01b",
              border: "1px solid #10ffb040",
              color: "#10ffb0",
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              fontSize: "20px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s"
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = "#10ffb033"; }}
            onMouseOut={(e) => { e.currentTarget.style.background = "#10ffb01b"; }}
          >
            ✕
          </button>

          <model-viewer
            src="/transtripcion2.glb"
            alt="Modelo 3D Maximizado de la Transcripción del ADN"
            camera-controls
            auto-rotate
            shadow-intensity="1"
            style={{ width: "90%", height: "80vh", outline: "none", background: "#0c120e", borderRadius: "12px", border: "1px solid #1e2d22", boxShadow: "0 8px 32px rgba(16, 255, 176, 0.15)" }}
          ></model-viewer>

          <div style={{
            color: "#638a71",
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "13px",
            marginTop: "16px",
            textAlign: "center"
          }}>
            Estructura 3D de la Transcripción (Pantalla Completa) · Haz clic en la ✕ para cerrar
          </div>
        </div>
      )}
    </div>
  );
}
