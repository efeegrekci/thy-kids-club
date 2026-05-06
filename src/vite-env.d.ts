/// <reference types="vite/client" />

// unplugin-icons: tüm import'ları SVG string olarak alıyoruz (?raw query)
declare module '~icons/*' {
  const svg: string
  export default svg
}

declare module '*.module.css' {
  const classes: Record<string, string>
  export default classes
}

declare module '*.css' {
  const content: string
  export default content
}
