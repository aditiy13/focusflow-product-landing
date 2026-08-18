import { Shield } from 'lucide-react'

export default function Workflow() {
    return (
        <section id="how" className="workflow-section">
            <div className="container">
                <div className="workflow-grid">
                    {/* Left Column: Steps */}
                    <div className="workflow-content">
                        <span className="eyebrow">How FocusFlow Works</span>
                        <h2>
                            Less planning.
                            <br />
                            <span className="hero-serif-accent">More doing.</span>
                        </h2>
                        
                        <div className="steps-list">
                            <div className="step-item">
                                <div className="step-number">01</div>
                                <div className="step-details">
                                    <h4>Choose your priorities</h4>
                                    <p>Select up to three key tasks each morning. FocusFlow sets these as your anchors for the day, filtering out background noise.</p>
                                </div>
                            </div>

                            <div className="step-item">
                                <div className="step-number">02</div>
                                <div className="step-details">
                                    <h4>Block the time</h4>
                                    <p>Reserve dedicated time slots directly inside your dashboard. These blocks protect your day from meeting overlaps.</p>
                                </div>
                            </div>

                            <div className="step-item">
                                <div className="step-number">03</div>
                                <div className="step-details">
                                    <h4>Work with clarity</h4>
                                    <p>Activate a focus session. Distractions are deflected, notifications are queued, and you can focus fully on the task at hand.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Illustrative Card Visualizer */}
                    <div className="workflow-visual">
                        <div className="visual-wrapper">
                            <div className="visual-glow" aria-hidden="true" />
                            <div className="focus-session-card">
                                <div className="card-header">
                                    <div className="pulse-indicator">
                                        <span className="pulse-dot" />
                                        <span className="pulse-text">ACTIVE FOCUS SESSION</span>
                                    </div>
                                    <Shield size={14} className="shield-icon" />
                                </div>
                                
                                <div className="card-time">01:42:18</div>
                                
                                <div className="card-task">
                                    <div className="task-title-small">Current Focus Target</div>
                                    <div className="task-name-large">Product strategy</div>
                                </div>

                                <div className="card-status-row">
                                    <div className="status-item">
                                        <span className="label">Shields</span>
                                        <span className="val text-emerald">Active</span>
                                    </div>
                                    <div className="status-item">
                                        <span className="label">Apps Deflected</span>
                                        <span className="val">42 items</span>
                                    </div>
                                </div>
                            </div>
                            <span className="visual-caption">Illustrative product dashboard widget preview</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
