import { NextResponse } from "next/server";
import { validateContactForm, type ContactFormData } from "@/lib/validateContactForm";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud no es JSON válido." },
      { status: 400 }
    );
  }

  const candidate = (body ?? {}) as Partial<Record<keyof ContactFormData, unknown>>;
  const formData: ContactFormData = {
    name: typeof candidate.name === "string" ? candidate.name : "",
    phone: typeof candidate.phone === "string" ? candidate.phone : "",
    email: typeof candidate.email === "string" ? candidate.email : "",
    interest:
      candidate.interest === "terreno" || candidate.interest === "casa" || candidate.interest === "unsure"
        ? candidate.interest
        : "unsure",
    message: typeof candidate.message === "string" ? candidate.message : "",
  };

  const validationErrors = validateContactForm(formData);
  if (Object.keys(validationErrors).length > 0) {
    return NextResponse.json(
      { error: "Los datos del formulario no son válidos. Revisa los campos e intenta de nuevo." },
      { status: 400 }
    );
  }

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
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      return NextResponse.json({ error: "El webhook respondió con un error." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "No se pudo contactar el webhook." }, { status: 502 });
  }
}
