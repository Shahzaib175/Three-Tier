import React, { useState } from 'react';
import './App.css';

// ─────────────────────────────────────────────
// Backend URL is read from the .env file.
// On EC2, set this to your backend EC2 public IP:
//   REACT_APP_BACKEND_URL=http://<backend-ec2-ip>:5000
// ─────────────────────────────────────────────
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';

function App() {
  // State for the health check button
  const [healthStatus, setHealthStatus] = useState(null);
  const [healthLoading, setHealthLoading] = useState(false);
  const [healthError, setHealthError] = useState(null);

  // State for the save test data button
  const [saveStatus, setSaveStatus] = useState(null);
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveError, setSaveError] = useState(null);

  // ── Handler: Check Backend Health ──────────
  const handleCheckBackend = async () => {
    setHealthLoading(true);
    setHealthStatus(null);
    setHealthError(null);

    try {
      const response = await fetch(`${BACKEND_URL}/health`);

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      const data = await response.json();
      setHealthStatus(data.message || 'Backend is healthy!');
    } catch (error) {
      setHealthError(`Could not reach backend: ${error.message}`);
    } finally {
      setHealthLoading(false);
    }
  };

  // ── Handler: Save Test Data ─────────────────
  const handleSaveTestData = async () => {
    setSaveLoading(true);
    setSaveStatus(null);
    setSaveError(null);

    // Sample payload that the backend will save to DynamoDB later
    const testPayload = {
      name: 'Shahzaib Mehmood',
      role: 'DevOps Engineer',
      project: '3-Tier AWS Deployment Practice',
      timestamp: new Date().toISOString(),
    };

    try {
      const response = await fetch(`${BACKEND_URL}/api/data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(testPayload),
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      const data = await response.json();
      setSaveStatus(data.message || 'Data saved successfully!');
    } catch (error) {
      setSaveError(`Could not save data: ${error.message}`);
    } finally {
      setSaveLoading(false);
    }
  };

  return (
    <div className="app">

      {/* ── Header ── */}
      <header className="app-header">
        <div className="badge">TIER 1 — FRONTEND</div>
        <h1 className="headline">
          Shahzaib Mehmood your Frontend is working Perfectly
        </h1>
        <p className="subtext">
          3-Tier AWS Deployment Practice &nbsp;·&nbsp; React + Node.js + DynamoDB
        </p>
      </header>

      {/* ── Info Bar ── */}
      <div className="info-bar">
        <span className="info-item">
          <span className="info-label">Backend URL</span>
          <code className="info-value">{BACKEND_URL}</code>
        </span>
        <span className="info-item">
          <span className="info-label">Env Var</span>
          <code className="info-value">REACT_APP_BACKEND_URL</code>
        </span>
      </div>

      {/* ── Action Cards ── */}
      <main className="cards">

        {/* Card 1: Health Check */}
        <div className="card">
          <div className="card-icon">🩺</div>
          <h2 className="card-title">Health Check</h2>
          <p className="card-desc">
            Calls <code>GET /health</code> on the backend to verify it is
            running and reachable from this frontend.
          </p>

          <button
            className="btn btn-primary"
            onClick={handleCheckBackend}
            disabled={healthLoading}
          >
            {healthLoading ? 'Checking…' : 'Check Backend'}
          </button>

          {healthStatus && (
            <div className="result result-success">
              <span className="result-icon">✅</span> {healthStatus}
            </div>
          )}
          {healthError && (
            <div className="result result-error">
              <span className="result-icon">❌</span> {healthError}
            </div>
          )}
        </div>

        {/* Card 2: Save Test Data */}
        <div className="card">
          <div className="card-icon">💾</div>
          <h2 className="card-title">Save Test Data</h2>
          <p className="card-desc">
            Sends a sample JSON payload to <code>POST /api/data</code>.
            The backend will later forward this to AWS DynamoDB.
          </p>

          <button
            className="btn btn-secondary"
            onClick={handleSaveTestData}
            disabled={saveLoading}
          >
            {saveLoading ? 'Saving…' : 'Save Test Data'}
          </button>

          {saveStatus && (
            <div className="result result-success">
              <span className="result-icon">✅</span> {saveStatus}
            </div>
          )}
          {saveError && (
            <div className="result result-error">
              <span className="result-icon">❌</span> {saveError}
            </div>
          )}
        </div>

      </main>

      {/* ── Architecture Note ── */}
      <section className="arch-note">
        <h3>Architecture Overview</h3>
        <div className="arch-steps">
          <div className="arch-step arch-step--active">
            <div className="step-num">1</div>
            <div className="step-label">Frontend<br /><small>React (this app)</small></div>
          </div>
          <div className="arch-arrow">→</div>
          <div className="arch-step">
            <div className="step-num">2</div>
            <div className="step-label">Backend<br /><small>Node.js Express</small></div>
          </div>
          <div className="arch-arrow">→</div>
          <div className="arch-step">
            <div className="step-num">3</div>
            <div className="step-label">Database<br /><small>AWS DynamoDB</small></div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="app-footer">
        Built by Shahzaib Mehmood &nbsp;·&nbsp; DevSecOps Engineer &nbsp;·&nbsp; BytesOps
      </footer>

    </div>
  );
}

export default App;
