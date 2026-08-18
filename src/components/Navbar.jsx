import { useState, useEffect } from 'react'
import { Menu, X, ArrowRight } from 'lucide-react'

export default function Navbar({ user, onSignInClick, onSignUpClick, onSignOut }) {
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    // Compute up to 2 initials from the user's name, e.g. "Aditi Yadav" → "AY"
    const getInitials = (name) => {
        if (!name) return ''
        return name
            .trim()
            .split(/\s+/)
            .map(w => w[0].toUpperCase())
            .slice(0, 2)
            .join('')
    }
    const initials = getInitials(user?.name)

    useEffect(() => {
        const onResize = () => {
            if (window.innerWidth > 900) setOpen(false)
        }
        const onScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true)
            } else {
                setScrolled(false)
            }
        }
        window.addEventListener('resize', onResize)
        window.addEventListener('scroll', onScroll)
        return () => {
            window.removeEventListener('resize', onResize)
            window.removeEventListener('scroll', onScroll)
        }
    }, [])

    // Lock body scrolling when mobile navigation menu is open
    useEffect(() => {
        if (open) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        return () => {
            document.body.style.overflow = ''
        }
    }, [open])

    return (
        <header className={`navbar ${scrolled ? 'scrolled' : ''}`} role="banner">
            <div className="nav-inner">
                <a className="logo" href="#home">
                    <span className="logo-dot" /> FocusFlow
                </a>

                {/* Desktop Navigation */}
                <nav className="nav desktop-nav" aria-label="Primary Desktop">
                    <a href="#product">Product</a>
                    <a href="#features">Features</a>
                    <a href="#how">How it works</a>
                    <a href="#get-started">Get started</a>
                </nav>

                <div className="actions desktop-only">
                    {user ? (
                        <button 
                            className="signin signed-in-btn" 
                            onClick={onSignOut}
                            aria-label={`Signed in as ${user.name}. Click to sign out.`}
                        >
                            <span className="signed-in-text">
                                <span className="status-dot-active" />
                                {initials && <span className="nav-initials">{initials}</span>}
                                Signed in
                            </span>
                            <span className="sign-out-text">Sign out</span>
                        </button>
                    ) : (
                        <>
                            <button className="signin link-style-btn" onClick={onSignInClick}>Sign in</button>
                            <button className="cta link-style-btn" onClick={onSignUpClick}>
                                Start free <ArrowRight size={14} className="cta-arrow" />
                            </button>
                        </>
                    )}
                </div>

                <button
                    className="mobile-toggle"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    aria-expanded={open}
                    onClick={() => setOpen((s) => !s)}
                >
                    {open ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Mobile Drawer Menu */}
            <div className={`mobile-menu-drawer ${open ? 'open' : ''}`}>
                <nav className="mobile-nav" aria-label="Primary Mobile">
                    <a href="#product" onClick={() => setOpen(false)}>Product</a>
                    <a href="#features" onClick={() => setOpen(false)}>Features</a>
                    <a href="#how" onClick={() => setOpen(false)}>How it works</a>
                    <a href="#get-started" onClick={() => setOpen(false)}>Get started</a>
                    <div className="mobile-actions">
                        {user ? (
                            <>
                                <span className="mobile-user-info">
                                    Signed in as <strong>{user.name}</strong>
                                </span>
                                <button 
                                    className="signin signed-in-btn mobile-signed-in" 
                                    onClick={() => {
                                        setOpen(false)
                                        onSignOut()
                                    }}
                                >
                                    <span className="signed-in-text">
                                        {initials && <span className="nav-initials">{initials}</span>}
                                        Signed in
                                    </span>
                                    <span className="sign-out-text">Sign out</span>
                                </button>
                            </>
                        ) : (
                            <>
                                <button 
                                    className="signin link-style-btn" 
                                    onClick={() => {
                                        setOpen(false)
                                        onSignInClick()
                                    }}
                                >
                                    Sign in
                                </button>
                                <button 
                                    className="cta link-style-btn" 
                                    onClick={() => {
                                        setOpen(false)
                                        onSignUpClick()
                                    }}
                                >
                                    Start free <ArrowRight size={14} />
                                </button>
                            </>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    )
}
