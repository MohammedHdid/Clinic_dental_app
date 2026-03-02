export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/prisma';
import CalendarComponent from '@/components/CalendarComponent';

export default async function AppointmentsPage() {
  const appointments = await prisma.appointment.findMany({
    include: { patient: true, service: true },
    where: { status: { not: 'CANCELLED' } }
  });

  return (
    <div className="p-8 h-screen flex flex-col">
      <div className="mb-6">
        <h2 className="text-3xl font-bold tracking-tight">Appointments</h2>
        <p className="text-slate-500 mt-2">Manage clinic schedule and bookings.</p>
      </div>
      <div className="flex-1 min-h-0 bg-white rounded-xl">
        <CalendarComponent appointments={appointments} />
      </div>
    </div>
  );
}
