// Create element with classes
export function createElement(tag, classes = '', html = '') {
    const el = document.createElement(tag);
    if (classes) el.className = classes;
    if (html) el.innerHTML = html;
    return el;
}

// Create SVG element
export function createSvg(name, classes = '') {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    
    if (classes) svg.className.baseVal = classes;
    use.setAttribute('xlink:href', `#icon-${name}`);
    svg.appendChild(use);
    
    return svg;
}

// Material Icon
export function createMaterialIcon(iconName, classes = '') {
    const icon = createElement('span', `material-icons ${classes}`, iconName);
    return icon;
}

// Show/Hide element
export function show(el) {
    if (el) el.classList.remove('hidden');
}

export function hide(el) {
    if (el) el.classList.add('hidden');
}

// Add/Remove classes
export function addClass(el, ...classes) {
    if (el) el.classList.add(...classes);
}

export function removeClass(el, ...classes) {
    if (el) el.classList.remove(...classes);
}

export function toggleClass(el, className) {
    if (el) el.classList.toggle(className);
}

// Set attributes
export function setAttr(el, attrs) {
    Object.entries(attrs).forEach(([key, value]) => {
        el.setAttribute(key, value);
    });
}

// Remove element
export function remove(el) {
    if (el?.parentNode) el.parentNode.removeChild(el);
}
