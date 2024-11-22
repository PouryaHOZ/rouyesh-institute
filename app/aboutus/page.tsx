import Image from 'next/image'
import grassImage from '@/public/img/aboutus/grass-faded.png'
import rouyeshLogo from '@/public/img/Rouyesh Logo.png'
export default function Aboutus(){
    return(<div className="flex flex-col gap-24 justify-center"><div className="bg-sky-100 object-cover h-[550px]"><Image src={grassImage} alt=""/><Image className="size-96 mx-auto bottom-80 relative"src={rouyeshLogo} alt=""/></div>
    </div>)
}