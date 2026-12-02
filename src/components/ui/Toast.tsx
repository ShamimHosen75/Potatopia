import { CheckCircle2 } from 'lucide-react';
import { useUiStore } from '../../stores/uiStore.ts';

export const Toast = () => {
  const msg = useUiStore((s) => s.toast);
  return (
    <div aria-live="polite" role="status">
      {msg && (
        <div className="toast">
          <CheckCircle2 size={16} color="#FFC928" /> {msg}
        </div>
      )}
    </div>
  );
};
