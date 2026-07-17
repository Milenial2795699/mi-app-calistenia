/* Lógica de la Aplicación - Calistenia Pro */

// Base de Datos de Ejercicios
const EXERCISES_DB = {
    "pushups": {
        name: "Flexiones de Brazos",
        muscle: "Pecho y Tríceps",
        level: "Principiante",
        desc: "El ejercicio fundamental de empuje horizontal para desarrollar fuerza en pecho, hombros y tríceps.",
        steps: [
            "Colócate en posición de plancha alta, con las manos a la altura de los hombros.",
            "Mantén el core y los glúteos activos para formar una línea recta desde la cabeza a los talones.",
            "Baja controladamente doblando los codos hacia atrás (en un ángulo de 45 grados) hasta rozar el suelo con el pecho.",
            "Empuja con fuerza el suelo para volver a la posición inicial extendiendo los brazos por completo."
        ],
        mistakes: [
            "Dejar caer la cadera hacia el suelo (falta de activación del core).",
            "Abrir los codos demasiado hacia los lados (estresa los hombros).",
            "No realizar el rango completo de movimiento."
        ]
    },
    "inverted_rows": {
        name: "Remos Invertidos",
        muscle: "Espalda y Bíceps",
        level: "Principiante",
        desc: "Excelente ejercicio de tracción para fortalecer la espalda alta y preparar el cuerpo para las dominadas.",
        steps: [
            "Colócate debajo de una barra baja o mesa sólida.",
            "Sujeta la barra con un agarre prono un poco más ancho que tus hombros y estira el cuerpo.",
            "Manteniendo el cuerpo rígido, tira del pecho hacia la barra contrayendo los omóplatos.",
            "Desciende de forma controlada hasta estirar los brazos completamente."
        ],
        mistakes: [
            "Doblar la cadera o dejar caer los glúteos.",
            "Encoger los hombros hacia las orejas durante la tracción.",
            "Dar tirones en lugar de hacer un movimiento controlado."
        ]
    },
    "squats": {
        name: "Sentadillas libres",
        muscle: "Piernas",
        level: "Principiante",
        desc: "Movimiento básico para construir fuerza y masa muscular en cuádriceps, glúteos e isquiotibiales.",
        steps: [
            "Párate con los pies separados al ancho de los hombros y las puntas ligeramente hacia afuera.",
            "Inicia el movimiento empujando la cadera hacia atrás como si fueras a sentarte en una silla.",
            "Baja manteniendo la espalda recta hasta que los muslos estén paralelos al suelo (o más abajo si la movilidad lo permite).",
            "Empuja con los talones para regresar a la posición vertical apretando los glúteos al subir."
        ],
        mistakes: [
            "Elevar los talones del suelo al bajar.",
            "Permitir que las rodillas colapsen hacia adentro (valgo de rodilla).",
            "Arquear la espalda lumbar excesivamente."
        ]
    },
    "plank": {
        name: "Plancha Abdominal",
        muscle: "Core",
        level: "Principiante",
        desc: "Ejercicio isométrico para desarrollar estabilidad en el núcleo del cuerpo (recto abdominal, oblicuos y lumbares).",
        steps: [
            "Apóyate sobre tus antebrazos y las puntas de tus pies en el suelo.",
            "Los codos deben estar directamente debajo de los hombros.",
            "Empuja activamente el suelo con tus antebrazos, redondeando ligeramente la espalda alta (protoacción escapular).",
            "Mantén la pelvis en retroversión (apretando glúteos y abdomen) sosteniendo la posición rígida."
        ],
        mistakes: [
            "Dejar caer la cadera hacia el suelo.",
            "Mirar hacia adelante (estresa el cuello; la mirada debe ir hacia el suelo).",
            "Contener la respiración durante el ejercicio."
        ]
    },
    "pullups": {
        name: "Dominadas en Barra",
        muscle: "Espalda y Bíceps",
        level: "Intermedio",
        desc: "El rey de los ejercicios de tracción corporal. Desarrolla una espalda ancha y fuerte.",
        steps: [
            "Cuélgate de una barra alta con un agarre prono (palmas hacia adelante) un poco más ancho que los hombros.",
            "Mantén los brazos estirados y activa las escápulas (tira de los hombros hacia abajo).",
            "Tira del cuerpo hacia arriba guiando los codos hacia tus costados hasta que la barbilla pase la barra.",
            "Desciende de forma controlada hasta volver a la posición de colgado pasivo."
        ],
        mistakes: [
            "Usar el impulso de las piernas (kipping) en lugar de la fuerza de la espalda.",
            "No bloquear los codos abajo (rango incompleto).",
            "Adelantar los hombros en la parte superior del movimiento."
        ]
    },
    "dips": {
        name: "Fondos en Paralelas",
        muscle: "Pecho y Tríceps",
        level: "Intermedio",
        desc: "Ejercicio clásico en barras paralelas enfocado en el desarrollo de la parte baja del pecho y los tríceps.",
        steps: [
            "Sopórtate sobre las barras paralelas con los brazos completamente bloqueados.",
            "Baja doblando los codos hacia atrás inclinando ligeramente el torso hacia adelante.",
            "Desciende hasta que tus hombros queden ligeramente por debajo de tus codos (aproximadamente 90 grados).",
            "Empuja con fuerza controlada hasta volver a bloquear los brazos arriba."
        ],
        mistakes: [
            "Bajar demasiado rápido (peligroso para la articulación del hombro).",
            "Cerrar el pecho en lugar de mantener la escápula activa.",
            "Realizar un rango de movimiento muy corto."
        ]
    },
    "decline_pushups": {
        name: "Flexiones Declinadas",
        muscle: "Pecho superior y Hombros",
        level: "Intermedio",
        desc: "Variación avanzada de flexión donde los pies están elevados, redirigiendo el esfuerzo al pecho superior y hombros.",
        steps: [
            "Coloca los pies sobre un banco, silla o peldaño y las manos en el suelo.",
            "Adopta la postura rígida de flexión tradicional.",
            "Baja con control llevando el pecho hacia el suelo.",
            "Empuja para volver a la posición inicial bloqueando los brazos."
        ],
        mistakes: [
            "Hiper-extender la zona lumbar por falta de fuerza en el abdomen.",
            "Colocar los codos en un ángulo de 90 grados con el cuerpo."
        ]
    },
    "hanging_knee_raises": {
        name: "Elevaciones de Rodillas Colgado",
        muscle: "Core e Flexores",
        level: "Intermedio",
        desc: "Excelente ejercicio de core en barra que ejercita intensamente el recto abdominal inferior.",
        steps: [
            "Cuélgate de la barra con los brazos estirados de forma activa.",
            "Manteniendo las piernas juntas, dobla las rodillas e impúlsalas hacia el pecho controladamente.",
            "Evita balancearte. Contrae el abdomen en la parte superior del movimiento.",
            "Baja las piernas lentamente regresando a la posición inicial."
        ],
        mistakes: [
            "Balancear el cuerpo usando el impulso.",
            "Dejar caer las rodillas rápidamente sin controlar el descenso."
        ]
    },
    "jumping_lunges": {
        name: "Zancadas Explosivas",
        muscle: "Piernas (Explosivo)",
        level: "Intermedio",
        desc: "Ejercicio pliométrico de piernas que desarrolla potencia y resistencia cardiovascular.",
        steps: [
            "Párate derecho y da un paso adelante flexionando ambas rodillas a 90 grados en una zancada.",
            "Empuja explosivamente el suelo saltando en el aire.",
            "Alterna la posición de las piernas en el aire para caer con el pie contrario al frente.",
            "Amortigua la caída e inmediatamente baja al siguiente movimiento."
        ],
        mistakes: [
            "Dejar que la rodilla trasera golpee el suelo de manera brusca.",
            "Inclinarse excesivamente hacia adelante perdiendo el equilibrio."
        ]
    },
    "muscleups": {
        name: "Muscle-up",
        muscle: "Espalda, Pecho y Tríceps",
        level: "Avanzado",
        desc: "El ejercicio insignia de la calistenia que combina una dominada explosiva con una transición y un fondo en barra.",
        steps: [
            "Cuélgate de la barra con agarre prono con las muñecas ligeramente por encima de la barra (agarre falso o semi-falso).",
            "Realiza una tracción explosiva tirando de la barra hacia tu cadera, no hacia el pecho.",
            "Cuando tu pecho esté por encima de la barra, rota los codos rápidamente hacia arriba e inclina el torso adelante.",
            "Empuja en un fondo de barra recta hasta bloquear los brazos completamente."
        ],
        mistakes: [
            "Subir un brazo primero (puede causar lesiones graves en hombros/codos).",
            "No realizar una dominada lo suficientemente explosiva.",
            "Hacer kipping descontrolado sin la técnica básica."
        ]
    },
    "handstand_pushups": {
        name: "Flexiones haciendo el Pino (Pared)",
        muscle: "Hombros y Tríceps",
        level: "Avanzado",
        desc: "Ejercicio avanzado para hombros. Requiere un gran control y fuerza de empuje vertical.",
        steps: [
            "Ponte de manos (pino) apoyando los talones contra la pared, con los brazos rectos.",
            "Inicia el descenso doblando los codos hacia atrás en diagonal (formando un trípode con tu cabeza y manos).",
            "Baja hasta rozar la cabeza en el suelo de forma controlada.",
            "Empuja con potencia hacia arriba hasta bloquear los codos de nuevo."
        ],
        mistakes: [
            "Abrir los codos hacia afuera en un ángulo peligroso para el hombro.",
            "Curvar en exceso la espalda baja separando demasiado la cadera de la pared."
        ]
    },
    "pistol_squats": {
        name: "Pistol Squat (Sentadilla a una pierna)",
        muscle: "Piernas (Fuerza unilateral)",
        level: "Avanzado",
        desc: "Sentadilla profunda ejecutada sobre una sola pierna. Requiere una combinación brutal de fuerza, balance y movilidad.",
        steps: [
            "Párate derecho sobre una pierna, extendiendo la otra pierna recta hacia el frente.",
            "Extiende tus brazos hacia adelante para ayudar al equilibrio.",
            "Baja la cadera hacia atrás y abajo controladamente en una sentadilla profunda, manteniendo la otra pierna en el aire.",
            "Empuja el suelo con fuerza desde el talón de apoyo para regresar a la posición inicial."
        ],
        mistakes: [
            "Dejar caer el peso en el metatarso y levantar el talón del pie de apoyo.",
            "Permitir que la rodilla activa colapse hacia adentro.",
            "Arredondear de forma excesiva la columna lumbar."
        ]
    }
};

