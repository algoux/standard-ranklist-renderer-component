import type { RankProblemStatus, TimeDuration } from '@algoux/standard-ranklist';
import { describe, expect, it } from 'vitest';
import { makeSrk040Preview } from '../../../dev/srk-040';
import {
  calculateDirtPercentage,
  calculateProblemStatisticsFooter,
  caniuse,
  convertToStaticRanklist,
  formatProblemStatisticsAcceptedRange,
  formatRanklistStatusTime,
  formatSolutionTimestamp,
  getAcceptedStatusDetails,
  getProgressDurationMinutes,
  getProgressMetrics,
  getRankProblemStatusCellPresentation,
  getRankProblemStatusTries,
  isBeforeContestFreeze,
  isProgressEnded,
} from '../src';

describe('SRK 0.4 rendering', () => {
  it('supports the 0.3 and 0.4 series', () => {
    expect(['0.2.9', '0.3.0', '0.3.14', '0.4.0', '0.4.1', '0.5.0'].map(caniuse)).toEqual([
      false,
      true,
      true,
      true,
      true,
      false,
    ]);
  });

  it('uses SRK 0.4.1 score criteria for ties and preserves partial scores', () => {
    const input = makeSrk040Preview();
    input.version = '0.4.1';
    input.sorter = { algorithm: 'score', config: {} };
    input.rows.forEach((row, i) => {
      row.score = { value: 140, time: [i === 0 ? 61 : 62, 's'] };
      row.statuses = [{ result: 'AC', score: 100 }, { result: 'RJ', score: 40 }, { result: null }];
    });
    expect(convertToStaticRanklist(input).rows.map((row) => row.rankValues[0].rank)).toEqual([1, 1, 1]);
    input.sorter.config.sortCriteria = ['scoreValue.desc', 'scoreTime.asc'];
    const ranked = convertToStaticRanklist(input);
    expect(ranked.rows.map((row) => row.rankValues[0].rank)).toEqual([1, 2, 2]);
    expect(ranked.rows[0].statuses[1].score).toBe(40);
  });

  it('renders signed clocks at the source or configured precision', () => {
    const data = makeSrk040Preview();
    expect(formatRanklistStatusTime('0:02:03', data)).toBe('0:02:03');
    expect(formatRanklistStatusTime('-0:14:50.123456789', data)).toBe('-0:14:50.123456789');
    expect(formatRanklistStatusTime([75, 'm'], data)).toBe('1:15');
    expect(formatRanklistStatusTime([1, 'ns'], data)).toBe('0:00:00.000000001');
    expect(formatRanklistStatusTime([-1, 'us'], data)).toBe('-0:00:00.000001');
    expect(formatSolutionTimestamp({ time: '-0:00:00.007', result: 'AC' })).toBe('-0:00:00.007');
    expect(formatSolutionTimestamp({ time: [2, 'm'], result: 'AC' })).toBe('0:02:00');
    data.sorter = { algorithm: 'ICPC', config: { timePrecision: 'us' } };
    expect(formatRanklistStatusTime('1:02:03.123456789', data)).toBe('1:02:03.123456');
    data.sorter.config.timePrecision = 'm';
    expect(formatRanklistStatusTime('1:02:03.123456789', data)).toBe('1:02');
  });

  it('preserves fractional tuple values unless the status explicitly asks for coarser precision', () => {
    const data = makeSrk040Preview();
    const samples: [TimeDuration, string][] = [
      [[1.001, 's'], '0:00:01.001'],
      [[1.25, 'm'], '0:01:15'],
      [[-1.25, 'ms'], '-0:00:00.001250'],
      [[1.001, 'us'], '0:00:00.000001001'],
    ];
    for (const [time, clock] of samples) {
      expect(formatRanklistStatusTime(time, data)).toBe(clock);
      expect(formatRanklistStatusTime(clock, data)).toBe(clock);
      expect(formatSolutionTimestamp({ result: 'AC', time })).toBe(clock);
    }
    data.sorter = { algorithm: 'ICPC', config: { timePrecision: 's' } };
    expect(formatRanklistStatusTime([1.001, 's'], data)).toBe('0:00:01');
  });

  it('fills missing ICPC details from the first acceptance without changing the summary', () => {
    const data = convertToStaticRanklist(makeSrk040Preview());
    const status: RankProblemStatus = {
      result: 'AC',
      solutions: [
        { result: 'CE', time: [0, 's'] },
        { result: '?', time: [1, 's'] },
        { result: 'AC', time: '0:01:00.000000001' },
        { result: 'WA', time: [61, 's'] },
        { result: 'AC', time: [62, 's'] },
      ],
    };
    data.rows = [{ ...data.rows[0], statuses: [status, { result: null }, { result: null }] }];
    expect(getAcceptedStatusDetails(status)).toBe('1/1');
    expect(getRankProblemStatusCellPresentation(status, data, 'detailed').primary).toBe('0:01:00.000000001');
    expect(getRankProblemStatusCellPresentation(status, data, 'compact')).toEqual({
      primary: '+',
      secondary: '0:01:00.000000001',
    });
    expect(calculateProblemStatisticsFooter(data)[0]).toMatchObject({
      accepted: 1,
      attempted: 1,
      submitted: 1,
      dirt: 0,
      firstAcceptedTime: '0:01:00.000000001',
      lastAcceptedTime: '0:01:00.000000001',
    });
    data.sorter = { algorithm: 'ICPC', config: { noPenaltyResults: ['?'] } };
    expect(getRankProblemStatusCellPresentation(status, data, 'minimal').primary).toBe('+1');
    expect(calculateDirtPercentage(data.rows[0], data)).toBe('50%');
    expect(calculateProblemStatisticsFooter(data)[0]).toMatchObject({ submitted: 2, dirt: 1 });
    expect(getAcceptedStatusDetails({ ...status, tries: 3, time: [0, 's'] }, data)).toBe('3/0');
    expect(getAcceptedStatusDetails({ ...status, time: [0, 's'] }, data)).toBe('2/0');
    expect(getAcceptedStatusDetails({ ...status, tries: 3 }, data)).toBe('3/1');
    expect(status).not.toHaveProperty('time');
    expect(status).not.toHaveProperty('tries');
  });

  it('keeps the confirmed result authoritative and handles missing details on 0.3 data', () => {
    const data = makeSrk040Preview();
    data.version = '0.3.14';
    const status: RankProblemStatus = {
      result: 'FB',
      solutions: [
        { result: 'WA', time: [0, 's'] },
        { result: 'FB', time: [60, 's'] },
      ],
    };
    expect(getRankProblemStatusCellPresentation(status, data).primary).toBe('2/1');
    const frozen: RankProblemStatus = {
      result: '?',
      solutions: [
        { result: '?', time: [0, 's'] },
        { result: 'AC', time: [10, 's'] },
      ],
    };
    expect(getRankProblemStatusCellPresentation(frozen, data, 'compact')).toEqual({ primary: '-1' });
    expect(getRankProblemStatusTries({ ...status, result: null })).toBe(0);
    expect(getRankProblemStatusCellPresentation({ ...status, result: null }, data)).toEqual({});
    expect(getRankProblemStatusCellPresentation({ ...status, result: 'RJ' }, data, 'compact')).toEqual({
      primary: '-1',
      secondary: '0:00:00',
    });
  });

  it('keeps original time precision in acceptance ranges and ignores repeated ACs', () => {
    const data = convertToStaticRanklist(makeSrk040Preview());
    const stats = calculateProblemStatisticsFooter(data);
    expect(formatProblemStatisticsAcceptedRange(stats[1], data)).toBe('0:40:00.000000000 / 0:40:00.000000001');
  });

  it('rounds the tie breaker for medals and keeps original timestamps in the renderer', () => {
    const input = makeSrk040Preview();
    input.sorter = { algorithm: 'ICPC', config: { rankingTimePrecision: 'min' } };
    const tied = convertToStaticRanklist(input);
    expect(tied.rows.map((row) => row.rankValues[0].rank)).toEqual([1, 1, 1]);
    expect(tied.rows.map((row) => row.rankValues[0].segmentIndex)).toEqual([0, 0, 0]);
    const statistics = calculateProblemStatisticsFooter(tied);
    expect(formatProblemStatisticsAcceptedRange(statistics[1], tied)).toBe('0:40:00.000000000 / 0:40:00.000000001');

    input.sorter.config.rankingTimeRounding = 'ceil';
    const distinct = convertToStaticRanklist(input);
    expect(distinct.rows.map((row) => row.rankValues[0].rank)).toEqual([1, 1, 3]);
    expect(distinct.rows[2].rankValues[0].segmentIndex).toBe(2);
  });

  it('resolves string contest and freeze durations independently of the wall-clock timestamp', () => {
    const data = makeSrk040Preview();
    const { contest } = data;
    const start = Date.parse(contest.startAt);
    expect(getProgressDurationMinutes(contest)).toBe(120);
    expect(getProgressMetrics(data, start + 60000, 0, 0, false)).toMatchObject({
      elapsed: 60000,
      remaining: 7140000,
      frozenBreakpoint: 0.75,
      supportRegen: true,
    });
    expect(isBeforeContestFreeze(contest, 5400000)).toBe(false);
    contest.duration = '2:00:00.000000001';
    expect(isBeforeContestFreeze(contest, 5400000)).toBe(true);
    expect(isProgressEnded(contest, start + 7200000)).toBe(false);
    expect(isProgressEnded(contest, start + 7200001)).toBe(true);
  });
});
