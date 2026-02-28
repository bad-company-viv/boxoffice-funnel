import { Link } from 'react-router-dom'

export default function Navbar({ minimal = false }) {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-[#1f2d48] bg-[#0d1117]/90 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3">
                    <img src="/logo.png" alt="Boxoffice Space" className="h-12 w-auto" />
                </Link>

                {minimal ? (
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                        <span className="material-symbols-outlined text-accent-gold text-base">lock</span>
                        <span className="hidden sm:inline">Secure &amp; Confidential</span>
                    </div>
                ) : (
                    <Link
                        to="/qualify"
                        className="glow-btn flex items-center gap-2 h-10 px-5 rounded-lg bg-primary text-white text-sm font-bold"
                    >
                        <span className="material-symbols-outlined text-base">calendar_month</span>
                        Book Free Consultation
                    </Link>
                )}
            </div>
        </header>
    )
}
