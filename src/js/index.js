import { renderGreeting } from './greeting.js';
import { loadPlugin } from './plugins.js';

const app = document.getElementById('app');
app.innerHTML = renderGreeting(new URLSearchParams(location.search).get('name') || 'world');

loadPlugin(new URLSearchParams(location.search).get('plugin') || 'confetti');
