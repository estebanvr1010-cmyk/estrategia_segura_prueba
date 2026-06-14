$(document).ready(function () {
    // esconder men
    $('#sidebarToggle').on('click', function () {
        $('#sidebar').toggleClass('collapsed');
        if ($(window).width() <= 768) {
            $('#sidebar').toggleClass('show');
        }
    });

    // chckauth
    const path = window.location.pathname;
    if (!path.endsWith('index.html') && !path.endsWith('fpqrs.html') && path !== '/' && !path.includes('estrategiasegura/index.html')) {
        const token = sessionStorage.getItem('auth_token');
        if (!token) {
            alert('Sesión no iniciada. Redirigiendo...');
            window.location.href = 'index.html';
        }
    }

    // prfil
    const userEmail = sessionStorage.getItem('user_email');
    if (userEmail) {
        $('.user-email-display').text(userEmail);
    }

    // logut
    $('#logoutBtn').on('click', function(e) {
        e.preventDefault();
        sessionStorage.removeItem('auth_token');
        sessionStorage.removeItem('user_email');
        window.location.href = 'index.html';
    });
});
