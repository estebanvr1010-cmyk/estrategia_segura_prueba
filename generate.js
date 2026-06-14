const fs = require('fs');

const inboxContent = fs.readFileSync('inbox.html', 'utf8');

const filesToCreate = [
    { file: 'crear-caso.html', title: 'Crear Caso (Operador)', href: 'crear-caso.html' },
    { file: 'metricas.html', title: 'Métricas', href: 'metricas.html' },
    { file: 'analitica.html', title: 'Analítica', href: 'analitica.html' },
    { file: 'exportar.html', title: 'Exportar Casos', href: 'exportar.html' },
    { file: 'auditoria.html', title: 'Auditoría', href: 'auditoria.html' },
    { file: 'parametrizacion.html', title: 'Parametrización', href: 'parametrizacion.html' },
    { file: 'parametros-alt.html', title: 'Parámetros Alt.', href: 'parametros-alt.html' },
    { file: 'modelo-cat.html', title: 'Modelo Cat. Resp.', href: 'modelo-cat.html' },
];

filesToCreate.forEach(f => {
    let content = inboxContent.replace(/<title>.*?<\/title>/, `<title>${f.title} - GestorFPQRS</title>`);
    content = content.replace(/<h1 class="page-title">.*?<\/h1>/, `<h1 class="page-title">${f.title}</h1>`);
    content = content.replace(/<div class="page-subtitle">.*?<\/div>/, `<div class="page-subtitle">Sección de ${f.title}</div>`);
    // clear the cards and table
    content = content.replace(/<div class="summary-cards">[\s\S]*?<\/div>(\s*<div class="table-container">[\s\S]*?<\/div>\s*<\/div>)/, '<div class="card shadow-sm border-0 rounded-3 p-4 text-center text-muted" style="background:white; border:1px solid #e2e8f0; border-radius:0.75rem;"><i class="fa-regular fa-file fa-3x mb-3"></i><p>Contenido de ' + f.title + '</p></div></div>');
    
    // remove .active from inbox
    content = content.replace(/class="menu-item active"/g, 'class="menu-item"');
    // add .active to current link
    content = content.replace(new RegExp(`href="${f.href}"\\s*class="menu-item"`), `href="${f.href}" class="menu-item active"`);

    fs.writeFileSync(f.file, content);
});

// Now update case-detail.html and fpqrs.html
const filesToUpdate = [
    { file: 'case-detail.html', href: 'case-detail.html' },
    { file: 'fpqrs.html', href: 'fpqrs.html' }
];

filesToUpdate.forEach(f => {
    if (!fs.existsSync(f.file)) return;
    let oldContent = fs.readFileSync(f.file, 'utf8');
    
    // Extract inner content from old file
    let mainContentMatch = oldContent.match(/<div id="main-content"[^>]*>([\s\S]*?)<\/div>\s*<\/div>\s*<script/);
    if (!mainContentMatch) return;
    let innerContent = mainContentMatch[1];

    let newContent = inboxContent;
    // Remove the page header from inbox.html
    newContent = newContent.replace(/<div class="page-header">[\s\S]*?<\/div>\s*<div class="header-actions">[\s\S]*?<\/div>\s*<\/div>/, '');

    // Replace cards and table with the old file's inner content
    newContent = newContent.replace(/<div class="summary-cards">[\s\S]*?<\/div>(\s*<div class="table-container">[\s\S]*?<\/div>\s*<\/div>)/, function(match) {
        return innerContent + "\n</div>"; // close table-container div wrapper
    });

    // Replace title
    newContent = newContent.replace(/<title>.*?<\/title>/, `<title>${f.href === 'fpqrs.html' ? 'Registrar FPQRS' : 'Detalle del Caso'} - GestorFPQRS</title>`);

    // Update active class
    newContent = newContent.replace(/class="menu-item active"/g, 'class="menu-item"');
    newContent = newContent.replace(new RegExp(`href="${f.href}"\\s*class="menu-item"`), `href="${f.href}" class="menu-item active"`);

    fs.writeFileSync(f.file, newContent);
});

console.log("Generación exitosa.");
