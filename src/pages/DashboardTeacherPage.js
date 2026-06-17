import { BasePage } from './BasePage.js';
import { createElement } from '../utils/dom.js';

export class DashboardTeacherPage extends BasePage {
    constructor() {
        super();
        this.setTitle('Teacher Dashboard');
    }
    
    render() {
        this.container.className = 'min-h-screen bg-bg-primary';
        this.container.setAttribute('data-page', 'teacher-dashboard');
        
        const content = createElement('div', 'p-lg');
        content.innerHTML = `
            <h1 class="font-barlow font-extrabold text-page-title text-text-primary">Teacher Dashboard</h1>
            <p class="text-text-secondary mt-md font-inter">Coming Soon...</p>
        `;
        
        this.container.appendChild(content);
        
        return this.container;
    }
}
