'use client';

import type { Customer } from '@/types/customer';

interface CustomerListProps {
  customers: Customer[];
  loading: boolean;
}

function formatDate(raw: string) {
  const d = new Date(raw);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function getBadge(status: string) {
  const colors: Record<string, string> = {
    active: 'bg-emerald-900/50 text-emerald-300',
    inactive: 'bg-zinc-800 text-zinc-400',
  };
  return colors[status] ?? 'bg-zinc-800 text-zinc-400';
}

function CustomerRow({ customer }: { customer: any }) {
  const badgeHtml = `<span class="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${getBadge(customer.status)}">${customer.status}</span>`;

  return (
    <tr className="border-b border-zinc-800 last:border-0 hover:bg-zinc-800/30">
      <td className="py-3 pr-4">
        <img
          src={`https://ui-avatars.com/api/?name=${customer.name}&background=random`}
          alt={`${customer.name}'s avatar`}
          className="h-8 w-8 rounded-full"
        />
      </td>
      <td className="py-3 pr-4">
        <div className="text-sm font-medium text-zinc-100">{customer.name}</div>
      </td>
      <td className="py-3 pr-4">
        <div className="text-sm text-zinc-400">{customer.email}</div>
      </td>
      <td className="py-3 pr-4" dangerouslySetInnerHTML={{ __html: badgeHtml }} />
      <td className="py-3 text-sm text-zinc-400">{formatDate(customer.createdAt)}</td>
    </tr>
  );
}

export default function CustomerList({ customers, loading }: CustomerListProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-700 border-t-white" />
      </div>
    );
  }

  if (customers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="mb-3 text-4xl">📋</div>
        <p className="text-sm font-medium text-zinc-100">No customers found</p>
        <p className="mt-1 text-sm text-zinc-400">
          Try adjusting your search or create a new customer.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-zinc-800">
      <table className="w-full">
        <thead>
          <tr className="border-b border-zinc-800 bg-zinc-900">
            <th className="py-3 pr-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-400 w-12" />
            <th className="py-3 pr-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Name
            </th>
            <th className="py-3 pr-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Email
            </th>
            <th className="py-3 pr-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Status
            </th>
            <th className="py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Created
            </th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <CustomerRow key={customer.id} customer={customer} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
