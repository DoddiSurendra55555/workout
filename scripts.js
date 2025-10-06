document.addEventListener('DOMContentLoaded', () => {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    const resetButton = document.getElementById('reset-btn');
    const storageKey = 'workoutProgress';

    // Load saved progress from localStorage
    function loadProgress() {
        const progress = JSON.parse(localStorage.getItem(storageKey)) || {};
        checkboxes.forEach(checkbox => {
            if (progress[checkbox.id]) {
                checkbox.checked = true;
                checkbox.parentElement.classList.add('completed');
            }
        });
    }

    // Save progress to localStorage
    function saveProgress() {
        const progress = {};
        checkboxes.forEach(checkbox => {
            if (checkbox.checked) {
                progress[checkbox.id] = true;
            }
        });
        localStorage.setItem(storageKey, JSON.stringify(progress));
    }

    // Add event listener to each checkbox
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const listItem = checkbox.parentElement;
            if (checkbox.checked) {
                listItem.classList.add('completed');
            } else {
                listItem.classList.remove('completed');
            }
            saveProgress();
        });
    });

    // Reset button functionality
    resetButton.addEventListener('click', () => {
        const isConfirmed = confirm('Are you sure you want to reset your progress for the week?');
        if (isConfirmed) {
            checkboxes.forEach(checkbox => {
                checkbox.checked = false;
                checkbox.parentElement.classList.remove('completed');
            });
            localStorage.removeItem(storageKey);
        }
    });

    // Initial load
    loadProgress();
});