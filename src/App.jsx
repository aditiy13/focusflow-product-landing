import { useState } from 'react'
import './index.css'
import './app-styles.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductPreview from './components/ProductPreview'
import Features from './components/Features'
import Workflow from './components/Workflow'
import CTA from './components/CTA'
import Footer from './components/Footer'
import EasterEgg from './components/EasterEgg'
import AuthModal from './components/AuthModal'
import Toast from './components/Toast'

function App() {
  const [user, setUser] = useState(null)
  const [authModal, setAuthModal] = useState({ isOpen: false, mode: 'signIn' })
  const [toast, setToast] = useState({ show: false, message: '' })

  const openSignIn = () => setAuthModal({ isOpen: true, mode: 'signIn' })
  const openSignUp = () => setAuthModal({ isOpen: true, mode: 'signUp' })
  const closeAuthModal = () => setAuthModal(prev => ({ ...prev, isOpen: false }))
  
  const handleAuthSuccess = (userData, mode) => {
    setUser(userData)
    const message = mode === 'signUp' ? 'Workspace created successfully.' : 'Welcome back!'
    setToast({ show: true, message })
  }

  const handleSignOut = () => {
    setUser(null)
    setToast({ show: true, message: 'Signed out successfully.' })
  }

  const closeToast = () => setToast(prev => ({ ...prev, show: false }))

  return (
    <div className="site-root">
      <Navbar 
        user={user} 
        onSignInClick={openSignIn} 
        onSignUpClick={openSignUp} 
        onSignOut={handleSignOut} 
      />
      <main>
        <Hero onCTAClick={openSignUp} />
        <ProductPreview user={user} onSignOut={handleSignOut} />
        <Features />
        <Workflow />
        <CTA onSignUpClick={openSignUp} />
      </main>
      <Footer />
      <EasterEgg />

      {/* Reusable Auth Modal */}
      <AuthModal 
        isOpen={authModal.isOpen} 
        mode={authModal.mode} 
        onClose={closeAuthModal} 
        onSuccess={handleAuthSuccess} 
      />

      {/* Floating Notification Toast */}
      <Toast 
        show={toast.show} 
        message={toast.message} 
        onClose={closeToast} 
      />
    </div>
  )
}

export default App
