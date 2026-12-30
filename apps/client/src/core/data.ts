import { coursesConst } from "./const";

type YearRecord = {
  year: number;
  accept: number | null; // seats, null = no data
  rank: number | null; // rank of the last student accepted that year
  gpax: number | null;
  score: number | null; // lowest score accepted that year
  weight: number; // how much the year counts, 0 = shown but not used
};

type Department = {
  name: string;
  key: string;
  weights: { name: string; credits: number }[];
  record: YearRecord[];
};

// Civil 2566 (7.5) is an outlier, so its weight is 0.
// Nuclear took nobody in 3 of the 8 years, so every weight is 0 and no % is shown.
// prettier-ignore
export const departments: Department[] = [
  {
    name: "🏗️🧱 Civil",
    key: "civil",
    weights: [],
    record: [
      { year: 2561, accept: 100, rank: 534, gpax: 2.18, score: 78.5, weight: 0.075 },
      { year: 2562, accept: 103, rank: 474, gpax: 2.43, score: 87.5, weight: 0.075 },
      { year: 2563, accept: 88, rank: 458, gpax: 2.5, score: 90.0, weight: 0.075 },
      { year: 2564, accept: 91, rank: 516, gpax: 2.07, score: 74.5, weight: 0.075 },
      { year: 2565, accept: 90, rank: 474, gpax: null, score: 76.0, weight: 0.075 },
      { year: 2566, accept: 95, rank: 541, gpax: null, score: 7.5, weight: 0 },
      { year: 2567, accept: 90, rank: 501, gpax: null, score: 66.0, weight: 0.3125 },
      { year: 2568, accept: 100, rank: 493, gpax: 1.82, score: 65.5, weight: 0.3125 },
    ],
  },
  {
    name: "💡📡 Electrical",
    key: "electrical",
    weights: [
      { name: coursesConst.calculusI.name, credits: 6 },
      { name: coursesConst.calculusII.name, credits: 6 },
      { name: coursesConst.physicsII.name, credits: 6 },
    ],
    record: [
      { year: 2561, accept: 117, rank: 442, gpax: 2.31, score: 107.0, weight: 0.025 },
      { year: 2562, accept: 119, rank: 371, gpax: 2.63, score: 118.5, weight: 0.1 },
      { year: 2563, accept: 110, rank: 363, gpax: 2.67, score: 121.0, weight: 0.1 },
      { year: 2564, accept: 119, rank: 382, gpax: 2.56, score: 110.0, weight: 0.025 },
      { year: 2565, accept: 120, rank: 301, gpax: null, score: 124.0, weight: 0.1 },
      { year: 2566, accept: 127, rank: 437, gpax: null, score: 87.5, weight: 0 },
      { year: 2567, accept: 119, rank: 287, gpax: 2.74, score: 120.0, weight: 0.1 },
      { year: 2568, accept: 112, rank: 242, gpax: 2.79, score: 123.5, weight: 0.55 },
    ],
  },
  {
    name: "🪛⚙️ Mechanical",
    key: "mechanical",
    weights: [],
    record: [
      { year: 2561, accept: 73, rank: 277, gpax: 2.78, score: 100.0, weight: 0.2 },
      { year: 2562, accept: 95, rank: 342, gpax: 2.75, score: 99.0, weight: 0.1 },
      { year: 2563, accept: 75, rank: 340, gpax: 2.85, score: 102.5, weight: 0.2 },
      { year: 2564, accept: 85, rank: 436, gpax: 2.44, score: 88.0, weight: 0.025 },
      { year: 2565, accept: 84, rank: 370, gpax: 2.93, score: 93.5, weight: 0.15 }, // from เกณฑ์ย้ายภาค 2566
      { year: 2566, accept: 90, rank: 427, gpax: null, score: 79.5, weight: 0.025 }, // from เกณฑ์ย้ายภาค 2567
      { year: 2567, accept: 85, rank: 367, gpax: 2.50, score: 90.0, weight: 0.15 }, // from เกณฑ์ย้ายภาค 2568
      { year: 2568, accept: 85, rank: 331, gpax: 2.58, score: 93.0, weight: 0.15 },
    ],
  },
  {
    name: "🚗🔧 Automobile",
    key: "automobile",
    weights: [],
    record: [
      { year: 2561, accept: 20, rank: 547, gpax: 2.13, score: 76.5, weight: 0.07 },
      { year: 2562, accept: 15, rank: 469, gpax: 2.44, score: 88.0, weight: 0.2 },
      { year: 2563, accept: 20, rank: 474, gpax: 2.43, score: 87.5, weight: 0.2 },
      { year: 2564, accept: 15, rank: 528, gpax: 1.99, score: 71.5, weight: 0.07 },
      { year: 2565, accept: 15, rank: 477, gpax: 2.48, score: 76.0, weight: 0.07 }, // from เกณฑ์ย้ายภาค 2566
      { year: 2566, accept: 16, rank: 474, gpax: 2.29, score: 70.5, weight: 0.07 }, // from เกณฑ์ย้ายภาค 2567
      { year: 2567, accept: 15, rank: 454, gpax: 2.15, score: 77.5, weight: 0.07 }, // from เกณฑ์ย้ายภาค 2568
      { year: 2568, accept: 15, rank: 423, gpax: 2.28, score: 82.0, weight: 0.25 },
    ],
  },
  {
    name: "💼📈 Industrial",
    key: "industrial",
    weights: [
      { name: coursesConst.calculusI.name, credits: 5 },
      { name: coursesConst.calculusII.name, credits: 5 },
      { name: coursesConst.physicsI.name, credits: 2 },
      { name: coursesConst.physicsII.name, credits: 2 },
      { name: coursesConst.chem.name, credits: 2 },
      { name: coursesConst.engDrawing.name, credits: 4 },
      { name: coursesConst.engMaterials.name, credits: 4 },
      { name: coursesConst.comProg.name, credits: 5 },
      { name: coursesConst.explEngWorld.name, credits: 1 },
    ],
    record: [
      { year: 2561, accept: 82, rank: 361, gpax: 2.54, score: 98.0, weight: 0.025 },
      { year: 2562, accept: 65, rank: 311, gpax: 2.72, score: 107.0, weight: 0.025 },
      { year: 2563, accept: 78, rank: 266, gpax: 2.94, score: 115.5, weight: 0.2 },
      { year: 2564, accept: 80, rank: 262, gpax: 2.83, score: 112.0, weight: 0.2 },
      { year: 2565, accept: 80, rank: 238, gpax: null, score: 116.5, weight: 0.2 },
      { year: 2566, accept: 85, rank: 317, gpax: null, score: 98.5, weight: 0.025 },
      { year: 2567, accept: 80, rank: 330, gpax: null, score: 100.0, weight: 0.025 },
      { year: 2568, accept: 80, rank: 327, gpax: 2.58, score: 113.0, weight: 0.3 },
    ],
  },
  {
    name: "🧪⚗️ Chemical",
    key: "chemical",
    weights: [],
    record: [
      { year: 2561, accept: 76, rank: 545, gpax: 2.15, score: 77.5, weight: 0.15 },
      { year: 2562, accept: 80, rank: 569, gpax: 1.75, score: 63.0, weight: 0.1 },
      { year: 2563, accept: 78, rank: 550, gpax: 1.15, score: 41.5, weight: 0.05 },
      { year: 2564, accept: 80, rank: 573, gpax: 0.94, score: 34.0, weight: 0.05 },
      { year: 2565, accept: 40, rank: 512, gpax: null, score: 66.5, weight: 0.125 },
      { year: 2566, accept: 42, rank: 511, gpax: null, score: 57.5, weight: 0.125 },
      { year: 2567, accept: 40, rank: 480, gpax: null, score: 73.0, weight: 0.15 },
      { year: 2568, accept: 40, rank: 436, gpax: 2.42, score: 87.0, weight: 0.25 },
    ],
  },
  {
    name: "🛢️⛽ Petroleum",
    key: "petroleum",
    weights: [
      { name: coursesConst.comProg.name, credits: 4 },
      { name: coursesConst.expEngI.name, credits: 4 },
      { name: coursesConst.expEngII.name, credits: 4 },
    ],
    record: [
      { year: 2561, accept: 9, rank: 447, gpax: 2.42, score: 94.5, weight: 0.12 },
      { year: 2562, accept: 10, rank: 514, gpax: 2.32, score: 90.0, weight: 0.12 },
      { year: 2563, accept: 10, rank: 510, gpax: 2.18, score: 87.5, weight: 0.12 },
      { year: 2564, accept: 10, rank: 543, gpax: 1.88, score: 74.0, weight: 0.12 },
      { year: 2565, accept: 10, rank: 401, gpax: null, score: 97.5, weight: 0.12 },
      { year: 2566, accept: 11, rank: 483, gpax: null, score: 74.5, weight: 0.12 },
      { year: 2567, accept: 10, rank: 434, gpax: null, score: 88.5, weight: 0.12 },
      { year: 2568, accept: 10, rank: 442, gpax: 2.21, score: 86.0, weight: 0.16 },
    ],
  },
  {
    name: "🌍🌳 Environmental",
    key: "environmental",
    weights: [
      { name: coursesConst.physLabI.name, credits: 2 },
      { name: coursesConst.physLabII.name, credits: 2 },
      { name: coursesConst.chemLab.name, credits: 2 },
    ],
    record: [
      { year: 2561, accept: 22, rank: 565, gpax: 2.01, score: 82.0, weight: 0.25 },
      { year: 2562, accept: 26, rank: 561, gpax: 1.88, score: 76.5, weight: 0.033 },
      { year: 2563, accept: 14, rank: 499, gpax: 2.25, score: 90.0, weight: 0.2 },
      { year: 2564, accept: 17, rank: 553, gpax: 1.94, score: 80.5, weight: 0.1 },
      { year: 2565, accept: 13, rank: 493, gpax: null, score: 81.5, weight: 0.1 },
      { year: 2566, accept: 11, rank: 490, gpax: null, score: 77.5, weight: 0.033 },
      { year: 2567, accept: 9, rank: 499, gpax: null, score: 77.0, weight: 0.033 },
      { year: 2568, accept: 19, rank: 518, gpax: 2.13, score: 83.0, weight: 0.25 },
    ],
  },
  {
    name: "🔭📐 Survey",
    key: "survey",
    weights: [
      { name: coursesConst.comProg.name, credits: 6 },
      { name: coursesConst.calculusI.name, credits: 6 },
      { name: coursesConst.calculusII.name, credits: 6 },
    ],
    record: [
      { year: 2561, accept: 9, rank: 596, gpax: 1.6, score: 69.0, weight: 0.06 },
      { year: 2562, accept: 11, rank: 572, gpax: 1.6, score: 66.5, weight: 0.06 },
      { year: 2563, accept: 5, rank: 526, gpax: 1.93, score: 84.5, weight: 0.06 },
      { year: 2564, accept: 2, rank: 467, gpax: 2.31, score: 101.0, weight: 0.2 },
      { year: 2565, accept: 32, rank: 561, gpax: null, score: 35.5, weight: 0.06 },
      { year: 2566, accept: 6, rank: 520, gpax: null, score: 55.5, weight: 0.06 },
      { year: 2567, accept: 3, rank: 395, gpax: null, score: 103.0, weight: 0.2 },
      { year: 2568, accept: 1, rank: 436, gpax: 2.08, score: 93.5, weight: 0.3 },
    ],
  },
  {
    name: "🪨⛓️ Metallurgical",
    key: "metallurgical",
    weights: [],
    record: [
      { year: 2561, accept: 46, rank: 614, gpax: 0.97, score: 35.0, weight: 0.04 },
      { year: 2562, accept: 30, rank: 572, gpax: 1.63, score: 58.5, weight: 0.3 },
      { year: 2563, accept: 34, rank: 552, gpax: 0.97, score: 35.0, weight: 0.04 },
      { year: 2564, accept: 7, rank: 550, gpax: 1.78, score: 64.0, weight: 0.2 },
      { year: 2565, accept: 27, rank: 550, gpax: null, score: 49.5, weight: 0.04 },
      { year: 2566, accept: 10, rank: 532, gpax: null, score: 39.0, weight: 0.04 },
      { year: 2567, accept: 45, rank: 547, gpax: null, score: 45.0, weight: 0.04 },
      { year: 2568, accept: 36, rank: 532, gpax: 1.5, score: 54.0, weight: 0.3 },
    ],
  },
  {
    name: "💻🥗 Computer",
    key: "computer",
    weights: [{ name: coursesConst.comProg.name, credits: 9 }],
    record: [
      { year: 2561, accept: 56, rank: 191, gpax: 2.82, score: 125.0, weight: 0.25 },
      { year: 2562, accept: 33, rank: 115, gpax: 3.17, score: 136.0, weight: 0.025 },
      { year: 2563, accept: 58, rank: 133, gpax: 3.22, score: 140.0, weight: 0.025 },
      { year: 2564, accept: 62, rank: 104, gpax: 3.28, score: 141.5, weight: 0.025 },
      { year: 2565, accept: 37, rank: 72, gpax: null, score: 153.0, weight: 0.05 },
      { year: 2566, accept: 57, rank: 248, gpax: null, score: 115.0, weight: 0.3 },
      { year: 2567, accept: 42, rank: 113, gpax: 3.21 , score: 139.5, weight: 0.025 }, // from เพื่อน Rank 113 CP
      { year: 2568, accept: 33, rank: 278, gpax: 2.79, score: 113.0, weight: 0.3 },
    ],
  },
  {
    name: "☢️⚠️ Nuclear",
    key: "nuclear",
    weights: [],
    record: [
      { year: 2561, accept: 5, rank: 571, gpax: 1.97, score: 71.0, weight: 0 },
      { year: 2562, accept: 0, rank: null, gpax: null, score: null, weight: 0 },
      { year: 2563, accept: 0, rank: null, gpax: null, score: null, weight: 0 },
      { year: 2564, accept: 3, rank: 548, gpax: 1.79, score: 64.5, weight: 0 },
      { year: 2565, accept: 12, rank: 537, gpax: null, score: 57.5, weight: 0 },
      { year: 2566, accept: 1, rank: 448, gpax: null, score: 75.0, weight: 0 },
      { year: 2567, accept: 0, rank: null, gpax: null, score: null, weight: 0 },
      { year: 2568, accept: 4, rank: 523, gpax: 1.76, score: 63.5, weight: 0 },
    ],
  },
];

