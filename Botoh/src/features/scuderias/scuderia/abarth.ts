import type { leagueScuderia } from "../scuderias";
import { ScuderiaColors } from "../scuderiaColours";

export const Abarth: leagueScuderia = {
  name: "Abarth",
  tag: "ABR",
  color: ScuderiaColors.ABARTH,
  series: "WEC",
  engine: {
    name: "Abarth Engine", initialAccelerationNerf: 0, medialAccelerationNerf: 0,
    finalAccelerationNerf: 0, topSpeedBoostNerf: 0, confiability: 100,
  },
  chassis: {
    name: "Abarth Chassis", accelerationNerf: 0, slipstreamNerf: 0,
    dirtyAirBoost: 0, confiability: 100,
  },
  batery: {
    name: "Abarth Batery", ERSConsputionReduction: 0, ERSSpeedBoost: 0,
    ERSChargeBoost: 0, confiability: 100,
  },
  suspension: {
    name: "Abarth Suspension", tyreDurabilityBoost: 0, tyreSpeedDegradatedBoost: 0,
    peakTimeBoost: 0, warmUpTimeBoost: 0, tyreBlowoutChanceReduction: 0, confiability: 100,
  },
  pitCrew: {
    name: "Abarth Pit Crew", errorChanceReduction: 0, fastPitChanceBoost: 0,
    normalPitSpeedTimeBoost: 0,
  },
};
