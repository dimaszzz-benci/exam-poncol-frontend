import { createElement } from '../utils/dom.js';

export function createCard(options = {}) {
    const {
        variant = 'light', // light, dark
        className = '',
    } = options;
    
    const baseClasses = variant === 'light' 
        ? 'bg-bg-surface-light rounded-card shadow-card' 
        : 'bg-bg-surface rounded-card-dark';
    
    const card = createElement('div', `${baseClasses} p-md ${className}`);
    return card;
}

export function createScheduleCard(exam) {
    const card = createCard({ variant: 'light' });
    
    const todayBadge = exam.isToday 
        ? `<div class="absolute top-md right-md bg-primary text-text-primary text-badge-today px-sm py-xs rounded-badge font-inter font-bold">TODAY</div>` 
        : '';
    
    card.innerHTML = `
        <div class="relative">
            ${todayBadge}
            <div class="flex items-center gap-sm mb-md">
                <div class="w-2 h-2 bg-primary rounded-full"></div>
                <div class="font-inter font-bold text-label-caps text-text-muted uppercase tracking-label">TODAY'S EXAM</div>
            </div>
            
            <h3 class="font-inter font-bold text-card-title text-text-dark mb-xs">${exam.subject}</h3>
            <p class="text-card-code text-text-muted mb-md font-inter">${exam.code}</p>
            
            <div class="border-b border-divider border-opacity-20 my-md"></div>
            
            <div class="grid grid-cols-2 gap-md mb-md text-sm">
                <div class="flex items-center gap-xs text-text-muted">
                    <span class="material-icons text-sm">access_time</span>
                    <span class="font-inter text-card-meta">${exam.time}</span>
                </div>
                <div class="flex items-center gap-xs text-text-muted">
                    <span class="material-icons text-sm">location_on</span>
                    <span class="font-inter text-card-meta">${exam.room}</span>
                </div>
            </div>
            
            <div class="flex items-center gap-xs text-text-muted mb-lg">
                <span class="material-icons text-sm">person</span>
                <span class="font-inter text-card-meta">${exam.teacher}</span>
            </div>
            
            <p class="text-card-date text-text-muted font-inter text-xs">${exam.date}</p>
        </div>
    `;
    
    return card;
}

export function createExamCard(exam) {
    const card = createElement('div', 'relative bg-bg-surface rounded-card-dark p-md border-l-4 border-primary mb-md');
    
    const segereaBadge = exam.isUrgent 
        ? `<div class="absolute top-md right-md bg-primary text-text-primary text-xs font-inter font-bold px-2 py-1 rounded-badge">SEGERA</div>` 
        : '';
    
    card.innerHTML = `
        <div class="flex justify-between items-start mb-md">
            <div>
                <div class="text-label-caps text-text-secondary font-inter tracking-label mb-xs">TODAY'S EXAM</div>
                <h2 class="font-barlow font-extrabold text-exam-title text-text-primary mb-xs">${exam.subject}</h2>
                <p class="text-accent-gold font-inter text-sm font-bold">-${exam.teacher}</p>
            </div>
            ${segereaBadge}
        </div>
        
        <div class="border-r border-divider pr-md pl-0">
            <div class="text-time-bold font-inter font-bold text-text-secondary mb-xs">${exam.time}</div>
            <div class="text-duration-label font-inter text-text-secondary">Duration</div>
            <div class="text-duration-value font-inter font-bold text-text-primary">${exam.duration} Min</div>
        </div>
    `;
    
    return card;
}
