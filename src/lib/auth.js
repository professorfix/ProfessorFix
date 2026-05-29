import { supabase } from './supabaseClient'

export async function sendPhoneOtp(phone) {
  return supabase.auth.signInWithOtp({
    phone,
    options: {
      shouldCreateUser: true,
    },
  })
}

export async function verifyPhoneOtp(phone, token) {
  return supabase.auth.verifyOtp({
    phone,
    token,
    type: 'sms',
  })
}

export async function getCurrentSession() {
  return supabase.auth.getSession()
}

export async function signOut() {
  return supabase.auth.signOut({ scope: 'local' })
}
