import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-settings',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule],
    templateUrl: './settings.component.html',
    styleUrl: './settings.component.css'
})
export class SettingsComponent {
    user = {
        name: 'Sneha',
        email: 'sneha@example.com',
        role: 'Administrator',
        avatar: 'https://ui-avatars.com/api/?name=Sneha&background=6366f1&color=fff&rounded=true'
    };

    settings = {
        notifications: {
            email: true,
            push: true,
            sms: false
        },
        appearance: {
            theme: 'light',
            compactMode: false
        },
        security: {
            twoFactor: true
        }
    };

    private initialState = JSON.parse(JSON.stringify({
        user: this.user,
        settings: this.settings
    }));

    setTheme(theme: string) {
        this.settings.appearance.theme = theme;
    }

    saveSettings() {
        console.log('Settings saved:', this.settings);
        this.initialState = JSON.parse(JSON.stringify({
            user: this.user,
            settings: this.settings
        }));
        alert('Settings saved successfully!');
    }

    discardChanges() {
        const state = JSON.parse(JSON.stringify(this.initialState));
        this.user = state.user;
        this.settings = state.settings;
        alert('Changes discarded.');
    }
}