// Base de Datos de Rutinas
const ROUTINES_DB = [
    {
        id: "principiante_cuerpo_completo",
        name: "Cuerpo Completo (Fuerza Básica)",
        level: "principiante",
        duration: "35 min",
        desc: "Ideal para construir una base sólida de fuerza corporal y movilidad articular.",
        exercises: [
            { id: "pushups", sets: 3, reps: "8-12", rest: 45 },
            { id: "inverted_rows", sets: 3, reps: "8-10", rest: 45 },
            { id: "squats", sets: 3, reps: "15", rest: 45 },
            { id: "plank", sets: 3, reps: "30s", rest: 45 }
        ]
    },
    {
        id: "intermedio_empuje_traccion",
        name: "Acondicionamiento Superior",
        level: "intermedio",
        duration: "45 min",
        desc: "Enfocado en movimientos multiplanares para hipertrofia y resistencia en torso.",
        exercises: [
            { id: "pullups", sets: 4, reps: "6-8", rest: 60 },
            { id: "dips", sets: 4, reps: "8-12", rest: 60 },
            { id: "decline_pushups", sets: 3, reps: "10-12", rest: 45 },
            { id: "hanging_knee_raises", sets: 3, reps: "10", rest: 45 },
            { id: "jumping_lunges", sets: 3, reps: "12 (p/p)", rest: 60 }
        ]
    },
    {
        id: "avanzado_potencia",
        name: "Poder y Habilidad Calisténica",
        level: "avanzado",
        duration: "50 min",
        desc: "Rutina intensiva que desafía tu fuerza explosiva y balance unilateral.",
        exercises: [
            { id: "muscleups", sets: 3, reps: "3-5", rest: 90 },
            { id: "handstand_pushups", sets: 3, reps: "5-8", rest: 90 },
            { id: "pistol_squats", sets: 3, reps: "6 (p/p)", rest: 60 },
            { id: "hanging_knee_raises", sets: 3, reps: "12", rest: 45 } // Reusado con más reps
        ]
    }
];

