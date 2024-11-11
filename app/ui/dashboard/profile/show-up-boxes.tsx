'use client'
import { Dispatch, SetStateAction, useRef } from "react"

interface userData{
    fname: string | undefined,
    email: string | undefined,
    number: string | undefined,
    location: string | undefined,
    profileimage: string | undefined,
    password: string | undefined,
}

export default function ShowingUpBoxes({showBoxes, setShowBoxes, userData}:{showBoxes:number, setShowBoxes:Dispatch<SetStateAction<number>>, userData: userData}){
    const fnameRef = useRef<HTMLInputElement>(null)
    const emailRef = useRef<HTMLInputElement>(null)
    const numberRef = useRef<HTMLInputElement>(null)
    const locationRef = useRef<HTMLTextAreaElement>(null)
    const passwordOldRef = useRef<HTMLInputElement>(null)
    const passwordNewRef = useRef<HTMLInputElement>(null)
    const passwordNewRepRef = useRef<HTMLInputElement>(null)

    return(<div style={{opacity:showBoxes!==0?'100%':'0%', pointerEvents:showBoxes!==0?'auto':'none'}}>
        <div className="bg-white z-50 flex gap-2 p-5 absolute right-1/2 translate-x-1/2 top-1/2 -translate-y-1/2 shadow-2xl rounded-2xl duration-500">
        <button onClick={()=>{setShowBoxes(0)}}>x</button>
        <div style={{display:showBoxes===1?'block':'none'}}>
            <input ref={fnameRef} type='text' placeholder="نام کامل" defaultValue={userData.fname}/>
            <button onClick={()=>{userData.fname = fnameRef.current?.value; setShowBoxes(0)}} type="submit">ذخیره</button>
        </div>
        <div style={{display:showBoxes===2?'block':'none'}}>
            <input ref={emailRef} type='email' placeholder="ایمیل" defaultValue={userData.email}/>
            <button onClick={()=>{userData.fname = emailRef.current?.value; setShowBoxes(0)}} type="submit">ذخیره</button>
        </div>
        <div style={{display:showBoxes===3?'block':'none'}}>
            <input ref={numberRef} type='number' placeholder="09xx-xxx-xxxx" defaultValue={userData.number}/>
            <button onClick={()=>{userData.number = numberRef.current?.value; setShowBoxes(0)}} type="submit">ذخیره</button>
        </div>
        <div style={{display:showBoxes===4?'block':'none'}}>
            <textarea ref={locationRef} placeholder="محل سکونت" defaultValue={userData.location}/>
            <button onClick={()=>{userData.location = locationRef.current?.value; setShowBoxes(0)}} type="submit">ذخیره</button>
        </div>
        <div className="flex flex-col gap-2" style={{display:showBoxes===5?'block':'none'}}>
            <input ref={passwordOldRef} type="password" placeholder="رمزعبور الان"/>
            <input ref={passwordNewRef} type="password" placeholder="رمزعبور جدید"/>
            <input ref={passwordNewRepRef} type="password" placeholder="تکرار رمزعبور جدید"/>
            <button onClick={()=>{
                if (passwordOldRef.current?.value===userData.password){
                    if (passwordNewRef.current?.value === passwordOldRef.current?.value){
                        alert('رمزعبور جدید با رمزعبور قبلی یکسان است')
                    } else if (passwordNewRef.current?.value===passwordNewRepRef.current?.value){
                        userData.password = passwordNewRef.current?.value
                        setShowBoxes(0)
                    } else {
                        alert('رمزعبور ها یکسان نیستند')
                    }
                } else {
                    alert('رمزعبور صحیح نیست')
                }
            }} type="submit">ذخیره</button>
        </div>
        <div className="flex flex-col gap-2" style={{display:showBoxes===6?'block':'none'}}>
            <button>فعال سازی رمزعبور با شماره تماس</button>
            <button>فعال سازی رمزعبور با ایمیل</button>
        </div>
    </div>
    
    <div onClick={()=>{setShowBoxes(0)}} className="absolute top-0 z-10 bg-gray-300 bg-opacity-50 w-full h-full duration-500"/>
    </div>);
}