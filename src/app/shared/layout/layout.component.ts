import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { LayoutService } from '../layout.service';

@Component({
    selector: 'app-layout',
    standalone: true,
    imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
    templateUrl: './layout.component.html',
    styleUrl: './layout.component.css'
})
export class LayoutComponent {
    user = {
        name: 'Sneha',
        role: 'Administrator',
        avatar: 'https://ui-avatars.com/api/?name=Sneha&background=6366f1&color=fff&rounded=true'
    };

    menuItems = [
        { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
        { label: 'Profile', icon: 'person', route: '/profile' },
        { label: 'Settings', icon: 'settings', route: '/settings' }
    ];

    constructor(public layoutService: LayoutService, private router: Router) { }

    getPageTitle(): string {
        const url = this.router.url;
        if (url.includes('/dashboard')) return 'Dashboard';
        if (url.includes('/profile')) return 'Profile';
        if (url.includes('/settings')) return 'Settings';
        return 'Dashboard';
    }

    toggleSidebar() {
        this.layoutService.toggleSidebar();
    }

    closeSidebar() {
        this.layoutService.closeSidebar();
    }
}
