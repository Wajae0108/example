import { useState, useEffect, useRef } from 'react'
import './index.css'

/* ========== TOAST SYSTEM ========== */
let toastId = 0
function useToast() {
  const [toasts, setToasts] = useState([])
  const show = (title, msg, icon = '✅') => {
    const id = ++toastId
    setToasts(t => [...t, { id, title, msg, icon }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3400)
  }
  return { toasts, show }
}

/* ========== DEMOS ========== */

// 1
function Demo1() {
  return <button className="btn-primary">✨ 지금 시작하기</button>
}

// 2
function Demo2() {
  return <button className="btn-ghost">💡 자세히 보기</button>
}

// 3
function Demo3() {
  return <button className="btn-glass">🪟 글래스 버튼</button>
}

// 4
function Demo4() {
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const click = () => {
    if (loading || done) return
    setLoading(true)
    setTimeout(() => { setLoading(false); setDone(true); setTimeout(() => setDone(false), 2000) }, 1800)
  }
  return (
    <button className="btn-loading" onClick={click} style={{ minWidth: 140 }}>
      {loading && <span className="spinner" />}
      {loading ? '처리 중...' : done ? '✅ 완료!' : '📤 파일 업로드'}
    </button>
  )
}

// 5
function Demo5() {
  const [on, setOn] = useState(false)
  return (
    <div className="toggle-wrap">
      <button className={`toggle ${on ? 'on' : ''}`} onClick={() => setOn(!on)}>
        <span className="toggle-thumb" />
      </button>
      <span className="toggle-label">{on ? '🔔 알림 켜짐' : '🔕 알림 꺼짐'}</span>
    </div>
  )
}

// 6
function Demo6() {
  const [checked, setChecked] = useState(false)
  return (
    <div className={`custom-cb ${checked ? 'checked' : ''}`} onClick={() => setChecked(!checked)}>
      <div className="cb-box">
        <svg width="13" height="10" viewBox="0 0 13 10" fill="none">
          <path className="cb-check" d="M1.5 5L5 8.5L11.5 1.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="100" strokeDashoffset={checked ? 0 : 100} style={{ transition: 'stroke-dashoffset 0.3s' }} />
        </svg>
      </div>
      <span className="cb-label">{checked ? '✅ 이용약관 동의함' : '이용약관에 동의합니다'}</span>
    </div>
  )
}

// 7
function Demo7() {
  const [sel, setSel] = useState('B')
  const opts = [{ v: 'A', l: '기본 플랜' }, { v: 'B', l: '프로 플랜' }, { v: 'C', l: '엔터프라이즈' }]
  return (
    <div className="radio-group">
      {opts.map(o => (
        <div key={o.v} className={`custom-radio ${sel === o.v ? 'selected' : ''}`} onClick={() => setSel(o.v)}>
          <div className="radio-circle" />
          <span className="radio-label">{o.l}</span>
        </div>
      ))}
    </div>
  )
}

// 8
function Demo8() {
  const [val, setVal] = useState(60)
  return (
    <div className="range-wrap">
      <div className="range-val">{val}%</div>
      <input type="range" className="custom-range" min={0} max={100} value={val}
        style={{ '--val': val + '%' }}
        onChange={e => setVal(+e.target.value)} />
    </div>
  )
}

// 9
function Demo9() {
  const [open, setOpen] = useState(false)
  const ref = useRef()
  useEffect(() => { if (open) ref.current?.focus() }, [open])
  return (
    <div className="search-wrap">
      <button className="search-icon-btn" onClick={() => setOpen(!open)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      </button>
      <input ref={ref} className={`search-input-expand ${open ? 'open' : ''}`} placeholder="검색어를 입력하세요..."
        onBlur={() => setOpen(false)} style={{ fontFamily: 'var(--font-body)' }} />
    </div>
  )
}

// 10
function Demo10() {
  const [val, setVal] = useState('')
  return (
    <div className="float-wrap">
      <input className="float-input" value={val} onChange={e => setVal(e.target.value)} placeholder=" " id="float-email" />
      <label className="float-label" htmlFor="float-email">📧 이메일 주소</label>
      <span className="float-line" />
    </div>
  )
}

// 11
function Demo11() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <div className="status-badge"><span className="pulse-dot" />LIVE 방송 중</div>
      <div className="status-badge" style={{ background: 'rgba(59,130,246,0.12)', borderColor: 'rgba(59,130,246,0.3)', color: '#3b82f6' }}>
        <span className="pulse-dot" style={{ background: '#3b82f6' }} />온라인
      </div>
    </div>
  )
}

