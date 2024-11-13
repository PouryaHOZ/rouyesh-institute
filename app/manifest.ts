import type { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "آموزشگاه زبان رویش",
    short_name: "رویش",
    description: "آموزش زبان های خارجه و ترجمه",
    start_url: "/",
    icons: [
      {
        src: "icon/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png"
      },
      {
        src: "icon/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png"
      },
      {
        src: "/favicon.ico",
        sizes: "16x16",
        type: "image/x-icon"
      }
    ],
    display_override: ["fullscreen", "minimal-ui"],
    theme_color: "#ffffff",
    background_color: "#ffffff",
    display: "standalone",
    id: "/",
    dir: "rtl",
    lang: "fa",
    categories: ["business", "education"]
  }
}
  