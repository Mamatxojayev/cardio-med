import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
const schema = z.object({ patientId: z.string().min(1), doctorId: z.string().min(1), scheduledAt: z.string().datetime(), patientNote: z.string().max(1000).optional() });
export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Noto‘g‘ri yoki yetarli bo‘lmagan ma’lumot.' }, { status: 400 });
  const { patientId, doctorId, scheduledAt, patientNote } = parsed.data;
  const [patient, doctor] = await Promise.all([prisma.user.findUnique({ where: { id: patientId } }), prisma.doctor.findUnique({ where: { id: doctorId } })]);
  if (!patient || !doctor) return NextResponse.json({ error: 'Bemor yoki shifokor topilmadi.' }, { status: 404 });
  const appointment = await prisma.appointment.create({ data: { patientId, doctorId, scheduledAt: new Date(scheduledAt), patientNote } });
  return NextResponse.json({ data: appointment }, { status: 201 });
}
