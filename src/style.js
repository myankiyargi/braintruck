* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: radial-gradient(circle at top, #0f172a 0%, #020617 100%);
  color: #f8fafc;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
  line-height: 1.5;
}

#app {
  width: 100%;
  max-width: 440px;
}

.game-card, .welcome-card {
  background: rgba(30, 41, 59, 0.7);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 28px;
  box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.1);
  margin-bottom: 20px;
}

h1 {
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
  color: #ffffff;
}

p.subtitle {
  font-size: 0.95rem;
  color: #94a3b8;
  margin-bottom: 24px;
}

.meta {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.tag {
  background: rgba(56, 189, 248, 0.12);
  color: #38bdf8;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid rgba(56, 189, 248, 0.2);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stats-bar {
  display: flex;
  justify-content: space-between;
  background: rgba(15, 23, 42, 0.6);
  padding: 12px 18px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  margin-bottom: 24px;
  font-size: 0.85rem;
  color: #64748b;
}

.stats-bar strong {
  color: #e2e8f0;
  display: block;
  font-size: 1rem;
}

button {
  width: 100%;
  padding: 14px 20px;
  border-radius: 14px;
  border: none;
  font-family: inherit;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

button:active {
  transform: scale(0.98);
}

button.primary {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
}

button.primary:hover {
  background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);
  box-shadow: 0 6px 16px rgba(37, 99, 235, 0.4);
}

button.cat-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  flex-direction: column;
  align-items: flex-start;
  padding: 18px;
  margin-bottom: 12px;
}

button.cat-card:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.15);
}

button.cat-card .cat-title {
  font-size: 1.1rem;
  color: #ffffff;
  font-weight: 700;
  margin-bottom: 4px;
}

button.cat-card .cat-desc {
  font-size: 0.85rem;
  color: #94a3b8;
  text-align: left;
  line-height: 1.4;
}

.input-row {
  display: flex;
  gap: 12px;
}

.input-row input {
  flex: 1;
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 14px;
  padding: 14px 16px;
  color: #ffffff;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
}

.input-row input:focus {
  border-color: #3b82f6;
}

.grid {
  display: grid;
  gap: 12px;
  margin: 24px auto;
  justify-content: center;
}

.cell {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  border: 2px solid rgba(255, 255, 255, 0.1);
  background: rgba(15, 23, 42, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  font-weight: 700;
  color: #64748b;
  transition: all 0.2s;
  cursor: pointer;
}

.cell input {
  width: 100%;
  height: 100%;
  background: transparent;
  border: none;
  text-align: center;
  color: #ffffff;
  font-family: inherit;
  font-size: 1.15rem;
  outline: none;
}

.cell.fixed {
  background: rgba(255, 255, 255, 0.05);
  color: #94a3b8;
  cursor: default;
}

.cell.on {
  background: linear-gradient(135deg, #facc15 0%, #eab308 100%);
  border-color: rgba(234, 179, 8, 0.5);
  box-shadow: 0 0 16px rgba(234, 179, 8, 0.35);
  color: #000000;
}

.feedback {
  border-radius: 16px;
  padding: 18px;
  margin: 20px 0;
  font-size: 0.95rem;
  font-weight: 500;
}

.feedback.ok {
  background: rgba(34, 197, 94, 0.12);
  border: 1px solid rgba(34, 197, 94, 0.3);
  color: #4ade80;
}

.feedback.err {
  background: rgba(239, 68, 68, 0.12);
  border: 1px solid rgba(239, 68, 68, 0.3);
  color: #f87171;
}

.feedback .actions {
  display: flex;
  gap: 12px;
  margin-top: 14px;
}

button.success {
  background: #22c55e;
  color: #ffffff;
}

.ineq-wrap {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 20px 0;
  background: rgba(15, 23, 42, 0.4);
  padding: 20px;
  border-radius: 16px;
  overflow-x: auto;
}

.ineq-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: max-content;
}

.ineq-op {
  font-family: monospace;
  font-weight: 700;
  font-size: 1.3rem;
  color: #3b82f6;
  width: 24px;
  text-align: center;
}
