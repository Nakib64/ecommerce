import { redirect } from 'next/navigation';

export default function OnHoldOrdersPage() {
  redirect('/admin/orders?status=on_hold');
}
