// Youth Connect events shown on /youth/.
//
// To add an event, copy a block below. Past events drop off the page by
// themselves the day after their date. Leave out `time` or `location` until
// they are confirmed and the page shows "to be announced".
// Set `tentative: true` for dates that are not final.

export interface YouthEvent {
  title: string;
  date: string; // YYYY-MM-DD
  time?: string; // e.g. "6:00pm – 7:30pm"
  location?: string;
  tentative?: boolean;
}

export const YOUTH_EVENTS: YouthEvent[] = [
  { title: "Guys' Gathering", date: "2027-01-13" },
  { title: "Girls' Gathering", date: "2027-01-13" },
  { title: "Bowling Group Event", date: "2027-01-29", tentative: true },
];
