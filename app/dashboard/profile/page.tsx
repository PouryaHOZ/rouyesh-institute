import { getUserById } from '@/app/lib/actions'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/authOptions'
import DataScroller from '@/app/ui/profile/data-scroller'
export default async function Dashboard() {
    const session = await getServerSession(authOptions)
    const userId = session?session.user.id:null
    const userData = await getUserById(userId)
    return (<>
        <DataScroller userData={userData} userId={userId}/>
        </>)
}