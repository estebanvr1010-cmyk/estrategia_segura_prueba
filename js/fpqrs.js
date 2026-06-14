$(document).ready(function() {
    // motstrar file si es queja
    $('#tipoRadicado').on('change', function() {
        const selected = $(this).val();
        const evidenciaContainer = $('#evidenciaContainer');
        const archivoEvidencia = $('#archivoEvidencia');

        if (selected === 'Queja') {
            evidenciaContainer.slideDown(300);
            archivoEvidencia.prop('required', true);
        } else {
            evidenciaContainer.slideUp(300);
            archivoEvidencia.prop('required', false);
            archivoEvidencia.removeClass('is-invalid');
        }
    });

    // validacion del man
    $('#fpqrsForm').on('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        

        $(this).find('input, select, textarea').each(function() {
            if ($(this).prop('required')) {
                // checkbox qlo
                if ($(this).attr('type') === 'checkbox') {
                    if (!$(this).is(':checked')) {
                        $(this).addClass('is-invalid');
                        isValid = false;
                    } else {
                        $(this).removeClass('is-invalid is-valid');
                    }
                } 

                else if (!this.checkValidity() || $(this).val().trim() === '') {
                    $(this).addClass('is-invalid').removeClass('is-valid');
                    isValid = false;
                } else {
                    $(this).removeClass('is-invalid').addClass('is-valid');
                }
            } else if ($(this).val().trim() !== '') {

                $(this).removeClass('is-invalid').addClass('is-valid');
            }
        });
        
        if (isValid) {

            const btn = $('#btnSubmit');
            const originalContent = btn.html();
            btn.html('<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Procesando...');
            btn.prop('disabled', true);
            
            // timout
            setTimeout(() => {
                // radicado inventado
                const radicadoId = 'RAD-' + Math.floor(1000 + Math.random() * 9000);
                $('#radicadoNumero').text(radicadoId);
                

                const successModal = new bootstrap.Modal(document.getElementById('successModal'));
                successModal.show();
                

                btn.html(originalContent).prop('disabled', false);
                
            }, 2000);
        } else {
            // scrolear al erro
            const firstInvalid = $('.is-invalid').first();
            if(firstInvalid.length) {
                $('html, body').animate({
                    scrollTop: firstInvalid.offset().top - 100
                }, 500);
            }
        }
    });

    // quitar rojo al tipear
    $('input, select, textarea').on('input change', function() {
        if ($(this).attr('type') === 'checkbox') {
            if ($(this).is(':checked')) {
                $(this).removeClass('is-invalid');
            }
        } else {
            $(this).removeClass('is-invalid is-valid');
        }
    });
    

    $('#btnAceptarModal').on('click', function() {

        window.location.reload();
    });
});
