import React, { useState, useEffect } from 'react';

// ─── Design tokens ──────────────────────────────────────────────────────────
const C = {
  bg: '#0B1220',
  surface: '#131C2E',
  surface2: '#1B2540',
  border: '#2A3656',
  borderHi: '#3D4D78',
  text: '#F0EAD9',
  muted: '#7E89A4',
  amber: '#E8B547',
  amberDim: '#9C7A30',
  purple: '#7B2FFF',
  purpleHi: '#9B5BFF',
  red: '#D54545',
  redDim: '#5C1F1F',
};

const fontDisplay = "'Fraunces', 'Times New Roman', serif";
const fontBody = "'Inter', -apple-system, system-ui, sans-serif";
const fontMono = "'JetBrains Mono', 'SF Mono', Menlo, monospace";

// ─── Data ───────────────────────────────────────────────────────────────────
const CHAMPIONS = [
  { code: 'MCI', name: 'Manchester City', titles: 8, lastWon: 2024, lastFinish: 3, popularPick: 7 },
  { code: 'LIV', name: 'Liverpool', titles: 1, lastWon: 2020, lastFinish: 1, popularPick: 12 },
  { code: 'ARS', name: 'Arsenal', titles: 3, lastWon: 2004, lastFinish: 2, popularPick: 15 },
  { code: 'MUN', name: 'Manchester United', titles: 13, lastWon: 2013, lastFinish: 13, popularPick: 26 },
  { code: 'CHE', name: 'Chelsea', titles: 5, lastWon: 2017, lastFinish: 6, popularPick: 18 },
  { code: 'TOT', name: 'Tottenham', titles: 0, lastWon: null, lastFinish: 17, popularPick: 22 },
];

const ROUNDS = [
  { id: 'cl', label: '5th – 7th', detail: 'European nights, just not the big one', historic: 'Every season' },
  { id: 'mid', label: '8th – 10th', detail: 'Mid-table. No Europe.', historic: 'Once a decade' },
  { id: 'low', label: '11th – 14th', detail: 'A bad season by any standard', historic: 'Twice since 1992' },
  { id: 'crisis', label: '15th – 17th', detail: 'Survival football', historic: 'Once since 1992' },
  { id: 'drop', label: '18th – 20th', detail: 'Relegated. The story of the decade.', historic: 'Never in the PL era' },
];

const QUALIFIERS = [
  {
    id: 'cloud',
    q: 'Primary cloud environment',
    options: ['AWS', 'Google Cloud', 'Microsoft Azure', 'Multi-cloud', 'On-premise'],
  },
  {
    id: 'horizon',
    q: 'Where key technology initiatives sit over the next 12 months',
    options: ['In production', 'Active evaluation', 'Planning', 'Not on roadmap'],
  },
  {
    id: 'authority',
    q: 'Your role in those decisions',
    options: ['Decision maker', 'Strong influence', 'Evaluator', 'Observer'],
  },
];

// ─── Helpers ────────────────────────────────────────────────────────────────
const yearsSince = (y) => 2026 - y;
const droughtLine = (c) =>
  c.lastWon === null ? 'STILL CHASING THE FIRST' : `${yearsSince(c.lastWon)} YEARS SINCE LAST`;

