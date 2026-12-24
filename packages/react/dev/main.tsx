import './index.css';

import React from 'react';
import ReactDOM from 'react-dom';
import data from '../../../dev/demo';

import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App initialRanklist={data} />
  </React.StrictMode>,
  document.getElementById('root'),
);
