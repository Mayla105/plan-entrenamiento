// ── Datos de navegación 2T ──
const PLAN2T = {
  ciclos: [
    {
      id: 'c1', label: 'Ciclo 1', sub: 'S1 · S2 · S3 · S4 · S5',
      semanas: [
        {
          id: 'c1s1', label: 'Semana 1', rango: '7 – 11 Julio',
          dias: [
            { id: 'c1s1mar', label: 'Martes 7/7',    sub: 'Jerk + Strict Press + Fuerza Gimnástica + Estructura',  carga: 'high-med', contenido: 't-c1s1mar-content' },
            { id: 'c1s1mie', label: 'Miércoles 8/7', sub: 'Práctica Gimnástica + Squat Clean + Metcon 16\'',        carga: 'high',     contenido: 't-c1s1mie-content' },
            { id: 'c1s1jue', label: 'Jueves 9/7',    sub: 'Descanso · Día de la Independencia 🇦🇷',                carga: 'off',      contenido: 't-c1s1jue-content' },
            { id: 'c1s1vie', label: 'Viernes 10/7',  sub: 'Snatch Complex + Front Squat + Fuerza Gimnástica + 2 Metcons', carga: 'high', contenido: 't-c1s1vie-content' },
            { id: 'c1s1sab', label: 'Sábado 11/7',   sub: 'Mash Competitivo · 3 Metcons',                          carga: 'high',     contenido: 't-c1s1sab-content' },
          ]
        },
        {
          id: 'c1s2', label: 'Semana 2', rango: '13 – 18 Julio',
          dias: [
            { id: 'c1s2lun', label: 'Lunes 13/7',    sub: 'Snatch Complex + Back Squat + 2 WODs',                  carga: 'high',     contenido: 't-c1s2lun-content' },
            { id: 'c1s2mar', label: 'Martes 14/7',   sub: 'Push Jerk + Strict Press + HSPU Skill + Fartlek 40\'',  carga: 'high-med', contenido: 't-c1s2mar-content' },
            { id: 'c1s2mie', label: 'Miércoles 15/7',sub: 'Power Clean + Deadlift + AMRAP 20\' + Strongman',       carga: 'high',     contenido: 't-c1s2mie-content' },
            { id: 'c1s2jue', label: 'Jueves 16/7',   sub: 'Zona 2 · 45\' Running',                                 carga: 'med',      contenido: 't-c1s2jue-content' },
            { id: 'c1s2vie', label: 'Viernes 17/7',  sub: 'Clean Complex + Front Squat + 2 Metcons + Estructura',  carga: 'high',     contenido: 't-c1s2vie-content' },
            { id: 'c1s2sab', label: 'Sábado 18/7',   sub: 'Bench Press + OHS + 3 Eventos Competitivos',            carga: 'high',     contenido: 't-c1s2sab-content' },
          ]
        },
        {
          id: 'c1s3', label: 'Semana 3', sub: 'S3', rango: '20 – 25 Julio',
          dias: [
            { id: 'c1s3lun', label: 'Lunes 20/7',    sub: 'Snatch Complex + Back Squat + 2 WODs',                   carga: 'high',     contenido: 't-c1s3lun-content' },
            { id: 'c1s3mar', label: 'Martes 21/7',   sub: 'Split Jerk + Strict Press + Habilidad Gimn + WOD Z2',    carga: 'high-med', contenido: 't-c1s3mar-content' },
            { id: 'c1s3mie', label: 'Miércoles 22/7',sub: 'Squat Clean + Deadlift + Metcon TC 20\' + Strongman',   carga: 'high',     contenido: 't-c1s3mie-content' },
            { id: 'c1s3jue', label: 'Jueves 23/7',   sub: 'Zona 2 · LSD 45\'',                                     carga: 'med',      contenido: 't-c1s3jue-content' },
            { id: 'c1s3vie', label: 'Viernes 24/7',  sub: 'Clean Complex + Front Squat + Metcon + Estructura',      carga: 'high',     contenido: 't-c1s3vie-content' },
            { id: 'c1s3sab', label: 'Sábado 25/7',   sub: 'Habilidad Gimn + Bench + OHS + 3 Eventos',               carga: 'high',     contenido: 't-c1s3sab-content' },
          ]
        },
        {
          id: 'c1s4', label: 'Semana 4', sub: 'S4', rango: '27 Jul – 1 Ago',
          dias: [
            { id: 'c1s4lun', label: 'Lunes 27/7',    sub: 'Snatch Complex EMOM + Back Squat + 2 WODs',              carga: 'high',     contenido: 't-c1s4lun-content' },
            { id: 'c1s4mar', label: 'Martes 28/7',   sub: 'Jerk Complex + Strict Press + Habilidad Gimn + Pasadas', carga: 'high-med', contenido: 't-c1s4mar-content' },
            { id: 'c1s4mie', label: 'Miércoles 29/7',sub: 'Clean Complex EMOM + Deadlift + AMRAP 18\' + Strongman',carga: 'high',     contenido: 't-c1s4mie-content' },
            { id: 'c1s4jue', label: 'Jueves 30/7',   sub: 'Zona 2 · 45–50\' Running',                              carga: 'med',      contenido: 't-c1s4jue-content' },
            { id: 'c1s4vie', label: 'Viernes 31/7',  sub: 'Complex EMOM + Front Squat + 2 Metcons + Estructura',    carga: 'high',     contenido: 't-c1s4vie-content' },
            { id: 'c1s4sab', label: 'Sábado 1/8',    sub: 'Habilidad Gimn + Bench S3 + OHS S3 + 3 Eventos',         carga: 'high',     contenido: 't-c1s4sab-content' },
          ]
        },
        {
          id: 'c1s5', label: 'Semana 5', sub: 'S5 · Descarga', rango: '3 – 8 Agosto',
          dias: [
            { id: 'c1s5lun', label: 'Lunes 3/8',     sub: 'Snatch Técnico + Back Squat Descarga + 2 AMRAPs',        carga: 'high-med', contenido: 't-c1s5lun-content' },
            { id: 'c1s5mar', label: 'Martes 4/8',    sub: 'Habilidad Gimn + Strict Press Descarga + 10×400m',       carga: 'high-med', contenido: 't-c1s5mar-content' },
            { id: 'c1s5mie', label: 'Miércoles 5/8', sub: 'Clean Técnico + Deadlift Descarga + AMRAP 16\'',         carga: 'high-med', contenido: 't-c1s5mie-content' },
            { id: 'c1s5jue', label: 'Jueves 6/8',    sub: 'Zona 2 · LSD 45\'',                                     carga: 'med',      contenido: 't-c1s5jue-content' },
            { id: 'c1s5vie', label: 'Viernes 7/8',   sub: 'Clean & Jerk Técnico + Front Squat + 2 Metcons',         carga: 'high-med', contenido: 't-c1s5vie-content' },
            { id: 'c1s5sab', label: 'Sábado 8/8',    sub: 'Habilidad Gimn + Bench + OHS · Sesión Larga',            carga: 'high-med', contenido: 't-c1s5sab-content' },
          ]
        }
      ]
    },
    {
      id: 'c2', label: 'Ciclo 2', sub: 'S1 · S2 · S3 · S4 · S5',
      semanas: [
        { id: 'c2s1', label: 'Semana 1', sub: 'S1', rango: '10 – 15 Agosto',
          dias: [
            { id: 'c2s1lun', label: 'Lunes 10/8',    sub: 'Snatch EMOM 1\'30" + Back Squat Cluster + Gimn Tracción + ATD WOD 26.1', carga: 'high', contenido: 't-c2s1lun-content' },
            { id: 'c2s1mar', label: 'Martes 11/8',   sub: 'Push Jerk EMOM + Strict Press Cluster + HSPU Déficit + ATD WOD 26.2 + Running',  carga: 'high', contenido: 't-c2s1mar-content' },
            { id: 'c2s1mie', label: 'Miércoles 12/8',sub: 'Squat Clean EMOM + Deadlift Cluster + ATD WOD 26.3 + Strongman',                 carga: 'high', contenido: 't-c2s1mie-content' },
            { id: 'c2s1jue', label: 'Jueves 13/8',   sub: 'Zona 2 · 45-50 min',                                                             carga: 'med',  contenido: 't-c2s1jue-content' },
            { id: 'c2s1vie', label: 'Viernes 14/8',  sub: 'Snatch Complex EMOM + Front Squat Cluster + 2 Metcons + Gimn',                  carga: 'high', contenido: 't-c2s1vie-content' },
            { id: 'c2s1sab', label: 'Sábado 15/8',   sub: 'Bench Press + OHS Cluster + Metcon Competitivo 3 Eventos',                        carga: 'high', contenido: 't-c2s1sab-content' },
          ]
        },
        { id: 'c2s2', label: 'Semana 2', sub: 'S2', rango: '17 – 22 Agosto',
          dias: [
            { id: 'c2s2lun', label: 'Lunes 17/8',   sub: 'Snatch Complex EMOM + Back Squat Cluster S2 + Metcon Ventanas + Accesorios',  carga: 'high', contenido: 't-c2s2lun-content' },
            { id: 'c2s2mar', label: 'Martes 18/8',    sub: 'Jerk Complex EMOM + Strict Press Cluster S2 + HSW Fatiga + Running 5x800m',  carga: 'high', contenido: 't-c2s2mar-content' },
            { id: 'c2s2mie', label: 'Miércoles 19/8', sub: 'Clean+FS Complex EMOM + Deadlift Cluster S2 + Metcon TC13 + Strongman',          carga: 'high', contenido: 't-c2s2mie-content' },
            { id: 'c2s2jue', label: 'Jueves 20/8',    sub: 'Zona 2 · 5km Run',                                                               carga: 'med',  contenido: 't-c2s2jue-content' },
            { id: 'c2s2vie', label: 'Viernes 21/8',   sub: 'HPC+HSC+PJ Complex EMOM + Front Squat Cluster S2 + HSW Metcon + Gimn',           carga: 'high', contenido: 't-c2s2vie-content' },
            { id: 'c2s2sab', label: 'Sábado 22/8',    sub: 'Bench Press + OHS Cluster S2 + Gimn bajo Fatiga + Simulación Competencia',        carga: 'high', contenido: 't-c2s2sab-content' },
          ]
        },
        { id: 'c2s3', label: 'Semana 3', sub: 'S3', rango: '24 – 29 Agosto',
          dias: [
            { id: 'c2s3lun', label: 'Lunes 24/8', sub: 'Snatch Complex EMOM + Back Squat Cluster S3 + Tracción + Row+Cleans + AMRAP', carga: 'high', contenido: 't-c2s3lun-content' },
            { id: 'c2s3mar', label: 'Martes 25/8', sub: 'Jerk Complex EMOM + Strict Press Cluster S3 + HSW + Wall Walks + 300m/150m Sprints', carga: 'high', contenido: 't-c2s3mar-content' },
            { id: 'c2s3mie', label: 'Miércoles 26/8', sub: 'Clean Complex EMOM + Deadlift Cluster S3 + WB Metcon TC20 + Rope Climb/Ring MU + Sled', carga: 'high', contenido: 't-c2s3mie-content' },
            { id: 'c2s3jue', label: 'Jueves 27/8', sub: 'Zona 2 · 5-6km Run / 40 min Trote Suave', carga: 'off', contenido: 't-c2s3jue-content' },
            { id: 'c2s3vie', label: 'Viernes 28/8', sub: 'Clean Complex EMOM + Front Squat Cluster S3 + Open ATD 26.1 + Pistols EMOM', carga: 'high', contenido: 't-c2s3vie-content' },
            { id: 'c2s3sab', label: 'Sábado 29/8', sub: 'Bench Press + OHS Cluster S3 + 2T MASH 3 Eventos', carga: 'high', contenido: 't-c2s3sab-content' },
          ]
        },
        { id: 'c2s4', label: 'Semana 4', sub: 'S4', rango: '31 Ago – 5 Sep',
          dias: [
            { id: 'c2s4lun', label: 'Lunes 31/8', sub: 'Track A: Descarga · Track B: Peaking · Snatch + Back Squat + Metcon', carga: 'high', contenido: 't-c2s4lun-content' },
            { id: 'c2s4mar', label: 'Martes 1/9', sub: 'Track A: Descarga · Track B: Peaking · Jerk + Strict Press + Aeróbico', carga: 'high-med', contenido: 't-c2s4mar-content' },
            { id: 'c2s4mie', label: 'Miércoles 2/9', sub: 'Track A: Descarga · Track B: Peaking · Squat Clean + Deadlift + Metcon', carga: 'high', contenido: 't-c2s4mie-content' },
            { id: 'c2s4jue', label: 'Jueves 3/9', sub: 'Track A: Zona 2 Regenerativo · Track B: Descanso Total + Visualización', carga: 'off', contenido: 't-c2s4jue-content' },
            { id: 'c2s4vie', label: 'Viernes 4/9', sub: 'Descarga · HPS Complex @65% + Front Squat @60% + Gimnástica + AMRAP 10', carga: 'med', contenido: 't-c2s4vie-content' },
            { id: 'c2s4sab', label: 'Sábado 5/9', sub: 'Capacidad de Trabajo · 3 AMRAPs + 4 Ergs · Row/AB + OHS+MU / BJO+Snatch / TTB+WB+DU', carga: 'high', contenido: 't-c2s4sab-content' },
          ]
        }
      ]
    },
    { id: 'c3', label: 'Ciclo 3', sub: 'S5 · S6 · S7 · S8 · S9 · S10 · S11 · S12 · S13 · S14 · S15',
      semanas: [
        { id: 'c3s1', label: 'Semana 5', sub: 'S5', rango: '7 – 12 Sep',
          dias: [
            { id: 'c3s1lun', label: 'Lunes 7/9', sub: 'Snatch Bloques EMOM + Back Squat Waves S1 + Test Tracción + 21-15-9 + Strongman', carga: 'high', contenido: 't-c3s1lun-content' },
            { id: 'c3s1mar', label: 'Martes 8/9', sub: 'Push Jerk Cycling + Strict Press Waves S1 + Test Dips + Capacidad de Trabajo', carga: 'high', contenido: 't-c3s1mar-content' },
            { id: 'c3s1mie', label: 'Miércoles 9/9', sub: 'Squat Clean Bloques EMOM + Deadlift Waves S1 + Test TTB + For Time Cleans/TTB/RC', carga: 'high', contenido: 't-c3s1mie-content' },
            { id: 'c3s1jue', label: 'Jueves 10/9', sub: 'Fartlek Running · 200m Sprint / Fartlek / 200m Sprint · 35 min continuos', carga: 'med', contenido: 't-c3s1jue-content' },
            { id: 'c3s1vie', label: 'Viernes 11/9', sub: 'Snatch Cycling + Front Squat Waves S1 + Test HSPU + Capacidad Trabajo + Strongman', carga: 'high', contenido: 't-c3s1vie-content' },
            { id: 'c3s1sab', label: 'Sábado 12/9', sub: 'Thruster Cycling + Bench Press Waves S1 + Metcon Individual/Dupla/Cuarteto', carga: 'high', contenido: 't-c3s1sab-content' },
          ]
        },
        {
          id: 'c3s2', label: 'Semana 6', sub: 'S6', rango: '14 – 19 Sep',
          dias: [
            { id: 'c3s2lun', label: 'Lunes 14/9', sub: 'Snatch Hang Blocks EMOM + Back Squat Waves S2 + Tracción + Metcon 3 Scores + Strongman', carga: 'high', contenido: 't-c3s2lun-content' },
            { id: 'c3s2mar', label: 'Martes 15/9', sub: 'Push Jerk BB Cycling + Push Press Waves S2 + Ring Dips Clusters + Capacidad de Trabajo + Accesorios', carga: 'high', contenido: 't-c3s2mar-content' },
            { id: 'c3s2mie', label: 'Miércoles 16/9', sub: 'Squat Clean EMOM + Deadlift Waves S2 + T2B Clusters + AMRAPs con Chaleco + Strongman', carga: 'high', contenido: 't-c3s2mie-content' },
            { id: 'c3s2jue', label: 'Jueves 17/9', sub: 'Zona 2 Regenerativa · 45–50 min Trote / Bike / Row', carga: 'low', contenido: 't-c3s2jue-content' },
            { id: 'c3s2vie', label: 'Viernes 18/9', sub: 'Snatch Cycling + Front Squat Waves S2 + HSPU Clusters + Capacidad de Trabajo + Strongman', carga: 'high', contenido: 't-c3s2vie-content' },
            { id: 'c3s2sab', label: 'Sábado 19/9', sub: 'Thruster Cycling + Bench Press Waves S2 + Competición Individual / Dupla / Trio / Cuarteto', carga: 'high', contenido: 't-c3s2sab-content' },
          ]
        },
        {
          id: 'c3s3', label: 'Semana 7', sub: 'S7', rango: '21 – 27 Sep',
          dias: [
            { id: 'c3s3lun', label: 'Lunes 21/9', sub: 'Squat Snatch EMOM + Back Squat Waves S3 + Pull-up Clusters + Metcon Indy/Dupla/Cuarteto + Strongman', carga: 'high', contenido: 't-c3s3lun-content' },
            { id: 'c3s3mar', label: 'Martes 22/9', sub: 'Push Jerk Cycling + Push Press Waves S3 + Ring Dips Clusters + Fartlek Invertido', carga: 'high', contenido: 't-c3s3mar-content' },
            { id: 'c3s3mie', label: 'Miércoles 23/9', sub: 'Squat Clean EMOM + Deadlift Waves S3 + T2B Clusters + Capacidad + Legless + Strongman', carga: 'high', contenido: 't-c3s3mie-content' },
            { id: 'c3s3jue', label: 'Jueves 24/9', sub: 'Descanso Activo · Zona 2 · 45–50 min', carga: 'low', contenido: 't-c3s3jue-content' },
            { id: 'c3s3vie', label: 'Viernes 25/9', sub: 'Snatch Cycling + Front Squat Waves S3 + HSPU + AMRAPs con Chaleco + Strongman', carga: 'high', contenido: 't-c3s3vie-content' },
            { id: 'c3s3sab', label: 'Sábado 26/9', sub: 'Thruster Cycling + Bench Press Waves S3 + Competición Individual / Dupla / Cuarteto', carga: 'high', contenido: 't-c3s3sab-content' },
          ]
        },
        {
          id: 'c3s4', label: 'Semana 8', sub: 'S8 · Descarga', rango: '28 Sep – 4 Oct',
          dias: [
            { id: 'c3s4lun', label: 'Lunes 28/9', sub: 'Snatch Complex Descarga + Back Squat Descarga + Pull-up Max + Metcon RPE 7', carga: 'medium', contenido: 't-c3s4lun-content' },
            { id: 'c3s4mar', label: 'Martes 29/9', sub: 'Split Jerk con pausas + Push Press Descarga + Ring Dips Max + Fartlek Sprint-a-Tempo', carga: 'medium', contenido: 't-c3s4mar-content' },
            { id: 'c3s4mie', label: 'Miércoles 30/9', sub: 'Clean Complex Descarga + Deadlift Descarga + T2B/HSW Max + Metcon 5 Rondas', carga: 'medium', contenido: 't-c3s4mie-content' },
            { id: 'c3s4jue', label: 'Jueves 1/10', sub: 'Descanso Activo Opcional · Zona 2 · 40–50 min', carga: 'low', contenido: 't-c3s4jue-content' },
            { id: 'c3s4vie', label: 'Viernes 2/10', sub: 'Snatch Pull + Squat Snatch Descarga + Front Squat Descarga + HSPU Max + Metcon For Time', carga: 'medium', contenido: 't-c3s4vie-content' },
            { id: 'c3s4sab', label: 'Sábado 3/10', sub: 'Competición Individual / Dupla / Cuarteto · HSPU + T2B + DU + Worm', carga: 'high', contenido: 't-c3s4sab-content' },
          ]
        },
        {
          id: 'c3s5', label: 'Semana 9', rango: '5 – 11 Octubre · Competencia',
          dias: [
            { id: 'c3s5lun', label: 'Lunes 5/10', sub: 'EMOM 20 Snatch + Back Squat 6RM + 2 Metcons', carga: 'high', contenido: 't-c3s5lun-content' },
            { id: 'c3s5mar', label: 'Martes 6/10', sub: 'Push Press Olas + Capacidad Aeróbica en 3 bloques', carga: 'high', contenido: 't-c3s5mar-content' },
            { id: 'c3s5mie', label: 'Miércoles 7/10', sub: 'Fuerza Mixta + Habilidad Gimnástica + Metcon 2 Rondas', carga: 'high', contenido: 't-c3s5mie-content' },
            { id: 'c3s5jue', label: 'Jueves 8/10', sub: 'Descanso Activo · Zona 2 · 45–50 min', carga: 'medium', contenido: 't-c3s5jue-content' },
            { id: 'c3s5vie', label: 'Viernes 9/10', sub: 'EMOM 20 Clean + Back Squat 4x6 + Acond. Mixto + Metcon 5 Rondas', carga: 'high', contenido: 't-c3s5vie-content' },
          ]
        },
        {
          id: 'c3s6', label: 'Semana 10', rango: '12 – 18 Octubre · Rapthor / Tapering',
          dias: [
            { id: 'c3s6lun', label: 'Lunes 13/10', sub: 'EMOM 20 Snatch + Front Squat 6RM + WOD 1 Freedom / Rapthor', carga: 'high', contenido: 't-c3s6lun-content' },
            { id: 'c3s6mar', label: 'Martes 14/10', sub: 'Push Press Olas + Test Aeróbico + WOD 3 Freedom / WOD 2 Rapthor', carga: 'high', contenido: 't-c3s6mar-content' },
            { id: 'c3s6mie', label: 'Miércoles 15/10', sub: 'Fuerza Mixta + Habilidad Gimnástica + Open 27.2 / Último evento Rapthor', carga: 'high', contenido: 't-c3s6mie-content' },
            { id: 'c3s6jue', label: 'Jueves 16/10', sub: 'Descanso Activo / Descanso total si competís', carga: 'medium', contenido: 't-c3s6jue-content' },
            { id: 'c3s6vie', label: 'Viernes 17/10', sub: 'EMOM 20 + Front Squat 4x6 + HSPU Déficit / Activación pre-compe', carga: 'high', contenido: 't-c3s6vie-content' },
          ]
        },
        {
          id: 'c3s7', label: 'Semana 11', rango: '19 – 25 Octubre',
          dias: [
            { id: 'c3s7lun', label: 'Lunes 19/10', sub: 'Snatch Complex pesado + Back Squat 80% + Strongman + Acondicionamiento', carga: 'high', contenido: 't-c3s7lun-content' },
            { id: 'c3s7mar', label: 'Martes 20/10', sub: 'Acondicionamiento Gimnástico (4 bloques) + Estructura + AMRAP 30', carga: 'high', contenido: 't-c3s7mar-content' },
            { id: 'c3s7mie', label: 'Miércoles 21/10', sub: 'Potencia + Deadlift 4 pesadas + Yoke + Capacidad de Trabajo', carga: 'high', contenido: 't-c3s7mie-content' },
            { id: 'c3s7jue', label: 'Jueves 22/10', sub: 'Descanso Activo · Zona 2 · 45–50 min', carga: 'low', contenido: 't-c3s7jue-content' },
            { id: 'c3s7vie', label: 'Viernes 23/10', sub: 'Potencia + Squat Clean Complex + Front Squat 4×6-8 + Open Alaska 27.1 + Capacidad Aeróbica', carga: 'high', contenido: 't-c3s7vie-content' },
            { id: 'c3s7sab', label: 'Sábado 24/10', sub: 'Acondicionamiento Gimnástico (2 bloques) + Open Alaska 27.2', carga: 'high', contenido: 't-c3s7sab-content' },
          ]
        },
        {
          id: 'c3s8', label: 'Semana 12', rango: '26 Oct – 1 Nov · Descarga / Tapering SF',
          dias: [
            { id: 'c3s8lun', label: 'Lunes 26/10', sub: 'Snatch EMOM + Back Squat + Tracción / Tapering Southfit', carga: 'med', contenido: 't-c3s8lun-content' },
            { id: 'c3s8mar', label: 'Martes 27/10', sub: 'Jerk técnico + Strict Press + Empuje / Tapering Southfit', carga: 'med', contenido: 't-c3s8mar-content' },
            { id: 'c3s8mie', label: 'Miércoles 28/10', sub: 'Squat Clean + Deadlift + Core / WOD liberado Southfit', carga: 'med', contenido: 't-c3s8mie-content' },
            { id: 'c3s8jue', label: 'Jueves 29/10', sub: 'Zona 2 · 45 min de trote regenerativo', carga: 'med', contenido: 't-c3s8jue-content' },
            { id: 'c3s8vie', label: 'Viernes 30/10', sub: 'Complex + Front Squat + HSPU / Snatch velocidad + Evento 2 SF', carga: 'med', contenido: 't-c3s8vie-content' },
          ]
        },
        {
          id: 'c3s9', label: 'Semana 13', rango: '2 – 8 Noviembre',
          dias: [
            { id: 'c3s9lun', label: 'Lunes 2/11', sub: 'Snatch Olas + Back Squat + Tracción / Versión compiten', carga: 'high', contenido: 't-c3s9lun-content' },
            { id: 'c3s9mar', label: 'Martes 3/11', sub: 'Clean EMOM + Bench Press + Strongman + 5000m Row', carga: 'high', contenido: 't-c3s9mar-content' },
            { id: 'c3s9mie', label: 'Miércoles 4/11', sub: 'Split Jerk + OHS + Habilidad Gimnástica + Umbral 800m', carga: 'high', contenido: 't-c3s9mie-content' },
            { id: 'c3s9jue', label: 'Jueves 5/11', sub: 'Zona 2 · 40-50 min / Activación pre-compe', carga: 'med', contenido: 't-c3s9jue-content' },
            { id: 'c3s9vie', label: 'Viernes 6/11', sub: 'Snatch Complex + Front Squat 80% + HSPU Déficit + Bike/Wall Ball', carga: 'high', contenido: 't-c3s9vie-content' },
          ]
        },
        {
          id: 'c3s10', label: 'Semana 14', rango: '9 – 15 Noviembre',
          dias: [
            { id: 'c3s10lun', label: 'Lunes 9/11', sub: 'Snatch Olas + Back Squat Tempo + Sandbag/T2B + Tracción lastrada', carga: 'high', contenido: 't-c3s10lun-content' },
            { id: 'c3s10mar', label: 'Martes 10/11', sub: 'Jerk EMOM + Bench Press + Yoke Carry + AMRAP 30 Z2', carga: 'high', contenido: 't-c3s10mar-content' },
            { id: 'c3s10mie', label: 'Miércoles 11/11', sub: 'Clean desde Blocks + OHS + Técnica Gimnástica + For Time 15', carga: 'high', contenido: 't-c3s10mie-content' },
            { id: 'c3s10jue', label: 'Jueves 12/11', sub: 'Cardio Zona 2 · 45 min', carga: 'med', contenido: 't-c3s10jue-content' },
            { id: 'c3s10vie', label: 'Viernes 13/11', sub: 'Snatch pesada + Front Squat 83-85% + Empuje Estricto + Metcon con chaleco', carga: 'high', contenido: 't-c3s10vie-content' },
          ]
        },
        {
          id: 'c3s11', label: 'Semana 15', rango: '16 – 22 Noviembre',
          dias: [
            { id: 'c3s11lun', label: 'Lunes 16/11', sub: 'Snatch Olas + Back Squat 85-87% + Tracción lastrada + Strongman EMOM 24', carga: 'high', contenido: 't-c3s11lun-content' },
            { id: 'c3s11mar', label: 'Martes 17/11', sub: 'Clean & Jerk 85-90% + HSPU Déficit + Bench Press 85% + Zona 2', carga: 'high', contenido: 't-c3s11mar-content' },
            { id: 'c3s11mie', label: 'Miércoles 18/11', sub: 'Jerk desde Rack + Core Carries + Habilidad Gimnástica + Intervalos 600m', carga: 'high', contenido: 't-c3s11mie-content' },
            { id: 'c3s11jue', label: 'Jueves 19/11', sub: 'Descanso Total + Movilidad en casa', carga: 'med', contenido: 't-c3s11jue-content' },
            { id: 'c3s11vie', label: 'Viernes 20/11', sub: 'Clean 80-85% + Front Squat 87-90% + Empuje Estricto + Metcon 3 Rondas', carga: 'high', contenido: 't-c3s11vie-content' },
            { id: 'c3s11sab', label: 'Sábado 21/11', sub: 'Simulación · 3 Eventos: Speed Ladder + For Time + AMRAPs', carga: 'high', contenido: 't-c3s11sab-content' },
          ]
        }
      ]
    },
    {
      id: 'c4', label: 'Ciclo 4', sub: 'S1 · S2 · S3 · S4',
      semanas: [
        {
          id: 'c4s1', label: 'Semana 1', rango: '23 – 29 Noviembre · ATD',
          dias: [
            { id: 'c4s1lun', label: 'Lunes 23/11', sub: 'Snatch + Back Squat + Tracción / Grupo B ATD', carga: 'high', contenido: 't-c4s1lun-content' },
            { id: 'c4s1mar', label: 'Martes 24/11', sub: 'Jerk + Bench Press + HSPU / Grupo B ATD', carga: 'high', contenido: 't-c4s1mar-content' },
            { id: 'c4s1mie', label: 'Miércoles 25/11', sub: 'Power Clean + Deadlift + Habilidades / Velocidad + Front Squat ATD', carga: 'high', contenido: 't-c4s1mie-content' },
            { id: 'c4s1jue', label: 'Jueves 26/11', sub: 'Movilidad guiada · 25–30 min', carga: 'med', contenido: 't-c4s1jue-content' },
            { id: 'c4s1vie', label: 'Viernes 27/11', sub: 'Snatch Complex + Front Squat + Ring Dips + Metcon 3 Rondas', carga: 'high', contenido: 't-c4s1vie-content' },
          ]
        },
        {
          id: 'c4s2', label: 'Semana 2', rango: '30 Nov – 6 Diciembre · ATD',
          dias: [
            { id: 'c4s2lun', label: 'Lunes 30/11', sub: 'Snatch + Back Squat / Strict Press + Metcon + Row 2K', carga: 'high', contenido: 't-c4s2lun-content' },
            { id: 'c4s2mar', label: 'Martes 1/12', sub: 'Power Clean Olas + Bench/Push Press + HSPU Densidad + Strongman', carga: 'high', contenido: 't-c4s2mar-content' },
            { id: 'c4s2mie', label: 'Miércoles 2/12', sub: 'Jerk + Deadlift + 2 AMRAP + Ring Muscle Up + 5K específico', carga: 'high', contenido: 't-c4s2mie-content' },
            { id: 'c4s2jue', label: 'Jueves 3/12', sub: 'Rest total (Grupo B) / Activación pre-competencia (Grupo A)', carga: 'med', contenido: 't-c4s2jue-content' },
            { id: 'c4s2vie', label: 'Viernes 4/12', sub: 'Squat Snatch + Front Squat + Progresión 100 C2B + Strongman', carga: 'high', contenido: 't-c4s2vie-content' },
            { id: 'c4s2sab', label: 'Sábado 5/12', sub: 'Squat Clean 2RM + Habilidades + Row 1000 + 15-12-9', carga: 'high', contenido: 't-c4s2sab-content' },
          ]
        },
        {
          id: 'c4s3', label: 'Semana 3', rango: '7 – 13 Diciembre',
          dias: [
            { id: 'c4s3lun', label: 'Lunes 7/12', sub: 'Snatch Oleaje + Back Squat/Strict Press + Tracción máxima + Row 2K', carga: 'high', contenido: 't-c4s3lun-content' },
            { id: 'c4s3mar', label: 'Martes 8/12', sub: 'Hang Power Clean + Bench/Push Press + Strict HSPU + Strongman', carga: 'high', contenido: 't-c4s3mar-content' },
            { id: 'c4s3mie', label: 'Miércoles 9/12', sub: 'Clean & Jerk + Deadlift + Ring Muscle Up + Strongman', carga: 'high', contenido: 't-c4s3mie-content' },
            { id: 'c4s3jue', label: 'Jueves 10/12', sub: 'Específico 5KM Run · Último trabajo largo de umbral', carga: 'med', contenido: 't-c4s3jue-content' },
            { id: 'c4s3vie', label: 'Viernes 11/12', sub: 'Squat Snatch + Front Squat + Calidad C2B + Strongman', carga: 'high', contenido: 't-c4s3vie-content' },
            { id: 'c4s3sab', label: 'Sábado 12/12', sub: 'Open 14.5 + Quarterfinals 26.1', carga: 'high', contenido: 't-c4s3sab-content' },
          ]
        },
        {
          id: 'c4s4', label: 'Semana 4', rango: '14 – 20 Diciembre · Semana de Tests',
          dias: [
            { id: 'c4s4lun', label: 'Lunes 14/12', sub: 'Tests 1-5: 1RM Snatch + 1RM Back Squat + Dominadas + Dead Hang + 2K Row', carga: 'high', contenido: 't-c4s4lun-content' },
            { id: 'c4s4mar', label: 'Martes 15/12', sub: 'Tests 6-8: AMRAP 5 HSPU + Max T2B + 5KM Run', carga: 'high', contenido: 't-c4s4mar-content' },
            { id: 'c4s4mie', label: 'Miércoles 16/12', sub: 'Tests 7-9: 1RM Power Clean + 30 Ring MU + 100 Cal Bike', carga: 'high', contenido: 't-c4s4mie-content' },
            { id: 'c4s4jue', label: 'Jueves 17/12', sub: 'Descanso total · Solo testeo aeróbico pendiente', carga: 'off', contenido: 't-c4s4jue-content' },
            { id: 'c4s4vie', label: 'Viernes 18/12', sub: 'Tests 9-12: 1RM Deadlift + 1RM Bench + Max C2B + 100 Burpees', carga: 'high', contenido: 't-c4s4vie-content' },
          ]
        }
      ]
    }
  ]
};

