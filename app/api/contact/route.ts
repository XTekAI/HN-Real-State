import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  const webhookUrl = process.env.WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { error: "WEBHOOK_URL no está configurado. Agrega la variable de entorno para recibir leads." },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      return NextResponse.json({ error: "El webhook respondió con un error." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "No se pudo contactar el webhook." }, { status: 502 });
  }
}
