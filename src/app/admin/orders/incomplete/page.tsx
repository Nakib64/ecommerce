import { redirect } from 'next/navigation';

export default function IncompleteOrdersPage() {
  redirect('/admin/orders?status=incomplete');
}
