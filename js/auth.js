$(document).ready(function() {
    // form login
    $('#loginForm').on('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // check vacios
        $(this).find('input[required]').each(function() {
            if (!this.checkValidity() || $(this).val().trim() === '') {
                $(this).addClass('is-invalid');
                isValid = false;
            } else {
                $(this).removeClass('is-invalid').addClass('is-valid');
            }
        });
        
        if (isValid) {
            // simulacro auth
            const btn = $(this).find('button[type="submit"]');
            const originalText = btn.text();
            btn.html('<i class="fa-solid fa-spinner fa-spin me-2"></i>Ingresando...');
            btn.prop('disabled', true);
            
            setTimeout(() => {
                sessionStorage.setItem('auth_token', 'mock_token_123');
                sessionStorage.setItem('user_email', $('#loginEmail').val());
                window.location.href = 'inbox.html';
            }, 1000);
        }
    });

    // limp
    $('input').on('input', function() {
        $(this).removeClass('is-invalid is-valid');
    });

    // ver pass
    $('#togglePassword').on('click', function() {
        const passwordInput = $('#loginPassword');
        const icon = $(this).find('i');
        
        if (passwordInput.attr('type') === 'password') {
            passwordInput.attr('type', 'text');
            icon.removeClass('fa-eye').addClass('fa-eye-slash');
        } else {
            passwordInput.attr('type', 'password');
            icon.removeClass('fa-eye-slash').addClass('fa-eye');
        }
    });

    // Demo Accounts Click-to-Fill
    $('.demo-account-row').on('click', function() {
        const email = $(this).data('email');
        const pwd = $(this).data('pwd');
        
        $('#loginEmail').val(email).removeClass('is-invalid').addClass('is-valid');
        $('#loginPassword').val(pwd).removeClass('is-invalid').addClass('is-valid');
        
        // Opcional: enfocar el botón para que sea más evidente que ya pueden entrar
        $('button[type="submit"]').focus();
    });
});