// 12
function Demo12() {
  const [count, setCount] = useState(3)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <div className="bell-wrap" onClick={() => setCount(0)}>
        <span className="bell-icon">🔔</span>
        {count > 0 && <div className="bell-badge">{count}</div>}
      </div>
      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>아이콘 위에 마우스를 올려보세요</span>
    </div>
  )
}

// 13
function Demo13() {
  return (
    <div style={{ display: 'flex', gap: 20 }}>
      {[
        { icon: '❓', tip: '도움말을 클릭하세요' },
        { icon: '⚙️', tip: '설정 페이지로 이동' },
        { icon: '🔗', tip: '링크를 복사합니다' },
      ].map((t, i) => (
        <div key={i} className="tooltip-wrap">
          <button className="tooltip-trigger">{t.icon}</button>
          <div className="tooltip-box">{t.tip}</div>
        </div>
      ))}
    </div>
  )
}

// 14
function Demo14() {
  const [prog, setProg] = useState(72)
  return (
    <div className="progress-bar-wrap" style={{ width: '100%' }}>
      <div className="progress-label"><span>업로드 진행률</span><span style={{ color: 'var(--accent-2)' }}>{prog}%</span></div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: prog + '%' }} />
      </div>
    </div>
  )
}

// 15
function Demo15() {
  const [pct] = useState(78)
  const r = 42, circ = 2 * Math.PI * r
  const offset = circ * (1 - pct / 100)
  return (
    <div className="ring-wrap">
      <svg width="110" height="110" className="ring-svg">
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <circle className="ring-track" cx="55" cy="55" r={r} strokeWidth="10" />
        <circle className="ring-fill" cx="55" cy="55" r={r} strokeWidth="10"
          strokeDasharray={circ} strokeDashoffset={offset} />
      </svg>
      <div className="ring-text">
        <span className="ring-pct">{pct}%</span>
        <span className="ring-sub">완료</span>
      </div>
    </div>
  )
}

// 16
function Demo16() {
  const [open, setOpen] = useState(false)
  return (
    <div className="accordion-item" style={{ width: '100%' }} onClick={() => setOpen(!open)}>
      <div className={`accordion-item ${open ? 'open' : ''}`} style={{ width: '100%', border: 'none' }}>
        <div className="accordion-header">
          <span className="accordion-question">환불은 어떻게 하나요?</span>
          <span className="accordion-chevron">⌄</span>
        </div>
        <div className="accordion-body">
          <div className="accordion-content">구매 후 7일 이내에 고객센터로 문의하시면 전액 환불이 가능합니다. 단, 콘텐츠를 50% 이상 소비한 경우에는 환불이 제한될 수 있습니다.</div>
        </div>
      </div>
    </div>
  )
}

// 17
function Demo17() {
  const avatars = [
    { bg: 'var(--grad-main)', label: '김', title: '김지현' },
    { bg: 'var(--grad-cool)', label: '이', title: '이민준' },
    { bg: 'var(--grad-warm)', label: '박', title: '박서연' },
    { bg: 'var(--grad-green)', label: '최', title: '최우석' },
  ]
  return (
    <div title="팀 멤버" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <div className="avatar-group">
        {avatars.map((a, i) => (
          <div key={i} className="avatar" style={{ background: a.bg }} title={a.title}>{a.label}</div>
        ))}
        <div className="avatar avatar-more">+8</div>
      </div>
      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>12명의 팀원</span>
    </div>
  )
}

// 18
function Demo18() {
  const [n, setN] = useState(0)
  useEffect(() => {
    let start = 0
    const target = 48291
    const step = Math.ceil(target / 60)
    const t = setInterval(() => {
      start = Math.min(start + step, target)
      setN(start)
      if (start >= target) clearInterval(t)
    }, 16)
    return () => clearInterval(t)
  }, [])
  return (
    <div style={{ textAlign: 'center' }}>
      <div className="metric-val">{n.toLocaleString()}</div>
      <div className="metric-label">📈 누적 사용자 수</div>
    </div>
  )
}

