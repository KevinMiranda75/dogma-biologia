import { useState, useEffect, useRef } from "react";

const steps = [
  {
    id: 0,
    title: "Iniciación y Desenrollamiento",
    subtitle: "Apertura de la doble hélice",
    enzyme: "Helicasa + Topoisomerasa",
    color: "#ff7b00",
    accent: "#ff9f43",
    bg: "#1e130c",
    icon: "🔓",
    description:
      "El proceso comienza cuando la enzima Helicasa rompe los puentes de hidrógeno que unen las bases nitrogenadas de las dos cadenas de ADN, abriéndolas como una cremallera y formando la 'horquilla de replicación'. Para evitar que el ADN se enrede debido a la tensión generada al desenrollarse, la Topoisomerasa corta y une las hebras aliviando la torsión. Las proteínas SSB se unen a las hebras separadas para que no vuelvan a juntarse.",
    detalles: [
      { label: "Helicasa", value: "Rompe enlaces y abre hebras" },
      { label: "Topoisomerasa", value: "Alivia la tensión de torsión" },
      { label: "Proteínas SSB", value: "Evitan el reasociamiento" },
      { label: "Estructura", value: "Horquilla de replicación" },
    ],
  },
  {
    id: 1,
    title: "Síntesis del Cebador",
    subtitle: "Colocación del punto de inicio",
    enzyme: "Primasa",
    color: "#e84393",
    accent: "#fd79a8",
    bg: "#220e1a",
    icon: "📍",
    description:
      "La enzima DNA Polimerasa no puede iniciar la síntesis de una cadena de ADN desde cero; necesita un extremo 3'-OH libre al cual añadir nucleótidos. Para resolver esto, la Primasa (una ARN polimerasa) sintetiza un corto fragmento de ARN complementario llamado 'cebador' o 'primer'. Este cebador sirve como punto de anclaje para que la DNA Polimerasa comience su trabajo.",
    detalles: [
      { label: "Enzima", value: "ARN Primasa" },
      { label: "Cebador", value: "Fragmento de ARN (~10 nucleótidos)" },
      { label: "Requerimiento", value: "Aporta extremo 3'-OH libre" },
      { label: "Ubicación", value: "Inicio de cada nuevo fragmento" },
    ],
  },
  {
    id: 2,
    title: "Elongación: Cadena Líder",
    subtitle: "Síntesis continua hacia la horquilla",
    enzyme: "DNA Polimerasa III",
    color: "#00b894",
    accent: "#55efc4",
    bg: "#051e18",
    icon: "🚀",
    description:
      "La DNA Polimerasa III lee la cadena molde en sentido 3' ➔ 5' y sintetiza la nueva cadena en dirección 5' ➔ 3'. En la hebra molde que va de 3' a 5' hacia la horquilla, la síntesis se realiza de manera continua. La polimerasa se une al cebador inicial y avanza sin detenerse a medida que la helicasa sigue abriendo el ADN. A esta cadena se le conoce como 'cadena líder' o 'adelantada'.",
    detalles: [
      { label: "Enzima", value: "DNA Polimerasa III" },
      { label: "Dirección", value: "5' ➔ 3' (continuo)" },
      { label: "Plantilla molde", value: "Cadena 3' ➔ 5'" },
      { label: "Velocidad", value: "~1000 nucleótidos/segundo" },
    ],
  },
  {
    id: 3,
    title: "Elongación: Cadena Rezagada",
    subtitle: "Síntesis discontinua y Fragmentos de Okazaki",
    enzyme: "DNA Polimerasa III + Primasa",
    color: "#0984e3",
    accent: "#74b9ff",
    bg: "#091724",
    icon: "🧱",
    description:
      "Dado que el ADN es antiparalelo y la polimerasa solo puede sintetizar en dirección 5' ➔ 3', la otra hebra molde (que va de 5' a 3' hacia la horquilla) debe sintetizarse en sentido contrario al avance de la horquilla. La primasa coloca cebadores repetidamente a medida que el ADN se abre, y la DNA Polimerasa III sintetiza pequeños fragmentos de ADN hacia atrás. Estos fragmentos discontinuos se denominan 'Fragmentos de Okazaki'.",
    detalles: [
      { label: "Hebra rezagada", value: "Molde en dirección 5' ➔ 3'" },
      { label: "Fragmentos", value: "Okazaki (~100-200 nucleótidos en eucariotas)" },
      { label: "Mecanismo", value: "Discontinuo por bucles" },
      { label: "Cebadores", value: "Múltiples cebadores de ARN" },
    ],
  },
  {
    id: 4,
    title: "Reemplazo de Cebadores y Unión",
    subtitle: "Sellar y finalizar el proceso",
    enzyme: "DNA Polimerasa I + Ligasa",
    color: "#6c5ce7",
    accent: "#a29bfe",
    bg: "#151025",
    icon: "🔒",
    description:
      "Una vez sintetizadas las cadenas, el trabajo no ha terminado: la hebra aún contiene los cebadores de ARN y los fragmentos de Okazaki están separados. La DNA Polimerasa I entra en acción eliminando los cebadores de ARN (gracias a su actividad exonucleasa) y rellenando los huecos resultantes con nucleótidos de ADN. Finalmente, la DNA Ligasa sella las uniones entre fragmentos creando enlaces fosfodiéster, resultando en dos hebras continuas y completas de ADN.",
    detalles: [
      { label: "DNA Polimerasa I", value: "Elimina ARN y rellena con ADN" },
      { label: "DNA Ligasa", value: "Une fragmentos covalentemente" },
      { label: "Enlace químico", value: "Enlace fosfodiéster" },
      { label: "Resultado", value: "Dos moléculas de ADN bicatenario" },
    ],
  },
];

