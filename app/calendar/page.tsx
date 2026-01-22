import { EventList } from "@/components/EventList";

export const metadata = {
  title: "Calendar",
};

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">日历</h1>
        <p className="text-zinc-600">事件按日期排序展示。</p>
      </div>
      <EventList />
    </div>
  );
}
