'use client'
import {shopList} from '@/app/lib/placeholder-data'
import {useState} from 'react'
export default function Dashboard() {
    const [lang, setLang] = useState(0)
    const [classType,setClassType] = useState(0)
    
    return (
        <div className="w-full px-5 pt-5 font-bold">
            <h1 className="text-3xl border-b-4 border-emerald-300 shadow-sm pb-2 flex gap-2 font-bold w-fit">فروشگاه</h1>
            <div className="flex flex-col items-center w-full gap-5">
                <div className="flex gap-2 border-b-4 border-indigo-200 shadow-sm w-96 justify-center">{shopList.map((e,i)=>{
                    return <button key={'class-type-button-'+i} className={"text-xl font-bold px-5 py-5 w-24 "+
                        (classType===i?' bg-indigo-200 shadow-md ' : ' bg-indigo-50 ')}
                        onClick={()=>{setClassType(i)}}>{e.title}</button>
                })}</div>
                <label className="text-xl">زبان: <select className="bg-white border-indigo-100 border-2 hover:bg-indigo-50 shadow-md" onChange={(e)=>{setLang(Number(e.target.value))}}>
                    <option value={0}>همه</option>
                    <option value={1}>انگلیسی</option>
                    <option value={2}>ترکی</option>
                    <option value={3}>فرانسوی</option>
                    <option value={4}>آلمانی</option>
                </select></label>
                <div className="flex flex-wrap gap-2">{shopList.map((j,k)=>{
                    return (<>{
                        j.list.map((e,i)=>{
                            return (<div key={'shop-list-'+k+'-item-'+i} className={"rounded-2xl flex flex-col gap-5 items-center px-2 py-2 w-96 border-4 "+ (!k?" border-sky-200 ":" border-orange-200 ")}
                            style={{display:((lang===e.lang || lang == 0)&& classType===k?"inherit":"none")}}>
                                <h1 className="text-3xl border-b-4 border-red-100 shadow-sm">{e.title}</h1>
                                <div className="flex flex-col w-full justify-start text-right">
                                    <h2 className="text-xl">زبان دوره: {e.lang===1?"انگلیسی":e.lang===2?"ترکی":e.lang===3?"فرانسوی":"آلمانی"}</h2>
                                    <h2>هزینه دوره: {e.price}</h2>
                                </div>
                            </div>)
                        })}</>)
                })}</div>
            </div>
        </div>
    )
}