// 19
function Demo19() {
  const [tags, setTags] = useState(['React', 'TypeScript', 'Vite', 'CSS'])
  return (
    <div className="tags-wrap">
      {tags.map(t => (
        <div key={t} className="tag">
          {t}
          <span className="tag-remove" onClick={() => setTags(ts => ts.filter(x => x !== t))}>×</span>
        </div>
      ))}
    </div>
  )
}

// 20
function Demo20() {
  return (
    <div className="skeleton-card" style={{ width: '100%' }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
        <div className="skeleton-avatar" />
        <div style={{ flex: 1 }}>
          <div className="skeleton-line medium" />
          <div className="skeleton-line short" style={{ marginBottom: 0 }} />
        </div>
      </div>
      <div className="skeleton-line" />
      <div className="skeleton-line medium" />
      <div className="skeleton-line short" style={{ marginBottom: 0 }} />
    </div>
  )
}

// 21
function Demo21() {
  return (
    <div className="lift-card" style={{ width: '100%', maxWidth: 260 }}>
      <div className="lift-card-icon">🚀</div>
      <div className="lift-card-title">빠른 배포</div>
      <div className="lift-card-body">클릭 한 번으로 프로덕션 환경에 자동 배포됩니다. CI/CD 파이프라인 포함.</div>
    </div>
  )
}

// 22
function Demo22() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <div className="flip-scene">
        <div className="flip-inner">
          <div className="flip-face flip-front"><span>🃏</span><p>마우스를<br />올려보세요</p></div>
          <div className="flip-face flip-back"><span>🎉</span><p>이면에는<br />이런 내용이!</p></div>
        </div>
      </div>
      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>호버 시 뒤집힘</span>
    </div>
  )
}

// 23
function Demo23() {
  const colors = ['linear-gradient(135deg,#7c3aed,#ec4899)', 'linear-gradient(135deg,#3b82f6,#06b6d4)', 'linear-gradient(135deg,#f59e0b,#ef4444)']
  const emojis = ['🌄', '🏙️', '🌊']
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
      {colors.map((c, i) => (
        <div key={i} className="gallery-item" style={{ width: 90, height: 70 }}>
          <div className="gallery-img" style={{ background: c, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, transition: 'transform 0.4s' }} />
          <div className="gallery-overlay">{emojis[i]}</div>
        </div>
      ))}
    </div>
  )
}

