import React, { useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import {
  PAINT_OPTIONS,
  PaintOption,
  TRIM_OPTIONS,
  TrimOption,
  WHEEL_OPTIONS,
  WheelOption,
} from '../../data/sylphyData';
import { MagneticButton } from '../ui/MagneticButton';

interface ReservationSectionProps {
  selectedPaint: PaintOption;
  onSelectPaint: (paint: PaintOption) => void;
  selectedWheel: WheelOption;
  onSelectWheel: (wheel: WheelOption) => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
}

export function ReservationSection({
  selectedPaint,
  onSelectPaint,
  selectedWheel,
  onSelectWheel,
  drawerOpen,
  setDrawerOpen,
}: ReservationSectionProps) {
  const [selectedTrim, setSelectedTrim] = useState<TrimOption>(TRIM_OPTIONS[2]);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    city: 'Tokyo / Ginza Studio',
    preferredDate: '2026-12-28',
    requestType: 'Private Test Drive',
  });

  const totalPrice =
    selectedTrim.basePrice + selectedPaint.priceDelta + selectedWheel.priceDelta;

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="reserve" className="reservation-section">
      <div className="reservation-grid">
        {/* Left: Trim, Paint & Wheel Selection */}
        <div>
          <div className="section-kicker">Bespoke Commission</div>
          <h2 className="section-heading" style={{ marginBottom: '40px' }}>
            Configure your Nissan Sylphy.
          </h2>

          <div className="trim-selector">
            {TRIM_OPTIONS.map((trim) => {
              const active = trim.id === selectedTrim.id;
              return (
                <div
                  key={trim.id}
                  className={`trim-row ${active ? 'active' : ''}`}
                  onClick={() => setSelectedTrim(trim)}
                >
                  <div>
                    <div className="trim-name">{trim.name}</div>
                    <div className="trim-sub">
                      {trim.engine} · {trim.power} · {trim.transmission}
                    </div>
                  </div>
                  <div className="trim-price">{formatCurrency(trim.basePrice)}</div>
                </div>
              );
            })}
          </div>

          {/* Exterior Paint Swatches */}
          <div style={{ marginTop: '42px' }}>
            <div className="section-kicker" style={{ marginBottom: '16px' }}>
              Exterior Clear-Coat — {selectedPaint.name} ({selectedPaint.code})
            </div>
            <div className="swatch-row">
              {PAINT_OPTIONS.map((paint) => (
                <button
                  key={paint.id}
                  type="button"
                  aria-label={paint.name}
                  className={`swatch-btn ${paint.id === selectedPaint.id ? 'active' : ''}`}
                  style={{ backgroundColor: paint.hex }}
                  onClick={() => onSelectPaint(paint)}
                />
              ))}
            </div>
          </div>

          {/* Alloy Wheels */}
          <div style={{ marginTop: '34px' }}>
            <div className="section-kicker" style={{ marginBottom: '14px' }}>
              Alloy Wheel Geometry
            </div>
            <div className="wheel-list">
              {WHEEL_OPTIONS.map((wheel) => (
                <button
                  key={wheel.id}
                  type="button"
                  className={`wheel-item ${wheel.id === selectedWheel.id ? 'active' : ''}`}
                  onClick={() => onSelectWheel(wheel)}
                >
                  <span>
                    {wheel.name} <span style={{ opacity: 0.55 }}>({wheel.size})</span>
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
                    {wheel.priceDelta === 0 ? 'Included' : `+${formatCurrency(wheel.priceDelta)}`}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Minimalist Configuration Summary */}
        <div className="summary-panel">
          <div className="section-kicker" style={{ marginBottom: '22px' }}>
            Specification Summary
          </div>

          <div className="summary-row">
            <span className="summary-key">Grade</span>
            <span className="summary-val">{selectedTrim.name}</span>
          </div>
          <div className="summary-row">
            <span className="summary-key">Powertrain</span>
            <span className="summary-val">{selectedTrim.engine}</span>
          </div>
          <div className="summary-row">
            <span className="summary-key">Output</span>
            <span className="summary-val">
              {selectedTrim.power} / {selectedTrim.torque}
            </span>
          </div>
          <div className="summary-row">
            <span className="summary-key">Exterior Paint</span>
            <span className="summary-val">{selectedPaint.name}</span>
          </div>
          <div className="summary-row">
            <span className="summary-key">Wheels</span>
            <span className="summary-val">{selectedWheel.name}</span>
          </div>

          <div className="summary-total">
            <span className="summary-total-label">Estimated MSRP</span>
            <span className="summary-total-price">{formatCurrency(totalPrice)}</span>
          </div>

          <MagneticButton
            variant="primary"
            style={{ width: '100%' }}
            onClick={() => {
              setSubmitted(false);
              setDrawerOpen(true);
            }}
          >
            <span>Reserve / Book a Test Drive</span>
            <ArrowRight size={14} />
          </MagneticButton>
        </div>
      </div>

      {/* Functional Demo Reservation / Test Drive Drawer */}
      {drawerOpen && (
        <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px solid var(--hairline)',
                  paddingBottom: '18px',
                  marginBottom: '28px',
                }}
              >
                <span className="section-kicker" style={{ marginBottom: 0 }}>
                  Private Allocation & Test Drive
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-silver)',
                    cursor: 'pointer',
                  }}
                  aria-label="Close drawer"
                >
                  <X size={18} />
                </button>
              </div>

              {submitted ? (
                <div style={{ paddingTop: '24px' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      border: '1px solid var(--text-warm-white)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '20px',
                    }}
                  >
                    <Check size={18} />
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '26px',
                      marginBottom: '10px',
                    }}
                  >
                    Dossier Confirmed.
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-silver)', lineHeight: 1.65 }}>
                    Your bespoke {selectedTrim.name} in {selectedPaint.name} has been registered
                    for {formState.requestType.toLowerCase()} at {formState.city} on{' '}
                    {formState.preferredDate}. A Nissan Concierge specialist will contact{' '}
                    {formState.email || 'you'} shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div
                    style={{
                      padding: '16px',
                      border: '1px solid var(--hairline)',
                      marginBottom: '24px',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '18px',
                        marginBottom: '4px',
                      }}
                    >
                      {selectedTrim.name} — {formatCurrency(totalPrice)}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        color: 'var(--text-silver)',
                      }}
                    >
                      {selectedPaint.name} · {selectedWheel.name}
                    </div>
                  </div>

                  <label className="drawer-label">Experience Type</label>
                  <select
                    className="drawer-input"
                    value={formState.requestType}
                    onChange={(e) =>
                      setFormState({ ...formState, requestType: e.target.value })
                    }
                    style={{ backgroundColor: '#0b0c0e' }}
                  >
                    <option value="Private Test Drive">Private Test Drive</option>
                    <option value="Build Reservation">Build Reservation</option>
                  </select>

                  <label className="drawer-label">Full Name</label>
                  <input
                    required
                    type="text"
                    placeholder="Kaito Takahashi"
                    className="drawer-input"
                    value={formState.fullName}
                    onChange={(e) =>
                      setFormState({ ...formState, fullName: e.target.value })
                    }
                  />

                  <label className="drawer-label">Email Address</label>
                  <input
                    required
                    type="email"
                    placeholder="name@domain.com"
                    className="drawer-input"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                  />

                  <label className="drawer-label">Studio Location</label>
                  <select
                    className="drawer-input"
                    value={formState.city}
                    onChange={(e) =>
                      setFormState({ ...formState, city: e.target.value })
                    }
                    style={{ backgroundColor: '#0b0c0e' }}
                  >
                    <option value="Tokyo / Ginza Studio">Tokyo / Ginza Studio</option>
                    <option value="Yokohama Global Pavilion">Yokohama Global Pavilion</option>
                    <option value="Los Angeles / Beverly Hills">Los Angeles / Beverly Hills</option>
                    <option value="London / Mayfair Gallery">London / Mayfair Gallery</option>
                  </select>

                  <label className="drawer-label">Preferred Date</label>
                  <input
                    required
                    type="date"
                    className="drawer-input"
                    value={formState.preferredDate}
                    onChange={(e) =>
                      setFormState({ ...formState, preferredDate: e.target.value })
                    }
                  />

                  <div style={{ marginTop: '36px' }}>
                    <MagneticButton variant="primary" type="submit" style={{ width: '100%' }}>
                      Confirm Request
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>

            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                color: 'var(--text-muted)',
                borderTop: '1px solid var(--hairline)',
                paddingTop: '16px',
                marginTop: '24px',
              }}
            >
              DEMO EXPERIENCE · NO DEPOSIT CHARGED
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
