'use client'
import { usePathname } from "next/navigation";

export default function CanonicalUrl(){
    const pathname = usePathname(); // گرفتن مسیر صفحه جاری
    const canonicalUrl = `https://rouyesh-ac.ir${pathname}`;
    return(<link rel="canonical" href={canonicalUrl} />)
}