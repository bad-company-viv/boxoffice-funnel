import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

/* ─── Stat counter hook ─── */
function useCounterAnimation(ref, target, suffix = '', prefix = '') {
    useEffect(() => {
        const el = ref.current
        if (!el) return
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return
            const duration = 1600
            const start = performance.now()
            const update = (now) => {
                const p = Math.min((now - start) / duration, 1)
                const eased = 1 - Math.pow(1 - p, 3)
                el.textContent = prefix + Math.floor(eased * target) + suffix
                if (p < 1) requestAnimationFrame(update)
            }
            requestAnimationFrame(update)
            observer.unobserve(el)
        }, { threshold: 0.5 })
        observer.observe(el)
        return () => observer.disconnect()
    }, [ref, target, suffix, prefix])
}

/* ─── Before/After Slider hook ─── */
function useBASlider(sliderRef, afterRef, handleRef) {
    useEffect(() => {
        const slider = sliderRef.current
        const afterEl = afterRef.current
        const handleEl = handleRef.current
        if (!slider || !afterEl || !handleEl) return
        let dragging = false
        const setPos = (x) => {
            const rect = slider.getBoundingClientRect()
            const pct = Math.max(5, Math.min(95, ((x - rect.left) / rect.width) * 100))
            afterEl.style.width = pct + '%'
            handleEl.style.left = pct + '%'
        }
        const onDown = () => { dragging = true }
        const onUp = () => { dragging = false }
        const onMove = (e) => { if (dragging) setPos(e.clientX) }
        const onTouch = (e) => { if (dragging) setPos(e.touches[0].clientX) }

        handleEl.addEventListener('mousedown', onDown)
        handleEl.addEventListener('touchstart', onDown, { passive: true })
        window.addEventListener('mouseup', onUp)
        window.addEventListener('touchend', onUp)
        window.addEventListener('mousemove', onMove)
        window.addEventListener('touchmove', onTouch, { passive: true })
        setPos(slider.getBoundingClientRect().left + slider.offsetWidth / 2)

        return () => {
            handleEl.removeEventListener('mousedown', onDown)
            handleEl.removeEventListener('touchstart', onDown)
            window.removeEventListener('mouseup', onUp)
            window.removeEventListener('touchend', onUp)
            window.removeEventListener('mousemove', onMove)
            window.removeEventListener('touchmove', onTouch)
        }
    }, [sliderRef, afterRef, handleRef])
}

/* ─── Scroll Line Animation hook ─── */
function useScrollLine(ref) {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const onScroll = () => {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const start = rect.top - windowHeight / 2;
            let progress = 0;
            if (start < 0) {
                progress = Math.min(1, -start / rect.height);
            }
            el.style.setProperty('--scroll-p', `${progress * 100}%`);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener('scroll', onScroll);
    }, [ref]);
}

/* ─── WhatsApp Icon ─── */
const WaIcon = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
)

