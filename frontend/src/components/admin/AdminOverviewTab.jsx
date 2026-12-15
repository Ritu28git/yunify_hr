import { Briefcase, Building2, Mail, Inbox } from 'lucide-react';

const STATUS_BADGE = {
  new: 'bg-brand-cyan/15 text-brand-navy border-brand-cyan/40',
  in_review: 'bg-brand-blue/15 text-brand-blue border-brand-blue/30',
  contacted: 'bg-brand-purple/15 text-brand-purple border-brand-purple/30',
  archived: 'bg-brand-navy/10 text-brand-navy/70 border-brand-navy/20',
};

export const AdminOverviewTab = ({ summary, onOpenInquiries }) => {
  const counts = summary?.counts || {};
  const breakdown = counts.inquiryBreakdown || {};
  const recentInquiries = summary?.recentInquiries || [];

  const statCards = [
    {
      label: 'Active Services',
      value: counts.activeServices ?? 0,
      sub: `${counts.totalServices ?? 0} total configured`,
      color: '#C32B9B',
      icon: Briefcase,
    },
    {
      label: 'Published Clients',
      value: counts.activeClients ?? 0,
      sub: `${counts.totalClients ?? 0} total entries`,
      color: '#7928B5',
      icon: Building2,
    },
    {
      label: 'Total Inquiries',
      value: counts.totalInquiries ?? 0,
      sub: `${breakdown.contacted ?? 0} contacted`,
      color: '#4059D8',
      icon: Mail,
    },
    {
      label: 'New Inquiries',
      value: breakdown.new ?? 0,
      sub: `${breakdown.in_review ?? 0} in review`,
      color: '#20BCE0',
      icon: Inbox,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-soft"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-brand-navy/65">{card.label}</span>
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-2xl text-white"
                  style={{ backgroundColor: card.color }}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-brand-navy">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-brand-navy/55">{card.sub}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-brand-navy">Recent Inquiries</h2>
            <p className="text-xs text-brand-navy/60">Latest messages submitted via Contact Us</p>
          </div>
          <button
            type="button"
            onClick={onOpenInquiries}
            className="rounded-full border border-brand-purple/25 px-4 py-2 text-xs font-semibold text-brand-purple transition hover:bg-brand-purple/5"
          >
            Manage All Inquiries
          </button>
        </div>

        {recentInquiries.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-brand-surface p-6 text-center text-sm text-brand-navy/65">
            No inquiries received yet.
          </p>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <caption className="visually-hidden">Recent Contact Us inquiries</caption>
              <thead>
                <tr className="border-b border-brand-navy/10 text-xs uppercase tracking-wider text-brand-navy/55">
                  <th scope="col" className="pb-3 pr-4 font-semibold">
                    Sender
                  </th>
                  <th scope="col" className="pb-3 pr-4 font-semibold">
                    Service Interest
                  </th>
                  <th scope="col" className="pb-3 pr-4 font-semibold">
                    Status
                  </th>
                  <th scope="col" className="pb-3 font-semibold">
                    Submitted
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-navy/8">
                {recentInquiries.map((inq) => (
                  <tr key={inq._id}>
                    <td className="py-3.5 pr-4">
                      <p className="font-semibold text-brand-navy">{inq.fullName}</p>
                      <p className="text-xs text-brand-navy/60">
                        {inq.companyName ? `${inq.companyName} · ` : ''}
                        {inq.email}
                      </p>
                    </td>
                    <td className="py-3.5 pr-4 text-brand-navy/80">{inq.serviceInterest}</td>
                    <td className="py-3.5 pr-4">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${
                          STATUS_BADGE[inq.status] || STATUS_BADGE.new
                        }`}
                      >
                        {inq.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3.5 text-xs text-brand-navy/65">
                      {new Date(inq.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