const ultimoCiclo = PLAN2T.ciclos[PLAN2T.ciclos.length - 1];
let activeMes = ultimoCiclo.id;
let activeSem = ultimoCiclo.semanas[ultimoCiclo.semanas.length - 1].id;
let activeDay = null;

function renderMeses() {
  const list = document.getElementById('bwp-mes-list');
  const cicloActivo = PLAN2T.ciclos.find(c => c.id === activeMes);
  list.innerHTML = `
    <div class="ciclo-dropdown" id="ciclo-dropdown">
      <button class="ciclo-dropdown-btn" id="ciclo-dropdown-btn" onclick="toggleCicloDropdown(event)">
        <div class="day-dot" style="background:var(--blue); flex-shrink:0;"></div>
        <div class="day-btn-info">
          <div class="day-btn-name">${cicloActivo ? cicloActivo.label : '—'}</div>
          <div class="day-btn-sub">${cicloActivo ? cicloActivo.sub : ''}</div>
        </div>
        <span class="ciclo-chevron">▼</span>
      </button>
      <div class="ciclo-dropdown-panel" id="ciclo-dropdown-panel">
        ${PLAN2T.ciclos.map(ciclo => `
          <button class="ciclo-option ${ciclo.id === activeMes ? 'active' : ''}"
            onclick="selectCiclo('${ciclo.id}', event)">
            <div class="day-dot" style="background:var(--blue); flex-shrink:0;"></div>
            <div class="day-btn-info">
              <div class="day-btn-name">${ciclo.label}</div>
              <div class="day-btn-sub">${ciclo.sub}</div>
            </div>
          </button>`).join('')}
      </div>
    </div>`;
}

