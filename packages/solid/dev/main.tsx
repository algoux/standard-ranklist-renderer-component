import { render } from 'solid-js/web';
import demoData from '../../../dev/demo';

import App from './App';

render(() => <App initialRanklist={demoData} />, document.getElementById('root')!);
