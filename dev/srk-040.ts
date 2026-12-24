import type * as srk from '@algoux/standard-ranklist';
import { regenerateRanklistBySolutions } from '@algoux/standard-ranklist-utils';

/** All three teams solve two problems in 60 penalty minutes. Only Cobalt finishes a nanosecond later. */
export function makeSrk040Preview(legacy = false): srk.Ranklist {
  const ranklist: srk.Ranklist = {
    type: 'general',
    version: '0.4.0',
    contest: {
      title: 'SRK 0.4.0 · ICPC ties',
      startAt: '2026-01-01T00:00:00Z',
      duration: '2:00:00',
      frozenDuration: '0:30:00',
    },
    problems: [{ title: 'Alpha' }, { title: 'Beta' }, { title: 'Gamma' }],
    series: [
      {
        title: 'ICPC',
        rule: { preset: 'ICPC', options: { count: { value: [1, 1, 1] } } },
        segments: [{ style: 'gold' }, { style: 'silver' }, { style: 'bronze' }],
      },
    ],
    sorter: {
      algorithm: 'ICPC',
      config: legacy ? { sortCriteria: ['scoreValue.desc', 'scoreTime.asc'] } : {},
    },
    rows: ['Cobalt', 'Amber', 'Jade'].map((name) => ({
      user: { id: name, name },
      score: { value: 0 },
      statuses: [{ result: null }, { result: null }, { result: null }],
    })),
  };
  return regenerateRanklistBySolutions(ranklist, [
    ['Cobalt', 0, 'FB', '0:19:59.999999999'],
    ['Amber', 0, 'AC', [20, 'm']],
    ['Jade', 0, 'AC', '0:20:00'],
    ['Amber', 1, 'FB', '0:40:00.000000000'],
    ['Jade', 1, 'AC', [2400000000, 'us']],
    ['Cobalt', 1, 'AC', '0:40:00.000000001'],
    ['Amber', 1, 'AC', '1:10:00'],
    ['Jade', 2, '?', '1:45:00'],
  ]);
}
