import { Batery } from '../batery';
import { Chassis } from '../chassis';
import { Engine } from '../engine';
import { PitCrew } from '../pitstop';
import { ScuderiaColors } from '../scuderiaColours';
import type { leagueScuderia } from '../scuderias';
import { Suspension } from '../tyres';

export const AbarthEngine: Engine = {
  name: 'Abarth Engine',
  initialAccelerationNerf: 0,
  medialAccelerationNerf: 0,
  finalAccelerationNerf: 0,
  topSpeedBoostNerf: 0,
  confiability: 100,
};

export const AbarthChassis: Chassis = {
  name: 'Abarth Chassis',
  accelerationNerf: 0,
  slipstreamNerf: 0,
  dirtyAirBoost: 0,
  confiability: 100,
};

export const AbarthBatery: Batery = {
  name: 'Abarth Batery',
  ERSConsputionReduction: 0,
  ERSSpeedBoost: 0,
  ERSChargeBoost: 0,
  confiability: 100,
};

export const AbarthSuspension: Suspension = {
  name: 'Abarth Suspension',
  tyreDurabilityBoost: 0,
  tyreSpeedDegradatedBoost: 0,
  peakTimeBoost: 0,
  warmUpTimeBoost: 0,
  tyreBlowoutChanceReduction: 0,
  confiability: 100,
};

export const AbarthPitCrew: PitCrew = {
  name: 'Abarth Pit Crew',
  errorChanceReduction: 0,
  fastPitChanceBoost: 0,
  normalPitSpeedTimeBoost: 0,
};

export const Abarth: leagueScuderia = {
  name: 'Abarth',
  tag: 'ABR',
  color: ScuderiaColors.ABARTH,
  engine: AbarthEngine,
  chassis: AbarthChassis,
  batery: AbarthBatery,
  suspension: AbarthSuspension,
  pitCrew: AbarthPitCrew,
};
