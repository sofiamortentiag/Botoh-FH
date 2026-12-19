import { Batery } from "./batery";
import { Chassis } from "./chassis";
import { Engine } from "./engine";
import { PitCrew } from "./pitstop";
import { Suspension } from "./tyres";
import { Gorsche } from "./scuderia/gorsche";
import { Williams } from "./scuderia/williams";
import { Ferrari } from "./scuderia/ferrari";
import { Yamaha } from "./scuderia/yamaha";
import { Abarth } from "./scuderia/abarth";
import { Hrt } from "./scuderia/hrt";
import { RacingBulls } from "./scuderia/racingBulls";
import { RedBull } from "./scuderia/redBull";
import { Lotus } from "./scuderia/lotus";
import { Alpine } from "./scuderia/alpine";

export type ScuderiaSeries = "WEC" | "F2";

export interface leagueScuderia {
  name: string;
  tag: string;
  color: number;
  engine?: Engine;
  chassis?: Chassis;
  batery?: Batery;
  suspension?: Suspension;
  pitCrew?: PitCrew;
  series?: ScuderiaSeries;
}

export const leagueScuderia: { [key: string]: leagueScuderia } = {
  Gorsche,
  Williams,
  Ferrari,
  Yamaha,
  Abarth,
  Hrt,
  RacingBulls,
  RedBull,
  Lotus,
  Alpine,
};
