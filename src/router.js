import { LoginPage } from './pages/LoginPage.js';
import { TokenPage } from './pages/TokenPage.js';
import { HomePage } from './pages/HomePage.js';
import { SchedulePage } from './pages/SchedulePage.js';
import { ExamPlayerPage } from './pages/ExamPlayerPage.js';
import { ResultPage } from './pages/ResultPage.js';
import { DashboardTeacherPage } from './pages/DashboardTeacherPage.js';
import { DashboardAdminPage } from './pages/DashboardAdminPage.js';

const routes = [
    { path: '/login', component: LoginPage, requireAuth: false },
    { path: '/token', component: TokenPage, requireAuth: false },
    { path: '/home', component: HomePage, requireAuth: true },
    { path: '/schedule', component: SchedulePage, requireAuth: true },
    { path: '/exam/:id', component: ExamPlayerPage, requireAuth: true },
    { path: '/result/:id', component: ResultPage, requireAuth: true },
    { path: '/teacher', component: DashboardTeacherPage, requireAuth: true },
    { path: '/admin', component: DashboardAdminPage, requireAuth: true },
];

class Router {
    constructor() {
        this.currentPath = '/';
        this.currentParams = {};
        window.addEventListener('popstate', () => this.handleNavigation());
    }
    
    navigate(path) {
        window.history.pushState({}, '', path);
        this.handleNavigation();
    }
    
    handleNavigation() {
        const path = window.location.pathname;
        const route = this.matchRoute(path);
        
        if (!route) {
            this.navigate('/login');
            return;
        }
        
        // Check auth
        const { authService } = require('./services/auth.js');
        if (route.requireAuth && !authService.isAuthenticated()) {
            this.navigate('/login');
            return;
        }
        
        // Render page
        this.renderPage(route, path);
        this.currentPath = path;
    }
    
    matchRoute(path) {
        return routes.find(route => {
            const pattern = this.pathToRegex(route.path);
            return pattern.test(path);
        });
    }
    
    pathToRegex(path) {
        const escaped = path.replace(/\//g, '\\/');
        const pattern = escaped.replace(/:\w+/g, '([\\w-]+)');
        return new RegExp(`^${pattern}$`);
    }
    
    renderPage(route, path) {
        const app = document.getElementById('app');
        const page = new route.component();
        app.innerHTML = '';
        app.appendChild(page.render());
        page.mounted();
    }
}

let router = null;

export function setupRouter() {
    router = new Router();
    window.app.router = router;
    router.handleNavigation();
}
