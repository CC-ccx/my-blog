import { AdminClient } from "@/app/admin/AdminClient";

export const metadata = {
  title: "Admin",
};

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">管理后台</h1>
        <p className="text-zinc-600">
          使用 ADMIN_TOKEN 查看与管理评论、日历事件。
        </p>
      </div>
      <AdminClient />
    </div>
  );
}
