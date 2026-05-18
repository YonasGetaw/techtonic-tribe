import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { email, password, first_name, last_name, department } = await request.json();

    // Requires SUPABASE_SERVICE_ROLE_KEY to bypass RLS and create users on backend
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseServiceKey) {
      return NextResponse.json(
        { error: 'Server configuration error. SUPABASE_SERVICE_ROLE_KEY is missing.' },
        { status: 500 }
      );
    }

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    });

    // 1. Create the user in Auth
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Auto-confirm
      user_metadata: {
        first_name,
        last_name
      }
    });

    if (authError) throw authError;

    // 2. Insert into profiles with 'instructor' role
    if (authData.user) {
      const { error: profileError } = await supabaseAdmin
        .from('profiles')
        .insert([{
          id: authData.user.id,
          email,
          first_name,
          last_name,
          department,
          role: 'instructor',
          status: 'active'
        }]);

      if (profileError) {
        // If profile creation fails, we should ideally rollback the user creation,
        // but for simplicity, we'll just return the error.
        throw profileError;
      }
    }

    return NextResponse.json({ success: true, user: authData.user });

  } catch (error: any) {
    console.error('Error creating instructor:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create instructor' },
      { status: 400 }
    );
  }
}