function ReplicationForkAnimation({ step }) {
  return (
    <svg width="100%" height="260" viewBox="0 0 600 260" style={{ background: "#0c120e", borderRadius: "12px", border: "1px solid #1e2d22" }}>
      <defs>
        <filter id="glow-orange" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="glow-pink" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="glow-green" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="glow-blue" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      <g opacity="0.05" stroke="#22ff80" strokeWidth="0.5">
        {[...Array(12)].map((_, i) => (
          <line key={`v-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="260" />
        ))}
        {[...Array(6)].map((_, i) => (
          <line key={`h-${i}`} x1="0" y1={i * 50} x2="600" y2={i * 50} />
        ))}
      </g>

      <path d="M 50 40 L 250 40 Q 320 40 370 90 T 550 130" fill="none" stroke="#4a5a52" strokeWidth="4" />
      <path d="M 50 220 L 250 220 Q 320 220 370 170 T 550 130" fill="none" stroke="#4a5a52" strokeWidth="4" />

      {step === 0 && (
        <g stroke="#ffffff15" strokeWidth="2">
          <line x1="510" y1="120" x2="510" y2="140" />
          <line x1="530" y1="125" x2="530" y2="135" />
          <line x1="490" y1="110" x2="490" y2="150" />
          <line x1="470" y1="105" x2="470" y2="155" />
        </g>
      )}

      {step >= 0 && (
        <g>
          <circle cx="510" cy="130" r="16" fill="#9b59b6" opacity="0.8" filter="url(#glow-blue)" />
          <text x="510" y="134" fill="#fff" fontSize="10" textAnchor="middle" fontWeight="bold">Top</text>

          <polygon
            points="340,110 375,130 340,150"
            fill="#e67e22"
            opacity="0.9"
            filter="url(#glow-orange)"
            style={{
              transform: step > 0 ? "translateX(25px)" : "none",
              transition: "transform 1s ease",
            }}
          />
          <text
            x="332"
            y="134"
            fill="#ffcc00"
            fontSize="9"
            fontFamily="monospace"
            style={{
              transform: step > 0 ? "translateX(25px)" : "none",
              transition: "transform 1s ease",
            }}
          >
            Helicasa
          </text>

          <circle cx="280" cy="30" r="6" fill="#f1c40f" />
          <circle cx="300" cy="30" r="6" fill="#f1c40f" />
          <circle cx="280" cy="230" r="6" fill="#f1c40f" />
          <circle cx="300" cy="230" r="6" fill="#f1c40f" />
          <text x="290" y="18" fill="#f1c40f" fontSize="7" textAnchor="middle">SSB</text>
        </g>
      )}

      {step >= 1 && (
        <g>
          <path d="M 280 220 L 310 220" stroke="#fd79a8" strokeWidth="6" fill="none" filter="url(#glow-pink)" />
          <text x="295" y="235" fill="#fd79a8" fontSize="8" fontWeight="bold">Primer</text>

          <path d="M 160 40 L 190 40" stroke="#fd79a8" strokeWidth="6" fill="none" filter="url(#glow-pink)" />
          <path d="M 260 40 L 290 40" stroke="#fd79a8" strokeWidth="6" fill="none" filter="url(#glow-pink)" />

          {step === 1 && (
            <g>
              <rect x="245" y="15" width="30" height="15" rx="5" fill="#e84393" opacity="0.85" />
              <text x="260" y="26" fill="#fff" fontSize="8" textAnchor="middle" fontWeight="bold">Prim</text>
            </g>
          )}
        </g>
      )}

      {step >= 2 && (
        <g>
          <path
            d={step === 2 ? "M 310 220 L 350 220" : "M 310 220 L 375 220"}
            stroke="#2ecc71"
            strokeWidth="5"
            fill="none"
            filter="url(#glow-green)"
            style={{ transition: "all 1s ease" }}
          />

          <g style={{ transform: step > 2 ? "translateX(25px)" : "none", transition: "transform 1s ease" }}>
            <circle cx="350" cy="220" r="12" fill="#2ecc71" opacity="0.8" stroke="#fff" strokeWidth="1" />
            <text x="350" y="223" fill="#fff" fontSize="8" textAnchor="middle" fontWeight="bold">Pol III</text>
          </g>
        </g>
      )}

      {step >= 3 && (
        <g>
          <path d="M 190 40 L 225 40" stroke="#3498db" strokeWidth="5" fill="none" filter="url(#glow-blue)" />

          <path
            d={step === 3 ? "M 290 40 L 310 40" : "M 290 40 L 330 40"}
            stroke="#3498db"
            strokeWidth="5"
            fill="none"
            filter="url(#glow-blue)"
            style={{ transition: "all 1s ease" }}
          />
          <text x="210" y="55" fill="#3498db" fontSize="8">Frag. Okazaki</text>

          {step === 3 && (
            <g>
              <circle cx="310" cy="40" r="12" fill="#3498db" opacity="0.8" stroke="#fff" strokeWidth="1" />
              <text x="310" y="43" fill="#fff" fontSize="8" textAnchor="middle" fontWeight="bold">Pol III</text>
            </g>
          )}
        </g>
      )}

      {step >= 4 && (
        <g>
          <circle cx="160" cy="40" r="11" fill="#9b59b6" opacity="0.9" filter="url(#glow-blue)" />
          <text x="160" y="43" fill="#fff" fontSize="8" textAnchor="middle" fontWeight="bold">Pol I</text>

          <circle cx="235" cy="40" r="11" fill="#f1c40f" opacity="0.9" filter="url(#glow-orange)" />
          <text x="235" y="43" fill="#000" fontSize="8" textAnchor="middle" fontWeight="bold">Lig</text>

          <path d="M 160 40 L 260 40" stroke="#3498db" strokeWidth="5" fill="none" />
          <path d="M 260 40 L 360 40" stroke="#3498db" strokeWidth="5" fill="none" />
        </g>
      )}

      <text x="50" y="30" fill="#a8c8bc" fontSize="9" fontFamily="monospace">5'</text>
      <text x="50" y="235" fill="#a8c8bc" fontSize="9" fontFamily="monospace">3'</text>
      <text x="560" y="115" fill="#a8c8bc" fontSize="9" fontFamily="monospace">3'</text>
      <text x="560" y="150" fill="#a8c8bc" fontSize="9" fontFamily="monospace">5'</text>
    </svg>
  );
}

export default function DogmaReplicacion() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [visible, setVisible] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);
  const [viewMode, setViewMode] = useState("interactive");
  const [isMaximized, setIsMaximized] = useState(false);
  const [isImageMaximized, setIsImageMaximized] = useState(false);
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
        background: "#0a110c",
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
            Proceso 1: Duplicación Semiconservativa del ADN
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
      <div className="replication-timeline">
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
                  Estructura 3D del ADN
                </div>
                <div style={{ position: "relative", width: "100%" }}>
                  <model-viewer
                    src="/replicacion.glb"
                    alt="Modelo 3D Interactivo del ADN"
                    camera-controls
                    auto-rotate
                    shadow-intensity="1"
                    style={{ width: "100%", height: "260px", outline: "none", background: "#0c120e", borderRadius: "12px", border: "1px solid #1e2d22" }}
                  ></model-viewer>

                  {/* Floating zoom button */}
                  <button
                    onClick={() => setIsMaximized(true)}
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
                    src="/captura-1.png"
                    alt="Diagrama de la Replicación del ADN"
                    style={{ width: "100%", borderRadius: "12px", border: "1px solid #1b3223", cursor: "pointer" }}
                    onClick={() => setIsImageMaximized(true)}
                  />
                  
                  {/* Floating zoom button for image */}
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
                  Diagrama completo de la horquilla de replicación del ADN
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

      {/* Maximized Fullscreen 3D Overlay */}
      {isMaximized && (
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
            onClick={() => setIsMaximized(false)}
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
            src="/replicacion.glb"
            alt="Modelo 3D Interactivo del ADN"
            camera-controls
            auto-rotate
            shadow-intensity="1.5"
            style={{ width: "100%", height: "85%", outline: "none" }}
          ></model-viewer>

          <div style={{
            color: "#638a71",
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "13px",
            marginTop: "16px",
            textAlign: "center"
          }}>
            Modelo 3D del ADN (Pantalla Completa) · Usa el mouse para rotar, zoom y arrastrar
          </div>
        </div>
      )}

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
            src="/captura-1.png"
            alt="Diagrama Maximizado de la Replicación del ADN"
            style={{ maxWidth: "90%", maxHeight: "80%", objectFit: "contain", borderRadius: "12px", border: "1px solid #1b3223", boxShadow: "0 8px 32px rgba(16, 255, 176, 0.15)" }}
          />
          
          <div style={{
            color: "#638a71",
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "13px",
            marginTop: "16px",
            textAlign: "center"
          }}>
            Diagrama de Replicación del ADN (Pantalla Completa) · Haz clic en la ✕ para cerrar
          </div>
        </div>
      )}
    </div>
  );
}
