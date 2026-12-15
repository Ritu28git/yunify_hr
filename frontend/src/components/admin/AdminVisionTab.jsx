import { useCallback, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, KeyRound } from 'lucide-react';
import { apiRequest } from '../../api/client';
import { ModalDialog } from '../common/ModalDialog';

const CATEGORIES = ['vision', 'mission', 'value', 'roadmap'];
const ACCENTS = ['#C32B9B', '#7928B5', '#4059D8', '#20BCE0'];

const EMPTY_PILLAR = {
  title: '',
  category: 'vision',
  description: '',
  accentColor: '#4059D8',
  displayOrder: 0,
  isActive: true,
};

export const AdminVisionTab = () => {
  const [pillars, setPillars] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_PILLAR);
  const [saving, setSaving] = useState(false);

  const [pwdForm, setPwdForm] = useState({ currentPassword: '', newPassword: '' });
  const [pwdStatus, setPwdStatus] = useState(null);
  const [pwdSaving, setPwdSaving] = useState(false);

  const loadPillars = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await apiRequest('/vision/admin/all', { auth: true });
      setPillars(res.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load vision pillars.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPillars();
  }, [loadPillars]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_PILLAR);
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditingId(p._id);
    setForm({
      title: p.title || '',
      category: p.category || 'vision',
      description: p.description || '',
      accentColor: p.accentColor || '#4059D8',
      displayOrder: p.displayOrder ?? 0,
      isActive: p.isActive !== false,
    });
    setModalOpen(true);
  };

  const handleSavePillar = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = { ...form, displayOrder: Number(form.displayOrder) || 0 };
      if (editingId) {
        await apiRequest(`/vision/${editingId}`, { method: 'PUT', auth: true, body: payload });
      } else {
        await apiRequest('/vision', { method: 'POST', auth: true, body: payload });
      }
      setModalOpen(false);
      await loadPillars();
    } catch (err) {
      setError(err.message || 'Unable to save vision pillar.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePillar = async (id) => {
    try {
      await apiRequest(`/vision/${id}`, { method: 'DELETE', auth: true });
      await loadPillars();
    } catch (err) {
      setError(err.message || 'Unable to delete vision pillar.');
    }
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    setPwdSaving(true);
    setPwdStatus(null);
    try {
      const res = await apiRequest('/auth/change-password', {
        method: 'PATCH',
        auth: true,
        body: pwdForm,
      });
      setPwdStatus({ type: 'success', text: res.message || 'Password updated.' });
      setPwdForm({ currentPassword: '', newPassword: '' });
    } catch (err) {
      setPwdStatus({ type: 'error', text: err.message || 'Failed to update password.' });
    } finally {
      setPwdSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-soft">
        <div>
          <h2 className="font-display text-lg font-bold text-brand-navy">Vision &amp; Mission Pillars</h2>
          <p className="text-xs text-brand-navy/60">Customize pillars displayed on the Our Vision page.</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="bg-yunify-gradient inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-glow"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Pillar
        </button>
      </div>

      {error && (
        <div role="alert" className="rounded-2xl border border-brand-magenta/40 bg-brand-magenta/10 p-4 text-sm text-brand-navy">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="rounded-3xl border border-brand-navy/10 bg-white p-8 text-center text-sm text-brand-navy/65">
          Loading vision pillars...
        </div>
      ) : pillars.length === 0 ? (
        <div className="rounded-3xl border border-brand-navy/10 bg-white p-8 text-center text-sm text-brand-navy/65">
          No custom vision pillars in database yet (the public page shows default Yunify mission &amp; vision pillars).
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {pillars.map((p) => (
            <article
              key={p._id}
              className="flex flex-col justify-between rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-soft"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase text-white"
                    style={{ backgroundColor: p.accentColor || '#4059D8' }}
                  >
                    {p.category}
                  </span>
                  <span className="text-xs text-brand-navy/55">Order: {p.displayOrder}</span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-brand-navy">{p.title}</h3>
                <p className="mt-2 text-sm text-brand-navy/75">{p.description}</p>
              </div>
              <div className="mt-4 flex justify-end gap-2 border-t border-brand-navy/8 pt-3">
                <button
                  type="button"
                  onClick={() => openEdit(p)}
                  className="inline-flex items-center gap-1 rounded-xl border border-brand-blue/25 px-3 py-1.5 text-xs font-semibold text-brand-blue"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDeletePillar(p._id)}
                  className="inline-flex items-center gap-1 rounded-xl border border-brand-magenta/25 px-3 py-1.5 text-xs font-semibold text-brand-magenta"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Account Password Update */}
      <div className="rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-soft">
        <div className="flex items-center gap-2.5">
          <KeyRound className="h-5 w-5 text-brand-purple" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold text-brand-navy">Admin Account Security</h2>
        </div>
        <p className="mt-1 text-xs text-brand-navy/60">Update your administrator password (minimum 8 characters).</p>

        {pwdStatus && (
          <p
            role={pwdStatus.type === 'error' ? 'alert' : 'status'}
            className={`mt-4 rounded-2xl border p-3 text-sm ${
              pwdStatus.type === 'success'
                ? 'border-brand-cyan/40 bg-brand-cyan/10 text-brand-navy'
                : 'border-brand-magenta/40 bg-brand-magenta/10 text-brand-navy'
            }`}
          >
            {pwdStatus.text}
          </p>
        )}

        <form onSubmit={handlePasswordSubmit} className="mt-5 grid gap-4 sm:grid-cols-3 sm:items-end">
          <div>
            <label htmlFor="cur-pwd" className="block text-xs font-semibold text-brand-navy">
              Current Password
            </label>
            <input
              id="cur-pwd"
              type="password"
              required
              autoComplete="current-password"
              value={pwdForm.currentPassword}
              onChange={(e) => setPwdForm((p) => ({ ...p, currentPassword: e.target.value }))}
              className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="new-pwd" className="block text-xs font-semibold text-brand-navy">
              New Password
            </label>
            <input
              id="new-pwd"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={pwdForm.newPassword}
              onChange={(e) => setPwdForm((p) => ({ ...p, newPassword: e.target.value }))}
              className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={pwdSaving}
            className="bg-yunify-gradient min-h-[42px] rounded-full px-5 py-2 text-sm font-semibold text-white"
          >
            {pwdSaving ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>

      <ModalDialog
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Vision Pillar' : 'Add Vision Pillar'}
      >
        <form onSubmit={handleSavePillar} className="space-y-4">
          <div>
            <label htmlFor="pil-title" className="block text-sm font-semibold text-brand-navy">
              Title *
            </label>
            <input
              id="pil-title"
              required
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="pil-cat" className="block text-sm font-semibold text-brand-navy">
                Category
              </label>
              <select
                id="pil-cat"
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3 py-2 text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="pil-color" className="block text-sm font-semibold text-brand-navy">
                Accent
              </label>
              <select
                id="pil-color"
                value={form.accentColor}
                onChange={(e) => setForm((p) => ({ ...p, accentColor: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3 py-2 text-sm"
              >
                {ACCENTS.map((hex) => (
                  <option key={hex} value={hex}>
                    {hex}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="pil-order" className="block text-sm font-semibold text-brand-navy">
                Order
              </label>
              <input
                id="pil-order"
                type="number"
                value={form.displayOrder}
                onChange={(e) => setForm((p) => ({ ...p, displayOrder: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-2xl border border-brand-navy/15 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label htmlFor="pil-desc" className="block text-sm font-semibold text-brand-navy">
              Description *
            </label>
            <textarea
              id="pil-desc"
              required
              rows={3}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              className="mt-1 w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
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
              {saving ? 'Saving...' : 'Save Pillar'}
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
};