function toggleCicloDropdown(e) {
  if (e) e.stopPropagation();
  const btn = document.getElementById('ciclo-dropdown-btn');
  const panel = document.getElementById('ciclo-dropdown-panel');
  if (!btn || !panel) return;
  const isOpen = panel.classList.contains('open');
  btn.classList.toggle('open', !isOpen);
  panel.classList.toggle('open', !isOpen);
}

function selectCiclo(id, e) {
  if (e) e.stopPropagation();
  activeMes = id;
  const ciclo = PLAN2T.ciclos.find(c => c.id === id);
  activeSem = ciclo.semanas[0].id;
  activeDay = null;
  const btn = document.getElementById('ciclo-dropdown-btn');
  const panel = document.getElementById('ciclo-dropdown-panel');
  if (btn) btn.classList.remove('open');
  if (panel) panel.classList.remove('open');
  render();
}

document.addEventListener('click', function() {
  const btn = document.getElementById('ciclo-dropdown-btn');
  const panel = document.getElementById('ciclo-dropdown-panel');
  if (btn) btn.classList.remove('open');
  if (panel) panel.classList.remove('open');
});

function renderContent() {
  const mes = PLAN2T.ciclos.find(m => m.id === activeMes);
  if (!mes) return;

  const semHeader = document.getElementById('bwp-sem-header');
  semHeader.style.display = 'block';

  const semBtns = document.getElementById('bwp-sem-btns');
  semBtns.innerHTML = '';
  mes.semanas.forEach(sem => {
    const btn = document.createElement('button');
    btn.className = 'bwp-sem-btn' + (sem.vacia ? ' bwp-sem-empty' : '') + (activeSem === sem.id ? ' bwp-sem-active' : '');
    btn.textContent = `${sem.label} · ${sem.rango}`;
    if (!sem.vacia) {
      btn.onclick = () => { activeSem = sem.id; activeDay = null; render(); };
    }
    semBtns.appendChild(btn);
  });

  const sem = mes.semanas.find(s => s.id === activeSem);
  const dayBtns = document.getElementById('bwp-day-btns');
  const placeholder = document.getElementById('bwp-day-placeholder');
  const dayContent = document.getElementById('bwp-day-content');
  dayBtns.innerHTML = '';
  dayContent.innerHTML = '';

  if (!sem || sem.vacia) {
    placeholder.style.display = 'block';
    placeholder.innerHTML = 'El contenido se agregará cuando esté disponible.';
    return;
  }

  sem.dias.forEach(dia => {
    const btn = document.createElement('button');
    btn.className = 'day-btn' + (activeDay === dia.id ? ' bwp-day-active' : '');
    const pips = dia.carga === 'high'
      ? '<div class="pip on-high"></div><div class="pip on-high"></div><div class="pip on-high"></div>'
      : dia.carga === 'high-med'
      ? '<div class="pip on-high"></div><div class="pip on-high"></div><div class="pip on-med"></div>'
      : dia.carga === 'off'
      ? '<div class="pip"></div><div class="pip"></div><div class="pip"></div>'
      : '<div class="pip on-med"></div><div class="pip on-med"></div><div class="pip on-med"></div>';
    btn.innerHTML = `
      <div class="day-dot" style="background:var(--blue);"></div>
      <div class="day-btn-info">
        <div class="day-btn-name">${dia.label}</div>
        <div class="day-btn-sub">${dia.sub}</div>
      </div>
      <div class="load-pips">${pips}</div>`;
    btn.onclick = () => { activeDay = dia.id; render(); };
    dayBtns.appendChild(btn);
  });

  if (!activeDay) {
    placeholder.style.display = 'block';
    placeholder.innerHTML = 'Seleccioná un día para ver la planificación';
    return;
  }

  placeholder.style.display = 'none';
  const dia = sem.dias.find(d => d.id === activeDay);
  if (dia) {
    const tpl = document.getElementById(dia.contenido);
    if (tpl) {
      dayContent.innerHTML = tpl.innerHTML;
      initRMCalculators(dayContent);
    }
  }
}

