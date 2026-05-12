import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import WINE from '../data/wine.js'
import { Icon } from '../components/Icons.jsx'

function fmtDate(iso) {
  if (!iso) return null
  return new Date(iso).toLocaleDateString('es-AR', { year: 'numeric', month: 'long' })
}

// ─── Small sub-components ─────────────────────────────────────────────────────
function SensoryBar({ label, value }) {
  if (value == null) return null
  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-xs font-jakarta font-medium text-gray-500">{label}</span>
        <span className="text-xs font-jakarta font-bold tabular-nums" style={{ color: '#c9a96e' }}>{value}</span>
      </div>
      <div className="h-2 rounded-full overflow-hidden" style={{ background: '#2a2a2a' }}>
        <div className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, background: 'linear-gradient(90deg, #c0392b, #c9a96e)' }}/>
      </div>
    </div>
  )
}

function JourneyStep({ iconEl, title, items, isLast }) {
  const hasData = items.some(i => i.value != null && i.value !== '')
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center shrink-0">
        <div className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0"
          style={{
            background: 'linear-gradient(135deg, rgba(192,57,43,0.22), rgba(107,28,40,0.15))',
            border: '1px solid rgba(201,169,110,0.25)',
            color: '#d4b87a',
            boxShadow: 'inset 0 1px 0 rgba(201,169,110,0.08)',
          }}>
          {iconEl}
        </div>
        {!isLast && <div className="w-px flex-1 mt-2 min-h-[2rem]"
          style={{ background: 'linear-gradient(180deg, rgba(201,169,110,0.35), transparent)' }}/>}
      </div>
      <div className="pb-6 flex-1 min-w-0">
        <p className="text-[10px] font-jakarta font-bold uppercase tracking-[0.18em] mb-2" style={{ color: '#c9a96e' }}>{title}</p>
        {hasData ? (
          <div className="flex flex-wrap gap-x-4 gap-y-1.5">
            {items.map(({ label, value }) =>
              value != null && value !== '' ? (
                <div key={label} className="flex items-center gap-1.5">
                  <span className="text-gray-400 text-xs font-jakarta">{label}:</span>
                  <span className="text-gray-200 text-xs font-jakarta font-semibold">{value}</span>
                </div>
              ) : null
            )}
          </div>
        ) : (
          <p className="text-gray-400 text-xs italic font-jakarta">Sin datos registrados</p>
        )}
      </div>
    </div>
  )
}

function StatCard({ iconEl, value, label, accent }) {
  if (!value) return null
  return (
    <div className="flex-1 rounded-2xl p-4 flex flex-col items-center gap-2 min-w-0"
      style={{ background: '#1c1c1c', border: '1px solid #2a2a2a' }}>
      <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: accent + '18' }}>
        <span style={{ color: accent }}>{iconEl}</span>
      </div>
      <span className="font-grotesk font-bold text-white text-lg leading-none truncate w-full text-center">{value}</span>
      <span className="text-[10px] font-jakarta text-gray-400 uppercase tracking-wide text-center leading-tight">{label}</span>
    </div>
  )
}

function ServiceChip({ iconEl, value, label }) {
  if (!value) return null
  return (
    <div className="flex-1 rounded-2xl p-3.5 flex flex-col items-center gap-1.5 min-w-0"
      style={{ background: '#242424', border: '1px solid #2a2a2a' }}>
      <span style={{ color: '#c0392b' }}>{iconEl}</span>
      <span className="font-grotesk font-bold text-white text-sm leading-none text-center">{value}</span>
      <span className="text-[10px] font-jakarta text-gray-500 text-center leading-tight">{label}</span>
    </div>
  )
}

function AuthBadge({ winery, lotCode }) {
  return (
    <div className="rounded-3xl overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(201,169,110,0.10), rgba(201,169,110,0.04))',
        border: '1px solid rgba(201,169,110,0.28)',
      }}>
      <div className="px-5 py-4 flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: 'rgba(201,169,110,0.15)', border: '1px solid rgba(201,169,110,0.3)', color: '#d4b87a' }}>
          {Icon.shield('w-5 h-5')}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-grotesk font-bold text-sm mb-0.5" style={{ color: '#d4b87a' }}>Lote verificado</p>
          <p className="text-xs font-jakarta" style={{ color: '#999' }}>
            Registrado y certificado por <span className="font-semibold" style={{ color: '#c9a96e' }}>{winery}</span>
          </p>
          {lotCode && <p className="text-[11px] font-mono mt-1.5" style={{ color: '#c9a96e' }}>{lotCode}</p>}
        </div>
        <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: 'rgba(201,169,110,0.2)', color: '#d4b87a' }}>
          {Icon.check('w-4 h-4')}
        </div>
      </div>
    </div>
  )
}

