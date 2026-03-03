import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const WaIcon = () => (
    <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
)

const FAQ = [
    { q: 'Is the consultation really free?', a: 'Yes, completely. There is absolutely no charge for the initial strategy call or site visit. We only earn when you move in.' },
    { q: 'How fast can we get office space ready?', a: 'For managed offices and leased spaces, you can move in within days. For custom design & build, we deliver premium interiors in 45 days.' },
    { q: 'What areas in Pune do you cover?', a: 'We have exclusive inventory in Baner, Hinjewadi, Viman Nagar, Kharadi, Aundh, Wakad, and several other prime Pune business hubs.' },
]

export default function ThankYou() {
    const [lead, setLead] = useState({})
    const [waLink, setWaLink] = useState('https://wa.me/919226557574')
    const [openFaq, setOpenFaq] = useState(null)

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem('boxoffice_lead') || '{}')
        setLead(data)
        const msg = encodeURIComponent(
            `Hi Boxoffice Space! I just filled out your workspace enquiry form.\n\n` +
            `Name: ${data.name || 'N/A'}\nCompany: ${data.company || 'N/A'}\nPhone: ${data.phone || 'N/A'}\n` +
            `Team: ${data.teamSize || 'N/A'}\nInterested in: ${(data.services || []).join(', ') || 'Not specified'}\n\nLooking forward to connecting!`
        )
        setWaLink(`https://wa.me/919226557574?text=${msg}`)
    }, [])

    return (
        <div className="bg-cream text-charcoal-warm font-sans min-h-screen flex flex-col">
            <Navbar minimal />
            <main className="flex-grow relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-beige-light rounded-full blur-[120px] pointer-events-none" />

                <div className="relative z-10 max-w-3xl mx-auto px-6 py-20 flex flex-col items-center text-center">

                    {/* ── Check circle ── */}
                    <div className="check-circle mb-8 size-24 rounded-full bg-tobacco/10 border-2 border-tobacco/30 flex items-center justify-center">
                        <svg className="check-svg w-12 h-12 text-tobacco" viewBox="0 0 50 50" fill="none">
                            <path d="M12 25 L22 35 L38 16" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="100" strokeDashoffset="100" />
                        </svg>
                    </div>

                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-tobacco/10 border border-tobacco/20 mb-5">
                        <span className="size-2 rounded-full bg-tobacco animate-pulse" />
                        <span className="text-[10px] font-bold text-tobacco uppercase tracking-[0.2em]">Enquiry Received</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-serif text-charcoal-warm leading-tight mb-4">
                        We&apos;ve Got It, <span className="serif-italic text-tobacco">{lead.name || 'there'}</span>! 🎉
                    </h1>
                    <p className="text-charcoal-warm/70 text-lg leading-relaxed max-w-xl">
                        Your workspace should mean something, and we are ready to build it. Our team will get in touch with you{' '}
                        <strong className="text-charcoal-warm font-bold">within 24 hours</strong> with a plan that contributes strictly to your business growth.
                    </p>

                    {/* ── What happens next ── */}
                    <div className="mt-12 w-full bg-white border border-sand rounded-xl p-7 md:p-10 text-left shadow-xl">
                        <h2 className="text-xl md:text-2xl font-serif font-bold text-charcoal-warm mb-8 text-center">The Journey to Your Blockbuster Office Begins</h2>
                        <div className="space-y-6">
                            {[
                                { n: 1, active: true, title: 'We Analyze Your Growth Potential', desc: 'We dive into your team\'s needs, culture, and ambitions to identify the perfect launching pad for your next phase.' },
                                { n: 2, active: false, title: "Your Custom Strategy Session", desc: 'A Boxoffice Space growth expert will connect with you to align on vision and present tailored workspace concepts.' },
                                { n: 3, active: false, title: 'Step Into Your Future', desc: 'Walk through exclusive spaces that have the potential to become your next headquarters. Zero friction, zero obligation.' },
                            ].map(({ n, active, title, desc }, i) => (
                                <div key={n}>
                                    <div className="flex items-start gap-5">
                                        <div className={`flex-shrink-0 size-11 rounded-full flex items-center justify-center font-bold shadow-lg ${active ? 'bg-tobacco text-cream shadow-tobacco/30' : 'bg-beige-light text-charcoal-warm border border-sand'}`}>{n}</div>
                                        <div className="pt-1">
                                            <h3 className="font-bold font-serif text-charcoal-warm mb-1 text-lg">{title}</h3>
                                            <p className="text-charcoal-warm/70 text-sm leading-relaxed">{desc}</p>
                                        </div>
                                    </div>
                                    {i < 2 && <div className="ml-5 h-6 border-l-2 border-dashed border-sand mt-2" />}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── CTAs ── */}
                    <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full justify-center">
                        <a href={waLink} target="_blank" rel="noreferrer"
                            className="flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#20bd5a] transition-all text-white text-[10px] font-bold tracking-[0.2em] uppercase shadow-lg">
                            <WaIcon /> Connect on WhatsApp
                        </a>
                        <a href="https://boxofficespace.in" target="_blank" rel="noreferrer"
                            className="flex items-center justify-center gap-2 px-8 py-4 bg-white border border-sand hover:border-tobacco text-charcoal-warm text-[10px] font-bold tracking-[0.2em] uppercase transition-all shadow-md hover:shadow-lg">
                            <span className="material-symbols-outlined text-base">open_in_new</span> Explore Our Portfolio
                        </a>
                    </div>

                    {/* ── Mini FAQ ── */}
                    <div className="mt-14 w-full text-left">
                        <h3 className="text-[10px] font-bold text-tobacco uppercase tracking-[0.2em] text-center mb-6">Commonly Asked</h3>
                        <div className="space-y-4">
                            {FAQ.map(({ q, a }, i) => (
                                <div key={q} className="bg-white border border-sand hover:border-tobacco/50 rounded-xl p-5 transition-all cursor-pointer shadow-sm hover:shadow-md"
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-bold font-serif text-charcoal-warm">{q}</span>
                                        <span className={`material-symbols-outlined text-charcoal-warm/40 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}>expand_more</span>
                                    </div>
                                    {openFaq === i && <p className="mt-3 text-charcoal-warm/70 text-sm leading-relaxed">{a}</p>}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </main>
            <Footer minimal />
        </div>
    )
}
