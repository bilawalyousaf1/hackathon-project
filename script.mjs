document.addEventListener('DOMContentLoaded', () => {
    // Basic navigation pill logic
    const navPills = document.querySelectorAll('.nav-pill');
    
    navPills.forEach(pill => {
        pill.addEventListener('click', (e) => {
            navPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
        });
    });

    // Button interactions
    const buttons = document.querySelectorAll('button');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-1px)';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translateY(0)';
        });
    });

    console.log("HelpHub AI loaded with Pure CSS and Vanilla JS.");
});