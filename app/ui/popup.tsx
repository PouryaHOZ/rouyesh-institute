export function errorPopup(msg: string) {
    console.log('error retrived')
    return(<div className="flex bottom-10 right-10 w-64 h-24 bg-white rounded-2xl shadow-xl "><p>{msg}</p></div>
    )
}