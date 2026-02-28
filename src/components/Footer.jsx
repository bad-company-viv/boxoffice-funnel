import { Link } from 'react-router-dom'

export default function Footer({ minimal = false }) {
    if (minimal) {
        return (
            <footer className="py-6 border-t border-[#1a2232] text-center text-xs text-slate-600 bg-[#05080f]">
                <p>
                    © 2025 Boxoffice Space ·{' '}
                    <Link to="/" className="hover:text-slate-400 transition-colors">Back to Home</Link>
                    {' '}·{' '}
                    <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
                </p>
            </footer>
        )
    }

    return (
        <footer className="bg-[#05080f] text-slate-400 py-14 border-t border-[#1a2232]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
                    <div className="md:col-span-1">
                        <Link to="/"><img src="/logo.png" alt="Boxoffice Space" className="h-10 w-auto mb-5" /></Link>
                        <p className="text-sm leading-relaxed mb-3">Premium commercial real estate solutions tailored for modern businesses in Pune.</p>
                        <p className="text-xs text-slate-600">Baner, Pune, Maharashtra — 411045</p>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">Services</h4>
                        <ul className="space-y-2.5 text-sm">
                            {['Managed Offices', 'Coworking Spaces', 'Commercial Leasing', 'Interior Design'].map(s => (
                                <li key={s}><a href="#" className="hover:text-primary transition-colors">{s}</a></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">Company</h4>
                        <ul className="space-y-2.5 text-sm">
                            <li><a href="https://boxofficespace.in/about-us/" className="hover:text-primary transition-colors" target="_blank" rel="noreferrer">About Us</a></li>
                            <li><a href="https://boxofficespace.in" className="hover:text-primary transition-colors" target="_blank" rel="noreferrer">Portfolio</a></li>
                            <li><a href="https://boxofficespace.in" className="hover:text-primary transition-colors" target="_blank" rel="noreferrer">Blog</a></li>
                            <li><Link to="/qualify" className="hover:text-primary transition-colors">Get Free Plan</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">Contact</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-2">
                                <span className="material-symbols-outlined text-primary text-base mt-0.5">location_on</span>
                                <span>Baner, Pune, Maharashtra — 411045</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary text-base">mail</span>
                                <a href="mailto:hello@boxofficespace.in" className="hover:text-white">hello@boxofficespace.in</a>
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary text-base">call</span>
                                <a href="tel:+919820012345" className="hover:text-white">+91 98200 12345</a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-[#1a2232] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600">
                    <p>© 2025 Boxoffice Space. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
