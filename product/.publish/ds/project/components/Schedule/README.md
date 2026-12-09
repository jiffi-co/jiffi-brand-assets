# Schedule

Shifts or jobs on a time grid, by day or week, in the market's locale.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `events` | `{ id: string; title: string; start: string \| Date; end: string \| Date; meta?: string; color?: 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| "grey"; href?: string }[]` |  | The shifts or jobs, in local time (2026-11-03T09:00). color is the category's series slot, as Tag uses it. |
| `label` | `string` |  | Names the schedule: Roster, Bookings. |
| `view` | `"day" \| "week"` |  | The view, when the page holds it (in the URL). |
| `defaultView` | `"day" \| "week"` | `"week"` | The view at first, when the schedule holds it. |
| `onViewChange` | `(view: "day" \| "week") => void` |  | Called when Day or Week is chosen. |
| `date` | `string \| Date` |  | Any day in the period shown, when the page holds it: 2026-11-03. |
| `defaultDate` | `string \| Date` |  | The day shown at first, when the schedule holds it. Today by default. |
| `onDateChange` | `(date: Date) => void` |  | Called with the new day when Today, Previous or Next is pressed. |
| `today` | `string \| Date` |  | The day to treat as today, for a design pinned to a date. The real today by default. |
| `startHour` | `number` | `7` | The grid's first hour. It reaches earlier for an event that starts earlier. |
| `endHour` | `number` | `19` | The hour the grid ends at. It reaches later for an event that ends later. |
| `onEventClick` | `(id: string) => void` |  | Opens an event that has no href. |
| `headingLevel` | `2 \| 3 \| 4` | `2` | The period's heading level. Each day's heading in the phone list is one below. |
| `loading` | `boolean` | `false` | Skeleton blocks in the grid, said once as Loading [label]. |
| `error` | `ReactNode` |  | The events could not load: name the system that failed. Events given stay, as the last good copy. |
| `empty` | `ReactNode` | `"Nothing scheduled."` | What a period with no events says. |

## Behaviour

- The week starts on the market's first day, from the locale in lib/format-locale (Monday in en-AU), and every date and time is written in that locale. Ranges are joined with to, and times on the hour drop their minutes: 2 to 8 November 2026, 9 am to 1 pm, 7:00 am to 12:30 pm.
- The grid is one tab stop, as a grid: the arrows move from slot to slot and stop at the edges. A slot where events start puts focus on the event itself; events that start together sit side by side, and Right and Left pass through them first. Home and End go to the row's first and last day, and Ctrl with them to the grid's first and last slot.
- Each event is a link or a button named by its title, its time and its line: [Sam Lee], 9 am to 1 pm, Front of house. A slot inside a longer event says what continues and until when. Day and time come from the table's column and row headers.
- Today, Previous and Next move the period, Day and Week change the view, and the new period is said once, politely.
- Today's column carries aria-current="date" and the word today.

## Layout

- Events sit on the hours they cover, in the category's quiet fill with its series dot. Events that start in the same hour sit side by side, each to its own height; one that starts in a later hour while another runs is drawn over it, indented and ringed in the surface, and the earlier one shows at its left. An event shows whole lines only: its title always, then its time, then its line, as its height allows. A line with no room is left out, never cut, and the whole event shows in its tooltip. Drawn over part-way down, an event shows only the lines that fit above where the later one starts, and none when not even its title fits, so no line it shows lies under another event. A title wraps to two lines when there is room for a line under it. The grid starts at startHour and ends at endHour, reaching further to fit any event. Hour rows are 48px, and 64px on a touch screen.
- Under 640px of its own width the grid becomes a list by day, as a DataTable becomes a list: each day's heading, then its events, and Nothing scheduled on a free day. Tab moves through the events.

## States

- Day and Week. Today. Loading shows skeleton blocks and says Loading [label] once. An empty period says so. An error names the system and keeps the events.
- Forced colours keep each event's edge, the today marker and the focused slot.

## Copy

- Events are named the way people say them: the person on a roster, the job on a booking. The line under it is the role, the site or the client.

## Rules

- Colour follows the category, the same series slot everywhere in the product, and every event names itself, so colour is never the only clue.
- For time on a grid. A list of dated records with nothing to place on hours is a DataTable or a List.

## Open

- Month, the reference's third view, is not built: it is a grid of dates, not of hours.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.Schedule" label="Roster" events="{{roster}}" default-date="2026-11-04" today="2026-11-04" heading-level="{{h3}}"></x-import>
```

## Scripted checks

- Monday comes first in en-AU, dates read in the locale, and today carries aria-current
- The grid is one tab stop, and the arrows move from slot to slot, through events side by side, stopping at the edges
- Every event reads its title and time, and a slot inside a longer event says what continues
- An event cut short in a narrow lane shows in full on keyboard focus
- Next, Today, and Day or Week change the period, and the new one is said once
- Under 640px of its own width it becomes a list by day, and Tab moves through the events
- On a touch screen the controls grow to 40px and an hour to 64px
- Every event shows whole lines inside its edge, by day and by week: the title always, then the time and its line as the height allows
- Every event shows whole lines on a touch screen, at 64px an hour, too
- An event drawn over by a later one shows only the lines that fit above where the later one starts, and no line lies under another event
- No line an event shows lies under another event on a touch screen, at 64px an hour, too
- Forced colours keep each event's edge, the today marker and the focused slot
- Event text holds 4.5:1 on its colour, in both themes
- A shift past midnight shows on both days, and the grid reaches back to hold it
- Loading says so once, an empty week says so, and an error names the system and keeps the events
