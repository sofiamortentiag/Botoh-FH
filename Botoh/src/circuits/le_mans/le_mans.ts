import { readFileSync } from "fs";
import { join } from "path";

import { bestTimes } from "../bestTimes";
import { Circuit, CircuitInfo, CircuitPhysics, Direction } from "../Circuit";

const le_mans_raw = readFileSync(
  join(__dirname, "le_mans.hbs"),
  "utf-8"
);
const le_mans_json = JSON.parse(le_mans_raw);

const LE_MANS_INFO: CircuitInfo = {
  finishLine: {
    bounds: {
      minX: -15,
      maxX: 15,
      minY: -73,
      maxY: 250,
    },
    passingDirection: Direction.LEFT,
  },
  sectorOne: {
    bounds: {
      minX: -15,
      maxX: 15,
      minY: -73,
      maxY: 250,
    },
    passingDirection: Direction.RIGHT,
  },
  sectorTwo: {
    bounds: {
      minX: 2240,
      maxX: 2270,
      minY: -2897,
      maxY: -2560,
    },
    passingDirection: Direction.RIGHT,
  },
  sectorThree: {
   bounds: {
      minX: 5480,
      maxX: 5510,
      minY: -1419,
      maxY: -621,
    },
    passingDirection: Direction.LEFT,
  },
  name: "Circuit de la Sarthe By Nanoseb",
  boxLine: {
    minX: -100,
    maxX: 650,
    minY: -73,
    maxY: -30,
  },
  pitlaneStart: {
    minX: 650,
    maxX: 680,
    minY: -30,
    maxY: 23,
  },
  pitlaneEnd: {
    minX: -130,
    maxX: -10,
    minY: -30,
    maxY: 23,
  },
  drsStart: [
    {
      minX: 0,
      maxX: 0,
      minY: 0,
      maxY: 0,
    },
  ],
  drsEnd: [
    {
      minX: 0,
      maxX: 0,
      minY: 0,
      maxY: 0,
    },
  ],
  checkpoints: [],
  lastPlace: {
    x: le_mans_json.redSpawnPoints[
      le_mans_json.redSpawnPoints.length - 1
    ][0],
    y: le_mans_json.redSpawnPoints[
      le_mans_json.redSpawnPoints.length - 1
    ][1],
  },
  BestTime: bestTimes.le_mans,
  MainColor: [0x0055a4, 0xffffff, 0xef4135],
    AvatarColor: 0x000001,
    Angle: 0,
  Limit: 5,
  Votes: 0,
  pitSpeed: 0.97,
  physicsType: CircuitPhysics.FH_NEWGEN,
CutDetectSegments: 
[
  {
    v0: [
      882.9648000000003,
      -20.995200000000008
    ],
    v1: [
      917.9568000000003,
      36.158400000000015
    ],
    index: 232,
    penalty: 5
  },
  {
    v0: [
      1303.0548680384456,
      205.45325334128904
    ],
    v1: [
      1051.3283594401096,
      -96.24837093465793
    ],
    index: 233,
    penalty: 5
  },
  {
    v0: [
      1248.3745920000006,
      -318.7071360000001
    ],
    v1: [
      1335.2947200000006,
      -148.64601600000006
    ],
    index: 234,
    penalty: 5
  },
  {
    v0: [
      1568.3414400000006,
      -136.04889600000007
    ],
    v1: [
      1468.8241920000007,
      -254.4618240000001
    ],
    index: 235,
    penalty: 5
  },
  {
    v0: [
      -988.3967322905256,
      27.763953154228247
    ],
    v1: [
      -664.4839454911961,
      -349.8258097432759
    ],
    index: 236,
    penalty: 5
  },
  {
    v0: [
      -838.4713852576931,
      -583.0430162387931
    ],
    v1: [
      -962.4837093465792,
      -401.65185563116864
    ],
    index: 237,
    penalty: 5
  },
  {
    v0: [
      -1369.6883556085936,
      -460.8816223601889
    ],
    v1: [
      -1173.4897533187138,
      -525.6641797200548
    ],
    index: 238,
    penalty: 5
  },
  {
    v0: [
      -1101.3034751177204,
      -862.5334779913576
    ],
    v1: [
      -1240.1232408888618,
      -812.5583623137467
    ],
    index: 239,
    penalty: 5
  },
  {
    v0: [
      -1545.6666240000006,
      -906.9926400000004
    ],
    v1: [
      -1483.9407360000007,
      -1017.8472960000004
    ],
    index: 240,
    penalty: 5
  },
  {
    v0: [
      -1704.8011690864503,
      -1452.984157404552
    ],
    v1: [
      -1795.4023039734266,
      -1488.147889066634
    ],
    index: 241,
    penalty: 5
  },
  {
    v0: [
      1662.4095407161356,
      -2706.128520402864
    ],
    v1: [
      1597.2842185025138,
      -2401.0678005601094
    ],
    index: 242,
    penalty: 5
  },
  {
    v0: [
      4376.692984320002,
      -2964.5054438400016
    ],
    v1: [
      4312.7500032000025,
      -3212.1144345600014
    ],
    index: 243,
    penalty: 5
  },
  {
    v0: [
      5519.574258704994,
      -1379.8935646762484
    ],
    v1: [
      5487.852567563011,
      -1135.6365428829815
    ],
    index: 244,
    penalty: 5
  },
  {
    v0: [
      2510.4351788974095,
      -680.7690845429764
    ],
    v1: [
      2269.2302818099215,
      -336.4173564641282
    ],
    index: 245,
    penalty: 5
  },
  {
    v0: [
      1997.3016469094412,
      -214.29428495155213
    ],
    v1: [
      2038.5603793059852,
      -288.8773781299202
    ],
    index: 246,
    penalty: 5
  },
  {
    v0: [
      2535.8251680645135,
      -196.7724160450561
    ],
    v1: [
      2599.3001409822737,
      -271.3555092234242
    ],
    index: 247,
    penalty: 5
  }
]
};

export const LE_MANS: Circuit = {
  map: le_mans_raw,
  info: LE_MANS_INFO,
};