// Instancia de la Aplicación
class CalisthenicsApp {
    constructor() {
        this.currentScreen = 'home';
        this.userStats = {
            streak: 0,
            completedWorkouts: 0,
            minutes: 0,
            lastWorkoutDate: null
        };
        
        // Estado del entrenamiento activo
        this.activeWorkout = null;
        this.restTimer = {
            secondsRemaining: 0,
            totalSeconds: 45,
            interval: null,
            isPaused: false
        };

        this.init();
    }

    init() {
        this.loadUserStats();
        this.renderStats();
        this.renderRoutines();
        this.renderExercises();
        this.renderHistory();
        
        // Configurar escuchas de eventos locales
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Registrar scroll o gestos si fuera necesario
    }

    // --- MANEJO DE ESTADO LOCAL ---
    loadUserStats() {
        const cached = localStorage.getItem('calistenia_user_stats');
        if (cached) {
            this.userStats = JSON.parse(cached);
        } else {
            this.saveUserStats();
        }
        
        // Validar racha de días activos
        this.validateStreak();
    }

    saveUserStats() {
        localStorage.setItem('calistenia_user_stats', JSON.stringify(this.userStats));
    }

    validateStreak() {
        if (!this.userStats.lastWorkoutDate) return;
        
        const lastDate = new Date(this.userStats.lastWorkoutDate);
        const today = new Date();
        
        // Reiniciar las horas para comparar días
        lastDate.setHours(0,0,0,0);
        today.setHours(0,0,0,0);
        
        const diffTime = Math.abs(today - lastDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays > 1) {
            // Se perdió la constancia diaria, reiniciar racha
            this.userStats.streak = 0;
            this.saveUserStats();
        }
    }

