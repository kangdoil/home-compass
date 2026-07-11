import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

interface EliminateAlertProps {
  propertyName: string;
  onConfirm: () => void;
  triggerClassName?: string;
}

export function EliminateAlert({ propertyName, onConfirm, triggerClassName }: EliminateAlertProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger
        className={cn(
          'inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-destructive',
          triggerClassName
        )}
        onClick={() => trackEvent('eliminate_button_clicked', { propertyName })}
      >
        <X className="h-3.5 w-3.5" />
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>이 매물을 소거할까요?</AlertDialogTitle>
          <AlertDialogDescription>
            <span className="font-semibold text-foreground">{propertyName}</span>을(를) 비교함에서
            제거합니다.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => trackEvent('eliminate_cancelled', { propertyName })}>
            취소
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={() => {
              trackEvent('property_eliminated', { propertyName });
              onConfirm();
            }}
          >
            소거
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
