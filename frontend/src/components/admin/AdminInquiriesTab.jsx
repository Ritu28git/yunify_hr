import { useCallback, useEffect, useState } from 'react';
import { Trash2, FileEdit } from 'lucide-react';
import { apiRequest } from '../../api/client';
import { ModalDialog } from '../common/ModalDialog';

const STATUS_OPTIONS = ['new', 'in_review', 'contacted', 'archived'];

export const AdminInquiriesTab = ({ onDataChanged }) => {
  const [inquiries, setInquiries] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [selected, setSelected] = useState(null);
  const [editStatus, setEditStatus] = useState('new');
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const loadInquiries = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const query = statusFilter ? `?status=${encodeURIComponent(statusFilter)}` : '';
      const res = await apiRequest(`/inquiries/admin/all${query}`, { auth: true });
      setInquiries(res.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load inquiries.');
    } finally {
      setIsLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    loadInquiries();
  }, [loadInquiries]);

  const openModal = (inq) => {
    setSelected(inq);
    setEditStatus(inq.status);
    setEditNotes(inq.adminNotes || '');
  };

  const handleSave = async (event) => {
    event.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      await apiRequest(`/inquiries/${selected._id}`, {
        method: 'PATCH',
        auth: true,
        body: { status: editStatus, adminNotes: editNotes },
      });
      setSelected(null);
      await loadInquiries();
      onDataChanged?.();
    } catch (err) {
      setError(err.message || 'Unable to update inquiry.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiRequest(`/inquiries/${id}`, { method: 'DELETE', auth: true });
      await loadInquiries();
      onDataChanged?.();
    } catch (err) {
      setError(err.message || 'Unable to delete inquiry.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-soft">
        <div>
          <h2 className="font-display text-lg font-bold text-brand-navy">Contact Inquiries</h2>
          <p className="text-xs text-brand-navy/60">Review, triage, and record follow-up notes.</p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="inquiry-status-filter" className="text-xs font-semibold text-brand-navy/70">
            Filter status:
          </label>
          <select
            id="inquiry-status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-2xl border border-brand-navy/15 bg-white px-3.5 py-2 text-sm text-brand-navy"
          >
            <option value="">All statuses</option>
            {STATUS_OPTIONS.map((st) => (
              <option key={st} value={st}>
                {st.replace('_', ' ')}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-2xl border border-brand-magenta/40 bg-brand-magenta/10 p-4 text-sm text-brand-navy">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="rounded-3xl border border-brand-navy/10 bg-white p-8 text-center text-sm text-brand-navy/65">
          Loading inquiries...
        </div>
      ) : inquiries.length === 0 ? (
        <div className="rounded-3xl border border-brand-navy/10 bg-white p-8 text-center text-sm text-brand-navy/65">
          No inquiries match the selected filter.
        </div>
      ) : (
        <div className="grid gap-4">
          {inquiries.map((inq) => (
            <article
              key={inq._id}
              className="rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-soft"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-base font-bold text-brand-navy">
                      {inq.fullName}
                    </h3>
                    <span className="rounded-full bg-yunify-soft px-3 py-0.5 text-xs font-semibold text-brand-purple">
                      {inq.serviceInterest}
                    </span>
                    <span className="rounded-full border border-brand-cyan/40 bg-brand-cyan/10 px-2.5 py-0.5 text-xs font-semibold capitalize text-brand-navy">
                      {inq.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-brand-navy/65">
                    {inq.companyName ? `${inq.companyName} · ` : ''}
                    {inq.email}
                    {inq.phone ? ` · ${inq.phone}` : ''}
                    {` · ${new Date(inq.createdAt).toLocaleString()}`}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openModal(inq)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-brand-blue/25 px-3 py-1.5 text-xs font-semibold text-brand-blue transition hover:bg-brand-blue/5"
                  >
                    <FileEdit className="h-3.5 w-3.5" aria-hidden="true" />
                    Update
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(inq._id)}
                    aria-label={`Delete inquiry from ${inq.fullName}`}
                    className="inline-flex items-center gap-1 rounded-xl border border-brand-magenta/25 px-3 py-1.5 text-xs font-semibold text-brand-magenta transition hover:bg-brand-magenta/5"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Delete
                  </button>
                </div>
              </div>

              <p className="mt-3 rounded-2xl bg-brand-surface p-4 text-sm leading-relaxed text-brand-navy/85">
                {inq.message}
              </p>

              {inq.adminNotes && (
                <p className="mt-3 text-xs text-brand-navy/70">
                  <span className="font-semibold text-brand-purple">Admin Notes:</span> {inq.adminNotes}
                </p>
              )}
            </article>
          ))}
        </div>
      )}

      <ModalDialog
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `Update Inquiry — ${selected.fullName}` : 'Update Inquiry'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label htmlFor="modal-inquiry-status" className="block text-sm font-semibold text-brand-navy">
              Status
            </label>
            <select
              id="modal-inquiry-status"
              value={editStatus}
              onChange={(e) => setEditStatus(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm text-brand-navy"
            >
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st.replace('_', ' ')}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="modal-inquiry-notes" className="block text-sm font-semibold text-brand-navy">
              Internal Admin Notes
            </label>
            <textarea
              id="modal-inquiry-notes"
              rows={4}
              maxLength={2000}
              value={editNotes}
              onChange={(e) => setEditNotes(e.target.value)}
              placeholder="Add follow-up remarks or owner assignment..."
              className="mt-1.5 w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2.5 text-sm text-brand-navy"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="rounded-full border border-brand-navy/15 px-5 py-2 text-sm font-semibold text-brand-navy"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-yunify-gradient rounded-full px-5 py-2 text-sm font-semibold text-white"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
};
