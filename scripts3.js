const fs = require('fs');
const path = require('path');

const write = (p, content) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content.trim() + '\n');
};

write('src/components/CalendarComponent.tsx', 
'use client';

import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

export default function CalendarComponent({ appointments }: { appointments: any[] }) {
  const events = appointments.map((appt: any) => ({
    id: appt.id,
    title: \\ - \\,
    start: appt.startAt,
    end: appt.endAt,
    backgroundColor: appt.status === 'CONFIRMED' ? '#22c55e' : appt.status === 'CANCELLED' ? '#ef4444' : '#3b82f6',
  }));

  return (
    <div className="bg-white p-6 rounded-xl border shadow-sm h-full w-full">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="timeGridWeek"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay'
        }}
        events={events}
        selectable={true}
        editable={true}
        slotMinTime="08:00:00"
        slotMaxTime="20:00:00"
        height="100%"
      />
    </div>
  );
}
);

write('src/app/appointments/page.tsx', 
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
      <div className="flex-1 min-h-0">
        <CalendarComponent appointments={appointments} />
      </div>
    </div>
  );
}
);

write('src/app/patients/page.tsx', 
export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/prisma';
import { Card, CardContent } from '@/components/ui/Card';

export default async function PatientsPage() {
  const patients = await prisma.patient.findMany({
    orderBy: { lastInteraction: 'desc' }
  });

  return (
    <div className="p-8 space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Patients</h2>
        <p className="text-slate-500 mt-2">View and manage patient records.</p>
      </div>
      <Card>
        <CardContent className="p-0">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Phone</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Last Interaction</th>
              </tr>
            </thead>
            <tbody>
              {patients.map(p => (
                <tr key={p.id} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{p.fullName}</td>
                  <td className="px-6 py-4">{p.phone}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">{p.status}</span>
                  </td>
                  <td className="px-6 py-4">{p.lastInteraction?.toDateString() || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {patients.length === 0 && <div className="p-6 text-center text-gray-500">No patients found.</div>}
        </CardContent>
      </Card>
    </div>
  );
}
);

write('src/app/services/page.tsx', 
export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/prisma';
import { Card, CardContent } from '@/components/ui/Card';

export default async function ServicesPage() {
  const services = await prisma.service.findMany();

  return (
    <div className="p-8 space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Clinic Services</h2>
        <p className="text-slate-500 mt-2">Manage services available for booking.</p>
      </div>
      <Card>
        <CardContent className="p-0">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3">Service Name</th>
                <th className="px-6 py-3">Duration (min)</th>
                <th className="px-6 py-3">Buffer (min)</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {services.map(s => (
                <tr key={s.id} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{s.name}</td>
                  <td className="px-6 py-4">{s.durationMinutes}</td>
                  <td className="px-6 py-4">{s.bufferMinutes}</td>
                  <td className="px-6 py-4">{s.isActive ? 'Active' : 'Inactive'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {services.length === 0 && <div className="p-6 text-center text-gray-500">No services configured.</div>}
        </CardContent>
      </Card>
    </div>
  );
}
);

write('src/app/book/layout.tsx', 
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Book Appointment',
}

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={\\ bg-slate-50 text-slate-900 min-h-screen flex items-center justify-center p-4\}>
        {children}
      </body>
    </html>
  )
}
);

write('src/app/book/page.tsx', 
export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/prisma';

export default async function PublicBookingPage() {
  const services = await prisma.service.findMany({ where: { isActive: true } });
  
  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full border">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-blue-600">DentalClinic AI</h1>
        <p className="text-slate-500 mt-2">Book your next appointment online</p>
      </div>

      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
          <input type="text" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="John Doe" />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
          <input type="tel" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="+1234567890" />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Service</label>
          <select required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
            <option value="">Select a service</option>
            {services.map(s => (
              <option key={s.id} value={s.id}>{s.name} ({s.durationMinutes} min)</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Date</label>
          <input type="date" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>

        <button type="submit" className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors mt-4">
          Check Availability
        </button>
      </form>
    </div>
  );
}
);

write('src/app/settings/page.tsx', 
export default function SettingsPage() {
  return (
    <div className="p-8 space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
        <p className="text-slate-500 mt-2">Manage clinic preferences and integrations.</p>
      </div>
      <div className="bg-white p-6 rounded-xl border shadow-sm max-w-2xl">
        <h3 className="text-lg font-medium border-b pb-4 mb-4">n8n AI Integration</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Webhook URL</label>
            <input type="text" className="w-full px-4 py-2 border rounded-lg bg-gray-50" defaultValue={process.env.N8N_WEBHOOK_URL || ''} disabled />
            <p className="text-xs text-slate-500 mt-1">Configured via environment variables.</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">API Key for n8n to connect to Web App</label>
            <input type="password" className="w-full px-4 py-2 border rounded-lg bg-gray-50" defaultValue="************************" disabled />
          </div>
        </div>
      </div>
    </div>
  );
}
);

write('src/app/reports/page.tsx', 
export default function ReportsPage() {
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold tracking-tight">Reports (V1)</h2>
      <p className="text-slate-500 mt-2">Reports and analytics will appear here.</p>
      <div className="mt-8 flex items-center justify-center p-12 border-2 border-dashed rounded-xl bg-gray-50">
        <p className="text-gray-400">Basic V1 Reports generation under construction.</p>
      </div>
    </div>
  );
}
);
