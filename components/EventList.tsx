"use client";

import { useEffect, useState } from "react";

type EventItem = {
  id: string;
  title: string;
  dateStart: string;
  dateEnd?: string | null;
  description?: string | null;
};

export const EventList = () => {
  const [events, setEvents] = useState<EventItem[]>([]);

  useEffect(() => {
    const loadEvents = async () => {
      const res = await fetch("/api/events");
      if (!res.ok) {
        return;
      }
      const data = await res.json();
      setEvents(data.events);
    };

    loadEvents();
  }, []);

  return (
    <div className="space-y-4">
      {events.length === 0 ? (
        <p className="text-zinc-500">暂无事件。</p>
      ) : (
        events.map((event) => (
          <div key={event.id} className="rounded border border-zinc-100 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-medium">{event.title}</h3>
              <span className="text-sm text-zinc-500">
                {new Date(event.dateStart).toLocaleDateString()}
                {event.dateEnd
                  ? ` - ${new Date(event.dateEnd).toLocaleDateString()}`
                  : ""}
              </span>
            </div>
            {event.description ? (
              <p className="mt-2 text-sm text-zinc-600">
                {event.description}
              </p>
            ) : null}
          </div>
        ))
      )}
    </div>
  );
};
