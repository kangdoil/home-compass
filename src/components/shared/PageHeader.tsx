import { ArrowLeft } from 'lucide-react';

interface PageHeaderProps {
  onBack?: () => void;
  children: React.ReactNode;
}

export function PageHeader({ onBack, children }: PageHeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex items-center gap-2 border-b border-border bg-card/95 px-4 py-4 backdrop-blur">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
      )}
      <div className="flex-1 min-w-0">{children}</div>
    </header>
  );
}
