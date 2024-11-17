import supabase from '@/app/lib/supabaseClient'
import bcrypt from 'bcryptjs'
import { nanoid } from 'nanoid';
import { updateUser } from './definitions';

export async function GetDateAPI(): Promise<string> {
    let date = '';
    try {
      const res = await fetch('https://api.codebazan.ir/time-date/?td=date');
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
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

      console.log(user)

    if (error) {
      throw error;
    } else if(user) return user;
  } catch (error) {
    console.error('Error fetching user (login):', error);
  }
}

export async function createUser({ mobile, password}:{mobile:number, password:string}){
  try {
    const passwordHashed = await bcrypt.hash(password, 12)
    const id = nanoid()

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { data: user, error } = await supabase
      .from('users')
      .insert([{ id:id, mobile:mobile, password:passwordHashed }])
      .single();  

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
    console.error('Error fetching user (signup):', error);    
  }
}

export async function updateUserData({id, userData}: {id:string, userData:updateUser}){
  if (!id) {
    throw new Error('id is null');
  }
  
  try {
    const {data: user, error} = await supabase
    .from('users')
    .update(userData)
    .eq('id',id)
    .single();
    
    if (error) throw error;
    if (!user) throw new Error('User not found');
    return user;
  } catch (error) {
    console.error('Error updating user:', error);  
  }
}

export async function checkFileExists(fileName: string, path: string) {
  try {
    const { data: fileExists, error } = await supabase
      .storage
      .from('rouyesh-bucket-A')
      .list(path, {
        search: fileName, // Search for the file in the directory
      });

    if (error) {
      throw error;
    }

    return fileExists && fileExists.length > 0;
  } catch (error) {
    console.error('Error checking file existence:', error);
    return false;
  }
}
export async function uploadProfileImage({id, file }:{id:string, file: File | null}) {
  
  if (!id || !file) {
    throw new Error('id or file is null');
  }
  
  try {
    const {data: dataCheck, error: errorCheck} =await supabase.storage
    .from('rouyesh-bucket-A')
    .list("profile-images", {
      search: id, // Search for the file in the directory
    });
    
    if (errorCheck) throw errorCheck
    if (dataCheck && dataCheck.length > 0) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const {data, error} = await supabase.storage
      .from('rouyesh-bucket-A')
      .remove([`profile-images/${id}`]);
      if (error) throw error
    }
    const { data, error } = await supabase.storage
      .from('rouyesh-bucket-A')
      .upload(`profile-images/${id}`, file);

    if (error) {
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Error uploading file:', error);
  }
}

export function getFile( file: string){
  try {
    const { data } = supabase.storage
      .from('rouyesh-bucket-A')
      .getPublicUrl(file);
    return data
  } catch(error) {
    console.error('Error uploading file:', error);
  }
}

export async function uploadFile(file: File, path: string){
  try {
    const {data, error} = await supabase.storage
      .from('rouyesh-bucket-A')
      .upload(path, file);
    if (error) throw error
    return data
  } catch(error) {
    console.error('Error uploading file:', error);
  }
}