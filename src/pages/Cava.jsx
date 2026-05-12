import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icons.jsx'

function fmtAdded(iso) {
  const d = new Date(iso)
  return d.toLocaleDateString('es-AR', { day: '2-digit', month: 'short', year: 'numeric' })
}

export default function Cava() {
  const navigate = useNavigate()
  const [cellar, setCellar] = useState([])

  useEffect(() => {
    setCellar(JSON.parse(localStorage.getItem('cepa_cellar') || '[]'))
  }, [])

  function removeItem(short_code) {
    const next = cellar.filter(i => i.short_code !== short_code)
    setCellar(next)
    localStorage.setItem('cepa_cellar', JSON.stringify(next))
  }

  return (
    <div className="min-h-screen pb-12" style={{ background: '#1a1a1a' }}>
      {/* Header */}
      <div className="relative px-5 pt-11 pb-7 overflow-hidden">
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at top, rgba(201,169,110,0.12), transparent 60%)' }}/>
        <div className="relative">
          <div className="flex items-center justify-between mb-7">
            <button onClick={() => navigate('/')}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-grotesk font-semibold transition-all active:scale-[0.97]"
              style={{ background: '#1c1c1c', color: '#d4b87a', border: '1px solid #2a2a2a' }}>
              {Icon.arrowLeft('w-4 h-4')} Volver
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #c0392b, #8b2434)',
                  border: '1px solid rgba(201,169,110,0.25)',
                }}>
                {Icon.wine('w-4 h-4 text-white')}
              </div>
              <span className="text-white/80 text-xs font-grotesk font-semibold tracking-widest uppercase">Cepa</span>
            </div>
          </div>

          <div className="text-center">
            <p className="text-[11px] font-grotesk font-bold tracking-[0.3em] uppercase mb-3"
              style={{ color: '#d4b87a' }}>Tu colección</p>
            <h1 className="font-serif italic font-medium text-white text-5xl leading-tight mb-2 drop-shadow-lg">
              Mi cava
            </h1>
            <p className="text-sm font-jakarta" style={{ color: '#999' }}>
              {cellar.length === 0
                ? 'Tu biblioteca de vinos guardados'
                : `${cellar.length} ${cellar.length === 1 ? 'vino guardado' : 'vinos guardados'}`}
            </p>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="max-w-lg mx-auto px-4">
        {cellar.length === 0 ? (
          <div className="rounded-3xl px-6 py-12 text-center"
            style={{ background: '#1c1c1c', border: '1px solid #2a2a2a' }}>
            <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center"
              style={{ background: 'rgba(201,169,110,0.10)', color: '#d4b87a', border: '1px solid rgba(201,169,110,0.2)' }}>
              {Icon.bottle('w-7 h-7')}
            </div>
            <h2 className="font-grotesk font-bold text-white text-base mb-1">Tu cava está vacía</h2>
            <p className="text-xs font-jakarta leading-relaxed mb-5" style={{ color: '#888' }}>
              Escaneá el QR de tus vinos preferidos y guardalos acá para tenerlos siempre a mano.
            </p>
            <Link to="/"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-grotesk font-bold transition-all active:scale-[0.97]"
              style={{
                background: 'linear-gradient(135deg, #c9a96e 0%, #9a7c4a 100%)',
                color: '#1a1a1a',
                boxShadow: '0 6px 20px rgba(201,169,110,0.3)',
              }}>
              Ver vino de muestra
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {cellar.map(item => (
              <div key={item.short_code} className="rounded-3xl overflow-hidden flex items-stretch"
                style={{ background: '#1c1c1c', border: '1px solid #2a2a2a' }}>
                <Link to={`/wine/${item.short_code}`}
                  className="flex items-center gap-4 flex-1 px-4 py-4 min-w-0">
                  {item.image_url ? (
                    <img src={item.image_url} alt={item.name}
                      className="h-20 w-12 object-contain shrink-0 drop-shadow-md"/>
                  ) : (
                    <div className="w-12 h-20 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: 'rgba(192,57,43,0.2)', color: '#e04e5b' }}>
                      {Icon.bottle('w-6 h-6')}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-grotesk font-bold tracking-[0.18em] uppercase mb-0.5"
                      style={{ color: '#d4b87a' }}>{item.winery}</p>
                    <h3 className="font-serif italic font-medium text-white text-lg leading-tight truncate">
                      {item.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                      {item.variety && (
                        <span className="text-[10px] font-jakarta font-semibold px-2 py-0.5 rounded-full"
                          style={{ background: 'rgba(255,255,255,0.08)', color: '#ccc' }}>{item.variety}</span>
                      )}
                      {item.vintage_year && (
                        <span className="text-[10px] font-jakarta font-semibold px-2 py-0.5 rounded-full"
                          style={{ background: 'rgba(201,169,110,0.15)', color: '#d4b87a' }}>{item.vintage_year}</span>
                      )}
                    </div>
                    <p className="text-[10px] font-jakarta mt-1.5" style={{ color: '#666' }}>
                      Guardado el {fmtAdded(item.added_at)}
                    </p>
                  </div>
                </Link>
                <button onClick={() => removeItem(item.short_code)}
                  className="px-4 flex items-center justify-center transition-colors active:scale-90"
                  style={{ color: '#777', borderLeft: '1px solid #2a2a2a' }}
                  aria-label="Quitar de la cava">
                  {Icon.trash('w-4 h-4')}
                </button>
              </div>
            ))}
          </div>
        )}

        <p className="text-center text-[11px] font-jakarta mt-8" style={{ color: '#666' }}>
          Tu cava se guarda en este dispositivo · <span className="font-semibold" style={{ color: '#999' }}>Powered by Cepa</span>
        </p>
      </div>
    </div>
  )
}
