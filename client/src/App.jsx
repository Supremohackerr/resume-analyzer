import { useState } from 'react'
import axios from 'axios'

function App() {
  const [page, setPage] = useState('login')
  const [user, setUser] = useState(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [resume, setResume] = useState(null)
  const [jobDescription, setJobDescription] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [activeSection, setActiveSection] = useState(null)

  const handleRegister = async () => {
    try {
      setAuthError('')
      const res = await axios.post('http://localhost:5000/auth/register', { name, email, password })
      setUser(res.data.user)
      setPage('analyzer')
    } catch (err) {
      setAuthError(err.response?.data?.error || 'Registration failed')
    }
  }

  const handleLogin = async () => {
    try {
      setAuthError('')
      const res = await axios.post('http://localhost:5000/auth/login', { email, password })
      setUser(res.data.user)
      setPage('analyzer')
    } catch (err) {
      setAuthError(err.response?.data?.error || 'Login failed')
    }
  }

  const handleLogout = () => {
    setUser(null)
    setPage('login')
    setResult(null)
    setResume(null)
    setJobDescription('')
  }

  const handleSubmit = async () => {
    if (!resume || !jobDescription) {
      setError('Please upload a resume and enter a job description.')
      return
    }
    setLoading(true)
    setError('')
    setResult(null)
    const formData = new FormData()
    formData.append('resume', resume)
    formData.append('jobDescription', jobDescription)
    try {
      const res = await axios.post('http://localhost:5000/analyze', formData)
      setResult(res.data)
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getScoreColor = (score) => {
    if (score >= 70) return '#16a34a'
    if (score >= 50) return '#d97706'
    return '#dc2626'
  }

  const getScoreLabel = (score) => {
    if (score >= 70) return { text: 'Strong', bg: '#f0fdf4', color: '#16a34a' }
    if (score >= 50) return { text: 'Good Start', bg: '#fffbeb', color: '#d97706' }
    return { text: 'Needs Work', bg: '#fef2f2', color: '#dc2626' }
  }

  const inputStyle = {
    width: '100%',
    padding: '11px 14px',
    marginTop: '6px',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
    fontSize: '14px',
    boxSizing: 'border-box',
    backgroundColor: '#f8fafc',
    outline: 'none',
    color: '#1e293b',
    fontFamily: 'inherit'
  }

  // LOGIN PAGE
  if (page === 'login') {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' }}>
        <div style={{ width: '100%', maxWidth: '400px', backgroundColor: 'white', borderRadius: '20px', padding: '44px 40px', boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}>
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <div style={{ width: '52px', height: '52px', borderRadius: '14px', backgroundColor: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            </div>
            <h2 style={{ color: '#0f172a', fontSize: '22px', fontWeight: '700', margin: '0 0 6px' }}>Sign in to ResumeAI</h2>
            <p style={{ color: '#64748b', fontSize: '14px', margin: '0' }}>Get AI-powered resume feedback</p>
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Email</label>
            <input style={inputStyle} type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div style={{ marginBottom: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Password</label>
            <input style={inputStyle} type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          {authError && (
            <div style={{ margin: '12px 0', padding: '10px 14px', backgroundColor: '#fef2f2', borderRadius: '8px', color: '#dc2626', fontSize: '13px' }}>
              {authError}
            </div>
          )}
          <button onClick={handleLogin} style={{ width: '100%', padding: '12px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '10px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', marginTop: '16px' }}>
            Sign in
          </button>
          <p style={{ textAlign: 'center', marginTop: '20px', color: '#64748b', fontSize: '14px' }}>
            No account?{' '}
            <span style={{ color: '#2563eb', cursor: 'pointer', fontWeight: '600' }} onClick={() => setPage('register')}>Create one free</span>
          </p>
        </div>
      </div>
    )
  }

  // REGISTER PAGE
  if (page === 'register') {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' }}>
        <div style={{ width: '100%', maxWidth: '400px', backgroundColor: 'white', borderRadius: '20px', padding: '44px 40px', boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}>
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <div style={{ width: '52px', height: '52px', borderRadius: '14px', backgroundColor: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <h2 style={{ color: '#0f172a', fontSize: '22px', fontWeight: '700', margin: '0 0 6px' }}>Create your account</h2>
            <p style={{ color: '#64748b', fontSize: '14px', margin: '0' }}>Start analyzing resumes for free</p>
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Full Name</label>
            <input style={inputStyle} type="text" placeholder="Your full name" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Email</label>
            <input style={inputStyle} type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div style={{ marginBottom: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Password</label>
            <input style={inputStyle} type="password" placeholder="Create a password" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          {authError && (
            <div style={{ margin: '12px 0', padding: '10px 14px', backgroundColor: '#fef2f2', borderRadius: '8px', color: '#dc2626', fontSize: '13px' }}>
              {authError}
            </div>
          )}
          <button onClick={handleRegister} style={{ width: '100%', padding: '12px', backgroundColor: '#16a34a', color: 'white', border: 'none', borderRadius: '10px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', marginTop: '16px' }}>
            Create Account
          </button>
          <p style={{ textAlign: 'center', marginTop: '20px', color: '#64748b', fontSize: '14px' }}>
            Already have an account?{' '}
            <span style={{ color: '#2563eb', cursor: 'pointer', fontWeight: '600' }} onClick={() => setPage('login')}>Sign in</span>
          </p>
        </div>
      </div>
    )
  }

  // ANALYZER PAGE
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'white', fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' }}>

      {/* NAVBAR */}
      <div style={{ backgroundColor: 'white', borderBottom: '1px solid #e2e8f0', padding: '0 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '56px', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '28px', height: '28px', backgroundColor: '#2563eb', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            </div>
            <span style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a' }}>ResumeAI</span>
          </div>
          {result && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: '#64748b' }}>
              <span style={{ cursor: 'pointer', color: '#2563eb' }} onClick={() => setResult(null)}>Dashboard</span>
              <span>›</span>
              <span>Resume Review</span>
            </div>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '700', color: '#2563eb' }}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <button onClick={handleLogout} style={{ padding: '6px 14px', backgroundColor: 'transparent', color: '#64748b', border: '1px solid #e2e8f0', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>
            Sign out
          </button>
        </div>
      </div>

      {/* UPLOAD PAGE */}
      {!result && (
        <div style={{ maxWidth: '640px', margin: '60px auto', padding: '0 20px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#0f172a', margin: '0 0 10px' }}>Resume Review</h1>
            <p style={{ color: '#64748b', fontSize: '16px', margin: '0' }}>Upload your resume and get instant AI-powered feedback</p>
          </div>
          <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '32px', marginBottom: '20px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '12px' }}>Upload Resume</label>
            <div style={{ border: '2px dashed #cbd5e1', borderRadius: '10px', padding: '36px 20px', textAlign: 'center', backgroundColor: '#f8fafc' }}>
              <div style={{ width: '44px', height: '44px', backgroundColor: '#eff6ff', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              </div>
              <p style={{ color: '#374151', fontSize: '14px', fontWeight: '600', margin: '0 0 4px' }}>Drop your resume here</p>
              <p style={{ color: '#94a3b8', fontSize: '13px', margin: '0 0 14px' }}>PDF or DOCX supported</p>
              <input type="file" accept=".pdf,.docx" onChange={e => setResume(e.target.files[0])} style={{ fontSize: '13px' }} />
            </div>
            {resume && (
              <div style={{ marginTop: '12px', padding: '10px 14px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span style={{ color: '#16a34a', fontSize: '13px', fontWeight: '500' }}>{resume.name}</span>
              </div>
            )}
          </div>
          <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '32px', marginBottom: '24px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '12px' }}>Job Description</label>
            <textarea rows={6} placeholder="Paste the job description you're applying for..." value={jobDescription} onChange={e => setJobDescription(e.target.value)}
              style={{ width: '100%', padding: '12px 14px', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '14px', boxSizing: 'border-box', backgroundColor: '#f8fafc', resize: 'vertical', outline: 'none', color: '#1e293b', fontFamily: 'inherit', lineHeight: '1.6' }} />
          </div>
          {error && (
            <div style={{ marginBottom: '16px', padding: '12px 16px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', color: '#dc2626', fontSize: '14px' }}>
              {error}
            </div>
          )}
          <button onClick={handleSubmit} disabled={loading} style={{ width: '100%', padding: '14px', backgroundColor: loading ? '#94a3b8' : '#2563eb', color: 'white', border: 'none', borderRadius: '10px', fontSize: '15px', fontWeight: '700', cursor: loading ? 'not-allowed' : 'pointer' }}>
            {loading ? '⏳ Analyzing your resume...' : 'Analyze Resume →'}
          </button>
        </div>
      )}

      {/* RESULTS PAGE */}
      {result && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', minHeight: 'calc(100vh - 56px)', width: '100%' }}>

          {/* LEFT */}
          <div style={{ backgroundColor: '#f8fafc', padding: '32px', borderRight: '1px solid #e2e8f0', overflowY: 'auto' }}>
            <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '32px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', minHeight: '600px' }}>
              <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '16px', marginBottom: '20px' }}>
                <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#0f172a', margin: '0 0 4px' }}>{user?.name}</h2>
                <p style={{ color: '#64748b', fontSize: '13px', margin: '0' }}>Resume: {resume?.name}</p>
              </div>
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ fontSize: '11px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.8px', margin: '0 0 12px' }}>Strengths</h4>
                {result.strengths?.map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '10px' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" style={{ marginTop: '2px', flexShrink: 0 }}><polyline points="20 6 9 17 4 12"/></svg>
                    <span style={{ fontSize: '13px', color: '#475569', lineHeight: '1.5' }}>{s}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ fontSize: '11px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.8px', margin: '0 0 12px' }}>Weaknesses</h4>
                {result.weaknesses?.map((w, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '10px' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" style={{ marginTop: '2px', flexShrink: 0 }}><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                    <span style={{ fontSize: '13px', color: '#475569', lineHeight: '1.5' }}>{w}</span>
                  </div>
                ))}
              </div>
              <div>
                <h4 style={{ fontSize: '11px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.8px', margin: '0 0 12px' }}>Missing Keywords</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {result.missing_keywords?.map((k, i) => (
                    <span key={i} style={{ padding: '4px 10px', backgroundColor: '#fef2f2', color: '#dc2626', borderRadius: '20px', fontSize: '12px', fontWeight: '500', border: '1px solid #fecaca' }}>{k}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div style={{ backgroundColor: 'white', padding: '32px', overflowY: 'auto' }}>
            <h1 style={{ fontSize: '26px', fontWeight: '800', color: '#0f172a', margin: '0 0 24px' }}>Resume Review</h1>

            {/* SCORE */}
            <div style={{ backgroundColor: 'white', borderRadius: '14px', border: '1px solid #e2e8f0', padding: '24px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '24px' }}>
              <div style={{ position: 'relative', width: '90px', height: '90px', flexShrink: 0 }}>
                <svg width="90" height="90" viewBox="0 0 90 90">
                  <circle cx="45" cy="45" r="38" fill="none" stroke="#f1f5f9" strokeWidth="8"/>
                  <circle cx="45" cy="45" r="38" fill="none" stroke={getScoreColor(result.score)} strokeWidth="8"
                    strokeDasharray={`${(result.score / 100) * 239} 239`}
                    strokeLinecap="round" transform="rotate(-90 45 45)"/>
                </svg>
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                  <div style={{ fontSize: '20px', fontWeight: '800', color: '#0f172a', lineHeight: '1' }}>{result.score}</div>
                  <div style={{ fontSize: '11px', color: '#94a3b8' }}>/100</div>
                </div>
              </div>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: '0 0 4px' }}>Your Resume Score</h3>
                <p style={{ color: '#64748b', fontSize: '14px', margin: '0 0 12px' }}>Job Match: {result.match_percentage}%</p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {[
                    { label: 'Strengths', count: result.strengths?.length },
                    { label: 'Weaknesses', count: result.weaknesses?.length },
                    { label: 'Keywords Missing', count: result.missing_keywords?.length }
                  ].map(({ label, count }) => (
                    <span key={label} style={{ padding: '4px 10px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '20px', fontSize: '12px', color: '#475569' }}>
                      {count} {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* SCORE BREAKDOWN */}
            <div style={{ backgroundColor: 'white', borderRadius: '14px', border: '1px solid #e2e8f0', padding: '24px', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', margin: '0 0 16px' }}>Score Breakdown</h3>
              {[
                { label: 'Content', score: Math.round(result.score * 0.9) },
                { label: 'Keywords', score: Math.round(result.match_percentage) },
                { label: 'Structure', score: Math.min(100, Math.round(result.score * 1.1)) },
                { label: 'Skills Match', score: Math.round(result.match_percentage * 0.85) },
              ].map(({ label, score }) => {
                const lbl = getScoreLabel(score)
                return (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #f8fafc', cursor: 'pointer' }}
                    onClick={() => setActiveSection(activeSection === label ? null : label)}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: '#374151', width: '90px' }}>{label}</span>
                      <span style={{ padding: '3px 10px', backgroundColor: lbl.bg, color: lbl.color, borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>{lbl.text}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '700', color: getScoreColor(score) }}>{score}/100</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" style={{ transform: activeSection === label ? 'rotate(180deg)' : 'rotate(0)', transition: '0.2s' }}><polyline points="6 9 12 15 18 9"/></svg>
                    </div>
                  </div>
                )
              })}
              {activeSection && (
                <div style={{ marginTop: '12px', padding: '12px 16px', backgroundColor: '#f8fafc', borderRadius: '8px', fontSize: '13px', color: '#475569', lineHeight: '1.6' }}>
                  {result.suggestions?.[0] || 'Consider improving this area based on the job requirements.'}
                </div>
              )}
            </div>

            {/* ATS SCORE */}
            <div style={{ backgroundColor: 'white', borderRadius: '14px', border: '1px solid #e2e8f0', padding: '24px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '32px', height: '32px', backgroundColor: '#f0fdf4', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', margin: '0' }}>ATS Score</h3>
                </div>
                <div style={{ fontSize: '24px', fontWeight: '800', color: getScoreColor(result.ats_score) }}>
                  {result.ats_score}/100
                </div>
              </div>
              <p style={{ color: '#64748b', fontSize: '13px', margin: '0 0 16px' }}>How well your resume passes through Applicant Tracking Systems</p>
              {result.ats_breakdown && Object.entries(result.ats_breakdown).map(([key, value]) => {
                const labels = {
                  keyword_match: 'Keyword Match',
                  sections_present: 'Sections Present',
                  measurable_achievements: 'Measurable Achievements',
                  job_title_relevance: 'Job Title Relevance'
                }
                return (
                  <div key={key} style={{ marginBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontSize: '12px', fontWeight: '500', color: '#475569' }}>{labels[key]}</span>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: getScoreColor(value) }}>{value}%</span>
                    </div>
                    <div style={{ height: '6px', backgroundColor: '#f1f5f9', borderRadius: '10px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${value}%`, backgroundColor: getScoreColor(value), borderRadius: '10px' }}></div>
                    </div>
                  </div>
                )
              })}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '16px' }}>
                <div style={{ padding: '12px', backgroundColor: '#f0fdf4', borderRadius: '8px' }}>
                  <p style={{ fontSize: '11px', fontWeight: '700', color: '#16a34a', margin: '0 0 8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Sections Found</p>
                  {result.sections_found?.map((s, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                      <span style={{ fontSize: '12px', color: '#16a34a' }}>{s}</span>
                    </div>
                  ))}
                </div>
                <div style={{ padding: '12px', backgroundColor: '#fef2f2', borderRadius: '8px' }}>
                  <p style={{ fontSize: '11px', fontWeight: '700', color: '#dc2626', margin: '0 0 8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Sections Missing</p>
                  {result.sections_missing?.map((s, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                      <span style={{ fontSize: '12px', color: '#dc2626' }}>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* IMPROVEMENT CHECKLIST */}
            <div style={{ backgroundColor: 'white', borderRadius: '14px', border: '1px solid #e2e8f0', padding: '24px', marginBottom: '40px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', margin: '0 0 16px' }}>Resume Improvement Checklist</h3>
              {result.suggestions?.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '10px 0', borderBottom: i < result.suggestions.length - 1 ? '1px solid #f8fafc' : 'none' }}>
                  <div style={{ width: '20px', height: '20px', border: '2px solid #cbd5e1', borderRadius: '4px', flexShrink: 0, marginTop: '1px' }}></div>
                  <span style={{ fontSize: '13px', color: '#475569', lineHeight: '1.6' }}>{s}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}
    </div>
  )
}

export default App