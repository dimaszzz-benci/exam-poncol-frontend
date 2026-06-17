// Format time display (HH:MM)
export function formatTime(date) {
    if (!date) return '--:--';
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
}

// Format countdown (MM:SS)
export function formatCountdown(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

// Format date (DD Mon YYYY)
export function formatDate(date) {
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Date(date).toLocaleDateString('id-ID', options);
}

// Truncate text
export function truncate(text, length = 50) {
    return text.length > length ? text.substring(0, length) + '...' : text;
}

// Get initials from name
export function getInitials(name) {
    return name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase();
}

// Parse time range "HH:MM - HH:MM"
export function parseTimeRange(timeStr) {
    const [start, end] = timeStr.split('-').map(t => t.trim());
    return { start, end };
}
