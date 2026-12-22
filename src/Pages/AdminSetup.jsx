
import { useState } from 'react'
import axios from 'axios'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaBuilding,
  FaGlobeAfrica,
  FaMapMarkerAlt,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaCheck,
  FaArrowRight,
  FaArrowLeft,
  FaGraduationCap,
  FaBookOpen,
  FaShieldAlt,
  FaCloudUploadAlt,
  FaCheckCircle,
  FaExclamationCircle,
  FaRocket,
} from 'react-icons/fa'

const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
).replace(/\/$/, '')

const examOptions = [
  'SSCE',
  'UTME',
  'BECE',
  'School Exam',
  'Post UTME',
  'Others',
]

const bankOptions = [
  {
    value: 'private',
    title: 'Private',
    description: 'Independently owned',
    icon: FaShieldAlt,
  },
  {
    value: 'public',
    title: 'Public',
    description: 'Public institution',
    icon: FaGlobeAfrica,
  },
  {
    value: 'dual',
    title: 'Dual',
    description: 'Public and private',
    icon: FaBuilding,
  },
  {
    value: 'other',
    title: 'Other',
    description: 'Other organization',
    icon: FaGraduationCap,
  },
]

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  bankName: '',
  bankType: '',
  bankDescription: '',
  examTypes: [],
  otherExamTypes: '',
  country: 'Nigeria',
  state: '',
  city: '',
  address: '',
  password: '',
  confirmPassword: '',
}

const steps = [
  { number: 1, title: 'Your account', subtitle: 'Personal details' },
  { number: 2, title: 'Quiz bank', subtitle: 'Organization details' },
  { number: 3, title: 'Examinations', subtitle: 'Choose exam types' },
  { number: 4, title: 'Secure account', subtitle: 'Set your password' },
]

