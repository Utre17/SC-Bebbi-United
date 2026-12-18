// Published autumn schedule, retained as an archive. No score is inferred from a past date.
type Game = {
  dateIso: string;
  time: string;
  homeTeam: string;
  awayTeam: string;
  location: string;
  competition?: string;
  competitionLabel?: string;
  homeScore?: number;
  awayScore?: number;
  resultCode?: string;
  status?: string;
  cancelled?: boolean;
};
const clubName = "SC Bebbi United";
const matchesFF17: Game[] = [
  {
    dateIso: "2026-08-19",
    time: "19:30",
    homeTeam: clubName,
    awayTeam: "FC Gelterkinden",
    location: "Rankhof, Basel",
    competition: "Cup",
    competitionLabel: "Juniorinnen FF-17 Cup / Runde 1",
  },
  {
    dateIso: "2026-08-22",
    time: "15:00",
    homeTeam: clubName,
    awayTeam: "FC Lausen 72",
    location: "Rankhof, Basel",
  },
  {
    dateIso: "2026-08-30",
    time: "11:00",
    homeTeam: "FC Reinach",
    awayTeam: clubName,
    location: "Fiechten, Reinach",
  },
  {
    dateIso: "2026-09-05",
    time: "",
    homeTeam: clubName,
    awayTeam: "BSC Old Boys b",
    location: "Rankhof, Basel",
  },
  {
    dateIso: "2026-09-12",
    time: "",
    homeTeam: "FC Nordstern BS FF17 b",
    awayTeam: clubName,
    location: "Rankhof, Basel",
  },
  {
    dateIso: "2026-09-19",
    time: "",
    homeTeam: clubName,
    awayTeam: "SV Muttenz",
    location: "Rankhof, Basel",
  },
  {
    dateIso: "2026-09-27",
    time: "11:00",
    homeTeam: "FC Liestal",
    awayTeam: clubName,
    location: "Stadion Gitterli, Liestal",
  },
  {
    dateIso: "2026-10-10",
    time: "",
    homeTeam: clubName,
    awayTeam: "FC Concordia Basel b",
    location: "Rankhof, Basel",
  },
  {
    dateIso: "2026-10-17",
    time: "16:30",
    homeTeam: "FC Therwil FF-17",
    awayTeam: clubName,
    location: "Känelboden, Therwil",
  },
  {
    dateIso: "2026-10-24",
    time: "",
    homeTeam: clubName,
    awayTeam: "Atletico Basel",
    location: "Rankhof, Basel",
  },
  {
    dateIso: "2026-11-01",
    time: "11:00",
    homeTeam: "SC Steinen Basel",
    awayTeam: clubName,
    location: "Sportplatz Einschlag, Basel",
  },
];

const matchesFF14: Game[] = [
  {
    dateIso: "2026-08-22",
    time: "11:00",
    homeTeam: clubName,
    awayTeam: "BSC Old Boys b",
    location: "Rankhof, Basel",
  },
  {
    dateIso: "2026-08-29",
    time: "11:30",
    homeTeam: "FC Gelterkinden",
    awayTeam: clubName,
    location: "Wolfstiege, Gelterkinden",
  },
  {
    dateIso: "2026-09-02",
    time: "",
    homeTeam: clubName,
    awayTeam: "Basel Internationaler FC",
    location: "Rankhof, Basel",
    competition: "Cup",
    competitionLabel: "Juniorinnen FF-14 Cup / Runde 1",
  },
  {
    dateIso: "2026-09-05",
    time: "",
    homeTeam: clubName,
    awayTeam: "SC Dornach",
    location: "Rankhof, Basel",
  },
  {
    dateIso: "2026-09-12",
    time: "09:30",
    homeTeam: "FC Rheinfelden 1909 rot",
    awayTeam: clubName,
    location: "Schiffacker, Rheinfelden",
  },
  {
    dateIso: "2026-09-19",
    time: "",
    homeTeam: clubName,
    awayTeam: "SC Binningen gold",
    location: "Rankhof, Basel",
  },
  {
    dateIso: "2026-09-27",
    time: "11:00",
    homeTeam: "FFV Basel",
    awayTeam: clubName,
    location: "Rankhof, Basel",
  },
  {
    dateIso: "2026-10-10",
    time: "",
    homeTeam: clubName,
    awayTeam: "FC Breitenbach",
    location: "Rankhof, Basel",
  },
  {
    dateIso: "2026-10-18",
    time: "13:00",
    homeTeam: "FC Reinach",
    awayTeam: clubName,
    location: "Fiechten, Reinach",
  },
  {
    dateIso: "2026-10-24",
    time: "",
    homeTeam: clubName,
    awayTeam: "FC Pratteln FF14",
    location: "Rankhof, Basel",
  },
  {
    dateIso: "2026-11-01",
    time: "15:00",
    homeTeam: "FC Telegraph BS (9v9)",
    awayTeam: clubName,
    location: "Bachgraben, Allschwil",
  },
];

const matchesC: Game[] = [
  {
    dateIso: "2026-08-16",
    time: "16:30",
    homeTeam: "AC Virtus Liestal",
    awayTeam: clubName,
    location: "Stadion Gitterli, Liestal",
  },
  {
    dateIso: "2026-08-22",
    time: "13:00",
    homeTeam: clubName,
    awayTeam: "FC Röschenz Selection",
    location: "Rankhof, Basel",
  },
  {
    dateIso: "2026-08-29",
    time: "14:00",
    homeTeam: "FC Ettingen rot",
    awayTeam: clubName,
    location: "Sportanlage Hintere Matten, Ettingen",
  },
  {
    dateIso: "2026-09-12",
    time: "",
    homeTeam: clubName,
    awayTeam: "FC Telegraph BS 3",
    location: "Rankhof, Basel",
  },
  {
    dateIso: "2026-09-19",
    time: "17:00",
    homeTeam: "FC Arlesheim b",
    awayTeam: clubName,
    location: "In den Widen, Arlesheim",
  },
  {
    dateIso: "2026-10-10",
    time: "",
    homeTeam: clubName,
    awayTeam: "FC Oberwil",
    location: "Rankhof, Basel",
  },
  {
    dateIso: "2026-10-17",
    time: "13:00",
    homeTeam: "FC Zwingen/Breitenbach C2",
    awayTeam: clubName,
    location: "Eichhölzli, Zwingen",
  },
  {
    dateIso: "2026-10-24",
    time: "",
    homeTeam: clubName,
    awayTeam: "SC Steinen Basel",
    location: "Rankhof, Basel",
    homeScore: 0,
    awayScore: 0,
    resultCode: "N",
    status: "Nullwertung",
    cancelled: true,
  },
];

export const fixtures: Record<string, Game[]> = {
  "ff-17": matchesFF17,
  "ff-14": matchesFF14,
  "junioren-c": matchesC,
};
