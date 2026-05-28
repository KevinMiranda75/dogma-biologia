import { useState, useEffect, useRef } from "react";

const steps = [
  {
    id: 0,
    title: "Iniciación",
    subtitle: "Ensamble del Complejo de Traducción",
    enzyme: "Ribosoma (Subunidades) + tRNA Iniciador",
    color: "#00b894",
    accent: "#55efc4",
    bg: "#051e18",
    icon: "🏗️",
    description:
      "La traducción comienza cuando la subunidad ribosomal menor se une al extremo 5' del ARNm maduro y lo recorre buscando el codón de inicio (AUG). El tRNA iniciador, que transporta el aminoácido Metionina (Met), se une a este codón gracias a su anticodón complementario (UAC). A continuación, la subunidad ribosomal mayor se acopla al complejo, posicionando el tRNA iniciador en el sitio P (Peptidil) y dejando libre el sitio A (Aminoacil) para el siguiente aminoácido.",
    detalles: [
      { label: "Codón de Inicio", value: "AUG (mRNA)" },
      { label: "Anticodón iniciador", value: "UAC (tRNA)" },
      { label: "Primer Aminoácido", value: "Metionina (Met)" },
      { label: "Complejo", value: "Ensamblado completo de subunidades" },
    ],
  },
  {
    id: 1,
    title: "Elongación",
    subtitle: "Crecimiento del polipéptido",
    enzyme: "Ribosoma + tRNAs Elongadores",
    color: "#e84393",
    accent: "#fd79a8",
    bg: "#220e1a",
    icon: "🔗",
    description:
      "A medida que el ribosoma lee los codones sucesivos en el ARNm, nuevos tRNAs que cargan sus aminoácidos específicos entran al sitio A. El ribosoma cataliza la formación de un enlace peptídico entre el grupo carboxilo del aminoácido en el sitio P y el grupo amino del nuevo aminoácido en el sitio A. Después, el ribosoma avanza 3 nucleótidos (translocación): el tRNA descargado pasa al sitio E (Salida) y se libera, mientras que el peptidil-tRNA pasa al sitio P, repitiendo el ciclo.",
    detalles: [
      { label: "Lectura de Código", value: "Codón por codón (de 3 en 3)" },
      { label: "Enlace Químico", value: "Enlace Peptídico (covalente)" },
      { label: "Sitios Activos", value: "A (Entrada) ➔ P (Enlace) ➔ E (Salida)" },
      { label: "Dirección de lectura", value: "El ARNm se lee de 5' ➔ 3'" },
    ],
  },
  {
    id: 2,
    title: "Terminación",
    subtitle: "Liberación de la proteína nueva",
    enzyme: "Factor de Liberación (RF)",
    color: "#0984e3",
    accent: "#74b9ff",
    bg: "#091724",
    icon: "🕊️",
    description:
      "La síntesis de la proteína finaliza cuando el ribosoma se topa con uno de los tres codones de parada o STOP (UAA, UAG o UGA) en el sitio A. Como no existen tRNAs para estos codones, una proteína llamada 'Factor de Liberación' se une a ellos. Esto induce a que la peptidil transferasa agregue una molécula de agua en lugar de un aminoácido, liberando la cadena polipeptídica terminada. El ribosoma se desmonta en sus dos subunidades y libera el ARNm.",
    detalles: [
      { label: "Codones Stop", value: "UAA, UAG, UGA" },
      { label: "Factor de Liberación", value: "Proteína que simula un tRNA" },
      { label: "Resultado del corte", value: "Liberación de la cadena de aminoácidos" },
      { label: "Disociación", value: "El ribosoma se separa por completo" },
    ],
  },
  {
    id: 3,
    title: "Plegamiento y Maduración",
    subtitle: "Estructuración de la proteína funcional",
    enzyme: "Chaperonas Moleculares",
    color: "#ff7b00",
    accent: "#ff9f43",
    bg: "#1e130c",
    icon: "🧬",
    description:
      "La cadena lineal de aminoácidos recién sintetizada carece de actividad biológica por sí sola. Para volverse funcional, debe plegarse en una estructura tridimensional altamente específica. Este proceso está guiado por las propiedades químicas de sus aminoácidos y asistido por proteínas chaperonas (como Hsp70 o GroEL). La proteína adquiere su estructura secundaria (hélices-alfa, láminas-beta), terciaria (plegamiento tridimensional global) y, a veces, cuaternaria (ensamble de varias cadenas).",
    detalles: [
      { label: "Estructura Primaria", value: "Secuencia lineal de aminoácidos" },
      { label: "Chaperonas", value: "Evitan que se pliegue incorrectamente" },
      { label: "Estructura Terciaria", value: "Forma 3D nativa funcional" },
      { label: "Destino", value: "Lista para cumplir funciones en la célula" },
    ],
  },
];



export default function DogmaTraduccion() {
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
                    src="/traduccion.glb"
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
            src="/traduccion.glb"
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