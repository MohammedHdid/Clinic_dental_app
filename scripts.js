const fs = require('fs');
const path = require('path');

const write = (p, content) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content.trim() + '\n');
};

write('src/app/api/patients/upsert/route.ts', 
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, phone } = body;
    if (!phone || !fullName) return NextResponse.json({ error: 'Missing phone or fullName' }, { status: 400 });
    
    const patient = await prisma.patient.upsert({
      where: { phone },
      update: { fullName, lastInteraction: new Date() },
      create: { fullName, phone, lastInteraction: new Date() }
    });
    return NextResponse.json(patient);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
);

write('src/app/api/appointments/route.ts', 
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const overlapping = await prisma.appointment.findFirst({
      where: {
        clinicId: data.clinicId,
        status: { in: ['BOOKED', 'CONFIRMED'] },
        OR: [
          { startAt: { lt: new Date(data.endAt) }, endAt: { gt: new Date(data.startAt) } }
        ]
      }
    });
    if (overlapping) return NextResponse.json({ error: 'Time slot is taken' }, { status: 409 });
    
    const appointment = await prisma.appointment.create({
      data: {
        clinicId: data.clinicId,
        patientId: data.patientId,
        serviceId: data.serviceId,
        startAt: new Date(data.startAt),
        endAt: new Date(data.endAt),
        source: data.source || 'WEB',
        notes: data.notes
      }
    });

    return NextResponse.json(appointment);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function GET(req: Request) {
    const url = new URL(req.url);
    const start = url.searchParams.get('start');
    const end = url.searchParams.get('end');
    const appointments = await prisma.appointment.findMany({
        where: {
            startAt: { gte: start ? new Date(start) : undefined },
            endAt: { lte: end ? new Date(end) : undefined }
        },
        include: { patient: true, service: true }
    });
    return NextResponse.json(appointments);
}
);

write('src/app/api/appointments/[id]/route.ts', 
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const updates = await req.json();
    const appt = await prisma.appointment.update({
      where: { id: params.id },
      data: updates
    });
    return NextResponse.json(appt);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
);

write('src/app/api/availability/route.ts', 
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { addMinutes, isBefore } from 'date-fns';

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const dateStr = url.searchParams.get('date');
    const clinicId = url.searchParams.get('clinicId');
    if (!dateStr || !clinicId) return NextResponse.json({ error: 'Missing date or clinicId' }, { status: 400 });

    const startOfDay = new Date(dateStr + 'T00:00:00Z');
    const endOfDay = new Date(dateStr + 'T23:59:59Z');
    const appointments = await prisma.appointment.findMany({
        where: { clinicId, status: { in: ['BOOKED', 'CONFIRMED'] }, startAt: { gte: startOfDay, lte: endOfDay } }
    });

    const slots = [];
    let current = new Date(dateStr + 'T09:00:00Z');
    const end = new Date(dateStr + 'T17:00:00Z');

    while (isBefore(current, end)) {
        const slotEnd = addMinutes(current, 15);
        const isConflict = appointments.some(a => a.startAt < slotEnd && a.endAt > current);
        if (!isConflict) {
            slots.push({ startAt: current.toISOString(), endAt: slotEnd.toISOString() });
        }
        current = addMinutes(current, 15);
    }

    return NextResponse.json({ slots });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
);

write('src/app/api/webhooks/appointment-event/route.ts', 
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  return NextResponse.json({ success: true });
}
);
