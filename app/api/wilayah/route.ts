import { NextResponse } from 'next/server';

export async function GET() {
  const apiKey = process.env.BINDERBYTE_API_KEY;
  // Gunakan endpoint kabupaten yang umum
  const url = `https://api.binderbyte.com/v1/wilayah/kabupaten?api_key=${apiKey}`;
  
  try {
    const res = await fetch(url);
    const json = await res.json();
    
    // LOG INI AKAN MUNCUL DI TERMINAL VS CODE ANDA
    console.log("DEBUG API WILAYAH:", json); 

    // Kembalikan array data atau value (tergantung struktur API Anda)
    return NextResponse.json({ data: json.data || json.value || [] });
  } catch (error) {
    return NextResponse.json({ data: [] });
  }
}