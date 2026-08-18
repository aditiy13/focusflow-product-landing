export default function Footer() {
    return (
        <footer className="site-footer" role="contentinfo">
            <div className="container footer-inner">
                <div className="f-left">
                    <div className="logo">
                        <span className="logo-dot" /> FocusFlow
                    </div>
                    <div className="tag">Designed for focused work.</div>
                </div>
                <div className="f-right">
                    <span>&copy; {new Date().getFullYear()} FocusFlow</span>
                </div>
            </div>
        </footer>
    )
}