export default function Landing() {
    const navigate = useNavigate();
    const stat1 = useRef(null), stat2 = useRef(null), stat3 = useRef(null), stat4 = useRef(null)
    const sliderRef = useRef(null), afterRef = useRef(null), handleRef = useRef(null)
    const experienceRef = useRef(null)
    useCounterAnimation(stat1, 100, '+')
    useCounterAnimation(stat2, 16000, '+')
    useCounterAnimation(stat3, 90, '+')
    useCounterAnimation(stat4, 6, '+')
    useBASlider(sliderRef, afterRef, handleRef)
    useScrollLine(experienceRef)

    const handleHeroSubmit = (e) => {
        e.preventDefault();
        navigate('/thank-you');
    };

    return (
        <div className="bg-cream text-charcoal-warm font-sans overflow-x-hidden">
            <Navbar />

            {/* ═══════════ HERO SECTION ═══════════ */}
            <section className="relative w-full min-h-[90vh] flex items-center py-20 lg:py-0">
                <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/box-3.jpeg')" }} />
                <div className="absolute inset-0 bg-black/50" /> {/* Better contrast overlay */}

                <div className="relative z-10 max-w-7xl mx-auto w-full px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* ─── LEFT COLUMN: HERO TEXT ─── */}
                    <div className="w-full lg:w-3/5 mt-10 lg:mt-0 lg:pr-10">
                        <div className="anim-fade inline-flex items-center gap-2 px-4 py-2 border border-sand/30 bg-black/30 backdrop-blur-md mb-8 rounded-sm">
                            <span className="size-2 rounded-full bg-tobacco shadow-[0_0_8px_rgba(141,110,74,0.8)]" />
                            <span className="text-[10px] sm:text-[11px] font-bold text-white uppercase tracking-[0.3em] drop-shadow-md">Pune's Premium Workspace</span>
                        </div>
                        <h1 className="anim-fade-up anim-delay-1 text-white text-[3.5rem] sm:text-6xl lg:text-[4.75rem] font-serif leading-[1.05] mb-8 drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] tracking-tight text-balance whitespace-nowrap">
                            Move Into An Office<br />Built For<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F2CC79] to-[#C09230] filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] serif-italic block mt-3 text-[4rem] sm:text-[5rem] lg:text-[5.5rem] leading-[1]">Record-Breaking Growth</span>
                        </h1>
                        <p className="anim-fade-up anim-delay-2 text-white/95 text-xl sm:text-2xl font-light max-w-2xl leading-[1.6] drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] text-balance">
                            We build, lease, and manage premium workspaces that elevate your brand and empower your team. Ready when you are.
                        </p>
                    </div>

                    {/* ─── RIGHT COLUMN: HERO FORM ─── */}
                    <div className="w-full lg:w-2/5 flex justify-center lg:justify-end mt-12 lg:mt-0">
                        <div className="w-full max-w-[420px] bg-white lg:bg-white/95 backdrop-blur-sm border border-sand shadow-2xl relative overflow-hidden p-8 rounded-md">
                            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-tobacco via-tobacco-dark to-tobacco"></div>

                            <div className="text-center mb-6 mt-2">
                                <h3 className="text-2xl font-serif text-charcoal-warm mb-2">Claim Your Strategy Plan</h3>
                                <p className="text-charcoal-warm/60 text-sm">Find out your exact office space options. No commitment required.</p>
                            </div>

                            <form onSubmit={handleHeroSubmit} className="space-y-5">
                                <div className="space-y-1.5">
                                    <label className="block text-[10px] font-bold text-charcoal-warm/70 uppercase tracking-[0.2em] pl-1">Name</label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-charcoal-warm/40 text-lg">person</span>
                                        <input type="text" required placeholder="Full Name" className="w-full bg-cream/50 border border-sand/50 pl-11 pr-4 py-3.5 text-charcoal-warm placeholder-charcoal-warm/40 focus:outline-none focus:border-tobacco focus:ring-1 focus:ring-tobacco transition-all text-sm rounded-sm" />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="block text-[10px] font-bold text-charcoal-warm/70 uppercase tracking-[0.2em] pl-1">Phone</label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-charcoal-warm/40 text-lg">call</span>
                                        <input type="tel" required placeholder="+91 90000 00000" className="w-full bg-cream/50 border border-sand/50 pl-11 pr-4 py-3.5 text-charcoal-warm placeholder-charcoal-warm/40 focus:outline-none focus:border-tobacco focus:ring-1 focus:ring-tobacco transition-all text-sm rounded-sm" />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="block text-[10px] font-bold text-charcoal-warm/70 uppercase tracking-[0.2em] pl-1">Requirements</label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-charcoal-warm/40 text-lg">domain</span>
                                        <select required defaultValue="" className="w-full bg-cream/50 border border-sand/50 pl-11 pr-4 py-3.5 text-charcoal-warm focus:outline-none focus:border-tobacco focus:ring-1 focus:ring-tobacco transition-all appearance-none text-sm rounded-sm [&>option]:bg-white">
                                            <option value="" disabled>Select Office Type</option>
                                            <option value="rent-lease">Rent / Lease Private Office</option>
                                            <option value="managed">Managed Office</option>
                                            <option value="interior">Interior Design / Fit-out</option>
                                        </select>
                                        <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-charcoal-warm/40 pointer-events-none">expand_more</span>
                                    </div>
                                </div>

                                <button type="submit" className="w-full flex items-center justify-center gap-2 bg-tobacco hover:bg-tobacco-dark text-cream px-8 py-4 text-[10px] font-bold uppercase tracking-widest transition-all shadow-xl mt-6 rounded-sm">
                                    Get Pricing & Strategy <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                </button>

                                <div className="flex items-center justify-center gap-2 mt-4 text-charcoal-warm/40">
                                    <span className="material-symbols-outlined text-[14px]">verified_user</span>
                                    <span className="text-[10px] uppercase tracking-[0.1em] font-semibold">100% Secure & Confidential</span>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════ TRUST BAR ═══════════ */}
            <section className="bg-beige-light border-y border-sand py-8 relative z-20">
                <div className="max-w-7xl mx-auto px-6">
                    <p className="text-center text-[10px] font-bold text-tobacco uppercase tracking-[0.2em] mb-6">Trusted by 100+ Forward-Thinking Teams</p>
                    <div className="flex flex-wrap justify-center lg:justify-between items-center gap-8 lg:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        {['TECH INNOVATORS', 'GLOBAL LOGISTICS', 'FINANCE CORP', 'CREATIVE STUDIOS', 'STARTUP HUB'].map((logo) => (
                            <div key={logo} className="text-lg md:text-xl font-black tracking-tighter text-charcoal-warm hover:text-tobacco transition-colors">
                                {logo}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════ ALTERNATING SPLIT SECTIONS (STITCH MCP STYLE) ═══════════ */}
            <section className="py-32 bg-beige-light relative overflow-hidden">
                <div className="max-w-[1200px] mx-auto px-6">
                    <div className="text-center mb-24">
                        <span className="text-tobacco uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">The Experience</span>
                        <h2 className="text-4xl md:text-6xl font-serif text-charcoal-warm">Peace is the new <br /><span className="serif-italic text-tobacco">Productivity.</span></h2>
                    </div>

                    <div className="relative" ref={experienceRef}>
                        {/* Centered vertical connection line */}
                        <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-sand/30 hidden lg:block overflow-hidden z-0">
                            <div className="w-full bg-tobacco transition-all duration-75 ease-out" style={{ height: 'var(--scroll-p, 0%)' }} />
                        </div>

                        {/* Section 1: Image Left, Content Right */}
                        <div className="relative flex flex-col lg:flex-row items-center gap-12 lg:gap-24 mb-32">
                            <div className="w-full lg:w-1/2 order-2 lg:order-1">
                                <div className="aspect-[4/3] overflow-hidden shadow-2xl hover-card rounded-md">
                                    <img src="/box-office-interior.png" alt="Private Cabin" className="w-full h-full object-cover grayscale-[10%] hover:scale-105 transition-transform duration-700" />
                                </div>
                            </div>

                            <div className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center justify-center size-10 rounded-full bg-tobacco text-cream font-serif text-lg z-10 border-4 border-beige-light">
                                1
                            </div>

                            <div className="w-full lg:w-1/2 order-1 lg:order-2 pl-0 lg:pl-16">
                                <h3 className="text-3xl font-serif text-charcoal-warm mb-6">Where Work Finally Feels Purpose-Built</h3>
                                <p className="text-charcoal-warm/70 mb-8 leading-relaxed italic">
                                    "Boxoffice isn't just another rental space — it's a thoughtfully engineered environment for teams who demand structure, privacy, and genuine focus."
                                </p>
                                <ul className="space-y-4">
                                    {[
                                        'Private lockable cabins designed for secure, uninterrupted deep work',
                                        'Acoustically optimized podcast and meeting rooms for clear communication',
                                        'Enterprise-grade connectivity and systems ensuring round-the-clock reliability',
                                        'Zero-crowding layout providing a calm, breathable atmosphere'
                                    ].map((text, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <span className="material-symbols-outlined text-tobacco text-xl">check_circle</span>
                                            <span className="text-sm font-medium text-charcoal-warm/80">{text}</span>
                                        </li>
                                    ))}
                                </ul>
                                <button onClick={() => navigate('/qualify')} className="mt-10 bg-tobacco hover:bg-tobacco-dark transition-colors text-cream px-8 py-3 text-[10px] font-bold uppercase tracking-widest shadow-lg">
                                    Explore Strategy
                                </button>
                            </div>
                        </div>

                        {/* Section 2: Content Left, Image Right */}
                        <div className="relative flex flex-col lg:flex-row items-center gap-12 lg:gap-24 mb-32">
                            <div className="w-full lg:w-1/2 order-1 pr-0 lg:pr-16 text-right lg:text-right">
                                <h3 className="text-3xl font-serif text-charcoal-warm mb-6">Work That Feels Truly Intentional</h3>
                                <p className="text-charcoal-warm/70 mb-8 leading-relaxed italic">
                                    "This isn't a traditional office lease — it's a thoughtfully crafted sanctuary designed for deep focus, calm thinking, and meaningful productivity."
                                </p>
                                <ul className="space-y-4 inline-block text-left">
                                    {[
                                        'Quiet, distraction-free environment crafted for deep focus',
                                        'Warm hospitality woven naturally into your workday',
                                        'Comfort-first interiors with supportive ergonomic seating',
                                        'Spaces that align productivity with personal ease'
                                    ].map((text, i) => (
                                        <li key={i} className="flex items-start gap-3 flex-row-reverse lg:flex-row">
                                            <span className="material-symbols-outlined text-tobacco text-xl">check_circle</span>
                                            <span className="text-sm font-medium text-charcoal-warm/80 lg:text-left text-right">{text}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-10 lg:text-left text-right">
                                    <button onClick={() => navigate('/qualify')} className="bg-tobacco hover:bg-tobacco-dark transition-colors text-cream px-8 py-3 text-[10px] font-bold uppercase tracking-widest shadow-lg">
                                        Find Your Spot
                                    </button>
                                </div>
                            </div>

                            <div className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center justify-center size-10 rounded-full bg-tobacco text-cream font-serif text-lg z-10 border-4 border-beige-light">
                                2
                            </div>

                            <div className="w-full lg:w-1/2 order-2">
                                <div className="aspect-[4/3] overflow-hidden shadow-2xl hover-card rounded-md">
                                    <img src="/box-office-meeting.png" alt="High-End Meeting Room" className="w-full h-full object-cover grayscale-[10%] hover:scale-105 transition-transform duration-700" />
                                </div>
                            </div>
                        </div>

                        {/* Section 3: Image Left, Content Right */}
                        <div className="relative flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
                            <div className="w-full lg:w-1/2 order-2 lg:order-1">
                                <div className="aspect-[4/3] overflow-hidden shadow-2xl hover-card rounded-md">
                                    <img src="/box-3.jpeg" alt="Office Space Built for Leaders" className="w-full h-full object-cover grayscale-[10%] hover:scale-105 transition-transform duration-700" />
                                </div>
                            </div>

                            <div className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center justify-center size-10 rounded-full bg-tobacco text-cream font-serif text-lg z-10 border-4 border-beige-light">
                                3
                            </div>

                            <div className="w-full lg:w-1/2 order-1 lg:order-2 pl-0 lg:pl-16">
                                <h3 className="text-3xl font-serif text-charcoal-warm mb-6">The Office Space Built for Leaders</h3>
                                <p className="text-charcoal-warm/70 mb-8 leading-relaxed italic">
                                    "Boxoffice is crafted for founders, creators, and forward-moving teams who refuse to settle for the ordinary. Environment becomes a competitive advantage."
                                </p>
                                <ul className="space-y-4">
                                    {[
                                        'Built-for-founders environment fostering clarity and confidence',
                                        'Expansive collaborative spaces designed for real momentum',
                                        'Premium hospitality-driven design that elevates daily work',
                                        'Leadership-friendly atmosphere supporting high-performance teams'
                                    ].map((text, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <span className="material-symbols-outlined text-tobacco text-xl">check_circle</span>
                                            <span className="text-sm font-medium text-charcoal-warm/80">{text}</span>
                                        </li>
                                    ))}
                                </ul>
                                <button onClick={() => navigate('/qualify')} className="mt-10 bg-tobacco hover:bg-tobacco-dark transition-colors text-cream px-8 py-3 text-[10px] font-bold uppercase tracking-widest shadow-lg">
                                    Launch Now
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            {/* ═══════════ WORKSPACE CALLOUT ═══════════ */}
            <section className="py-16 px-6 bg-cream border-b border-sand">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-[0.2em] text-tobacco uppercase bg-tobacco/10 border border-tobacco/20 rounded-full">Your Next Chapter</span>
                    <h2 className="text-3xl md:text-5xl font-serif text-charcoal-warm leading-snug mb-4">
                        Ready for a Workspace That<br className="hidden md:block" /> <span className="serif-italic text-tobacco">Actually Means Something?</span>
                    </h2>
                    <p className="text-charcoal-warm/70 text-lg max-w-2xl mx-auto leading-relaxed mb-8">
                        Stop settling for uninspiring four walls. Build a workplace that actively pushes your business forward.
                    </p>
                    <Link to="/qualify" className="inline-flex items-center gap-2 px-8 py-4 bg-tobacco text-cream text-[10px] font-bold tracking-[0.2em] uppercase transition-all shadow-xl hover:bg-tobacco-dark">
                        <span className="material-symbols-outlined text-sm">calendar_month</span> Start Your Transformation
                    </Link>
                </div>
            </section>

            {/* ═══════════ LEAD MAGNET ═══════════ */}
            <section className="py-24 px-6 bg-beige-light border-y border-sand relative overflow-hidden">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-cream rounded-full blur-3xl opacity-40 animate-pulse pointer-events-none" />
                <div className="max-w-5xl mx-auto relative">
                    <div className="text-center mb-14">
                        <span className="inline-block px-3 py-1 mb-4 text-[10px] uppercase tracking-[0.2em] font-bold text-tobacco bg-tobacco/10 border border-tobacco/20 rounded-full">Free · No Commitment</span>
                        <h2 className="text-3xl md:text-5xl font-serif text-charcoal-warm leading-tight">Your Custom Workspace <span className="serif-italic text-tobacco">Growth Plan</span> Includes</h2>
                        <p className="mt-4 text-charcoal-warm/70 text-lg max-w-2xl mx-auto">A strategic roadmap detailing how to upgrade your office while protecting your budget.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {[
                            { icon: 'currency_rupee', title: 'Cost Estimation', desc: 'Detailed breakdown of fit-out & operational costs tailored to your budget.' },
                            { icon: 'grid_view', title: 'Space Planning', desc: 'Optimized layout drafts maximizing efficiency and employee comfort.' },
                            { icon: 'handshake', title: 'Lease Advisory', desc: 'Expert negotiation to secure the best possible lease terms for your business.' },
                            { icon: 'analytics', title: 'Market Analysis', desc: 'Comparative analysis of available properties in your desired Pune location.' },
                        ].map(({ icon, title, desc }) => (
                            <div key={title} className="hover-card group p-6 rounded-md bg-white border border-sand hover:border-tobacco/30 flex flex-col gap-3 relative overflow-hidden shadow-lg transition-all">
                                <div className="absolute inset-0 bg-gradient-to-br from-tobacco/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="size-12 rounded-full bg-cream border border-sand flex items-center justify-center text-tobacco group-hover:bg-tobacco group-hover:text-cream transition-all relative z-10">
                                    <span className="material-symbols-outlined">{icon}</span>
                                </div>
                                <h3 className="text-base font-serif font-bold text-charcoal-warm">{title}</h3>
                                <p className="text-charcoal-warm/70 text-sm leading-relaxed">{desc}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-12 text-center">
                        <Link to="/qualify" className="inline-flex items-center gap-2 px-10 py-4 bg-tobacco hover:bg-tobacco-dark text-cream text-[10px] font-bold tracking-[0.2em] uppercase transition-all shadow-xl">
                            Get Your Free Plan Now <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </Link>
                        <p className="mt-3 text-xs text-charcoal-warm/50 font-medium">No commitment required. 100% Free.</p>
                    </div>
                </div>
            </section>

            {/* ═══════════ BEFORE / AFTER ═══════════ */}
            <section id="trust" className="py-24 px-6 bg-cream border-b border-sand">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1">
                        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-tobacco">Transformation</span>
                        <h2 className="mt-3 text-3xl md:text-5xl font-serif text-charcoal-warm leading-tight">We Build Spaces That<br /> <span className="serif-italic text-tobacco">Spark Momentum</span></h2>
                        <p className="mt-4 text-charcoal-warm/70 text-lg leading-relaxed">From empty shells to vibrant catalysts for growth — we craft environments that inspire pride and elevate your brand.</p>
                        <ul className="mt-8 space-y-4">
                            {[
                                ['Space Optimization', 'Maximize every square foot for utility and flow.'],
                                ['Brand Integration', "Design that speaks your company's language and culture."],
                                ['45-Day Delivery', 'Premium interiors completed on schedule, every time.'],
                            ].map(([t, d]) => (
                                <li key={t} className="flex items-start gap-3">
                                    <div className="mt-1 text-tobacco"><span className="material-symbols-outlined" style={{ fontSize: 18, fontVariationSettings: "'FILL' 1" }}>check_circle</span></div>
                                    <div>
                                        <span className="font-serif font-bold text-charcoal-warm text-lg">{t}</span><br />
                                        <span className="text-charcoal-warm/70 text-sm">{d}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <Link to="/qualify" className="mt-10 inline-flex items-center gap-2 px-8 py-4 bg-tobacco hover:bg-tobacco-dark text-cream text-[10px] font-bold tracking-[0.2em] uppercase transition-all shadow-xl">
                            Start Your Transformation <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </Link>
                    </div>
                    <div className="order-1 md:order-2">
                        <div ref={sliderRef} className="ba-slider relative rounded-md overflow-hidden shadow-2xl border-4 border-white h-[380px] cursor-ew-resize">
                            <img src="/dull-before.png" alt="Before" className="absolute inset-0 w-full h-full object-cover brightness-75" />
                            <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded text-xs font-bold">BEFORE</div>
                            <div ref={afterRef} className="ba-after border-r-4 border-tobacco" style={{ width: '50%' }}>
                                <img src="/box-3.jpeg" alt="After" className="w-[200%] max-w-none h-full object-cover" />
                                <div className="absolute top-4 right-4 bg-tobacco text-white px-3 py-1 rounded-sm text-[10px] font-bold mb-4 block uppercase tracking-[0.2em]">AFTER</div>
                            </div>
                            <div ref={handleRef} className="ba-handle bg-tobacco text-white border-2 border-white rounded-full flex items-center justify-center shadow-lg" style={{ left: '50%' }}>
                                <span className="material-symbols-outlined text-[16px]">swap_horiz</span>
                            </div>
                        </div>
                        <p className="text-center text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal-warm/40 mt-4">← Drag to compare before &amp; after</p>
                    </div>
                </div>
            </section>

            {/* ═══════════ STATS ═══════════ */}
            <section className="py-20 px-6 bg-beige-light border-b border-sand">
                <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
                    {[
                        { ref: stat1, label: 'Happy Clients Served' },
                        { ref: stat2, label: 'Workstations Delivered' },
                        { ref: stat3, label: 'Successful Interior Projects' },
                        { ref: stat4, label: 'Years Experienced' },
                    ].map(({ ref, label }) => (
                        <div key={label}>
                            <div ref={ref} className="text-4xl md:text-5xl font-serif text-charcoal-warm">0</div>
                            <div className="text-[10px] font-bold text-tobacco uppercase tracking-[0.2em] mt-3">{label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ═══════════ TESTIMONIALS ═══════════ */}
            <section id="testimonials" className="py-24 px-6 bg-cream relative overflow-hidden border-b border-sand">
                <div className="max-w-6xl mx-auto relative">
                    <div className="text-center mb-14">
                        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-tobacco">Testimonials</span>
                        <h2 className="mt-3 text-3xl md:text-5xl font-serif text-charcoal-warm">What Our Partners <span className="serif-italic text-tobacco">Say</span></h2>
                        <p className="mt-4 text-charcoal-warm/70 max-w-xl mx-auto text-lg">Hear from leaders who turned their office into their biggest growth asset.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { init: 'RK', name: 'Rajesh Kumar', role: 'CEO, FinTech Solutions', quote: '"Their strategic plan saved us nearly 15% on projected costs before construction even started. Brilliant team."', offset: '' },
                            { init: 'PS', name: 'Priya Sharma', role: 'HR Director, Innovate Inc.', quote: '"Boxoffice Space turned our dim, crowded office into a vibrant hub. Employee satisfaction has noticeably improved."', offset: 'md:-mt-4' },
                            { init: 'AP', name: 'Amit Patel', role: 'Founder, TechSpace Startup', quote: '"Their lease advisory team was exceptional. They navigated complex terms and secured us a genuinely great deal."', offset: '' },
                        ].map(({ init, name, role, quote, offset }) => (
                            <div key={name} className={`testimonial-card hover-card p-8 rounded-md bg-white border border-sand hover:border-tobacco/50 transition-all shadow-xl ${offset}`}>
                                <div className="flex gap-1 text-tobacco mb-4">
                                    {[...Array(5)].map((_, i) => <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>)}
                                </div>
                                <p className="text-charcoal-warm/80 italic mb-6 leading-relaxed font-serif text-lg">{quote}</p>
                                <div className="flex items-center gap-3">
                                    <div className="size-11 rounded-full flex items-center justify-center font-bold font-serif bg-beige-light text-tobacco border border-sand">{init}</div>
                                    <div>
                                        <p className="text-charcoal-warm font-bold text-sm">{name}</p>
                                        <p className="text-charcoal-warm/60 text-xs">{role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════ FOOTER CTA ═══════════ */}
            <section className="py-24 px-6 bg-cream relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-sand/20 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-tobacco/10 rounded-full blur-[100px] pointer-events-none" />

                <div className="max-w-4xl mx-auto relative z-10">
                    <div className="text-center">
                        <div className="anim-fade inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-tobacco/10 border border-tobacco/20 mb-8">
                            <span className="size-2 rounded-full bg-tobacco animate-pulse" />
                            <span className="text-[10px] font-bold text-tobacco uppercase tracking-[0.3em]">Limited Availability</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-serif text-charcoal-warm mb-8 leading-[1.1] tracking-tight">
                            Ready To Build A Space <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C09230] to-[#8D6E4A] serif-italic drop-shadow-sm">That Matters?</span>
                        </h2>
                        <p className="text-charcoal-warm/70 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                            Let&apos;s craft an environment that reflects your vision, inspires your people, and pushes your business forward.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-8 items-center">
                            <Link to="/qualify" className="bg-tobacco hover:bg-tobacco-dark text-cream px-12 py-5 font-bold uppercase tracking-[0.2em] text-[10px] transition-all shadow-2xl hover:-translate-y-1">
                                Get Free Strategy Plan
                            </Link>
                            <a href="https://wa.me/919226557574" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 text-tobacco font-bold text-[10px] uppercase tracking-[0.2em] border-b border-tobacco/30 hover:border-tobacco pb-1 transition-all">
                                <span className="material-symbols-outlined text-base">chat</span>
                                Chat on WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