function CtaButtons({ short_code, inCellar, onToggleCellar, navigate }) {
  return (
    <div className="flex flex-col gap-2.5 pt-1">
      <button onClick={onToggleCellar}
        className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl text-sm font-grotesk font-bold transition-all duration-200 active:scale-[0.97]"
        style={inCellar
          ? { background: 'linear-gradient(135deg, #c9a96e 0%, #9a7c4a 100%)', color: '#1a1a1a', boxShadow: '0 6px 20px rgba(201,169,110,0.3), inset 0 1px 0 rgba(255,255,255,0.18)' }
          : { background: 'transparent', color: '#c9a96e', border: '1px solid rgba(201,169,110,0.5)' }}>
        {inCellar ? Icon.check('w-4 h-4') : Icon.plus('w-4 h-4')}
        {inCellar ? 'En tu cava' : 'Agregar a mi cava'}
      </button>
      <button onClick={() => navigate(`/wine/${short_code}/certificate`)}
        className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl text-sm font-grotesk font-bold text-white transition-all duration-200 active:scale-[0.97]"
        style={{
          background: 'linear-gradient(135deg, #c0392b 0%, #8b2434 100%)',
          boxShadow: '0 8px 24px rgba(139,36,52,0.4), inset 0 1px 0 rgba(201,169,110,0.18)',
          border: '1px solid rgba(201,169,110,0.18)',
        }}>
        {Icon.download('w-4 h-4')}
        Descargar certificado
      </button>
    </div>
  )
}

