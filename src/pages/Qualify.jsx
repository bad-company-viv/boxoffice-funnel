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
    { value: 'Managed Office', icon: 'desk', label: 'Managed Office', sub: 'Private, fully serviced office space' },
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
        <div className="bg-[#0B0F19] text-slate-100 font-display min-h-screen flex flex-col">
            <Navbar minimal />
            <main className="flex-grow">
                <section className="relative py-16 px-4 md:px-8 overflow-hidden">
                    <div className="absolute inset-0 bg-grid-sm [background-size:40px_40px] opacity-[0.04] pointer-events-none" />
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-gold/5 rounded-full blur-[100px] pointer-events-none" />
                    <div className="container mx-auto max-w-6xl relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">

                            {/* ── Left column ── */}
                            <div className="lg:col-span-5 flex flex-col gap-7 pt-2">
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 w-fit">
                                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                    <span className="text-xs font-semibold text-primary tracking-wide uppercase">Pune's Workspace Partner</span>
                                </div>
                                <h1 className="text-3xl md:text-4xl font-bold leading-tight text-white">
                                    Let's Craft Your<br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Blockbuster Office</span>
                                </h1>
                                <p className="text-slate-400 text-base leading-relaxed">Answer 4 quick questions. Let's design a workspace that means something, and actively contributes to the growth of your business.</p>

                                {/* Trust cards */}
                                <div className="space-y-4">
                                    {[
                                        { icon: 'bolt', title: 'Spaces With Purpose', sub: 'Offices designed to energize your team and spark true collaboration.' },
                                        { icon: 'trending_up', title: 'Built For Growth', sub: 'Scalable, high-performance environments that adapt as your business expands.' },
                                        { icon: 'center_focus_strong', title: 'Zero Distractions', sub: 'We manage the entire build-out and facility, so you can focus on building your empire.' },
                                    ].map(({ icon, title, sub }) => (
                                        <div key={title} className="flex items-start gap-4 p-4 rounded-xl bg-[#1a2232] border border-[#243047]">
                                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 overflow-hidden">
                                                <span className="material-symbols-outlined text-xl leading-none">{icon}</span>
                                            </div>
                                            <div>
                                                <h3 className="text-sm font-bold text-white mb-0.5">{title}</h3>
                                                <p className="text-xs text-slate-400">{sub}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Social proof */}
                                <div className="flex items-center gap-3">
                                    <div className="flex -space-x-2">
                                        {[['SK', 'primary'], ['MP', 'accent-gold'], ['AR', 'slate']].map(([i, c]) => (
                                            <div key={i} className={`size-9 rounded-full border-2 border-[#0d1117] flex items-center justify-center text-xs font-bold bg-${c}/30 text-${c}`}>{i}</div>
                                        ))}
                                        <div className="size-9 rounded-full bg-[#1a2232] border-2 border-[#0d1117] flex items-center justify-center text-xs text-slate-400">+82</div>
                                    </div>
                                    <p className="text-sm text-slate-400"><span className="text-white font-semibold">85+ companies</span> trust Boxoffice Space</p>
                                </div>
                            </div>

                            {/* ── Right column: Form ── */}
                            <div className="lg:col-span-7">
                                <div className="bg-[#161d2d] rounded-2xl border border-[#243047] shadow-2xl shadow-primary/5 p-6 md:p-8 relative overflow-hidden">

                                    {/* Progress */}
                                    <div className="mb-8">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-xs font-medium text-slate-500">Step {step + 1} of {STEPS.length}</span>
                                            <span className="text-xs font-semibold text-primary">{STEPS[step]}</span>
                                        </div>
                                        <div className="h-2 w-full bg-[#243047] rounded-full overflow-hidden">
                                            <div className="progress-fill h-full bg-primary rounded-full" style={{ width: `${pct}%` }} />
                                        </div>
                                    </div>

                                    <form onSubmit={handleSubmit} noValidate>

                                        {/* ─ Step 1: Team Size ─ */}
                                        {step === 0 && (
                                            <div className="step-slide-in space-y-5">
                                                <div>
                                                    <h2 className="text-xl font-bold text-white mb-1">How large is your team?</h2>
                                                    <p className="text-slate-400 text-sm">Select your current team size so we can find the right square footage.</p>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                                                    {TEAM_SIZES.map(({ value, icon, label }) => (
                                                        <label key={value} className={`group flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${form.teamSize === value ? 'border-primary bg-primary/8' : 'border-[#243047] hover:border-primary hover:bg-primary/5'}`}>
                                                            <div className="flex items-center gap-3">
                                                                <span className={`material-symbols-outlined transition-colors ${form.teamSize === value ? 'text-primary' : 'text-slate-400 group-hover:text-primary'}`}>{icon}</span>
                                                                <span className="font-medium text-slate-200 text-sm">{label}</span>
                                                            </div>
                                                            <input type="radio" name="team_size" value={value} checked={form.teamSize === value}
                                                                onChange={() => setForm(f => ({ ...f, teamSize: value }))}
                                                                className="w-4 h-4" style={{ accentColor: '#144bb8' }} />
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* ─ Step 2: Services ─ */}
                                        {step === 1 && (
                                            <div className="step-slide-in space-y-5">
                                                <div>
                                                    <h2 className="text-xl font-bold text-white mb-1">What type of service do you need?</h2>
                                                    <p className="text-slate-400 text-sm">Select all that apply — we'll tailor your plan accordingly.</p>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
                                                    {SERVICES.map(({ value, icon, label, sub }) => {
                                                        const checked = form.services.includes(value)
                                                        return (
                                                            <label key={value} className="cursor-pointer relative">
                                                                <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggleService(value)} />
                                                                <div className={`p-5 rounded-xl border transition-all h-full flex flex-col items-center text-center gap-3 ${checked ? 'border-primary bg-primary/8' : 'border-[#243047] bg-[#1a2232] hover:bg-[#1f2d48]'}`}>
                                                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${checked ? 'bg-primary text-white' : 'bg-[#243047] text-slate-400'}`}>
                                                                        <span className="material-symbols-outlined text-2xl">{icon}</span>
                                                                    </div>
                                                                    <span className="font-semibold text-white text-sm">{label}</span>
                                                                    <span className="text-xs text-slate-400">{sub}</span>
                                                                </div>
                                                                {checked && (
                                                                    <div className="absolute top-2.5 right-2.5 text-primary">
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
                                                    <h2 className="text-xl font-bold text-white mb-1">Location &amp; Timeline</h2>
                                                    <p className="text-slate-400 text-sm">Where in Pune are you looking, and when do you need to be ready?</p>
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-semibold text-slate-300 mb-2">Preferred Pune Area</label>
                                                    <select value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                                                        className="w-full rounded-xl border border-[#243047] bg-[#1a2232] text-slate-100 px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all">
                                                        <option value="">Select a location...</option>
                                                        {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                                                    </select>
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-semibold text-slate-300 mb-2">When do you need the office?</label>
                                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                                        {TIMELINES.map(t => (
                                                            <label key={t} className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${form.timeline === t ? 'border-primary bg-primary/8' : 'border-[#243047] hover:border-primary'}`}>
                                                                <span className="font-medium text-slate-200 text-sm">{t}</span>
                                                                <input type="radio" name="timeline" value={t} checked={form.timeline === t}
                                                                    onChange={() => setForm(f => ({ ...f, timeline: t }))}
                                                                    className="w-4 h-4" style={{ accentColor: '#144bb8' }} />
                                                            </label>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* ─ Step 4: Contact ─ */}
                                        {step === 3 && (
                                            <div className="step-slide-in space-y-5">
                                                <div>
                                                    <h2 className="text-xl font-bold text-white mb-1">Almost there! Your Details</h2>
                                                    <p className="text-slate-400 text-sm">Our workspace experts will call you within 24 hours with a custom plan.</p>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    {[
                                                        { id: 'name', label: 'Full Name *', placeholder: 'Rahul Mehta', type: 'text', autocomplete: 'name' },
                                                        { id: 'phone', label: 'Mobile Number *', placeholder: '+91 98765 43210', type: 'tel', autocomplete: 'tel' },
                                                        { id: 'company', label: 'Company Name *', placeholder: 'Acme Technologies', type: 'text', autocomplete: 'organization' },
                                                        { id: 'email', label: 'Work Email', placeholder: 'rahul@acme.com', type: 'email', autocomplete: 'email' },
                                                    ].map(({ id, label, placeholder, type, autocomplete }) => (
                                                        <div key={id}>
                                                            <label htmlFor={id} className="block text-xs font-semibold text-slate-400 mb-1.5">{label}</label>
                                                            <input id={id} type={type} placeholder={placeholder} autoComplete={autocomplete}
                                                                value={form[id]} onChange={e => { setForm(f => ({ ...f, [id]: e.target.value })); setErrors(er => ({ ...er, [id]: '' })) }}
                                                                className={`w-full rounded-xl border bg-[#1a2232] text-white px-4 py-3 text-sm outline-none transition-all placeholder:text-slate-500 focus:ring-2 focus:ring-primary ${errors[id] ? 'border-red-500 ring-1 ring-red-400' : 'border-[#243047] focus:border-primary'}`}
                                                            />
                                                            {errors[id] && <p className="text-xs text-red-400 mt-1">{errors[id]}</p>}
                                                        </div>
                                                    ))}
                                                </div>
                                                <p className="text-xs text-slate-500 flex items-center gap-1">
                                                    <span className="material-symbols-outlined text-xs">lock</span>
                                                    Your information is 100% secure and will never be shared.
                                                </p>
                                            </div>
                                        )}

                                        {/* Actions */}
                                        <div className="pt-6 flex items-center justify-between border-t border-[#243047] mt-6">
                                            <button type="button" onClick={handleBack}
                                                className={`flex items-center gap-1 text-slate-400 font-medium text-sm hover:text-white transition-colors ${step === 0 ? 'invisible' : ''}`}>
                                                <span className="material-symbols-outlined text-lg">arrow_back</span> Back
                                            </button>
                                            {step < STEPS.length - 1 ? (
                                                <button type="button" onClick={handleNext}
                                                    className="glow-btn flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-sm tracking-wide transition-all hover:-translate-y-0.5">
                                                    Next Step <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                                </button>
                                            ) : (
                                                <button type="submit"
                                                    className="glow-btn flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-sm tracking-wide transition-all hover:-translate-y-0.5">
                                                    <span className="material-symbols-outlined text-lg">send</span> Get My Free Plan
                                                </button>
                                            )}
                                        </div>
                                    </form>
                                </div>

                                {/* Reassurance strip */}
                                <div className="mt-4 flex flex-wrap justify-center gap-5 text-xs text-slate-500">
                                    {['No spam', 'Reply within 24 hours', '100% free consultation'].map(t => (
                                        <span key={t} className="flex items-center gap-1">
                                            <span className="material-symbols-outlined text-sm text-green-400">check_circle</span>{t}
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
