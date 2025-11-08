import React, { useState, useEffect } from "react";

/*
  SoftGuard - Aplicativo Calidad Software (versión ampliada)
  Requisitos:
    npm install recharts acorn html2canvas jspdf

  Cambios en esta versión:
  - Información ampliada y detallada en Normas, Modelos y Estándares.
  - Modo oscuro persistente y funcional.
  - Evaluación de código con feedback más completo.
  - Diseño: fondo azul claro y bordes en azul oscuro.
*/

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import { parse } from "acorn";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function App() {
  // Rutas / UI
  const [route, setRoute] = useState("home");

  // modo oscuro persistente
  const [dark, setDark] = useState(() => {
    try {
      const v = localStorage.getItem("softguard_dark");
      return v ? JSON.parse(v) : false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("softguard_dark", JSON.stringify(dark));
    } catch {}
  }, [dark]);

  // código y reporte
  const [code, setCode] = useState(
    `// Ejemplo simple en JS
function suma(a, b) {
  // suma dos valores
  if (a == null || b == null) return 0;
  return a + b;
}
`
  );
  const [report, setReport] = useState(null);

  useEffect(() => {
    document.title = "SoftGuard — Calidad de Software";
  }, []);

  // ---------- Contenido textual ampliado ----------
  const normasContenido = [
    {
      title: "ISO/IEC 25010 — Calidad del producto",
      resumen:
        "Modelo que define características de calidad: funcionalidad, fiabilidad, usabilidad, eficiencia, mantenibilidad y portabilidad.",
      detalle:
        "ISO/IEC 25010 sustituye a ISO 9126 y proporciona una taxonomía clara para describir la calidad del producto. Cada característica tiene subcaracterísticas (por ejemplo: funcionalidad incluye adecuación, exactitud y interoperabilidad)." +
        "\n\nUsos comunes: redactar criterios de aceptación, especificar métricas de calidad, diseñar pruebas no funcionales (rendimiento, escalabilidad) y alinear expectativas entre negocio y desarrollo.",
      ejemplo:
        "Ejemplo práctico: para una API, definir: latencia p95 < 300ms (eficiencia); tasa de errores < 0.1% (fiabilidad); documentación con ejemplos y errores manejados (usabilidad).",
      pasos: [
        "Mapear características relevantes al producto",
        "Definir métricas y umbrales cuantificables (KPI)",
        "Instrumentar mediciones en producción y pruebas",
        "Revisar resultados y ajustar umbrales trimestralmente",
      ],
      beneficios: [
        "Lenguaje común para equipos cross-funcionales",
        "Permite priorizar inversión en calidad",
        "Facilita auditorías y cumplimiento",
      ],
      recursos: [{ label: "ISO/IEC 25010 (resumen)", url: "https://www.iso.org/standard/35733.html" }],
    },
    {
      title: "IEEE 829 / ISO/IEC 29119 — Pruebas",
      resumen: "Conjuntos de plantillas y procesos para la gestión de pruebas con trazabilidad completa.",
      detalle:
        "Estas normas describen cómo planificar, diseñar, implementar y reportar pruebas. Incluyen artefactos como plan de pruebas, especificación de casos, resultados y registros de incidentes." +
        "\n\nBuenas prácticas: mantener casos de prueba versionados, enlazarlos a requisitos y automatizar su ejecución. Documentar criterios de pase/falla y mantener métricas de cobertura y defectos por fase.",
      ejemplo:
        "Caso de prueba: ID, requisito asociado, pasos, datos de entrada, resultado esperado, resultado real y evidencia (logs/screenshots).",
      beneficios: ["Trazabilidad requisito->prueba->defecto", "Reproducibilidad y evidencia para auditorías"],
      recursos: [{ label: "ISO/IEC 29119 overview", url: "https://www.iso.org" }],
    },
    {
      title: "ISO 9001 — Gestión de calidad",
      resumen: "Norma para sistemas de gestión que impulsa la mejora continua (PDCA: Plan-Do-Check-Act).",
      detalle:
        "ISO 9001 no se enfoca solo en el producto sino en la gestión del sistema que lo produce: documentos, roles, evidencias y mejora continua. Para software, se traduce en gestión de cambios, control de proveedores, control de versiones y métricas de proceso.",
      ejemplo:
        "Ejemplo: definir política de control de cambios con registro, evaluación de riesgos, pruebas obligatorias y aprobación antes de deploy.",
      beneficios: ["Mejora continua documentada", "Reducción de variabilidad en procesos"],
    },
  ];

  const modelosContenido = [
    {
      title: "CMMI",
      resumen: "Capability Maturity Model Integration — modelo de madurez por niveles.",
      detalle:
        "CMMI organiza prácticas en áreas (gestión de requisitos, planificación, aseguramiento de calidad, etc.) y niveles de madurez (1 a 5). Permite a las organizaciones evaluar dónde están y qué implementar para avanzar.",
      ejemplo:
        "Nivel 2 (gestionado): procesos básicos institucionalizados. Nivel 3 (definido): procesos estandarizados en la organización. Nivel 5 (optimizado): mejora continua mediante mediciones y optimizaciones.",
      pasos: ["Diagnóstico inicial (gap analysis)", "Plan de mejora priorizado", "Piloto en equipos y escalado", "Medición y gobierno"],
      beneficios: ["Estructura para mejora continua", "Mejora en previsibilidad de proyectos"],
    },
    {
      title: "TMMi",
      resumen: "Test Maturity Model Integration — modelo para madurez de testing.",
      detalle:
        "TMMi establece prácticas para mejorar el proceso de pruebas: desde actividades ad-hoc a estrategias institucionales que incluyen métricas, automatización y pruebas integradas en el pipeline.",
      ejemplo: "Aumentar la automatización de regresión al 60% y reducir escape de defectos a producción en 6 meses.",
    },
    {
      title: "SPICE (ISO/IEC 15504)",
      resumen: "Framework de evaluación de procesos basado en evidencias.",
      detalle:
        "SPICE evalúa procesos individuales y asigna niveles de capacidad por proceso. Es útil cuando se desea priorizar acciones por proceso (por ejemplo: gestión de requisitos vs testing) en lugar de evaluar a toda la organización.",
    },
  ];

  const estandaresContenido = [
    {
      title: "OWASP Top 10",
      resumen: "Lista de riesgos críticos para aplicaciones web (inyección, autenticación rota, exposición de datos, etc.).",
      detalle:
        "OWASP Top 10 identifica vectores comunes de ataque y propone mitigaciones: validación y saneamiento de entrada, autenticación fuerte, control de acceso y gestión de sesiones, encriptación, manejo seguro de errores.",
      aplicacion:
        "Integrar OWASP en definiciones de requisitos (security-by-design), en pipelines con SAST/DAST, y capacitar equipos en amenazas comunes.",
      link: "https://owasp.org/www-project-top-ten/",
    },
    {
      title: "ESLint",
      resumen: "Herramienta de análisis estático para detectar errores y mantener estilo de código.",
      detalle:
        "Configurar ESLint con reglas del equipo ayuda a detectar bugs tempranamente (p. ej. variables sin usar, comparaciones inseguras) y a aplicar convenciones. Integrar en pre-commit y CI previene merges con problemas.",
    },
    {
      title: "MISRA C/C++",
      resumen: "Conjunto de reglas para código seguro en C/C++ en dominios críticos.",
      detalle:
        "MISRA especifica reglas que evitan comportamientos indefinidos, conversiones peligrosas y patrones inseguros. En sistemas embebidos, su adopción reduce fallos relacionados con UB y acceso a memoria.",
    },
  ];

  // ---------- Análisis con Acorn (AST) ----------
  function analyzeWithAcorn(src) {
    let ast;
    try {
      ast = parse(src, { ecmaVersion: 2020, sourceType: "module" });
    } catch (err) {
      return { error: "Error de parseo: " + err.message };
    }

    const metrics = {
      functions: 0,
      functionNames: [],
      varDeclarations: 0,
      letConstDeclarations: 0,
      todoCount: (src.match(/TODO|FIXME/gi) || []).length,
      consoleCalls: 0,
      debuggerStatements: 0,
      evalCalls: 0,
      longLines: src.split("\n").filter((l) => l.length > 120).length,
      totalLines: src.split("\n").length,
      commentLines: src.split("\n").filter((l) => l.trim().startsWith("//") || l.trim().startsWith("/*")).length,
      arrowFunctions: 0,
      nestedIfs: 0,
    };

    const walk = (node) => {
      if (!node || typeof node !== "object") return;
      switch (node.type) {
        case "FunctionDeclaration":
          metrics.functions++;
          if (node.id && node.id.name) metrics.functionNames.push(node.id.name);
          break;
        case "FunctionExpression":
        case "ArrowFunctionExpression":
          metrics.functions++;
          if (node.type === "ArrowFunctionExpression") metrics.arrowFunctions++;
          break;
        case "IfStatement":
          if (node.consequent && node.consequent.type === "IfStatement") metrics.nestedIfs++;
          break;
        case "VariableDeclaration":
          if (node.kind === "var") metrics.varDeclarations += node.declarations.length;
          else metrics.letConstDeclarations += node.declarations.length;
          break;
        case "CallExpression":
          if (node.callee && node.callee.type === "MemberExpression") {
            const obj = node.callee.object && node.callee.object.name;
            if (obj === "console") metrics.consoleCalls++;
          } else if (node.callee && node.callee.name === "eval") {
            metrics.evalCalls++;
          }
          break;
        case "DebuggerStatement":
          metrics.debuggerStatements++;
          break;
        default:
          break;
      }

      for (const k in node) {
        if (k === "loc" || k === "range") continue;
        const child = node[k];
        if (Array.isArray(child)) child.forEach(walk);
        else walk(child);
      }
    };

    walk(ast);

    // Retroalimentación
    const good = [];
    const improve = [];

    const commentRatio = metrics.commentLines / Math.max(1, metrics.totalLines);
    if (commentRatio > 0.12) good.push(`Buena densidad de comentarios (${(commentRatio * 100).toFixed(1)}%).`);
    else if (commentRatio > 0.05) good.push(`Comentarios adecuados (${(commentRatio * 100).toFixed(1)}%).`);
    else improve.push(`Baja densidad de comentarios (${(commentRatio * 100).toFixed(1)}%). Añade comentarios y docstrings en funciones complejas.`);

    if (metrics.todoCount === 0) good.push("No se detectaron TODO/FIXME.");
    else improve.push(`${metrics.todoCount} TODO/FIXME detectados — crear issues y priorizar su resolución.`);

    if (metrics.consoleCalls === 0) good.push("No hay llamadas a console.* — listo para producción en términos de logging.");
    else if (metrics.consoleCalls <= 3) good.push(`Uso moderado de console.* (${metrics.consoleCalls}). Considera reemplazar por logger configurado.`);
    else improve.push(`Uso excesivo de console.* (${metrics.consoleCalls}). Reemplaza por un logger y desactiva logs en producción.`);

    if (metrics.debuggerStatements > 0) improve.push(`Se encontraron ${metrics.debuggerStatements} instrucciones debugger — eliminar antes de despliegue.`);
    if (metrics.evalCalls > 0) improve.push(`Se encontraron ${metrics.evalCalls} llamadas a eval() — evitar por riesgos de seguridad.`);

    if (metrics.longLines > 0) improve.push(`Hay ${metrics.longLines} líneas > 120 caracteres — dividir para mejorar legibilidad.`);
    if (metrics.nestedIfs > 0) improve.push(`Se detectaron ${metrics.nestedIfs} if anidados — considera refactorizar o usar guard clauses.`);

    if (metrics.varDeclarations > 0) improve.push(`Se usan ${metrics.varDeclarations} declaraciones 'var' — migrar a let/const para evitar hoisting inesperado.`);
    if (metrics.arrowFunctions > 0) good.push(`Uso de ${metrics.arrowFunctions} arrow functions — conveniente para funciones pequeñas y callbacks.`);

    // Recomendaciones generales
    improve.push("Revisar cobertura de pruebas unitarias y agregar pruebas en funciones críticas.");
    improve.push("Considerar integración de ESLint con reglas del equipo y ejecución en CI (lint-staged + husky).");

    return { metrics, good, improve };
  }

  function runAnalysis() {
    const r = analyzeWithAcorn(code);
    setReport(r);
  }

  // ---------- Export PDF / PNG ----------
  async function exportPDF() {
    const el = document.getElementById("softguard-root");
    if (!el) return alert("No se encontró el contenedor para exportar.");
    try {
      const canvas = await html2canvas(el, { scale: 2 });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("softguard-report.pdf");
    } catch (err) {
      console.error(err);
      alert("Error al exportar PDF: " + err.message + ". Revisa la consola.");
    }
  }

  async function exportPNG() {
    const el = document.getElementById("softguard-root");
    if (!el) return alert("No se encontró el contenedor para exportar.");
    try {
      const canvas = await html2canvas(el, { scale: 2 });
      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = "softguard-report.png";
      link.click();
    } catch (err) {
      console.error(err);
      alert("Error al exportar PNG: " + err.message + ". Revisa la consola.");
    }
  }

  // ---------- UI data ----------
  const barData = [
    { name: "Usabilidad", value: 78 },
    { name: "Fiabilidad", value: 62 },
    { name: "Eficiencia", value: 45 },
  ];
  const pieData = [
    { name: "Funcionalidad", value: 50 },
    { name: "Seguridad", value: 30 },
    { name: "Mantenibilidad", value: 20 },
  ];
  const COLORS = ["#023E8A", "#0077B6", "#00B4D8"]; // tonos azules

  // ---------- Theme styles ----------
  const lightTheme = {
    background: "#e6f7ff", // azul claro
    panelBg: "#ffffff",
    text: "#0f172a",
    border: "#023E8A",
    panelAlt: "#fbfeff",
  };
  const darkTheme = {
    background: "#071B2F",
    panelBg: "#071D2B",
    text: "#e6eef8",
    border: "#02457A",
    panelAlt: "#0b2433",
  };

  const theme = dark ? darkTheme : lightTheme;

  // ---------- Render ----------
  return (
    <div
      id="softguard-root"
      style={{
        background: theme.background,
        color: theme.text,
        minHeight: "100vh",
        fontFamily: "Inter, system-ui, -apple-system",
      }}
    >
      <div className="max-w-6xl mx-auto p-6">
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: theme.panelBg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 6px 18px rgba(2,6,23,0.08)",
                border: `2px solid ${theme.border}`,
              }}
            >
              <svg width="36" height="36" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="48" height="48" rx="10" fill={theme.border} />
                <path d="M14 30 L20 18 L26 30 Z" fill="#60A5FA" />
                <circle cx="32" cy="16" r="6" fill="#023E8A" />
                <path d="M12 36h24" stroke="#00B4D8" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 800 }}>SoftGuard</h1>
              <p style={{ fontSize: 12, color: theme.text, opacity: 0.8 }}>Control y mejora de la calidad de software</p>
            </div>
          </div>

          <nav style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {["home", "normas", "modelos", "estandares", "evaluacion"].map((r) => (
              <button
                key={r}
                onClick={() => setRoute(r)}
                style={{
                  padding: "8px 12px",
                  borderRadius: 8,
                  background: route === r ? theme.border : theme.panelBg,
                  color: route === r ? "#fff" : theme.text,
                  border: `1px solid ${theme.border}`,
                }}
              >
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </button>
            ))}

            <button
              onClick={() => setDark((d) => !d)}
              style={{ padding: "8px 12px", borderRadius: 8, background: theme.panelBg, color: theme.text, border: `1px solid ${theme.border}` }}
            >
              {dark ? "Modo claro" : "Modo oscuro"}
            </button>
          </nav>
        </header>

        <main>
          {route === "home" && (
            <section
              style={{
                background: theme.panelBg,
                padding: 24,
                borderRadius: 18,
                boxShadow: "0 8px 24px rgba(2,6,23,0.06)",
                border: `2px solid ${theme.border}`,
                marginBottom: 24,
              }}
            >
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>¿Qué es la calidad del software y por qué usar SoftGuard?</h2>
              <p style={{ color: theme.text, opacity: 0.85 }}>
                La calidad del software sintetiza atributos que hacen un producto útil, fiable, mantenible y seguro. SoftGuard centraliza conocimiento, guías de mejores prácticas y una evaluación automática inicial del código para ayudar a tu equipo a priorizar mejoras.
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 18 }}>
                <div style={{ padding: 12, borderRadius: 10, background: theme.panelAlt, border: `1px solid ${theme.border}` }}>
                  <h3 style={{ fontWeight: 600 }}>Historia</h3>
                  <p style={{ fontSize: 13, color: theme.text, opacity: 0.85 }}>
                    Desde los esfuerzos iniciales de verificación y validación hasta las prácticas modernas como CI/CD y DevOps, la calidad se ha integrado en todo el ciclo de vida. Normas y modelos han permitido institucionalizar prácticas y medir progreso.
                  </p>
                </div>

                <div style={{ padding: 12, borderRadius: 10, background: theme.panelAlt, border: `1px solid ${theme.border}` }}>
                  <h3 style={{ fontWeight: 600 }}>Componentes de la calidad</h3>
                  <ul style={{ marginTop: 8, color: theme.text, opacity: 0.9 }}>
                    <li>Funcionalidad — cumplimiento de requisitos</li>
                    <li>Fiabilidad — estabilidad en uso</li>
                    <li>Usabilidad — facilidad para el usuario</li>
                    <li>Eficiencia — uso apropiado de recursos</li>
                    <li>Mantenibilidad — facilidad de cambio</li>
                    <li>Portabilidad — adaptación a entornos</li>
                  </ul>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 18 }}>
                <div style={{ padding: 12, borderRadius: 10, background: theme.panelAlt, border: `1px solid ${theme.border}` }}>
                  <h4 style={{ fontWeight: 700 }}>Indicadores ejemplo</h4>
                  <div style={{ width: "100%", height: 180 }}>
                    <ResponsiveContainer width="100%" height={160}>
                      <BarChart data={barData} margin={{ top: 8, right: 20, left: 0, bottom: 5 }}>
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value">{barData.map((entry, idx) => (<Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />))}</Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div style={{ padding: 12, borderRadius: 10, background: theme.panelAlt, border: `1px solid ${theme.border}` }}>
                  <h4 style={{ fontWeight: 700 }}>Composición (ejemplo)</h4>
                  <div style={{ width: "100%", height: 160 }}>
                    <ResponsiveContainer width="100%" height={160}>
                      <PieChart>
                        <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={60} label>
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 16, fontSize: 13 }}>
                <strong>Acción recomendada:</strong> escoge 3 métricas clave (por ejemplo: tasa de defectos, cobertura de pruebas, MTTR) y automatiza su recolección en cada release.
              </div>
            </section>
          )}

          {route === "normas" && (
            <section
              style={{
                background: theme.panelBg,
                padding: 24,
                borderRadius: 18,
                boxShadow: "0 8px 24px rgba(2,6,23,0.06)",
                border: `2px solid ${theme.border}`,
                marginBottom: 24,
              }}
            >
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Normas — referencia completa</h2>
              <p style={{ color: theme.text, opacity: 0.85 }}>Normas y prácticas formales que ayudan a definir y medir calidad a nivel producto y proceso.</p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12, marginTop: 12 }}>
                {normasContenido.map((n) => (
                  <article key={n.title} style={{ padding: 14, borderRadius: 12, background: theme.panelAlt, border: `1px solid ${theme.border}` }}>
                    <h3 style={{ fontSize: 16, fontWeight: 700 }}>{n.title}</h3>
                    <p style={{ marginTop: 8, color: theme.text }}><strong>Resumen:</strong> {n.resumen}</p>
                    <p style={{ marginTop: 6, color: theme.text }}><strong>Detalle:</strong> {n.detalle}</p>
                    {n.ejemplo && <p style={{ marginTop: 6, color: theme.text }}><strong>Ejemplo:</strong> {n.ejemplo}</p>}
                    {n.pasos && (
                      <div style={{ marginTop: 8 }}>
                        <strong>Pasos recomendados:</strong>
                        <ol style={{ marginTop: 6 }}>
                          {n.pasos.map((p, i) => (
                            <li key={i} style={{ marginBottom: 4 }}>{p}</li>
                          ))}
                        </ol>
                      </div>
                    )}
                    {n.beneficios && (
                      <div style={{ marginTop: 8 }}>
                        <strong>Beneficios:</strong>
                        <ul style={{ marginTop: 6 }}>
                          {n.beneficios.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {n.recursos && n.recursos.map((r, i) => (
                      <p key={i} style={{ marginTop: 6, fontSize: 12 }}>
                        <a href={r.url} target="_blank" rel="noreferrer" style={{ color: theme.border }}>{r.label}</a>
                      </p>
                    ))}
                  </article>
                ))}
              </div>
            </section>
          )}

          {route === "modelos" && (
            <section
              style={{
                background: theme.panelBg,
                padding: 24,
                borderRadius: 18,
                boxShadow: "0 8px 24px rgba(2,6,23,0.06)",
                border: `2px solid ${theme.border}`,
                marginBottom: 24,
              }}
            >
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Modelos — guía práctica y ejemplos</h2>
              <p style={{ color: theme.text, opacity: 0.85 }}>Modelos de madurez que permiten planear mejora continua y medir avance organizacional. A continuación más detalles y ejemplos de aplicación.</p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12, marginTop: 12 }}>
                {modelosContenido.map((m) => (
                  <article key={m.title} style={{ padding: 14, borderRadius: 12, background: theme.panelAlt, border: `1px solid ${theme.border}` }}>
                    <h3 style={{ fontSize: 16, fontWeight: 700 }}>{m.title}</h3>
                    <p style={{ marginTop: 8, color: theme.text }}><strong>Resumen:</strong> {m.resumen}</p>
                    <p style={{ marginTop: 6, color: theme.text }}><strong>Detalle:</strong> {m.detalle}</p>
                    {m.ejemplo && <p style={{ marginTop: 6, color: theme.text }}><strong>Ejemplo:</strong> {m.ejemplo}</p>}
                    {m.pasos && (
                      <div style={{ marginTop: 8 }}>
                        <strong>Pasos de adopción:</strong>
                        <ol style={{ marginTop: 6 }}>
                          {m.pasos.map((p, i) => (
                            <li key={i} style={{ marginBottom: 4 }}>{p}</li>
                          ))}
                        </ol>
                      </div>
                    )}
                    {m.beneficios && (
                      <div style={{ marginTop: 8 }}>
                        <strong>Beneficios:</strong>
                        <ul style={{ marginTop: 6 }}>
                          {m.beneficios.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}

          {route === "estandares" && (
            <section
              style={{
                background: theme.panelBg,
                padding: 24,
                borderRadius: 18,
                boxShadow: "0 8px 24px rgba(2,6,23,0.06)",
                border: `2px solid ${theme.border}`,
                marginBottom: 24,
              }}
            >
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Estándares — prácticas y recursos</h2>
              <p style={{ color: theme.text, opacity: 0.85 }}>Estándares técnicos y de seguridad que conviene integrar en el pipeline y en las políticas de equipo.</p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12, marginTop: 12 }}>
                {estandaresContenido.map((e) => (
                  <article key={e.title} style={{ padding: 14, borderRadius: 12, background: theme.panelAlt, border: `1px solid ${theme.border}` }}>
                    <h3 style={{ fontSize: 16, fontWeight: 700 }}>{e.title}</h3>
                    <p style={{ marginTop: 8, color: theme.text }}><strong>Resumen:</strong> {e.resumen}</p>
                    <p style={{ marginTop: 6, color: theme.text }}><strong>Detalle:</strong> {e.detalle}</p>
                    {e.aplicacion && <p style={{ marginTop: 6, color: theme.text }}><strong>Aplicación:</strong> {e.aplicacion}</p>}
                    {e.link && (
                      <p style={{ marginTop: 6, fontSize: 12 }}>
                        <a href={e.link} target="_blank" rel="noreferrer" style={{ color: theme.border }}>
                          Documentación oficial
                        </a>
                      </p>
                    )}

                    <div style={{ marginTop: 8 }}>
                      <strong>Quick wins:</strong>
                      <ul>
                        <li>Integrar linters y SAST en CI.</li>
                        <li>Definir política de gestión de secretos.</li>
                        <li>Medir cobertura y calidad continuamente.</li>
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {route === "evaluacion" && (
            <section
              style={{
                background: theme.panelBg,
                padding: 24,
                borderRadius: 18,
                boxShadow: "0 8px 24px rgba(2,6,23,0.06)",
                border: `2px solid ${theme.border}`,
                marginBottom: 24,
              }}
            >
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Evaluación de código (AST)</h2>
              <p style={{ color: theme.text, opacity: 0.85 }}>Pega tu código JS/TS, presiona <strong>Analizar</strong> y luego exporta el reporte si lo deseas.</p>

              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                style={{
                  width: "100%",
                  height: 220,
                  padding: 12,
                  borderRadius: 8,
                  fontFamily: "Menlo, monospace",
                  fontSize: 13,
                  border: `1px solid ${theme.border}`,
                  background: theme.panelAlt,
                  color: theme.text,
                }}
              />

              <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                <button onClick={runAnalysis} style={{ padding: "8px 14px", borderRadius: 8, background: "#0077B6", color: "#fff", border: "none" }}>
                  Analizar
                </button>
                <button
                  onClick={() => {
                    setCode("");
                    setReport(null);
                  }}
                  style={{ padding: "8px 14px", borderRadius: 8, background: theme.panelBg, color: theme.text, border: `1px solid ${theme.border}` }}
                >
                  Limpiar
                </button>
                <button onClick={exportPDF} style={{ padding: "8px 14px", borderRadius: 8, background: "#0b63b6", color: "#fff", border: "none" }}>
                  Exportar a PDF
                </button>
                <button onClick={exportPNG} style={{ padding: "8px 14px", borderRadius: 8, background: theme.panelBg, color: theme.text, border: `1px solid ${theme.border}` }}>
                  Exportar PNG
                </button>
              </div>

              {report && report.error && (
                <div style={{ marginTop: 12, padding: 12, borderRadius: 8, background: "#fff5f5", border: "1px solid #f87171", color: "#7f1d1d" }}>
                  {report.error}
                </div>
              )}

              {report && !report.error && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
                  <div style={{ padding: 12, borderRadius: 8, background: theme.panelAlt, border: `1px solid ${theme.border}` }}>
                    <h4 style={{ fontWeight: 700 }}>Métricas</h4>
                    <ul style={{ marginTop: 8 }}>
                      <li>Funciones detectadas: <strong>{report.metrics.functions}</strong></li>
                      <li>Declaraciones var: <strong>{report.metrics.varDeclarations}</strong></li>
                      <li>Declaraciones let/const: <strong>{report.metrics.letConstDeclarations}</strong></li>
                      <li>Calls a console.*: <strong>{report.metrics.consoleCalls}</strong></li>
                      <li>Uso de eval: <strong>{report.metrics.evalCalls}</strong></li>
                      <li>Instrucciones debugger: <strong>{report.metrics.debuggerStatements}</strong></li>
                      <li>Líneas totales: <strong>{report.metrics.totalLines}</strong></li>
                      <li>Líneas de comentario: <strong>{report.metrics.commentLines}</strong></li>
                      <li>
                        Líneas largas (&gt;120): <strong>{report.metrics.longLines}</strong>
                      </li>
                    </ul>
                  </div>

                  <div style={{ padding: 12, borderRadius: 8, background: theme.panelAlt, border: `1px solid ${theme.border}` }}>
                    <h4 style={{ fontWeight: 700 }}>Comentarios buenos</h4>
                    <ul style={{ marginTop: 8 }}>
                      {report.good && report.good.length > 0 ? report.good.map((g, i) => <li key={i}>{g}</li>) : <li>No se detectaron aspectos positivos automáticos.</li>}
                    </ul>

                    <h4 style={{ fontWeight: 700, marginTop: 10 }}>Mejoras sugeridas (priorizadas)</h4>
                    <ol style={{ marginTop: 8 }}>
                      {report.improve && report.improve.length > 0 ? report.improve.map((s, i) => <li key={i} style={{ color: "#7f1d1d" }}>{s}</li>) : <li>No se identificaron problemas críticos.</li>}
                    </ol>

                    <div style={{ marginTop: 10, fontSize: 13 }}>
                      <strong>Pasos siguientes recomendados:</strong>
                      <ol style={{ marginTop: 6 }}>
                        <li>Crear issues para cada TODO/FIXME detectado y priorizarlos.</li>
                        <li>Refactorizar funciones con muchas ramas o líneas largas.</li>
                        <li>Integrar ESLint con reglas mínimas (no-unused-vars, no-undef, eqeqeq) en CI.</li>
                        <li>Agregar pruebas unitarias para funciones críticas y medir cobertura.</li>
                      </ol>
                    </div>
                  </div>
                </div>
              )}
            </section>
          )}
        </main>

        <footer style={{ marginTop: 24, fontSize: 13, color: theme.text, opacity: 0.85, textAlign: "center" }}>
          SoftGuard · Hecho con ❤️ — demo educativa. Para integración profesional, añade ESLint/CI y reglas del equipo.
        </footer>
      </div>
    </div>
  );
}
