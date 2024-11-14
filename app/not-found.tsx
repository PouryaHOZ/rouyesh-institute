import Link from 'next/link';
import { ArrowLongRightIcon } from '@heroicons/react/24/outline';

export default function NotFound(){
	return (<>
	<div className="app-top"/>
	<div className='-top-14 relative'><div className="container relative top-[50vh] flex-col flex gap-5 -translate-y-1/2 mx-auto">
		<h3 className='text-red-500 text-3xl font-bold sm:text-4xl text-center'>404</h3>
		<h1 className=" text-4xl sm:text-5xl mb-8 text-center font-bold">این صفحه وجود ندارد</h1>
		<Link className="link text-xl text-amber-700 flex gap-2 w-fit mx-auto lg:mx-auto items-center green-button" href='/'><ArrowLongRightIcon className="size-10"/>برگشت به صفحه اصلی</Link>
	</div></div>
	</>)
}