export default function AdminSetup() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(initialForm)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [logoPreview, setLogoPreview] = useState('')

  const update = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }))
    setError('')
  }

  const toggleExam = (exam) => {
    setForm((prev) => ({
      ...prev,
      examTypes: prev.examTypes.includes(exam)
        ? prev.examTypes.filter((item) => item !== exam)
        : [...prev.examTypes, exam],
    }))
    setError('')
  }

  const validateStep = () => {
    if (step === 1) {
      if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim()) {
        setError('Please complete your name, email and phone number.')
        return false
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        setError('Please enter a valid email address.')
        return false
      }
    }

    if (step === 2) {
      if (!form.bankName.trim() || !form.bankType) {
        setError('Enter your quiz bank name and select a bank type.')
        return false
      }
    }

    if (step === 3) {
      if (form.examTypes.length === 0) {
        setError('Select at least one examination type.')
        return false
      }

      if (
        form.examTypes.includes('Others') &&
        !form.otherExamTypes.trim()
      ) {
        setError('Please specify the other examination types.')
        return false
      }
    }

    if (step === 4) {
      if (form.password.length < 8) {
        setError('Your password must contain at least 8 characters.')
        return false
      }

      if (form.password !== form.confirmPassword) {
        setError('Your passwords do not match.')
        return false
      }
    }

    setError('')
    return true
  }

  const nextStep = () => {
    if (validateStep()) {
      setStep((prev) => Math.min(prev + 1, 4))
    }
  }

  const previousStep = () => {
    setError('')
    setStep((prev) => Math.max(prev - 1, 1))
  }

  const handleLogo = (event) => {
    const file = event.target.files?.[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.')
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      setError('Your logo must be smaller than 2 MB.')
      return
    }

    setLogoPreview(URL.createObjectURL(file))
    setError('')
  }


  const [alertBox, setAlertBox] = useState(false);

  const submitForm = async (event) => {
    event.preventDefault()

    if (step !== 4 || !validateStep()) return

    setLoading(true)
    setError('')

    try {
      const payload = {
        fullName: form.fullName.trim(),
        ownerName: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        bankName: form.bankName.trim(),
        bankType: form.bankType,
        bankDescription: form.bankDescription.trim(),
        examTypes: form.examTypes,
        otherExamTypes: form.examTypes.includes('Others')
          ? form.otherExamTypes
              .split(',')
              .map((item) => item.trim())
              .filter(Boolean)
          : [],
        country: form.country.trim(),
        state: form.state.trim(),
        city: form.city.trim(),
        address: form.address.trim(),
        password: form.password,
      }

      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(payload),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          data.message || data.error || 'Unable to create your account.'
        )
      }

      setSuccess(true)
    } catch (err) {
      setError(
        err.message || 'Unable to connect to the server. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#11182D] outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10'

  const labelClass =
    'mb-2 block text-sm font-semibold text-slate-700'

  const iconInputClass =
    'absolute left-4 top-1/2 -translate-y-1/2 text-slate-400'

  if (success) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F6F8FC] px-5 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="w-full max-w-lg rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-xl shadow-indigo-950/5 sm:p-12"
        >
          <img
            src="/images/logo-second.png"
            alt="AssessPeak"
            className="mx-auto mb-8 h-16 max-w-56 object-contain"
          />

          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
            <FaCheckCircle size={42} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[#0B1020]">
            You're all set!
          </h1>

          <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-slate-500">
            Your AssessPeak account registration was successful. You can now
            continue to your account dashboard.
          </p>

          <button
            onClick={() => {
              window.location.href = '/login'
            }}
            className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-indigo-600 px-6 py-4 font-semibold text-white transition hover:bg-indigo-700"
          >
            Continue to login <FaArrowRight />
          </button>
        </motion.div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#F6F8FC] text-[#11182D]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-cyan-200/30 blur-3xl" />
      </div>

      <header className="relative border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="/" className="flex items-center">
            <img
              src="/images/logo-second.png"
              alt="AssessPeak"
              className="h-12 w-auto max-w-52 object-contain"
            />
          </a>

          <div className="hidden items-center gap-2 text-sm text-slate-500 sm:flex">
            <FaShieldAlt className="text-indigo-500" />
            Secure account setup
          </div>

          <a
            href="/admin/login"
            className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
          >
            Sign in
          </a>
        </div>
      </header>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-16">
        <aside className="lg:sticky lg:top-10 lg:self-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700">
              <FaRocket /> Admin onboarding
            </span>

            <h1 className="mt-6 max-w-lg text-4xl font-extrabold leading-tight tracking-tight text-[#0B1020] sm:text-5xl">
              Build your
              <span className="block bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                question bank.
              </span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-7 text-slate-500">
              Set up your AssessPeak workspace and create a central home for
              your examination questions, practice tests and assessments.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: FaBookOpen,
                  title: 'One organized question bank',
                  description: 'Manage questions across multiple exam types.',
                },
                {
                  icon: FaShieldAlt,
                  title: 'Your workspace, your control',
                  description: 'Start with a secure account and clear ownership.',
                },
                {
                  icon: FaGraduationCap,
                  title: 'Built for better assessment',
                  description: 'Prepare for the exams that matter to you.',
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + index * 0.1 }}
                  className="flex items-start gap-4 rounded-2xl border border-white/80 bg-white/70 p-4 shadow-sm shadow-slate-900/[0.02]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <item.icon size={19} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#11182D]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3 text-xs text-slate-400">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-indigo-600 shadow-sm">
                <FaShieldAlt />
              </span>
              Your details are used to create your workspace.
            </div>
          </motion.div>
        </aside>

        <section className="min-w-0">
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl shadow-indigo-950/[0.05]">
            <div className="h-1.5 bg-slate-100">
              <motion.div
                className="h-full bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-400"
                animate={{ width: `${(step / 4) * 100}%` }}
                transition={{ duration: 0.35 }}
              />
            </div>

            <div className="p-5 sm:p-8 lg:p-10">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                  Setup your workspace
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-500">
                  Step {step} of 4
                </span>
              </div>

              <div className="mt-6 grid grid-cols-4 gap-2">
                {steps.map((item) => (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => {
                      if (item.number < step) {
                        setStep(item.number)
                        setError('')
                      }
                    }}
                    className="min-w-0 text-left"
                  >
                    <div
                      className={`mb-2 flex h-1.5 rounded-full transition-colors ${
                        step >= item.number
                          ? 'bg-indigo-600'
                          : 'bg-slate-100'
                      }`}
                    />
                    <span
                      className={`block truncate text-[11px] font-bold sm:text-xs ${
                        step === item.number
                          ? 'text-indigo-700'
                          : 'text-slate-400'
                      }`}
                    >
                      {item.title}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mb-7 mt-8">
                <h2 className="text-2xl font-bold tracking-tight text-[#0B1020] sm:text-3xl">
                  {steps[step - 1].title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {[
                    'Let us know who will manage this quiz bank.',
                    'Give your workspace a name and identity.',
                    'Select the examinations you intend to support.',
                    'Create a strong password to protect your account.',
                  ][step - 1]}
                </p>
              </div>

              <form onSubmit={submitForm}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.2 }}
                  >
                    {step === 1 && (
                      <div className="space-y-5">
                        <div>
                          <label className={labelClass}>Full name *</label>
                          <div className="relative">
                            <FaUser className={iconInputClass} />
                            <input
                              className={`${inputClass} pl-11`}
                              placeholder="e.g. Daniel Betiku"
                              autoComplete="name"
                              value={form.fullName}
                              onChange={(e) =>
                                update('fullName', e.target.value)
                              }
                            />
                          </div>
                        </div>

                        <div>
                          <label className={labelClass}>Email address *</label>
                          <div className="relative">
                            <FaEnvelope className={iconInputClass} />
                            <input
                              type="email"
                              className={`${inputClass} pl-11`}
                              placeholder="you@example.com"
                              autoComplete="email"
                              value={form.email}
                              onChange={(e) =>
                                update('email', e.target.value)
                              }
                            />
                          </div>
                        </div>

                        <div>
                          <label className={labelClass}>Phone number *</label>
                          <div className="relative">
                            <FaPhone className={iconInputClass} />
                            <input
                              type="tel"
                              className={`${inputClass} pl-11`}
                              placeholder="e.g. 08012345678"
                              autoComplete="tel"
                              value={form.phone}
                              onChange={(e) =>
                                update('phone', e.target.value)
                              }
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-5">
                        <div>
                          <label className={labelClass}>
                            Quiz bank name *
                          </label>
                          <div className="relative">
                            <FaBuilding className={iconInputClass} />
                            <input
                              className={`${inputClass} pl-11`}
                              placeholder="e.g. Prime Academic Quiz Bank"
                              value={form.bankName}
                              onChange={(e) =>
                                update('bankName', e.target.value)
                              }
                            />
                          </div>
                        </div>

                        <div>
                          <label className={labelClass}>Bank type *</label>
                          <div className="grid grid-cols-2 gap-3">
                            {bankOptions.map((option) => {
                              const Icon = option.icon
                              const selected = form.bankType === option.value

                              return (
                                <button
                                  key={option.value}
                                  type="button"
                                  onClick={() =>
                                    update('bankType', option.value)
                                  }
                                  className={`relative rounded-2xl border p-4 text-left transition ${
                                    selected
                                      ? 'border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-500/10'
                                      : 'border-slate-200 bg-white hover:border-indigo-200 hover:bg-slate-50'
                                  }`}
                                >
                                  <div className="flex items-center justify-between">
                                    <Icon
                                      className={
                                        selected
                                          ? 'text-indigo-600'
                                          : 'text-slate-400'
                                      }
                                      size={20}
                                    />
                                    {selected && (
                                      <FaCheck className="text-indigo-600" />
                                    )}
                                  </div>
                                  <p className="mt-3 text-sm font-bold">
                                    {option.title}
                                  </p>
                                  <p className="mt-1 text-xs leading-5 text-slate-500">
                                    {option.description}
                                  </p>
                                </button>
                              )
                            })}
                          </div>
                        </div>

                        <div>
                          <label className={labelClass}>
                            About your quiz bank
                          </label>
                          <textarea
                            rows={3}
                            maxLength={500}
                            className={`${inputClass} resize-y`}
                            placeholder="Briefly describe your quiz bank (optional)"
                            value={form.bankDescription}
                            onChange={(e) =>
                              update('bankDescription', e.target.value)
                            }
                          />
                        </div>

                        <div className="rounded-2xl border border-dashed border-slate-300 p-4">
                          <div className="flex items-center gap-4">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-100">
                              {logoPreview ? (
                                <img
                                  src={logoPreview}
                                  alt="Selected quiz bank logo"
                                  className="h-full w-full object-contain"
                                />
                              ) : (
                                <FaCloudUploadAlt
                                  size={23}
                                  className="text-indigo-500"
                                />
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-bold">
                                Organization logo
                              </p>
                              <p className="mt-1 text-xs text-slate-500">
                                PNG, JPG or WebP · Max 2 MB
                              </p>
                            </div>
                            <label className="cursor-pointer rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-indigo-600 transition hover:bg-indigo-50">
                              Browse
                              <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                className="hidden"
                                onChange={handleLogo}
                              />
                            </label>
                          </div>
                          <p className="mt-3 text-xs text-slate-400">
                            Logo upload is a visual preview in this version.
                            Connect file storage to save it permanently.
                          </p>
                        </div>

                        <div>
                          <label className={labelClass}>Country</label>
                          <input
                            className={inputClass}
                            value={form.country}
                            onChange={(e) =>
                              update('country', e.target.value)
                            }
                          />
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label className={labelClass}>State</label>
                            <input
                              className={inputClass}
                              placeholder="State"
                              value={form.state}
                              onChange={(e) =>
                                update('state', e.target.value)
                              }
                            />
                          </div>
                          <div>
                            <label className={labelClass}>City</label>
                            <input
                              className={inputClass}
                              placeholder="City"
                              value={form.city}
                              onChange={(e) =>
                                update('city', e.target.value)
                              }
                            />
                          </div>
                        </div>

                        <div>
                          <label className={labelClass}>
                            Street address
                          </label>
                          <div className="relative">
                            <FaMapMarkerAlt className={iconInputClass} />
                            <input
                              className={`${inputClass} pl-11`}
                              placeholder="Address (optional)"
                              value={form.address}
                              onChange={(e) =>
                                update('address', e.target.value)
                              }
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div>
                        <div className="mb-5 rounded-2xl bg-gradient-to-r from-indigo-50 to-cyan-50 p-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                              <FaGraduationCap size={22} />
                            </div>
                            <div>
                              <p className="text-sm font-bold">
                                What exams will you support?
                              </p>
                              <p className="mt-1 text-xs text-slate-500">
                                Choose one or more examination types.
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                          {examOptions.map((exam) => {
                            const selected = form.examTypes.includes(exam)

                            return (
                              <button
                                key={exam}
                                type="button"
                                onClick={() => toggleExam(exam)}
                                className={`flex min-h-14 items-center justify-between gap-2 rounded-xl border px-3 py-3 text-left text-sm font-semibold transition ${
                                  selected
                                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                                    : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-200'
                                }`}
                              >
                                <span>{exam}</span>
                                <span
                                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                                    selected
                                      ? 'border-indigo-600 bg-indigo-600 text-white'
                                      : 'border-slate-300'
                                  }`}
                                >
                                  {selected && <FaCheck size={10} />}
                                </span>
                              </button>
                            )
                          })}
                        </div>

                        {form.examTypes.includes('Others') && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-5"
                          >
                            <label className={labelClass}>
                              Other examination types *
                            </label>
                            <input
                              className={inputClass}
                              placeholder="e.g. IELTS, SAT, professional exams"
                              value={form.otherExamTypes}
                              onChange={(e) =>
                                update('otherExamTypes', e.target.value)
                              }
                            />
                            <p className="mt-2 text-xs text-slate-400">
                              Separate multiple exam names with commas.
                            </p>
                          </motion.div>
                        )}

                        <div className="mt-6 rounded-xl border border-slate-100 bg-slate-50 p-4">
                          <p className="text-sm font-bold">
                            {form.examTypes.length} exam type
                            {form.examTypes.length === 1 ? '' : 's'} selected
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {form.examTypes.length ? (
                              form.examTypes.map((exam) => (
                                <span
                                  key={exam}
                                  className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-indigo-700 ring-1 ring-indigo-100"
                                >
                                  {exam}
                                </span>
                              ))
                            ) : (
                              <span className="text-xs text-slate-400">
                                Your selections will appear here.
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 4 && (
                      <div className="space-y-5">
                        <div className="rounded-2xl bg-gradient-to-r from-[#0B1020] to-[#202E55] p-5 text-white">
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-cyan-300">
                              <FaLock size={21} />
                            </div>
                            <div>
                              <p className="font-bold">Secure your workspace</p>
                              <p className="mt-1 text-xs leading-5 text-slate-300">
                                Use a strong, unique password.
                              </p>
                            </div>
                          </div>
                        </div>

                        <div>
                          <label className={labelClass}>Password *</label>
                          <div className="relative">
                            <FaLock className={iconInputClass} />
                            <input
                              type={showPassword ? 'text' : 'password'}
                              autoComplete="new-password"
                              className={`${inputClass} pl-11 pr-12`}
                              placeholder="At least 8 characters"
                              value={form.password}
                              onChange={(e) =>
                                update('password', e.target.value)
                              }
                            />
                            <button
                              type="button"
                              aria-label={
                                showPassword ? 'Hide password' : 'Show password'
                              }
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"
                            >
                              {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                          </div>
                          <p className="mt-2 text-xs text-slate-400">
                            Use at least 8 characters. A mixture of letters,
                            numbers and symbols is recommended.
                          </p>
                        </div>

                        <div>
                          <label className={labelClass}>
                            Confirm password *
                          </label>
                          <div className="relative">
                            <FaLock className={iconInputClass} />
                            <input
                              type={showConfirm ? 'text' : 'password'}
                              autoComplete="new-password"
                              className={`${inputClass} pl-11 pr-12`}
                              placeholder="Enter your password again"
                              value={form.confirmPassword}
                              onChange={(e) =>
                                update('confirmPassword', e.target.value)
                              }
                            />
                            <button
                              type="button"
                              aria-label={
                                showConfirm
                                  ? 'Hide password'
                                  : 'Show password'
                              }
                              onClick={() => setShowConfirm(!showConfirm)}
                              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"
                            >
                              {showConfirm ? <FaEyeSlash /> : <FaEye />}
                            </button>
                          </div>
                        </div>

                        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                          <div className="flex items-start gap-3">
                            <FaShieldAlt className="mt-0.5 shrink-0 text-emerald-600" />
                            <p className="text-xs leading-6 text-emerald-800">
                              Your password should be hashed on the server
                              using bcrypt. Never store a plain-text password
                              in the database.
                            </p>
                          </div>
                        </div>

                        <div className="rounded-xl border border-slate-200 p-4">
                          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Account summary
                          </p>
                          <p className="mt-3 break-words font-bold text-[#11182D]">
                            {form.bankName || 'Your quiz bank'}
                          </p>
                          <p className="mt-1 break-all text-sm text-slate-500">
                            {form.email}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {form.examTypes.map((exam) => (
                              <span
                                key={exam}
                                className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700"
                              >
                                {exam}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="alert"
                    className="mt-5 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"
                  >
                    <FaExclamationCircle className="mt-0.5 shrink-0" />
                    <span>{error}</span>
                  </motion.div>
                )}

                <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-100 pt-6">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={previousStep}
                      disabled={loading}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                    >
                      <FaArrowLeft /> Back
                    </button>
                  ) : (
                    <span className="text-xs text-slate-400">
                      * Required fields
                    </span>
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="inline-flex items-center gap-3 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-700"
                    >
                      Continue <FaArrowRight />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:from-indigo-700 hover:to-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:px-6"
                    >
                      {loading ? 'Creating account...' : 'Create account'}
                      {!loading && <FaCheckCircle />}
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          <p className="mt-5 text-center text-xs leading-6 text-slate-400">
            By creating an account, you agree to use AssessPeak responsibly.
            <br />
            © {new Date().getFullYear()} AssessPeak. Assess. Learn. Excel.
          </p>
        </section>
      </div>
    </main>
  )
}