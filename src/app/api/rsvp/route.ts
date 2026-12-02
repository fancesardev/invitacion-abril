import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { nombre, acompanantes, asistira, mensaje } = body;

    if (!nombre || typeof nombre !== "string" || nombre.trim().length < 2) {
      return NextResponse.json(
        { error: "El nombre es obligatorio" },
        { status: 400 }
      );
    }

    const rsvp = await db.rsvp.create({
      data: {
        nombre: nombre.trim(),
        acompanantes: Number(acompanantes) || 0,
        asistira: Boolean(asistira),
        mensaje: mensaje?.trim() || null,
      },
    });

    return NextResponse.json({ ok: true, id: rsvp.id });
  } catch (e) {
    console.error("[RSVP POST]", e);
    return NextResponse.json(
      { error: "No se pudo guardar la confirmación" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const count = await db.rsvp.count({ where: { asistira: true } });
    return NextResponse.json({ total: count });
  } catch (e) {
    console.error("[RSVP GET]", e);
    return NextResponse.json({ total: 0 });
  }
}
