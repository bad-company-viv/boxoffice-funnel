import { Link } from 'react-router-dom'

export default function Footer({ minimal = false }) {
    if (minimal) {
        return (
            <footer className="py-6 border-t border-sand text-center text-xs text-charcoal-warm/60 bg-cream">
                <p>
                    © 2026 Boxoffice Space ·{' '}
                    <Link to="/" className="hover:text-tobacco transition-colors">Back to Home</Link>
                    {' '}·{' '}
                    <a href="#" className="hover:text-tobacco transition-colors">Privacy Policy</a>
                </p>
            </footer>
        )
    }

    return (
        <footer className="bg-charcoal-warm text-cream/70 py-14 border-t border-sand">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
                    <div className="md:col-span-1">
                        <Link to="/"><img src="/logo.png" alt="Boxoffice Space" className="h-10 w-auto mb-5 brightness-0 invert opacity-90" /></Link>
                        <p className="text-sm leading-relaxed mb-3 font-light">Premium commercial real estate solutions tailored for modern businesses in Pune.</p>
                    </div>
                    <div>
                        <h4 className="text-cream font-serif font-bold text-lg mb-4">Services</h4>
                        <ul className="space-y-2.5 text-sm">
                            {['Managed Offices', 'Office Space for Rent', 'Commercial Leasing', 'Interior Design'].map(s => (
                                <li key={s}><a href="#" className="hover:text-tobacco transition-colors">{s}</a></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-cream font-serif font-bold text-lg mb-4">Contact</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-2">
                                <span className="material-symbols-outlined text-tobacco text-base mt-0.5">location_on</span>
                                <span className="font-light">Vascon Eco Tower, Next to Passport office, Baner-Pashan link road, Pune – 411045 Maharashtra, India</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-tobacco text-base">mail</span>
                                <a href="mailto:contact@boxofficespace.in" className="hover:text-cream font-light">contact@boxofficespace.in</a>
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-tobacco text-base">call</span>
                                <a href="tel:+919226557574" className="hover:text-cream font-light">+91 9226557574</a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light text-cream/50">
                    <p>© 2026 Boxoffice Space. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-cream transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-cream transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
