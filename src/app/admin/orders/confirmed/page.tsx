import { redirect } from 'next/navigation';

export default function ConfirmedOrdersPage() {
  redirect('/admin/orders?status=confirmed');
}
