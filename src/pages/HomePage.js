import { BasePage } from './BasePage.js';
import { createElement } from '../utils/dom.js';
import { createHeader, createMiniHeader } from '../components/Header.js';
import { createBottomNav } from '../components/Navigation.js';
import { createAvatar } from '../components/Avatar.js';
import { createCard, createExamCard, createScheduleCard } from '../components/Card.js';
import { createButton } from '../components/Button.js';
import { authService } from '../services/auth.js';

export class HomePage extends BasePage {
    constructor() {
        super();
        this.setTitle('Home');
    }
    
    render() {
        this.container.className = 'min-h-screen bg-bg-primary pb-20';
        this.container.setAttribute('data-page', 'home');
        
        // Header
        const header = createMiniHeader();
        this.container.appendChild(header);
        
        // Main content
        const content = createElement('div', 'px-lg py-lg');
        
        // User Info
        const user = authService.getCurrentUser();
        const userSection = createElement('div', 'flex items-center gap-md mb-xl');
        userSection.appendChild(createAvatar(user.name, 'md'));
        
        const userInfo = createElement('div', '');
        userInfo.innerHTML = `
            <h2 class="font-inter font-bold text-student-name text-text-primary">${user.name}</h2>
            <p class="text-student-meta text-text-secondary font-inter">${user.nisn} • ${user.class}</p>
        `;
        userSection.appendChild(userInfo);
        content.appendChild(userSection);
        
        // Device Status
        const deviceSection = createElement('div', '');
        deviceSection.innerHTML = `
            <h3 class="font-inter font-bold text-label-caps text-text-muted mb-md uppercase tracking-label">DEVICE STATUS</h3>
        `;
        
        const deviceCard = createCard({ variant: 'light' });
        deviceCard.innerHTML = `
            <div class="grid grid-cols-2 gap-md mb-md">
                <div>
                    <p class="text-label-caps text-text-muted font-inter mb-xs uppercase">Device</p>
                    <p class="font-inter font-bold text-card-title text-text-dark">${user.device}</p>
                </div>
                <div>
                    <p class="text-label-caps text-text-muted font-inter mb-xs uppercase">Room</p>
                    <p class="font-inter font-bold text-card-title text-text-dark">${user.room}</p>
                </div>
                <div>
                    <p class="text-label-caps text-text-muted font-inter mb-xs uppercase">Network</p>
                    <p class="font-inter font-bold text-card-title text-text-dark">LAN-EXAM-14</p>
                </div>
                <div>
                    <p class="text-label-caps text-text-muted font-inter mb-xs uppercase">Session</p>
                    <p class="font-inter font-bold text-card-title text-text-dark">Active</p>
                </div>
            </div>
            <div class="border-t border-divider pt-md mt-md text-center">
                <div class="flex items-center justify-center gap-sm text-text-secondary text-sm font-inter">
                    <span class="material-icons text-sm">desktop_mac</span>
                    <span>Screen sharing active • Proctor visibility: ON</span>
                </div>
            </div>
        `;
        deviceSection.appendChild(deviceCard);
        content.appendChild(deviceSection);
        
        // Today's Exams
        const examsSection = createElement('div', 'mt-xl');
        examsSection.innerHTML = `
            <h3 class="font-inter font-bold text-label-caps text-text-muted mb-md uppercase tracking-label">TODAY'S EXAMS</h3>
        `;
        
        // Mock exam data
        const exams = [
            {
                subject: 'MATEMATIKA',
                teacher: 'Rajan',
                time: '8:00 – 10:00',
                duration: 120,
                isUrgent: true,
                code: 'MTK-2026-UAS',
            },
            {
                subject: 'PRODI A',
                teacher: 'Danang',
                time: '10:30 – 12:30',
                duration: 120,
                isUrgent: false,
                code: 'PRD-2026-UAS',
            },
        ];
        
        exams.forEach(exam => {
            const examCard = createExamCard(exam);
            examsSection.appendChild(examCard);
            
            // Add button
            const btnContainer = createElement('div', 'mb-md');
            const btn = createButton('MULAI UJIAN', {
                size: 'md',
                icon: 'flash_on',
                onClick: () => window.app.router.navigate('/exam/1'),
            });
            btnContainer.appendChild(btn);
            examsSection.appendChild(btnContainer);
        });
        
        content.appendChild(examsSection);
        this.container.appendChild(content);
        
        // Bottom Navigation
        const nav = createBottomNav('home');
        this.container.appendChild(nav);
        
        return this.container;
    }
}
