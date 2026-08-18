import { useState, useEffect, useRef } from 'react'
import { X, Loader2, ArrowRight } from 'lucide-react'

// Helper to derive a clean human-readable display name from an email address
function deriveDisplayName(email) {
    if (!email) return 'User'
    const rawPrefix = email.split('@')[0] || 'User'
    // Format separators like dots, underscores, hyphens, and camelCase into spaces
    const cleanPrefix = rawPrefix
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .replace(/[\._\-]+/g, ' ')
    // Capitalize first letter of each word
    const capitalized = cleanPrefix
        .split(/\s+/)
        .map(word => word ? word.charAt(0).toUpperCase() + word.slice(1) : '')
        .join(' ')
        .trim()
    return capitalized || 'User'
}

export default function AuthModal({ isOpen, mode, onClose, onSuccess }) {
    const [modalMode, setModalMode] = useState(mode) // 'signIn' | 'signUp'
    const [name, setName]           = useState('')
    const [email, setEmail]         = useState('')
    const [password, setPassword]   = useState('')
    const [errors, setErrors]       = useState({})
    const [isLoading, setIsLoading] = useState(false)

    const modalRef = useRef(null)

    // Reset all fields whenever the modal opens or its mode changes
    useEffect(() => {
        if (isOpen) {
            setModalMode(mode)
            setName('')
            setEmail('')
            setPassword('')
            setErrors({})
            setIsLoading(false)
        }
    }, [isOpen, mode])

    // Close on Escape key
    useEffect(() => {
        if (!isOpen) return
        const onKey = (e) => { if (e.key === 'Escape') onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [isOpen, onClose])

    // Lock body scroll while modal is open
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [isOpen])

    if (!isOpen) return null

    // ── Validation ────────────────────────────────────────────────────────────

    const validateSignUp = () => {
        const errs = {}
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!name.trim())
            errs.name = 'Full name is required.'
        else if (name.trim().length < 2)
            errs.name = 'Name must be at least 2 characters.'

        if (!email.trim())
            errs.email = 'Email address is required.'
        else if (!emailRegex.test(email.trim()))
            errs.email = 'Please enter a valid email address.'

        if (!password)
            errs.password = 'Password is required.'
        else if (password.length < 6)
            errs.password = 'Password must be at least 6 characters.'

        setErrors(errs)
        return Object.keys(errs).length === 0
    }

    const validateSignIn = () => {
        const errs = {}
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!email.trim())
            errs.email = 'Email address is required.'
        else if (!emailRegex.test(email.trim()))
            errs.email = 'Please enter a valid email address.'

        if (!password)
            errs.password = 'Password is required.'
        else if (password.length < 6)
            errs.password = 'Password must be at least 6 characters.'

        setErrors(errs)
        return Object.keys(errs).length === 0
    }

    // ── Submit ────────────────────────────────────────────────────────────────

    const handleSubmit = (e) => {
        e.preventDefault()

        // --- Sign Up flow ---
        if (modalMode === 'signUp') {
            if (!validateSignUp()) return
            setIsLoading(true)
            setTimeout(() => {
                setIsLoading(false)
                onSuccess({ name: name.trim(), email: email.trim() }, 'signUp')
                onClose()
            }, 700)
            return
        }

        // --- Sign In flow ---
        if (!validateSignIn()) return

        setIsLoading(true)
        setTimeout(() => {
            setIsLoading(false)
            const derivedName = deriveDisplayName(email.trim())
            onSuccess({ name: derivedName, email: email.trim() }, 'signIn')
            onClose()
        }, 700)
    }

    // Close only when clicking the dark backdrop (not the card itself)
    const handleBackdropClick = (e) => {
        if (modalRef.current && !modalRef.current.contains(e.target)) onClose()
    }

    // ── Helpers for switching mode ────────────────────────────────────────────

    const switchToSignUp = () => {
        setModalMode('signUp')
        setErrors({})
        setName('')
        setEmail('')
        setPassword('')
    }

    const switchToSignIn = () => {
        setModalMode('signIn')
        setErrors({})
        setName('')
        setEmail('')
        setPassword('')
    }

    // ── Render ────────────────────────────────────────────────────────────────

    const isSignIn  = modalMode === 'signIn'
    const submitLabel = isSignIn ? 'Sign In' : 'Create workspace'

    return (
        <div
            className="auth-overlay fade-in"
            onClick={handleBackdropClick}
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
        >
            <div className="auth-modal-card" ref={modalRef}>

                {/* Close button */}
                <button
                    className="auth-modal-close"
                    onClick={onClose}
                    aria-label="Close authentication modal"
                >
                    <X size={18} />
                </button>

                {/* Header */}
                <div className="auth-header">
                    <div className="auth-logo">
                        <span className="logo-dot" /> FocusFlow
                    </div>
                    <h3 id="auth-modal-title" className="auth-title">
                        {isSignIn ? 'Welcome back' : 'Create your workspace'}
                    </h3>
                    <p className="auth-subtitle">
                        {isSignIn
                            ? 'Sign in to access your personalized quiet workspace.'
                            : 'Start your free trial. Clean design, zero distractions.'}
                    </p>
                </div>

                {/* Form-level credential error (sign-in only) */}
                {errors.form && (
                    <div className="form-error-banner" role="alert">
                        {errors.form}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="auth-form" noValidate>

                    {/* Full Name — sign-up only */}
                    {!isSignIn && (
                        <div className="form-group">
                            <label htmlFor="auth-name">Full Name</label>
                            <input
                                type="text"
                                id="auth-name"
                                placeholder="e.g. Aditi Yadav"
                                value={name}
                                onChange={(e) => {
                                    setName(e.target.value)
                                    if (errors.name) setErrors(prev => ({ ...prev, name: '' }))
                                }}
                                className={errors.name ? 'input-error' : ''}
                                disabled={isLoading}
                                autoFocus
                                autoComplete="name"
                            />
                            {errors.name && <span className="error-message" role="alert">{errors.name}</span>}
                        </div>
                    )}

                    {/* Email */}
                    <div className="form-group">
                        <label htmlFor="auth-email">Email Address</label>
                        <input
                            type="email"
                            id="auth-email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value)
                                if (errors.email || errors.form)
                                    setErrors(prev => ({ ...prev, email: '', form: '' }))
                            }}
                            className={errors.email ? 'input-error' : ''}
                            disabled={isLoading}
                            autoFocus={isSignIn}
                            autoComplete="email"
                            required
                        />
                        {errors.email && <span className="error-message" role="alert">{errors.email}</span>}
                    </div>

                    {/* Password */}
                    <div className="form-group">
                        <div className="password-label-row">
                            <label htmlFor="auth-password">Password</label>
                            {isSignIn && (
                                <span className="forgot-link" tabIndex={0} role="button"
                                    onClick={() => setErrors({ form: 'Password reset is not available in this demo.' })}
                                    onKeyDown={(e) => e.key === 'Enter' && setErrors({ form: 'Password reset is not available in this demo.' })}
                                >
                                    Forgot password?
                                </span>
                            )}
                        </div>
                        <input
                            type="password"
                            id="auth-password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value)
                                if (errors.password || errors.form)
                                    setErrors(prev => ({ ...prev, password: '', form: '' }))
                            }}
                            className={errors.password ? 'input-error' : ''}
                            disabled={isLoading}
                            autoComplete={isSignIn ? 'current-password' : 'new-password'}
                            required
                        />
                        {errors.password && <span className="error-message" role="alert">{errors.password}</span>}
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="btn primary full-width auth-submit"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <>
                                <Loader2 size={16} className="spinner-icon" />
                                <span>Securing session…</span>
                            </>
                        ) : (
                            <>
                                <span>{submitLabel}</span>
                                <ArrowRight size={16} />
                            </>
                        )}
                    </button>
                </form>

                {/* Mode switcher */}
                <div className="auth-modal-footer">
                    {isSignIn ? (
                        <p>
                            New to FocusFlow?{' '}
                            <button className="link-button" onClick={switchToSignUp}>
                                Start free trial
                            </button>
                        </p>
                    ) : (
                        <p>
                            Already have an account?{' '}
                            <button className="link-button" onClick={switchToSignIn}>
                                Sign in
                            </button>
                        </p>
                    )}
                </div>
            </div>
        </div>
    )
}
