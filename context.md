# ESPECIFICACIÓN DE DISEÑO Y DESARROLLO DE INTERFAZ DE USUARIO (UI/UX)
## Proyecto: Smart Analytics — Sistema de Monitoreo Hídrico y Reutilización de Efluentes

---

## 1. CONTEXTO GENERAL Y OBJETIVO DEL SISTEMA
El sistema **Smart Analytics** es una plataforma web en tiempo real para la gestión inteligente del agua en la UNIAJC Sede Sur. 
El proyecto contempla dos alcances principales:
1. **Prototipo Físico (PTAP):** Monitoreo directo en tiempo real de una Planta de Tratamiento de Agua Potable maquetada a escala (medición de niveles de tanque y caudales con microcontrolador ESP32).
2. **Sistema Integral Escalado (PTAR + Riego):** Gestión completa de economía circular hídrica que incluye el monitoreo de un nuevo **filtro adicional terciario en la PTAR** para reutilizar aguas servidas en un sistema de **riego perimetral nocturno de 6 cañones**.

La interfaz debe desarrollarse bajo los principios de **Diseño Centrado en el Usuario (DCU)**, adaptando la visualización y las acciones disponibles según el **rol del usuario autenticado**: **Operario** (Táctico/Operativo) o **Analista** (Estratégico/Analítico).

---

## 2. GUÍA DE ESTILO Y DIRECCIÓN DE ARTE (DESIGN SYSTEM)

### 2.1. Estética y Enfoque Visual
* **Estilo:** Enterprise B2B Dashboard, sobrio, profesional, minimalista y de alta densidad de información estructurada.
* **Tono:** Técnico e industrial. **Sin colores estridentes**, degradados infantiles o efectos 3D brillantes.
* **Componentes:** Basados en tarjetas (*Cards*) modulares con bordes finos, separadores sutiles, sombras mínimas y esquinas suavemente redondeadas (`border-radius: 6px` a `8px`).

### 2.2. Paleta de Colores (Restricción Estricta)
* **Fondo Principal App:** `#F8F9FA` (Off-White / Gris muy claro).
* **Fondo Tarjetas / Modales:** `#FFFFFF` (Blanco puro).
* **Bordes / Separadores:** `#CED4DA` / `#E0E0E0` (Gris claro de estructura).
* **Texto Primario:** `#1D2D44` (Gris oscuro / Azul noche profundo).
* **Texto Secundario / Etiquetas:** `#495057` / `#6C757D` (Gris medio).
* **Color Primario Corporativo:** `#0B2545` (Deep Navy Blue).
* **Color Secundario / Acentos:** `#134074` (Slate Blue) y `#0077B6` (Accent Blue).
* **Acento para Agua Tratada / Reuso (PTAR):** `#2E7D32` (Muted Forest Green - Uso exclusivo para estado de agua reutilizada y ahorro).
* **Estados / Alertas:** 
  * Normal/Activo: `#2E7D32` (Verde sobrio)
  * Advertencia/Standby: `#E65100` (Naranja opaco)
  * Crítico/Fuga: `#C62828` (Rojo industrial)

### 2.3. Tipografía y Jerarquía
* **Fuente Principal:** `Poppins`, `sans-serif` (Google Fonts).
* **Jerarquía:**
  * Métricas Numéricas / KPIs: `Font-weight: 700`, tamaños grandes (`2rem` - `2.5rem`) con alineación matemática precisa.
  * Títulos de Tarjetas: `Font-weight: 600`, `1rem`, Mayúsculas/Sombra ligera o fondo tintado.
  * Texto de Cuerpo y Gráficos: `Font-weight: 400`, `0.875rem`.

---

## 3. ARQUITECTURA DE INTERFAZ Y VISTAS SEGÚN EL ROL (DCU)

La interfaz debe contar con un selector superior o mecanismo de autenticación que altere dinámicamente los componentes y dashboards visibles.

### 3.1. Header y Navegación General (Común para ambos roles)
* **Izquierda:** Logo de "Smart Analytics" + Subtítulo "UNIAJC - Gestión Hídrica".
* **Centro / Selector de Rol:** Badge / Pill interactiva para cambiar entre:
  * `[ ROL ACTIVO: OPERARIO ]`
  * `[ ROL ACTIVO: ANALISTA ]`
* **Derecha:**
  * Indicador de Estado IoT: Dot verde parpadeante `ONLINE - ESP32 Connected` (Latencia < 2s).
  * Icono de Notificaciones / Alertas.
  * Perfil de Usuario con foto/iniciales.

---

### 3.2. VISTA 1: PERFIL OPERARIO (Monitoreo Táctico y Control PTAP)
* **Enfoque UX:** Lectura limpia, directa y sin sobrecarga cognitiva. Enfocado en la maquetación física de la PTAP y acciones inmediatas de control.

#### Componentes Requeridos en Pantalla:
1. **Widget de Nivel de Tanque PTAP (Prototipo Físico):**
   * Indicador visual de barra vertical o cilindro graduado mostrando porcentaje de capacidad (ej: `78%`).
   * Desglose numérico en litros: `24,960 L` actuales de `32,000 L` de capacidad máxima.
   * Tag de estado: `Llenado Automático Activo`.
