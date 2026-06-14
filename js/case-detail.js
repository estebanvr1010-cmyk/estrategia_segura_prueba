$(document).ready(function() {
    // repsuesta
    $('#replyForm').on('submit', function(e) {
        e.preventDefault();
        
        const replyText = $('#replyText').val().trim();
        
        if (replyText === '') {
            $('#replyText').addClass('is-invalid');
            return;
        }
        
        $('#replyText').removeClass('is-invalid');
        
        const btn = $(this).find('button[type="submit"]');
        const originalText = btn.html();
        btn.html('<i class="fa-solid fa-spinner fa-spin"></i> Enviando...').prop('disabled', true);
        
        // mandar datos
            const now = new Date();
            const dateStr = now.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
            const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
            
            // html pa inyectar
            const newItem = `
                <div class="timeline-item" style="display: none;">
                    <span class="text-muted small fw-medium">${dateStr}, ${timeStr}</span>
                    <div class="bg-primary-subtle p-3 rounded-3 mt-1 border border-primary-subtle">
                        <p class="mb-1 fw-bold text-primary">Nueva Respuesta (Agente)</p>
                        <p class="mb-0 text-dark">${escapeHtml(replyText)}</p>
                    </div>
                </div>
            `;
            
            // meter al dom con animación
            $('#caseTimeline').append(newItem);
            $('.timeline-item:last').fadeIn(500);
            
            // limpiar campos y dejar el botón como estaba
            $('#replyText').val('');
            btn.html(originalText).prop('disabled', false);
            
            // scrollear pa abajo
            $('html, body').animate({
                scrollTop: $(".timeline-item:last").offset().top - 100
            }, 500);
            
        }, 800);
    });


    $('#replyText').on('input', function() {
        $(this).removeClass('is-invalid');
    });

    // evitar q me inyecen jss
    function escapeHtml(unsafe) {
        return unsafe
             .replace(/&/g, "&amp;")
             .replace(/</g, "&lt;")
             .replace(/>/g, "&gt;")
             .replace(/"/g, "&quot;")
             .replace(/'/g, "&#039;");
    }
    
    // sacar id y cargar
    const urlParams = new URLSearchParams(window.location.search);
    const caseId = urlParams.get('id');
    if(caseId) {
        $('#caseTitle').html(`Caso <span class="text-primary">#${escapeHtml(caseId)}</span>`);
    }
});
