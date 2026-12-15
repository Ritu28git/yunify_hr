import { useCallback, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { apiRequest } from '../../api/client';
import { ModalDialog } from '../common/ModalDialog';

const BRAND_ACCENTS = ['#C32B9B', '#7928B5', '#4059D8', '#20BCE0'];
const ICON_OPTIONS = ['users', 'layers', 'cpu', 'shield-check', 'briefcase', 'sparkles'];

const EMPTY_FORM = {
  title: '',
  slug: '',
  tagline: '',
  shortDescription: '',
  description: '',
  featuresText: '',
  iconKey: 'briefcase',
  accentColor: '#7928B5',
  displayOrder: 0,
  isActive: true,
};

export const AdminServicesTab = ({ onDataChanged }) => {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadServices = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await apiRequest('/services/admin/all', { auth: true });
      setServices(res.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load services.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadServices();
  }, [loadServices]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (svc) => {
    setEditingId(svc._id);
    setForm({
      title: svc.title || '',
      slug: svc.slug || '',
      tagline: svc.tagline || '',
      shortDescription: svc.shortDescription || '',
      description: svc.description || '',
      featuresText: (svc.features || []).join('\n'),
      iconKey: svc.iconKey || 'briefcase',
      accentColor: svc.accentColor || '#7928B5',
      displayOrder: svc.displayOrder ?? 0,
      isActive: svc.isActive !== false,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      title: form.title.trim(),
      slug:
        form.slug.trim().toLowerCase() ||
        form.title
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, ''),
      tagline: form.tagline.trim(),
      shortDescription: form.shortDescription.trim(),
      description: form.description.trim(),
      features: form.featuresText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      iconKey: form.iconKey,
      accentColor: form.accentColor,
      displayOrder: Number(form.displayOrder) || 0,
      isActive: Boolean(form.isActive),
    };

    try {
      if (editingId) {
        await apiRequest(`/services/${editingId}`, { method: 'PUT', auth: true, body: payload });
      } else {
        await apiRequest('/services', { method: 'POST', auth: true, body: payload });
      }
      setModalOpen(false);
      await loadServices();
      onDataChanged?.();
    } catch (err) {
      setError(err.message || 'Unable to save service.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiRequest(`/services/${id}`, { method: 'DELETE', auth: true });
      await loadServices();
      onDataChanged?.();
    } catch (err) {
      setError(err.message || 'Unable to delete service.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-soft">
        <div>
          <h2 className="font-display text-lg font-bold text-brand-navy">Services Management</h2>
          <p className="text-xs text-brand-navy/60">Create, edit, or toggle public service cards.</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="bg-yunify-gradient inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-glow"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Service
        </button>
      </div>

      {error && (
        <div role="alert" className="rounded-2xl border border-brand-magenta/40 bg-brand-magenta/10 p-4 text-sm text-brand-navy">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="rounded-3xl border border-brand-navy/10 bg-white p-8 text-center text-sm text-brand-navy/65">
          Loading services...
        </div>
      ) : services.length === 0 ? (
        <div className="rounded-3xl border border-brand-navy/10 bg-white p-8 text-center text-sm text-brand-navy/65">
          No services in database yet. Run the backend seed script or add a service above.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((svc) => (
            <article
              key={svc._id}
              className="flex flex-col justify-between rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-soft"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-4 w-4 rounded-full"
                      style={{ backgroundColor: svc.accentColor || '#7928B5' }}
                    />
                    <h3 className="font-display text-base font-bold text-brand-navy">{svc.title}</h3>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      svc.isActive
                        ? 'bg-brand-cyan/15 text-brand-navy'
                        : 'bg-brand-navy/10 text-brand-navy/60'
                    }`}
                  >
                    {svc.isActive ? 'Active' : 'Hidden'}
                  </span>
                </div>
                <p className="mt-2 text-xs text-brand-navy/55">/{svc.slug} · Order: {svc.displayOrder}</p>
                <p className="mt-3 text-sm text-brand-navy/75">{svc.shortDescription}</p>
              </div>

              <div className="mt-5 flex items-center justify-end gap-2 border-t border-brand-navy/8 pt-4">
                <button
                  type="button"
                  onClick={() => openEdit(svc)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-brand-blue/25 px-3 py-1.5 text-xs font-semibold text-brand-blue hover:bg-brand-blue/5"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(svc._id)}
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
        title={editingId ? 'Edit Service' : 'Add Service'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="svc-title" className="block text-sm font-semibold text-brand-navy">
                Title *
              </label>
              <input
                id="svc-title"
                required
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="svc-slug" className="block text-sm font-semibold text-brand-navy">
                Slug
              </label>
              <input
                id="svc-slug"
                placeholder="e.g. hr-recruitment"
                value={form.slug}
                onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="svc-tagline" className="block text-sm font-semibold text-brand-navy">
              Tagline
            </label>
            <input
              id="svc-tagline"
              value={form.tagline}
              onChange={(e) => setForm((p) => ({ ...p, tagline: e.target.value }))}
              className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="svc-short" className="block text-sm font-semibold text-brand-navy">
              Short Summary *
            </label>
            <textarea
              id="svc-short"
              required
              rows={2}
              value={form.shortDescription}
              onChange={(e) => setForm((p) => ({ ...p, shortDescription: e.target.value }))}
              className="mt-1 w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="svc-desc" className="block text-sm font-semibold text-brand-navy">
              Full Description *
            </label>
            <textarea
              id="svc-desc"
              required
              rows={3}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              className="mt-1 w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="svc-features" className="block text-sm font-semibold text-brand-navy">
              Key Features (one per line)
            </label>
            <textarea
              id="svc-features"
              rows={3}
              value={form.featuresText}
              onChange={(e) => setForm((p) => ({ ...p, featuresText: e.target.value }))}
              className="mt-1 w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="svc-icon" className="block text-sm font-semibold text-brand-navy">
                Icon
              </label>
              <select
                id="svc-icon"
                value={form.iconKey}
                onChange={(e) => setForm((p) => ({ ...p, iconKey: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3 py-2 text-sm"
              >
                {ICON_OPTIONS.map((ic) => (
                  <option key={ic} value={ic}>
                    {ic}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="svc-accent" className="block text-sm font-semibold text-brand-navy">
                Brand Color
              </label>
              <select
                id="svc-accent"
                value={form.accentColor}
                onChange={(e) => setForm((p) => ({ ...p, accentColor: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3 py-2 text-sm"
              >
                {BRAND_ACCENTS.map((hex) => (
                  <option key={hex} value={hex}>
                    {hex}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="svc-order" className="block text-sm font-semibold text-brand-navy">
                Order
              </label>
              <input
                id="svc-order"
                type="number"
                value={form.displayOrder}
                onChange={(e) => setForm((p) => ({ ...p, displayOrder: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              id="svc-active"
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))}
              className="h-4 w-4 accent-brand-purple"
            />
            <label htmlFor="svc-active" className="text-sm font-medium text-brand-navy">
              Visible on public website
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
              {saving ? 'Saving...' : 'Save Service'}
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
};
