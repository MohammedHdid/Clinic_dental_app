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
