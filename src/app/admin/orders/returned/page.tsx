import { redirect } from 'next/navigation';

export default function ReturnedOrdersPage() {
  redirect('/admin/orders?status=returned');
}
