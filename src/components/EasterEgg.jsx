import { useEffect, useState } from 'react'
import { X, Sparkles } from 'lucide-react'

export default function EasterEgg() {
    const [found, setFound] = useState(false)
    const [breathState, setBreathState] = useState('Inhale')

    // Key sequence trigger: 'f' -> 'o' -> 'c' -> 'u' -> 's'
    useEffect(() => {
        const seq = ['f', 'o', 'c', 'u', 's']
        let pos = 0
        function onKey(e) {
            // Prevent triggering if typing in inputs
            const activeEl = document.activeElement
            if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.isContentEditable)) {
                return
            }
            if (e.key.toLowerCase() === seq[pos]) {
                pos++
                if (pos === seq.length) {
                    setFound(true)
                    pos = 0
                }
            } else {
                pos = 0
            }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [])

    // Escape listener to close
    useEffect(() => {
        if (!found) return
        function onKeyClose(e) {
            if (e.key === 'Escape') {
                setFound(false)
            }
        }
        window.addEventListener('keydown', onKeyClose)
        return () => window.removeEventListener('keydown', onKeyClose)
    }, [found])

    // Lock body scroll when mindfulness overlay is active to prevent background scrolling
    useEffect(() => {
        if (found) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        return () => {
            document.body.style.overflow = ''
        }
    }, [found])

    // Breath state cycle: Inhale (3s) -> Hold (2s) -> Exhale (3s)
    useEffect(() => {
        if (!found) return
        let step = 0
        
        const interval = setInterval(() => {
            step = (step + 1) % 3
            if (step === 0) {
                setBreathState('Inhale')
            } else if (step === 1) {
                setBreathState('Hold')
            } else {
                setBreathState('Exhale')
            }
        }, 3000)
        
        return () => clearInterval(interval)
    }, [found])

    if (!found) return null

    return (
        <div className="mindful-overlay" role="dialog" aria-modal="true" aria-labelledby="mindful-title">
            <div className="mindful-container">
                <button 
                    className="mindful-close" 
                    onClick={() => setFound(false)}
                    aria-label="Close mindfulness overlay"
                >
                    <X size={20} />
                </button>
                
                <div className="mindful-icon">
                    <Sparkles size={24} className="spinning-sparkle" />
                </div>
                
                <div className="mindful-timer-workspace">
                    <div className="breathing-ring-wrapper">
                        <div className="breathing-ring pulse-breathe" />
                        <div className="breathing-core">
                            <span className="breath-instruction">{breathState}</span>
                        </div>
                    </div>
                </div>
                
                <h3 id="mindful-title" className="mindful-title">You found it.</h3>
                <p className="mindful-desc">
                    Take a moment to center yourself. Focus is a practice, not a destination.
                </p>
                <div className="mindful-hint">Press <kbd>ESC</kbd> or click the close button to return</div>
            </div>
        </div>
    )
}
