import supabase from '@/app/lib/supabaseClient'
import bcrypt from 'bcryptjs'
import { nanoid } from 'nanoid';

export async function GetDateAPI() {
    let date = '';
    try {
      const res = await fetch('https://api.codebazan.ir/time-date/?td=date');
      date = await res.text();
    } catch (error) {
      console.error('Error fetching date:', error);
      date = 'Error fetching date';
    }
  
    return date
}

export async function findUserByMobile(mobile:number){
  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('mobile', mobile)
      .single();

    if (error) {
      throw error;
    } else if(user) return user;
  } catch (error) {
    console.error('Error fetching user:', error);
  }
}

export async function createUser({ mobile, password}:{mobile:number, password:string}){
  try {
    const passwordHashed = await bcrypt.hash(password, 12)
    const id = nanoid()

    const { data: user, error } = await supabase
      .from('users')
      .insert([{ id:id, mobile:mobile, password:passwordHashed }])
      .single();  

      console.log(user)

    if (error) {
      throw error;
    }

    return {id:id, mobile:mobile};
  } catch (error) {
    console.error('Error creating user:', error);
    return null;
  }
}

export async function getUserById(id: string) {
  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw error;
    } else if(user) return user;
  } catch (error) {
    console.error('Error fetching user:', error);    
  }
}

export function getCookie(cookieName: string) {
  const cookies = document.cookie.split('; ');
  for (const cookie of cookies) {
    const [name, value] = cookie.split('=');
    if (name === cookieName) {
      return JSON.parse(decodeURIComponent(value));
    }
  }
  return null;
}
