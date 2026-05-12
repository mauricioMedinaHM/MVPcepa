import { useNavigate } from 'react-router-dom'
import WINE from '../data/wine.js'
import { Icon } from '../components/Icons.jsx'

function fmtDate(iso) {
  if (!iso) return null
  return new Date(iso).toLocaleDateString('es-AR', { year: 'numeric', month: 'long', day: 'numeric' })
}

function Row({ label, value }) {
  if (!value) return null
  return (
    <div className="flex justify-between items-start py-2.5"
      style={{ borderBottom: '1px solid rgba(201,169,110,0.18)' }}>
      <span className="text-[10px] font-jakarta font-bold uppercase tracking-[0.15em]"
        style={{ color: 'rgba(201,169,110,0.7)' }}>{label}</span>
      <span className="text-sm font-jakarta font-semibold text-right max-w-[60%]"
        style={{ color: '#f0e5d0' }}>{value}</span>
    </div>
  )
}

export default function Certificate() {
  const lot = WINE
  const navigate = useNavigate()
  const issued_at = new Date().toLocaleDateString('es-AR', { year: 'numeric', month: 'long', day: 'numeric' })

  return (
    <div className="min-h-screen py-6 px-4 sm:py-10" style={{ background: '#0c0c0c' }}>
      {/* Top bar (hidden on print) */}
      <div className="max-w-2xl mx-auto mb-5 flex items-center justify-between no-print">
        <button onClick={() => navigate(-1)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-grotesk font-semibold transition-all active:scale-[0.97]"
          style={{ background: '#1c1c1c', color: '#d4b87a', border: '1px solid #2a2a2a' }}>
          {Icon.arrowLeft('w-4 h-4')} Volver
        </button>
        <button onClick={() => window.print()}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-grotesk font-bold transition-all active:scale-[0.97]"
          style={{
            background: 'linear-gradient(135deg, #c9a96e 0%, #9a7c4a 100%)',
            color: '#1a1a1a',
            boxShadow: '0 6px 20px rgba(201,169,110,0.3)',
          }}>
          {Icon.download('w-4 h-4')} Imprimir / PDF
        </button>
      </div>

      {/* Certificate */}
      <div className="max-w-2xl mx-auto rounded-3xl overflow-hidden relative print:shadow-none print:max-w-full print:rounded-none"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(201,169,110,0.08), transparent 60%),' +
            'linear-gradient(180deg, #14100c 0%, #0e0a07 100%)',
          border: '1px solid rgba(201,169,110,0.35)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(201,169,110,0.15)',
        }}>
        {/* Decorative corner frames */}
        <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 rounded-tl-2xl"
          style={{ borderColor: 'rgba(201,169,110,0.55)' }}/>
        <div className="absolute top-4 right-4 w-12 h-12 border-r-2 border-t-2 rounded-tr-2xl"
          style={{ borderColor: 'rgba(201,169,110,0.55)' }}/>
        <div className="absolute bottom-4 left-4 w-12 h-12 border-l-2 border-b-2 rounded-bl-2xl"
          style={{ borderColor: 'rgba(201,169,110,0.55)' }}/>
        <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 rounded-br-2xl"
          style={{ borderColor: 'rgba(201,169,110,0.55)' }}/>

        <div className="relative px-7 sm:px-12 pt-10 pb-10">
          {/* Header */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #c0392b, #8b2434)',
                  border: '1px solid rgba(201,169,110,0.4)',
                }}>
                {Icon.wine('w-5 h-5 text-white')}
              </div>
              <span className="font-grotesk font-bold text-[11px] tracking-[0.32em] uppercase"
                style={{ color: '#d4b87a' }}>Cepa</span>
            </div>
            <p className="text-[10px] font-grotesk font-bold uppercase tracking-[0.35em] mb-2"
              style={{ color: 'rgba(201,169,110,0.6)' }}>Certificado de Origen</p>
            <h1 className="font-serif italic font-medium text-3xl sm:text-4xl leading-tight mb-1"
              style={{ color: '#f0e5d0' }}>
              {lot.name}
            </h1>
            <p className="font-grotesk font-bold tracking-[0.18em] uppercase text-sm mb-1"
              style={{ color: '#c9a96e' }}>{lot.vintage_year}</p>
            <p className="text-xs font-jakarta italic" style={{ color: 'rgba(201,169,110,0.55)' }}>
              {lot.winery.name} · {lot.winery.location}
            </p>

            <div className="my-6 flex items-center gap-3">
              <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(201,169,110,0.5), transparent)' }}/>
              <div className="w-2 h-2 rotate-45" style={{ background: 'rgba(201,169,110,0.7)' }}/>
              <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(201,169,110,0.5), transparent)' }}/>
            </div>
          </div>

          {/* Body */}
          <p className="text-center text-sm font-serif italic leading-relaxed mb-6 px-2"
            style={{ color: 'rgba(240,229,208,0.85)' }}>
            Por la presente se certifica que el lote identificado como{' '}
            <span className="font-semibold not-italic font-mono" style={{ color: '#d4b87a' }}>{lot.lot_code}</span>{' '}
            ha sido producido, embotellado y registrado por{' '}
            <span className="font-semibold not-italic" style={{ color: '#d4b87a' }}>{lot.winery.name}</span>,
            cumpliendo los estándares de trazabilidad y autenticidad de la plataforma{' '}
            <span className="font-semibold not-italic">Cepa</span>.
          </p>

          {/* Data grid */}
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-0">
            <div>
              <Row label="Varietal"      value={lot.variety}/>
              <Row label="Cosecha"       value={`${lot.vintage_year} · ${fmtDate(lot.harvest_date)}`}/>
              <Row label="Viñedo"        value={lot.vineyard.name}/>
              <Row label="Procedencia"   value={lot.vineyard.location}/>
              <Row label="Altitud"       value={`${lot.vineyard.altitude_m} m.s.n.m`}/>
            </div>
            <div>
              <Row label="Brix al corte"   value={`${lot.brix_at_harvest}°Bx`}/>
              <Row label="pH al corte"     value={lot.ph_at_harvest}/>
              <Row label="Fermentación"    value={`${lot.fermentation_days} días`}/>
              <Row label="Barrica"         value={`${lot.barrel_type} · ${lot.barrel_months} meses`}/>
              <Row label="Embotellado"     value={fmtDate(lot.bottled_at)}/>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-x-8 mt-1">
            <Row label="Botellas producidas" value={lot.bottle_count.toLocaleString('es-AR')}/>
            <Row label="Enólogo"             value={lot.winemaker_name}/>
          </div>

          {/* Quote */}
          <div className="mt-6 px-2">
            <p className="text-xs font-serif italic leading-relaxed text-center"
              style={{ color: 'rgba(240,229,208,0.65)' }}>
              “{lot.winemaker_note.slice(0, 220)}…”
            </p>
            <p className="text-center text-[10px] font-grotesk font-bold uppercase tracking-[0.2em] mt-2"
              style={{ color: 'rgba(201,169,110,0.55)' }}>— {lot.winemaker_name}, enólogo</p>
          </div>

          {/* Footer with seal + hash */}
          <div className="mt-8 pt-6 flex items-end justify-between gap-4"
            style={{ borderTop: '1px solid rgba(201,169,110,0.25)' }}>
            <div className="flex-1 min-w-0">
              <p className="text-[9px] font-grotesk font-bold uppercase tracking-[0.2em] mb-1"
                style={{ color: 'rgba(201,169,110,0.55)' }}>Emitido el</p>
              <p className="text-xs font-jakarta font-semibold" style={{ color: '#d4b87a' }}>{issued_at}</p>
              <p className="text-[9px] font-grotesk font-bold uppercase tracking-[0.2em] mt-3 mb-1"
                style={{ color: 'rgba(201,169,110,0.55)' }}>Hash de autenticidad</p>
              <p className="text-[9px] font-mono break-all leading-relaxed" style={{ color: 'rgba(201,169,110,0.85)' }}>
                {lot.hash}
              </p>
            </div>

            <div className="shrink-0 flex flex-col items-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mb-2 relative"
                style={{
                  background: 'radial-gradient(circle, rgba(201,169,110,0.18), transparent 70%)',
                  border: '2px solid rgba(201,169,110,0.5)',
                }}>
                <div className="absolute inset-1 rounded-full" style={{ border: '1px dashed rgba(201,169,110,0.4)' }}/>
                {Icon.shield('w-9 h-9')}
              </div>
              <p className="text-[9px] font-grotesk font-bold uppercase tracking-[0.18em] text-center leading-tight"
                style={{ color: '#d4b87a' }}>Verificado<br/>por Cepa</p>
            </div>
          </div>

          <p className="text-center text-[10px] font-jakarta mt-6"
            style={{ color: 'rgba(201,169,110,0.4)' }}>
            cepa.wine · trazabilidad y autenticidad para vinos boutique · <span className="font-mono">{lot.short_code}</span>
          </p>
        </div>
      </div>
    </div>
  )
}
