import { useState, useEffect } from 'react'
import { Calendar, BarChart3, Clock, Play, Pause, RefreshCw, CheckCircle2, LogOut } from 'lucide-react'

// ── Constants ──────────────────────────────────────────────────────────────────

const POMODORO_SECONDS = 25 * 60   // 25:00

const initialTasks = [
    { id: 1, name: 'Deep work session',    time: '09:00 – 11:30', type: 'Focus',   category: 'Strategy'     },
    { id: 2, name: 'Team standup',          time: '11:30 – 12:00', type: 'Meeting', category: 'Coordination' },
    { id: 3, name: 'Product design review', time: '14:00 – 15:30', type: 'Review',  category: 'Design'       },
]

// ── Helper: compute up to 2 initials from a display name ──────────────────────

function getInitials(name) {
    if (!name) return '?'
    return name
        .trim()
        .split(/\s+/)
        .map(w => w[0].toUpperCase())
        .slice(0, 2)
        .join('')
}

// ── Helper: format seconds as mm:ss ───────────────────────────────────────────

function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60)
    const secs = totalSeconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function ProductPreview({ user, onSignOut }) {

    // Derived display values — update whenever user prop changes
    const displayName = user?.name || 'Guest'
    const initials    = getInitials(user?.name)

    // Dashboard tab
    const [activeTab, setActiveTab] = useState('today')

    // Currently selected task (drives the focus card)
    const [selected, setSelected] = useState(initialTasks[0])

    // ── Timer state ──────────────────────────────────────────────────────────
    const [secondsLeft, setSecondsLeft]   = useState(POMODORO_SECONDS)
    const [isRunning, setIsRunning]       = useState(false)
    const [isComplete, setIsComplete]     = useState(false)

    // Dynamic date — computed once on first render
    const [formattedDate] = useState(() => {
        const today = new Date()
        return today.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
    })

    // ── Timer countdown effect ────────────────────────────────────────────────
    // Runs only when isRunning is true. Returns a cleanup to clear the interval.
    useEffect(() => {
        if (!isRunning) return

        const interval = setInterval(() => {
            setSecondsLeft(prev => {
                if (prev <= 1) {
                    // Timer finished
                    setIsRunning(false)
                    setIsComplete(true)
                    return 0
                }
                return prev - 1
            })
        }, 1000)

        return () => clearInterval(interval)   // cleanup prevents memory leak
    }, [isRunning])

    // ── Stop + reset timer when user signs out ────────────────────────────────
    // Watch the user prop: when it becomes null the session ended.
    useEffect(() => {
        if (!user) {
            setIsRunning(false)
            setSecondsLeft(POMODORO_SECONDS)
            setIsComplete(false)
        }
    }, [user])

    // ── Handlers ──────────────────────────────────────────────────────────────

    const handlePlayPause = () => {
        if (isComplete) return      // do nothing if session is done
        setIsRunning(r => !r)
    }

    const resetTimer = () => {
        setIsRunning(false)
        setSecondsLeft(POMODORO_SECONDS)
        setIsComplete(false)
    }

    // Selecting a different task pauses and resets the timer for a clean start
    const handleSelectTask = (task) => {
        if (task.id === selected.id) return
        setIsRunning(false)
        setSecondsLeft(POMODORO_SECONDS)
        setIsComplete(false)
        setSelected(task)
    }

    // ── Render ────────────────────────────────────────────────────────────────

    return (
        <section id="product" className="product-preview-section">
            <div className="product-container">
                <div className="product-glow" aria-hidden="true" />
                <div className="dashboard-panel">

                    {/* ── Sidebar ───────────────────────────────────────────── */}
                    <aside className="pf-sidebar" aria-label="Dashboard Sidebar">
                        <div className="pf-logo">
                            <span className="logo-dot" /> FocusFlow
                        </div>

                        <nav className="pf-nav">
                            <button
                                className={`pf-link ${activeTab === 'today' ? 'active' : ''}`}
                                onClick={() => setActiveTab('today')}
                            >
                                <Calendar size={16} /><span>Today</span>
                            </button>
                            <button
                                className={`pf-link ${activeTab === 'focus' ? 'active' : ''}`}
                                onClick={() => setActiveTab('focus')}
                            >
                                <Clock size={16} /><span>Focus</span>
                            </button>
                            <button
                                className={`pf-link ${activeTab === 'insights' ? 'active' : ''}`}
                                onClick={() => setActiveTab('insights')}
                            >
                                <BarChart3 size={16} /><span>Insights</span>
                            </button>
                        </nav>

                        <div className="pf-sidebar-footer">
                            {/* User profile card */}
                            <div className="user-profile">
                                <div className="avatar">{initials}</div>
                                <div className="user-details">
                                    <div className="user-name">{displayName}</div>
                                    <span className="badge">Solo Workspace</span>
                                </div>
                            </div>

                            {/* Sign out — only when a user is signed in */}
                            {user && (
                                <button
                                    className="sidebar-signout-btn"
                                    onClick={onSignOut}
                                    aria-label="Sign out of FocusFlow"
                                >
                                    <LogOut size={14} />
                                    <span>Sign out</span>
                                </button>
                            )}
                        </div>
                    </aside>

                    {/* ── Main area ─────────────────────────────────────────── */}
                    <main className="pf-main">

                        {/* Mobile tabs */}
                        <div className="pf-mobile-tabs" aria-label="Dashboard Navigation">
                            {['today', 'focus', 'insights'].map(tab => (
                                <button
                                    key={tab}
                                    className={`pf-mobile-tab ${activeTab === tab ? 'active' : ''}`}
                                    onClick={() => setActiveTab(tab)}
                                >
                                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                                </button>
                            ))}
                        </div>

                        {/* ── Today tab ─────────────────────────────────────── */}
                        {activeTab === 'today' && (
                            <div className="dashboard-view fade-in">
                                <div className="pf-top">
                                    <div className="date-badge">{formattedDate}</div>
                                    <h3 className="greet">Good morning — plan your focus</h3>
                                    <div className="progress-indicator">
                                        <span className="dot active-dot" />
                                        <span className="progress-text">Daily focus target: 2.5 hrs</span>
                                    </div>
                                </div>

                                {/* Current focus card — updates when a task is selected */}
                                <section className="current-focus" aria-live="polite">
                                    <span className="section-label">Active Focus Target</span>
                                    <div className="focus-card">
                                        <div className="focus-card-inner">
                                            <div className="focus-title">{selected.name}</div>
                                            <div className="focus-meta">
                                                <Clock size={12} style={{ marginRight: 4 }} />
                                                {selected.time} · {selected.type} · {selected.category}
                                            </div>
                                        </div>
                                        <div className="focus-card-controls">
                                            <span className="focus-card-timer">{formatTime(secondsLeft)}</span>
                                            <span className={`status-pill ${isComplete ? 'complete' : isRunning ? 'active' : ''}`}>
                                                {isComplete
                                                    ? 'Focus session complete'
                                                    : isRunning
                                                        ? 'Focus session active'
                                                        : 'Ready to start'}
                                            </span>
                                            <button
                                                className={`focus-play-btn ${isRunning ? 'pause' : 'play'}`}
                                                onClick={handlePlayPause}
                                                disabled={isComplete}
                                                aria-label={isRunning ? 'Pause focus session' : 'Start focus session'}
                                            >
                                                {isRunning
                                                    ? <Pause size={16} fill="currentColor" />
                                                    : <Play size={16} fill="currentColor" />}
                                            </button>
                                        </div>
                                    </div>
                                </section>

                                {/* Task list */}
                                <section className="today-plan">
                                    <span className="section-label">Today's Schedule</span>
                                    <ul className="tasks">
                                        {initialTasks.map((t) => (
                                            <li key={t.id}>
                                                <button
                                                    className={`task-row ${t.id === selected.id ? 'selected' : ''}`}
                                                    onClick={() => handleSelectTask(t)}
                                                    aria-pressed={t.id === selected.id}
                                                >
                                                    <div className="task-left">
                                                        <div className={`checkbox-circle ${t.id === selected.id ? 'checked' : ''}`}>
                                                            {t.id === selected.id && <CheckCircle2 size={12} />}
                                                        </div>
                                                        <div className="task-info">
                                                            <div className="task-name">{t.name}</div>
                                                            <div className="task-category">{t.category}</div>
                                                        </div>
                                                    </div>
                                                    <div className="task-right">
                                                        <span className="task-badge">{t.type}</span>
                                                        <div className="task-time">{t.time}</div>
                                                    </div>
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            </div>
                        )}

                        {/* ── Focus tab ─────────────────────────────────────── */}
                        {activeTab === 'focus' && (
                            <div className="dashboard-view fade-in">
                                <div className="pf-top">
                                    <div className="date-badge">Focus Session</div>
                                    <h3 className="greet">
                                        {isComplete
                                            ? 'Focus session complete 🎉'
                                            : isRunning
                                                ? 'Focus session active'
                                                : 'Distractions block is active'}
                                    </h3>
                                </div>

                                <div className="timer-workspace">
                                    {/* Timer ring */}
                                    <div className="timer-display-ring">
                                        <div className={`timer-ring-glow ${isRunning ? 'spinning' : ''}`} />
                                        <div className="timer-text-container">
                                            <div className="timer-digits">{formatTime(secondsLeft)}</div>
                                            <div className="timer-subtitle">
                                                {isComplete ? 'Session complete' : selected.name}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Controls */}
                                    <div className="timer-controls">
                                        <button
                                            className={`timer-btn ${isRunning ? 'pause' : 'play'}`}
                                            onClick={handlePlayPause}
                                            disabled={isComplete}
                                            aria-label={isRunning ? 'Pause focus session' : 'Start focus session'}
                                        >
                                            {isRunning
                                                ? <Pause size={18} fill="currentColor" />
                                                : <Play  size={18} fill="currentColor" />}
                                            <span>{isRunning ? 'Pause' : 'Start Session'}</span>
                                        </button>
                                        <button
                                            className="timer-btn secondary"
                                            onClick={resetTimer}
                                            aria-label="Reset focus timer"
                                        >
                                            <RefreshCw size={14} />
                                            <span>Reset</span>
                                        </button>
                                    </div>

                                    {/* Metrics */}
                                    <div className="focus-block-metrics">
                                        <div className="metric-box">
                                            <div className="m-val">25</div>
                                            <div className="m-lbl">Minutes / Session</div>
                                        </div>
                                        <div className="metric-box">
                                            <div className="m-val">{selected.type}</div>
                                            <div className="m-lbl">Current Mode</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ── Insights tab ──────────────────────────────────── */}
                        {activeTab === 'insights' && (
                            <div className="dashboard-view fade-in">
                                <div className="pf-top">
                                    <div className="date-badge">Weekly Rhythm</div>
                                    <h3 className="greet">Consistency is key</h3>
                                </div>

                                <div className="insights-workspace">
                                    <div className="weekly-stats-grid">
                                        <div className="stat-card">
                                            <div className="stat-label">Total Focus Time</div>
                                            <div className="stat-value">14.2h</div>
                                            <div className="stat-delta positive">+2.1h vs last week</div>
                                        </div>
                                        <div className="stat-card">
                                            <div className="stat-label">Focus Score</div>
                                            <div className="stat-value">94%</div>
                                            <div className="stat-delta positive">Very high focus consistency</div>
                                        </div>
                                    </div>

                                    <div className="chart-container">
                                        <div className="chart-header">
                                            <h4>Daily Focus Hours</h4>
                                            <span className="chart-legend">Target: 2.5h/day</span>
                                        </div>
                                        <div className="bar-chart">
                                            {[
                                                { label: 'Mon', val: '2.0h', h: '80%',  met: false },
                                                { label: 'Tue', val: '2.8h', h: '110%', met: true  },
                                                { label: 'Wed', val: '3.1h', h: '125%', met: true  },
                                                { label: 'Thu', val: '1.5h', h: '60%',  met: false },
                                                { label: 'Fri', val: '2.5h', h: '100%', met: true  },
                                            ].map(({ label, val, h, met }) => (
                                                <div className="chart-bar-group" key={label}>
                                                    <div
                                                        className={`chart-bar${met ? ' focus-target-met' : ''}`}
                                                        style={{ '--height': h }}
                                                    >
                                                        <span className="bar-value">{val}</span>
                                                    </div>
                                                    <span className="bar-label">{label}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </section>
    )
}
