import type { leagueScuderia } from "../scuderias";
import { ScuderiaColors } from "../scuderiaColours";

export const Alpine: leagueScuderia = {
  name: "Alpine",
  tag: "ALP",
  color: ScuderiaColors.ALPINE,
  series: "WEC",
  engine: {
    name: "Alpine Engine", initialAccelerationNerf: 0, medialAccelerationNerf: 0,
    finalAccelerationNerf: 0, topSpeedBoostNerf: 0, confiability: 100,
  },
  chassis: {
    name: "Alpine Chassis", accelerationNerf: 0, slipstreamNerf: 0,
    dirtyAirBoost: 0, confiability: 100,
  },
  batery: {
    name: "Alpine Batery", ERSConsputionReduction: 0, ERSSpeedBoost: 0,
    ERSChargeBoost: 0, confiability: 100,
  },
  suspension: {
    name: "Alpine Suspension", tyreDurabilityBoost: 0, tyreSpeedDegradatedBoost: 0,
    peakTimeBoost: 0, warmUpTimeBoost: 0, tyreBlowoutChanceReduction: 0, confiability: 100,
  },
  pitCrew: {
    name: "Alpine Pit Crew", errorChanceReduction: 0, fastPitChanceBoost: 0,
    normalPitSpeedTimeBoost: 0,
  },
};