// Weighted average of the lowest accepted scores, null if no year counts.
export const getWeightedMinScore = (record: YearRecord[]): number | null => {
  let sum = 0,
    totalWeight = 0;
  for (const { score, weight } of record) {
    if (score === null) continue;
    sum += score * weight;
    totalWeight += weight;
  }
  return totalWeight > 0 ? sum / totalWeight : null;
};

export const coursesList = [
  {
    name: coursesConst.engDrawing.name,
    key: coursesConst.engDrawing.key,
    credits: coursesConst.engDrawing.credits,
    semester: coursesConst.engDrawing.semester,
  },
  {
    name: coursesConst.engMaterials.name,
    key: coursesConst.engMaterials.key,
    credits: coursesConst.engMaterials.credits,
    semester: coursesConst.engMaterials.semester,
  },
  {
    name: coursesConst.explEngWorld.name,
    key: coursesConst.explEngWorld.key,
    credits: coursesConst.explEngWorld.credits,
    semester: coursesConst.explEngWorld.semester,
  },
  {
    name: coursesConst.comProg.name,
    key: coursesConst.comProg.key,
    credits: coursesConst.comProg.credits,
    semester: coursesConst.comProg.semester,
  },
  {
    name: coursesConst.calculusI.name,
    key: coursesConst.calculusI.key,
    credits: coursesConst.calculusI.credits,
    semester: coursesConst.calculusI.semester,
  },
  {
    name: coursesConst.calculusII.name,
    key: coursesConst.calculusII.key,
    credits: coursesConst.calculusII.credits,
    semester: coursesConst.calculusII.semester,
  },
  {
    name: coursesConst.physicsI.name,
    key: coursesConst.physicsI.key,
    credits: coursesConst.physicsI.credits,
    semester: coursesConst.physicsI.semester,
  },
  {
    name: coursesConst.physicsII.name,
    key: coursesConst.physicsII.key,
    credits: coursesConst.physicsII.credits,
    semester: coursesConst.physicsII.semester,
  },
  {
    name: coursesConst.chem.name,
    key: coursesConst.chem.key,
    credits: coursesConst.chem.credits,
    semester: coursesConst.chem.semester,
  },
  {
    name: coursesConst.expEngI.name,
    key: coursesConst.expEngI.key,
    credits: coursesConst.expEngI.credits,
    semester: coursesConst.expEngI.semester,
  },
  {
    name: coursesConst.expEngII.name,
    key: coursesConst.expEngII.key,
    credits: coursesConst.expEngII.credits,
    semester: coursesConst.expEngII.semester,
  },
  {
    name: coursesConst.physLabI.name,
    key: coursesConst.physLabI.key,
    credits: coursesConst.physLabI.credits,
    semester: coursesConst.physLabI.semester,
  },
  {
    name: coursesConst.physLabII.name,
    key: coursesConst.physLabII.key,
    credits: coursesConst.physLabII.credits,
    semester: coursesConst.physLabII.semester,
  },
  {
    name: coursesConst.chemLab.name,
    key: coursesConst.chemLab.key,
    credits: coursesConst.chemLab.credits,
    semester: coursesConst.chemLab.semester,
  },
];
