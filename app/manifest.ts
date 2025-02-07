import type { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "آموزشگاه زبان رویش",
    short_name: "زبان رویش",
    description: "آموزش زبان های خارجه و ترجمه",
    start_url: "/dashboard",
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
    screenshots: [
      {
        src:'/img/screenshot-wide.jpg',
        form_factor:'wide',
        sizes:'1308x736',
        type: "image/jpg",
      },{
        src:'/img/screenshot-narrow.jpg',
        form_factor:'narrow',
        sizes:'412x732',
        "type": "image/jpg",
      },
    ],
    shortcuts: [
    {
      icons: [
        {
          src:'/icon/home.svg',
          type:'image/svg',
          sizes:'150x150',
        }
      ],
      name: "داشبورد",
      url: "/dashboard",
    },
    {
      icons: [
        {
          src:'/icon/academic-cap.svg',
          type:'image/svg',
          sizes:'150x150',
        }
      ],
      name: "دوره ها",
      url: "/dashboard/courses",
    },
    {
      icons: [
        {
          src:'/icon/language.svg',
          type:'image/svg',
          sizes:'150x150',
        }
      ],
      name: "ترجمه ها",
      url: "/dashboard/translations",
    },
    {
      icons: [
        {
          src:'/icon/shopping-cart.svg',
          type:'image/svg',
          sizes:'150x150',
        }
      ],
      name: "فروشگاه",
      url: "/dashboard/shop",
    }
    ],
    scope:'/',
    launch_handler:{
      client_mode:'auto'
    },
    dir:'rtl',
    lang:'fa',
    id:'/dashboard',
    orientation:'any',
    display_override:['window-controls-overlay', 'standalone'],
    theme_color: "#fff",
    background_color: "#fff",
    display: "standalone",
  }
}
  