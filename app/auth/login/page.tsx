'use client'
import { signIn } from "next-auth/react"
import { useState, useRef} from "react"
import { ArrowPathIcon } from '@heroicons/react/24/outline';
import Link from "next/link"
import { Metadata } from "next";

export const metadata: Metadata = {
description: "آموزشگاه رویش، جایی برای یادگیری و پیشرفت! تدریس زبان‌های انگلیسی، آلمانی، فرانسوی و ترکی استانبولی. خدمات ترجمه انگلیسی با کیفیت عالی. به هدف‌های علمی و شغلی‌تان نزدیک‌تر شوید. در کنار ما رشد کنید!",
};

export default function SignInPage() {
    const [showPassword, changeShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const rememberMeRef = useRef<HTMLInputElement>(null);
  const mobileRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('')

  const handleSubmit = async (e:  React.SyntheticEvent) => {
    setLoading(true)
    e.preventDefault()
    const mobile = mobileRef.current?.value
    const password = passwordRef.current?.value
    const res = await signIn("credentials", {
      callbackUrl: '/dashboard',
      mobile,
      password,
      rememberMe: (rememberMeRef.current?.checked?true:false),
    })

    if (res?.error) {
      setError("Invalid mobile number or password")
    }
  }

  return(<>
    <div className="relative top-1/2 translate-y-1/2 text-xl mx-auto flex flex-col items-center w-80 rounded-lg shadow-lg overflow-clip">
            <h1 className="text-3xl font-bold py-6 bg-sky-200 w-full text-center shadow-md">خوش آمدید!</h1>
            <form onSubmit={handleSubmit} className="flex flex-col bg-sky-50 gap-3 w-full h-full px-6 py-6">
                <input ref={mobileRef} required name="number" className="rounded-xl p-2 text-xl text-center shadow-sm button" type="number" placeholder="09xx-xxx-xxxx"/>
                <input ref={passwordRef} required name="password" className="rounded-xl p-2 text-xl text-center shadow-sm button" type={showPassword?"text":"password"} placeholder="رمزعبور"/>
                <div className="flex flex-col text-left">
                <label>مشاهده رمزعبور <input type="checkbox" onClick={()=>{changeShowPassword(!showPassword)}}/></label>
                <label>مرا به یاد داشته باش <input name="rememberme" ref={rememberMeRef} type="checkbox"/></label></div>
                <Link className="link" href='auth/login/forgot'>فراموشی رمزعبور</Link>
                <button className="button shadow-sm text-xl">ورود / ثبت نام</button>
                {error && <p>{error}</p>}
            </form>
        </div>
        <div style={{opacity:loading?'100%':'0%',pointerEvents:!loading?'none':'inherit'}} className="duration-500 absolute w-full h-full top-0 right-0 bg-slate-400 bg-opacity-50 flex justify-center items-center"><ArrowPathIcon className="size-16 animate-spin"/></div>
        </>)
}
