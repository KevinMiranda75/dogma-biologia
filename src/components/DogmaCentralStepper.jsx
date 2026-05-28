import { useState } from "react";
import DogmaReplicacion from "./DogmaReplicacion";
import DogmaTranscripcion from "./DogmaTranscripcion";
import DogmaTraduccion from "./DogmaTraduccion";

export default function DogmaCentralStepper() {
  const [activeTab, setActiveTab] = useState("replicacion");

  return (
    <div className="app-main-wrapper">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500&display=swap');
        
        * { box-sizing: border-box; margin: 0; padding: 0; }

        .app-main-wrapper {
          font-family: 'Outfit', sans-serif;
          background: #080c09;
          min-height: 100vh;
          color: #e2e8f0;
          display: flex;
          flex-direction: column;
        }

        /* Top Header */
        .global-header {
          background: #050806;
          border-bottom: 1px solid #142218;
          padding: 20px 28px 10px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .header-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        .header-title-container {
          display: flex;
          flex-direction: column;
        }

        .header-main-title {
          font-weight: 700;
          font-size: 24px;
          letter-spacing: -0.8px;
          color: #10ffb0;
          display: flex;
          align-items: center;
          gap: 8px;
          text-shadow: 0 0 10px rgba(16, 255, 176, 0.1);
        }

        .header-subtitle-tag {
          font-size: 11px;
          color: #638a71;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-top: 4px;
          font-family: 'JetBrains Mono', monospace;
        }

        /* Process Navigation Tabs */
        .tabs-navbar {
          display: flex;
          gap: 10px;
          border-bottom: 1px solid #142218;
          padding-top: 4px;
          overflow-x: auto;
        }

        .tab-item-btn {
          background: transparent;
          border: none;
          outline: none;
          color: #638a71;
          padding: 12px 20px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          position: relative;
          display: flex;
          align-items: center;
          gap: 8px;
          border-radius: 6px 6px 0 0;
          white-space: nowrap;
        }

        .tab-item-btn:hover {
          color: #e2e8f0;
          background: rgba(16, 255, 176, 0.03);
        }

        .tab-item-btn.active {
          color: #10ffb0;
          background: #090e0b;
        }

        .tab-item-btn.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 100%;
          height: 2px;
          background: #10ffb0;
          box-shadow: 0 0 8px #10ffb0;
        }

        /* Shared Timeline styles */
        .replication-timeline {
          display: flex;
          align-items: center;
          padding: 20px 28px;
          overflow-x: auto;
          background: #090e0a;
          border-bottom: 1px solid #142218;
        }

        .time-node-container {
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }

        .time-node {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: all 0.2s;
          padding: 0 4px;
        }

        .node-bubble {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          border: 2px solid;
          transition: all 0.3s;
          position: relative;
        }

        .node-bubble.active {
          transform: scale(1.15);
          box-shadow: 0 0 15px currentColor;
        }

        .node-bubble.completed {
          opacity: 0.85;
        }

        .node-bubble.future {
          opacity: 0.3;
        }

        .node-title {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          color: #638a71;
          max-width: 75px;
          text-align: center;
          line-height: 1.2;
        }

        .node-title.active {
          color: #10ffb0;
        }

        .timeline-connector {
          width: 45px;
          height: 2px;
          margin-bottom: 16px;
          transition: background 0.3s;
        }

        /* Shared View Mode Controls */
        .view-toggle {
          background: #0f1a12;
          border: 1px solid #1e3626;
          border-radius: 20px;
          padding: 3px;
          display: flex;
          gap: 4px;
        }

        .toggle-btn {
          background: transparent;
          border: none;
          color: #638a71;
          padding: 6px 14px;
          border-radius: 16px;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .toggle-btn.active {
          background: #10ffb0;
          color: #080c09;
          font-weight: 600;
        }

        .autoplay-btn {
          background: transparent;
          border: 1px solid #204c32;
          color: #10ffb0;
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 11px;
          font-family: 'JetBrains Mono', monospace;
          letter-spacing: 1px;
          cursor: pointer;
          text-transform: uppercase;
          transition: all 0.2s;
        }
        .autoplay-btn:hover { background: #112d1b; border-color: #10ffb0; }
        .autoplay-btn.active { background: #112d1b; border-color: #10ffb0; color: #10ffb0; box-shadow: 0 0 10px rgba(16, 255, 176, 0.2); }

        /* Shared Layout Grid */
        .workspace-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 0;
          flex: 1;
        }

        @media (max-width: 900px) {
          .workspace-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Shared Left Content Panel */
    .info-panel {
  padding: 20px 28px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  border-right: 1px solid #142218;
  position: relative;
  overflow: hidden;
}

        .info-panel::before {
          content: '';
          position: absolute;
          top: -100px;
          left: -100px;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.15;
          pointer-events: none;
          transition: background 0.5s ease;
        }

        .step-index-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          letter-spacing: 2px;
          color: #638a71;
          margin-bottom: 12px;
          text-transform: uppercase;
        }

        .enzyme-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          font-family: 'JetBrains Mono', monospace;
          margin-bottom: 20px;
          border: 1px solid;
          width: fit-content;
        }

        .step-heading {
          font-size: 32px;
          font-weight: 700;
          letter-spacing: -0.5px;
          margin-bottom: 4px;
          line-height: 1.2;
        }

        .step-subheading {
          font-size: 15px;
          color: #a8c0b0;
          margin-bottom: 24px;
        }

        .step-desc-text {
          font-size: 15px;
          line-height: 1.7;
          color: #94a3b8;
          margin-bottom: 24px;
        }

        /* Shared Right Visual Panel */
        .visual-panel {
          padding: 36px 28px;
          background: #090e0b;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 24px;
        }

        .visual-container {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .diagram-view {
          position: relative;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .diagram-img {
          width: 100%;
          max-width: 500px;
          border-radius: 12px;
          border: 1px solid #1b3223;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
          transition: transform 0.3s;
        }
        .diagram-img:hover {
          transform: scale(1.02);
        }

        .diagram-caption {
          font-size: 12px;
          color: #638a71;
          font-family: 'JetBrains Mono', monospace;
          text-align: center;
        }

        /* Cards Grid */
        .cards-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: auto;
        }

        .info-card {
          background: #0d1610;
          border: 1px solid #1a2f20;
          border-radius: 10px;
          padding: 14px;
          transition: border-color 0.3s;
        }

        .card-lbl {
          font-size: 10px;
          color: #638a71;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 4px;
          font-family: 'JetBrains Mono', monospace;
        }

        .card-val {
          font-size: 13px;
          color: #e2e8f0;
          font-weight: 500;
        }

        /* Navigation Bar (Footer) */
        .bottom-nav {
          background: #090e0a;
          border-top: 1px solid #142218;
          padding: 16px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .btn-navigation {
          background: transparent;
          border: 1px solid #1b3223;
          color: #10ffb0;
          padding: 10px 22px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .btn-navigation:hover:not(:disabled) {
          background: #10ffb0;
          color: #080c09;
          border-color: #10ffb0;
          box-shadow: 0 0 12px rgba(16, 255, 176, 0.3);
        }

        .btn-navigation:disabled {
          opacity: 0.25;
          cursor: not-allowed;
          color: #638a71;
        }

        .btn-navigation.primary {
          background: #112d1b;
          border-color: #204c32;
        }

        .step-indicator-text {
          font-size: 12px;
          color: #638a71;
          font-family: 'JetBrains Mono', monospace;
        }

        .fade-block {
          transition: opacity 0.25s ease, transform 0.25s ease;
        }
        .fade-block.hidden {
          opacity: 0;
          transform: translateY(10px);
        }
        .fade-block.shown {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      {/* Global Title Header */}
      <div className="global-header">
        <div className="header-top-row">
          <div className="header-title-container">
            <h1 className="header-main-title">🧬 Dogma Central de la Biología Molecular</h1>
            <div className="header-subtitle-tag">Flujo de la Información Genética</div>
          </div>
        </div>

        {/* Global Tabs Menu */}
        <div className="tabs-navbar">
          <button
            className={`tab-item-btn ${activeTab === "replicacion" ? "active" : ""}`}
            onClick={() => setActiveTab("replicacion")}
          >
            🧬 1. Replicación
          </button>
          <button
            className={`tab-item-btn ${activeTab === "transcripcion" ? "active" : ""}`}
            onClick={() => setActiveTab("transcripcion")}
          >
            🧶 2. Transcripción
          </button>
          <button
            className={`tab-item-btn ${activeTab === "traduccion" ? "active" : ""}`}
            onClick={() => setActiveTab("traduccion")}
          >
            🔗 3. Traducción
          </button>
        </div>
      </div>

      {/* Content Rendering based on Active Tab */}
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        {activeTab === "replicacion" && <DogmaReplicacion />}
        {activeTab === "transcripcion" && <DogmaTranscripcion />}
        {activeTab === "traduccion" && <DogmaTraduccion />}
      </div>
    </div>
  );
}