// ───────── Mis RM (almacén global) ─────────
const RM_STORE_KEY = 'rm_2t_lifts';
const RM_BASE = [
  { id: 'back-squat',  name: 'Back Squat',   unit: 'kg',   re: /back squat/ },
  { id: 'front-squat', name: 'Front Squat',  unit: 'kg',   re: /front squat/ },
  { id: 'power-clean', name: 'Power Clean',  unit: 'kg',   re: /power clean/ },
  { id: 'squat-clean', name: 'Squat Clean',  unit: 'kg',   re: /squat clean/ },
  { id: 'clean-jerk',  name: 'Clean & Jerk', unit: 'kg',   re: /clean\s*(&|and|\+|y)\s*jerk|\bc&j\b/ },
  { id: 'jerk',        name: 'Jerk',         unit: 'kg',   re: /\bjerk/ },
  { id: 'power-snatch',name: 'Power Snatch', unit: 'kg',   re: /power snatch/ },
  { id: 'squat-snatch',name: 'Squat Snatch', unit: 'kg',   re: /squat snatch/ },
  { id: 'deadlift',    name: 'Deadlift',     unit: 'kg',   re: /deadlift|peso muerto/ },
  { id: 'push-press',  name: 'Push Press',   unit: 'kg',   re: /push press/ },
  { id: 'ttb-ubk',     name: 'TTB UBK',      unit: 'reps', re: /\bttb\b|toes[- ]to[- ]bar/ },
  { id: 'strict-hspu', name: 'Strict HSPU',  unit: 'reps', re: /strict.*hspu|hspu.*strict/ }
];

