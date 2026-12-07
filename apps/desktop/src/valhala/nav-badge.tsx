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
    <span className="portal-nav-brand valhala-nav-brand">
      <span>{PRODUCT_NAME}</span>
      <span className="valhala-nav-by">by {COMPANY}</span>
    </span>
  )
}
