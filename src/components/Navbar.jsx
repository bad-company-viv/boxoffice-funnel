import { Link } from 'react-router-dom'

export default function Navbar({ minimal = false }) {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-lg">
            <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3">
                    <img src="/logo.png" alt="Boxoffice Space" className="h-10 w-auto brightness-0 invert opacity-90" />
                </Link>

                {minimal ? (
                    <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.2em] text-white/70">
                        <span className="material-symbols-outlined text-base">lock</span>
                        <span className="hidden sm:inline">Secure &amp; Confidential</span>
                    </div>
                ) : (
                    <Link
                        to="/qualify"
                        className="flex items-center gap-2 h-10 px-5 bg-tobacco hover:bg-tobacco-dark text-cream text-[10px] font-bold uppercase tracking-[0.2em] transition-all shadow-md"
                    >
                        <span className="material-symbols-outlined text-base">calendar_month</span>
                        Book Consultation
                    </Link>
                )}
            </div>
        </header>
    )
}
