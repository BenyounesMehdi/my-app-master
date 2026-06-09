'use client';

import { useState, useEffect, useCallback } from 'react';
import CustomerSearch from '@/components/customers/CustomerSearch';
import CustomerForm from '@/components/customers/CustomerForm';
import CustomerList from '@/components/customers/CustomerList';
import { fetchCustomersMock, createCustomerMock, searchCustomersMock } from '@/lib/customerService';
import type { Customer } from '@/types/customer';

const PAGE_SIZE = 10;

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [sortKey, setSortKey] = useState('name');

  useEffect(() => {
    loadCustomers();
  }, []);

  useEffect(() => {
    if (search) {
      searchCustomersMock(search).then(setCustomers);
    } else {
      loadCustomers();
    }
  }, [search]);

  async function loadCustomers() {
    setLoading(true);
    const data = await fetchCustomersMock();
    setCustomers(data);
    setLoading(false);
  }

  const sorted = [...customers].sort((a, b) => {
    const key = sortKey as keyof Customer;
    if (a[key] < b[key]) return -1;
    if (a[key] > b[key]) return 1;
    return 0;
  });

  const visible = sorted.slice(0, PAGE_SIZE);

  const handleCreate = async (data: any) => {
    const created = await createCustomerMock(data);
    setCustomers((prev) => [...prev, created]);
    setShowForm(false);
  };

  const resultCount = sorted.length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 min-h-screen bg-black text-white">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Customer Management</h1>
          <p className="mt-1 text-sm text-zinc-400">{resultCount} total customers</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:bg-zinc-200"
        >
          {showForm ? 'Close' : '+ Add Customer'}
        </button>
      </div>

      <div className="mb-6">
        <CustomerSearch onSearch={setSearch} />
      </div>

      <div className="mb-6 flex items-center gap-3 text-sm">
        <span className="text-zinc-400">Sort by:</span>
        {['name', 'email', 'createdAt', 'status'].map((key) => (
          <button
            key={key}
            onClick={() => setSortKey(key)}
            className={`rounded px-2.5 py-1 transition-colors ${
              sortKey === key
                ? 'bg-white text-black'
                : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
            }`}
          >
            {key === 'createdAt' ? 'created' : key}
          </button>
        ))}
      </div>

      {showForm && (
        <div className="mb-6">
          <CustomerForm onSubmit={handleCreate} />
        </div>
      )}

      <CustomerList customers={visible} loading={loading} />

      <div className="mt-4 text-center text-xs text-zinc-500">
        Showing {visible.length} of {sorted.length} customers
      </div>
    </div>
  );
}
