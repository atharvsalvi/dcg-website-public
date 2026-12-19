import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server'; // Automatically uses your existing Supabase setup!

export async function GET() {
  try {
    const supabase = await createClient();
    
    // Attempt to fetch from Supabase table
    const { data, error } = await supabase
      .from('survey_responses')
      .select('*')
      .order('timestamp', { ascending: false });

    if (error) {
      if (error.code === '42P01') {
         // Gracefully handle if the table doesn't exist yet before user runs SQL command
         console.warn('Supabase survey_responses table not found yet.');
         return NextResponse.json([]);
      }
      throw error;
    }
    
    return NextResponse.json(data || []);
  } catch (error) {
    console.error('Error reading from Supabase:', error);
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const body = await req.json();
    
    const { data, error } = await supabase
      .from('survey_responses')
      .insert([
        {
          q1: body.q1,
          q2: body.q2,
          q3: body.q3,
          q4: body.q4,
          q5: body.q5
        }
      ])
      .select();

    if (error) throw error;
    
    return NextResponse.json({ success: true, entry: data[0] });
  } catch (error) {
    console.error('Error saving to Supabase:', error);
    return NextResponse.json({ error: 'Failed to save data' }, { status: 500 });
  }
}
