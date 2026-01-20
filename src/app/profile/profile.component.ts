import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-profile',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './profile.component.html',
    styleUrl: './profile.component.css'
})
export class ProfileComponent {
    user = {
        name: 'Sneha',
        email: 'sneha@example.com',
        role: 'Administrator',
        phone: '+91 98765 43210',
        location: 'Delhi, India',
        joinDate: 'January 15, 2024',
        avatar: 'https://ui-avatars.com/api/?name=Sneha&background=6366f1&color=fff&rounded=true&size=200'
    };

    stats = [
        { label: 'Completed Tasks', value: '45', icon: 'check' },
        { label: 'Active Projects', value: '12', icon: 'briefcase' },
        { label: 'Pending Reviews', value: '5', icon: 'clock' },
        { label: 'Team Members', value: '28', icon: 'users' }
    ];

    recentActivity = [
        { action: 'Updated project status to "In Progress"', time: '2 hours ago', icon: 'check' },
        { action: 'Added Sarah Chen to the "Marketing" team', time: '5 hours ago', icon: 'users' },
        { action: 'Changed account password', time: '1 day ago', icon: 'lock' },
        { action: 'Profile information updated', time: '2 days ago', icon: 'user' }
    ];
}
