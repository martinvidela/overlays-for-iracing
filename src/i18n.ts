import { createContext, useContext } from 'react'

export type Language = 'en' | 'es'

export const STORAGE_KEY = 'halfsec_lang'

export interface Translations {
  meta: {
    title: string
  }
  nav: {
    homeAria: string
    mainNavAria: string
    links: {
      overlays: string
      hub: string
      obs: string
      performance: string
    }
    githubAria: string
    githubRepoLabel: string
    versionTitle: string
    downloadCta: string
    openMenu: string
    closeMenu: string
    langSwitchAria: string
  }
  hero: {
    pillFree: string
    headlineLine1: string
    headlineLine2: string
    tagline: string
    subtitle: string
    primaryCta: string
    secondaryCta: string
    reqFree: string
    reqSpecs: string
    releaseNotes: string
    imageAlt: string
  }
  metrics: {
    sectionAria: string
    items: readonly {
      value: string
      label: string
    }[]
  }
  overlays: {
    eyebrow: string
    heading: string
    subtitle: string
    tabsAria: string
    formatGroupAria: string
    imageAltPrefix: string
    categories: {
      pista: string
      tuAuto: string
      ritmoNafta: string
      carrera: string
      stream: string
    }
    items: {
      standings: { name: string; description: string }
      relative: { name: string; description: string }
      radar: { name: string; description: string }
      trackMap: { name: string; description: string }
      pedals: { name: string; description: string }
      inputGraph: { name: string; description: string }
      carBar: { name: string; description: string }
      pit: { name: string; description: string }
      delta: { name: string; description: string }
      fuel: { name: string; description: string }
      stintAnalyzer: { name: string; description: string }
      session: { name: string; description: string }
      flags: { name: string; description: string }
      weather: { name: string; description: string }
      twitchChat: {
        name: string
        description: string
        variants: { compact: string; wide: string }
      }
      music: {
        name: string
        description: string
        variants: { pill: string; strip: string; cover: string }
      }
    }
  }
  hub: {
    eyebrow: string
    heading: string
    subtitle: string
    tabsAria: string
    toolbarRoot: string
    themeSwitchAria: string
    darkLabel: string
    lightLabel: string
    darkLightHint: string
    darkOnlyBadge: string
    screenshotAltPrefix: string
    modeDark: string
    modeLight: string
    tabs: {
      home: { label: string; description: string }
      preview: { label: string; description: string }
      standings: { label: string; description: string }
      search: { label: string; description: string }
      sessions: { label: string; description: string }
    }
    editLayout: {
      eyebrow: string
      heading: string
      bodyPart1: string
      bodyHighlight: string
      bodyPart2: string
      bodyPart3: string
      bulletSnap: string
      stylesHeading: string
      stylesTag: string
      stylesNotePart1: string
      stylesNoteHighlight: string
      stylesNotePart2: string
      styles: {
        classic: string
        graphite: string
        paper: string
      }
      statusDrag: string
      statusOverview: string
      shotsAria: string
      shotDragBtn: string
      shotOverviewBtn: string
      shotDragAlt: string
      shotOverviewAlt: string
    }
  }
  colorSystem: {
    eyebrow: string
    heading: string
    subtitle: string
    tabsAria: string
    watchLabel: string
    imageAltState: string
    states: {
      verde: {
        colorLabel: string
        meaningTitle: string
        description: string
        watchHint: string
      }
      amarillo: {
        colorLabel: string
        meaningTitle: string
        description: string
        watchHint: string
      }
      ambarRojo: {
        colorLabel: string
        meaningTitle: string
        description: string
        watchHint: string
      }
      azul: {
        colorLabel: string
        meaningTitle: string
        description: string
        watchHint: string
      }
      violeta: {
        colorLabel: string
        meaningTitle: string
        description: string
        watchHint: string
      }
    }
  }
  obs: {
    eyebrow: string
    heading: string
    bodyPart1: string
    bodySource: string
    bodyPart2: string
    bodyHighlight: string
    features: readonly {
      title: string
      description: string
    }[]
    hubShotAlt: string
    chatCardLabel: string
    chatCardBadge: string
    chatShotAlt: string
    musicCardLabel: string
    musicCardBadge: string
    musicPillAlt: string
    musicStripAlt: string
  }
  performance: {
    eyebrow: string
    heading: string
    subtitle: string
    card1: {
      tag: string
      specPill: string
      unitLead: string
      unitHighlight: string
      bodyPart1: string
      bodyCars: string
      bodyAnd: string
      bodyOverlays: string
      bodyPart2: string
      coreTitle: string
      coreTotal: string
    }
    card2: {
      tag: string
      perFrame: string
      description: string
      calcLabel: string
      windowLabel: string
      budgetFree: string
    }
    card3: {
      tag: string
      heading: string
      description: string
      statOffLabel: string
      statOffValue: string
      statMinLabel: string
      statMinValue: string
    }
    card4: {
      tag: string
      heading: string
      description: string
      badges: readonly string[]
    }
  }
  privacy: {
    eyebrow: string
    heading: string
    col1: {
      title: string
      description: string
    }
    col2: {
      title: string
      description: string
    }
    col3: {
      title: string
      bodyPart1: string
      bodyPart2: string
      bodyPart3: string
    }
  }
  upcoming: {
    badge: string
    heading: string
    description: string
  }
  finalCta: {
    heading: string
    subtitlePart1: string
    subtitleHighlight: string
    subtitlePart2: string
    buttonLabel: string
    specsLine: string
  }
  footer: {
    backToTopAria: string
    navAria: string
    legalNotice: string
  }
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    meta: {
      title: 'Halfsec — Overlays for iRacing',
    },
    nav: {
      homeAria: 'Halfsec — Home',
      mainNavAria: 'Main navigation',
      links: {
        overlays: 'Overlays',
        hub: 'The Hub',
        obs: 'OBS',
        performance: 'Performance',
      },
      githubAria: 'GitHub repository',
      githubRepoLabel: 'GitHub Repository',
      versionTitle: 'View latest release on GitHub',
      downloadCta: 'Download free',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      langSwitchAria: 'Switch language',
    },
    hero: {
      pillFree: '100% Free for iRacing',
      headlineLine1: 'Clear telemetry.',
      headlineLine2: 'Zero distraction.',
      tagline: 'Read the race in half a second.',
      subtitle:
        '16 native overlays reading directly from iRacing shared memory at 60 Hz, using under 1% CPU with zero FPS drop.',
      primaryCta: 'Download free for Windows',
      secondaryCta: 'See all 16 overlays',
      reqFree: '100% free, no subscriptions',
      reqSpecs: 'Windows 10/11 • 158 MB ZIP • Auto-updates.',
      releaseNotes: 'Release notes',
      imageAlt:
        'Halfsec in-game cockpit view showing Multiclass Standings, Weather, Stint Analyzer, Track Map, Pedals, Fuel Calculator, Car Bar, and Relative overlays',
    },
    metrics: {
      sectionAria: 'Key performance metrics',
      items: [
        {
          value: '< 1% CPU',
          label: 'on 16-core CPUs',
        },
        {
          value: '1 ms',
          label: 'compute per frame',
        },
        {
          value: '60 Hz',
          label: 'direct shared memory',
        },
        {
          value: '471',
          label: 'tracks drawn · new ones on lap 1',
        },
      ],
    },
    overlays: {
      eyebrow: 'All 16 overlays',
      heading: 'Every race metric in its place',
      subtitle:
        'Enable only the widgets you run on track. Every module shares a unified visual scale and per-category controls.',
      tabsAria: 'Overlay categories',
      formatGroupAria: 'Format for',
      imageAltPrefix: 'Halfsec overlay:',
      categories: {
        pista: 'Track & Field',
        tuAuto: 'Your Car',
        ritmoNafta: 'Pace & Fuel',
        carrera: 'Race Info',
        stream: 'Stream',
      },
      items: {
        standings: {
          name: 'Standings',
          description:
            'Multiclass and team racing standings with SOF, iRating gains, sector deltas, and pit status.',
        },
        relative: {
          name: 'Relative',
          description:
            'Live gap in seconds to nearby traffic, color-coded for lapped cars, leaders, and incidents.',
        },
        radar: {
          name: 'Radar',
          description:
            'Side-by-side proximity bars for wheel-to-wheel battles without blocking your apex view.',
        },
        trackMap: {
          name: 'Track Map',
          description:
            '471 pre-drawn circuits with live yellow sectors; unmapped tracks draw themselves on lap 1.',
        },
        pedals: {
          name: 'Pedals',
          description:
            'Instant brake, throttle, and clutch arcs paired with gear, speed, and steering angle.',
        },
        inputGraph: {
          name: 'Input Graph',
          description:
            'Smooth 60 Hz pedal telemetry trace to review brake modulation, trail braking, and ABS.',
        },
        carBar: {
          name: 'Car Bar',
          description:
            'Pit limiter, lights, wipers, and ABS indicators alongside live BB, TC, and engine map.',
        },
        pit: {
          name: 'Pit',
          description:
            'Pit lane speed vs. limit, live countdown to your pit box, braking point, and scheduled service.',
        },
        delta: {
          name: 'Delta',
          description:
            'Live delta bar against your session best with last lap, personal best, and predicted time.',
        },
        fuel: {
          name: 'Fuel',
          description:
            'Fuel calculator that learns burn per car & track while filtering out yellow or pit laps.',
        },
        stintAnalyzer: {
          name: 'Stint Analyzer',
          description:
            'Lap-by-lap stint breakdown with average pace, best lap, deltas, and off-track markers.',
        },
        session: {
          name: 'Session',
          description:
            'Remaining time, estimated total laps, sim clock, and clean race progress bar.',
        },
        flags: {
          name: 'Flags',
          description:
            'Instant race flag alerts with affected sector callouts without cluttering your screen.',
        },
        weather: {
          name: 'Weather',
          description:
            'Track and air temps with live trend arrows, surface rubber grip state, and relative wind.',
        },
        twitchChat: {
          name: 'Twitch Chat',
          description:
            'Read channel messages, subs, and mentions on track or in OBS in compact or wide layout.',
          variants: { compact: 'Compact', wide: 'Wide' },
        },
        music: {
          name: 'Music',
          description:
            'Live Windows media track and progress bar in 3 clean formats: pill, strip, or cover.',
          variants: { pill: 'Pill', strip: 'Strip', cover: 'Cover' },
        },
      },
    },
    hub: {
      eyebrow: 'The Hub',
      heading: 'Full control in and out of the rig',
      subtitle:
        'A fast native desktop app to manage profiles, preview your HUD without launching iRacing, and review every session.',
      tabsAria: 'The Hub views',
      toolbarRoot: 'The Hub',
      themeSwitchAria: 'Toggle Hub screenshot theme',
      darkLabel: 'Dark',
      lightLabel: 'Light',
      darkLightHint: 'Dark / Light',
      darkOnlyBadge: 'Dark mode capture',
      screenshotAltPrefix: 'Real screenshot of The Hub —',
      modeDark: 'dark mode',
      modeLight: 'light mode',
      tabs: {
        home: {
          label: 'Overview',
          description:
            'Your latest race finish, 7-day iRating trend, personal best laps, and active profile summary.',
        },
        preview: {
          label: 'Live Preview',
          description:
            'Built-in Test Mode with realistic sample data so you can dial in your layout without launching iRacing.',
        },
        standings: {
          label: 'Per-Overlay Settings',
          description:
            'Auto-switching session profiles (Practice, Qualy, Race), per-car overrides, and full team racing support.',
        },
        search: {
          label: 'Quick Search',
          description:
            'Jump straight to any overlay, setting, or action from your keyboard without digging through menus.',
        },
        sessions: {
          label: 'Session History',
          description:
            'Automatic local log of your sessions with class finish, best lap, incidents, iRating delta, and fuel burn.',
        },
      },
      editLayout: {
        eyebrow: 'Edit Layout',
        heading: 'Drag, snap to edges, and pick your look',
        bodyPart1:
          'Position every widget directly over your screen: drag to place, resize from any corner, and rely on ',
        bodyHighlight: 'magnetic edge snapping',
        bodyPart2: ' for pixel-clean alignment (or hold ',
        bodyPart3: ' for free movement).',
        bulletSnap: 'Live magnetic snap guides and exact X/Y pixel coordinates.',
        stylesHeading: '3 built-in visual styles',
        stylesTag: 'Solid or Win 11 Acrylic',
        stylesNotePart1: 'Every style lets you choose ',
        stylesNoteHighlight: 'solid background or glass (Windows 11 Acrylic)',
        stylesNotePart2:
          ' with adjustable opacity, plus full support for team endurance events.',
        styles: {
          classic: 'Pure 80% contrast',
          graphite: 'Neutral tech slate',
          paper: 'High-contrast light',
        },
        statusDrag: 'Active drag · X 220 Y 170 · Snap enabled',
        statusOverview: 'Edit mode · Scale & bounds active',
        shotsAria: 'Edit Layout screenshots',
        shotDragBtn: 'Live snap',
        shotOverviewBtn: 'Full grid',
        shotDragAlt:
          'Edit Layout inside iRacing dragging Multiclass Standings with magnetic snap guides and live pixel coordinates',
        shotOverviewAlt:
          'Edit Layout inside iRacing showing all active overlays with corner resize handles',
      },
    },
    colorSystem: {
      eyebrow: 'On-track readability',
      heading: 'Color only appears when you need to act',
      subtitle:
        'Neutral dark surfaces, large tabular numbers, and zero visual clutter for long stints. Pick a state to see how each overlay responds on track:',
      tabsAria: 'Visual overlay states',
      watchLabel: 'What to look at:',
      imageAltState: 'overlay showing state:',
      states: {
        verde: {
          colorLabel: 'Green',
          meaningTitle: 'Pace & fuel on target',
          description: 'Improving your personal best or comfortable on fuel to the flag.',
          watchHint:
            'Check the -0.31 readout and green bar in Delta: instant confirmation within a tenth of a second that you are gaining time.',
        },
        amarillo: {
          colorLabel: 'Yellow',
          meaningTitle: 'Track caution',
          description: 'Local yellow flag in a sector or live ABS activation.',
          watchHint:
            'Flags isolates the yellow caution alongside the exact sector (S2) so you can lift or adjust your line without reading extra text.',
        },
        ambarRojo: {
          colorLabel: 'Amber / Red',
          meaningTitle: 'Immediate action',
          description: 'Pit window open, low fuel warning, or PIT NOW.',
          watchHint:
            'Pit highlights your exact braking mark (BRAKE AT 24 m) approaching the box, while Fuel tracks your pit window and required refuel.',
        },
        azul: {
          colorLabel: 'Blue',
          meaningTitle: 'Your position',
          description: 'Spots your car immediately amidst traffic on the circuit map.',
          watchHint:
            'Your blue marker stands out immediately from the pack on Track Map so you can judge traffic and find a clean gap exiting pit lane.',
        },
        violeta: {
          colorLabel: 'Purple',
          meaningTitle: 'Fastest lap',
          description: 'Instant reference for the overall fastest lap of the session.',
          watchHint:
            'Against the neutral Stint Analyzer table, personal bests and session-fastest pace stand out cleanly across long endurance stints.',
        },
      },
    },
    obs: {
      eyebrow: 'Stream-ready · OBS',
      heading: 'Keep your screen clean, give your stream everything',
      bodyPart1:
        'The built-in local server feeds your overlays straight into OBS as a ',
      bodySource: 'Browser Source',
      bodyPart2: ', letting you choose ',
      bodyHighlight:
        'which overlays appear on your monitor and which go exclusively to your stream.',
      features: [
        {
          title: 'Route per screen or stream',
          description:
            'Set every widget independently: Screen + Stream, Screen only for distraction-free driving, or Stream only for viewers.',
        },
        {
          title: 'Single link or per-widget URLs',
          description:
            'Drop one Browser Source matching your native resolution for your full layout, or copy individual overlay links.',
        },
        {
          title: 'No window capture hacks',
          description:
            'Forget cropping game captures or chroma keys: move any widget in Edit Layout and OBS mirrors it automatically.',
        },
      ],
      hubShotAlt:
        'OBS Stream routing panel in The Hub showing the local Browser Source URL and per-overlay Screen vs. Stream toggles',
      chatCardLabel: 'Twitch Chat',
      chatCardBadge: 'Screen + Stream',
      chatShotAlt: 'Twitch Chat overlay rendered over the cockpit view on track',
      musicCardLabel: 'Now Playing',
      musicCardBadge: 'Stream Only',
      musicPillAlt: 'Music pill overlay rendered over the cockpit on track',
      musicStripAlt: 'Compact Music strip overlay rendered over the cockpit on track',
    },
    performance: {
      eyebrow: 'Engineering & performance',
      heading: 'Built for zero FPS drop',
      subtitle:
        'Native Windows execution engineered for endurance grids, VR headsets, and high-refresh triple monitors.',
      card1: {
        tag: 'Measured in a real race',
        specPill: '60 cars · 14 overlays',
        unitLead: 'of a single core',
        unitHighlight: '(< 1% on a 16-core CPU)',
        bodyPart1: 'Measured live on track with a full ',
        bodyCars: '60-car grid',
        bodyAnd: ' and ',
        bodyOverlays: '14 active overlays',
        bodyPart2: ' running simultaneously.',
        coreTitle: 'Load across a 16-core CPU',
        coreTotal: 'Total < 1% CPU',
      },
      card2: {
        tag: '60 Hz telemetry',
        perFrame: 'per frame',
        description:
          'Reads directly from iRacing shared memory at 60 Hz with no network hops and zero input or display lag.',
        calcLabel: 'Compute: 1.0 ms',
        windowLabel: '60 Hz budget: 16.67 ms',
        budgetFree: '94% of every 60 Hz frame budget stays untouched',
      },
      card3: {
        tag: 'Strict idle efficiency',
        heading: 'Zero idle overhead',
        description:
          'Disabled overlays consume zero resources. Minimize The Hub while driving and it performs zero background work.',
        statOffLabel: 'Overlay off',
        statOffValue: '0% CPU',
        statMinLabel: 'Hub minimized',
        statMinValue: '0 cycles',
      },
      card4: {
        tag: 'Frictionless install',
        heading: 'Lightweight & hassle-free',
        description:
          '160 MB download (375 MB installed). Runs on Windows 10 & 11 without administrator rights or antivirus headaches.',
        badges: [
          '160 MB download',
          '375 MB installed',
          'Windows 10 / 11',
          'No Admin required',
        ],
      },
    },
    privacy: {
      eyebrow: 'Privacy & architecture',
      heading: 'Your telemetry stays on your PC',
      col1: {
        title: '100% local on track',
        description:
          'Reads directly from iRacing memory. Only connects to the internet for Twitch chat, updates, and optional sign-in.',
      },
      col2: {
        title: 'Free, simple account',
        description:
          'Free account powered by Supabase with email/password or Google — no long forms, no paywalls.',
      },
      col3: {
        title: 'Signed + auto-rollback',
        bodyPart1: 'Updates signed with ',
        bodyPart2: ' from ',
        bodyPart3:
          ': if an update ever fails on startup, it automatically rolls back to the previous working version.',
      },
    },
    upcoming: {
      badge: 'Coming soon',
      heading: 'AI Race Engineer over radio',
      description:
        'Talk over the radio mid-race to ask about pace, fuel targets, or pit strategy without taking your eyes off the track.',
    },
    finalCta: {
      heading: 'Run it in your next race',
      subtitlePart1: 'Includes all 16 overlays, The Hub, and full OBS support ',
      subtitleHighlight: 'completely free',
      subtitlePart2: '. No paid tiers, no locked widgets, and no credit card.',
      buttonLabel: 'Download free for Windows',
      specsLine: '100% free • Windows 10 / 11 • 160 MB ZIP • No administrator rights',
    },
    footer: {
      backToTopAria: 'Halfsec — Back to top',
      navAria: 'Footer links',
      legalNotice:
        'Driver names, lap times, sessions, chat messages, and songs shown in screenshots are sample data. Halfsec is an independent project and is not affiliated with or endorsed by iRacing.com Motorsport Simulations.',
    },
  },
  es: {
    meta: {
      title: 'Halfsec — Overlays para iRacing',
    },
    nav: {
      homeAria: 'Halfsec — Inicio',
      mainNavAria: 'Navegación principal',
      links: {
        overlays: 'Overlays',
        hub: 'El Hub',
        obs: 'OBS',
        performance: 'Rendimiento',
      },
      githubAria: 'Repositorio en GitHub',
      githubRepoLabel: 'Repositorio en GitHub',
      versionTitle: 'Ver última versión en GitHub',
      downloadCta: 'Descargar gratis',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      langSwitchAria: 'Cambiar idioma',
    },
    hero: {
      pillFree: '100% Gratis para iRacing',
      headlineLine1: 'Telemetría clara.',
      headlineLine2: 'Cero distracción.',
      tagline: 'Leé la carrera en medio segundo.',
      subtitle:
        '16 overlays nativos que leen directo de la memoria compartida a 60 Hz, consumen menos del 1% de tu CPU y se configuran al instante.',
      primaryCta: 'Descargar gratis para Windows',
      secondaryCta: 'Ver los 16 overlays',
      reqFree: '100% gratis, sin suscripciones',
      reqSpecs: 'Windows 10/11 • 158 MB ZIP • Se actualiza sola.',
      releaseNotes: 'Notas de la versión',
      imageAlt:
        'Vista en pista de Halfsec mostrando Standings, Clima, Stint, Mapa de pista, Inputs, Combustible y Relative',
    },
    metrics: {
      sectionAria: 'Métricas clave de rendimiento',
      items: [
        {
          value: '< 1% CPU',
          label: 'en CPUs de 16 núcleos',
        },
        {
          value: '1 ms',
          label: 'cálculo por cuadro',
        },
        {
          value: '60 Hz',
          label: 'lectura directa de memoria',
        },
        {
          value: '471',
          label: 'pistas dibujadas · las nuevas en tu 1ª vuelta',
        },
      ],
    },
    overlays: {
      eyebrow: 'Los 16 overlays',
      heading: 'Cada dato en su lugar',
      subtitle:
        'Activá solo los módulos que usás en pista. Todos mantienen la misma escala visual y se configuran por categoría.',
      tabsAria: 'Categorías de overlays',
      formatGroupAria: 'Formato de',
      imageAltPrefix: 'Overlay de Halfsec:',
      categories: {
        pista: 'Pista',
        tuAuto: 'Tu auto',
        ritmoNafta: 'Ritmo y nafta',
        carrera: 'Carrera',
        stream: 'Stream',
      },
      items: {
        standings: {
          name: 'Standings',
          description:
            'Soporte multiclase y por equipos con SOF, iRating, diferencias por sector y paradas.',
        },
        relative: {
          name: 'Relative',
          description:
            'Distancia en segundos a los autos cercanos, rezagados e incidentes.',
        },
        radar: {
          name: 'Radar',
          description:
            'Barras laterales de proximidad para correr puerta a puerta sin estorbar.',
        },
        trackMap: {
          name: 'Track Map',
          description:
            '471 pistas ya dibujadas; las que falten se dibujan solas en tu primera vuelta.',
        },
        pedals: {
          name: 'Pedals',
          description:
            'Arcos de freno, acelerador y embrague con marcha, velocidad y volante.',
        },
        inputGraph: {
          name: 'Input Graph',
          description:
            'Trazo continuo a 60 Hz de pedales, modulación y activación de ABS.',
        },
        carBar: {
          name: 'Car Bar',
          description:
            'Estado de limitador, luces y ABS con ajuste vivo de BB, TC y mapa.',
        },
        pit: {
          name: 'Pit',
          description:
            'Velocidad vs. límite de boxes, distancia al cajón y servicio pedido.',
        },
        delta: {
          name: 'Delta',
          description:
            'Barra en vivo contra tu mejor vuelta, último registro y tiempo proyectado.',
        },
        fuel: {
          name: 'Fuel',
          description:
            'Aprende consumo por auto y pista ignorando vueltas con amarilla o boxes.',
        },
        stintAnalyzer: {
          name: 'Stint Analyzer',
          description:
            'Vuelta a vuelta del stint con promedio, mejor registro e invalidadas.',
        },
        session: {
          name: 'Session',
          description:
            'Tiempo restante, vueltas estimadas, reloj de sesión y barra de avance.',
        },
        flags: {
          name: 'Flags',
          description:
            'Banderas de pista en tiempo real con indicador de sector afectado.',
        },
        weather: {
          name: 'Weather',
          description:
            'Temperatura de pista y aire con tendencia, goma acumulada y viento.',
        },
        twitchChat: {
          name: 'Chat de Twitch',
          description:
            'Mensajes, suscripciones y menciones de tu canal en formato compacto o ancho.',
          variants: { compact: 'Compacto', wide: 'Ancho' },
        },
        music: {
          name: 'Music',
          description:
            'Canción y progreso actual en Windows con 3 formatos: cápsula, barra o portada.',
          variants: { pill: 'Cápsula', strip: 'Barra', cover: 'Portada' },
        },
      },
    },
    hub: {
      eyebrow: 'El Hub',
      heading: 'Control total fuera y dentro del auto',
      subtitle:
        'Una aplicación nativa rápida para configurar perfiles, probar tu pantalla sin abrir el simulador y revisar cada tanda.',
      tabsAria: 'Vistas de El Hub',
      toolbarRoot: 'El Hub',
      themeSwitchAria: 'Alternar tema de la captura del Hub',
      darkLabel: 'Oscuro',
      lightLabel: 'Claro',
      darkLightHint: 'Oscuro / Claro',
      darkOnlyBadge: 'Captura en modo oscuro',
      screenshotAltPrefix: 'Captura real de El Hub —',
      modeDark: 'modo oscuro',
      modeLight: 'modo claro',
      tabs: {
        home: {
          label: 'Resumen',
          description:
            'Tu última sesión, evolución de iRating en los últimos 7 días, mejores vueltas y estado general.',
        },
        preview: {
          label: 'Vista previa',
          description:
            'Modo Test integrado con datos de ejemplo para diseñar y revisar tu pantalla sin abrir iRacing.',
        },
        standings: {
          label: 'Ajustes por overlay',
          description:
            'Perfiles automáticos por sesión (Práctica, Qualy, Carrera), ajustes por auto y soporte para carreras por equipo.',
        },
        search: {
          label: 'Buscador rápido',
          description:
            'Encontrá cualquier overlay, ajuste o acción al instante desde el teclado sin recorrer menús.',
        },
        sessions: {
          label: 'Historial',
          description:
            'Registro local de sesiones con posición, mejor vuelta, incidentes, iRating y consumo promedio.',
        },
      },
      editLayout: {
        eyebrow: 'Edit Layout',
        heading: 'Arrastrá, estirá con imán y elegí tu estilo',
        bodyPart1:
          'Acomodá cada overlay directo sobre la pantalla: arrastrá para ubicarlo, estirá desde cualquier esquina y apoyate en el ',
        bodyHighlight: 'imán a los bordes',
        bodyPart2: ' para que todo quede alineado al píxel (o mantené ',
        bodyPart3: ' para movimiento libre).',
        bulletSnap: 'Guías magnéticas a bordes y coordenadas exactas en vivo.',
        stylesHeading: '3 estilos visuales incluidos',
        stylesTag: 'Sólido o Acrylic Win 11',
        stylesNotePart1: 'Cada look permite elegir ',
        stylesNoteHighlight: 'fondo sólido o vidrio (Acrylic de Windows 11)',
        stylesNotePart2:
          ' con opacidad regulable, incluyendo soporte completo para carreras por equipo.',
        styles: {
          classic: 'Contraste puro 80%',
          graphite: 'Gris técnico neutro',
          paper: 'Claro de alta lectura',
        },
        statusDrag: 'Arrastre activo · X 220 Y 170 · Imán habilitado',
        statusOverview: 'Modo edición · Escala y bordes activos',
        shotsAria: 'Capturas de Edit Layout',
        shotDragBtn: 'Imán en vivo',
        shotOverviewBtn: 'Vista completa',
        shotDragAlt:
          'Edit Layout en iRacing arrastrando Standings con guías magnéticas y coordenadas exactas',
        shotOverviewAlt:
          'Edit Layout en iRacing mostrando todos los overlays con manejadores de tamaño en las esquinas',
      },
    },
    colorSystem: {
      eyebrow: 'Lectura en carrera',
      heading: 'El color solo aparece cuando hay que actuar',
      subtitle:
        'Fondo oscuro neutro, números grandes y cero decoración innecesaria. Elegí un estado para ver cómo responde cada overlay en pista:',
      tabsAria: 'Estados visuales de los overlays',
      watchLabel: 'Qué mirar:',
      imageAltState: 'mostrando estado:',
      states: {
        verde: {
          colorLabel: 'Verde',
          meaningTitle: 'Ritmo y nafta OK',
          description: 'Bajaste tu vuelta o llegás cómodo al final.',
          watchHint:
            'Mirá el -0.31 y la barra verde en Delta: confirmás en una décima de segundo que venís bajando tu mejor vuelta y que el ritmo es sólido.',
        },
        amarillo: {
          colorLabel: 'Amarillo',
          meaningTitle: 'Alerta en pista',
          description: 'Bandera amarilla en sector o activación de ABS.',
          watchHint:
            'Flags aísla la bandera amarilla junto al sector exacto (S2) para que levantes o prepares la trazada sin leer texto de más.',
        },
        ambarRojo: {
          colorLabel: 'Ámbar / Rojo',
          meaningTitle: 'Acción inmediata',
          description: 'Ventana de boxes, falta nafta o PIT NOW.',
          watchHint:
            'En Pit ubicás la marca de frenado (BRAKE AT 24 m) antes del cajón; en Fuel controlás la ventana de parada y la recarga exacta cuando el margen se acorta.',
        },
        azul: {
          colorLabel: 'Azul',
          meaningTitle: 'Tu posición',
          description: 'Te ubica al instante en el mapa entre el tráfico.',
          watchHint:
            'Tu marcador resaltado en azul te separa de inmediato del pelotón en Track Map para leer tráfico y elegir en qué hueco volver a pista.',
        },
        violeta: {
          colorLabel: 'Violeta',
          meaningTitle: 'Vuelta rápida',
          description: 'Referencia inmediata del mejor registro de la sesión.',
          watchHint:
            'Sobre el fondo neutro del Stint Analyzer, tus vueltas personales y la vuelta rápida absoluta de la sesión se distinguen sin perder lectura en stints largos.',
        },
      },
    },
    obs: {
      eyebrow: 'Listo para streamers · OBS',
      heading: 'Tu pantalla limpia, tu stream completo',
      bodyPart1:
        'El servidor local integrado envía tus overlays directo a OBS como ',
      bodySource: 'Browser Source',
      bodyPart2: ', y te deja elegir ',
      bodyHighlight:
        'qué overlays van a tu pantalla y cuáles salen solo en el stream.',
      features: [
        {
          title: 'Elegí qué ves vos y qué ve tu stream',
          description:
            'Configurá cada módulo por separado: en tu pantalla y en el stream, solo en tu monitor para correr limpio o exclusivo para la audiencia en OBS.',
        },
        {
          title: 'Todos juntos o uno por uno',
          description:
            'Cargá una única Browser Source con tu disposición completa a resolución nativa o copiá el link individual de cada overlay.',
        },
        {
          title: 'Sin capturar ventanas',
          description:
            'Olvidate de recortar capturas de juego o lidiar con bordes: movés un overlay con Edit Layout y OBS actualiza su posición al instante.',
        },
      ],
      hubShotAlt:
        'Configuración de Stream para OBS en El Hub mostrando el ruteo independiente por overlay entre pantalla y stream',
      chatCardLabel: 'Chat de Twitch',
      chatCardBadge: 'Pantalla + Stream',
      chatShotAlt: 'Overlay de Chat de Twitch renderizado sobre la cabina en pista',
      musicCardLabel: 'Music en vivo',
      musicCardBadge: 'Solo Stream',
      musicPillAlt: 'Overlay de Music en formato cápsula sobre la pista',
      musicStripAlt: 'Overlay de Music en formato barra compacta sobre la pista',
    },
    performance: {
      eyebrow: 'Ingeniería y rendimiento',
      heading: 'Diseñada para no tocar tus FPS',
      subtitle:
        'Ejecución nativa en Windows pensada para carreras largas, grillas llenas y simuladores exigentes con VR o triples.',
      card1: {
        tag: 'Medido en carrera real',
        specPill: '60 autos · 14 overlays',
        unitLead: 'de un solo núcleo',
        unitHighlight: '(< 1% en un CPU de 16 núcleos)',
        bodyPart1: 'Medición real en pista con grilla completa de ',
        bodyCars: '60 autos en pista',
        bodyAnd: ' y ',
        bodyOverlays: '14 overlays prendidos',
        bodyPart2: ' en simultáneo.',
        coreTitle: 'Distribución en CPU de 16 núcleos',
        coreTotal: 'Total < 1% CPU',
      },
      card2: {
        tag: 'Telemetría a 60 Hz',
        perFrame: 'por cuadro',
        description:
          'Lectura directa de la memoria compartida de iRacing a 60 Hz, sin intermediarios de red ni latencia perceptible en pantalla.',
        calcLabel: 'Cálculo: 1.0 ms',
        windowLabel: 'Ventana 60 Hz: 16.67 ms',
        budgetFree: '94% del presupuesto por cuadro queda libre',
      },
      card3: {
        tag: 'Eficiencia estricta',
        heading: 'Cero consumo en reposo',
        description:
          'Si un overlay está apagado, no consume nada. Si minimizás el Hub, no hace trabajo de fondo.',
        statOffLabel: 'Overlay apagado',
        statOffValue: '0% CPU',
        statMinLabel: 'Hub minimizado',
        statMinValue: '0 ciclos',
      },
      card4: {
        tag: 'Instalación limpia',
        heading: 'Liviana y sin fricción',
        description:
          'Descarga de 160 MB (375 MB instalada). Windows 10 y 11, sin permisos de administrador y sin peleas con el antivirus.',
        badges: [
          '160 MB descarga',
          '375 MB instalada',
          'Windows 10 / 11',
          'Sin permisos Admin',
        ],
      },
    },
    privacy: {
      eyebrow: 'Privacidad y arquitectura',
      heading: 'Tu telemetría no sale de tu PC',
      col1: {
        title: '100% local en pista',
        description:
          'Lee directo de la memoria de iRacing. Solo usa internet para el chat de Twitch, actualizaciones y cuentas.',
      },
      col2: {
        title: 'Cuenta gratis y simple',
        description:
          'Cuenta gratuita mediante Supabase con email/contraseña o Google, sin formularios largos ni costos ocultos.',
      },
      col3: {
        title: 'Firmadas + rollback automático',
        bodyPart1: 'Actualizaciones con firma ',
        bodyPart2: ' desde ',
        bodyPart3:
          ': si una falla al arrancar, vuelve sola a la anterior.',
      },
    },
    upcoming: {
      badge: 'Próximamente',
      heading: 'Ingeniero de carrera con IA por radio',
      description:
        'Hablale por radio en medio de la carrera para consultar ritmo, nafta o estrategia sin sacar la vista de la pista.',
    },
    finalCta: {
      heading: 'Probala en tu próxima carrera',
      subtitlePart1: 'Incluye los 16 overlays, El Hub completo y el soporte para OBS ',
      subtitleHighlight: 'totalmente gratis',
      subtitlePart2: '. Sin planes pagos, sin funciones bloqueadas y sin tarjeta.',
      buttonLabel: 'Descargar gratis para Windows',
      specsLine:
        '100% gratis • Windows 10 / 11 • 160 MB ZIP • Sin permisos de administrador',
    },
    footer: {
      backToTopAria: 'Halfsec — Volver arriba',
      navAria: 'Enlaces del pie de página',
      legalNotice:
        'Los pilotos, tiempos, sesiones, mensajes del chat y canciones mostrados en las capturas son datos de ejemplo. Halfsec es un proyecto independiente y no está afiliado oficialmente a iRacing.com Motorsport Simulations.',
    },
  },
}

export interface LanguageContextValue {
  lang: Language
  setLang: (lang: Language) => void
  t: Translations
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
