/**
 * Geriye dönük uyumluluk re-export'u.
 * Yeni kod doğrudan `routeStore` import etmeli.
 * `activeFlightRoute` artık routeStore tarafından yönetilen mutable singleton'dır.
 */
export { activeFlightRoute } from './routeStore'
