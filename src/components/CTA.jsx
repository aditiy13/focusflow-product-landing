import { ArrowRight, Sparkles } from 'lucide-react'

export default function CTA({ onSignUpClick }) {
    return (
        <section className="final-cta-section" id="get-started">
            <div className="container">
                <div className="cta-box">
                    <div className="cta-glow" aria-hidden="true" />
                    
                    <div className="cta-content">
                        <div className="cta-icon-wrapper">
                            <Sparkles size={18} className="cta-sparkle" />
                        </div>
                        <h2>Make tomorrow a little clearer.</h2>
                        <p className="muted">Start with one focused day. Keep what works.</p>
                        
                        <div className="cta-button-group">
                            <button className="btn primary large" onClick={onSignUpClick}>
                                Create your workspace <ArrowRight size={16} />
                            </button>
                        </div>
                        
                        <span className="cta-subnote">Free trial · No credit card required</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