function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
function validTime(s) { return /^\d+:[0-5]\d$/.test((s || '').trim()); }
function autoFormatTime(s) {
  const v = s.trim();
  if (/^\d{3}$/.test(v)) return v.slice(0, 1) + ':' + v.slice(1);
  if (/^\d{4}$/.test(v)) return v.slice(0, 2) + ':' + v.slice(2);
  return v;
}

function loadRMStore() {
  try {
    const s = JSON.parse(localStorage.getItem(RM_STORE_KEY));
    if (s && typeof s === 'object') return { values: s.values || {}, custom: s.custom || [] };
  } catch (e) {}
  return { values: {}, custom: [] };
}
function saveRMStore(s) { localStorage.setItem(RM_STORE_KEY, JSON.stringify(s)); }
function allLifts() { return RM_BASE.concat(loadRMStore().custom.map(c => ({ id: c.id, name: c.name, unit: c.unit || 'kg', custom: true }))); }
function getLift(id) { return allLifts().find(l => l.id === id) || null; }
function getRM(id) { const v = loadRMStore().values[id]; return v === undefined ? '' : v; }
function setRM(id, val) {
  const s = loadRMStore();
  if (val === '' || val === null || isNaN(parseFloat(val))) delete s.values[id]; else s.values[id] = String(val);
  saveRMStore(s);
}
function detectLift(text) {
  const t = norm(text);
  for (const l of RM_BASE) if (l.re.test(t)) return l.id;
  for (const c of loadRMStore().custom) if (t.includes(norm(c.name))) return c.id;
  return '';
}
function escHTML(s) { return String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m])); }

