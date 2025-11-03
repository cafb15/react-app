import React, { useState } from 'react';
import { Download, CheckSquare, Square } from 'lucide-react';
import * as XLSX from 'xlsx';

const CheckListObra = () => {
  const [checkedItems, setCheckedItems] = useState({});

  const projectInfo = {
    proyecto: "NIVELACIÓN DE PAMPA",
    cliente: "Ecopaking - Clamshell",
    ubicacion: "Lurín",
    area: "2,163.60 m²",
    plazo: "25 días hábiles",
    presupuesto: "S/. 207,283.27",
    fecha: new Date().toLocaleDateString('es-PE')
  };

  const checklistData = [
    {
      categoria: "A. ESTUDIOS Y DOCUMENTACIÓN TÉCNICA",
      items: [
        { id: "A1", subcategoria: "1. ESTUDIOS DE INGENIERÍA", item: "Estudio de Mecánica de Suelos (EMS) - Capacidad portante", responsable: "Cliente/Consultor", prioridad: "CRÍTICA" },
        { id: "A2", subcategoria: "1. ESTUDIOS DE INGENIERÍA", item: "EMS - Nivel freático identificado", responsable: "Cliente/Consultor", prioridad: "CRÍTICA" },
        { id: "A3", subcategoria: "1. ESTUDIOS DE INGENIERÍA", item: "CBR del suelo natural", responsable: "Laboratorio", prioridad: "CRÍTICA" },
        { id: "A4", subcategoria: "1. ESTUDIOS DE INGENIERÍA", item: "Proctor Modificado del material de afirmado", responsable: "Laboratorio", prioridad: "CRÍTICA" },
        { id: "A5", subcategoria: "1. ESTUDIOS DE INGENIERÍA", item: "Levantamiento Topográfico actualizado", responsable: "Topógrafo", prioridad: "ALTA" },
        { id: "A6", subcategoria: "1. ESTUDIOS DE INGENIERÍA", item: "BMs definidos y referenciados", responsable: "Topógrafo", prioridad: "ALTA" },
        { id: "A7", subcategoria: "1. ESTUDIOS DE INGENIERÍA", item: "Secciones transversales para cubicación", responsable: "Topógrafo", prioridad: "ALTA" },
        { id: "A8", subcategoria: "2. ENSAYOS DE LABORATORIO", item: "Proctor Modificado programado (Partida 3.04 - S/. 832)", responsable: "Laboratorio", prioridad: "CRÍTICA" },
        { id: "A9", subcategoria: "2. ENSAYOS DE LABORATORIO", item: "CBR de diseño - 2 puntos (Partida 3.04)", responsable: "Laboratorio", prioridad: "CRÍTICA" },
        { id: "A10", subcategoria: "2. ENSAYOS DE LABORATORIO", item: "16 ensayos de compactación durante obra (Partida 3.01 - S/. 3,120)", responsable: "Laboratorio", prioridad: "CRÍTICA" },
        { id: "A11", subcategoria: "2. ENSAYOS DE LABORATORIO", item: "Granulometría y límites Atterberg del afirmado", responsable: "Laboratorio", prioridad: "ALTA" },
      ]
    },
    {
      categoria: "B. PERMISOS Y DOCUMENTACIÓN LEGAL",
      items: [
        { id: "B1", subcategoria: "3. PERMISOS MUNICIPALES", item: "Licencia de obra o permiso municipal vigente", responsable: "Cliente", prioridad: "CRÍTICA" },
        { id: "B2", subcategoria: "3. PERMISOS MUNICIPALES", item: "Certificado de parámetros urbanísticos", responsable: "Cliente", prioridad: "MEDIA" },
        { id: "B3", subcategoria: "4. AUTORIZACIONES AMBIENTALES", item: "Plan de Manejo Ambiental aprobado", responsable: "Contratista", prioridad: "ALTA" },
        { id: "B4", subcategoria: "4. AUTORIZACIONES AMBIENTALES", item: "Autorización eliminación material excedente (843.8 m³)", responsable: "Contratista", prioridad: "CRÍTICA" },
        { id: "B5", subcategoria: "4. AUTORIZACIONES AMBIENTALES", item: "Destino final autorizado (botadero municipal)", responsable: "Contratista", prioridad: "CRÍTICA" },
        { id: "B6", subcategoria: "4. AUTORIZACIONES AMBIENTALES", item: "Certificado del botadero con vigencia actualizada", responsable: "Contratista", prioridad: "CRÍTICA" },
        { id: "B7", subcategoria: "5. DOCUMENTACIÓN CONTRACTUAL", item: "Contrato de obra firmado", responsable: "Ambos", prioridad: "CRÍTICA" },
        { id: "B8", subcategoria: "5. DOCUMENTACIÓN CONTRACTUAL", item: "Orden de servicio emitida", responsable: "Cliente", prioridad: "CRÍTICA" },
        { id: "B9", subcategoria: "5. DOCUMENTACIÓN CONTRACTUAL", item: "Acta de entrega de terreno liberado", responsable: "Cliente", prioridad: "CRÍTICA" },
        { id: "B10", subcategoria: "5. DOCUMENTACIÓN CONTRACTUAL", item: "Póliza de responsabilidad civil", responsable: "Contratista", prioridad: "MEDIA" },
        { id: "B11", subcategoria: "5. DOCUMENTACIÓN CONTRACTUAL", item: "Cuaderno de obra habilitado", responsable: "Contratista", prioridad: "ALTA" },
      ]
    },
    {
      categoria: "C. SEGURIDAD Y SALUD - PERSONAL",
      items: [
        { id: "C1", subcategoria: "6. DOCUMENTACIÓN TODO EL PERSONAL", item: "Contratos de trabajo vigentes (20 trabajadores)", responsable: "RRHH", prioridad: "CRÍTICA" },
        { id: "C2", subcategoria: "6. DOCUMENTACIÓN TODO EL PERSONAL", item: "Exámenes médicos ocupacionales (EMO) vigentes", responsable: "RRHH", prioridad: "CRÍTICA" },
        { id: "C3", subcategoria: "6. DOCUMENTACIÓN TODO EL PERSONAL", item: "SCTR Salud y Pensión (S/. 600 contemplado)", responsable: "RRHH", prioridad: "CRÍTICA" },
        { id: "C4", subcategoria: "6. DOCUMENTACIÓN TODO EL PERSONAL", item: "Seguro Vida Ley (contemplado)", responsable: "RRHH", prioridad: "CRÍTICA" },
        { id: "C5", subcategoria: "6. DOCUMENTACIÓN TODO EL PERSONAL", item: "Registro en T-Registro MTPE - Planilla electrónica", responsable: "RRHH", prioridad: "CRÍTICA" },
        { id: "C6", subcategoria: "6. DOCUMENTACIÓN TODO EL PERSONAL", item: "Inducción general de seguridad (con registro firmado)", responsable: "Prevencionista", prioridad: "CRÍTICA" },
        { id: "C7", subcategoria: "6. DOCUMENTACIÓN TODO EL PERSONAL", item: "Inducción específica - PETS y AST firmados", responsable: "Prevencionista", prioridad: "CRÍTICA" },
        { id: "C8", subcategoria: "6. DOCUMENTACIÓN TODO EL PERSONAL", item: "Entrega EPPs con cargo (casco, botas, chaleco, guantes, lentes)", responsable: "Almacén", prioridad: "CRÍTICA" },
        { id: "C9", subcategoria: "6. DOCUMENTACIÓN TODO EL PERSONAL", item: "Capacitación uso de EPPs con registro", responsable: "Prevencionista", prioridad: "ALTA" },
        { id: "C10", subcategoria: "6. DOCUMENTACIÓN TODO EL PERSONAL", item: "Licencias de conducir vigentes (operadores)", responsable: "RRHH", prioridad: "CRÍTICA" },
        { id: "C11", subcategoria: "PERSONAL ESPECIALIZADO", item: "Ing. Residente - Colegiatura y habilitación CIP vigente", responsable: "Residente", prioridad: "CRÍTICA" },
        { id: "C12", subcategoria: "PERSONAL ESPECIALIZADO", item: "Prevencionista - Registro SUNAFIL (si aplica)", responsable: "Prevencionista", prioridad: "ALTA" },
      ]
    },
    {
      categoria: "D. SEGURIDAD - MAQUINARIA Y EQUIPOS",
      items: [
        { id: "D1", subcategoria: "7. EQUIPOS PESADOS", item: "SOAT vigente (todos los equipos)", responsable: "Logística", prioridad: "CRÍTICA" },
        { id: "D2", subcategoria: "7. EQUIPOS PESADOS", item: "Revisión técnica vehicular vigente (MTC)", responsable: "Logística", prioridad: "CRÍTICA" },
        { id: "D3", subcategoria: "7. EQUIPOS PESADOS", item: "Tarjetas de propiedad de equipos", responsable: "Logística", prioridad: "CRÍTICA" },
        { id: "D4", subcategoria: "7. EQUIPOS PESADOS", item: "Certificados de inspección técnica (anual)", responsable: "Logística", prioridad: "ALTA" },
        { id: "D5", subcategoria: "7. EQUIPOS PESADOS", item: "Check list operatividad diaria (frenos, luces, alarmas)", responsable: "Operadores", prioridad: "CRÍTICA" },
        { id: "D6", subcategoria: "7. EQUIPOS PESADOS", item: "Registro mantenimiento preventivo (libro máquina)", responsable: "Mantenimiento", prioridad: "ALTA" },
        { id: "D7", subcategoria: "7. EQUIPOS PESADOS", item: "Certificados operadores (Lic. A-IIB o A-IIIB)", responsable: "RRHH", prioridad: "CRÍTICA" },
        { id: "D8", subcategoria: "7. EQUIPOS PESADOS", item: "Permiso operación en zona de trabajo", responsable: "Residente", prioridad: "MEDIA" },
        { id: "D9", subcategoria: "7. EQUIPOS PESADOS", item: "Plan de rutas ingreso/salida volquetes", responsable: "Residente", prioridad: "ALTA" },
        { id: "D10", subcategoria: "7. EQUIPOS PESADOS", item: "Extintor vigente en cada equipo", responsable: "Seguridad", prioridad: "CRÍTICA" },
        { id: "D11", subcategoria: "8. EQUIPOS MENORES", item: "Plancha compactadora operativa", responsable: "Mantenimiento", prioridad: "ALTA" },
        { id: "D12", subcategoria: "8. EQUIPOS MENORES", item: "Herramientas manuales en buen estado", responsable: "Almacén", prioridad: "MEDIA" },
        { id: "D13", subcategoria: "8. EQUIPOS MENORES", item: "Equipos topográficos calibrados", responsable: "Topografía", prioridad: "ALTA" },
      ]
    },
    {
      categoria: "E. IMPLEMENTACIÓN SEGURIDAD EN OBRA",
      items: [
        { id: "E1", subcategoria: "9. SEÑALIZACIÓN (Part. 1.02 - S/. 1,500)", item: "Cintas de seguridad perimetral", responsable: "Seguridad", prioridad: "ALTA" },
        { id: "E2", subcategoria: "9. SEÑALIZACIÓN (Part. 1.02 - S/. 1,500)", item: "Conos señalización (mínimo 20 unidades)", responsable: "Seguridad", prioridad: "ALTA" },
        { id: "E3", subcategoria: "9. SEÑALIZACIÓN (Part. 1.02 - S/. 1,500)", item: "Tranqueras o barreras", responsable: "Seguridad", prioridad: "ALTA" },
        { id: "E4", subcategoria: "9. SEÑALIZACIÓN (Part. 1.02 - S/. 1,500)", item: "Letreros de obra (entrada, prohibiciones, obligaciones)", responsable: "Seguridad", prioridad: "ALTA" },
        { id: "E5", subcategoria: "9. SEÑALIZACIÓN (Part. 1.02 - S/. 1,500)", item: "Señales velocidad máxima 15 km/h", responsable: "Seguridad", prioridad: "MEDIA" },
        { id: "E6", subcategoria: "9. SEÑALIZACIÓN (Part. 1.02 - S/. 1,500)", item: "Señalización rutas de evacuación", responsable: "Seguridad", prioridad: "ALTA" },
        { id: "E7", subcategoria: "9. SEÑALIZACIÓN (Part. 1.02 - S/. 1,500)", item: "Extintor PQS 12 kg en zona trabajo", responsable: "Seguridad", prioridad: "CRÍTICA" },
        { id: "E8", subcategoria: "10. INSTALACIONES PROVISIONALES", item: "Tablero eléctrico provisional con pozo tierra (Part. 1.05 - S/. 500)", responsable: "Electricista", prioridad: "ALTA" },
        { id: "E9", subcategoria: "10. INSTALACIONES PROVISIONALES", item: "Zona acopio materiales señalizada", responsable: "Almacén", prioridad: "MEDIA" },
        { id: "E10", subcategoria: "10. INSTALACIONES PROVISIONALES", item: "Punto de reunión definido y señalizado", responsable: "Seguridad", prioridad: "ALTA" },
        { id: "E11", subcategoria: "10. INSTALACIONES PROVISIONALES", item: "Botiquín primeros auxilios implementado", responsable: "Seguridad", prioridad: "CRÍTICA" },
        { id: "E12", subcategoria: "10. INSTALACIONES PROVISIONALES", item: "Recipientes segregación residuos", responsable: "Ambiental", prioridad: "MEDIA" },
      ]
    },
    {
      categoria: "F. GESTIÓN DEL PROYECTO",
      items: [
        { id: "F1", subcategoria: "11. DOCUMENTOS PLANIFICACIÓN", item: "Cronograma Gantt 25 días validado", responsable: "Residente", prioridad: "ALTA" },
        { id: "F2", subcategoria: "11. DOCUMENTOS PLANIFICACIÓN", item: "Plan de calidad de obra", responsable: "Residente", prioridad: "ALTA" },
        { id: "F3", subcategoria: "11. DOCUMENTOS PLANIFICACIÓN", item: "Plan Seguridad y Salud Trabajo (PSST) aprobado", responsable: "Prevencionista", prioridad: "CRÍTICA" },
        { id: "F4", subcategoria: "11. DOCUMENTOS PLANIFICACIÓN", item: "IPERC específico del proyecto", responsable: "Prevencionista", prioridad: "CRÍTICA" },
        { id: "F5", subcategoria: "11. DOCUMENTOS PLANIFICACIÓN", item: "PETS - Excavación con maquinaria", responsable: "Prevencionista", prioridad: "CRÍTICA" },
        { id: "F6", subcategoria: "11. DOCUMENTOS PLANIFICACIÓN", item: "PETS - Compactación manual y mecánica", responsable: "Prevencionista", prioridad: "CRÍTICA" },
        { id: "F7", subcategoria: "11. DOCUMENTOS PLANIFICACIÓN", item: "PETS - Colocación suelo-cemento", responsable: "Prevencionista", prioridad: "CRÍTICA" },
        { id: "F8", subcategoria: "11. DOCUMENTOS PLANIFICACIÓN", item: "PETS - Instalación cerco prefabricado", responsable: "Prevencionista", prioridad: "ALTA" },
        { id: "F9", subcategoria: "11. DOCUMENTOS PLANIFICACIÓN", item: "Formato ATS diario", responsable: "Prevencionista", prioridad: "ALTA" },
        { id: "F10", subcategoria: "11. DOCUMENTOS PLANIFICACIÓN", item: "Plano replanteo y nivelación (Part. 1.03 - S/. 7,000)", responsable: "Topografía", prioridad: "CRÍTICA" },
        { id: "F11", subcategoria: "12. COORDINACIONES PREVIAS", item: "Reunión inicio con cliente (Sr. Gonzalo Platero)", responsable: "Residente", prioridad: "CRÍTICA" },
        { id: "F12", subcategoria: "12. COORDINACIONES PREVIAS", item: "Verificar áreas liberadas (2 etapas 50% c/u)", responsable: "Cliente", prioridad: "CRÍTICA" },
        { id: "F13", subcategoria: "12. COORDINACIONES PREVIAS", item: "Confirmar pernocta maquinaria en obra", responsable: "Logística", prioridad: "ALTA" },
        { id: "F14", subcategoria: "12. COORDINACIONES PREVIAS", item: "Verificar punto toma agua para compactación", responsable: "Residente", prioridad: "ALTA" },
        { id: "F15", subcategoria: "12. COORDINACIONES PREVIAS", item: "Verificar drenaje existente para sumidero", responsable: "Residente", prioridad: "ALTA" },
        { id: "F16", subcategoria: "12. COORDINACIONES PREVIAS", item: "Números emergencia (bomberos, ambulancia, comisaría)", responsable: "Seguridad", prioridad: "CRÍTICA" },
      ]
    },
    {
      categoria: "G. ASPECTOS CRÍTICOS DEL PROYECTO",
      items: [
        { id: "G1", subcategoria: "13. MOVIMIENTO TIERRAS", item: "Verificar servicios subterráneos antes corte 30 cm", responsable: "Residente", prioridad: "CRÍTICA" },
        { id: "G2", subcategoria: "13. MOVIMIENTO TIERRAS", item: "Confirmar cubicación: 649.1 m³ excavación vs 843.8 m³ eliminación", responsable: "Residente", prioridad: "ALTA" },
        { id: "G3", subcategoria: "13. MOVIMIENTO TIERRAS", item: "Material propio relleno rampa (149 m³) cumple especificaciones", responsable: "Residente", prioridad: "ALTA" },
        { id: "G4", subcategoria: "13. COMPACTACIÓN", item: "Definir especificación: 95% o 100% Proctor Modificado", responsable: "Residente", prioridad: "CRÍTICA" },
        { id: "G5", subcategoria: "13. COMPACTACIÓN", item: "Espesor capas: máx 20 cm suelto (15 cm compactado)", responsable: "Capataz", prioridad: "ALTA" },
        { id: "G6", subcategoria: "13. COMPACTACIÓN", item: "Control humedad óptima +/- 2% Proctor", responsable: "Laboratorio", prioridad: "CRÍTICA" },
        { id: "G7", subcategoria: "13. SUELO-CEMENTO 8 kg/m²", item: "Validar 8 kg/m² para 15 cm espesor (0.188 bol/m²)", responsable: "Residente", prioridad: "CRÍTICA" },
        { id: "G8", subcategoria: "13. SUELO-CEMENTO 8 kg/m²", item: "SikaCem: verificar dosificación con proveedor", responsable: "Residente", prioridad: "ALTA" },
        { id: "G9", subcategoria: "13. SUELO-CEMENTO 8 kg/m²", item: "Tiempo mezclado y curado (mín 7 días con riego)", responsable: "Capataz", prioridad: "CRÍTICA" },
        { id: "G10", subcategoria: "13. SUELO-CEMENTO 8 kg/m²", item: "Protección contra lluvia durante fragüe", responsable: "Capataz", prioridad: "ALTA" },
        { id: "G11", subcategoria: "13. CERCO PREFABRICADO", item: "Cimentación concreto ciclópeo 1:8 + 30% piedra, prof. 60 cm", responsable: "Capataz", prioridad: "MEDIA" },
        { id: "G12", subcategoria: "13. CERCO PREFABRICADO", item: "Columnas confinamiento @ 2.30 m, dimensión 14x14 cm", responsable: "Capataz", prioridad: "MEDIA" },
      ]
    },
    {
      categoria: "H. CHECK LIST DIARIO",
      items: [
        { id: "H1", subcategoria: "14. VERIFICACIÓN DIARIA", item: "Charla 5 min (tarea día, peligros, controles)", responsable: "Prevencionista", prioridad: "CRÍTICA" },
        { id: "H2", subcategoria: "14. VERIFICACIÓN DIARIA", item: "Revisión EPPs todo el personal", responsable: "Capataz", prioridad: "CRÍTICA" },
        { id: "H3", subcategoria: "14. VERIFICACIÓN DIARIA", item: "Check list equipos (frenos, luces, bocina, alarma)", responsable: "Operadores", prioridad: "CRÍTICA" },
        { id: "H4", subcategoria: "14. VERIFICACIÓN DIARIA", item: "Condiciones climáticas evaluadas", responsable: "Residente", prioridad: "ALTA" },
        { id: "H5", subcategoria: "14. VERIFICACIÓN DIARIA", item: "ATS (Análisis Trabajo Seguro) firmado", responsable: "Prevencionista", prioridad: "CRÍTICA" },
        { id: "H6", subcategoria: "14. VERIFICACIÓN DIARIA", item: "Personal sin fatiga o influencia alcohol/drogas", responsable: "Capataz", prioridad: "CRÍTICA" },
        { id: "H7", subcategoria: "14. VERIFICACIÓN DIARIA", item: "Vigías en sus puestos (2 contemplados)", responsable: "Seguridad", prioridad: "ALTA" },
      ]
    }
  ];

  const toggleCheck = (id) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const exportToExcel = () => {
    // Create workbook
    const wb = XLSX.utils.book_new();

    // Project Info Sheet
    const projectData = [
      ['INFORMACIÓN DEL PROYECTO'],
      [''],
      ['Proyecto:', projectInfo.proyecto],
      ['Cliente:', projectInfo.cliente],
      ['Ubicación:', projectInfo.ubicacion],
      ['Área:', projectInfo.area],
      ['Plazo:', projectInfo.plazo],
      ['Presupuesto:', projectInfo.presupuesto],
      ['Fecha Verificación:', projectInfo.fecha],
      [''],
      ['CHECKLIST DE VERIFICACIÓN'],
      [''],
      ['CATEGORÍA', 'SUBCATEGORÍA', 'ITEM A VERIFICAR', 'RESPONSABLE', 'PRIORIDAD', 'VERIFICADO', 'FECHA VERIFICACIÓN', 'OBSERVACIONES']
    ];

    // Add checklist data
    checklistData.forEach(categoria => {
      categoria.items.forEach(item => {
        const checked = checkedItems[item.id] ? 'SÍ' : 'NO';
        projectData.push([
          categoria.categoria,
          item.subcategoria,
          item.item,
          item.responsable,
          item.prioridad,
          checked,
          '',
          ''
        ]);
      });
    });

    // Create worksheet
    const ws = XLSX.utils.aoa_to_sheet(projectData);

    // Set column widths
    ws['!cols'] = [
      { wch: 40 }, // CATEGORÍA
      { wch: 35 }, // SUBCATEGORÍA
      { wch: 70 }, // ITEM
      { wch: 20 }, // RESPONSABLE
      { wch: 12 }, // PRIORIDAD
      { wch: 12 }, // VERIFICADO
      { wch: 18 }, // FECHA VERIFICACIÓN
      { wch: 40 }  // OBSERVACIONES
    ];

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(wb, ws, 'CheckList Pre-Inicio');

    // Generate Excel file
    const fileName = `CheckList_PreInicio_Obra_${projectInfo.cliente.replace(/\s/g, '_')}_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(wb, fileName);
  };

  const getPriorityColor = (prioridad) => {
    switch(prioridad) {
      case 'CRÍTICA': return 'bg-red-100 text-red-800 border-red-300';
      case 'ALTA': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'MEDIA': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const totalItems = checklistData.reduce((sum, cat) => sum + cat.items.length, 0);
  const checkedCount = Object.values(checkedItems).filter(Boolean).length;
  const progress = Math.round((checkedCount / totalItems) * 100);

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-gray-50">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">CHECK LIST PRE-INICIO DE OBRA</h1>
            <p className="text-lg text-gray-600">{projectInfo.proyecto}</p>
          </div>
          <button
            onClick={exportToExcel}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            <Download size={20} />
            Exportar a Excel
          </button>
        </div>

        {/* Project Info Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm mb-4">
          <div><span className="font-semibold">Cliente:</span> {projectInfo.cliente}</div>
          <div><span className="font-semibold">Ubicación:</span> {projectInfo.ubicacion}</div>
          <div><span className="font-semibold">Área:</span> {projectInfo.area}</div>
          <div><span className="font-semibold">Plazo:</span> {projectInfo.plazo}</div>
          <div><span className="font-semibold">Presupuesto:</span> {projectInfo.presupuesto}</div>
          <div><span className="font-semibold">Fecha:</span> {projectInfo.fecha}</div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="font-semibold">Progreso: {checkedCount} de {totalItems} items</span>
            <span className="font-semibold">{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-blue-600 h-4 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Checklist Categories */}
      <div className="space-y-4">
        {checklistData.map((categoria, catIndex) => (
          <div key={catIndex} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-blue-600 text-white px-6 py-3">
              <h2 className="text-xl font-bold">{categoria.categoria}</h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 border-b-2 border-gray-300">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase w-8">✓</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Subcategoría</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Item a Verificar</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Responsable</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Prioridad</th>
                  </tr>
                </thead>
                <tbody>
                  {categoria.items.map((item, itemIndex) => (
                    <tr
                      key={item.id}
                      className={`border-b hover:bg-gray-50 transition-colors ${itemIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                    >
                      <td className="px-4 py-3">
                        <button
                          onClick={() => toggleCheck(item.id)}
                          className="focus:outline-none"
                        >
                          {checkedItems[item.id] ? (
                            <CheckSquare className="text-green-600" size={24} />
                          ) : (
                            <Square className="text-gray-400" size={24} />
                          )}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{item.subcategoria}</td>
                      <td className="px-4 py-3 text-sm text-gray-800">{item.item}</td>
                      <td className="px-4 py-3 text-sm text-gray-700 font-medium">{item.responsable}</td>
                      <td className="px-4 py-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getPriorityColor(item.prioridad)}`}>
                          {item.prioridad}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Instructions */}
      <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-6 mt-6">
        <h3 className="text-lg font-bold text-yellow-900 mb-3">⚠️ INSTRUCCIONES IMPORTANTES</h3>
        <ul className="space-y-2 text-sm text-yellow-900">
          <li className="flex items-start">
            <span className="font-bold mr-2">1.</span>
            <span>Haz clic en el botón "Exportar a Excel" para descargar el archivo .xlsx</span>
          </li>
          <li className="flex items-start">
            <span className="font-bold mr-2">2.</span>
            <span>Abre el archivo con Microsoft Excel o Google Sheets</span>
          </li>
          <li className="flex items-start">
            <span className="font-bold mr-2">3.</span>
            <span>El archivo incluye columnas para "FECHA VERIFICACIÓN" y "OBSERVACIONES" que puedes completar</span>
          </li>
          <li className="flex items-start">
            <span className="font-bold mr-2">4.</span>
            <span><strong>NO INICIES LA OBRA</strong> hasta que todos los items CRÍTICOS estén verificados</span>
          </li>
        </ul>
      </div>

      {/* Legend */}
      <div className="bg-white rounded-lg shadow-md p-6 mt-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Leyenda de Prioridades</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3">
            <span className={`px-4 py-2 rounded-full text-xs font-semibold border ${getPriorityColor('CRÍTICA')}`}>
              CRÍTICA
            </span>
            <span className="text-sm text-gray-600">Obligatorio antes de iniciar obra</span>
          </div>
          <div className="flex items-center gap-3">
            <span className={`px-4 py-2 rounded-full text-xs font-semibold border ${getPriorityColor('ALTA')}`}>
              ALTA
            </span>
            <span className="text-sm text-gray-600">Necesario en primera semana</span>
          </div>
          <div className="flex items-center gap-3">
            <span className={`px-4 py-2 rounded-full text-xs font-semibold border ${getPriorityColor('MEDIA')}`}>
              MEDIA
            </span>
            <span className="text-sm text-gray-600">Importante pero no urgente</span>
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6 mt-6">
        <h3 className="text-lg font-bold text-blue-900 mb-3">📞 CONTACTOS DE COORDINACIÓN</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-900">
          <div>
            <p className="font-semibold">Contratista:</p>
            <p>Real Projects Ingenieros SAC</p>
            <p>Roberto Jara Trujillo: 991301690</p>
            <p>gerencia@rpisac.com.pe</p>
          </div>
          <div>
            <p className="font-semibold">Cliente:</p>
            <p>Sr. Gonzalo Platero</p>
            <p>Ecopaking - Clamshell</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckListObra;
