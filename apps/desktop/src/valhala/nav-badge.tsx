// Valhala AI — insignia de la barra lateral (reemplaza el ala de Nous en GlobalNavWingBadge).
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
