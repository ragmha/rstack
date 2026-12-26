// Turns the test results into a page for the team. Runs on a developer's machine only.
import { render } from 'report-html';

console.log(render('<h1>{{title}}</h1>', { title: 'Test results' }));
