import { Batery } from '../batery';
import { Chassis } from '../chassis';
import { Engine } from '../engine';
import { PitCrew } from '../pitstop';
import { ScuderiaColors } from '../scuderiaColours';
import type { leagueScuderia } from '../scuderias';
import { Suspension } from '../tyres';

export const RacingBullsEngine: Engine = {
  name: 'Racing Bulls Engine',
  initialAccelerationNerf: 0,
  medialAccelerationNerf: 0,
  finalAccelerationNerf: 0,
  topSpeedBoostNerf: 0,
  confiability: 100,
};

export const RacingBullsChassis: Chassis = {
  name: 'Racing Bulls Chassis',
  accelerationNerf: 0,
  slipstreamNerf: 0,
  dirtyAirBoost: 0,
  confiability: 100,
};

export const RacingBullsBatery: Batery = {
  name: 'Racing Bulls Batery',
  ERSConsputionReduction: 0,
  ERSSpeedBoost: 0,
  ERSChargeBoost: 0,
  confiability: 100,
};

export const RacingBullsSuspension: Suspension = {
  name: 'Racing Bulls Suspension',
  tyreDurabilityBoost: 0,
  tyreSpeedDegradatedBoost: 0,
  peakTimeBoost: 0,
  warmUpTimeBoost: 0,
  tyreBlowoutChanceReduction: 0,
  confiability: 100,
};

export const RacingBullsPitCrew: PitCrew = {
  name: 'Racing Bulls Pit Crew',
  errorChanceReduction: 0,
  fastPitChanceBoost: 0,
  normalPitSpeedTimeBoost: 0,
};

export const RacingBulls: leagueScuderia = {
  name: 'Racing Bulls',
  tag: 'RB',
  color: ScuderiaColors.RACING_BULLS,
  engine: RacingBullsEngine,
  chassis: RacingBullsChassis,
  batery: RacingBullsBatery,
  suspension: RacingBullsSuspension,
  pitCrew: RacingBullsPitCrew,
};
