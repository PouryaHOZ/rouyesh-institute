import Image from 'next/image'
import {CommentOverInstitute} from '@/app/lib/definitions'
export default function InsightCommentBox({box}:{box:CommentOverInstitute}){
    const {profile, name, position, comment} = box;
    return(<div className="flex flex-col justify-center text-black w-96 items-center shadow-lg h-fit p-4 rounded-xl bg-gray-400 bg-opacity-25">
        <div className="flex flex-row-reverse w-full justify-evenly border-b-2 border-black">
            <Image className="size-16 rounded-full" src={profile} alt=''/>
            <div className="flex flex-col">
                <h1 className="font-bold text-xl">{name}</h1>
                <h2 className="font-bold text-sm">{position}</h2>
            </div>
        </div>
        <p className="text-lg w-fit mt-4">&quot;{comment}&quot;</p>
    </div>)
}