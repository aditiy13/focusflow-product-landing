import { useEffect } from 'react'
import { CheckCircle2, X } from 'lucide-react'

export default function Toast({ show, message, onClose }) {
    useEffect(() => {
        if (!show) return

        // Self-dismiss after 3000ms
        const timer = setTimeout(() => {
            onClose()
        }, 3000)

        return () => clearTimeout(timer)
    }, [show, onClose])

    if (!show) return null

    return (
        <div className="toast-notification fade-in" role="status" aria-live="polite">
            <div className="toast-content">
                <CheckCircle2 size={18} className="toast-success-icon" />
                <span className="toast-message">{message}</span>
                <button 
                    className="toast-close-btn" 
                    onClick={onClose}
                    aria-label="Dismiss notification"
                >
                    <X size={14} />
                </button>
            </div>
            {/* Visual timer progress bar */}
            <div className="toast-progress-bar" />
        </div>
    )
}
