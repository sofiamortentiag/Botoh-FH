import type { leagueScuderia } from "../scuderias";
import { ScuderiaColors } from "../scuderiaColours";

export const Yamaha: leagueScuderia = {
  name: "Yamaha",
  tag: "YAM",
  color: ScuderiaColors.YAMAHA,
  series: "WEC",
  engine: {
    name: "Yamaha Engine", initialAccelerationNerf: 0, medialAccelerationNerf: 0,
    finalAccelerationNerf: 0, topSpeedBoostNerf: 0, confiability: 100,
  },
  chassis: {
    name: "Yamaha Chassis", accelerationNerf: 0, slipstreamNerf: 0,
    dirtyAirBoost: 0, confiability: 100,
  },
  batery: {
    name: "Yamaha Batery", ERSConsputionReduction: 0, ERSSpeedBoost: 0,
    ERSChargeBoost: 0, confiability: 100,
  },
  suspension: {
    name: "Yamaha Suspension", tyreDurabilityBoost: 0, tyreSpeedDegradatedBoost: 0,
    peakTimeBoost: 0, warmUpTimeBoost: 0, tyreBlowoutChanceReduction: 0, confiability: 100,
  },
  pitCrew: {
    name: "Yamaha Pit Crew", errorChanceReduction: 0, fastPitChanceBoost: 0,
    normalPitSpeedTimeBoost: 0,
  },
};
