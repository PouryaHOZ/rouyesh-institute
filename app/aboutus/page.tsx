import Image from 'next/image'
import grassImage from '@/public/img/aboutus/grass-faded.png'
import rouyeshLogo from '@/public/img/Rouyesh Logo.png'
import halfSunImage from '@/public/img/aboutus/half-sun-faded.png'
export default function Aboutus(){
    return(<div className="flex flex-col gap-24 justify-center"><div className="bg-sky-100 object-cover h-[550px]"><Image src={grassImage} alt=""/><Image className="size-96 mx-auto bottom-80 relative"src={rouyeshLogo} alt=""/></div>
    <div><Image className="object-cover w-1/2 mx-auto" src={halfSunImage} alt=""/><h1>دو مأموریت داریم</h1><h2>ارائه آموزشی با کیفیت به هنرآموزان</h2><h2>ارائه خدمات ترجمه</h2></div>
    </div>)
}