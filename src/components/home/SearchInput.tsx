import { Search, X } from 'lucide-react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  autoFocus?: boolean;
}

export function SearchInput({ value, onChange, autoFocus }: SearchInputProps) {
  return (
    <div className="flex flex-1 items-center gap-2.5 rounded-[24px] border border-neutral-50 bg-neutral-100 px-5 py-[18px]">
      <Search className="h-6 w-6 shrink-0 text-neutral-500" />
      <input
        type="text"
        placeholder="지역명, 아파트명 검색"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoFocus={autoFocus}
        className="w-full bg-transparent text-lg font-semibold text-neutral-800 outline-none placeholder:text-neutral-500"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="shrink-0 text-neutral-500 hover:text-neutral-800"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
