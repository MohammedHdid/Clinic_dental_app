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
