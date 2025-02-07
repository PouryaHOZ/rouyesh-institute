import supabase from '@/app/lib/supabaseClient';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try{
    console.log('saving...')
    const { endpoint, keys, user_id } = await req.json();
    console.log('json parsed: ', endpoint, keys, user_id);
    // Save the subscription data to Supabase
    console.log('fetching data....');
    const { data, error } = await supabase
      .from('push_subscriptions')
      .insert([
        {
          id:user_id,
          endpoint,
          p256dh: keys.p256dh,
          auth: keys.auth,
        },
    ]);
    console.log('fetched, giving results...');
    console.log(error,data);

    if (error) throw error;
    } catch (error) {return NextResponse.json({ message: 'Error saving subscription', error }, { status: 500 })}

    return NextResponse.json({ message: 'Subscription saved successfully!' }, { status: 200 });
}
