import { useCallback, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { apiRequest } from '../../api/client';
import { ModalDialog } from '../common/ModalDialog';

const ENGAGEMENT_TYPES = [
  'Permanent Hiring',
  'Contractual Hiring',
  'Website Solutions',
  'IT Solutions',
  'Payroll Management',
  'Supply Chain Management',
  'Work Force Management',
  'Corparate gifting',
  'Digital Marketing',
  'Marketing Solution'
];

const EMPTY_CLIENT = {
  name: '',
  industry: '',
  engagementType: 'Integrated HR & IT',
  summary: '',
  websiteUrl: '',
  logoUrl: '',
  testimonialQuote: '',
  testimonialAuthor: '',
  testimonialRole: '',
  displayOrder: 0,
  isActive: true,
};

export const AdminClientsTab = ({ onDataChanged }) => {
  const [clients, setClients] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_CLIENT);
  const [saving, setSaving] = useState(false);

  const loadClients = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await apiRequest('/clients/admin/all', { auth: true });
      setClients(res.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load clients.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadClients();
  }, [loadClients]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_CLIENT);
    setModalOpen(true);
  };

  const openEdit = (client) => {
    setEditingId(client._id);
    setForm({
      name: client.name || '',
      industry: client.industry || '',
      engagementType: client.engagementType || 'Integrated HR & IT',
      summary: client.summary || '',
      websiteUrl: client.websiteUrl || '',
      logoUrl: client.logoUrl || '',
      testimonialQuote: client.testimonialQuote || '',
      testimonialAuthor: client.testimonialAuthor || '',
      testimonialRole: client.testimonialRole || '',
      displayOrder: client.displayOrder ?? 0,
      isActive: client.isActive !== false,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      ...form,
      displayOrder: Number(form.displayOrder) || 0,
    };

    try {
      if (editingId) {
        await apiRequest(`/clients/${editingId}`, { method: 'PUT', auth: true, body: payload });
      } else {
        await apiRequest('/clients', { method: 'POST', auth: true, body: payload });
      }
      setModalOpen(false);
      await loadClients();
      onDataChanged?.();
    } catch (err) {
      setError(err.message || 'Unable to save client.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiRequest(`/clients/${id}`, { method: 'DELETE', auth: true });
      await loadClients();
      onDataChanged?.();
    } catch (err) {
      setError(err.message || 'Unable to delete client.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-soft">
        <div>
          <h2 className="font-display text-lg font-bold text-brand-navy">Clients &amp; Testimonials</h2>
          <p className="text-xs text-brand-navy/60">Publish verified corporate clients and partner quotes.</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="bg-yunify-gradient inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-glow"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Client
        </button>
      </div>

      {error && (
        <div role="alert" className="rounded-2xl border border-brand-magenta/40 bg-brand-magenta/10 p-4 text-sm text-brand-navy">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="rounded-3xl border border-brand-navy/10 bg-white p-8 text-center text-sm text-brand-navy/65">
          Loading clients...
        </div>
      ) : clients.length === 0 ? (
        <div className="rounded-3xl border border-brand-navy/10 bg-white p-8 text-center text-sm text-brand-navy/65">
          No clients added yet. Use &ldquo;Add Client&rdquo; when ready to publish real partner profiles.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {clients.map((c) => (
            <article
              key={c._id}
              className="flex flex-col justify-between rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-soft"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-bold text-brand-navy">{c.name}</h3>
                    <p className="text-xs text-brand-navy/60">
                      {c.industry} · {c.engagementType}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      c.isActive
                        ? 'bg-brand-cyan/15 text-brand-navy'
                        : 'bg-brand-navy/10 text-brand-navy/60'
                    }`}
                  >
                    {c.isActive ? 'Published' : 'Hidden'}
                  </span>
                </div>
                {c.summary && <p className="mt-3 text-sm text-brand-navy/75">{c.summary}</p>}
              </div>

              <div className="mt-5 flex justify-end gap-2 border-t border-brand-navy/8 pt-4">
                <button
                  type="button"
                  onClick={() => openEdit(c)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-brand-blue/25 px-3 py-1.5 text-xs font-semibold text-brand-blue hover:bg-brand-blue/5"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(c._id)}
                  className="inline-flex items-center gap-1 rounded-xl border border-brand-magenta/25 px-3 py-1.5 text-xs font-semibold text-brand-magenta hover:bg-brand-magenta/5"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <ModalDialog
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Client' : 'Add Client'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cli-name" className="block text-sm font-semibold text-brand-navy">
                Client Name *
              </label>
              <input
                id="cli-name"
                required
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="cli-industry" className="block text-sm font-semibold text-brand-navy">
                Industry *
              </label>
              <input
                id="cli-industry"
                required
                value={form.industry}
                onChange={(e) => setForm((p) => ({ ...p, industry: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cli-type" className="block text-sm font-semibold text-brand-navy">
                Engagement Type
              </label>
              <select
                id="cli-type"
                value={form.engagementType}
                onChange={(e) => setForm((p) => ({ ...p, engagementType: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3 py-2 text-sm"
              >
                {ENGAGEMENT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="cli-order" className="block text-sm font-semibold text-brand-navy">
                Display Order
              </label>
              <input
                id="cli-order"
                type="number"
                value={form.displayOrder}
                onChange={(e) => setForm((p) => ({ ...p, displayOrder: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="cli-summary" className="block text-sm font-semibold text-brand-navy">
              Engagement Summary
            </label>
            <textarea
              id="cli-summary"
              rows={2}
              value={form.summary}
              onChange={(e) => setForm((p) => ({ ...p, summary: e.target.value }))}
              className="mt-1 w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cli-web" className="block text-sm font-semibold text-brand-navy">
                Website URL
              </label>
              <input
                id="cli-web"
                type="url"
                value={form.websiteUrl}
                onChange={(e) => setForm((p) => ({ ...p, websiteUrl: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="cli-logo" className="block text-sm font-semibold text-brand-navy">
                Logo URL
              </label>
              <input
                id="cli-logo"
                type="url"
                value={form.logoUrl}
                onChange={(e) => setForm((p) => ({ ...p, logoUrl: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="cli-quote" className="block text-sm font-semibold text-brand-navy">
              Verified Testimonial Quote (Optional)
            </label>
            <textarea
              id="cli-quote"
              rows={2}
              value={form.testimonialQuote}
              onChange={(e) => setForm((p) => ({ ...p, testimonialQuote: e.target.value }))}
              className="mt-1 w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cli-author" className="block text-sm font-semibold text-brand-navy">
                Testimonial Author
              </label>
              <input
                id="cli-author"
                value={form.testimonialAuthor}
                onChange={(e) => setForm((p) => ({ ...p, testimonialAuthor: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="cli-role" className="block text-sm font-semibold text-brand-navy">
                Author Role
              </label>
              <input
                id="cli-role"
                value={form.testimonialRole}
                onChange={(e) => setForm((p) => ({ ...p, testimonialRole: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              id="cli-active"
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))}
              className="h-4 w-4 accent-brand-purple"
            />
            <label htmlFor="cli-active" className="text-sm font-medium text-brand-navy">
              Published on Our Clients page
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-full border border-brand-navy/15 px-5 py-2 text-sm font-semibold text-brand-navy"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-yunify-gradient rounded-full px-5 py-2 text-sm font-semibold text-white"
            >
              {saving ? 'Saving...' : 'Save Client'}
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
};
