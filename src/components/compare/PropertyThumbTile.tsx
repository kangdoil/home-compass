import { Building2 } from 'lucide-react';
import { EliminateAlert } from './EliminateAlert';
import type { Property } from '@/types/property';

interface PropertyThumbTileProps {
  item: Property;
  onEliminate: (id: string) => void;
}

export function PropertyThumbTile({ item, onEliminate }: PropertyThumbTileProps) {
  return (
    <div className="flex w-[104px] shrink-0 flex-col gap-1.5">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-gradient-to-br from-primary-100 to-primary-300">
        {item.image_url ? (
          <img
            src={item.image_url}
            alt={item.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Building2 className="h-8 w-8 text-primary-700" />
          </div>
        )}
        <EliminateAlert
          propertyName={item.name}
          onConfirm={() => onEliminate(item.id)}
          triggerClassName="absolute right-1.5 top-1.5 h-6 w-6 rounded-full bg-neutral-900/55 text-white backdrop-blur-sm hover:bg-neutral-900/75 hover:text-white"
        />
      </div>
      <span className="truncate text-center text-xs font-semibold text-foreground">{item.name}</span>
    </div>
  );
}
