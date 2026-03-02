'use client';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

export default function CalendarComponent({ appointments }: { appointments: any[] }) {
  const events = appointments.map((appt: any) => ({
    id: appt.id,
    title: `${appt.patient?.fullName || 'Patient'} - ${appt.service?.name || 'Service'}`,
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
