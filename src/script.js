document.addEventListener('DOMContentLoaded', () => {
    const talks = <!-- TALK_DATA -->;

    const scheduleContainer = document.getElementById('schedule');
    const searchInput = document.getElementById('searchInput');

    const scheduleLayout = [
        { type: 'talk', index: 0 },
        { type: 'transition' },
        { type: 'talk', index: 1 },
        { type: 'transition' },
        { type: 'talk', index: 2 },
        { type: 'break', name: 'Lunch Break' },
        { type: 'talk', index: 3 },
        { type: 'transition' },
        { type: 'talk', index: 4 },
        { type: 'transition' },
        { type: 'talk', index: 5 }
    ];

    function formatTime(date) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    function renderSchedule(filter = '') {
        scheduleContainer.innerHTML = '';
        let currentTime = new Date();
        currentTime.setHours(10, 0, 0, 0);

        scheduleLayout.forEach(item => {
            if (item.type === 'talk') {
                const talk = talks[item.index];
                
                if (filter && !talk.categories.some(cat => cat.toLowerCase().includes(filter.toLowerCase()))) {
                    // Skip this talk if it doesn't match the filter
                } else {
                    const startTime = new Date(currentTime);
                    currentTime.setHours(currentTime.getHours() + 1);
                    const endTime = new Date(currentTime);
                    
                    const talkElement = document.createElement('div');
                    talkElement.className = 'schedule-item';
                    talkElement.innerHTML = `
                        <div class="schedule-time">${formatTime(startTime)} - ${formatTime(endTime)}</div>
                        <h2>${talk.title}</h2>
                        <div class="speakers">By: ${talk.speakers.join(', ')}</div>
                        <p>${talk.description}</p>
                        <div class="categories">
                            ${talk.categories.map(cat => `<span class="category-tag">${cat}</span>`).join('')}
                        </div>
                    `;
                    scheduleContainer.appendChild(talkElement);
                }

            } else if (item.type === 'transition') {
                const startTime = new Date(currentTime);
                currentTime.setMinutes(currentTime.getMinutes() + 10);
                const endTime = new Date(currentTime);
                // Transitions are only rendered if there's no active filter
                if (!filter) {
                    const transitionElement = document.createElement('div');
                    transitionElement.className = 'schedule-item break-item';
                    transitionElement.innerHTML = `
                        <div class="schedule-time">${formatTime(startTime)} - ${formatTime(endTime)}</div>
                        <h3>Transition</h3>
                    `;
                    scheduleContainer.appendChild(transitionElement);
                }
            } else if (item.type === 'break') {
                 const startTime = new Date(currentTime);
                currentTime.setHours(currentTime.getHours() + 1);
                const endTime = new Date(currentTime);
                // Breaks are only rendered if there's no active filter
                if (!filter) {
                    const breakElement = document.createElement('div');
                    breakElement.className = 'schedule-item break-item';
                    breakElement.innerHTML = `
                        <div class="schedule-time">${formatTime(startTime)} - ${formatTime(endTime)}</div>
                        <h2>${item.name}</h2>
                    `;
                    scheduleContainer.appendChild(breakElement);
                }
            }
        });
         // If no talks are shown, display a message
        if (scheduleContainer.children.length === 0) {
            scheduleContainer.innerHTML = '<p>No talks match your search criteria.</p>';
        }
    }

    searchInput.addEventListener('input', (e) => {
        renderSchedule(e.target.value);
    });

    // Initial render
    renderSchedule();
});