// ───────── Pestaña Mis RM ─────────
function showTab(tab) {
  const isRM = tab === 'rm';
  document.getElementById('view-plan').style.display = isRM ? 'none' : '';
  document.getElementById('view-rm').style.display = isRM ? '' : 'none';
  document.getElementById('tab-plan').classList.toggle('active', !isRM);
  document.getElementById('tab-rm').classList.toggle('active', isRM);
  if (isRM) renderRMView(); else render();
}

function renderRMView() {
  const list = document.getElementById('rm-list');
  list.innerHTML = allLifts().map(l => {
    const isTime = l.unit === 'min';
    const inp = isTime
      ? `<input type="text" inputmode="numeric" placeholder="0:00" value="${escHTML(getRM(l.id))}" data-id="${l.id}" data-time="1">`
      : `<input type="number" step="0.5" min="0" placeholder="0" value="${escHTML(getRM(l.id))}" data-id="${l.id}" inputmode="decimal">`;
    return `
    <div class="rm-row">
      <div class="rm-row-name">${escHTML(l.name)}</div>
      ${inp}
      <span class="rm-row-unit">${isTime ? 'mm:ss' : l.unit}</span>
      <button class="rm-row-del ${l.custom ? '' : 'empty'}" data-del="${l.id}" title="Eliminar">✕</button>
    </div>`;
  }).join('');
  list.querySelectorAll('input[data-id]').forEach(inp => {
    if (inp.dataset.time) {
      inp.addEventListener('input', () => inp.classList.remove('rm-invalid'));
      inp.addEventListener('blur', () => {
        let v = autoFormatTime(inp.value);
        inp.value = v;
        if (v === '' || validTime(v)) { setRM(inp.dataset.id, v); inp.classList.remove('rm-invalid'); }
        else inp.classList.add('rm-invalid');
      });
    } else {
      inp.addEventListener('input', () => setRM(inp.dataset.id, inp.value));
    }
  });
  list.querySelectorAll('button[data-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      const l = getLift(btn.dataset.del);
      if (!l || !confirm('¿Eliminar "' + l.name + '"?')) return;
      const s = loadRMStore();
      s.custom = s.custom.filter(c => c.id !== l.id);
      delete s.values[l.id];
      saveRMStore(s);
      renderRMView();
    });
  });
}

