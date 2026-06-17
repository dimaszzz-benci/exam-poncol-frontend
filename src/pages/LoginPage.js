import { BasePage } from './BasePage.js';
import { createElement } from '../utils/dom.js';
import { createInputField } from '../components/Input.js';
import { createButton } from '../components/Button.js';
import { createWarningBanner } from '../components/WarningBanner.js';
import { authService } from '../services/auth.js';

export class LoginPage extends BasePage {
    constructor() {
        super();
        this.setTitle('Login');
    }
    
    render() {
        this.container.className = 'min-h-screen bg-bg-primary flex flex-col items-center justify-center px-lg';
        this.container.setAttribute('data-page', 'login');
        
        // Logo
        const logoContainer = createElement('div', 'mb-xxl flex flex-col items-center');
        logoContainer.innerHTML = `
            <img src="/logo-poncol.png" alt="Logo" class="h-32 w-32 mb-lg">
            <h1 class="font-barlow font-extrabold text-page-title text-text-primary mb-md text-center tracking-title">EXAM PONCOL</h1>
            <p class="font-inter text-subtitle text-text-secondary">Secure Examination System</p>
            <div class="flex items-center gap-sm text-text-secondary mt-md">
                <span class="material-icons text-sm text-online">brightness_1</span>
                <span class="font-inter text-sm">ASUS-X409FA • Verified</span>
            </div>
        `;
        this.container.appendChild(logoContainer);
        
        // Form container
        const formContainer = createElement('form', 'w-full max-w-md');
        formContainer.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // NISN Input
        const nisnField = createInputField({
            type: 'text',
            label: 'NISN',
            placeholder: 'Ketik NISN disini...',
        });
        formContainer.appendChild(nisnField.container);
        this.nisnInput = nisnField.input;
        
        // Password Input
        const passwordField = createInputField({
            type: 'password',
            label: 'PASSWORD',
            placeholder: 'Ketik Password disini...',
        });
        formContainer.appendChild(passwordField.container);
        this.passwordInput = passwordField.input;
        
        // Token Input
        const tokenField = createInputField({
            type: 'text',
            label: 'TOKEN UJIAN',
            placeholder: 'Ketik Token disini...',
        });
        formContainer.appendChild(tokenField.container);
        this.tokenInput = tokenField.input;
        
        // Submit Button
        const submitBtn = createButton('MASUK', {
            type: 'button',
            icon: 'lock',
            size: 'lg',
            onClick: (e) => this.handleSubmit(e),
        });
        formContainer.appendChild(submitBtn);
        
        this.container.appendChild(formContainer);
        
        // Warning Banner
        const warning = createWarningBanner(
            'Sesi ujian ini dipantau secara langsung. Setiap aktivitas mencurigakan akan dilaporkan kepada pengawas.'
        );
        this.container.appendChild(warning);
        
        // Footer
        const footer = createElement('div', 'mt-xl text-center text-caption text-text-secondary font-inter');
        footer.textContent = 'ExamApp v1.0.1 • SMK Poncol Jakarta';
        this.container.appendChild(footer);
        
        return this.container;
    }
    
    handleSubmit(e) {
        e.preventDefault();
        
        const nisn = this.nisnInput.value.trim();
        const password = this.passwordInput.value.trim();
        const token = this.tokenInput.value.trim();
        
        if (!nisn || !password || !token) {
            alert('Semua field harus diisi!');
            return;
        }
        
        // Call auth service
        const result = authService.login(nisn, password);
        
        if (result.success) {
            // Navigate to home
            window.app.router.navigate('/home');
        }
    }
}
