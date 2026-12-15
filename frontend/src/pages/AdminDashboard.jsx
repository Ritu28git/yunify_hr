import { useCallback, useEffect, useState } from 'react';
import { LayoutDashboard, Mail, Briefcase, Building2, Compass, LogOut } from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { AdminOverviewTab } from '../components/admin/AdminOverviewTab';
import { AdminInquiriesTab } from '../components/admin/AdminInquiriesTab';
import { AdminServicesTab } from '../components/admin/AdminServicesTab';
import { AdminClientsTab } from '../components/admin/AdminClientsTab';
import { AdminVisionTab } from '../components/admin/AdminVisionTab';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'inquiries', label: 'Inquiries', icon: Mail },
  { id: 'services', label: 'Services', icon: Briefcase },
  { id: 'clients', label: 'Clients', icon: Building2 },
  { id: 'vision', label: 'Vision & Security', icon: Compass },
];

export const AdminDashboard = () => {
  const { admin, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [summary, setSummary] = useState(null);
  const [summaryError, setSummaryError] = useState('');

  const loadSummary = useCallback(async () => {
    setSummaryError('');
    try {
      const res = await apiRequest('/dashboard/summary', { auth: true });
      setSummary(res.data);
    } catch (err) {
      setSummaryError(err.message || 'Unable to fetch dashboard summary.');
    }
  }, []);

  useEffect(() => {
    loadSummary();
  }, [loadSummary]);

  return (
    <section className="min-h-[82vh] bg-brand-surface py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Admin Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-4xl bg-brand-navy px-7 py-6 text-white shadow-soft">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-cyan">
              Yunify Admin Console
            </span>
            <h1 className="mt-1 font-display text-2xl font-extrabold">
              Welcome, {admin?.name || 'Administrator'}
            </h1>
            <p className="text-xs text-white/70">{admin?.email}</p>
          </div>

          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign Out
          </button>
        </div>

        {/* Navigation Tabs */}
        <div role="tablist" aria-label="Admin sections" className="mt-6 flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  isSelected
                    ? 'bg-yunify-gradient text-white shadow-glow'
                    : 'border border-brand-navy/10 bg-white text-brand-navy/80 hover:border-brand-purple/30'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {summaryError && activeTab === 'overview' && (
          <div
            role="alert"
            className="mt-6 rounded-2xl border border-brand-magenta/40 bg-brand-magenta/10 p-4 text-sm text-brand-navy"
          >
            {summaryError}
          </div>
        )}

        <div className="mt-6">
          {activeTab === 'overview' && (
            <AdminOverviewTab
              summary={summary}
              onOpenInquiries={() => setActiveTab('inquiries')}
            />
          )}
          {activeTab === 'inquiries' && <AdminInquiriesTab onDataChanged={loadSummary} />}
          {activeTab === 'services' && <AdminServicesTab onDataChanged={loadSummary} />}
          {activeTab === 'clients' && <AdminClientsTab onDataChanged={loadSummary} />}
          {activeTab === 'vision' && <AdminVisionTab />}
        </div>
      </div>
    </section>
  );
};
