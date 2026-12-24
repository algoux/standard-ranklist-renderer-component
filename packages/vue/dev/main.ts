import { createApp } from 'vue';
import demoData from '../../../dev/demo';

import App from './App.vue';
import './style.css';

createApp(App, { initialRanklist: demoData }).mount('#app');
