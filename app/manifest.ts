import type { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "آموزشگاه زبان رویش",
    short_name: "آموزشگاه رویش",
    description: "آموزش زبان های خارجه و ترجمه",
    start_url: "/",
    icons: [
      {
        src: "/icon/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose:'any',
      },
      {
        src: "/icon/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose:'any',
      },
      {
        src: "/icon/rouyesh-logo-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose:'maskable',
      },
      {
        src: "/icon/rouyesh-logo-monochrome.png",
        sizes: "512x512",
        type: "image/png",
        purpose:'monochrome',
      },
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
        purpose:'any',
      }
    ],
    shortcuts: [
    {
      name: "داشبورد",
      url: "/dashboard",
    },
    {
      name: "دوره ها",
      url: "/dashboard/courses",
    },
    {
      name: "ترجمه ها",
      url: "/dashboard/translations",
    },
    {
      name: "فروشگاه",
      url: "/dashboard/shop",
    }
    ],
    dir:'rtl',
    lang:'fa',
    id:'/',
    orientation:'any',
    display_override:['window-controls-overlay',"minimal-ui"],
    theme_color: "#fff",
    background_color: "#fff",
    display: "standalone",
  }
}
  