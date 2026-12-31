// Reminders for the daily tests. They live in the student's own calendar, so nothing runs on our side.
const two = (n: number) => String(n).padStart(2, '0');
const next = (hour: number, now = new Date()) => { const ist = new Date(now.getTime() + 330 * 60000); const d = new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() + (ist.getUTCHours() >= hour ? 1 : 0))); return `${d.getUTCFullYear()}${two(d.getUTCMonth() + 1)}${two(d.getUTCDate())}`; };
export const googleLink = (title: string, hour: number, url: string, now?: Date) => { const d = next(hour, now); return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: 'TEMPLATE', text: title, details: url, dates: `${d}T${two(hour)}0000/${d}T${two(hour)}1500`, ctz: 'Asia/Kolkata', recur: 'RRULE:FREQ=DAILY' })}`; };
export function calendarFile(items: { id: string; title: string; hour: number }[], url: string, now = new Date()) {
  const stamp = now.toISOString().replace(/[-:]|\.\d+/g, '');
  const ev = items.flatMap((x) => { const d = next(x.hour, now); return ['BEGIN:VEVENT', `UID:${x.id}@buggybrain.in`, `DTSTAMP:${stamp}`, `DTSTART;TZID=Asia/Kolkata:${d}T${two(x.hour)}0000`, 'DURATION:PT15M', 'RRULE:FREQ=DAILY', `SUMMARY:${x.title}`, `URL:${url}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${x.title}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT']; });
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BuggyBrain//Daily tests//EN', 'BEGIN:VTIMEZONE', 'TZID:Asia/Kolkata', 'BEGIN:STANDARD', 'DTSTART:19700101T000000', 'TZOFFSETFROM:+0530', 'TZOFFSETTO:+0530', 'TZNAME:IST', 'END:STANDARD', 'END:VTIMEZONE', ...ev, 'END:VCALENDAR', ''].join('\r\n');
}
