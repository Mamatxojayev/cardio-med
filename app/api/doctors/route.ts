import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url); const q = searchParams.get('q')?.trim();
  const doctors = await prisma.doctor.findMany({ where: q ? { OR: [{ fullName: { contains: q, mode: 'insensitive' } }, { specialty: { contains: q, mode: 'insensitive' } }] } : {}, include: { clinic: true }, orderBy: { createdAt: 'desc' } });
  return NextResponse.json({ data: doctors });
}
