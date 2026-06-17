import { BasePage } from './BasePage.js';
import { createElement } from '../utils/dom.js';
import { createInputField } from '../components/Input.js';
import { createButton } from '../components/Button.js';
import { authService } from '../services/auth.js';

export class TokenPage extends BasePage {
    constructor() {
        super();
        this.setTitle('Token Input');
    }
    
    render() {
        this.container.className = 'min-h-screen bg-bg-primary flex flex-col items-center justify-center px-lg';
        this.container.setAttribute('data-page', 'token');
        
        // Content
        const content = createElement('div', 'w-full max-w-md');
        
        const title = createElement('h1', 'font-barlow font-extrabold text-page-title text-text-primary mb-lg text-center');
        title.textContent = 'Token Ujian';
        content.appendChild(title);
        
        const tokenField = createInputField({
            type: 'text',
            label: 'Masukkan Token',
            placeholder: 'Ketik token yang diberikan...',
        });
        content.appendChild(tokenField.container);
        this.tokenInput = tokenField.input;
        
        const submitBtn = createButton('LANJUTKAN', {
            type: 'button',
            size: 'lg',
            onClick: (e) => this.handleSubmit(e),
        });
        content.appendChild(submitBtn);
        
        this.container.appendChild(content);
        
        return this.container;
    }
    
    handleSubmit(e) {
        e.preventDefault();
        const token = this.tokenInput.value.trim();
        
        if (!token) {
            alert('Token harus diisi!');
            return;
        }
        
        authService.submitToken(token);
        window.app.router.navigate('/home');
    }
}
