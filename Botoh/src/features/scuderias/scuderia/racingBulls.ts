import type { leagueScuderia } from "../scuderias";
import { ScuderiaColors } from "../scuderiaColours";

export const RacingBulls: leagueScuderia = {
  name: "Racing Bulls",
  tag: "RB",
  color: ScuderiaColors.RACING_BULLS,
  series: "WEC",
  engine: {
    name: "Racing Bulls Engine", initialAccelerationNerf: 0, medialAccelerationNerf: 0,
    finalAccelerationNerf: 0, topSpeedBoostNerf: 0, confiability: 100,
  },
  chassis: {
    name: "Racing Bulls Chassis", accelerationNerf: 0, slipstreamNerf: 0,
    dirtyAirBoost: 0, confiability: 100,
  },
  batery: {
    name: "Racing Bulls Batery", ERSConsputionReduction: 0, ERSSpeedBoost: 0,
    ERSChargeBoost: 0, confiability: 100,
  },
  suspension: {
    name: "Racing Bulls Suspension", tyreDurabilityBoost: 0, tyreSpeedDegradatedBoost: 0,
    peakTimeBoost: 0, warmUpTimeBoost: 0, tyreBlowoutChanceReduction: 0, confiability: 100,
  },
  pitCrew: {
    name: "Racing Bulls Pit Crew", errorChanceReduction: 0, fastPitChanceBoost: 0,
    normalPitSpeedTimeBoost: 0,
  },
};
