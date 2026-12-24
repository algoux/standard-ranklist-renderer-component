import App from './App.svelte';
import demoData from '../../../dev/demo';
import './style.css';

new App({
  target: document.getElementById('app')!,
  props: { initialRanklist: demoData },
});
