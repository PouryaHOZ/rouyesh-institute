'use client';
import Link from 'next/link'
import {useState} from 'react'
export default function Login(){
    const [showPassword, changeShowPassword] = useState(false);
    return(<div className="relative top-1/2 translate-y-1/2 mx-auto flex flex-col items-center w-64 rounded-lg shadow-lg overflow-clip">
            <h1 className="text-2xl font-bold py-2 bg-sky-200 w-full text-center shadow-md">خوش آمدید!</h1>
            <form className="flex flex-col bg-sky-50 gap-3 w-full h-full px-6 py-6">
                <input name="number" className="rounded-xl px-2 text-lg text-center shadow-sm button" type="number" placeholder="09xx-xxx-xxxx"/>
                <input name="password" className="rounded-xl px-2 text-lg text-center shadow-sm button" type={showPassword?"text":"password"} placeholder="رمزعبور"/>
                <div className="flex flex-col text-left">
                <label>مشاهده رمزعبور <input type="checkbox" onClick={()=>{changeShowPassword(!showPassword)}}/></label>
                <label>مرا به یاد داشته باش <input name="rememberme" type="checkbox"/></label></div>
                <Link className="link" href='/login/forgot'>فراموشی رمزعبور</Link>
                <button className="button shadow-sm">ورود / ثبت نام</button>
            </form>
        </div>)
}