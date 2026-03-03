import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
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

/* ─── WhatsApp Icon ─── */
const WaIcon = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
)

export default function Landing() {
    const stat1 = useRef(null), stat2 = useRef(null), stat3 = useRef(null), stat4 = useRef(null)
    const sliderRef = useRef(null), afterRef = useRef(null), handleRef = useRef(null)
    useCounterAnimation(stat1, 100, '+')
    useCounterAnimation(stat2, 16000, '+')
    useCounterAnimation(stat3, 90, '+')
    useCounterAnimation(stat4, 6, '+')
    useBASlider(sliderRef, afterRef, handleRef)

    return (
        <div className="bg-[#0B0F19] text-slate-100 font-display overflow-x-hidden">
            <Navbar />

            {/* ═══════════ HERO ═══════════ */}
            <section className="relative w-full min-h-[calc(100svh-5rem)] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/box-3.jpeg')" }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(11,15,25,0.82) 0%, rgba(17,22,33,0.65) 100%)' }} />
                <div className="absolute inset-0 bg-grid-sm [background-size:40px_40px] opacity-[0.04]" />
                <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-6">
                    <div className="anim-fade inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
                        <span className="size-2 rounded-full bg-accent-gold animate-pulse" />
                        <span className="text-xs font-semibold text-white uppercase tracking-widest">Pune's Workspace Partner</span>
                    </div>
                    <h1 className="anim-fade-up anim-delay-1 flex flex-col items-center gap-1 sm:gap-2">
                        <span className="text-white text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">The BoxOffice</span>
                        <span className="gold-text text-4xl sm:text-6xl md:text-7xl font-black leading-none tracking-tight">Blockbuster Offices</span>
                    </h1>
                    <p className="anim-fade-up anim-delay-2 text-slate-200 text-lg md:text-xl max-w-2xl leading-relaxed text-balance mx-auto">
                        Because offices should mean something and contribute to the growth of your business.
                    </p>
                    <div className="anim-fade-up anim-delay-3 flex flex-col sm:flex-row gap-4 mt-4">
                        <Link to="/qualify" className="glow-btn flex items-center justify-center gap-2 rounded-xl px-8 py-3.5 bg-primary text-white text-base font-bold tracking-wide">
                            <span className="material-symbols-outlined text-lg">arrow_forward</span> Get My Free Strategy Plan
                        </Link>
                    </div>
                    <div className="anim-fade-up anim-delay-4 flex flex-wrap justify-center gap-6 mt-8 text-slate-300 text-sm">
                        {[['workspaces', '100+ Workstations Delivered'], ['design_services', '16,000+ Interior Projects'], ['schedule', 'Offices Ready in 45 Days']].map(([icon, text]) => (
                            <span key={text} className="flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-accent-gold text-base">{icon}</span>{text}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50">
                    <span className="text-xs text-slate-400 tracking-widest uppercase">Scroll</span>
                    <span className="material-symbols-outlined text-slate-400 animate-bounce text-xl">keyboard_arrow_down</span>
                </div>
            </section>

            {/* ═══════════ PROBLEM ═══════════ */}
            <section className="py-20 px-6 bg-[#1a2232] border-b border-[#243047]">
                <div className="max-w-5xl mx-auto text-center mb-14">
                    <span className="text-primary text-sm font-bold uppercase tracking-widest">The Challenge</span>
                    <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white leading-tight">A Mediocre Office Quietly<br className="hidden md:block" /> Kills Your Growth</h2>
                    <p className="mt-4 text-slate-400 text-lg max-w-2xl mx-auto">A workspace should energize your team, not drain them. The wrong space leads to hidden costs, low morale, and stunted momentum.</p>
                </div>
                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { icon: 'attach_money', title: 'Hidden Costs', desc: 'Unexpected expenses in fit-outs, maintenance, and rigid lease terms that blow budgets significantly.' },
                        { icon: 'hub', title: 'Vendor Chaos', desc: 'Managing multiple contractors, designers & agents with no single point of accountability.' },
                        { icon: 'lock_open', title: 'Rigid Terms', desc: "Long-term leases that don't scale with your growth or support hybrid work needs." },
                    ].map(({ icon, title, desc }) => (
                        <div key={title} className="hover-card p-8 rounded-2xl bg-[#141e30] border border-[#243047] flex flex-col gap-4 group">
                            <div className="size-12 rounded-xl bg-primary/15 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <span className="material-symbols-outlined text-[26px]">{icon}</span>
                            </div>
                            <h3 className="text-xl font-bold text-white">{title}</h3>
                            <p className="text-slate-400 leading-relaxed text-sm">{desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ═══════════ SERVICES ═══════════ */}
            <section id="solutions" className="py-24 px-6 bg-[#0B0F19]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-primary text-sm font-bold uppercase tracking-widest">Our Philosophy</span>
                        <h2 className="mt-3 text-3xl md:text-5xl font-bold text-white leading-tight">Spaces Designed to<br /> Propel You Forward</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: 'desk', title: 'Managed Offices', desc: 'Private, fully serviced spaces crafted to eliminate friction and fuel deep work.' },
                            { icon: 'apartment', title: 'Fully Furnished Offices', desc: 'Ready-to-move premium offices leased to match your team size and business goals.' },
                            { icon: 'real_estate_agent', title: 'Commercial Leasing', desc: 'Leases negotiated strategically so your finances stay focused on your business.' },
                            { icon: 'architecture', title: 'Interior Design', desc: 'Custom environments that reflect your brand and boost team pride — in just 45 days.' },
                        ].map(({ icon, title, desc }) => (
                            <div key={title} className="hover-card group p-7 rounded-2xl bg-[#1a2232] border border-[#243047] hover:border-primary/50 flex flex-col gap-4 transition-all">
                                <div className="size-14 rounded-xl bg-primary/15 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                    <span className="material-symbols-outlined text-3xl">{icon}</span>
                                </div>
                                <h3 className="text-lg font-bold text-white">{title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                                <span className="mt-auto text-xs font-semibold text-primary flex items-center gap-1">Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span></span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════ PROCESS ═══════════ */}
            <section id="process" className="py-24 px-6 bg-[#0d1117]">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div>
                            <span className="text-primary text-sm font-bold uppercase tracking-widest">Your Journey</span>
                            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-white leading-tight">From Square Feet to<br /> Business Impact</h2>
                        </div>
                        <Link to="/qualify" className="hidden md:flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all text-sm">
                            Start Your Project <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                    </div>
                    <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="timeline-line hidden lg:block" />
                        {[
                            { n: 1, icon: 'lightbulb', title: 'Vision', desc: 'We dive deep into your culture, workforce needs, and growth ambitions to craft the perfect strategy.', active: true },
                            { n: 2, icon: 'location_on', title: 'Discovery', desc: 'Access exclusive spaces and secure flexible terms that protect your runway.' },
                            { n: 3, icon: 'architecture', title: 'Creation', desc: 'Watch your vision come to life. Beautiful, high-performance interiors delivered in 45 days.' },
                            { n: 4, icon: 'rocket_launch', title: 'Momentum', desc: "Seamless facility management so your team can walk in and immediately start building the future." },
                        ].map(({ n, icon, title, desc, active }) => (
                            <div key={n} className="group hover-card relative bg-[#1a2232] p-6 pt-14 rounded-2xl border border-[#243047] hover:border-primary/50 transition-all duration-300">
                                <div className={`absolute -top-5 left-6 size-12 rounded-full border-4 border-[#0d1117] flex items-center justify-center text-white font-bold text-lg shadow-lg z-10 transition-colors ${active ? 'bg-primary' : 'bg-[#243047] group-hover:bg-primary'}`}>{n}</div>
                                <div className={`mb-4 transition-colors ${active ? 'text-primary' : 'text-slate-400 group-hover:text-primary'}`}>
                                    <span className="material-symbols-outlined text-4xl">{icon}</span>
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════ WORKSPACE CALLOUT ═══════════ */}
            <section className="py-16 px-6 bg-[#0d1117] border-b border-[#243047]">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-widest text-primary uppercase bg-primary/10 border border-primary/20 rounded-full">Your Next Chapter</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-white leading-snug mb-4">
                        Ready for a Workspace That<br className="hidden md:block" /> <span className="gold-text">Actually Means Something?</span>
                    </h2>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed mb-8">
                        Stop settling for uninspiring four walls. Build a workplace that actively pushes your business forward.
                    </p>
                    <Link to="/qualify" className="glow-btn inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white text-base font-bold rounded-xl">
                        <span className="material-symbols-outlined">calendar_month</span> Start Your Transformation
                    </Link>
                </div>
            </section>

            {/* ═══════════ LEAD MAGNET ═══════════ */}
            <section className="py-24 px-6 bg-[#1a2232] border-y border-[#243047] relative overflow-hidden">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/15 rounded-full blur-3xl opacity-40 animate-pulse pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent-gold/10 rounded-full blur-3xl opacity-30 pointer-events-none" />
                <div className="max-w-5xl mx-auto relative">
                    <div className="text-center mb-14">
                        <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-accent-gold uppercase bg-accent-gold/10 border border-accent-gold/20 rounded-full">Free · No Commitment</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">Your Custom Workspace <span className="text-primary">Growth Plan</span> Includes</h2>
                        <p className="mt-4 text-slate-400 text-lg max-w-2xl mx-auto">A strategic roadmap detailing how to upgrade your office while protecting your budget.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {[
                            { icon: 'currency_rupee', title: 'Cost Estimation', desc: 'Detailed breakdown of fit-out & operational costs tailored to your budget.' },
                            { icon: 'grid_view', title: 'Space Planning', desc: 'Optimized layout drafts maximizing efficiency and employee comfort.' },
                            { icon: 'handshake', title: 'Lease Advisory', desc: 'Expert negotiation to secure the best possible lease terms for your business.' },
                            { icon: 'analytics', title: 'Market Analysis', desc: 'Comparative analysis of available properties in your desired Pune location.' },
                        ].map(({ icon, title, desc }) => (
                            <div key={title} className="hover-card group p-6 rounded-2xl bg-[#141e30]/60 backdrop-blur-sm border border-[#243047] hover:border-primary/50 flex flex-col gap-3">
                                <div className="size-12 rounded-xl bg-primary/15 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                    <span className="material-symbols-outlined">{icon}</span>
                                </div>
                                <h3 className="text-base font-bold text-white">{title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-12 text-center">
                        <Link to="/qualify" className="glow-btn inline-flex items-center gap-2 px-10 py-4 bg-primary text-white text-base font-bold rounded-xl">
                            Get Your Free Plan Now <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                        <p className="mt-3 text-xs text-slate-500">No commitment required. 100% Free.</p>
                    </div>
                </div>
            </section>

            {/* ═══════════ BEFORE / AFTER ═══════════ */}
            <section id="trust" className="py-24 px-6 bg-[#0d1117]">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1">
                        <span className="text-primary text-sm font-bold uppercase tracking-widest">Transformation</span>
                        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white leading-tight">We Build Spaces That<br /> Spark Momentum</h2>
                        <p className="mt-4 text-slate-400 text-lg leading-relaxed">From empty shells to vibrant catalysts for growth — we craft environments that inspire pride and elevate your brand.</p>
                        <ul className="mt-8 space-y-4">
                            {[
                                ['Space Optimization', 'Maximize every square foot for utility and flow.'],
                                ['Brand Integration', "Design that speaks your company's language and culture."],
                                ['45-Day Delivery', 'Premium interiors completed on schedule, every time.'],
                            ].map(([t, d]) => (
                                <li key={t} className="flex items-start gap-3">
                                    <div className="tick-icon mt-0.5"><span className="material-symbols-outlined" style={{ fontSize: 14, fontVariationSettings: "'FILL' 1" }}>check</span></div>
                                    <div>
                                        <span className="font-semibold text-white">{t}</span><br />
                                        <span className="text-slate-400 text-sm">{d}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <Link to="/qualify" className="mt-8 inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all text-sm">
                            Start Your Transformation <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                    </div>
                    <div className="order-1 md:order-2">
                        <div ref={sliderRef} className="ba-slider relative rounded-2xl overflow-hidden shadow-2xl border-2 border-[#243047] h-[380px] cursor-ew-resize">
                            <img src="/box-1.jpeg" alt="Before" className="absolute inset-0 w-full h-full object-cover brightness-50 grayscale" />
                            <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded text-xs font-bold">BEFORE</div>
                            <div ref={afterRef} className="ba-after" style={{ width: '50%' }}>
                                <img src="/box-2.jpeg" alt="After" className="w-[200%] max-w-none h-full object-cover" />
                                <div className="absolute top-4 right-4 bg-primary/90 text-white px-3 py-1 rounded text-xs font-bold">AFTER</div>
                            </div>
                            <div ref={handleRef} className="ba-handle" style={{ left: '50%' }}>
                                <span className="material-symbols-outlined text-slate-600 text-sm">code</span>
                            </div>
                        </div>
                        <p className="text-center text-xs text-slate-500 mt-3">← Drag to compare before &amp; after</p>
                    </div>
                </div>
            </section>

            {/* ═══════════ STATS ═══════════ */}
            <section className="px-6 py-16 bg-[#1a2232] border-y border-[#243047]">
                <div className="max-w-[1500px] mx-auto bg-[#141e30] border border-[#243047] shadow-[0_4px_0_#243047]">
                    <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#243047]">
                        {[
                            { ref: stat1, label: 'Happy Clients Served' },
                            { ref: stat2, label: 'Workstations Delivered' },
                            { ref: stat3, label: 'Successful Interior Projects' },
                            { ref: stat4, label: 'Years Experienced' },
                        ].map(({ ref, label }) => (
                            <div key={label} className="px-6 py-12 text-center">
                                <div ref={ref} className="text-5xl md:text-6xl font-extrabold text-[#4faac7] leading-none">0</div>
                                <div className="mt-3 text-base md:text-lg font-medium text-slate-100">{label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════ TESTIMONIALS ═══════════ */}
            <section id="testimonials" className="py-24 px-6 bg-[#08101b] relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-sm [background-size:40px_40px] opacity-[0.04] pointer-events-none" />
                <div className="max-w-6xl mx-auto relative">
                    <div className="text-center mb-14">
                        <span className="text-primary text-sm font-bold uppercase tracking-widest">Testimonials</span>
                        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white">What Our Partners Say</h2>
                        <p className="mt-4 text-slate-400 max-w-xl mx-auto">Hear from leaders who turned their office into their biggest growth asset.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { init: 'RK', color: 'bg-primary/20 text-primary', name: 'Rajesh Kumar', role: 'CEO, FinTech Solutions', quote: '"Their strategic plan saved us nearly 15% on projected costs before construction even started. Brilliant team."', offset: '' },
                            { init: 'PS', color: 'bg-accent-gold/20 text-accent-gold', name: 'Priya Sharma', role: 'HR Director, Innovate Inc.', quote: '"Boxoffice Space turned our dim, crowded office into a vibrant hub. Employee satisfaction has noticeably improved."', offset: 'md:-mt-4' },
                            { init: 'AP', color: 'bg-primary/20 text-primary', name: 'Amit Patel', role: 'Founder, TechSpace Startup', quote: '"Their lease advisory team was exceptional. They navigated complex terms and secured us a genuinely great deal."', offset: '' },
                        ].map(({ init, color, name, role, quote, offset }) => (
                            <div key={name} className={`testimonial-card hover-card p-8 rounded-2xl bg-[#1a2232] border border-[#243047] transition-colors ${offset}`}>
                                <div className="flex gap-1 text-accent-gold mb-4">
                                    {[...Array(5)].map((_, i) => <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>)}
                                </div>
                                <p className="text-slate-300 italic mb-6 leading-relaxed">{quote}</p>
                                <div className="flex items-center gap-3">
                                    <div className={`size-11 rounded-full flex items-center justify-center font-bold ${color}`}>{init}</div>
                                    <div>
                                        <p className="text-white font-bold text-sm">{name}</p>
                                        <p className="text-slate-500 text-xs">{role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════ FOOTER CTA ═══════════ */}
            <section className="py-24 px-6 bg-[#0d1117] border-t border-[#243047]">
                <div className="max-w-4xl mx-auto">
                    <div className="relative bg-gradient-to-br from-primary/10 to-transparent p-10 md:p-16 rounded-3xl border border-primary/20 text-center overflow-hidden">
                        <div className="absolute -top-24 -left-24 w-72 h-72 bg-primary/20 rounded-full blur-[80px] pointer-events-none" />
                        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-accent-gold/10 rounded-full blur-[80px] pointer-events-none" />
                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-gold/10 border border-accent-gold/20 mb-6">
                                <span className="size-2 rounded-full bg-accent-gold animate-pulse" />
                                <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest">Limited Availability</span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">Ready To Build A Space That Matters?</h2>
                            <p className="text-slate-400 text-lg mb-8 max-w-xl mx-auto">Let's craft an environment that reflects your vision, inspires your people, and pushes your business forward.</p>
                            <div className="flex flex-col sm:flex-row justify-center gap-4">
                                <Link to="/qualify" className="glow-btn flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-white text-base font-bold">
                                    <span className="material-symbols-outlined">calendar_month</span> Get Free Strategy Plan
                                </Link>
                                <a href="https://wa.me/919226557574" target="_blank" rel="noreferrer" className="wa-btn flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-white text-base font-bold">
                                    <WaIcon /> Chat on WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
