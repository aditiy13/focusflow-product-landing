import { useState } from 'react'
import { CheckCircle2, BarChart3, ToggleLeft, ToggleRight, Sparkles, BellOff, Lock } from 'lucide-react'

export default function Features() {
    // Feature A Interactive State
    const [priorities, setPriorities] = useState([
        { id: 1, name: 'Synthesize user research', checked: true },
        { id: 2, name: 'Draft technical specifications', checked: false },
        { id: 3, name: 'Review branding direction', checked: false },
    ])

    // Feature B Interactive State
    const [shieldsActive, setShieldsActive] = useState(true)

    const togglePriority = (id) => {
        setPriorities(priorities.map(p => p.id === id ? { ...p, checked: !p.checked } : p))
    }

    return (
        <section id="features" className="features-section">
            <div className="container">
                <div className="features-header">
                    <span className="eyebrow">Product Capabilities</span>
                    <h2>Your day, without the clutter.</h2>
                    <p className="muted">
                        FocusFlow is designed around one simple premise: software should make room for your work, not become another thing you have to manage.
                    </p>
                </div>

                <div className="feature-grid">
                    {/* Feature A */}
                    <div className="feature-card">
                        <div className="feature-icon">
                            <Sparkles size={20} className="accent-icon" />
                        </div>
                        <div className="feature-info">
                            <h3>Know what matters now.</h3>
                            <p>Select your top targets at the start of each morning. Work through them without the stress of a sprawling backlog.</p>
                        </div>
                        
                        {/* Interactive Priorities Widget */}
                        <div className="feature-viz priority-viz">
                            <div className="viz-header">Today's Focus Priorities</div>
                            <ul className="viz-list">
                                {priorities.map(p => (
                                    <li key={p.id} className="viz-item">
                                        <button 
                                            className={`viz-checkbox-btn ${p.checked ? 'checked' : ''}`}
                                            onClick={() => togglePriority(p.id)}
                                            aria-label={p.checked ? `Mark ${p.name} as incomplete` : `Mark ${p.name} as complete`}
                                        >
                                            <div className="viz-checkbox">
                                                {p.checked && <CheckCircle2 size={12} />}
                                            </div>
                                            <span className="viz-item-name">{p.name}</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Feature B */}
                    <div className="feature-card">
                        <div className="feature-icon">
                            <Lock size={20} className="accent-icon" />
                        </div>
                        <div className="feature-info">
                            <h3>Protect focus time.</h3>
                            <p>Activate Focus Mode to shield yourself. Keep noisy notifications quiet and allow only chosen communication lines.</p>
                        </div>

                        {/* Interactive Shields Widget */}
                        <div className="feature-viz shields-viz">
                            <div className="viz-header">
                                <span>Distraction Shields</span>
                                <button 
                                    className="toggle-button"
                                    onClick={() => setShieldsActive(!shieldsActive)}
                                    aria-label={shieldsActive ? "Deactivate distraction shields" : "Activate distraction shields"}
                                >
                                    {shieldsActive ? <ToggleRight size={28} className="toggle-icon active" /> : <ToggleLeft size={28} className="toggle-icon" />}
                                </button>
                            </div>
                            <div className="shields-status-box">
                                <div className="shield-row">
                                    <BellOff size={14} className={shieldsActive ? 'active' : ''} />
                                    <span>Workspace Chat Alerts</span>
                                    <span className={`shield-badge ${shieldsActive ? 'muted-badge' : 'warn'}`}>
                                        {shieldsActive ? 'Silenced' : 'Active'}
                                    </span>
                                </div>
                                <div className="shield-row">
                                    <Lock size={14} className={shieldsActive ? 'active' : ''} />
                                    <span>Browser Distractions</span>
                                    <span className={`shield-badge ${shieldsActive ? 'muted-badge' : 'warn'}`}>
                                        {shieldsActive ? 'Blocked' : 'Allowed'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Feature C */}
                    <div className="feature-card">
                        <div className="feature-icon">
                            <BarChart3 size={20} className="accent-icon" />
                        </div>
                        <div className="feature-info">
                            <h3>See your rhythm.</h3>
                            <p>Understand when you do your best work. View patterns, category breakdowns, and achievements without metrics pressure.</p>
                        </div>

                        {/* Rhythm Visualizer Widget */}
                        <div className="feature-viz rhythm-viz">
                            <div className="viz-header">Focus Distribution</div>
                            <div className="rhythm-stats">
                                <div className="rhythm-item">
                                    <div className="rhythm-label">Focus Ratio</div>
                                    <div className="rhythm-value">84%</div>
                                </div>
                                <div className="rhythm-item">
                                    <div className="rhythm-label">Avg Session</div>
                                    <div className="rhythm-value">52m</div>
                                </div>
                            </div>
                            <div className="progress-bar-group">
                                <div className="bar-labels">
                                    <span>Deep Work</span>
                                    <span>65%</span>
                                </div>
                                <div className="progress-track">
                                    <div className="progress-fill" style={{ width: '65%' }} />
                                </div>
                            </div>
                            <div className="progress-bar-group">
                                <div className="bar-labels">
                                    <span>Collaborative Tasks</span>
                                    <span>35%</span>
                                </div>
                                <div className="progress-track">
                                    <div className="progress-fill" style={{ width: '35%' }} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
