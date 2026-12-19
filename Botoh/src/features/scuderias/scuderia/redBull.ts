import { Batery } from '../batery';
import { Chassis } from '../chassis';
import { Engine } from '../engine';
import { PitCrew } from '../pitstop';
import { ScuderiaColors } from '../scuderiaColours';
import type { leagueScuderia } from '../scuderias';
import { Suspension } from '../tyres';

export const RedBullEngine: Engine = {
  name: 'Red Bull Engine',
  initialAccelerationNerf: 0,
  medialAccelerationNerf: 0,
  finalAccelerationNerf: 0,
  topSpeedBoostNerf: 0,
  confiability: 100,
};

export const RedBullChassis: Chassis = {
  name: 'Red Bull Chassis',
  accelerationNerf: 0,
  slipstreamNerf: 0,
  dirtyAirBoost: 0,
  confiability: 100,
};

export const RedBullBatery: Batery = {
  name: 'Red Bull Batery',
  ERSConsputionReduction: 0,
  ERSSpeedBoost: 0,
  ERSChargeBoost: 0,
  confiability: 100,
};

export const RedBullSuspension: Suspension = {
  name: 'Red Bull Suspension',
  tyreDurabilityBoost: 0,
  tyreSpeedDegradatedBoost: 0,
  peakTimeBoost: 0,
  warmUpTimeBoost: 0,
  tyreBlowoutChanceReduction: 0,
  confiability: 100,
};

export const RedBullPitCrew: PitCrew = {
  name: 'Red Bull Pit Crew',
  errorChanceReduction: 0,
  fastPitChanceBoost: 0,
  normalPitSpeedTimeBoost: 0,
};

export const RedBull: leagueScuderia = {
  name: 'Red Bull',
  tag: 'RBR',
  color: ScuderiaColors.RED_BULL,
  engine: RedBullEngine,
  chassis: RedBullChassis,
  batery: RedBullBatery,
  suspension: RedBullSuspension,
  pitCrew: RedBullPitCrew,
};
