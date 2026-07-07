import { CashierOrderStatus } from '../types';

interface StatusBadgeProps {
  status: CashierOrderStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  let colorClasses = '';

  switch (status) {
    case 'Diproses':
      colorClasses = 'bg-amber-100 text-amber-800';
      break;
    case 'Dikirim':
      colorClasses = 'bg-sky-100 text-sky-800';
      break;
    case 'Selesai':
      colorClasses = 'bg-sage-200 text-sage-800';
      break;
  }

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide ${colorClasses}`}>
      {status}
    </span>
  );
}