// ─── Bottom tab bar (HISTORIA / TÉCNICA) ─────────────────────────────────────
function BottomTabBar({ active, onChange }) {
  const tabs = [
    { id: 'historia', label: 'HISTORIA',  icon: Icon.book },
    { id: 'tecnica',  label: 'TÉCNICA',   icon: Icon.microscope },
  ]
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-6 pt-2 max-w-lg no-print"
      style={{ background: 'linear-gradient(to top,#1a1a1a 68%,rgba(26,26,26,0))', left: '50%', transform: 'translateX(-50%)', width: '100%' }}>
      <div className="rounded-2xl flex items-center px-2 py-1.5"
        style={{ background: '#1c1c1c', border: '1px solid #2a2a2a', boxShadow: '0 2px 20px rgba(0,0,0,0.4)' }}>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => onChange(tab.id)}
            className="flex-1 flex flex-col items-center gap-1 py-2 rounded-xl transition-all duration-200 active:scale-95"
            style={active === tab.id ? { background: 'rgba(192,57,43,0.15)' } : {}}>
            <span style={{ color: active === tab.id ? '#e04e5b' : '#777' }}>
              {tab.icon('w-6 h-6')}
            </span>
            <span className="text-[10px] font-grotesk font-bold"
              style={{ color: active === tab.id ? '#e04e5b' : '#777' }}>
              {tab.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

// ─── Hero section ─────────────────────────────────────────────────────────────
function HeroSection({ lot }) {
  return (
    <div className="relative w-full overflow-hidden"
      style={{ minHeight: '100svh' }}>
      {/* Full-bleed bottle image */}
      <div className="absolute inset-0 bg-no-repeat"
        style={{
          backgroundImage: `url('${lot.image_url}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 35%',
        }}/>
      {/* Subtle top fade for top-bar legibility */}
      <div className="absolute inset-x-0 top-0 h-40 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.55), transparent)' }}/>
      {/* Bottom gradient to fade into the page background */}
      <div className="absolute inset-x-0 bottom-0 h-[55%] pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent 0%, rgba(20,12,12,0.55) 35%, rgba(20,12,12,0.92) 70%, #1a1a1a 100%)' }}/>
      {/* Faint warm vignette */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 35%, rgba(192,57,43,0.18), transparent 60%)' }}/>

      <div className="relative z-10 flex flex-col min-h-[100svh] px-5 pt-11 pb-8">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <Link to="/cava" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-active:scale-90 backdrop-blur-md"
              style={{
                background: 'linear-gradient(135deg, rgba(192,57,43,0.85), rgba(139,36,52,0.85))',
                border: '1px solid rgba(201,169,110,0.35)',
                boxShadow: 'inset 0 1px 0 rgba(201,169,110,0.22), 0 4px 14px rgba(0,0,0,0.4)',
              }}>
              {Icon.wine('w-4 h-4 text-white')}
            </div>
            <span className="text-white text-[13px] font-grotesk font-bold tracking-[0.22em] uppercase drop-shadow-md">Cepa</span>
          </Link>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md"
            style={{ background: 'rgba(20,15,10,0.55)', border: '1px solid rgba(201,169,110,0.4)' }}>
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#c9a96e' }}/>
            <span className="text-[11px] font-semibold" style={{ color: '#e3c890' }}>Autenticado</span>
          </div>
        </div>

        {/* Spacer to push content down to the bottom */}
        <div className="flex-1"/>

        {/* Wine identity, anchored to the bottom over the gradient */}
        <div className="text-center">
          <p className="text-[11px] font-grotesk font-bold tracking-[0.32em] uppercase mb-3 drop-shadow"
            style={{ color: '#e3c890' }}>{lot.winery.name}</p>
          <h1 className="font-serif italic font-medium text-white text-[2.8rem] sm:text-[3.2rem] leading-[1] mb-2 drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)]">
            {lot.name}
          </h1>
          <p className="font-grotesk font-bold text-white text-xl tracking-[0.18em] uppercase mb-5 drop-shadow-md">
            {lot.vintage_year}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md"
              style={{ background: 'rgba(20,15,10,0.55)', color: 'rgba(255,255,255,0.95)', border: '1px solid rgba(255,255,255,0.25)' }}>
              {lot.variety}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md"
              style={{ background: 'rgba(201,169,110,0.22)', color: '#f0d9a7', border: '1px solid rgba(201,169,110,0.4)' }}>
              {lot.vineyard.location.split(',').slice(-2).join(',').trim()}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono backdrop-blur-md"
              style={{ background: 'rgba(192,57,43,0.35)', color: '#ffb3b8', border: '1px solid rgba(192,57,43,0.5)' }}>
              {lot.lot_code}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Pairings card ───────────────────────────────────────────────────────────
function PairingsCard({ pairings }) {
  if (!pairings?.length) return null
  return (
    <div className="rounded-3xl overflow-hidden" style={{ background: '#1c1c1c', border: '1px solid #2a2a2a' }}>
      <div className="px-5 pt-5 pb-5">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: 'rgba(201,169,110,0.18)', color: '#d4b87a' }}>
            {Icon.sparkle('w-4 h-4')}
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: '#c9a96e' }}>Maridajes sugeridos</p>
            <p className="text-[10px] text-gray-500 mt-0.5">Generados por IA a partir del perfil del vino</p>
          </div>
        </div>
        <div className="space-y-3">
          {pairings.map((p, i) => (
            <div key={i} className="rounded-2xl px-4 py-3"
              style={{ background: '#242424', border: '1px solid #2a2a2a' }}>
              <p className="text-sm font-grotesk font-semibold text-gray-100 mb-1">{p.dish}</p>
              <p className="text-xs font-jakarta text-gray-400 leading-relaxed">{p.why}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── HISTORIA Tab ─────────────────────────────────────────────────────────────
function HistoriaTab({ lot, short_code, inCellar, onToggleCellar, navigate }) {
  const vineyard = lot.vineyard
  return (
    <div className="px-4 pt-4 pb-36 space-y-4 max-w-lg mx-auto">
      {/* Quick stats */}
      <div className="flex gap-3">
        <StatCard iconEl={Icon.bottle('w-4 h-4')}
          value={lot.bottle_count.toLocaleString('es-AR')}
          label="Botellas" accent="#c0392b"/>
        <StatCard iconEl={Icon.archive('w-4 h-4')}
          value={`${lot.barrel_months} m.`}
          label="En barrica" accent="#d4b87a"/>
        <StatCard iconEl={Icon.calendar('w-4 h-4')}
          value={`${lot.vintage_year}`}
          label="Cosecha" accent="#c9a96e"/>
      </div>

      {/* Winemaker note */}
      <div className="rounded-3xl overflow-hidden" style={{ background: '#1c1c1c', border: '1px solid #2a2a2a' }}>
        <div className="px-5 pt-5 pb-5">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'rgba(192,57,43,0.18)', color: '#e04e5b' }}>
              {Icon.pen('w-4 h-4')}
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: '#c9a96e' }}>Nota del enólogo</p>
              <p className="text-xs text-gray-500 font-medium mt-0.5">{lot.winemaker_name}</p>
            </div>
          </div>
          <blockquote className="text-gray-200 text-sm leading-relaxed font-serif italic pl-4"
            style={{ borderLeft: '3px solid #c0392b' }}>
            “{lot.winemaker_note}”
          </blockquote>
        </div>
      </div>

      {/* Journey */}
      <div className="rounded-3xl overflow-hidden" style={{ background: '#1c1c1c', border: '1px solid #2a2a2a' }}>
        <div className="px-5 pt-5 pb-1">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'rgba(192,57,43,0.18)', color: '#e04e5b' }}>
              {Icon.mapPin('w-4 h-4')}
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: '#c9a96e' }}>El viaje de esta botella</p>
          </div>
          <JourneyStep iconEl={Icon.mountain('w-4 h-4')} title="Viñedo" items={[
            { label: 'Variedad',  value: lot.variety },
            { label: 'Finca',     value: vineyard.name },
            { label: 'Ubicación', value: vineyard.location },
            { label: 'Altitud',   value: `${vineyard.altitude_m} m.s.n.m` },
            { label: 'Suelo',     value: vineyard.soil_type },
          ]}/>
          <JourneyStep iconEl={Icon.leaf('w-4 h-4')} title="Cosecha" items={[
            { label: 'Fecha', value: fmtDate(lot.harvest_date) },
            { label: 'Kilos', value: `${lot.harvest_kg.toLocaleString('es-AR')} kg` },
            { label: 'Brix',  value: `${lot.brix_at_harvest}°Bx` },
          ]}/>
          <JourneyStep iconEl={Icon.flask('w-4 h-4')} title="Elaboración" items={[
            { label: 'Fermentación',   value: `${lot.fermentation_days} días` },
            { label: 'Barrica',        value: lot.barrel_type },
            { label: 'Tiempo barrica', value: `${lot.barrel_months} meses` },
          ]}/>
          <JourneyStep iconEl={Icon.bottle('w-4 h-4')} title="Embotellado" isLast items={[
            { label: 'Fecha',    value: fmtDate(lot.bottled_at) },
            { label: 'Botellas', value: lot.bottle_count.toLocaleString('es-AR') },
          ]}/>
        </div>
      </div>

      <PairingsCard pairings={lot.pairings}/>

      <AuthBadge winery={lot.winery.name} lotCode={lot.lot_code}/>
      <CtaButtons short_code={short_code} inCellar={inCellar} onToggleCellar={onToggleCellar} navigate={navigate}/>
      <p className="text-center text-[11px] font-jakarta pb-2" style={{ color: '#666' }}>
        Powered by <span className="font-semibold" style={{ color: '#999' }}>Cepa</span>
        {' · '}<span className="font-mono">{short_code}</span>
      </p>
    </div>
  )
}

// ─── TÉCNICA Tab ──────────────────────────────────────────────────────────────
function TecnicaTab({ lot, short_code, inCellar, onToggleCellar, navigate }) {
  const sp = lot.sensory_profile
  return (
    <div className="px-4 pt-4 pb-36 space-y-4 max-w-lg mx-auto">
      {/* Sensory profile */}
      <div className="rounded-3xl overflow-hidden" style={{ background: '#1c1c1c', border: '1px solid #2a2a2a' }}>
        <div className="px-5 pt-5 pb-5">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'rgba(192,57,43,0.18)', color: '#e04e5b' }}>
              {Icon.star('w-4 h-4')}
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: '#c9a96e' }}>Perfil sensorial</p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            <SensoryBar label="Fruta roja" value={sp.red_fruit}/>
            <SensoryBar label="Especias"   value={sp.spices}/>
            <SensoryBar label="Madera"     value={sp.wood}/>
            <SensoryBar label="Taninos"    value={sp.tannins}/>
            <SensoryBar label="Acidez"     value={sp.acidity}/>
            <SensoryBar label="Cuerpo"     value={sp.body}/>
          </div>
          <div className="mt-5 pt-5 flex gap-3" style={{ borderTop: '1px solid #2a2a2a' }}>
            <ServiceChip iconEl={Icon.thermometer('w-4 h-4')}
              value={`${sp.service_temp_min}–${sp.service_temp_max}°C`}
              label="Temperatura"/>
            <ServiceChip iconEl={Icon.clock('w-4 h-4')}
              value={`${sp.decant_minutes} min`}
              label="Decantación"/>
            <ServiceChip iconEl={Icon.wine('w-4 h-4')}
              value={sp.glass_type} label="Copa ideal"/>
          </div>
        </div>
      </div>

      {/* Technical data */}
      <div className="rounded-3xl overflow-hidden" style={{ background: '#1c1c1c', border: '1px solid #2a2a2a' }}>
        <div className="px-5 pt-5 pb-5">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'rgba(192,57,43,0.18)', color: '#e04e5b' }}>
              {Icon.flask('w-4 h-4')}
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: '#c9a96e' }}>Datos de producción</p>
          </div>
          <div className="space-y-0">
            {[
              { label: 'Kg cosechados',    value: `${lot.harvest_kg.toLocaleString('es-AR')} kg` },
              { label: 'Brix al corte',    value: `${lot.brix_at_harvest}°Bx` },
              { label: 'pH al corte',      value: `${lot.ph_at_harvest}` },
              { label: 'Fermentación',     value: `${lot.fermentation_days} días` },
              { label: 'Tipo de barrica',  value: lot.barrel_type },
              { label: 'Tiempo en barrica',value: `${lot.barrel_months} meses` },
              { label: 'Embotellado',      value: fmtDate(lot.bottled_at) },
              { label: 'Botellas totales', value: lot.bottle_count.toLocaleString('es-AR') },
              { label: 'Enólogo',          value: lot.winemaker_name },
            ].map((row, i, arr) => (
              <div key={row.label} className="flex justify-between items-start py-3"
                style={{ borderBottom: i < arr.length - 1 ? '1px solid #242424' : 'none' }}>
                <span className="text-xs font-jakarta font-semibold text-gray-400 uppercase tracking-wide">{row.label}</span>
                <span className="text-sm font-jakarta font-semibold text-gray-200 text-right max-w-[55%]">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AuthBadge winery={lot.winery.name} lotCode={lot.lot_code}/>
      <CtaButtons short_code={short_code} inCellar={inCellar} onToggleCellar={onToggleCellar} navigate={navigate}/>
      <p className="text-center text-[11px] font-jakarta pb-2" style={{ color: '#666' }}>
        Powered by <span className="font-semibold" style={{ color: '#999' }}>Cepa</span>
        {' · '}<span className="font-mono">{short_code}</span>
      </p>
    </div>
  )
}

// ─── Root component ───────────────────────────────────────────────────────────
export default function WineLanding() {
  const lot = WINE
  const short_code = lot.short_code
  const navigate = useNavigate()
  const [tab, setTab] = useState('historia')
  const [inCellar, setInCellar] = useState(false)
  const [cellarToast, setCellarToast] = useState(false)

  useEffect(() => {
    const cellar = JSON.parse(localStorage.getItem('cepa_cellar') || '[]')
    setInCellar(cellar.some(i => i.short_code === short_code))
  }, [short_code])

  function toggleCellar() {
    const cellar = JSON.parse(localStorage.getItem('cepa_cellar') || '[]')
    if (inCellar) {
      localStorage.setItem('cepa_cellar', JSON.stringify(cellar.filter(i => i.short_code !== short_code)))
      setInCellar(false)
    } else {
      cellar.push({
        short_code,
        name: lot.name,
        variety: lot.variety,
        vintage_year: lot.vintage_year,
        winery: lot.winery.name,
        image_url: lot.image_url,
        lot_code: lot.lot_code,
        added_at: new Date().toISOString(),
      })
      localStorage.setItem('cepa_cellar', JSON.stringify(cellar))
      setInCellar(true)
      setCellarToast(true)
      setTimeout(() => setCellarToast(false), 2500)
    }
  }

  return (
    <div className="min-h-screen font-jakarta" style={{ background: '#1a1a1a' }}>
      <HeroSection lot={lot}/>

      {tab === 'historia' && (
        <HistoriaTab lot={lot} short_code={short_code}
          inCellar={inCellar} onToggleCellar={toggleCellar} navigate={navigate}/>
      )}
      {tab === 'tecnica' && (
        <TecnicaTab lot={lot} short_code={short_code}
          inCellar={inCellar} onToggleCellar={toggleCellar} navigate={navigate}/>
      )}

      <BottomTabBar active={tab} onChange={setTab}/>

      {cellarToast && (
        <Link to="/cava"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl text-sm font-grotesk font-bold flex items-center gap-2"
          style={{
            background: 'linear-gradient(135deg, #c9a96e, #9a7c4a)',
            color: '#1a1a1a',
            boxShadow: '0 6px 24px rgba(201,169,110,0.35), inset 0 1px 0 rgba(255,255,255,0.18)',
          }}>
          {Icon.check('w-4 h-4')}
          Guardado en tu cava
        </Link>
      )}
    </div>
  )
}
