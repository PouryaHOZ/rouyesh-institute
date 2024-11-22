'use client'
import Image, { StaticImageData } from 'next/image'
import {useState, useEffect, useRef} from 'react'
import circleOutline from '@/public/utilities/circle-outline.svg'
import circleSolid from '@/public/utilities/circle-solid.svg'
import Popup from './popup'
const GAP:number = 16;

function ImageItem({src, i}:{src:StaticImageData, i:number}){
  const [showFull,setShowFull] = useState(false)
  return(<><Image onClick={()=>setShowFull(true)} className="bg-gray-200" style={{objectFit:'contain'}} key={"image-"+i} src={src} alt=""/>
                    <Popup show={showFull} setShow={setShowFull} onCancel={()=>{}}>
                      <Image style={{objectFit:'contain'}} src={src} alt=""/>
                    </Popup>
             </>)
}
export default function ImageShowcase({src}:{src:StaticImageData[]}){
  const n:number = src.length;
    const [width, setWidth] = useState(0);
    const [pos, setPos] = useState(0)
    const [circleState,setCircleState] = useState(Array(n).fill(0,0,n).fill(1,0,1))
    const [moveable,setMoveable]=useState(true);
    const containerRef = useRef<HTMLDivElement | null>(null);

    const movement=(where:boolean)=>{
      const jump:number = width + GAP
        let posN:number = pos/jump
        let newPos=0;

		if(where){
			newPos = posN?pos-jump:(n-1)*jump
    } else {
      newPos = posN>=n?0:pos-jump
    }
    setPos(newPos)
    const temp = circleState;
    posN = newPos/jump
    setCircleState(temp.fill(0,0,n).fill(1,posN,posN+1))
  }
  const jumper= (where:number)=>{
    const jump:number = width + GAP
    const pos = where
    const newPos = jump*pos;
    setPos(newPos)
    const temp = circleState;
    setCircleState(temp.fill(0,0,n).fill(1,pos,pos+1))
  }

    useEffect(()=>{
      if (containerRef.current){
          const width = containerRef.current.clientWidth;
          setWidth(width)
      }
    },[containerRef.current])

    useEffect(() => {
      if(moveable){
      const intervalId = setInterval(() => {
        movement(true);
      }, 5000);
    
      // Clear the interval when the component unmounts
      return () => clearInterval(intervalId);}
    }, [containerRef.current, pos, width, moveable]);

    return(<div className="overflow-clip rounded-2xl border-gray-200 border-2  shadow-md w-full max-h-96" ref={containerRef}><div style={{left:pos}} className="max-h-96 duration-500 flex gap-4 relative">
          {src.map((e,i)=>{
             return (<ImageItem i={i} src={e} key={"image-item-"+i}/>)
           })}</div>
           <div style={{width:width+"px"}} className="absolute w-fit flex justify-center gap-2">
            {src.map((e,i)=>{
              return <Image onClick={()=>{
                setMoveable(false);
                jumper(i)
              }} style={{width:(circleState[i]?"16":"12")+"px",height:(circleState[i]?"16":"12")+"px",bottom:(!circleState[i]?"16":"20")+"px"}} className="hover:cursor-pointer relative" key={"circle-"+i} src={circleState[i]?circleSolid:circleOutline} alt=""/>
            })}
           </div>
        </div>)
}