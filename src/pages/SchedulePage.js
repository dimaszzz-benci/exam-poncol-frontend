import { BasePage } from './BasePage.js';
import { createElement } from '../utils/dom.js';
import { createMiniHeader } from '../components/Header.js';
import { createBottomNav } from '../components/Navigation.js';
import { createScheduleCard } from '../components/Card.js';

export class SchedulePage extends BasePage {
    constructor() {
        super();
        this.setTitle('Schedule');
    }
    
    render() {
        this.container.className = 'min-h-screen bg-bg-primary pb-20';
        this.container.setAttribute('data-page', 'schedule');
        
        // Header
        const header = createMiniHeader();
        this.container.appendChild(header);
        
        // Page title
        const titleContainer = createElement('div', 'px-lg py-xl bg-bg-primary border-b border-accent-gold');
        const title = createElement('h1', 'font-barlow font-extrabold text-page-title text-text-primary tracking-title');
        title.textContent = 'EXAM SCHEDULE';
        titleContainer.appendChild(title);
        this.container.appendChild(titleContainer);
        
        // Schedule list
        const scheduleList = createElement('div', 'px-lg py-lg');
        
        // Mock schedule data
        const schedule = [
            {
                subject: 'Matematika',
                code: 'MTK-2026-UAS',
                time: '08:00 - 10:00',
                room: 'Ruang-14',
                teacher: 'Drs. Rajan Johnson',
                date: 'Senin, 32 Jan 2026',
                isToday: true,
            },
            {
                subject: 'Matematika',
                code: 'MTK-2026-UAS',
                time: '08:00 - 10:00',
                room: 'Ruang-14',
                teacher: 'Drs. Rajan Johnson',
                date: 'Senin, 32 Jan 2026',
                isToday: true,
            },
            {
                subject: 'Matematika',
                code: 'MTK-2026-UAS',
                time: '08:00 - 10:00',
                room: 'Ruang-14',
                teacher: 'Drs. Rajan Johnson',
                date: 'Senin, 32 Jan 2026',
                isToday: true,
            },
        ];
        
        schedule.forEach(exam => {
            const card = createScheduleCard(exam);
            scheduleList.appendChild(card);
        });
        
        this.container.appendChild(scheduleList);
        
        // Bottom Navigation
        const nav = createBottomNav('schedule');
        this.container.appendChild(nav);
        
        return this.container;
    }
}
