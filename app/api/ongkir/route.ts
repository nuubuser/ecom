import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const apiKey = process.env.BINDERBYTE_API_KEY;

    // Memastikan API Key tersedia
    if (!apiKey) {
      return NextResponse.json({ error: "API Key tidak ditemukan" }, { status: 500 });
    }

    // Menggunakan endpoint /v1/cost sesuai dokumentasi BinderByte untuk cek ongkir
    const url = `https://api.binderbyte.com/v1/cost?api_key=${apiKey}&courier=${body.courier}&origin=${body.origin}&destination=${body.destination}&weight=${body.weight}`;

    console.log("MENGIRIM REQUEST KE:", url);

    const response = await fetch(url, {
      method: 'GET', // BinderByte v1 cost umumnya menggunakan GET
      headers: { 'Accept': 'application/json' }
    });

    const rawText = await response.text();
    console.log("STATUS:", response.status);
    console.log("RESPONS MENTAH:", rawText);

    // Validasi respons mentah
    if (!rawText) {
      return NextResponse.json({ error: "Server BinderByte tidak memberikan respons" }, { status: 500 });
    }

    const data = JSON.parse(rawText);
    return NextResponse.json(data);

  } catch (error: any) {
    console.error("DEBUG ERROR:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}