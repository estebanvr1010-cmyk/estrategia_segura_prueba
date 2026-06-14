const fs = require('fs');

const tipos = ["Queja", "Petición", "Sugerencia", "Reclamo", "Felicitación"];
const servicios = ["Facturación", "Atención al Asociado", "Canales Digitales", "Productos", "Cartera y Cobranza", "Ahorro y Captación"];
const estados = ["Abierto", "En progreso", "Cerrado", "En Gestión", "Radicado"];
const prioridades = ["Alta", "Media", "Baja"];
const semaforos = ["Próximo a vencer", "En tiempo", "Cerrado", "Vencido"];
const categorias = {
    "Facturación": ["Cobros", "Factura", "Errores"],
    "Atención al Asociado": ["Trámites", "Actualización", "Mala Atención", "Certificados"],
    "Canales Digitales": ["Portal Web", "App Móvil", "Transacciones PSE", "Cajeros"],
    "Productos": ["Defectos", "Garantía", "Nuevos Productos", "Seguros"],
    "Cartera y Cobranza": ["Acuerdos de pago", "Cobro abusivo", "Saldos pendientes"],
    "Ahorro y Captación": ["Cuenta de Ahorro", "CDT", "Ahorro Programado"]
};
const remitentes = ["Carlos Gómez", "María Rodríguez", "Ana Martínez", "Luis Fernando Torres", "Elena Suárez", "Jorge Luis Patiño", "Sandra Milena Aguirre", "Yolanda Cecilia Prada", "Andrés Camilo Rojas", "Beatriz Elena Montoya", "Diana Marcela Ríos", "Hernán Darío Quintero", "Marcela Suárez", "Juan Pérez", "Camila López", "José González"];
const responsables = ["Juan Pérez", "Ana Suárez", "Luis Carlos", "Pedro Gómez", "Valentina Ospina Rios", "Jorge Iván Castillo", "Iván Darío Zapata", "Patricia Inés Agudelo", "Camilo Ernesto Herrera", "Diana Carolina Rios", "Adriana Milena Cortés", "Marcela Suárez Peña", "Rodrigo Esteban Muñoz"];
const asuntosPrefix = ["Problema con", "Solicitud de", "Error en", "Mejoras para", "Queja sobre", "Inconformidad con", "Revisión de", "Falla en", "Demora en procesar"];

let casos = [];

for (let i = 1; i <= 55; i++) {
    // Generate unique sequential ID
    const id = `CAS-2023-${String(i).padStart(3, '0')}`;
    const tipo = tipos[Math.floor(Math.random() * tipos.length)];
    const servicio = servicios[Math.floor(Math.random() * servicios.length)];
    const cats = categorias[servicio];
    const categoria = cats[Math.floor(Math.random() * cats.length)];
    const subcategoria = "Detalle específico del caso"; 
    const remitente = remitentes[Math.floor(Math.random() * remitentes.length)];
    const responsable = responsables[Math.floor(Math.random() * responsables.length)];
    const prioridad = prioridades[Math.floor(Math.random() * prioridades.length)];
    const estado = estados[Math.floor(Math.random() * estados.length)];
    const semaforo = semaforos[Math.floor(Math.random() * semaforos.length)];
    const asunto = `${asuntosPrefix[Math.floor(Math.random() * asuntosPrefix.length)]} ${categoria.toLowerCase()}`;
    
    // Dates
    const baseDate = new Date(2023, 9, 1); // Oct 1, 2023
    baseDate.setDate(baseDate.getDate() + Math.floor(Math.random() * 30));
    baseDate.setHours(8 + Math.floor(Math.random() * 10));
    baseDate.setMinutes(Math.floor(Math.random() * 60));
    
    const limitDate = new Date(baseDate);
    limitDate.setDate(limitDate.getDate() + (prioridad === 'Alta' ? 2 : (prioridad === 'Media' ? 5 : 10)));

    casos.push({
        id: id,
        fecha: baseDate.toISOString(),
        tipo: tipo,
        servicio: servicio,
        categoria: categoria,
        subcategoria: subcategoria,
        remitente: remitente,
        responsable: responsable,
        prioridad: prioridad,
        estado: estado,
        limite_sla: limitDate.toISOString(),
        semaforo: semaforo,
        asunto: asunto
    });
}

// Ensure the first 5 cases have predictable known mock data so the first page looks recognizable
casos[0] = { ...casos[0], id: "CAS-2023-001", remitente: "Carlos Gómez", tipo: "Queja", servicio: "Facturación", categoria: "Cobros", asunto: "Cobro injustificado en mi factura de octubre" };
casos[1] = { ...casos[1], id: "CAS-2023-002", remitente: "María Rodríguez", tipo: "Petición", servicio: "Atención al Asociado", categoria: "Trámites", asunto: "Solicitud de certificado de afiliación" };
casos[2] = { ...casos[2], id: "CAS-2023-003", remitente: "Ana Martínez", tipo: "Sugerencia", servicio: "Canales Digitales", categoria: "Portal Web", asunto: "Mejoras sugeridas en el portal web" };
casos[3] = { ...casos[3], id: "CAS-2023-004", remitente: "Luis Fernando Torres", tipo: "Reclamo", servicio: "Productos", categoria: "Defectos", asunto: "Producto defectuoso recibido el martes" };
casos[4] = { ...casos[4], id: "CAS-2023-005", remitente: "Elena Suárez", tipo: "Petición", servicio: "Atención al Asociado", categoria: "Actualización", asunto: "Actualización de datos personales" };

fs.writeFileSync('d:\\estrategiasegura\\data\\casos.json', JSON.stringify(casos, null, 4), 'utf-8');
console.log("55 Casos generados correctamente en casos.json.");
