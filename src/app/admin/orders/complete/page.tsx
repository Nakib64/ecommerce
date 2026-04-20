import { redirect } from 'next/navigation';

export default function CompleteOrdersPage() {
  redirect('/admin/orders?status=complete');
}
