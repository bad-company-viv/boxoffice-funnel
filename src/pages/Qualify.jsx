import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const STEPS = ['Team Details', 'Service Needed', 'Location & Timeline', 'Your Details']

const TEAM_SIZES = [
    { value: '1-10', icon: 'person', label: '1–10 Employees' },
    { value: '11-50', icon: 'groups', label: '11–50 Employees' },
    { value: '51-200', icon: 'domain', label: '51–200 Employees' },
    { value: '200+', icon: 'corporate_fare', label: '200+ Employees' },
]

const SERVICES = [
    { value: 'Lease Office', icon: 'desk', label: 'Lease Furnished Office', sub: 'Private, fully furnished office space' },
    { value: 'Design & Build', icon: 'architecture', label: 'Design & Build', sub: 'Custom interior design & fit-out' },
    { value: 'Commercial Leasing', icon: 'real_estate_agent', label: 'Commercial Leasing', sub: 'Flexible leasing & negotiations' },
]

const LOCATIONS = ['Baner', 'Hinjewadi', 'Viman Nagar', 'Kharadi', 'Aundh', 'Wakad', 'Kalyani Nagar', 'Other / Flexible']
const TIMELINES = ['ASAP', '1–3 Months', '3–6 Months']

export default function Qualify() {
    const navigate = useNavigate()
    const [step, setStep] = useState(0)
    const [form, setForm] = useState({
        teamSize: '', services: [], location: '', timeline: '',
        name: '', phone: '', company: '', email: '',
    })
    const [errors, setErrors] = useState({})

    const pct = ((step + 1) / STEPS.length) * 100

    const toggleService = (v) =>
        setForm(f => ({ ...f, services: f.services.includes(v) ? f.services.filter(s => s !== v) : [...f.services, v] }))

    const validate = () => {
        const e = {}
        if (!form.name.trim()) e.name = 'Required'
        if (!form.phone.trim()) e.phone = 'Required'
        else if (!/^[0-9+\s\-]{7,15}$/.test(form.phone.trim())) e.phone = 'Enter a valid number'
        if (!form.company.trim()) e.company = 'Required'
        setErrors(e)
        return Object.keys(e).length === 0
    }

    const handleNext = () => {
        if (step < STEPS.length - 1) setStep(s => s + 1)
    }
    const handleBack = () => {
        if (step > 0) setStep(s => s - 1)
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        if (!validate()) return
        localStorage.setItem('boxoffice_lead', JSON.stringify({ ...form, submittedAt: new Date().toISOString() }))
        navigate('/thank-you')
    }

    return (
        <div className="bg-cream text-charcoal-warm font-sans min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow">
                <section className="relative py-16 px-4 md:px-8 overflow-hidden">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-beige-light rounded-full blur-[120px] pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sand/20 rounded-full blur-[100px] pointer-events-none" />
                    <div className="container mx-auto max-w-6xl relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">

                            {/* ── Left column ── */}
                            <div className="lg:col-span-5 flex flex-col gap-7 pt-2">
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-tobacco/10 border border-tobacco/20 w-fit">
                                    <span className="w-2 h-2 rounded-full bg-tobacco animate-pulse" />
                                    <span className="text-[10px] font-bold text-tobacco tracking-[0.2em] uppercase">Pune's Workspace Partner</span>
                                </div>
                                <h1 className="text-4xl md:text-5xl font-serif text-charcoal-warm leading-[1.1]">
                                    Let's Craft Your<br />
                                    <span className="text-tobacco serif-italic">Blockbuster Office</span>
                                </h1>
                                <p className="text-charcoal-warm/70 text-lg leading-relaxed">Answer 4 quick questions. Let's design a workspace that means something, and actively contributes to the growth of your business.</p>

                                {/* Trust cards */}
                                <div className="space-y-4">
                                    {[
                                        { icon: 'bolt', title: 'Spaces With Purpose', sub: 'Offices designed to energize your team and spark true collaboration.' },
                                        { icon: 'trending_up', title: 'Built For Growth', sub: 'Scalable, high-performance environments that adapt as your business expands.' },
                                        { icon: 'verified', title: 'Zero Distractions', sub: 'We manage the entire build-out and facility, so you can focus on building your empire.' },
                                    ].map(({ icon, title, sub }) => (
                                        <div key={title} className="flex items-start gap-4 p-5 rounded-sm bg-white border border-sand shadow-sm hover:border-tobacco/30 transition-all">
                                            <div className="w-10 h-10 rounded-full bg-beige-light border border-sand flex items-center justify-center text-tobacco flex-shrink-0">
                                                <span className="material-symbols-outlined text-lg">{icon}</span>
                                            </div>
                                            <div>
                                                <h3 className="text-sm font-bold text-charcoal-warm font-serif mb-1">{title}</h3>
                                                <p className="text-xs text-charcoal-warm/70 leading-relaxed">{sub}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Social proof */}
                                <div className="flex items-center gap-3 mt-4">
                                    <div className="flex -space-x-2">
                                        {['SK', 'MP', 'AR'].map((i) => (
                                            <div key={i} className="size-9 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold bg-beige-light text-tobacco">{i}</div>
                                        ))}
                                        <div className="size-9 rounded-full bg-cream border-2 border-white flex items-center justify-center text-[10px] font-bold text-charcoal-warm/60">+82</div>
                                    </div>
                                    <p className="text-xs text-charcoal-warm/70"><span className="text-charcoal-warm font-bold font-serif">85+ companies</span> trust Boxoffice Space</p>
                                </div>
                            </div>

                            {/* ── Right column: Form ── */}
                            <div className="lg:col-span-7">
                                <div className="bg-white rounded-sm border border-sand shadow-2xl p-6 md:p-10 relative overflow-hidden">
                                    <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-tobacco via-tobacco-dark to-tobacco"></div>

                                    {/* Progress */}
                                    <div className="mb-8 mt-2">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-[10px] font-bold text-charcoal-warm/50 tracking-[0.2em] uppercase">Step {step + 1} of {STEPS.length}</span>
                                            <span className="text-[10px] font-bold text-tobacco tracking-[0.2em] uppercase">{STEPS[step]}</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-sand/30 rounded-full overflow-hidden">
                                            <div className="progress-fill h-full bg-tobacco rounded-full transition-all duration-500 ease-out" style={{ width: `${pct}%` }} />
                                        </div>
                                    </div>

                                    <form onSubmit={handleSubmit} noValidate>

                                        {/* ─ Step 1: Team Size ─ */}
                                        {step === 0 && (
                                            <div className="step-slide-in space-y-6">
                                                <div>
                                                    <h2 className="text-2xl font-serif font-bold text-charcoal-warm mb-2">How large is your team?</h2>
                                                    <p className="text-charcoal-warm/70 text-sm">Select your current team size so we can find the right square footage.</p>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                                                    {TEAM_SIZES.map(({ value, icon, label }) => (
                                                        <label key={value} className={`group flex items-center justify-between p-4 rounded-sm border cursor-pointer transition-all ${form.teamSize === value ? 'border-tobacco bg-tobacco/5' : 'border-sand hover:border-tobacco hover:bg-beige-light'}`}>
                                                            <div className="flex items-center gap-3">
                                                                <span className={`material-symbols-outlined transition-colors ${form.teamSize === value ? 'text-tobacco' : 'text-charcoal-warm/40 group-hover:text-tobacco'}`}>{icon}</span>
                                                                <span className="font-bold text-[13px] uppercase tracking-wider text-charcoal-warm">{label}</span>
                                                            </div>
                                                            <input type="radio" name="team_size" value={value} checked={form.teamSize === value}
                                                                onChange={() => setForm(f => ({ ...f, teamSize: value }))}
                                                                className="w-4 h-4" style={{ accentColor: '#8D6E4A' }} />
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* ─ Step 2: Services ─ */}
                                        {step === 1 && (
                                            <div className="step-slide-in space-y-6">
                                                <div>
                                                    <h2 className="text-2xl font-serif font-bold text-charcoal-warm mb-2">What type of service do you need?</h2>
                                                    <p className="text-charcoal-warm/70 text-sm">Select all that apply — we'll tailor your plan accordingly.</p>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                                                    {SERVICES.map(({ value, icon, label, sub }) => {
                                                        const checked = form.services.includes(value)
                                                        return (
                                                            <label key={value} className="cursor-pointer relative">
                                                                <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggleService(value)} />
                                                                <div className={`p-5 rounded-sm border transition-all h-full flex flex-col items-center text-center gap-3 ${checked ? 'border-tobacco bg-tobacco/5' : 'border-sand bg-cream/30 hover:bg-beige-light hover:border-tobacco'}`}>
                                                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${checked ? 'bg-tobacco text-white' : 'bg-white border text-charcoal-warm/50'}`}>
                                                                        <span className="material-symbols-outlined text-2xl">{icon}</span>
                                                                    </div>
                                                                    <span className="font-bold text-charcoal-warm text-[13px] uppercase tracking-wider">{label}</span>
                                                                    <span className="text-xs text-charcoal-warm/60 leading-relaxed font-medium">{sub}</span>
                                                                </div>
                                                                {checked && (
                                                                    <div className="absolute top-2.5 right-2.5 text-tobacco">
                                                                        <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                                                                    </div>
                                                                )}
                                                            </label>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        )}

                                        {/* ─ Step 3: Location & Timeline ─ */}
                                        {step === 2 && (
                                            <div className="step-slide-in space-y-6">
                                                <div>
                                                    <h2 className="text-2xl font-serif font-bold text-charcoal-warm mb-2">Location &amp; Timeline</h2>
                                                    <p className="text-charcoal-warm/70 text-sm">Where in Pune are you looking, and when do you need to be ready?</p>
                                                </div>
                                                <div className="mt-4">
                                                    <label className="block text-[10px] font-bold text-charcoal-warm/60 uppercase tracking-[0.2em] mb-2">Preferred Pune Area</label>
                                                    <select value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                                                        className="w-full rounded-sm border border-sand bg-cream/50 text-charcoal-warm px-4 py-3.5 text-sm focus:ring-1 focus:ring-tobacco focus:border-tobacco outline-none transition-all appearance-none cursor-pointer">
                                                        <option value="">Select a location...</option>
                                                        {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                                                    </select>
                                                </div>
                                                <div className="mt-6">
                                                    <label className="block text-[10px] font-bold text-charcoal-warm/60 uppercase tracking-[0.2em] mb-2">When do you need the office?</label>
                                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                                        {TIMELINES.map(t => (
                                                            <label key={t} className={`flex items-center justify-between p-4 rounded-sm border cursor-pointer transition-all ${form.timeline === t ? 'border-tobacco bg-tobacco/5' : 'border-sand hover:border-tobacco hover:bg-beige-light'}`}>
                                                                <span className="font-bold text-[13px] uppercase tracking-wider text-charcoal-warm">{t}</span>
                                                                <input type="radio" name="timeline" value={t} checked={form.timeline === t}
                                                                    onChange={() => setForm(f => ({ ...f, timeline: t }))}
                                                                    className="w-4 h-4" style={{ accentColor: '#8D6E4A' }} />
                                                            </label>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* ─ Step 4: Contact ─ */}
                                        {step === 3 && (
                                            <div className="step-slide-in space-y-6">
                                                <div>
                                                    <h2 className="text-2xl font-serif font-bold text-charcoal-warm mb-2">Almost there! Your Details</h2>
                                                    <p className="text-charcoal-warm/70 text-sm">Our workspace experts will call you within 24 hours with a custom plan.</p>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                                                    {[
                                                        { id: 'name', label: 'Full Name *', placeholder: 'Rahul Mehta', type: 'text', autocomplete: 'name' },
                                                        { id: 'phone', label: 'Mobile Number *', placeholder: '+91 98765 43210', type: 'tel', autocomplete: 'tel' },
                                                        { id: 'company', label: 'Company Name *', placeholder: 'Acme Technologies', type: 'text', autocomplete: 'organization' },
                                                        { id: 'email', label: 'Work Email', placeholder: 'rahul@acme.com', type: 'email', autocomplete: 'email' },
                                                    ].map(({ id, label, placeholder, type, autocomplete }) => (
                                                        <div key={id}>
                                                            <label htmlFor={id} className="block text-[10px] font-bold text-charcoal-warm/60 uppercase tracking-[0.2em] mb-1.5 pl-1">{label}</label>
                                                            <input id={id} type={type} placeholder={placeholder} autoComplete={autocomplete}
                                                                value={form[id]} onChange={e => { setForm(f => ({ ...f, [id]: e.target.value })); setErrors(er => ({ ...er, [id]: '' })) }}
                                                                className={`w-full rounded-sm border bg-cream/50 text-charcoal-warm px-4 py-3.5 text-sm outline-none transition-all placeholder-charcoal-warm/30 focus:ring-1 focus:ring-tobacco ${errors[id] ? 'border-red-500 ring-1 ring-red-400' : 'border-sand focus:border-tobacco'}`}
                                                            />
                                                            {errors[id] && <p className="text-[10px] uppercase font-bold tracking-wider text-red-500 mt-1.5 pl-1">{errors[id]}</p>}
                                                        </div>
                                                    ))}
                                                </div>
                                                <p className="text-[10px] uppercase tracking-widest font-bold text-charcoal-warm/40 flex items-center gap-1.5 mt-2">
                                                    <span className="material-symbols-outlined text-sm">lock</span>
                                                    Your information is 100% secure and will never be shared.
                                                </p>
                                            </div>
                                        )}

                                        {/* Actions */}
                                        <div className="pt-8 flex items-center justify-between border-t border-sand mt-8">
                                            <button type="button" onClick={handleBack}
                                                className={`flex items-center gap-1.5 text-charcoal-warm/50 font-bold text-[10px] uppercase tracking-widest hover:text-tobacco transition-colors ${step === 0 ? 'invisible' : ''}`}>
                                                <span className="material-symbols-outlined text-sm">arrow_back</span> Back
                                            </button>
                                            {step < STEPS.length - 1 ? (
                                                <button type="button" onClick={handleNext}
                                                    className="flex items-center gap-2 bg-tobacco hover:bg-tobacco-dark text-cream px-8 py-3.5 rounded-sm font-bold text-[10px] uppercase tracking-[0.2em] shadow-lg transition-all hover:-translate-y-0.5">
                                                    Next Step <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                                </button>
                                            ) : (
                                                <button type="submit"
                                                    className="flex items-center gap-2 bg-tobacco hover:bg-tobacco-dark text-cream px-8 py-3.5 rounded-sm font-bold text-[10px] uppercase tracking-[0.2em] shadow-lg transition-all hover:-translate-y-0.5">
                                                    <span className="material-symbols-outlined text-sm">send</span> Get My Free Plan
                                                </button>
                                            )}
                                        </div>
                                    </form>
                                </div>

                                {/* Reassurance strip */}
                                <div className="mt-6 flex flex-wrap justify-center gap-6 text-[11px] font-bold uppercase tracking-wider text-charcoal-warm/50">
                                    {['No spam', 'Reply within 24 hours', '100% free consultation'].map(t => (
                                        <span key={t} className="flex items-center gap-1.5">
                                            <span className="material-symbols-outlined text-[14px] text-tobacco">check_circle</span>{t}
                                        </span>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </section>
            </main>
            <Footer minimal />
        </div>
    )
}
