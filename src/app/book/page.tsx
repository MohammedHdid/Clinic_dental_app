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
