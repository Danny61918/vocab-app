import { Word } from '../types';
import { getWords } from './storage';

/**
 * Curated word lists for an upcoming big test (大考), built from the
 * school's own "Vocabulary Review for Big Test" sheet — which is a
 * cumulative review across many past weeks, not just that week's new
 * words. Most of a review sheet's words are usually already in
 * serverData; this just names the exact scope so practice isn't left to
 * the SRS engine's due-date schedule (which won't necessarily surface
 * everything in time for a specific exam date).
 *
 * Add a new entry here for each future big test's review sheet.
 */
export interface ExamReviewDayGroup {
  label: string;      // e.g. "Monday (10/12)" — as printed on the school sheet
  wordIds: number[];
}

export interface ExamReviewSet {
  id: string;
  label: string;     // shown in the UI, e.g. "10/13 大考複習"
  examDate: string;  // 'YYYY-MM-DD' — CONFIRMED 2026-10-28 by the user (checked
                      // the school contact book) after two earlier guesses
                      // (10/13, then 10/16) both turned out wrong. The grace
                      // buffer on getActiveExamReviewSets below stays as
                      // defense-in-depth regardless.
  wordIds: number[]; // serverData ids, all days combined
  // Optional day-by-day breakdown, exactly as grouped on the school's own
  // sheet (e.g. "Level 7 Week 7" handout, Mon/Wed/Thu/Fri, 20 words/day).
  // Only add this when the source sheet actually has day labels — don't
  // invent a grouping from each word's unrelated historical serverData date
  // (that caused a bug once already, see git history).
  dayGroups?: ExamReviewDayGroup[];
  // Set once the exam is over and the practice entry should disappear right away instead of
  // waiting out the grace period below. The set stays in this file as a record (and to bring
  // back by deleting this flag); a new exam just gets a new entry.
  closed?: boolean;
}

export const EXAM_REVIEW_SETS: ExamReviewSet[] = [
  {
    id: 'exam-2026-10-28',
    label: '10/28 大考複習',
    examDate: '2026-10-28',
    closed: true, // exam finished; entry turned off on 2026-11-04 at the parent's request
    wordIds: [897,974,931,1003,735,951,453,45,866,898,338,233,977,431,401,937,474,939,940,763,1004,941,928,259,895,926,41,945,950,109,169,971,955,915,925,873,965,54,919,675,989,207,164,582,914,991,449,975,958,470,527,970,922,986,1005,1008,874,1006,1007,70,901,927,862,863,635,934,861,875,202,881,946,899,949,973,117,956,961,959,860,872,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080,1081,1082,1083,1084,1085,1086,1087,1088],
    dayGroups: [
      {
        label: 'Monday (10/12)',
        wordIds: [897,974,931,1003,735,951,453,45,866,898,338,233,977,431,401,937,474,939,940,763],
      },
      {
        label: 'Wednesday (10/14)',
        wordIds: [1004,941,928,259,895,926,41,945,950,109,169,971,955,915,925,873,965,54,919,675],
      },
      {
        label: 'Thursday (10/15)',
        wordIds: [989,207,164,582,914,991,449,975,958,470,527,970,922,986,1005,1008,874,1006,1007,70],
      },
      {
        label: 'Friday (10/16)',
        wordIds: [901,927,862,863,635,934,861,875,202,881,946,899,949,973,117,956,961,959,860,872],
      },
      {
        label: 'Monday (10/19)',
        wordIds: [1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028],
      },
      {
        label: 'Wednesday (10/21)',
        wordIds: [1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048],
      },
      {
        label: 'Thursday (10/22)',
        wordIds: [1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068],
      },
      {
        label: 'Friday (10/23)',
        wordIds: [1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080,1081,1082,1083,1084,1085,1086,1087,1088],
      },
    ],
  },
  {
    id: 'exam-2026-12-24',
    label: '12/24 大考複習',
    // NOT CONFIRMED: the Week 17 sheet (12/21-12/24) does not print the exam date. 12/24 is the last day of that week,
    // a placeholder until the parent checks the contact book (earlier guesses were wrong twice).
    examDate: '2026-12-24',
    // Week 17 "Vocabulary Review for Big Test" (4 pages, 156 words, no day labels so no dayGroups). Each word maps to its
    // newest id in serverData; the 13 words that were not in the library yet are 1269-1281 ("kind" has two entries: 387 adj., 1281 n.).
    wordIds: [1089,1090,1091,1092,1093,1181,1096,1097,1098,1099,1101,1103,1104,1105,1125,1102,1126,1182,1175,1129,1131,1132,1179,1134,1147,1269,1177,1183,1139,1149,1150,1151,1152,1153,1155,1156,1157,1176,1189,1161,1162,1163,1164,1174,1173,1137,1146,1197,1198,1199,1200,1203,1204,1205,1206,1207,1201,1210,1209,1221,1222,1223,1224,1225,1227,1228,1229,1270,1271,1239,1240,1241,1242,1243,1230,1231,1245,1255,1246,1254,1272,1273,1247,1274,1251,1252,1253,537,539,1258,1257,1259,1275,1260,1248,1249,387,1281,1261,1113,1191,1115,1195,1117,1140,1192,1143,1193,277,1165,1167,1168,1169,1170,1211,1212,1213,1215,1216,1217,1218,380,1233,1234,1276,1236,1277,1278,1237,1235,1279,1263,1264,1265,1266,1267,1280,1106,1136,1190,1250,1112,1142,1196,1226,1256,1148,1202,1232,1268,1178,1208,1238,1130,1262,1214,1244],
  },
];

// How long a set stays visible after its (possibly wrong) examDate passes.
// examDate is often a guess, not a confirmed fact — expiring immediately
// means one wrong guess silently vanishes the whole practice feature with
// no error, which already happened once (see the note on ExamReviewSet).
// A week's grace makes that failure mode "stale label, still usable"
// instead of "gone".
const EXAM_SET_GRACE_DAYS = 7;

/** Exam sets whose date hasn't passed (+ grace period) — these show up as a practice option. */
export function getActiveExamReviewSets(today: string = new Date().toISOString().slice(0, 10)): ExamReviewSet[] {
  const cutoff = new Date(today);
  cutoff.setDate(cutoff.getDate() - EXAM_SET_GRACE_DAYS);
  const cutoffStr = cutoff.toISOString().slice(0, 10);
  return EXAM_REVIEW_SETS.filter((s) => !s.closed && s.examDate >= cutoffStr);
}

function wordsForIds(ids: number[]): Word[] {
  const all = getWords();
  const byId = new Map(all.map((w) => [w.id, w]));
  return ids.map((id) => byId.get(id)).filter((w): w is Word => !!w);
}

export function getWordsForExamSet(set: ExamReviewSet): Word[] {
  return wordsForIds(set.wordIds);
}

export function getWordsForDayGroup(group: ExamReviewDayGroup): Word[] {
  return wordsForIds(group.wordIds);
}