2. **Widget de Caudal y Flujo (Efecto Hall):**
   * Dial o medidor digital destacado mostrando el Caudal Instantáneo en Tiempo Real (ej: `113.5 L/min`).
   * Gráfico de línea simple (*Sparkline*) mostrando la estabilidad del caudal en los últimos 30 minutos.
   * Volumen diario acumulado procesado por la PTAP.
3. **Panel de Control y Actuadores directos:**
   * Switches / Toggles operativos:
     * `BOMBA PRINCIPAL PTAP` [Toggle: ON/OFF - Verde]
     * `SISTEMA DE LLENADO AUTOMÁTICO` [Toggle: ACTIVO - Azul]
     * `PARADA DE EMERGENCIA` [Botón destacado de confirmación]
4. **Banner de Estado y Alertas Operativas:**
   * Lista de notificaciones del sistema en orden cronológico (ej: *"Tanque N.° 1 alcanzó el 80% - Bomba desacelerada"*, *"Conexión Wi-Fi reestablecida con ESP32"*).

> **Restricción Operario:** NO debe mostrar gráficos financieros, ROI, ni datos complejos de la PTAR/Riego perimetral.

---

### 3.3. VISTA 2: PERFIL ANALISTA (Analítica Avanzada, PTAR y Riego)
* **Enfoque UX:** Alta densidad de información, tableros consolidados, auditoría de la PTAR con filtro terciario y programación del riego automatizado.

#### Componentes Requeridos en Pantalla:
1. **Strip de KPIs Ejecutivos (4 Tarjetas Superiores):**
   * **Tarjeta 1 - IANC:** Ícono + Número `12.4%` (Índice de Agua No Contabilizada / Pérdidas por fugas). Flecha verde indicando reducción.
   * **Tarjeta 2 - EAR:** Ícono + Número `88.5%` (Eficiencia de Aplicación de Riego Nocturno).
   * **Tarjeta 3 - Ahorro Monetario:** `$190,230 COP/mes` (Ahorro energético proyectado por optimización de bombeo).
   * **Tarjeta 4 - Agua Reutilizada PTAR:** `13,000 L/día` (Volumen de efluente servido sustituido para riego).
2. **Módulo PTAR & Filtro Adicional Terciario (Efluentes y Reuso):**
   * Diagrama modular de estado mostrando el flujo del proceso: `PTAR Existente` $\rightarrow$ `Filtro Terciario (Grava + Arena + Carbón Activado)` $\rightarrow$ `Tanque de Reuso`.
   * Gráfico comparativo de líneas: Entrada de Aguas Servidas vs. Salida de Agua Filtrada para Riego ($L/h$).
   * Indicador de saturación o estado del filtro adicional.
3. **Controlador de Riego Perimetral Automatizado (6 Zonas):**
   * Grid con 6 tarjetas representando los Cañones de Riego Perimetrales (Zona 1 a Zona 6).
   * Estado de cada cañón: `Programado (02:00 AM)` o `Inactivo`.
   * Lectura de Sonda de Humedad del Suelo (`% Humedad actual`).
   * Botón de anulación manual de riego por zona.
4. **Panel de Analítica Histórica y Exportación:**
   * Gráfico de área/barras apiladas comparando el consumo de agua potable de aljibes vs. el volumen de agua residual reutilizada.
   * Botón visible de acción: `[ EXPORTAR DATOS CRUDOS (CSV / EXCEL / PDF) ]`.

---

## 4. REGLAS DE NEGOCIO Y RESTRICCIONES DE DATOS (MANDATORIO)

### 4.1. Variables PERMITIDAS en Pantalla
El agente desarrollador **DEBE LIMITARSE ESTRICTAMENTE** a las siguientes variables físicas e indicadores propuestos en la ingeniería del proyecto:
* Niveles de agua en tanques (Porcentaje `%` y Volume `$L$`).
* Caudales y Flujos de agua ($L/min$, $L/h$, Litros diarios).
* Variables de automatización (Estado de bombas, switches de electroválvulas, humedad de suelo `%`).
* Indicadores matemáticos: **IANC** (%), **EAR** (%) y **ROI / Ahorro Monetario** ($ COP).

### 4.2. Variables PROHIBIDAS (Exclusión Explicita)
**NO INCLUIR BAJO NINGUNA CIRCUNSTANCIA** los siguientes parámetros (no forman parte del alcance del hardware implementado):
* ❌ pH del agua.
* ❌ Turbidez (NTU).
* ❌ Calidad del agua o cloro residual.
* ❌ Demanda Bioquímica de Oxígeno (DBO / DQO).
* ❌ Medidores de sólidos disueltos (TDS).

---

## 5. REQUERIMIENTOS TÉCNICOS DE FRONTEND
* **Framework sugerido:** React / Next.js / Tailwind CSS o Vue.js con Shadcn UI / Tremor UI / Lucide Icons.
* **Tipografía:** Importar Google Font `Poppins` (`weights: 400, 500, 600, 700`).
* **Librería de Gráficos:** Recharts, Chart.js o ApexCharts configurados con la paleta de colores oficial.
* **Diseño Responsive:** Adaptable a monitores de escritorio de alta resolución (`1920x1080`), tablets industriales y pantallas de maquetas.
* **Estado en Tiempo Real:** Simular o conectar recepción de datos vía WebSockets / Firebase Realtime Database con intervalos de actualización de 1 a 2 segundos.