// 24
function Demo24({ showToast }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button className="btn-primary" onClick={() => setOpen(true)}>🪟 모달 열기</button>
      {open && (
        <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && setOpen(false)}>
          <div className="modal-box">
            <div className="modal-title">🗑️ 정말 삭제할까요?</div>
            <div className="modal-body">이 작업은 되돌릴 수 없습니다. 선택한 파일 3개가 영구적으로 삭제됩니다.</div>
            <div className="modal-actions">
              <button className="btn-ghost" style={{ padding: '8px 20px', fontSize: 14 }} onClick={() => setOpen(false)}>취소</button>
              <button className="btn-primary" style={{ padding: '8px 20px', fontSize: 14 }} onClick={() => { setOpen(false); showToast('삭제 완료', '파일이 삭제되었습니다', '🗑️') }}>삭제하기</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

// 25
function Demo25() {
  const [open, setOpen] = useState(false)
  const items = [{ icon: '👤', label: '프로필 보기' }, { icon: '⚙️', label: '설정' }, { icon: '📊', label: '대시보드' }, { icon: '🚪', label: '로그아웃' }]
  return (
    <div className="dropdown-wrap">
      <button className="btn-glass" onClick={() => setOpen(!open)} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        👤 내 계정 <span style={{ fontSize: 12 }}>{open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <div className="dropdown-menu">
          {items.map((it, i) => (
            <div key={i} className="dropdown-item" onClick={() => setOpen(false)}>
              <span>{it.icon}</span>{it.label}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// 26
function Demo26() {
  const [active, setActive] = useState(0)
  const tabs = ['홈', '프로젝트', '팀', '설정']
  const btnRefs = useRef([])
  const [indicStyle, setIndicStyle] = useState({ left: 0, width: 0 })
  useEffect(() => {
    const el = btnRefs.current[active]
    if (el) setIndicStyle({ left: el.offsetLeft, width: el.offsetWidth })
  }, [active])
  return (
    <div className="tabs-wrap" style={{ position: 'relative' }}>
      <div className="tab-indicator" style={{ left: indicStyle.left, width: indicStyle.width }} />
      {tabs.map((t, i) => (
        <button key={i} ref={el => btnRefs.current[i] = el} className={`tab-btn ${active === i ? 'active' : ''}`} onClick={() => setActive(i)}>{t}</button>
      ))}
    </div>
  )
}

// 27
function Demo27() {
  const crumbs = ['홈', '제품', '노트북', 'MacBook Pro']
  return (
    <div className="breadcrumb">
      {crumbs.map((c, i) => (
        <span key={i} style={{ display: 'flex', alignItems: 'center' }}>
          <span className={`bc-item ${i === crumbs.length - 1 ? 'current' : ''}`}>{c}</span>
          {i < crumbs.length - 1 && <span className="bc-sep">›</span>}
        </span>
      ))}
    </div>
  )
}

// 28
function Demo28() {
  const [page, setPage] = useState(3)
  return (
    <div className="pagination">
      <button className="page-btn" onClick={() => setPage(p => Math.max(1, p - 1))}>‹</button>
      {[1, 2, 3, 4, 5].map(n => (
        <button key={n} className={`page-btn ${page === n ? 'active' : ''}`} onClick={() => setPage(n)}>{n}</button>
      ))}
      <button className="page-btn" onClick={() => setPage(p => Math.min(5, p + 1))}>›</button>
    </div>
  )
}

// 29
function Demo29() {
  const [step, setStep] = useState(2)
  const steps = ['정보 입력', '결제', '확인', '완료']
  return (
    <div style={{ width: '100%' }}>
      <div className="stepper">
        {steps.map((s, i) => (
          <span key={i} style={{ display: 'flex', alignItems: 'center', flex: i < steps.length - 1 ? '1' : 'none' }}>
            <div className={`step-dot ${i < step ? 'done' : i === step ? 'current' : ''}`} onClick={() => setStep(i)}>{i < step ? '✓' : i + 1}</div>
            {i < steps.length - 1 && <div className="step-line"><div className="step-line-fill" style={{ width: i < step ? '100%' : '0%' }} /></div>}
          </span>
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: 12, fontSize: 13, color: 'var(--text-secondary)' }}>현재: {steps[step]}</div>
    </div>
  )
}

// 30
function Demo30() {
  const apps = [
    { bg: 'var(--grad-main)', icon: '🎵', label: '뮤직' },
    { bg: 'var(--grad-cool)', icon: '📸', label: '사진' },
    { bg: 'linear-gradient(135deg,#f59e0b,#ef4444)', icon: '🏠', label: '홈' },
    { bg: 'var(--grad-green)', icon: '💬', label: '메시지' },
    { bg: 'linear-gradient(135deg,#6366f1,#8b5cf6)', icon: '📅', label: '캘린더' },
  ]
  return (
    <div className="dock">
      {apps.map((a, i) => (
        <div key={i} className="dock-item">
          <div className="dock-icon" style={{ background: a.bg }}>{a.icon}</div>
          <span className="dock-label">{a.label}</span>
        </div>
      ))}
    </div>
  )
}

// 31
function Demo31({ showToast }) {
  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
      <button className="btn-primary" style={{ fontSize: 13, padding: '10px 20px' }} onClick={() => showToast('저장 완료!', '변경사항이 저장되었습니다', '✅')}>✅ 성공</button>
      <button className="btn-ghost" style={{ fontSize: 13, padding: '10px 20px' }} onClick={() => showToast('주의', '저장 공간이 부족합니다', '⚠️')}>⚠️ 경고</button>
    </div>
  )
}

// 32
function Demo32() {
  const [hover, setHover] = useState(-1)
  const [rating, setRating] = useState(3)
  return (
    <div style={{ textAlign: 'center' }}>
      <div className="stars">
        {[1, 2, 3, 4, 5].map(s => (
          <span key={s} className={`star ${s <= (hover > -1 ? hover : rating) ? 'active' : ''} ${s <= hover ? 'hover' : ''}`}
            onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(-1)} onClick={() => setRating(s)}>⭐</span>
        ))}
      </div>
      <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 8 }}>{rating}점 / 5점</div>
    </div>
  )
}

// 33
function Demo33() {
  const [drag, setDrag] = useState(false)
  const [file, setFile] = useState(null)
  return (
    <div className={`dropzone ${drag ? 'drag-over' : ''}`} style={{ width: '100%' }}
      onDragOver={e => { e.preventDefault(); setDrag(true) }}
      onDragLeave={() => setDrag(false)}
      onDrop={e => { e.preventDefault(); setDrag(false); setFile(e.dataTransfer.files[0]?.name || '파일') }}
    >
      <div className="dropzone-icon">{file ? '📄' : '📂'}</div>
      <div className="dropzone-text">{file ? `${file} 업로드됨!` : '파일을 여기에 드래그하세요'}</div>
      <div className="dropzone-sub">{file ? '' : 'JPG, PNG, PDF · 최대 10MB'}</div>
    </div>
  )
}

// 34
function Demo34() {
  const [sel, setSel] = useState(15)
  const [month, setMonth] = useState(new Date(2025, 2, 1))
  const year = month.getFullYear(), m = month.getMonth()
  const firstDay = new Date(year, m, 1).getDay()
  const daysInMonth = new Date(year, m + 1, 0).getDate()
  const names = ['일', '월', '화', '수', '목', '금', '토']
  const months = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월']
  const cells = Array(firstDay).fill(null).concat(Array.from({ length: daysInMonth }, (_, i) => i + 1))
  return (
    <div className="mini-calendar" style={{ maxWidth: 260 }}>
      <div className="cal-header">
        <button className="cal-nav" onClick={() => setMonth(new Date(year, m - 1, 1))}>‹</button>
        <span className="cal-month">{year}년 {months[m]}</span>
        <button className="cal-nav" onClick={() => setMonth(new Date(year, m + 1, 1))}>›</button>
      </div>
      <div className="cal-grid">
        {names.map(d => <div key={d} className="cal-dow">{d}</div>)}
        {cells.map((d, i) => (
          <div key={i} className={`cal-day ${d === sel ? 'selected' : ''}`} onClick={() => d && setSel(d)}>
            {d || ''}
          </div>
        ))}
      </div>
    </div>
  )
}

// 35
function Demo35() {
  const [vol, setVol] = useState(70)
  const icon = vol === 0 ? '🔇' : vol < 40 ? '🔉' : '🔊'
  return (
    <div className="volume-wrap" style={{ width: '100%', maxWidth: 220 }}>
      <span className="vol-icon" onClick={() => setVol(v => v > 0 ? 0 : 70)}>{icon}</span>
      <input type="range" className="custom-range" min={0} max={100} value={vol}
        style={{ '--val': vol + '%', flex: 1 }} onChange={e => setVol(+e.target.value)} />
      <span style={{ fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', minWidth: 30, textAlign: 'right' }}>{vol}</span>
    </div>
  )
}

// 36
function Demo36() {
  const [playing, setPlaying] = useState(false)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <button className="play-btn" onClick={() => setPlaying(!playing)}>
        <svg className="play-icon" viewBox="0 0 24 24" fill="white">
          {playing
            ? <><rect x="6" y="4" width="4" height="16" rx="1.5" /><rect x="14" y="4" width="4" height="16" rx="1.5" /></>
            : <path d="M5 3l14 9-14 9V3z" />}
        </svg>
      </button>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', width: 200 }}>
        <span style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>1:24</span>
        <div style={{ flex: 1, height: 4, background: '#2a2a3a', borderRadius: 100, position: 'relative' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: playing ? '40%' : '25%', height: '100%', background: 'var(--grad-main)', borderRadius: 100, transition: 'width 0.5s' }} />
        </div>
        <span style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>3:52</span>
      </div>
      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{playing ? '▶️ 재생 중' : '⏸ 일시정지'}</span>
    </div>
  )
}

// 37
function Demo37() {
  const [copied, setCopied] = useState(false)
  const code = `const greet = (name) => {
  return \`안녕하세요, \${name}!\`;
};`
  const handleCopy = () => {
    navigator.clipboard.writeText(code).catch(() => { })
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="code-box" style={{ width: '100%' }}>
      <div className="code-header">
        <span className="code-lang">javascript</span>
        <button className={`copy-btn ${copied ? 'copied' : ''}`} onClick={handleCopy}>{copied ? '✓ 복사됨' : '복사'}</button>
      </div>
      <div className="code-content">
        <span className="code-keyword">const </span>
        <span className="code-func">greet</span> = (<span className="code-num">name</span>) =&gt; {'{'}<br />
        &nbsp;&nbsp;<span className="code-keyword">return </span>
        <span className="code-str">`안녕하세요, ${'${name}'}!`</span>;<br />
        {'}'};
      </div>
    </div>
  )
}

// 38
function Demo38() {
  return (
    <div className="pricing-grid">
      {[
        { plan: 'FREE', price: '₩0', per: '/월', feat: '기본 기능' },
        { plan: 'PRO', price: '₩9,900', per: '/월', feat: '모든 기능', featured: true },
        { plan: 'TEAM', price: '₩29,900', per: '/월', feat: '팀 협업' },
      ].map((p, i) => (
        <div key={i} className={`pricing-card ${p.featured ? 'featured' : ''}`}>
          <div className="pricing-plan">{p.plan}</div>
          <div className="pricing-price">{p.price}</div>
          <div className="pricing-per">{p.per}</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>{p.feat}</div>
        </div>
      ))}
    </div>
  )
}

// 39
function Demo39() {
  const events = [
    { time: '09:00', title: '팀 미팅', body: '주간 스프린트 계획', color: '#7c3aed', done: true },
    { time: '11:30', title: '코드 리뷰', body: 'PR #42 검토', color: '#3b82f6', done: true },
    { time: '14:00', title: '디자인 발표', body: '신규 UI 시안 공유', color: '#ec4899', done: false },
  ]
  return (
    <div className="timeline" style={{ width: '100%' }}>
      {events.map((e, i) => (
        <div key={i} className="timeline-item">
          <div className="tl-connector">
            <div className="tl-dot" style={{ background: e.done ? e.color : '#2a2a3a', border: `2px solid ${e.color}` }} />
            {i < events.length - 1 && <div className="tl-line" style={{ background: `linear-gradient(${e.color}, ${events[i+1].color}40)` }} />}
          </div>
          <div className="tl-content">
            <div className="tl-time">{e.time}</div>
            <div className="tl-title" style={{ color: e.done ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{e.title}</div>
            <div className="tl-body">{e.body}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

// 40
function Demo40() {
  const [cur, setCur] = useState(0)
  const slides = [
    { label: '🎨 디자인 시스템', bg: 'var(--grad-main)' },
    { label: '⚡ 성능 최적화', bg: 'var(--grad-cool)' },
    { label: '📱 반응형 레이아웃', bg: 'var(--grad-warm)' },
    { label: '🌙 다크모드 지원', bg: 'var(--grad-green)' },
  ]
  useEffect(() => {
    const t = setInterval(() => setCur(c => (c + 1) % slides.length), 2500)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="carousel-wrap" style={{ width: '100%' }}>
      <div className="carousel-slide" style={{ background: slides[cur].bg }}>{slides[cur].label}</div>
      <div className="carousel-dots">
        {slides.map((_, i) => <div key={i} className={`c-dot ${cur === i ? 'active' : ''}`} onClick={() => setCur(i)} />)}
      </div>
    </div>
  )
}

/* ========== MAIN APP ========== */
const DEMOS = [
  { num:'01', title:'그래디언트 버튼', desc:'호버 시 확대 및 글로우 이펙트. CTA 버튼, 회원가입, 구매 버튼에 활용.', comp: Demo1 },
  { num:'02', title:'고스트 버튼', desc:'테두리만 있는 투명 버튼. 보조 액션이나 "더 보기" 버튼에 적합.', comp: Demo2 },
  { num:'03', title:'글래스모피즘 버튼', desc:'유리처럼 반투명한 버튼. 배경 이미지 위에 올릴 때 세련된 느낌.', comp: Demo3 },
  { num:'04', title:'로딩 상태 버튼', desc:'클릭 후 스피너로 전환. API 호출, 파일 업로드 완료 피드백에 사용.', comp: Demo4, needsToast:false },
  { num:'05', title:'토글 스위치', desc:'애니메이션으로 켜짐/꺼짐 전환. 알림 설정, 다크모드 전환에 활용.', comp: Demo5 },
  { num:'06', title:'커스텀 체크박스', desc:'SVG Path 드로우 애니메이션. 이용약관 동의, 항목 선택 폼에 사용.', comp: Demo6 },
  { num:'07', title:'라디오 버튼', desc:'선택 시 내부 점이 펼쳐지는 효과. 요금제 선택, 단일 옵션 선택 시.', comp: Demo7 },
  { num:'08', title:'범위 슬라이더', desc:'스타일된 트랙과 글로우 핸들. 가격 필터, 볼륨 조절, 난이도 설정에.', comp: Demo8 },
  { num:'09', title:'확장 검색창', desc:'아이콘 클릭 시 입력창이 펼쳐짐. 헤더 내비게이션 공간 절약에 유용.', comp: Demo9 },
  { num:'10', title:'플로팅 레이블 입력창', desc:'포커스 시 라벨이 상단으로 이동. 로그인/회원가입 폼의 고급 UX.', comp: Demo10 },
  { num:'11', title:'펄싱 상태 뱃지', desc:'라이브 방송 중, 온라인 상태 표시. 실시간 상태를 시각적으로 강조.', comp: Demo11 },
  { num:'12', title:'알림 벨', desc:'호버 시 흔들림 애니메이션. 클릭 시 읽음 처리. 앱 헤더 알림 아이콘.', comp: Demo12 },
  { num:'13', title:'툴팁', desc:'호버 시 부드럽게 나타남. 아이콘 버튼의 의미를 설명할 때 사용.', comp: Demo13 },
  { num:'14', title:'스트라이프 프로그레스 바', desc:'대각선 줄무늬 애니메이션. 파일 업로드, 데이터 처리 진행률 표시에.', comp: Demo14 },
  { num:'15', title:'원형 진행 링', desc:'SVG stroke 애니메이션. 대시보드 KPI, 스킬 수준 표시에 활용.', comp: Demo15 },
  { num:'16', title:'아코디언', desc:'클릭 시 내용이 부드럽게 펼쳐짐. FAQ, 설정 메뉴, 카테고리 필터에.', comp: Demo16 },
  { num:'17', title:'아바타 그룹', desc:'겹쳐진 프로필 이미지. 호버 시 펼쳐짐. 협업 도구, 팀 멤버 표시에.', comp: Demo17 },
  { num:'18', title:'숫자 카운터', desc:'로드 시 숫자가 올라가는 효과. 통계, 실적, 사용자 수 강조 표시에.', comp: Demo18 },
  { num:'19', title:'태그/칩 삭제', desc:'호버 시 x 버튼 등장. 검색 필터, 선택된 카테고리 관리에 활용.', comp: Demo19 },
  { num:'20', title:'스켈레톤 로더', desc:'shimmer 효과로 로딩 상태 표현. 콘텐츠 로딩 전 레이아웃 유지.', comp: Demo20 },
  { num:'21', title:'리프트업 카드', desc:'호버 시 카드가 떠오르는 효과. 상품 카드, 서비스 소개 카드에 사용.', comp: Demo21 },
  { num:'22', title:'플립 카드', desc:'3D 뒤집기 효과. 앞면은 소개, 뒷면은 상세 정보 표시에 활용.', comp: Demo22 },
  { num:'23', title:'이미지 갤러리 줌', desc:'호버 시 이미지 확대 + 오버레이. 포트폴리오, 제품 이미지 갤러리에.', comp: Demo23 },
  { num:'24', title:'확인 모달', desc:'중앙에서 팝업되는 다이얼로그. 삭제 확인, 중요 작업 재확인에 활용.', comp: Demo24, needsToast: true },
  { num:'25', title:'드롭다운 메뉴', desc:'순서대로 등장하는 메뉴 항목. 계정 메뉴, 컨텍스트 메뉴에 적합.', comp: Demo25 },
  { num:'26', title:'슬라이딩 탭', desc:'활성 탭 표시자가 부드럽게 이동. 메인 네비게이션, 필터 탭에 활용.', comp: Demo26 },
  { num:'27', title:'브레드크럼', desc:'현재 위치 경로 표시. 전자상거래, 다단계 콘텐츠 탐색에 필수.', comp: Demo27 },
  { num:'28', title:'페이지네이션', desc:'활성 페이지 강조 + 스케일 효과. 목록, 검색 결과 페이지 이동에.', comp: Demo28 },
  { num:'29', title:'프로세스 스텝퍼', desc:'단계별 진행 표시. 결제 플로우, 회원가입, 설문조사에 활용.', comp: Demo29 },
  { num:'30', title:'독 메뉴', desc:'근접 아이콘 확대(Magnify) 효과. 앱 런처, 즐겨찾기 메뉴에 활용.', comp: Demo30 },
  { num:'31', title:'토스트 알림', desc:'우측 상단에서 슬라이드인. 저장 완료, 오류, 경고 피드백에 필수.', comp: Demo31, needsToast: true },
  { num:'32', title:'별점 평가', desc:'호버 시 별이 채워지는 효과. 상품 리뷰, 앱 평가, 만족도 조사에.', comp: Demo32 },
  { num:'33', title:'드래그 드롭 영역', desc:'드래그 시 테두리 강조. 파일 업로드, 이미지 첨부 UI에 활용.', comp: Demo33 },
  { num:'34', title:'미니 캘린더', desc:'월별 탐색 + 날짜 선택. 예약 시스템, 일정 관리, 날짜 필터에.', comp: Demo34 },
  { num:'35', title:'볼륨 컨트롤', desc:'볼륨에 따라 아이콘 변환. 미디어 플레이어, 설정 페이지에 활용.', comp: Demo35 },
  { num:'36', title:'재생/정지 토글', desc:'Play↔Pause 아이콘 전환. 오디오/비디오 플레이어의 핵심 컨트롤.', comp: Demo36 },
  { num:'37', title:'코드 스니펫 복사', desc:'터미널 스타일 코드 블록 + 복사 버튼. 개발 문서, 튜토리얼에.', comp: Demo37 },
  { num:'38', title:'추천 요금제 카드', desc:'중앙 카드 강조(scale+glow). SaaS 요금제, 멤버십 선택 페이지에.', comp: Demo38 },
  { num:'39', title:'타임라인', desc:'시간순 이벤트 목록. 작업 이력, 프로젝트 일정, 알림 피드에 활용.', comp: Demo39 },
  { num:'40', title:'캐러셀 인디케이터', desc:'활성 점이 넓어지는 효과. 이미지 슬라이드, 온보딩 화면에 필수.', comp: Demo40 },
]

export default function App() {
  const { toasts, show } = useToast()
  const [filter, setFilter] = useState('전체')
  const cats = ['전체', '버튼/입력', '데이터 표시', '인터랙션', '복합 컴포넌트']

  const catMap = {
    '버튼/입력': [0,1,2,3,4,5,6,7,8,9],
    '데이터 표시': [10,11,12,13,14,15,16,17,18,19],
    '인터랙션': [20,21,22,23,24,25,26,27,28,29],
    '복합 컴포넌트': [30,31,32,33,34,35,36,37,38,39],
  }

  const filtered = filter === '전체' ? DEMOS : DEMOS.filter((_, i) => (catMap[filter] || []).includes(i))

  return (
    <div className="app">
      {/* Hero */}
      <section className="hero">
        <div className="hero-badge">✨ UI/UX Component Showcase</div>
        <h1>이런 식으로<br />활용할 수 있어요!</h1>
        <p>버튼, 입력창, 카드, 모달 등 40가지 UI/UX 컴포넌트 예제. 각 예제에는 실제 활용 시나리오가 포함되어 있습니다.</p>
        <div className="hero-stats">
          <div className="stat"><div className="stat-num">40</div><div className="stat-label">컴포넌트</div></div>
          <div className="stat"><div className="stat-num">4</div><div className="stat-label">카테고리</div></div>
          <div className="stat"><div className="stat-num">∞</div><div className="stat-label">활용 가능성</div></div>
        </div>
      </section>

      {/* Category Filter */}
      <div className="categories-nav">
        {cats.map(c => (
          <button key={c} className={`cat-pill ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>

      {/* Grid */}
      <div className="showcase-grid">
        {filtered.map((d, i) => (
          <div key={d.num} className="demo-card" style={{ animationDelay: `${i * 0.04}s` }}>
            <div className="demo-card-header">
              <div className="demo-card-num">#{d.num}</div>
              <div className="demo-card-title">{d.title}</div>
              <div className="demo-card-desc">{d.desc}</div>
            </div>
            <div className="demo-area">
              {d.needsToast
                ? <d.comp showToast={show} />
                : <d.comp />}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer>
        <p>Made with <span>♥</span> for UI/UX Inspiration · 40가지 인터랙션 예제</p>
      </footer>

      {/* Toasts */}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className="toast">
            <span className="toast-icon">{t.icon}</span>
            <div><div className="toast-title">{t.title}</div><div className="toast-msg">{t.msg}</div></div>
            <div className="toast-progress" />
          </div>
        ))}
      </div>
    </div>
  )
}
