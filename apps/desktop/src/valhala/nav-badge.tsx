// Valhala AI by Indtech — insignia y nombre de la barra lateral (reemplazan el ala y "Hermes Agent" de Nous).
import { COMPANY, PRODUCT_NAME } from './brand'
import valhalaIcon from './valhala-icon-128.png'

export function ValhalaNavBadge() {
  return (
    <img
      alt=""
      aria-hidden
      className="shrink-0 rounded-[6px]"
      data-slot="global-nav-badge"
      height={28}
      src={valhalaIcon}
      width={28}
    />
  )
}

/** "Valhala AI" con la firma "by Indtech" debajo, en versalitas espaciadas como el logo de Indtech. */
export function ValhalaNavBrand() {
  return (
    // El estilo va aquí y no en el CSS del tema, para que "BY INDTECH" quede debajo con cualquier tema.
    // El espacio entre los dos nombres es para lectores de pantalla y para copiar el texto.
    <span className="portal-nav-brand valhala-nav-brand" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
      <span>{PRODUCT_NAME}</span>{' '}
      <span
        className="valhala-nav-by"
        style={{ fontSize: '0.5625rem', fontWeight: 600, letterSpacing: '0.18em', opacity: 0.7, textTransform: 'uppercase' }}
      >
        by {COMPANY}
      </span>
    </span>
  )
}
