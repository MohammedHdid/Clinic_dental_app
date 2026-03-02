const fs = require('fs');
const path = require('path');

const write = (p, content) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content.trim() + '\n');
};

write('src/components/Sidebar.tsx', 
import Link from 'next/link';
import { LayoutDashboard, Calendar, Users, Briefcase, BarChart, Settings } from 'lucide-react';

export default function Sidebar() {
  const links = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Appointments', href: '/appointments', icon: Calendar },
    { name: 'Patients', href: '/patients', icon: Users },
    { name: 'Services', href: '/services', icon: Briefcase },
    { name: 'Reports', href: '/reports', icon: BarChart },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <div className="w-64 bg-white border-r min-h-screen flex flex-col shadow-sm">
      <div className="p-6 border-b">
        <h1 className="text-xl font-bold text-blue-600">DentalClinic AI</h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link key={link.href} href={link.href} className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors">
              <Icon size={20} />
              <span className="font-medium">{link.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
);

write('src/app/layout.tsx', 
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Sidebar from '@/components/Sidebar'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Dental Clinic Mgmt',
  description: 'Manage appointments, patients, and AI integrations.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={\\ bg-slate-50 text-slate-900 flex\}>
        <Sidebar />
        <main className="flex-1 min-h-screen overflow-auto">
          {children}
        </main>
      </body>
    </html>
  )
}
);

write('src/app/page.tsx', 
export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/prisma';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Users, CheckCircle, XCircle } from 'lucide-react';

// Wait, I haven't implemented shadcn UI components yet so I better provide simple HTML cards.
// But I can write a simple Card component in src/components/ui
);

write('src/components/ui/Card.tsx', 
export function Card({ children, className = '' }: any) {
  return <div className={\g-white rounded-xl border shadow-sm \\}>{children}</div>;
}

export function CardHeader({ children, className = '' }: any) {
  return <div className={\p-6 pb-2 flex flex-row items-center justify-between \\}>{children}</div>;
}

export function CardTitle({ children, className = '' }: any) {
  return <h3 className={\	ext-sm font-medium text-slate-500 \\}>{children}</h3>;
}

export function CardContent({ children, className = '' }: any) {
  return <div className={\p-6 pt-0 \\}>{children}</div>;
}
);

write('src/app/page.tsx', 
export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/prisma';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Calendar, Users, CheckCircle, XCircle } from 'lucide-react';

export default async function Dashboard() {
  const today = new Date();
  today.setHours(0,0,0,0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const todayCount = await prisma.appointment.count({
    where: { startAt: { gte: today, lt: tomorrow } }
  });

  const tomorrowCount = await prisma.appointment.count({
      where: { startAt: { gte: tomorrow, lt: new Date(tomorrow.getTime() + 86400000) } }
  });

  const totalPatients = await prisma.patient.count();

  return (
    <div className="p-8 space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-slate-500 mt-2">Welcome back. Here is your clinic overview.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Today's Appointments</CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayCount}</div>
            <p className="text-xs text-slate-500 mt-1">Appointments scheduled for today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tomorrow's Appointments</CardTitle>
            <Calendar className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{tomorrowCount}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Patients</CardTitle>
            <Users className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPatients}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Confirmation Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">--%</div>
            <p className="text-xs text-slate-500 mt-1">Last 7 days</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
);
