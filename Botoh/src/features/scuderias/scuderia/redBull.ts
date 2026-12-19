import type { leagueScuderia } from "../scuderias";
import { ScuderiaColors } from "../scuderiaColours";

export const RedBull: leagueScuderia = {
  name: "Red Bull",
  tag: "RBR",
  color: ScuderiaColors.RED_BULL,
  series: "WEC",
  engine: {
    name: "Red Bull Engine", initialAccelerationNerf: 0, medialAccelerationNerf: 0,
    finalAccelerationNerf: 0, topSpeedBoostNerf: 0, confiability: 100,
  },
  chassis: {
    name: "Red Bull Chassis", accelerationNerf: 0, slipstreamNerf: 0,
    dirtyAirBoost: 0, confiability: 100,
  },
  batery: {
    name: "Red Bull Batery", ERSConsputionReduction: 0, ERSSpeedBoost: 0,
    ERSChargeBoost: 0, confiability: 100,
  },
  suspension: {
    name: "Red Bull Suspension", tyreDurabilityBoost: 0, tyreSpeedDegradatedBoost: 0,
    peakTimeBoost: 0, warmUpTimeBoost: 0, tyreBlowoutChanceReduction: 0, confiability: 100,
  },
  pitCrew: {
    name: "Red Bull Pit Crew", errorChanceReduction: 0, fastPitChanceBoost: 0,
    normalPitSpeedTimeBoost: 0,
  },
};
