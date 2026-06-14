$(document).ready(function() {
    let allCases = [];
    let filteredCases = [];
    let currentPage = 1;
    let itemsPerPage = 10;

    // render principal de la tabla
    function renderTable() {
        const tbody = $('#casesTableBody');
        tbody.empty();

        if (filteredCases.length === 0) {
            $('#noResults').show();
            updatePaginationInfo();
            $('.pagination-controls').empty();
            return;
        }

        $('#noResults').hide();

        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const casesToShow = filteredCases.slice(startIndex, endIndex);

        casesToShow.forEach(c => {
            const date = new Date(c.fecha);
            const dateStr = date.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
            
            let limDateStr = "";
            if (c.limite_sla) {
                const limDate = new Date(c.limite_sla);
                limDateStr = limDate.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' });
            }

            const tipoLower = (c.tipo || '').toLowerCase();
            let tipoClass = 'sugerencia';
            if (tipoLower.includes('felicitaci')) tipoClass = 'felicitacion';
            if (tipoLower.includes('queja')) tipoClass = 'queja';
            if (tipoLower.includes('reclamo')) tipoClass = 'reclamo';
            if (tipoLower.includes('petici')) tipoClass = 'peticion';

            const prioLower = (c.prioridad || '').toLowerCase();
            let prioridadClass = 'normal';
            if(prioLower === 'alta' || prioLower === 'crítica' || prioLower === 'critica') prioridadClass = 'alta';
            if(prioLower === 'baja') prioridadClass = 'baja';

            const estadoClean = (c.estado || '').toLowerCase().replace(' ', '');
            let estadoClass = 'radicado';
            if(estadoClean.includes('cerrado')) estadoClass = 'cerrado';
            if(estadoClean.includes('progreso') || estadoClean.includes('gestion') || estadoClean.includes('abierto')) estadoClass = 'gestion';

            const semaforoLower = (c.semaforo || '').toLowerCase();
            let semaforoClass = 'entiempo';
            if (semaforoLower.includes('vencido')) semaforoClass = 'vencido';
            if (semaforoLower.includes('cerrado')) semaforoClass = 'cerrado';
            if (semaforoLower.includes('próximo') || semaforoLower.includes('proximo')) semaforoClass = 'proximo';

            const tr = `
                <tr class="cursor-pointer" onclick="window.location.href='case-detail.html?id=${c.id}'">
                    <td>${c.id}</td>
                    <td>${dateStr}</td>
                    <td><span class="badge-type ${tipoClass}">${c.tipo}</span></td>
                    <td>${c.servicio || c.asunto}</td>
                    <td>${c.categoria || '-'}</td>
                    <td><span class="d-inline-block text-truncate" style="max-width: 150px;" title="${c.subcategoria || c.asunto}">${c.subcategoria || c.asunto}</span></td>
                    <td><span class="d-inline-block text-truncate" style="max-width: 150px;" title="${c.remitente}">${c.remitente}</span></td>
                    <td>${c.responsable || 'Sin asignar'}</td>
                    <td><span class="badge-priority ${prioridadClass}">${c.prioridad}</span></td>
                    <td><span class="badge-status ${estadoClass}">${c.estado}</span></td>
                    <td>${limDateStr}</td>
                    <td><span class="semaforo-pill ${semaforoClass}">${c.semaforo}</span></td>
                </tr>
            `;
            tbody.append(tr);
        });

        updatePaginationInfo();
        renderPaginationControls();
    }

    function updatePaginationInfo() {
        const total = filteredCases.length;
        const start = total === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
        const end = Math.min(currentPage * itemsPerPage, total);
        
        if ($('#pageText').length === 0) {
            $('.pagination-info').html(`<span id="pageText"></span> 
                <select class="pagination-select" id="itemsPerPageSelect" style="margin-left: 0.5rem; padding: 0.2rem 0.5rem; border-radius: 0.375rem; border: 1px solid #cbd5e1; outline: none; background: white; cursor: pointer;">
                    <option value="5" ${itemsPerPage===5?'selected':''}>5 por página</option>
                    <option value="10" ${itemsPerPage===10?'selected':''}>10 por página</option>
                    <option value="20" ${itemsPerPage===20?'selected':''}>20 por página</option>
                </select>`);
        }
        $('#pageText').text(`Mostrando ${start}-${end} de ${total} casos`);
    }

    function renderPaginationControls() {
        let totalPages = Math.ceil(filteredCases.length / itemsPerPage);
        if (totalPages < 1) totalPages = 1;
        
        const container = $('.pagination-controls');
        container.empty();

        container.append(`<button class="page-btn prev-page" ${currentPage === 1 ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}><i class="fa-solid fa-chevron-left"></i></button>`);

        for (let i = 1; i <= totalPages; i++) {
            container.append(`<button class="page-btn num-page ${currentPage === i ? 'active' : ''}" data-page="${i}">${i}</button>`);
        }

        container.append(`<button class="page-btn next-page" ${currentPage === totalPages ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}><i class="fa-solid fa-chevron-right"></i></button>`);
    }

    // paginador
    $(document).off('change', '#itemsPerPageSelect').on('change', '#itemsPerPageSelect', function() {
        itemsPerPage = parseInt($(this).val());
        currentPage = 1;
        renderTable();
    });

    $(document).off('click', '.num-page').on('click', '.num-page', function() {
        currentPage = parseInt($(this).attr('data-page'));
        renderTable();
    });

    $(document).off('click', '.prev-page').on('click', '.prev-page', function() {
        if (currentPage > 1) {
            currentPage--;
            renderTable();
        }
    });

    $(document).off('click', '.next-page').on('click', '.next-page', function() {
        const totalPages = Math.ceil(filteredCases.length / itemsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderTable();
        }
    });

    // carga inical de datos
    function loadData() {
        $.ajax({
            url: 'data/casos.json',
            method: 'GET',
            dataType: 'json',
            cache: false,
            success: function(data) {
                allCases = data;
                applyAllFilters();
            },
            error: function(err) {
                console.error("Error cargando los datos:", err);
            }
        });
    }

    // llogica de fultros
    function applyAllFilters() {
        const query = $('#searchInput').val().toLowerCase();
        const tipoVal = $('#filterTipo').val();
        const estadoVal = $('#filterEstado').val();
        const prioridadVal = $('#filterPrioridad').val();

        filteredCases = allCases.filter(c => {
            let matchText = true;
            if (query) {
                matchText = (
                    (c.id && c.id.toLowerCase().includes(query)) ||
                    (c.remitente && c.remitente.toLowerCase().includes(query)) ||
                    (c.asunto && c.asunto.toLowerCase().includes(query)) ||
                    (c.servicio && c.servicio.toLowerCase().includes(query)) ||
                    (c.responsable && c.responsable.toLowerCase().includes(query))
                );
            }
            
            let matchTipo = tipoVal ? c.tipo === tipoVal : true;
            let matchEstado = estadoVal ? c.estado === estadoVal : true;
            let matchPrioridad = prioridadVal ? c.prioridad === prioridadVal : true;

            return matchText && matchTipo && matchEstado && matchPrioridad;
        });

        currentPage = 1;
        renderTable();
    }

    loadData();

    // busqueda
    $('#searchInput').on('keyup', function() {
        applyAllFilters();
    });

    $('#btnFilters').on('click', function() {
        $('#filterPanel').slideToggle('fast');
    });

    $('#applyFilters').on('click', function() {
        applyAllFilters();
    });

    // botn de actualizar
    $('#btnRefresh').on('click', function() {
        const btn = $(this);
        const originalHtml = btn.html();
        btn.html('<i class="fa-solid fa-spinner fa-spin"></i> Actualizando...');
        btn.prop('disabled', true);
        
        $.ajax({
            url: 'data/casos.json',
            method: 'GET',
            dataType: 'json',
            cache: false,
            success: function(data) {
                allCases = data;
                applyAllFilters();
                
                setTimeout(() => {
                    btn.html(originalHtml);
                    btn.prop('disabled', false);
                    
                    const now = new Date();
                    const dateStr = now.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' });
                    const timeStr = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
                    $('.page-subtitle').text(`Gestión de casos FPQRS — Actualizado: ${dateStr} ${timeStr}`);
                }, 500);
            },
            error: function() {
                alert('Error al actualizar los datos');
                btn.html(originalHtml);
                btn.prop('disabled', false);
            }
        });
    });

    // dscargar a excel
    $('#btnExport').on('click', function() {
        if (filteredCases.length === 0) {
            alert("No hay datos para exportar con los filtros actuales.");
            return;
        }
        
        let csvContent = "data:text/csv;charset=utf-8,";
        csvContent += "RADICADO,FECHA RAD.,TIPO,SERVICIO,CATEGORIA,SUBCATEGORIA,ASOCIADO,RESPONSABLE,PRIORIDAD,ESTADO,LIMITE SLA,SEMAFORO\n";
        
        filteredCases.forEach(c => {
            const date = new Date(c.fecha).toLocaleDateString('es-ES');
            const limDate = c.limite_sla ? new Date(c.limite_sla).toLocaleDateString('es-ES') : "";
            
            // parsar pa q no c rompa por las comas
            const row = [
                `"${c.id}"`,
                `"${date}"`,
                `"${c.tipo}"`,
                `"${c.servicio}"`,
                `"${c.categoria}"`,
                `"${c.subcategoria}"`,
                `"${c.remitente}"`,
                `"${c.responsable}"`,
                `"${c.prioridad}"`,
                `"${c.estado}"`,
                `"${limDate}"`,
                `"${c.semaforo}"`
            ].join(",");
            csvContent += row + "\n";
        });
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "casos_fpqrs.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
});
