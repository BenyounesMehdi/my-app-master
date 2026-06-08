'use client';

interface CustomerSearchProps {
  onSearch: (query: string) => void;
}

export default function CustomerSearch({ onSearch }: CustomerSearchProps) {
  return (
    <div className="relative">
      <label htmlFor="customer-search" className="sr-only">Search customers</label>
      <input
        id="customer-search"
        className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none placeholder:text-zinc-400 focus:border-zinc-500"
        placeholder="Search customers..."
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}
