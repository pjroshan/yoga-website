import { weeklySchedule } from "@/lib/data/schedule";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export function Timetable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)]">
      <table className="min-w-full text-left text-sm">
        <caption className="sr-only">Weekly class schedule</caption>
        <thead className="border-b border-border bg-surface">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold text-foreground">
              Day
            </th>
            <th scope="col" className="px-4 py-3 font-semibold text-foreground">
              Time
            </th>
            <th scope="col" className="px-4 py-3 font-semibold text-foreground">
              Class
            </th>
            <th scope="col" className="px-4 py-3 font-semibold text-foreground">
              Mode
            </th>
          </tr>
        </thead>
        <tbody>
          {days.map((day) => {
            const slots = weeklySchedule.filter((s) => s.day === day);
            return slots.map((slot, index) => (
              <tr key={`${day}-${slot.time}-${slot.className}`} className="border-b border-border/70">
                {index === 0 ? (
                  <th
                    scope="row"
                    rowSpan={slots.length}
                    className="align-top px-4 py-3 font-semibold text-foreground"
                  >
                    {day}
                  </th>
                ) : null}
                <td className="px-4 py-3 text-muted">{slot.time}</td>
                <td className="px-4 py-3 text-foreground">{slot.className}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                    {slot.mode}
                  </span>
                </td>
              </tr>
            ));
          })}
        </tbody>
      </table>
    </div>
  );
}
