
        // Video Modal Script
        const playBtn = document.getElementById('playIntroBtn');
        const modal = document.getElementById('videoModal');
        const closeBtn = document.getElementById('closeModal');
        const video = document.getElementById('introVideo');

        playBtn.addEventListener('click', () => {
            modal.classList.add('active');
            video.play();
        });

        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            video.pause();
            video.currentTime = 0;
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                video.pause();
                video.currentTime = 0;
            }
        });





          // Menu Tabs Script
        const menuTabs = document.querySelectorAll('.menu-tab');
        const menuCategories = document.querySelectorAll('.menu-category');

        menuTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Remove active class from all tabs and categories
                menuTabs.forEach(t => t.classList.remove('active'));
                menuCategories.forEach(c => c.classList.remove('active'));

                // Add active class to clicked tab
                tab.classList.add('active');

                // Show corresponding category
                const category = tab.dataset.category;
                document.querySelector(`.menu-category[data-category="${category}"]`).classList.add('active');
            });
        });