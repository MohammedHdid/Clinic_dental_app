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
