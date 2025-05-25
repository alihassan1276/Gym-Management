// API base URL - make sure this points to your FastAPI server
const API_BASE_URL = 'http://localhost:8000';

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
    // Navigation
    const navLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('section');

    // Forms
    const memberForm = document.getElementById('member-form');
    const classForm = document.getElementById('class-form');
    const scheduleForm = document.getElementById('schedule-form');

    // Navigation handling
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSection = link.getAttribute('data-section');
            
            // Update active class on nav links
            navLinks.forEach(link => link.classList.remove('active'));
            link.classList.add('active');
            
            // Show the selected section
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetSection) {
                    section.classList.add('active');
                }
            });
        });
    });

    // Load initial data
    loadMembers();
    loadClasses();
    loadSchedules();

    // Form submissions
    if (memberForm) memberForm.addEventListener('submit', addMember);
    if (classForm) classForm.addEventListener('submit', addClass);
    if (scheduleForm) scheduleForm.addEventListener('submit', addSchedule);
});

// Member functions
async function loadMembers() {
    try {
        const response = await fetch(`${API_BASE_URL}/members/`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const members = await response.json();
        console.log("Members loaded:", members); // Debug output
        
        const membersList = document.getElementById('members-list');
        if (!membersList) {
            console.error("Could not find members-list element");
            return;
        }
        
        membersList.innerHTML = '';
        
        members.forEach(member => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${member.id}</td>
                <td>${member.name}</td>
                <td>${member.email}</td>
                <td>${member.phone}</td>
                <td>${formatDate(member.created_at)}</td>
            `;
            membersList.appendChild(row);
        });
        
        // Also update the member dropdown in schedule form
        const memberSelect = document.getElementById('schedule-member');
        if (memberSelect) {
            memberSelect.innerHTML = '<option value="">Select a member</option>';
            members.forEach(member => {
                memberSelect.innerHTML += `<option value="${member.id}">${member.name}</option>`;
            });
        }
        
    } catch (error) {
        console.error('Error loading members:', error);
    }
}

async function addMember(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const memberData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        password: formData.get('password')
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/members/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(memberData)
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`Failed to add member: ${JSON.stringify(errorData)}`);
        }
        
        // Reload members list
        loadMembers();
        
        // Reset form
        e.target.reset();
        alert('Member added successfully!');
        
    } catch (error) {
        console.error('Error adding member:', error);
        alert('Failed to add member. Please try again.');
    }
}

// Class functions
async function loadClasses() {
    try {
        const response = await fetch(`${API_BASE_URL}/classes/`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const classes = await response.json();
        
        const classesList = document.getElementById('classes-list');
        if (!classesList) return;
        
        classesList.innerHTML = '';
        
        classes.forEach(cls => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${cls.id}</td>
                <td>${cls.name}</td>
                <td>${cls.description || '-'}</td>
            `;
            classesList.appendChild(row);
        });
        
        // Also update the class dropdown in schedule form
        const classSelect = document.getElementById('schedule-class');
        if (classSelect) {
            classSelect.innerHTML = '<option value="">Select a class</option>';
            classes.forEach(cls => {
                classSelect.innerHTML += `<option value="${cls.id}">${cls.name}</option>`;
            });
        }
        
    } catch (error) {
        console.error('Error loading classes:', error);
    }
}

async function addClass(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const classData = {
        name: formData.get('name'),
        description: formData.get('description') || null
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/classes/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(classData)
        });
        
        if (!response.ok) {
            throw new Error('Failed to add class');
        }
        
        // Reload classes list
        loadClasses();
        
        // Reset form
        e.target.reset();
        alert('Class added successfully!');
        
    } catch (error) {
        console.error('Error adding class:', error);
        alert('Failed to add class. Please try again.');
    }
}

// Schedule functions
async function loadSchedules() {
    try {
        const response = await fetch(`${API_BASE_URL}/schedules/`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const schedules = await response.json();
        
        const schedulesList = document.getElementById('schedules-list');
        if (!schedulesList) return;
        
        schedulesList.innerHTML = '';
        
        schedules.forEach(schedule => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${schedule.id}</td>
                <td>${schedule.class_name || 'Unknown Class'}</td>
                <td>${schedule.member_name || 'Unknown Member'}</td>
                <td>${formatDate(schedule.scheduled_time)}</td>
            `;
            schedulesList.appendChild(row);
        });
        
    } catch (error) {
        console.error('Error loading schedules:', error);
    }
}

async function addSchedule(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const scheduleData = {
        class_id: parseInt(formData.get('class_id')),
        member_id: parseInt(formData.get('member_id')),
        scheduled_time: formData.get('scheduled_time')
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/schedules/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(scheduleData)
        });
        
        if (!response.ok) {
            throw new Error('Failed to add schedule');
        }
        
        // Reload schedules list
        loadSchedules();
        
        // Reset form
        e.target.reset();
        alert('Schedule created successfully!');
        
    } catch (error) {
        console.error('Error creating schedule:', error);
        alert('Failed to create schedule. Please try again.');
    }
}

// Helper function to format dates
function formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleString();
}