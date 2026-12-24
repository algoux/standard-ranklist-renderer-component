import type * as srk from '@algoux/standard-ranklist';
import original from '../demo.json';
import { makeSrk040Preview } from './srk-040';

const query = new URLSearchParams(window.location.search);
export default query.get('srk') === '0.4.0'
  ? makeSrk040Preview(query.get('sort') === 'legacy')
  : (original as unknown as srk.Ranklist);