    // --- RENDERIZADO DE VISTAS ---
    switchScreen(screenId, navElement = null) {
        // Quitar clases activas
        document.querySelectorAll('.app-screen').forEach(s => s.classList.remove('active'));
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        
        // Activar pantalla seleccionada
        const targetScreen = document.getElementById(`screen-${screenId}`);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.currentScreen = screenId;
        }

        // Resaltar barra de navegación inferior
        if (navElement) {
            navElement.classList.add('active');
        } else {
            const items = document.querySelectorAll('.nav-item');
            if (screenId === 'home') items[0].classList.add('active');
            if (screenId === 'routines') items[1].classList.add('active');
            if (screenId === 'exercises') items[2].classList.add('active');
            if (screenId === 'history') items[3].classList.add('active');
        }
        
        // Recargar información en la pantalla destino
        if (screenId === 'home') {
            this.renderStats();
        } else if (screenId === 'history') {
            this.renderHistory();
        }
    }

    renderStats() {
        document.getElementById('streak-count').textContent = this.userStats.streak;
        document.getElementById('stats-workouts').textContent = this.userStats.completedWorkouts;
        document.getElementById('stats-minutes').textContent = this.userStats.minutes;
        
        // Progreso de pestaña historial
        const streakEl = document.getElementById('summary-streak');
        const totalEl = document.getElementById('summary-total');
        if (streakEl) streakEl.textContent = this.userStats.streak;
        if (totalEl) totalEl.textContent = this.userStats.completedWorkouts;
    }

    renderRoutines() {
        const container = document.getElementById('routines-container');
        container.innerHTML = '';
        
        ROUTINES_DB.forEach(routine => {
            const levelClass = `level-${routine.level}`;
            const firstThreeExercises = routine.exercises
                .slice(0, 3)
                .map(item => EXERCISES_DB[item.id]?.name || item.id)
                .join(', ');
                
            const card = document.createElement('div');
            card.className = 'routine-card';
            card.innerHTML = `
                <div class="routine-header">
                    <span class="routine-level ${levelClass}">${routine.level}</span>
                    <span class="routine-time">⏱️ ${routine.duration}</span>
                </div>
                <h3 class="routine-name">${routine.name}</h3>
                <p style="font-size: 13px; color: var(--text-secondary); line-height: 1.4;">${routine.desc}</p>
                <div class="routine-exercise-preview">
                    <strong>Contiene:</strong> ${firstThreeExercises}...
                </div>
                <button class="btn btn-secondary" style="margin-top: 8px;" onclick="app.startWorkout('${routine.id}')">Iniciar Rutina</button>
            `;
            container.appendChild(card);
        });
    }

    filterRoutines(level) {
        // Efecto visual en pestañas de filtro
        const tabs = document.querySelectorAll('#screen-routines .tab-btn');
        tabs.forEach(tab => {
            const isMatch = tab.textContent.toLowerCase() === level || (level === 'all' && tab.textContent.toLowerCase() === 'todos');
            tab.classList.toggle('active', isMatch);
        });

        // Filtrar tarjetas
        const cards = document.querySelectorAll('.routine-card');
        ROUTINES_DB.forEach((routine, idx) => {
            if (cards[idx]) {
                if (level === 'all' || routine.level === level) {
                    cards[idx].style.display = 'flex';
                } else {
                    cards[idx].style.display = 'none';
                }
            }
        });
    }

    renderExercises() {
        const container = document.getElementById('exercises-container');
        container.innerHTML = '';
        
        Object.keys(EXERCISES_DB).forEach(id => {
            const ex = EXERCISES_DB[id];
            const card = document.createElement('div');
            card.className = 'exercise-card';
            card.onclick = () => this.showExerciseDetails(id);
            card.innerHTML = `
                <div class="ex-details">
                    <span class="ex-name">${ex.name}</span>
                    <div class="ex-meta">
                        <span class="ex-muscle">${ex.muscle}</span>
                        <span>•</span>
                        <span>${ex.level}</span>
                    </div>
                </div>
                <svg class="ex-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
            `;
            container.appendChild(card);
        });
    }

    searchExercises(query) {
        const normalized = query.toLowerCase().trim();
        const cards = document.querySelectorAll('.exercise-card');
        
        Object.keys(EXERCISES_DB).forEach((id, idx) => {
            const ex = EXERCISES_DB[id];
            if (cards[idx]) {
                if (ex.name.toLowerCase().includes(normalized) || ex.muscle.toLowerCase().includes(normalized) || ex.level.toLowerCase().includes(normalized)) {
                    cards[idx].style.display = 'flex';
                } else {
                    cards[idx].style.display = 'none';
                }
            }
        });
    }

    renderHistory() {
        const container = document.getElementById('history-container');
        container.innerHTML = '';
        
        const history = JSON.parse(localStorage.getItem('calistenia_history') || '[]');
        
        if (history.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    <p>No tienes entrenamientos registrados aún. ¡Completa tu primera rutina hoy!</p>
                </div>
            `;
            return;
        }

        // Ordenar del más reciente al más antiguo
        history.slice().reverse().forEach(log => {
            const card = document.createElement('div');
            card.className = 'history-card';
            card.innerHTML = `
                <div class="history-info">
                    <h4>${log.routineName}</h4>
                    <p>⏱️ ${log.duration} min • ${log.level}</p>
                </div>
                <span class="history-time">${log.date}</span>
            `;
            container.appendChild(card);
        });
    }

    // --- DETALLE DE EJERCICIO EN SLIDE-UP DRAWER ---
    showExerciseDetails(exerciseId) {
        const ex = EXERCISES_DB[exerciseId];
        if (!ex) return;
        
        document.getElementById('drawer-muscle').textContent = ex.muscle;
        document.getElementById('drawer-title').textContent = ex.name;
        document.getElementById('drawer-level').textContent = ex.level;
        document.getElementById('drawer-description').textContent = ex.desc;
        
        const stepsContainer = document.getElementById('drawer-steps');
        stepsContainer.innerHTML = '';
        ex.steps.forEach(step => {
            const li = document.createElement('li');
            li.textContent = step;
            stepsContainer.appendChild(li);
        });

        const mistakesContainer = document.getElementById('drawer-mistakes');
        mistakesContainer.innerHTML = '';
        ex.mistakes.forEach(mistake => {
            const li = document.createElement('li');
            li.textContent = mistake;
            mistakesContainer.appendChild(li);
        });

        const overlay = document.getElementById('exercise-drawer-overlay');
        overlay.classList.add('active');
    }

    closeExerciseDrawer() {
        const overlay = document.getElementById('exercise-drawer-overlay');
        overlay.classList.remove('active');
    }

    // --- FLUJO DE ENTRENAMIENTO ACTIVO ---
    startRecommendedWorkout() {
        // Enlazar al primer entrenamiento principiante
        this.startWorkout('principiante_cuerpo_completo');
    }

    startWorkout(routineId) {
        const routine = ROUTINES_DB.find(r => r.id === routineId);
        if (!routine) return;

        // Limpiar temporizadores previos si existen
        this.clearRestTimer();

        // Inicializar objeto de sesión activa
        this.activeWorkout = {
            routine: routine,
            currentExerciseIndex: 0,
            currentSetIndex: 0,
            setsStatus: [], // Booleans de series completadas para el ejercicio actual
            startTime: Date.now(),
            stepsHistory: [], // Para permitir volver atrás entre pantallas/series
        };

        // Mostrar pantalla de entrenamiento activo
        const screen = document.getElementById('screen-workout-active');
        screen.classList.add('active');
        
        this.setupActiveExercise();
    }

    setupActiveExercise() {
        const w = this.activeWorkout;
        const currentExerciseConfig = w.routine.exercises[w.currentExerciseIndex];
        const exDetail = EXERCISES_DB[currentExerciseConfig.id];

        // Actualizar barra de progreso superior
        const totalExercises = w.routine.exercises.length;
        const progressPercent = ((w.currentExerciseIndex) / totalExercises) * 100;
        document.getElementById('workout-progress').style.width = `${progressPercent}%`;
        document.getElementById('workout-progress-text').textContent = `Ejercicio ${w.currentExerciseIndex + 1} de ${totalExercises}`;

        // Mostrar paneles del estado de ejercicio
        document.getElementById('workout-exercise-state').classList.add('active');
        document.getElementById('workout-rest-state').classList.remove('active');

        // Configurar tarjeta de ejercicio
        document.getElementById('active-ex-name').textContent = exDetail.name;
        document.getElementById('active-ex-muscle').textContent = exDetail.muscle;
        document.getElementById('active-ex-desc').textContent = exDetail.desc;

        // Inicializar o restaurar series
        w.setsStatus = Array(currentExerciseConfig.sets).fill(false);

        // Renderizar casillas de verificación
        const setsContainer = document.getElementById('sets-container');
        setsContainer.innerHTML = '';
        
        for (let i = 0; i < currentExerciseConfig.sets; i++) {
            const row = document.createElement('div');
            row.className = 'set-row';
            row.id = `set-row-${i}`;
            row.onclick = () => this.toggleSet(i);
            row.innerHTML = `
                <span class="set-label">Serie ${i + 1}</span>
                <span class="set-target">${currentExerciseConfig.reps} reps</span>
                <div class="set-checkbox">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                </div>
            `;
            setsContainer.appendChild(row);
        }

        // Actualizar botones de pie
        document.getElementById('btn-prev-workout').style.display = w.currentExerciseIndex === 0 ? 'none' : 'block';
        document.getElementById('btn-next-workout').textContent = "Siguiente Ejercicio";
        document.getElementById('btn-next-workout').classList.add('btn-secondary');
        document.getElementById('btn-next-workout').classList.remove('btn-primary');
    }

    toggleSet(idx) {
        const w = this.activeWorkout;
        w.setsStatus[idx] = !w.setsStatus[idx];
        
        const row = document.getElementById(`set-row-${idx}`);
        if (row) {
            row.classList.toggle('completed', w.setsStatus[idx]);
        }

        // Retroalimentación háptica simulada
        if (w.setsStatus[idx]) {
            this.playTickSound();
        }

        // Comprobar si todas las series del ejercicio actual están hechas
        const allDone = w.setsStatus.every(status => status === true);
        const nextBtn = document.getElementById('btn-next-workout');
        
        if (allDone) {
            nextBtn.textContent = "Tomar Descanso";
            nextBtn.classList.remove('btn-secondary');
            nextBtn.classList.add('btn-primary');
        } else {
            nextBtn.textContent = "Siguiente Ejercicio";
            nextBtn.classList.add('btn-secondary');
            nextBtn.classList.remove('btn-primary');
        }
    }

    nextWorkoutStep() {
        const w = this.activeWorkout;
        const currentExerciseConfig = w.routine.exercises[w.currentExerciseIndex];
        const allSetsCompleted = w.setsStatus.every(status => status === true);

        // Si completó series, forzar/recomendar descanso primero
        const isCurrentlyInExercisePanel = document.getElementById('workout-exercise-state').classList.contains('active');
        
        if (isCurrentlyInExercisePanel && allSetsCompleted) {
            // Mostrar panel de descanso
            this.startRestPeriod(currentExerciseConfig.rest);
        } else {
            // Ir al siguiente ejercicio directamente
            this.advanceExercise();
        }
    }

    prevWorkoutStep() {
        const w = this.activeWorkout;
        if (w.currentExerciseIndex > 0) {
            this.clearRestTimer();
            w.currentExerciseIndex--;
            this.setupActiveExercise();
        }
    }

    startRestPeriod(seconds) {
        // Mostrar panel de descanso
        document.getElementById('workout-exercise-state').classList.remove('active');
        document.getElementById('workout-rest-state').classList.add('active');

        // Configurar información de siguiente ejercicio preview
        const w = this.activeWorkout;
        const totalExercises = w.routine.exercises.length;
        
        if (w.currentExerciseIndex + 1 < totalExercises) {
            const nextExId = w.routine.exercises[w.currentExerciseIndex + 1].id;
            document.getElementById('next-ex-preview-name').textContent = EXERCISES_DB[nextExId]?.name || "";
        } else {
            document.getElementById('next-ex-preview-name').textContent = "¡Última serie, completando rutina!";
        }

        // Iniciar temporizador
        this.clearRestTimer();
        this.restTimer.totalSeconds = seconds;
        this.restTimer.secondsRemaining = seconds;
        this.restTimer.isPaused = false;
        
        document.getElementById('btn-next-workout').textContent = "Omitir Descanso";
        document.getElementById('btn-next-workout').classList.remove('btn-secondary');
        document.getElementById('btn-next-workout').classList.add('btn-primary');
        
        this.updateRestTimerUI();
        
        this.restTimer.interval = setInterval(() => {
            if (!this.restTimer.isPaused) {
                this.restTimer.secondsRemaining--;
                this.updateRestTimerUI();
                
                if (this.restTimer.secondsRemaining <= 0) {
                    this.playBellSound();
                    this.advanceExercise();
                }
            }
        }, 1000);
    }

    updateRestTimerUI() {
        const m = Math.floor(this.restTimer.secondsRemaining / 60);
        const s = this.restTimer.secondsRemaining % 60;
        document.getElementById('rest-timer-display').textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
        
        // Actualizar anillo SVG
        const progressRing = document.getElementById('timer-progress-ring');
        const circumference = 2 * Math.PI * 90; // r = 90 -> 565.48
        const percentRemaining = this.restTimer.secondsRemaining / this.restTimer.totalSeconds;
        const offset = circumference * (1 - percentRemaining);
        progressRing.style.strokeDashoffset = offset;
    }

    clearRestTimer() {
        if (this.restTimer.interval) {
            clearInterval(this.restTimer.interval);
            this.restTimer.interval = null;
        }
    }

    advanceExercise() {
        this.clearRestTimer();
        const w = this.activeWorkout;
        w.currentExerciseIndex++;

        if (w.currentExerciseIndex < w.routine.exercises.length) {
            this.setupActiveExercise();
        } else {
            this.finishWorkout();
        }
    }

    finishWorkout() {
        const w = this.activeWorkout;
        const durationMs = Date.now() - w.startTime;
        const durationMinutes = Math.max(1, Math.round(durationMs / 60000));
        
        // Guardar en el historial
        const today = new Date();
        const formattedDate = `${today.getDate().toString().padStart(2, '0')}/${(today.getMonth() + 1).toString().padStart(2, '0')}`;
        
        const newLog = {
            routineId: w.routine.id,
            routineName: w.routine.name,
            level: w.routine.level,
            duration: durationMinutes,
            date: formattedDate
        };

        const history = JSON.parse(localStorage.getItem('calistenia_history') || '[]');
        history.push(newLog);
        localStorage.setItem('calistenia_history', JSON.stringify(history));

        // Actualizar estadísticas del usuario
        this.userStats.completedWorkouts++;
        this.userStats.minutes += durationMinutes;
        
        // Manejar racha
        const yesterday = new Date();
        yesterday.setDate(today.getDate() - 1);
        yesterday.setHours(0,0,0,0);
        
        const lastDate = this.userStats.lastWorkoutDate ? new Date(this.userStats.lastWorkoutDate) : null;
        if (lastDate) lastDate.setHours(0,0,0,0);
        
        today.setHours(0,0,0,0);

        if (!lastDate) {
            // Primer entrenamiento
            this.userStats.streak = 1;
        } else if (lastDate.getTime() === yesterday.getTime()) {
            // Consecutivo (ayer entrenó)
            this.userStats.streak++;
        } else if (lastDate.getTime() !== today.getTime()) {
            // No entrenó ayer ni hoy, resetear y poner en 1
            this.userStats.streak = 1;
        }
        // Si entrenó hoy de nuevo, la racha se mantiene igual (ya entrenó hoy)

        this.userStats.lastWorkoutDate = Date.now();
        this.saveUserStats();
        this.renderStats();

        // Ocultar overlay
        document.getElementById('screen-workout-active').classList.remove('active');
        this.activeWorkout = null;

        // Mostrar pantalla de progreso / felicitaciones
        this.switchScreen('history');
        
        alert("¡Felicitaciones! Has completado el entrenamiento.");
    }

    confirmExitWorkout() {
        if (confirm("¿Estás seguro de que quieres abandonar el entrenamiento actual? Todo tu progreso de esta rutina se perderá.")) {
            this.clearRestTimer();
            document.getElementById('screen-workout-active').classList.remove('active');
            this.activeWorkout = null;
        }
    }

    // --- SINTETIZADORES DE AUDIO (Offline-safe) ---
    playTickSound() {
        try {
            const context = new (window.AudioContext || window.webkitAudioContext)();
            const osc = context.createOscillator();
            const gain = context.createGain();
            
            osc.connect(gain);
            gain.connect(context.destination);
            
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(600, context.currentTime);
            
            gain.gain.setValueAtTime(0.1, context.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.08);
            
            osc.start(context.currentTime);
            osc.stop(context.currentTime + 0.08);
        } catch (e) {
            console.log("Audio not supported or interaction required");
        }
    }

    playBellSound() {
        try {
            const context = new (window.AudioContext || window.webkitAudioContext)();
            const osc1 = context.createOscillator();
            const osc2 = context.createOscillator();
            const gain = context.createGain();
            
            osc1.connect(gain);
            osc2.connect(gain);
            gain.connect(context.destination);
            
            osc1.type = 'sine';
            osc1.frequency.setValueAtTime(587.33, context.currentTime); // Nota Re5 (D5)
            
            osc2.type = 'sine';
            osc2.frequency.setValueAtTime(880.00, context.currentTime); // Nota La5 (A5)
            
            gain.gain.setValueAtTime(0.3, context.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 1.2);
            
            osc1.start(context.currentTime);
            osc2.start(context.currentTime);
            osc1.stop(context.currentTime + 1.2);
            osc2.stop(context.currentTime + 1.2);
        } catch (e) {
            console.log("Audio block error", e);
        }
    }
}

// Iniciar aplicación globalmente
const app = new CalisthenicsApp();
window.app = app;
