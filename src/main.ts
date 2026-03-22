import { Router } from './router';
import { homePage } from './pages/home';
import { aboutPage } from './pages/about';
import { demoPage, initDemo } from './pages/demo';
import { scrollbarDemoPage, initScrollbarDemo } from './pages/scrollbar-demo';
import { scrollboxDemoPage, initScrollboxDemo } from './pages/scrollbox-demo';
import './styles/main.css';

const router = new Router('app');

router
  .addRoute('/', homePage)
  .addRoute('/about', aboutPage)
  .addRoute('/demo', demoPage)
  .addRoute('/scrollbar', scrollbarDemoPage)
  .addRoute('/scrollbox', scrollboxDemoPage)
  .start();

// Initialize demo pages if navigated to them
function onRouteChange() {
  const hash = window.location.hash;
  if (hash === '#/demo') {
    requestAnimationFrame(() => initDemo());
  } else if (hash === '#/scrollbar') {
    requestAnimationFrame(() => initScrollbarDemo());
  } else if (hash === '#/scrollbox') {
    requestAnimationFrame(() => initScrollboxDemo());
  }
}
window.addEventListener('hashchange', onRouteChange);
onRouteChange();