function toggleRMAdd() {
  const f = document.getElementById('rm-add-form');
  const open = f.style.display === 'none';
  f.style.display = open ? 'flex' : 'none';
  if (open) document.getElementById('rm-add-name').focus();
}

function updateRMAddValueInput() {
  const unit = document.getElementById('rm-add-unit').value;
  const inp = document.getElementById('rm-add-value');
  if (unit === 'min') {
    inp.type = 'text'; inp.placeholder = '0:00'; inp.inputMode = 'numeric';
    inp.removeAttribute('step'); inp.removeAttribute('min');
  } else {
    inp.type = 'number'; inp.placeholder = 'Valor'; inp.inputMode = 'decimal';
    inp.step = '0.5'; inp.min = '0';
  }
  inp.value = '';
}

function addCustomRM(e) {
  e.preventDefault();
  const name = document.getElementById('rm-add-name').value.trim();
  const rawVal = document.getElementById('rm-add-value').value.trim();
  const unit = document.getElementById('rm-add-unit').value;
  if (!name) return;
  if (allLifts().some(l => norm(l.name) === norm(name))) { alert('Ya existe un movimiento con ese nombre.'); return; }
  if (unit === 'min') {
    const formatted = rawVal ? autoFormatTime(rawVal) : '';
    if (formatted && !validTime(formatted)) { alert('Ingresá el tiempo en formato mm:ss (ej: 1:30 o 130)'); return; }
  }
  const s = loadRMStore();
  const id = 'c' + Date.now();
  s.custom.push({ id, name, unit });
  if (unit === 'min') {
    const formatted = autoFormatTime(rawVal);
    if (formatted && validTime(formatted)) s.values[id] = formatted;
  } else {
    if (rawVal !== '' && parseFloat(rawVal) > 0) s.values[id] = rawVal;
  }
  saveRMStore(s);
  e.target.reset();
  updateRMAddValueInput();
  e.target.style.display = 'none';
  renderRMView();
}

