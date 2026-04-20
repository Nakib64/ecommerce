import { redirect } from 'next/navigation';

export default function InCourierOrdersPage() {
  redirect('/admin/orders?status=in_courier');
}
