# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Operario:** Perfil táctico y operativo. Supervisa el estado físico en tiempo real de la PTAP (Planta de Tratamiento de Agua Potable), actuadores (bombas, válvulas) y gestiona alertas inmediatas.
- **Analista:** Perfil estratégico y analítico. Monitorea indicadores de alto nivel, eficiencia del sistema integral (PTAR + Riego perimetral) y el impacto financiero/ambiental de la reutilización de efluentes.

## Product Purpose
Plataforma de gestión hídrica y economía circular para la UNIAJC Sede Sur. Permite monitorear una PTAP a escala y gestionar el reuso de aguas servidas (a través de un filtro terciario en la PTAR) para riego perimetral automatizado, buscando optimizar recursos y reducir el consumo hídrico de aljibes subterráneos.

## Positioning
Integra telemetría física en tiempo real (mediante hardware ESP32) enfocada estrictamente en volúmenes, caudales y estados electromecánicos, conectando la operación táctica directa con el impacto económico y la eficiencia hídrica general (IANC, EAR).

## Operating Context
El sistema opera en un entorno industrial e institucional, diferenciando la operación de planta (visualización rápida de niveles, alertas críticas, encendido/apagado manual de bombas) de la planificación a largo plazo (programación nocturna de riego, reportes semestrales y auditoría de efluentes).

## Capabilities and Constraints
- **Variables Permitidas:** Niveles de agua (%, L), Caudales y Flujos (L/min, L/h, L/día), Estado de automatización (switches de bombas, válvulas, % humedad del suelo), Indicadores clave (IANC, EAR, Ahorro/ROI en COP).
- **Variables Estrictamente Prohibidas:** Exclusión total de métricas de calidad de agua (pH, Turbidez NTU, DBO/DQO, TDS, Cloro residual). El sistema asume que esto está fuera del alcance de los sensores.
- **Técnicas:** SPA frontend construida con React (Vite) y Tailwind CSS. Utiliza Zustand para estado de UI y datos mock (listos para integración con Firebase Realtime Database).

## Brand Commitments
- **Nombre:** Smart Analytics
- **Dirección Visual:** Enterprise B2B Dashboard. Diseño sobrio, técnico, minimalista y de alta densidad de información. 
- **Restricciones de Interfaz:** Prohibidos los diseños genéricos, colores estridentes, degradados, bordes excesivamente redondeados (`> 8px`), íconos redundantes o tags sin utilidad real. La interfaz debe usar terminología sencilla y directa.
- **Paleta Estricta:** Fondos grises claros (`#F8F9FA`, `#FFFFFF`), texto primario marino/oscuro (`#1D2D44`), colores corporativos (`#0B2545`, `#134074`, `#0077B6`) y verde apagado (`#2E7D32`) exclusivo para estados normales, agua tratada o ahorro.

## Evidence on Hand
- Especificaciones de arquitectura del prototipo PTAP y el sistema PTAR + Riego descritas en `context.md`.
- Funcionalidad existente con estado de UI simulado y componentes modulares ya implementados en código bajo la estética requerida.

## Product Principles
1. **Separación de Responsabilidades Visuales:** Mostrar al usuario únicamente la información crítica para su rol, evitando la sobrecarga cognitiva (ej. el Operario no debe ver ROI; el Analista no tiene controles de emergencia manuales).
2. **Representación Fiel del Entorno Físico:** Los componentes UI deben reflejar de manera lógica el estado electromecánico o los flujos hídricos de la planta (ej. gráficos de paso a paso para el filtro terciario).
3. **Rigor Cuantitativo:** Rechazar métricas no especificadas en la ingeniería del proyecto, ciñéndose de manera estricta al monitoreo volumétrico e hídrico sin inventar datos ajenos al alcance físico.
