import Image from "next/image";

export default function Home() {
  return (<>
	<div className="h-72 bg-gradient-to-b from-blue-100 to-green-50 shadow-sm">
		<p className="absolute right-1/2 translate-x-1/2 mt-5 text-2xl font-bold">رویش استعدادهای زبان</p>
		<div className="flex justify-evenly w-full absolute mt-52">
		<p className="text-4xl text-red-300">Hello</p>
		<p className="text-4xl text-sky-300">Salut</p>
		<p className="text-4xl text-amber-300">Hallo</p>
		<p className="text-4xl text-emerald-300">سلام</p>
		</div>
	</div>
  </>);
}
