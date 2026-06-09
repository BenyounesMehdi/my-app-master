'use client';

import { useState } from 'react';

interface CustomerFormProps {
  onSubmit: (data: any) => Promise<void>;
}

export default function CustomerForm({ onSubmit }: CustomerFormProps) {
  const [form, setForm] = useState({ name: '', email: '', status: 'active' });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await onSubmit({ name: form.name, email: form.email, status: form.status });
      setForm({ name: '', email: '', status: 'active' });
    } catch {
      setError('Failed to create customer');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-5">
      <h3 className="mb-4 text-base font-semibold text-white">Create Customer</h3>
      {error && (
        <div className="mb-3 rounded bg-red-900/50 p-2 text-sm text-red-400">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="sr-only" htmlFor="cf-name">Full name</label>
          <input
            id="cf-name"
            className="w-full rounded border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-400 focus:border-zinc-500"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            required
          />
        </div>
        <div>
          <label className="sr-only" htmlFor="cf-email">Email address</label>
          <input
            id="cf-email"
            className="w-full rounded border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-400 focus:border-zinc-500"
            placeholder="Email address"
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            required
          />
        </div>
        <div>
          <label className="sr-only" htmlFor="cf-status">Status</label>
          <select
            id="cf-status"
            className="w-full rounded border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white outline-none focus:border-zinc-500"
            value={form.status}
            onChange={(e) => handleChange('status', e.target.value)}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="w-full rounded bg-white px-4 py-2 text-sm font-medium text-black hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Create Customer'}
        </button>
      </form>
    </div>
  );
}
