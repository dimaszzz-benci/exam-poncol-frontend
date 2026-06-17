import { BasePage } from './BasePage.js';
import { createElement } from '../utils/dom.js';

export class ResultPage extends BasePage {
    constructor() {
        super();
        this.setTitle('Result');
    }
    
    render() {
        this.container.className = 'min-h-screen bg-bg-primary';
        this.container.setAttribute('data-page', 'result');
        
        const content = createElement('div', 'p-lg');
        content.innerHTML = `
            <h1 class="font-barlow font-extrabold text-page-title text-text-primary">Result</h1>
            <p class="text-text-secondary mt-md font-inter">Coming Soon...</p>
        `;
        
        this.container.appendChild(content);
        
        return this.container;
    }
}