// ───────── Calculadoras dentro del plan ─────────
let rmBars = [];

function initRMCalculators(container) {
  rmBars = [];
  const wraps = container.querySelectorAll('.complex-wrap');
  wraps.forEach(wrap => {
    const items = wrap.querySelectorAll('.c-item-reps');
    let hasPct = false;
    items.forEach(el => { if (/\d+([.,]\d+)?%/.test(el.textContent)) hasPct = true; });
    if (!hasPct) return;

    items.forEach(el => { if (!el.dataset.orig) el.dataset.orig = el.textContent; });

    const block = wrap.closest('details');
    const titleEl = block ? block.querySelector('.block-title') : null;
    const subEl = block ? block.querySelector('.block-subtitle') : null;
    const title = titleEl ? titleEl.textContent.trim() : 'RM';
    const baseKey = title.replace(/\s+/g, '_');
    const manualKey = 'rm_2t_' + baseKey;      // valor manual (legacy)
    const selKey = 'rm_2t_sel_' + baseKey;      // movimiento elegido

    const detected = detectLift(title + ' ' + (subEl ? subEl.textContent : ''));
    let sel = localStorage.getItem(selKey);
    if (sel === null) {
      sel = detected || 'manual';
      // migrar valor viejo cargado en este bloque al movimiento detectado
      const old = localStorage.getItem(manualKey);
      if (detected && old && getRM(detected) === '') setRM(detected, old);
    }
    if (sel !== 'manual' && !getLift(sel)) sel = 'manual';

    const bar = document.createElement('div');
    bar.className = 'rm-bar';
    bar.innerHTML = `<label>RM</label>
      <select class="rm-sel"><option value="manual">Manual</option>${allLifts().map(l => `<option value="${l.id}">${escHTML(l.name)}</option>`).join('')}</select>
      <input type="number" step="0.5" min="0" placeholder="0" class="rm-input" inputmode="decimal">
      <span class="rm-unit">kg</span>
      <button type="button" class="rm-clear">borrar</button>`;
    wrap.parentElement.insertBefore(bar, wrap);

    const select = bar.querySelector('.rm-sel');
    const input = bar.querySelector('.rm-input');
    const unitEl = bar.querySelector('.rm-unit');
    const clearBtn = bar.querySelector('.rm-clear');
    select.value = sel;

    const sync = (skipInput) => {
      const lift = getLift(select.value);
      const unit = lift ? lift.unit : 'kg';
      const val = lift ? getRM(lift.id) : (localStorage.getItem(manualKey) || '');
      unitEl.textContent = unit;
      if (!skipInput) input.value = val;
      applyRM(items, val, unit);
    };
    const entry = { sync };
    rmBars.push(entry);
    sync(false);

    select.addEventListener('change', () => {
      localStorage.setItem(selKey, select.value);
      sync(false);
    });

    const save = () => {
      const lift = getLift(select.value);
      if (lift) setRM(lift.id, input.value);
      else if (input.value) localStorage.setItem(manualKey, input.value); else localStorage.removeItem(manualKey);
      rmBars.forEach(b => b.sync(b === entry));
    };
    input.addEventListener('input', save);
    clearBtn.addEventListener('click', () => { input.value = ''; save(); });
  });
}

function applyRM(items, rmStr, unit) {
  const rm = parseFloat(rmStr);
  items.forEach(el => {
    const orig = el.dataset.orig;
    if (!rm || rm <= 0) { el.innerHTML = orig; return; }
    el.innerHTML = orig.replace(/(\d+(?:[.,]\d+)?)%/g, (m, pctStr) => {
      const pct = parseFloat(pctStr.replace(',', '.'));
      const raw = rm * pct / 100;
      let val, suffix;
      if (unit === 'reps') { val = Math.round(raw); suffix = ' reps'; }
      else if (unit === 'min') { val = Math.round(raw * 10) / 10; suffix = ' min'; }
      else { val = Math.round(raw * 2) / 2; suffix = 'kg'; }
      return `${m} <span class="c-item-kg">(${val}${suffix})</span>`;
    });
  });
}

function render() {
  renderMeses();
  renderContent();
}

window.addEventListener('DOMContentLoaded', () => { render(); });