function generateCallSVG({ callId, country, round, name, company, isStrategic, date }) {
  const seatMarker = isStrategic ? 'SEATED' : 'LOCKS AT FIRST KICKOFF';
  const seatColor = isStrategic ? '#E8B547' : '#7E89A4';
  const titleLine =
    country.lastWon === null
      ? `${country.titles} PL TITLES · STILL CHASING THE FIRST`
      : `${country.titles} PL ${country.titles === 1 ? 'TITLE' : 'TITLES'} · LAST ${country.lastWon} · ${2026 - country.lastWon} YEARS DRY`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1B2540"/>
      <stop offset="100%" stop-color="#131C2E"/>
    </linearGradient>
  </defs>
  <rect width="1600" height="900" fill="#0B1220"/>
  <rect x="40" y="40" width="1520" height="820" fill="url(#bg)" stroke="#E8B547" stroke-width="1"/>
  <text x="100" y="130" font-family="'JetBrains Mono', monospace" font-size="20" letter-spacing="3.6" fill="#E8B547">THE CALL · PREDICT THE FALL · 2026-27</text>
  <text x="1500" y="130" font-family="'JetBrains Mono', monospace" font-size="18" letter-spacing="2" fill="#9C7A30" text-anchor="end">${callId}</text>
  <text x="100" y="320" font-family="'JetBrains Mono', monospace" font-size="16" letter-spacing="2" fill="#7E89A4">FALLS</text>
  <text x="100" y="380" font-family="'JetBrains Mono', monospace" font-size="56" letter-spacing="4" fill="#E8B547" font-weight="500">${country.code}</text>
  <text x="100" y="470" font-family="'Fraunces', 'Times New Roman', serif" font-size="92" fill="#F0EAD9" text-decoration="line-through" style="text-decoration-color:#D54545;text-decoration-thickness:3px">${country.name}</text>
  <text x="100" y="510" font-family="'JetBrains Mono', monospace" font-size="16" letter-spacing="2" fill="#7E89A4">${titleLine}</text>
  <text x="900" y="320" font-family="'JetBrains Mono', monospace" font-size="16" letter-spacing="2" fill="#7E89A4">FINISHES</text>
  <text x="900" y="430" font-family="'Fraunces', 'Times New Roman', serif" font-size="72" font-style="italic" fill="#E8B547">${round.label}</text>
  <text x="900" y="475" font-family="'JetBrains Mono', monospace" font-size="14" letter-spacing="2" fill="#7E89A4">HISTORIC · ${round.historic.toUpperCase()}</text>
  <line x1="100" y1="740" x2="1500" y2="740" stroke="#3D4D78" stroke-width="1" stroke-dasharray="6,6"/>
  <text x="100" y="790" font-family="'JetBrains Mono', monospace" font-size="14" letter-spacing="2" fill="#7E89A4">${name.toUpperCase()} · ${company.toUpperCase()}</text>
  <text x="1500" y="790" font-family="'JetBrains Mono', monospace" font-size="14" letter-spacing="2" fill="${seatColor}" text-anchor="end">${seatMarker}</text>
  <text x="100" y="820" font-family="'JetBrains Mono', monospace" font-size="11" letter-spacing="2" fill="#3D4D78">PLACED ${date.toUpperCase()} · A YOUNION CONCEPT</text>
</svg>`;
}

function downloadCallCertificate(config) {
  const svgString = generateCallSVG(config);
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);

  const img = new Image();
  img.onload = () => {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 900;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      canvas.toBlob((pngBlob) => {
        if (!pngBlob) {
          // Fallback to SVG if PNG conversion fails
          triggerDownload(svgUrl, `predict-the-fall-${config.callId.toLowerCase()}.svg`);
          return;
        }
        const pngUrl = URL.createObjectURL(pngBlob);
        triggerDownload(pngUrl, `predict-the-fall-${config.callId.toLowerCase()}.png`);
        URL.revokeObjectURL(pngUrl);
        URL.revokeObjectURL(svgUrl);
      }, 'image/png');
    } catch (e) {
      triggerDownload(svgUrl, `predict-the-fall-${config.callId.toLowerCase()}.svg`);
    }
  };
  img.onerror = () => {
    triggerDownload(svgUrl, `predict-the-fall-${config.callId.toLowerCase()}.svg`);
  };
  img.src = svgUrl;
}

function triggerDownload(href, filename) {
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// ─── Components ─────────────────────────────────────────────────────────────
function ProgressRail({ step, total }) {
  return (
    <div style={{ display: 'flex', gap: 4, width: '100%' }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            height: 2,
            background: i <= step ? C.amber : C.border,
            transition: 'background 400ms ease',
          }}
        />
      ))}
    </div>
  );
}

function Eyebrow({ children, color = C.amber }) {
  return (
    <div
      style={{
        fontFamily: fontMono,
        fontSize: 11,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color,
      }}
    >
      {children}
    </div>
  );
}

function PrimaryButton({ children, onClick, disabled }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: disabled ? C.surface2 : hover ? C.purpleHi : C.purple,
        color: disabled ? C.muted : '#fff',
        border: 'none',
        padding: '14px 28px',
        fontFamily: fontBody,
        fontSize: 14,
        fontWeight: 500,
        letterSpacing: '0.02em',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 200ms ease',
        borderRadius: 2,
      }}
    >
      {children}
    </button>
  );
}

function GhostButton({ children, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: 'transparent',
        color: hover ? C.text : C.muted,
        border: 'none',
        padding: '14px 0',
        fontFamily: fontBody,
        fontSize: 13,
        cursor: 'pointer',
        transition: 'color 200ms ease',
      }}
    >
      {children}
    </button>
  );
}

// ─── Step 0: Invitation ─────────────────────────────────────────────────────
function StepIntro({ onNext, isStrategic }) {
  return (
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      <Eyebrow>An invitation · By Younion</Eyebrow>
      <h1
        style={{
          fontFamily: fontDisplay,
          fontSize: 'clamp(48px, 7vw, 84px)',
          fontWeight: 400,
          lineHeight: 0.95,
          letterSpacing: '-0.02em',
          margin: '24px 0 16px',
          color: C.text,
        }}
      >
        Predict
        <br />
        <span style={{ fontStyle: 'italic', color: C.amber }}>the fall.</span>
      </h1>
      <p
        style={{
          fontFamily: fontBody,
          fontSize: 18,
          lineHeight: 1.55,
          color: C.muted,
          maxWidth: 560,
          margin: '0 0 40px',
        }}
      >
        Every campaign this season will ask you to pick the champion. We're asking the
        harder question. Six clubs have owned the Premier League era. Two of them will miss
        the top four this year. Pick the one that falls. Place your call. Join us in May 2027.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 1,
          background: C.border,
          border: `1px solid ${C.border}`,
          marginBottom: 48,
        }}
      >
        {[
          ['01', 'Pick a Big Six contender'],
          ['02', 'Call where they finish'],
          ['03', 'Collect what your call earns'],
        ].map(([n, t]) => (
          <div key={n} style={{ background: C.surface, padding: '20px 24px' }}>
            <div style={{ fontFamily: fontMono, fontSize: 11, color: C.amber, marginBottom: 8 }}>{n}</div>
            <div style={{ fontFamily: fontBody, fontSize: 14, color: C.text, lineHeight: 1.4 }}>{t}</div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 48 }}>
        <div style={{ marginBottom: 24 }}>
          <Eyebrow>What you play for</Eyebrow>
        </div>
        {[
          {
            label: 'THE SEAT',
            title: 'The relive table',
            body: isStrategic
              ? 'A closed-door post-season dinner with Tim Cahill. Sydney, late May 2027. Hosted by your team. Your seat is held — the call is for the jersey and the toast at the table.'
              : 'Twelve places at a closed-door post-season dinner with Tim Cahill. Sydney, late May 2027. Hosted by your team. Earned by the sharpest call against the room.',
          },
          {
            label: 'THE KEEPSAKE',
            title: 'A numbered, limited-run jersey',
            body: 'For everyone who calls the club and the finish. One of thirty. Numbered by your call ID. Not for sale anywhere.',
          },
          {
            label: 'THE READ',
            title: 'A weekly C-suite consensus brief',
            body: 'For everyone who plays. Aggregate of how the regional boardroom is calling, direct to your inbox through the season.',
          },
        ].map((w, i, arr) => (
          <div
            key={w.label}
            style={{
              display: 'grid',
              gridTemplateColumns: '140px 1fr',
              gap: 24,
              paddingBottom: 20,
              paddingTop: i === 0 ? 0 : 20,
              borderBottom: i === arr.length - 1 ? 'none' : `1px solid ${C.border}`,
            }}
          >
            <div style={{ fontFamily: fontMono, fontSize: 11, color: C.amber, letterSpacing: '0.14em', paddingTop: 4 }}>
              {w.label}
            </div>
            <div>
              <div style={{ fontFamily: fontDisplay, fontSize: 22, color: C.text, marginBottom: 6, lineHeight: 1.2 }}>
                {w.title}
              </div>
              <div style={{ fontFamily: fontBody, fontSize: 14, color: C.muted, lineHeight: 1.55 }}>
                {w.body}
              </div>
            </div>
          </div>
        ))}
      </div>

      <PrimaryButton onClick={onNext}>Open the ledger →</PrimaryButton>
      <div style={{ marginTop: 16 }}>
        <Eyebrow color={C.muted}>90 seconds · Predictions lock at first kickoff</Eyebrow>
      </div>
    </div>
  );
}

// ─── Step 1: Champion ───────────────────────────────────────────────────────
function StepChampion({ value, onChange, onNext, onBack }) {
  return (
    <div style={{ maxWidth: 980, margin: '0 auto' }}>
      <Eyebrow>Call 01 of 02</Eyebrow>
      <h2
        style={{
          fontFamily: fontDisplay,
          fontSize: 'clamp(32px, 4.5vw, 52px)',
          fontWeight: 400,
          lineHeight: 1,
          letterSpacing: '-0.015em',
          margin: '20px 0 12px',
          color: C.text,
        }}
      >
        Which giant <span style={{ fontStyle: 'italic', color: C.amber }}>falls?</span>
      </h2>
      <p style={{ fontFamily: fontBody, color: C.muted, marginBottom: 36, maxWidth: 540 }}>
        Six clubs define the Premier League era. Pick the one you'd call to miss the top four.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
        {CHAMPIONS.map((c) => {
          const selected = value === c.code;
          return (
            <button
              key={c.code}
              onClick={() => onChange(c.code)}
              style={{
                background: selected ? C.surface2 : C.surface,
                border: `1px solid ${selected ? C.amber : C.border}`,
                padding: '20px 18px',
                textAlign: 'left',
                cursor: 'pointer',
                fontFamily: fontBody,
                color: C.text,
                transition: 'all 200ms ease',
                position: 'relative',
                borderRadius: 2,
              }}
              onMouseEnter={(e) => {
                if (!selected) e.currentTarget.style.borderColor = C.borderHi;
              }}
              onMouseLeave={(e) => {
                if (!selected) e.currentTarget.style.borderColor = C.border;
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <span
                  style={{
                    fontFamily: fontMono,
                    fontSize: 14,
                    color: C.amber,
                    letterSpacing: '0.16em',
                    paddingTop: 2,
                  }}
                >
                  {c.code}
                </span>
                <span
                  style={{
                    fontFamily: fontDisplay,
                    fontSize: 22,
                    fontWeight: 400,
                    lineHeight: 1.1,
                    textDecoration: selected ? 'line-through' : 'none',
                    textDecorationColor: C.red,
                    textDecorationThickness: 2,
                  }}
                >
                  {c.name}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: fontMono, fontSize: 11 }}>
                <div>
                  <div style={{ color: C.muted, marginBottom: 4 }}>PL TITLES</div>
                  <div style={{ color: C.text, fontSize: 14 }}>{c.titles}</div>
                </div>
                <div>
                  <div style={{ color: C.muted, marginBottom: 4 }}>LAST WON</div>
                  <div style={{ color: C.text, fontSize: 14 }}>{c.lastWon ?? '—'}</div>
                </div>
                <div>
                  <div style={{ color: C.muted, marginBottom: 4 }}>LAST PL</div>
                  <div style={{ color: C.text, fontSize: 14 }}>{c.lastFinish}{c.lastFinish === 1 ? 'st' : c.lastFinish === 2 ? 'nd' : c.lastFinish === 3 ? 'rd' : 'th'}</div>
                </div>
              </div>
              <div
                style={{
                  marginTop: 14,
                  paddingTop: 12,
                  borderTop: `1px solid ${C.border}`,
                  fontFamily: fontMono,
                  fontSize: 10,
                  color: C.muted,
                  letterSpacing: '0.08em',
                }}
              >
                {droughtLine(c)}
              </div>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 40 }}>
        <GhostButton onClick={onBack}>← Back</GhostButton>
        <PrimaryButton onClick={onNext} disabled={!value}>
          Lock the pick →
        </PrimaryButton>
      </div>
    </div>
  );
}

// ─── Step 2: Round ──────────────────────────────────────────────────────────
function StepRound({ champion, value, onChange, onNext, onBack }) {
  const c = CHAMPIONS.find((x) => x.code === champion);
  return (
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      <Eyebrow>Call 02 of 02</Eyebrow>
      <h2
        style={{
          fontFamily: fontDisplay,
          fontSize: 'clamp(32px, 4.5vw, 52px)',
          fontWeight: 400,
          lineHeight: 1,
          letterSpacing: '-0.015em',
          margin: '20px 0 12px',
          color: C.text,
        }}
      >
        Where does <span style={{ fontStyle: 'italic', color: C.amber }}>{c?.name}</span> finish?
      </h2>
      <p style={{ fontFamily: fontBody, color: C.muted, marginBottom: 36 }}>
        The further down you call them, the louder the toast in May 2027. Tiebreaker on final position.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {ROUNDS.map((r, i) => {
          const selected = value === r.id;
          return (
            <button
              key={r.id}
              onClick={() => onChange(r.id)}
              style={{
                background: selected ? C.surface2 : C.surface,
                border: `1px solid ${selected ? C.amber : C.border}`,
                padding: '20px 24px',
                textAlign: 'left',
                cursor: 'pointer',
                fontFamily: fontBody,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'all 200ms ease',
                borderRadius: 2,
              }}
              onMouseEnter={(e) => {
                if (!selected) e.currentTarget.style.borderColor = C.borderHi;
              }}
              onMouseLeave={(e) => {
                if (!selected) e.currentTarget.style.borderColor = C.border;
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                <span style={{ fontFamily: fontMono, fontSize: 11, color: C.amber }}>
                  0{i + 1}
                </span>
                <div>
                  <div style={{ fontFamily: fontDisplay, fontSize: 22, color: C.text }}>{r.label}</div>
                  <div style={{ fontSize: 13, color: C.muted, marginTop: 2 }}>{r.detail}</div>
                </div>
              </div>
              <div style={{ fontFamily: fontMono, fontSize: 10, color: C.muted, letterSpacing: '0.08em' }}>
                HISTORIC · {r.historic}
              </div>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 40 }}>
        <GhostButton onClick={onBack}>← Back</GhostButton>
        <PrimaryButton onClick={onNext} disabled={!value}>
          Continue →
        </PrimaryButton>
      </div>
    </div>
  );
}

// ─── Step 3: Qualifier ──────────────────────────────────────────────────────
function StepQualifier({ profile, setProfile, qual, setQual, onNext, onBack }) {
  const ready =
    profile.name &&
    profile.title &&
    profile.company &&
    profile.email &&
    Object.keys(qual).length === QUALIFIERS.length;

  const inputStyle = {
    background: C.surface,
    border: `1px solid ${C.border}`,
    color: C.text,
    padding: '14px 16px',
    fontFamily: fontBody,
    fontSize: 14,
    width: '100%',
    outline: 'none',
    borderRadius: 2,
  };

  const onInputFocus = (e) => (e.target.style.borderColor = C.amber);
  const onInputBlur = (e) => (e.target.style.borderColor = C.border);

  return (
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      <Eyebrow>Almost done · Who's calling</Eyebrow>
      <h2
        style={{
          fontFamily: fontDisplay,
          fontSize: 'clamp(28px, 4vw, 44px)',
          fontWeight: 400,
          lineHeight: 1.05,
          letterSpacing: '-0.015em',
          margin: '20px 0 32px',
          color: C.text,
        }}
      >
        Where do we send the <span style={{ fontStyle: 'italic', color: C.amber }}>verdict?</span>
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
        <input
          type="text"
          value={profile.name || ''}
          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          placeholder="Full name"
          style={inputStyle}
          onFocus={onInputFocus}
          onBlur={onInputBlur}
        />
        <input
          type="text"
          value={profile.title || ''}
          onChange={(e) => setProfile({ ...profile, title: e.target.value })}
          placeholder="Title"
          style={inputStyle}
          onFocus={onInputFocus}
          onBlur={onInputBlur}
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 32 }}>
        <input
          type="text"
          value={profile.company || ''}
          onChange={(e) => setProfile({ ...profile, company: e.target.value })}
          placeholder="Company"
          style={inputStyle}
          onFocus={onInputFocus}
          onBlur={onInputBlur}
        />
        <input
          type="email"
          value={profile.email || ''}
          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
          placeholder="Work email"
          style={inputStyle}
          onFocus={onInputFocus}
          onBlur={onInputBlur}
        />
      </div>

      <div
        style={{
          borderTop: `1px solid ${C.border}`,
          paddingTop: 28,
          marginBottom: 8,
        }}
      >
        <Eyebrow color={C.muted}>Three quick reads · Helps us frame the May 2027 room</Eyebrow>
      </div>

      {QUALIFIERS.map((q, i) => (
        <div key={q.id} style={{ marginTop: 24 }}>
          <div style={{ fontFamily: fontBody, fontSize: 14, color: C.text, marginBottom: 12 }}>
            <span style={{ fontFamily: fontMono, fontSize: 11, color: C.amber, marginRight: 12 }}>
              Q{i + 1}
            </span>
            {q.q}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {q.options.map((o) => {
              const selected = qual[q.id] === o;
              return (
                <button
                  key={o}
                  onClick={() => setQual({ ...qual, [q.id]: o })}
                  style={{
                    background: selected ? C.amber : 'transparent',
                    color: selected ? C.bg : C.text,
                    border: `1px solid ${selected ? C.amber : C.border}`,
                    padding: '8px 14px',
                    fontFamily: fontBody,
                    fontSize: 13,
                    cursor: 'pointer',
                    transition: 'all 150ms ease',
                    borderRadius: 2,
                  }}
                >
                  {o}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 40 }}>
        <GhostButton onClick={onBack}>← Back</GhostButton>
        <PrimaryButton onClick={onNext} disabled={!ready}>
          Place the call →
        </PrimaryButton>
      </div>
    </div>
  );
}

// ─── Step 4: Confirmation ───────────────────────────────────────────────────
function StepConfirm({ champion, round, profile, onReset, isStrategic }) {
  const c = CHAMPIONS.find((x) => x.code === champion);
  const r = ROUNDS.find((x) => x.id === round);
  const callId = `YN-${(Math.random().toString(36).slice(2, 6) + Date.now().toString(36).slice(-4)).toUpperCase()}`;

  return (
    <div style={{ maxWidth: 880, margin: '0 auto' }}>
      <Eyebrow>Call placed · {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}</Eyebrow>

      <h2
        style={{
          fontFamily: fontDisplay,
          fontSize: 'clamp(36px, 5.5vw, 64px)',
          fontWeight: 400,
          lineHeight: 1,
          letterSpacing: '-0.02em',
          margin: '20px 0 32px',
          color: C.text,
        }}
      >
        Locked in. <span style={{ fontStyle: 'italic', color: C.amber }}>See you in May 2027.</span>
      </h2>

      {/* Call ticket */}
      <div
        style={{
          background: `linear-gradient(135deg, ${C.surface2} 0%, ${C.surface} 100%)`,
          border: `1px solid ${C.amber}`,
          padding: '32px 36px',
          marginBottom: 48,
          position: 'relative',
          borderRadius: 2,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            fontFamily: fontMono,
            fontSize: 10,
            color: C.amberDim,
            letterSpacing: '0.1em',
          }}
        >
          {callId}
        </div>

        <div style={{ fontFamily: fontMono, fontSize: 11, color: C.amber, letterSpacing: '0.18em', marginBottom: 20 }}>
          THE CALL · PREDICT THE FALL · 2026-27
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, alignItems: 'end' }}>
          <div>
            <div style={{ fontFamily: fontMono, fontSize: 10, color: C.muted, letterSpacing: '0.1em', marginBottom: 8 }}>
              FALLS
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
              <span
                style={{
                  fontFamily: fontMono,
                  fontSize: 22,
                  color: C.amber,
                  letterSpacing: '0.18em',
                }}
              >
                {c.code}
              </span>
              <div>
                <div
                  style={{
                    fontFamily: fontDisplay,
                    fontSize: 34,
                    color: C.text,
                    textDecoration: 'line-through',
                    textDecorationColor: C.red,
                    textDecorationThickness: 2,
                    lineHeight: 1,
                  }}
                >
                  {c.name}
                </div>
                <div style={{ fontFamily: fontMono, fontSize: 11, color: C.muted, marginTop: 6 }}>
                  {c.titles} PL {c.titles === 1 ? 'TITLE' : 'TITLES'}
                  {c.lastWon ? ` · LAST ${c.lastWon}` : ' · NEVER IN PL ERA'}
                </div>
              </div>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: fontMono, fontSize: 10, color: C.muted, letterSpacing: '0.1em', marginBottom: 8 }}>
              FINISHES
            </div>
            <div style={{ fontFamily: fontDisplay, fontSize: 32, color: C.amber, fontStyle: 'italic', lineHeight: 1 }}>
              {r.label}
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 28,
            paddingTop: 20,
            borderTop: `1px dashed ${C.borderHi}`,
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: fontMono,
            fontSize: 11,
            color: C.muted,
          }}
        >
          <span>{profile.name?.toUpperCase()} · {profile.company?.toUpperCase()}</span>
          <span style={{ color: isStrategic ? C.amber : C.muted }}>
            {isStrategic ? 'SEATED' : 'LOCKS AT FIRST KICKOFF'}
          </span>
        </div>
      </div>

      {/* Leaderboard peek */}
      <div style={{ marginBottom: 48 }}>
        <Eyebrow>Live board · How the room is calling</Eyebrow>
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[...CHAMPIONS]
            .sort((a, b) => b.popularPick - a.popularPick)
            .slice(0, 5)
            .map((cc, i) => {
              const isMine = cc.code === champion;
              return (
                <div key={cc.code} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <span style={{ fontFamily: fontMono, fontSize: 11, color: C.muted, width: 20 }}>
                    0{i + 1}
                  </span>
                  <span
                    style={{
                      fontFamily: fontMono,
                      fontSize: 12,
                      color: C.amber,
                      letterSpacing: '0.14em',
                      width: 42,
                    }}
                  >
                    {cc.code}
                  </span>
                  <span
                    style={{
                      fontFamily: fontBody,
                      fontSize: 14,
                      color: isMine ? C.amber : C.text,
                      width: 160,
                    }}
                  >
                    {cc.name}
                    {isMine && (
                      <span style={{ fontFamily: fontMono, fontSize: 10, marginLeft: 8, color: C.amber }}>
                        ← YOU
                      </span>
                    )}
                  </span>
                  <div style={{ flex: 1, height: 4, background: C.surface, position: 'relative' }}>
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        right: `${100 - cc.popularPick * 3}%`,
                        background: isMine ? C.amber : C.borderHi,
                      }}
                    />
                  </div>
                  <span style={{ fontFamily: fontMono, fontSize: 12, color: C.muted, width: 40, textAlign: 'right' }}>
                    {cc.popularPick}%
                  </span>
                </div>
              );
            })}
        </div>
        <div style={{ marginTop: 16, fontFamily: fontMono, fontSize: 10, color: C.muted, letterSpacing: '0.08em' }}>
          AGGREGATE OF 247 CALLS PLACED · UPDATES UNTIL FIRST KICKOFF
        </div>
      </div>

      {/* The stack — what you've earned, what you're playing for */}
      <div style={{ marginBottom: 48 }}>
        <Eyebrow>The stack</Eyebrow>
        <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div style={{ background: C.surface, border: `1px solid ${C.border}`, padding: '24px 28px', borderRadius: 2 }}>
            <div style={{ fontFamily: fontMono, fontSize: 10, color: C.muted, letterSpacing: '0.14em', marginBottom: 18 }}>
              EARNED · BY PLAYING
            </div>
            <div style={{ fontFamily: fontDisplay, fontSize: 18, color: C.text, marginBottom: 6, lineHeight: 1.3 }}>
              The weekly read
            </div>
            <div style={{ fontFamily: fontBody, fontSize: 13, color: C.muted, lineHeight: 1.5, marginBottom: 18 }}>
              Aggregate of how the C-suite is calling. Sent every Monday through the season.
            </div>
            <div style={{ fontFamily: fontDisplay, fontSize: 18, color: C.text, marginBottom: 6, lineHeight: 1.3 }}>
              The call certificate
            </div>
            <div style={{ fontFamily: fontBody, fontSize: 13, color: C.muted, lineHeight: 1.5 }}>
              Yours to download above. Frame it if you're feeling brave.
            </div>
          </div>

          {isStrategic ? (
            <div style={{ background: C.surface, border: `1px solid ${C.amber}`, padding: '24px 28px', borderRadius: 2 }}>
              <div style={{ fontFamily: fontMono, fontSize: 10, color: C.amber, letterSpacing: '0.14em', marginBottom: 18 }}>
                YOUR SEAT · CONFIRMED
              </div>
              <div style={{ fontFamily: fontDisplay, fontSize: 18, color: C.text, marginBottom: 4, lineHeight: 1.3 }}>
                The relive table
              </div>
              <div style={{ fontFamily: fontMono, fontSize: 10, color: C.amber, letterSpacing: '0.1em', marginBottom: 8 }}>
                SYDNEY · LATE MAY 2027 · HELD FOR YOU
              </div>
              <div style={{ fontFamily: fontBody, fontSize: 13, color: C.muted, lineHeight: 1.5, marginBottom: 18 }}>
                Tim Cahill analysing the season, hosted by your team. Calendar invite to follow.
              </div>
              <div style={{ fontFamily: fontDisplay, fontSize: 18, color: C.text, marginBottom: 4, lineHeight: 1.3 }}>
                The jersey
              </div>
              <div style={{ fontFamily: fontMono, fontSize: 10, color: C.amber, letterSpacing: '0.1em', marginBottom: 8 }}>
                IF YOU CALL THE CLUB AND THE FINISH
              </div>
              <div style={{ fontFamily: fontBody, fontSize: 13, color: C.muted, lineHeight: 1.5, marginBottom: 18 }}>
                Yours numbered. Presented at the table.
              </div>
              <div style={{ fontFamily: fontDisplay, fontSize: 18, color: C.text, marginBottom: 4, lineHeight: 1.3 }}>
                The toast
              </div>
              <div style={{ fontFamily: fontMono, fontSize: 10, color: C.amber, letterSpacing: '0.1em', marginBottom: 8 }}>
                IF YOUR CALL IS SHARPEST
              </div>
              <div style={{ fontFamily: fontBody, fontSize: 13, color: C.muted, lineHeight: 1.5 }}>
                Introduced by Tim Cahill at the dinner. The room knows you called it.
              </div>
            </div>
          ) : (
            <div style={{ background: C.surface, border: `1px solid ${C.amber}`, padding: '24px 28px', borderRadius: 2 }}>
              <div style={{ fontFamily: fontMono, fontSize: 10, color: C.amber, letterSpacing: '0.14em', marginBottom: 18 }}>
                PLAYING FOR · IF YOU CALL IT
              </div>
              <div style={{ fontFamily: fontDisplay, fontSize: 18, color: C.text, marginBottom: 4, lineHeight: 1.3 }}>
                The keepsake jersey
              </div>
              <div style={{ fontFamily: fontMono, fontSize: 10, color: C.amber, letterSpacing: '0.1em', marginBottom: 8 }}>
                ONE OF 30 · NUMBERED TO YOUR CALL
              </div>
              <div style={{ fontFamily: fontBody, fontSize: 13, color: C.muted, lineHeight: 1.5, marginBottom: 18 }}>
                If your club finishes in your called bucket. Not for sale anywhere.
              </div>
              <div style={{ fontFamily: fontDisplay, fontSize: 18, color: C.text, marginBottom: 4, lineHeight: 1.3 }}>
                The relive table
              </div>
              <div style={{ fontFamily: fontMono, fontSize: 10, color: C.amber, letterSpacing: '0.1em', marginBottom: 8 }}>
                12 SEATS · SYDNEY · LATE MAY 2027
              </div>
              <div style={{ fontFamily: fontBody, fontSize: 13, color: C.muted, lineHeight: 1.5 }}>
                Closed-door dinner with Tim Cahill analysing the season. Hosted by your team, for the sharpest call against the room.
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Cadence */}
      <div
        style={{
          background: C.surface,
          border: `1px solid ${C.border}`,
          padding: '28px 32px',
          marginBottom: 32,
          borderRadius: 2,
        }}
      >
        <Eyebrow>What happens next</Eyebrow>
        <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {[
            ['First kickoff', 'Predictions lock. Leaderboard goes live.'],
            ['Autumn', 'Monthly read on how the room is calling. Direct to your inbox.'],
            ['Winter window', 'Transfer noise reshapes the calls. We track yours in real time.'],
            ['Final day', isStrategic
              ? 'The relive table. Calendar invite incoming. Tim Cahill on the season, hosted by your team in Sydney, late May 2027.'
              : 'Your invite to the relive table. Tim Cahill breaks down the season. Hosted by your team in Sydney, late May 2027.'],
          ].map(([t, d], i) => (
            <div key={t} style={{ display: 'flex', gap: 14 }}>
              <span style={{ fontFamily: fontMono, fontSize: 11, color: C.amber }}>0{i + 1}</span>
              <div>
                <div style={{ fontFamily: fontDisplay, fontSize: 18, color: C.text, marginBottom: 4 }}>{t}</div>
                <div style={{ fontFamily: fontBody, fontSize: 13, color: C.muted, lineHeight: 1.5 }}>{d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <PrimaryButton
          onClick={() =>
            downloadCallCertificate({
              callId,
              country: c,
              round: r,
              name: profile.name || 'Caller',
              company: profile.company || 'Your Company',
              isStrategic,
              date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }),
            })
          }
        >
          Download call
        </PrimaryButton>
        <GhostButton onClick={onReset}>Reset demo</GhostButton>
      </div>
    </div>
  );
}

// ─── Shell ──────────────────────────────────────────────────────────────────
export default function PredictTheFall() {
  const [step, setStep] = useState(0);
  const [champion, setChampion] = useState(null);
  const [round, setRound] = useState(null);
  const [profile, setProfile] = useState({});
  const [qual, setQual] = useState({});
  const [isStrategic, setIsStrategic] = useState(false);

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;1,9..144,400&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap';
    document.head.appendChild(link);
    return () => {
      try {
        document.head.removeChild(link);
      } catch {}
    };
  }, []);

  const reset = () => {
    setStep(0);
    setChampion(null);
    setRound(null);
    setProfile({});
    setQual({});
  };

  return (
    <div
      style={{
        background: C.bg,
        color: C.text,
        minHeight: '100vh',
        fontFamily: fontBody,
        padding: 0,
      }}
    >
      {/* Top rail */}
      <div
        style={{
          borderBottom: `1px solid ${C.border}`,
          padding: '20px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
          position: 'sticky',
          top: 0,
          background: C.bg,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
          <span style={{ fontFamily: fontDisplay, fontSize: 18, fontStyle: 'italic', color: C.amber }}>
            Predict the Fall
          </span>
          <span style={{ fontFamily: fontMono, fontSize: 10, color: C.muted, letterSpacing: '0.12em' }}>
            · A YOUNION CONCEPT FOR ABM
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 200 }}>
            <ProgressRail step={step} total={5} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontFamily: fontMono, fontSize: 9, color: C.muted, letterSpacing: '0.14em' }}>
              DEMO
            </span>
            <div style={{ display: 'flex', alignItems: 'center', border: `1px solid ${C.border}`, borderRadius: 2, overflow: 'hidden' }}>
              {[
                ['STANDARD', false],
                ['STRATEGIC', true],
              ].map(([label, val]) => {
                const active = isStrategic === val;
                return (
                  <button
                    key={label}
                    onClick={() => setIsStrategic(val)}
                    style={{
                      background: active ? C.amber : 'transparent',
                      color: active ? C.bg : C.muted,
                      border: 'none',
                      padding: '6px 10px',
                      fontFamily: fontMono,
                      fontSize: 9,
                      letterSpacing: '0.14em',
                      cursor: 'pointer',
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Stage */}
      <div style={{ padding: '60px 32px 80px' }}>
        {step === 0 && <StepIntro onNext={() => setStep(1)} isStrategic={isStrategic} />}
        {step === 1 && (
          <StepChampion
            value={champion}
            onChange={setChampion}
            onNext={() => setStep(2)}
            onBack={() => setStep(0)}
          />
        )}
        {step === 2 && (
          <StepRound
            champion={champion}
            value={round}
            onChange={setRound}
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        )}
        {step === 3 && (
          <StepQualifier
            profile={profile}
            setProfile={setProfile}
            qual={qual}
            setQual={setQual}
            onNext={() => setStep(4)}
            onBack={() => setStep(2)}
          />
        )}
        {step === 4 && (
          <StepConfirm
            champion={champion}
            round={round}
            profile={profile}
            onReset={reset}
            isStrategic={isStrategic}
          />
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          borderTop: `1px solid ${C.border}`,
          padding: '24px 32px',
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: fontMono,
          fontSize: 10,
          color: C.muted,
          letterSpacing: '0.1em',
        }}
      >
        <span>A YOUNION CONCEPT · NOT AFFILIATED WITH THE PREMIER LEAGUE OR ANY OFFICIAL BODY</span>
        <span>SYDNEY · 2026-27</span>
      </div>
    </div>
  );
}
