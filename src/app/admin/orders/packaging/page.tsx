import { redirect } from 'next/navigation';

export default function PackagingOrdersPage() {
  redirect('/admin/orders?status=packaging');
}
