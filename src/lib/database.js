import { supabase } from './supabaseClient'

export async function upsertCustomerProfile({ phone, fullName = null, address = null }) {
  const { data: userData, error: userError } = await supabase.auth.getUser()

  if (userError) {
    return { data: null, error: userError }
  }

  const user = userData.user

  if (!user) {
    return { data: null, error: new Error('No authenticated user found.') }
  }

  return supabase
    .from('customers')
    .upsert(
      {
        id: user.id,
        phone,
        full_name: fullName,
        address,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' },
    )
    .select()
    .single()
}

export async function getCustomerProfile() {
  const { data: userData, error: userError } = await supabase.auth.getUser()

  if (userError) {
    return { data: null, error: userError }
  }

  const user = userData.user

  if (!user) {
    return { data: null, error: new Error('No authenticated user found.') }
  }

  return supabase.from('customers').select('*').eq('id', user.id).maybeSingle()
}

export async function createBooking(booking) {
  return supabase.from('bookings').insert(booking).select().single()
}

export async function getMyBookings() {
  const { data: userData, error: userError } = await supabase.auth.getUser()

  if (userError) {
    return { data: null, error: userError }
  }

  const user = userData.user

  if (!user) {
    return { data: null, error: new Error('No authenticated user found.') }
  }

  return supabase
    .from('bookings')
    .select('*')
    .eq('customer_id', user.id)
    .order('created_at', { ascending: false })
}
