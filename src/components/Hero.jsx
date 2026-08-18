export default function Hero({ onCTAClick }) {
    return (
        <section id="home" className="hero-hero">
            <div className="hero-glow" aria-hidden="true" />
            <div className="hero-content">
                <p className="eyebrow">A calmer way to get things done</p>
                <h1>
                    Make room for
                    <br />
                    <span className="hero-serif-accent">meaningful work.</span>
                </h1>
                <p className="lead">
                    FocusFlow brings your tasks, priorities and focus time into one quiet
                    workspace — so your day follows your priorities, not your
                    notifications.
                </p>

                <div className="hero-ctas">
                    <button className="btn primary" onClick={onCTAClick}>Start free</button>
                    <a className="btn ghost" href="#how">See how it works</a>
                </div>
                <p className="note">No credit card required</p>
            </div>
        </section>
    )
}
