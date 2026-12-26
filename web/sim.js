const S = (() => {
  const TU = typeof process !== "undefined" && process.env ? process.env : {}, TAU = Math.PI * 2, END = 540;
  const rnd = (a = 1, b = 0) => b + Math.random() * (a - b), pick = (a) => a[Math.random() * a.length | 0], hyp = Math.hypot, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const W = {
    trompo: { n: "Trompo", t: "Tasajos que giran contigo y paran flashazos. El que tapa uno se apaga 3 segundos.", c: [2, 2, 3, 3, 4, 5], d: 9, cd: 0, u: "tasajo", ev: { p: "pina", n: "Tornado de pastor", t: "Ocho tasajos en espiral que jalan a la gente hacia el filo.", h: "El trompo extra\xF1a algo amarillo." } },
    tortilla: { n: "Tortilla b\xFAmeran", t: "Sale al m\xE1s cercano y regresa, atravesando a todos.", c: [1, 1, 2, 2, 3, 3], d: 15, cd: 1.45, u: "tortilla", ev: { p: "comal", n: "Reci\xE9n hechecitas", t: "Ocho tortillas ardiendo en todas direcciones.", h: "La tortilla fr\xEDa es delito." } },
    molca: { n: "Molcajete", t: "Bombas de salsa que dejan charcos ardiendo.", c: [1, 2, 2, 3, 3, 4], d: 15, cd: 2.1, u: "bomba", ev: { p: "limon", n: "Salsa brava", t: "Bombas enormes con 40% de cr\xEDtico y charcos que no se apagan.", h: "A toda salsa le falta acidez." } },
    machete: { n: "Machete", t: "Tajo ancho hacia donde est\xE1 la bronca. Empuja.", c: [1, 1, 1, 2, 2, 2], d: 25, cd: 1.1, u: "tajo por la espalda", ev: { p: "cafe", n: "Turno doble", t: "Giro completo sin parar que te cura al cortar.", h: "Un taquero desvelado corta m\xE1s r\xE1pido." } },
    elote: { n: "Elotero", t: "Escopetazo de granos al m\xE1s cercano.", c: [4, 5, 6, 7, 8, 10], d: 7.5, cd: 1.25, u: "grano", ev: { p: "caldo", n: "Esquite sin fin", t: "Espiral infinita de granos calientes que dejan lento.", h: "Desgrana el elote y s\xEDrvelo en vaso, con su caldito." } },
    horchata: { n: "Horchata", t: "Ola helada: pega y deja lentos a los de cerca.", c: [1, 1, 1, 1, 1, 1], d: 12, cd: 2.7, ev: { p: "mandil", n: "Vitrolero bendito", t: "Aura helada permanente que te cura poquito a poquito.", h: "El vitrolero necesita quien lo cuide sin mancharse." } },
    perro: { n: "Firulais", t: "Muerde por su cuenta. No obedece a nadie.", c: [1, 1, 2, 2, 2, 3], d: 17, cd: 0, u: "perrito", ev: { p: "bocina", n: "Perreo intenso", t: "Cinco perros con cumbia: muerden en bola y al doble.", h: "Hasta el suelo, hasta el suelo." } },
    gas: { n: "Tanque de gas", t: "Lo dejas en el piso y truena cuando se acercan.", c: [1, 1, 1, 2, 2, 3], d: 46, cd: 3.1, u: "tanque", lock: "tres", ev: { p: "comal", n: "Protecci\xF3n Civil", t: "Cada tanque explota en cadena cuatro veces m\xE1s.", h: "Gas junto al fuego. \xBFQu\xE9 podr\xEDa salir mal?" } },
    abuela: { n: "La Abuela", t: "Chancla teledirigida al m\xE1s fuerte que vea.", c: [1, 1, 2, 2, 3, 3], d: 42, cd: 1.7, u: "chancla", lock: "tresc", ev: { p: "vela", n: "Rosario de las 3", t: "Lluvia de ocho chanclas benditas.", h: "La fe mueve chanclas." } },
    cazo: { n: "Cazo de carnitas", t: "Cae del cielo donde hay m\xE1s gente.", c: [1, 1, 1, 2, 2, 3], d: 62, cd: 3.4, u: "cazo", lock: "insp", ev: { p: "propina", n: "Surtida con todo", t: "Cinco cazos seguidos que a veces sueltan tacos.", h: "Si dejas buena propina, te sirven surtida." } }
  };
  W.cohete = { n: "Cohet\xF3n", t: "Vuela a media horda y truena en chispas.", c: [1, 1, 2, 2, 3, 3], d: 24, cd: 1.85, u: "cohet\xF3n", lock: "tian", ev: { p: "bocina", n: "Castillo de pirotecnia", t: "Cohetones en espiral, sin descanso, con lluvia de chispas.", h: "Fiesta con buen volumen termina tronando en el cielo." } };
  W.chesco = { n: "Chesco agitado", t: "Chorro a presi\xF3n hacia donde caminas. T\xFA apuntas.", c: [1, 1, 2, 2, 3, 3], d: 8, cd: 0.15, u: "chorro", lock: "noche", ev: { p: "limon", n: "Chesco preparado", t: "Cuatro chorros en cruz que empujan y aturden.", h: "Con lim\xF3n y sal, el refresco se pone serio." } };
  W.escoba = { n: "Escoba", t: "Barrida al frente: empuja a todos y borra cualquier disparo.", c: [1, 1, 1, 2, 2, 2], d: 19, cd: 2.3, u: "barrida hacia atr\xE1s", lock: "p2", ev: { p: "arbol", n: "Barrida de brujas", t: "Barridas ardiendo en las cuatro direcciones.", h: "Escoba, noche y algo que pica." } };
  const PL = {
    huarache: { a: "tortilla", b: "machete", n: "Huarache giratorio", t: "Las tortillas ardiendo giran contigo, te curan y paran flashazos. La que tapa uno se apaga 3 segundos.", h: "La tortilla quiere bailar con el filo.", s: { heal: 1, burn: 0.3 } },
    volcan: { a: "trompo", b: "molca", n: "Pastor volc\xE1nico", t: "El tornado va regando charcos de salsa hirviendo.", h: "Pastor ba\xF1ado en rojo.", s: { zn: 1 } },
    gringa: { a: "trompo", b: "tortilla", n: "Gringa infernal", t: "Todo lo que toca arde, y 20% m\xE1s de cr\xEDtico.", h: "Pastor y tortilla se entienden en ingl\xE9s.", s: { burn: 0.5, crit: 0.2 } },
    infierno: { a: "molca", b: "elote", n: "Esquite del infierno", t: "Los granos dejan ardiendo a quien toquen.", h: '"\xBFChilito, joven?"', s: { burn: 0.7 } },
    kermes: { a: "elote", b: "chesco", n: "Kerm\xE9s a presi\xF3n", t: "Granos y chorros que aturden al pegar.", h: "Antojo y refresco, combo de kerm\xE9s.", s: { stun: 0.25, crit: 0.1 } },
    jauria: { a: "perro", b: "abuela", n: "La jaur\xEDa de la Abuela", t: "Cada mordida llama otra chancla.", h: "A ella s\xED la obedecen.", s: { ch: 1 } },
    misterio: { a: "perro", b: "machete", n: "\xBFDe qu\xE9 es la carne?", t: "Mejor no preguntes: muerden, cortan y te curan.", h: "El taquero y el callejero guardan un secreto.", s: { heal: 1, crit: 0.15 } },
    patronal: { a: "gas", b: "cohete", n: "Fiesta patronal", t: "Los que tumban truenan y se llevan a los de junto.", h: "Todo lo que truena, junto.", s: { bk: 1 } },
    riesgo: { a: "cazo", b: "gas", n: "Carnitas de alto riesgo", t: "Donde pega un cazo aparece otro tanque.", h: "El cazo hierve con algo m\xE1s fuerte que le\xF1a.", s: { mine: 1 } },
    domingo: { a: "cazo", b: "horchata", n: "Domingo familiar", t: "Los cazos congelan y toda la mesa te cura.", h: "Carnitas con agua fresca.", s: { slow: 2, heal: 1 } },
    bendicion: { a: "horchata", b: "abuela", n: "Bendici\xF3n helada", t: "Los lentos reciben 60% m\xE1s de estos golpes.", h: "La Abuela tambi\xE9n lleva su vitrolero.", s: { slow: 1.5, vul: 1 } },
    volador: { a: "cohete", b: "molca", n: "Volc\xE1n de feria", t: "Cada cohet\xF3n deja un charco encendido.", h: "Salsa que sale volando.", s: { zn: 1, crit: 0.1 } },
    loca: { a: "chesco", b: "horchata", n: "Agua loca", t: "Chorros que congelan y pegan cr\xEDtico.", h: "Dos bebidas que nadie deber\xEDa mezclar.", s: { slow: 2, vul: 1 } },
    maciza: { a: "machete", b: "cazo", n: "Surtida maciza", t: "35% de cr\xEDtico en cada corte y cada cazo.", h: "Alguien tiene que picar las carnitas.", s: { crit: 0.35 } },
    basura: { a: "escoba", b: "perro", n: "El cami\xF3n de la basura", t: "Barridas y mordidas que aturden y te curan.", h: "Barren temprano y los perros corren atr\xE1s.", s: { stun: 0.2, heal: 1 } },
    combinado: { n: "Plato combinado", t: "Dos recetas en un solo plato, mucho m\xE1s fuertes.", s: {} }
  };
  const TR = {
    prisa: { n: "Salsa de la que pica", g: "Pegas 15% m\xE1s", p: "todos corren 5% m\xE1s", s: { might: 0.15, esp: 0.05 }, i: "habanera" },
    chan: { n: "Chancla de repuesto", g: "La chancla carga al doble", p: "pierdes 20 de vida m\xE1xima", s: { ck: 1, hp: -20 }, i: "abuela" },
    vidrio: { n: "Turno sin mandil", g: "Atacas 12% m\xE1s r\xE1pido", p: "te pegan 12% m\xE1s fuerte", s: { haste: 0.12, inn: 0.12 }, i: "mandil" },
    panza: { n: "Doble cena", g: "+35 de vida m\xE1xima", p: "caminas 4% m\xE1s lento", s: { hp: 35, speed: -0.04 }, i: "caldo" },
    filo: { n: "Cuchillo robado", g: "+8% de cr\xEDtico", p: "aguantan 8% m\xE1s", s: { crit: 0.08, ehp: 0.08 }, i: "machete" },
    comal: { n: "Comal prestado", g: "+10% de \xE1rea", p: "los pesados salen 15% m\xE1s seguido", s: { area: 0.1, elf: 0.15 }, i: "comal" },
    suero: { n: "Suero de la farmacia", g: "Te curas 1 de vida por segundo", p: "los tacos curan la mitad", s: { regen: 1, tk: 1 }, i: "horchata" },
    fama: { n: "Se corri\xF3 la voz", g: "Pegas 20% m\xE1s", p: "llega 12% m\xE1s gente", s: { might: 0.2, dens: 0.12 }, i: "bocina" }
  };
  const ANT = {
    arma: { n: "Arma curada", t: "Tu arma inicial sale en nivel 3", c: 80, i: "machete" },
    ingr: { n: "Mandado hecho", t: "Sales con el ingrediente de tu arma inicial", c: 120, i: "pina" },
    rr: { n: "Carta abierta", t: "+3 cambios de cartas", c: 60, i: "queso" },
    hp: { n: "Pancita de las 2", t: "+40 de vida toda la noche", c: 70, i: "caldo" },
    chan: { n: "Chancla nueva", t: "Sale cargada y carga 30% m\xE1s r\xE1pido", c: 70, i: "abuela" },
    xp: { n: "Cafecito doble", t: "+20% de experiencia", c: 100, i: "cafe" }
  };
  const MOD = {
    clasicos: { n: "Sin los cl\xE1sicos", t: "Hoy no hay molcajete, tortillas ni trompo.", g: 300, ban: ["molca", "tortilla", "trompo"] },
    perro: { n: "Puro perro", t: "Sales con Firulais nivel 3 y solo te cabe un arma m\xE1s.", g: 270, mw: 2, w0: "perro", l0: 3 },
    luz: { n: "Se fue la luz", t: "Solo ves lo que tienes cerca.", g: 270 },
    chancla: { n: "Se rompi\xF3 la chancla", t: "Hoy no hay chanclazo que te salve.", g: 300 },
    tres: { n: "Carrito chiquito", t: "Solo te caben 3 armas y 3 ingredientes.", g: 330, mw: 3, mp: 3 },
    vidrio: { n: "De vidrio", t: "La mitad de vida y pegas 50% m\xE1s.", g: 270, s: { might: 0.5 }, hp: 0.5 },
    prisa: { n: "Todos traen prisa", t: "La gente camina 20% m\xE1s r\xE1pido y aprendes 25% m\xE1s.", g: 270, sp: 1.2, s: { xp: 0.25 } },
    ayuno: { n: "Ayuno", t: "Nada te cura en toda la noche.", g: 270 },
    pesados: { n: "Puro pesado", t: "Sale un pesado cada 24 segundos.", g: 300 },
    una: { n: "Especialista", t: "Una sola arma, que pega 2.5 veces m\xE1s.", g: 240, mw: 1, s: { might: 1.5 } },
    palomas: { n: "Noche de palomas", t: "Parvadas a cada rato.", g: 300 }
  };
  const PREM = ["Taquero: Do\xF1a Concha", "Ingrediente: Chile de \xE1rbol", "Arma: Escoba", "Taquero: El Catr\xEDn", "Calle: El Pante\xF3n", "El Due\xF1o del Local y su bomb\xEDn"];
  const CH = { chuy: ["Chanclazo cl\xE1sico", "Golpe parejo a todos los de cerca."], guera: ["Anillo de fuego", "Pega menos, pero todo queda ardiendo."], beto: ["Embestida", "Te lanzas hacia donde caminas y arrollas sin que te toquen."], concha: ["Lluvia de chanclas", "Doce chanclas sobre los de alrededor."], catrin: ["Baile de muertos", "Los que caen truenan y se llevan a otros."] };
  const CM = { fuerza: ["Suela de llanta", "Pega 30% m\xE1s", 9], alcance: ["Talla 45", "20% m\xE1s alcance", 4], carga: ["Mu\xF1eca suelta", "Carga 25% m\xE1s r\xE1pido", 4], iman: ["Barrida", "Tambi\xE9n recoge toda la experiencia", 1], cura: ["Sobada", "Te cura 1 por cada 2 golpeados, hasta 30", 1], eco: ["De ida y vuelta", "Se repite al instante, con la mitad de fuerza", 1] };
  const RK = [["Chal\xE1n", "Avienta limones"], ["Ayudante", "Avienta dos y m\xE1s seguido"], ["Taquero", "Te suelta un taco de vez en cuando"], ["Maestro", "Pegas 10% m\xE1s y aturde con su grito"]], RKT = [55, 80, 110];
  const MAPS = [{ n: "La Cuadra", t: "La calle de siempre." }, { n: "El Tianguis", t: "M\xE1s huacales y toritos de pirotecnia que queman a todos, t\xFA incluido.", lock: "insp" }, { n: "El Pante\xF3n", t: "Aparecen ofrendas: aguanta adentro y te curan y cargan la chancla, pero llaman gente.", lock: "p4" }];
  const P = {
    pina: { n: "Pi\xF1a", t: "+12% de da\xF1o", s: { might: 0.12 } },
    limon: { n: "Limones", t: "+6% de cr\xEDtico", s: { crit: 0.06 } },
    bocina: { n: "Bocina", t: "Atacas 9% m\xE1s r\xE1pido", s: { haste: 0.09 } },
    comal: { n: "Comal", t: "+10% de \xE1rea", s: { area: 0.1 } },
    cafe: { n: "Caf\xE9 de olla", t: "Caminas 7% m\xE1s r\xE1pido", s: { speed: 0.07 } },
    caldo: { n: "Caldito de res", t: "+20 de vida m\xE1xima y te curas solo", s: { hp: 20, regen: 0.35 } },
    mandil: { n: "Mandil", t: "Recibes 8% menos da\xF1o", s: { armor: 0.08 } },
    vela: { n: "San Juditas", t: "+10% de experiencia y suerte", s: { xp: 0.1, luck: 0.12 }, lock: "evo" },
    propina: { n: "Bote de propinas", t: "+35% de im\xE1n y +15% de feria", s: { mag: 0.35, coin: 0.15 }, lock: "feria" },
    arbol: { n: "Chile de \xE1rbol", t: "+20% de ardor y +4% de cr\xEDtico", s: { burn: 0.2, crit: 0.04 }, lock: "p1" }
  };
  const HERO = {
    chuy: { n: "Don Chuy", w: "trompo", t: "Empieza con el trompo. Pega 10% m\xE1s.", s: { might: 0.1 } },
    guera: { n: "La G\xFCera", w: "molca", t: "Empieza con el molcajete. Lo que arde, arde 70% m\xE1s.", s: { burn: 0.7 }, lock: "insp" },
    beto: { n: "El Beto", w: "machete", t: "Empieza con el machete. Corre 12% m\xE1s y aguanta m\xE1s.", s: { speed: 0.12, hp: 25 }, lock: "sueg" },
    concha: { n: "Do\xF1a Concha", w: "abuela", t: "Empieza con La Abuela. Sube de nivel 25% m\xE1s r\xE1pido, con 60 de vida.", s: { xp: 0.25, hp: -40 }, lock: "gana" },
    catrin: { n: "El Catr\xEDn", w: "cohete", t: "Empieza con el Cohet\xF3n. Cada 100 tumbados pega 1.5% m\xE1s, con 80 de vida.", s: { hp: -20 }, lock: "p3" }
  };
  const LIB = {
    filo: { n: "Cuchillos afilados", t: "+5% de da\xF1o", m: 5, c: 60, s: { might: 0.05 } },
    aguante: { n: "Buen desayuno", t: "+10 de vida", m: 5, c: 50, s: { hp: 10 } },
    tenis: { n: "Tenis buenos", t: "+3% de velocidad", m: 5, c: 50, s: { speed: 0.03 } },
    escuela: { n: "Colmillo", t: "+5% de experiencia", m: 5, c: 80, s: { xp: 0.05 } },
    iman: { n: "Ojo de \xE1guila", t: "+20% de im\xE1n", m: 3, c: 60, s: { mag: 0.2 } },
    otra: { n: "Mejor \xE9chame otras", t: "+1 cambio de cartas por noche", m: 3, c: 90, s: { rr: 1 } },
    santo: { n: "Santo de cabecera", t: "Revives una vez por noche", m: 1, c: 700, s: { rev: 1 } }
  };
  const RETO = {
    tres: { t: "Aguanta 3 minutos", r: "w:gas", f: (G) => G.t / 180 },
    tresc: { t: "Tumba 300 en una noche", r: "w:abuela", f: (G) => G.kills / 300 },
    evo: { t: "Descubre una receta", r: "p:vela", f: (G) => G.evos },
    insp: { t: "G\xE1nale al Inspector", r: "w:cazo,h:guera", f: (G) => G.bk.inspector ? 1 : 0 },
    feria: { t: "Junta 150 de feria en una noche", r: "p:propina", f: (G) => G.coin / 150 },
    sueg: { t: "G\xE1nale a la Suegra", r: "h:beto", f: (G) => G.bk.suegra ? 1 : 0 },
    gana: { t: "Gana una noche", r: "h:concha", f: (G) => G.won ? 1 : 0 },
    combo: { t: "Combo de 300", r: "$150", f: (G) => G.best / 300 },
    dos: { t: "Dos recetas en una noche", r: "$200", f: (G) => G.evos / 2 },
    mil: { t: "Tumba 1500 en una noche", r: "$300", f: (G) => G.kills / 1500 },
    cuatro: { t: "Cuatro recetas en una noche", r: "$500", f: (G) => G.evos / 4 },
    tian: { t: "Aguanta 3 minutos en el Tianguis", r: "w:cohete", f: (G) => G.map === 1 ? G.t / 180 : 0 },
    noche: { t: "Cumple un reto de la noche", r: "w:chesco", f: (G) => G.modok ? 1 : 0 },
    cinco: { t: "Descubre 5 recetas en total", r: "e:2", f: (G) => Object.keys(G.known).length / 5 },
    chalan: { t: "Lleva a tu chal\xE1n hasta Maestro", r: "e:2", f: (G) => G.mae ? 1 : 0 },
    dueno: { t: "G\xE1nale al Due\xF1o del Local", r: "l:bombin", f: (G) => G.bk.dueno ? 1 : 0 },
    todas: { t: "Descubre 12 recetas", r: "e:4", f: (G) => Object.keys(G.known).length / 12 },
    sello: { t: "G\xE1nale al Inspector sin que te peguen", r: "e:2", f: (G) => G.limpio ? 1 : 0 },
    plato: { t: "Sirve un platillo legendario", r: "e:2", f: (G) => G.pls || 0 },
    cplatos: { t: "Tres platillos en una noche", r: "e:3", f: (G) => (G.pls || 0) / 3 }
  };
  const E = {
    crudo: { n: "El crudo", h: 11, s: 1.15, d: 7, x: 1, r: 0.3, w: 10, a: 0, tip: "Solo son peligrosos en bola. Mu\xE9vete en c\xEDrculos grandes." },
    godin: { n: "El god\xEDnez", h: 9, s: 2.15, d: 6, x: 1, r: 0.28, w: 5, a: 40, tip: "Corre m\xE1s que casi todos. D\xE9jalos venir y corta de lado." },
    influ: { n: "La influencer", h: 24, s: 1.3, d: 8, x: 3, r: 0.3, w: 1.3, a: 110, tip: "Te dispara flashazos de lejos. Ac\xE9rcate y ac\xE1bala primero." },
    mariachi: { n: "El mariachi", h: 45, s: 1.15, d: 10, x: 3, r: 0.33, w: 1.4, a: 140, tip: "Acelera a los que lo rodean. Es prioridad." },
    paloma: { n: "La paloma", h: 9, s: 3.3, d: 7, x: 1, r: 0.28, w: 0, a: 80, fly: 1, tip: "Vienen en parvada y en l\xEDnea recta. Hazte a un lado." },
    mamado: { n: "El mamado", h: 130, s: 1, d: 18, x: 7, r: 0.42, w: 1.3, a: 225, tip: "Se detiene, resopla y embiste derecho. Qu\xEDtate cuando veas la flecha." },
    compas: { n: "Los compadres", h: 60, s: 1.25, d: 11, x: 3, r: 0.38, w: 1.8, a: 250, tip: "Al caer se separan en dos." },
    dueno: { n: "El Due\xF1o del Local", h: 6200, s: 1.5, d: 28, x: 150, r: 0.75, w: 0, a: 1e9, boss: 1, tip: "Viene por la renta. Avienta contratos, embiste y cobra. Guarda la chancla para borrar papeles." },
    torito: { n: "El torito de pirotecnia", h: 1, s: 0, d: 0, x: 0, r: 1, w: 0, a: 1e9, tip: "Avisa con una franja en el piso. Qu\xEDtate y deja que queme a los dem\xE1s." },
    dorado: { n: "El de la quincena", h: 90, s: 2.5, d: 0, x: 4, r: 0.3, w: 0, a: 1e9 },
    inspector: { n: "Inspector de Salubridad", h: 1500, s: 1.25, d: 20, x: 40, r: 0.7, w: 0, a: 1e9, boss: 1, tip: "Avienta multas en c\xEDrculo y te clausura un arma. Pasa entre los papeles y tumba gente para arrancar el sello." },
    suegra: { n: "La Suegra", h: 4200, s: 1.45, d: 24, x: 70, r: 0.7, w: 0, a: 1e9, boss: 1, tip: "Embiste y trae cu\xF1ados. Qu\xEDtate de la flecha y p\xE9gale cuando frena." },
    ultima: { n: 'El de "la \xFAltima y nos vamos"', h: 6500, s: 1.5, d: 26, x: 120, r: 0.72, w: 0, a: 1e9, boss: 1, tip: "Avienta caguamas donde est\xE1s parado y se levanta dos veces. No te quedes quieto." }
  };
  const PIC = ["La noche tranquila", "Aguantan 35% m\xE1s", "Adem\xE1s pegan 50% m\xE1s", "Adem\xE1s corren 12% m\xE1s", "Adem\xE1s llega 35% m\xE1s gente y m\xE1s pesados", "Todo peor, y viene el Due\xF1o del Local"];
  const MAXW = 5, MAXP = 5, LW = 6, LP = 5, need = (l) => Math.round(4 + l * 2.6 + Math.max(0, l - 8) * 2.4 + Math.max(0, l - 20) * 4);
  function newRun(o) {
    const D = MOD[o.mod] || {}, G = { t: 0, map: o.map || 0, mod: MOD[o.mod] ? o.mod : null, mw: D.mw || MAXW, mp: D.mp || MAXP, tor: [], torT: 14, hero: o.hero, pic: o.pic, lib: o.lib || {}, ok: o.ok, known: { ...o.known }, x: 0, y: 0, fx: 1, fy: 0, mx: 0, my: 0, inv: 0, lv: 1, xp: 0, w: [], p: [], es: [], sh: [], zn: [], eb: [], tg: [], gm: [], it: [], dogs: [], ev: [], kills: 0, combo: 0, ct: 0, best: 0, coin: 0, chan: 0, cu: 0, fever: 0, evos: 0, pls: 0, tr: {}, cm: {}, cmq: 0, cs: { n: 0, k: 0 }, al: null, alT: rnd(85, 65), of: null, ofT: 30, ant: o.ant || [], sig: {}, newEvo: [], newPl: [], bk: {}, by: {}, hurtBy: {}, lvq: 0, id: 1, sp: 0, evT: 22, elT: 45, goT: rnd(100, 60), bi: 0, phase: "play", orb: 0, crT: 4, off: null };
    let k0 = D.w0 || HERO[o.hero].w;
    if (D.ban) {
      G.ok = { ...o.ok, w: o.ok.w.filter((k) => !D.ban.includes(k)) };
      if (D.ban.includes(k0)) k0 = "machete";
    }
    G.w.push({ k: k0, lv: Math.max(D.l0 || 1, G.ant.includes("arma") ? 3 : 1), cd: 0.3, hits: {} });
    if (G.ant.includes("ingr") && G.ok.p.includes(W[k0].ev.p)) G.p.push({ k: W[k0].ev.p, lv: 1 });
    if (G.ant.includes("chan")) G.chan = 1;
    stats(G);
    G.hp = G.st.hp;
    G.rr = 1 + G.st.rr + (G.ant.includes("rr") ? 3 : 0);
    G.rev = G.st.rev;
    return G;
  }
  function stats(G) {
    const s = { might: 1, crit: 0.03, haste: 1, area: 1, speed: 1, hp: 100, regen: 0, armor: 0, xp: 1, luck: 1, mag: 1, coin: 1, burn: 1, rr: 0, rev: 0, esp: 0, ehp: 0, inn: 0, dens: 0, elf: 0, ck: 0, tk: 0 }, add = (o, n = 1) => {
      for (const k in o) s[k] += o[k] * n;
    };
    add(HERO[G.hero].s);
    const D = MOD[G.mod];
    if (D == null ? void 0 : D.s) add(D.s);
    for (const p of G.p) add(P[p.k].s, p.lv);
    for (const k in G.lib) if (LIB[k]) add(LIB[k].s, G.lib[k]);
    for (const k in G.tr) add(TR[k].s, G.tr[k]);
    if (G.ant.includes("hp")) s.hp += 40;
    if (G.ant.includes("xp")) s.xp += 0.2;
    if (G.al && !G.al.w && !(G.al.dn > 0) && G.al.rk >= 3) s.might += 0.1;
    if (G.hero === "catrin") s.might += 0.015 * Math.floor((G.kills || 0) / 100);
    s.speed = Math.max(0.7, s.speed);
    s.hp = Math.max(30, s.hp);
    if (D == null ? void 0 : D.hp) s.hp = Math.round(s.hp * D.hp);
    const old = G.st;
    G.st = s;
    if (old && s.hp > old.hp) G.hp += s.hp - old.hp;
    if (old) G.hp = Math.min(G.hp, s.hp);
  }
  const grid = /* @__PURE__ */ new Map(), key = (x, y) => (Math.floor(x) + 5e3) * 10007 + Math.floor(y) + 5e3;
  function regrid(G) {
    grid.clear();
    for (const e of G.es) {
      const k = key(e.x, e.y), a = grid.get(k);
      a ? a.push(e) : grid.set(k, [e]);
    }
  }
  function near(x, y, r) {
    const o = [], R = r + 0.75;
    for (let i = Math.floor(x - R); i <= Math.floor(x + R); i++) for (let j = Math.floor(y - R); j <= Math.floor(y + R); j++) {
      const a = grid.get((i + 5e3) * 10007 + j + 5e3);
      if (a) {
        for (const e of a) if (!e.dead) {
          const q = r + e.r;
          if ((e.x - x) ** 2 + (e.y - y) ** 2 <= q * q) o.push(e);
        }
      }
    }
    return o;
  }
  function closest(G, x, y, R, n = 1) {
    const a = near(x, y, R);
    a.sort((p, q) => (p.x - x) ** 2 + (p.y - y) ** 2 - (q.x - x) ** 2 - (q.y - y) ** 2);
    return n === 1 ? a[0] : a.slice(0, n);
  }
  const PH = (G) => [1, 1.35, 1.5, 1.7, 2, 2.6][G.pic] * +(TU.PX || 1), PD = [1, 1.15, 1.5, 1.6, 1.8, 2.2], PV = [1, 1, 1.03, 1.12, 1.14, 1.2], PN = [1, 1.05, 1.1, 1.15, 1.35, 1.5];
  const hpT = (G) => {
    var _a;
    const m = G.t / 60, z = Math.max(0, m - 6);
    return (1 + z * +(TU.Z || 0.4)) * (1 + (((_a = G.st) == null ? void 0 : _a.ehp) || 0)) * (1 + m * +(TU.A || 0.7) + m * m * +(TU.B || 0.4) + m * m * m * +(TU.C || 0.16)) * PH(G);
  };
  function spawn(G, k, x, y, o = {}) {
    var _a, _b;
    const b = E[k], z = hpT(G);
    if (x == null) {
      const a = (_a = o.a) != null ? _a : rnd(TAU), R = o.R || G.R || 11;
      x = G.x + Math.cos(a) * R;
      y = G.y + Math.sin(a) * R;
    }
    const el = o.elite, hp = b.h * (b.boss ? (G.after ? z * 0.4 : PH(G)) * +(TU.BH || 2.4) * (1 + 0.35 * G.pls) * (k === "inspector" ? 1 : +(TU.B2 || 4)) : z) * (el ? 13 : 1);
    const e = { id: G.id++, k, x, y, hp, mx: hp, s: b.s * (((_b = MOD[G.mod]) == null ? void 0 : _b.sp) || 1) * (1 + G.st.esp) * +(TU.SP || 1.1) * (1 + G.t / 60 * +(TU.SG || 0.05)) * rnd(1.12, 0.9) * (el ? 0.9 : 1) * PV[G.pic], d: b.d * +(TU.D || 1.3) * (1 + Math.max(0, G.t / 60 - 6.5) * +(TU.DZ || 0.14)) * (1 + G.t / 60 * 0.1) * (el ? 1.5 : 1) * PD[G.pic], r: b.r * (el ? 1.7 : 1), el, vx: 0, vy: 0, slow: 0, burn: 0, bt: 0, stun: 0, hit: 0, ph: rnd(6), cd: rnd(4, 1.5), rev: k === "ultima" ? 2 : 0, dx: o.dx, dy: o.dy, life: o.life };
    G.es.push(e);
    if (b.boss) {
      e.h0 = G.hc || 0;
      G.ev.push({ k: "boss", id: k });
    }
    return e;
  }
  function drop(G, k, x, y, v = 1) {
    if (k === "xp") {
      if (G.gm.length > 260) {
        const g = pick(G.gm);
        g.v += v;
        return;
      }
      G.gm.push({ x, y, v, f: 0 });
    } else G.it.push({ k, x, y, v, f: 0 });
  }
  function hit(G, e, d, o = {}) {
    var _a, _b;
    if (e.dead) return;
    const s = G.st, F = o.dot ? null : G.sig[o.by];
    d *= s.might;
    if ((F == null ? void 0 : F.vul) && e.slow > 0) d *= 1.6;
    let cr = false;
    if (!o.dot && Math.random() < s.crit + (o.crit || 0) + ((F == null ? void 0 : F.crit) || 0)) {
      d *= 2.5;
      cr = true;
    }
    e.hp -= d;
    G.by[o.by] = (G.by[o.by] || 0) + d;
    if (!o.dot) {
      e.hit = 0.1;
      G.ev.push({ k: "hit", x: e.x, y: e.y, d, cr });
    }
    const b = E[e.k].boss ? 0.08 : e.el ? 0.3 : 1;
    if (o.kb) {
      const dx = e.x - ((_a = o.x) != null ? _a : G.x), dy = e.y - ((_b = o.y) != null ? _b : G.y), q = hyp(dx, dy) || 1;
      e.vx += dx / q * o.kb * b;
      e.vy += dy / q * o.kb * b;
    }
    if (o.slow) e.slow = Math.max(e.slow, o.slow);
    if (o.burn) {
      e.burn = Math.max(e.burn, o.burn * s.burn);
      e.bt = 2.5;
    }
    if (o.stun) e.stun = Math.max(e.stun, o.stun * (b < 1 ? 0.3 : 1));
    if (F) firma(G, e, d, F);
    if (e.hp <= 0) kill(G, e);
  }
  function firma(G, e, d, F) {
    var _a;
    const c = (_a = G.fc) != null ? _a : G.fc = {}, t = G.t, ok = (k, g) => (c[k] || 0) <= t && (c[k] = t + g, true);
    if (F.burn) {
      e.burn = Math.max(e.burn, d * F.burn / G.st.might * G.st.burn);
      e.bt = 2.5;
    }
    if (F.slow) e.slow = Math.max(e.slow, F.slow);
    if (F.stun && !E[e.k].boss) e.stun = Math.max(e.stun, F.stun);
    if (F.heal && ok("heal", 0.2)) G.hp = Math.min(G.st.hp, G.hp + 0.7);
    if (F.zn && G.zn.length < 40 && ok("zn", 0.4)) G.zn.push({ x: e.x, y: e.y, r: 1.15 * G.st.area, t: 2.6, d: 26, tk: 0 });
    if (F.ch && ok("ch", 0.4)) G.sh.push({ k: "chan", x: e.x, y: e.y, e, vx: rnd(4, -4), vy: -7, u: 0, d: 95, r: 0.8 * G.st.area });
    if (F.mine && ok("mine", 0.9)) G.sh.push({ k: "mine", x: e.x, y: e.y, u: 6.5, d: 110, r: 1.6 * G.st.area, ch: 1 });
    if (F.bk && e.hp <= 0 && ok("bk", 0.12)) {
      G.ev.push({ k: "firew", x: e.x, y: e.y, r: 1.4 });
      for (const q of near(e.x, e.y, 1.4 * G.st.area)) if (q !== e) hit(G, q, 60, { x: e.x, y: e.y, kb: 4, by: "plato" });
    }
  }
  function kill(G, e) {
    const b = E[e.k];
    if (e.rev > 0) {
      e.rev--;
      e.hp = e.mx *= 0.6;
      e.s *= 1.15;
      e.stun = 1.6;
      G.eb = [];
      G.ev.push({ k: "revive", x: e.x, y: e.y });
      for (let i = 0; i < 10; i++) spawn(G, "crudo", e.x + Math.cos(i * 0.63) * 2.4, e.y + Math.sin(i * 0.63) * 2.4);
      return;
    }
    e.dead = 1;
    G.kills++;
    if (G.hero === "catrin" && G.kills % 100 === 0) stats(G);
    if (G.ult) G.ult.k++;
    for (const w of G.w) if (w.seal > 0) w.seal -= 0.25;
    G.combo++;
    G.cw = G.ct = Math.max(0.6, 2.4 - G.combo * 6e-3);
    G.best = Math.max(G.best, G.combo);
    if ([100, 250, 500, 1e3].includes(G.combo)) {
      G.fever = 6;
      G.ev.push({ k: "fever" });
    }
    G.chan = Math.min(1, G.chan + (b.boss ? 0.4 : e.el ? 0.15 : 1) / (b.boss || e.el ? 1 : 60 + G.cu * 17) * (1 + G.st.ck) * (1 + 0.25 * (G.cm.carga || 0)) * (G.ant.includes("chan") ? 1.3 : 1));
    G.ev.push({ k: "kill", x: e.x, y: e.y, id: e.k, combo: G.combo, boss: b.boss, el: e.el });
    let v = b.x;
    if (b.boss || e.el) for (let i = 0; i < 8; i++) drop(G, "xp", e.x + rnd(1.2, -1.2), e.y + rnd(1.2, -1.2), Math.ceil((v + (e.el ? 14 : 0)) / 8));
    else if (e.k !== "dorado") drop(G, "xp", e.x, e.y, v);
    if (Math.random() < 0.035 * G.st.luck) drop(G, "coin", e.x + 0.2, e.y, 1);
    if (Math.random() < 35e-4 * G.st.luck) drop(G, "taco", e.x, e.y);
    if (e.k === "dorado") for (let i = 0; i < 12; i++) drop(G, "coin", e.x + rnd(1.3, -1.3), e.y + rnd(1.3, -1.3), 2);
    if (e.el || b.boss) drop(G, "chest", e.x, e.y, b.boss ? 2 : 1);
    if (e.k === "compas") for (let i = -1; i < 2; i += 2) spawn(G, "crudo", e.x + i * 0.3, e.y);
    if (b.boss) {
      G.bk[e.k] = 1;
      if (e.k === "inspector" && e.h0 === (G.hc || 0)) G.limpio = 1;
      G.eb = [];
      G.tg = [];
      drop(G, "taco", e.x + 1, e.y);
      for (let i = 0; i < 10; i++) drop(G, "coin", e.x + rnd(1.6, -1.6), e.y + rnd(1.6, -1.6), 2);
      if (!G.after) G.cmq++;
      if (e.k === (G.pic >= 5 ? "dueno" : "ultima") && !G.won) {
        G.won = 1;
        G.wt = 2.2;
        G.cmq = 0;
      } else if (e.k === "ultima" && G.pic >= 5 && !G.after) G.dt = 4;
    }
  }
  function hurt(G, d, by) {
    if (G.inv > 0 || G.phase !== "play" || G.wt > 0) return;
    G.hc = (G.hc || 0) + 1;
    d *= Math.max(0.3, 1 - G.st.armor) * (1 + G.st.inn);
    G.hp -= d;
    G.inv = 0.45;
    G.hurtBy[by] = (G.hurtBy[by] || 0) + d;
    G.ev.push({ k: "hurt", d });
    if (G.hp <= 0) {
      if (G.rev > 0) {
        G.rev--;
        G.hp = G.st.hp * 0.6;
        G.inv = 2.5;
        G.ev.push({ k: "saint" });
        for (const e of near(G.x, G.y, 5)) hit(G, e, 60, { kb: 9, by: "santo" });
      } else {
        G.hp = 0;
        G.phase = "over";
        G.killer = by;
        G.ev.push({ k: "over" });
      }
    }
  }
  const boom = (G, x, y, r, d, by, o = {}) => {
    for (const e of near(x, y, r)) hit(G, e, d, { x, y, by, ...o });
  };
  const wd = (G, w) => W[w.k].d * (1 + 0.27 * (w.lv - 1)) * (w.ev ? 1.5 : 1) * (w.pl ? 1.45 : 1), wa = (G, w) => G.st.area * (1 + 0.05 * (w.lv - 1)), wn = (w) => W[w.k].c[w.lv - 1];
  const FIRE = {
    tortilla(G, w, d, a) {
      if (w.ev) {
        const o = rnd(TAU);
        for (let i = 0; i < 8; i++) {
          const q = o + i * TAU / 8;
          disc(G, q, d, a * 0.95, 1);
        }
        return;
      }
      const t = near(G.x, G.y, 8).sort((p, q) => (p.x - G.x) ** 2 + (p.y - G.y) ** 2 - (q.x - G.x) ** 2 - (q.y - G.y) ** 2);
      if (!t.length) return false;
      for (let i = 0; i < wn(w); i++) {
        const e = t[i % t.length];
        disc(G, Math.atan2(e.y - G.y, e.x - G.x) + (i >= t.length ? 0.35 * i : 0), d, a);
      }
    },
    molca(G, w, d, a) {
      const t = near(G.x, G.y, 6.5);
      if (!t.length) return false;
      for (let i = 0; i < wn(w); i++) {
        const e = pick(t);
        G.sh.push({ k: "bomb", x0: G.x, y0: G.y, x: G.x, y: G.y, tx: e.x + rnd(0.3, -0.3), ty: e.y + rnd(0.3, -0.3), u: -i * 0.08, T: 0.5, r: (w.ev ? 1.7 : 1.05) * a, d, ev: w.ev });
      }
    },
    machete(G, w, d, a) {
      const e = closest(G, G.x, G.y, 3);
      if (e) w.a = Math.atan2(e.y - G.y, e.x - G.x);
      else w.a = Math.atan2(G.fy, G.fx);
      const R = 1.85 * a, n = w.ev ? 9 : wn(w);
      let c = 0;
      for (const e2 of near(G.x, G.y, R)) {
        const q = Math.atan2(e2.y - G.y, e2.x - G.x), f = Math.abs(Math.atan2(Math.sin(q - w.a), Math.cos(q - w.a)));
        if (n > 8 || f < 1.25 || n > 1 && f > 1.9) {
          hit(G, e2, d, { kb: 5, by: "machete" });
          c++;
        }
      }
      if (w.ev && c) G.hp = Math.min(G.st.hp, G.hp + Math.min(1.2, c * 0.22));
      G.ev.push({ k: "slash", a: w.a, r: R, n });
    },
    elote(G, w, d, a) {
      if (w.ev) {
        w.s = (w.s || 0) + 0.42;
        for (let i = 0; i < 2; i++) corn(G, w.s + i * Math.PI, d, 1.3);
        return;
      }
      const e = closest(G, G.x, G.y, 6.5);
      if (!e) return false;
      const q = Math.atan2(e.y - G.y, e.x - G.x), n = wn(w);
      for (let i = 0; i < n; i++) corn(G, q + (i - (n - 1) / 2) * 0.13 + rnd(0.05, -0.05), d, w.lv >= 4 ? 1 : 0);
    },
    horchata(G, w, d, a) {
      const R = (w.ev ? 2.7 : 2.2) * a;
      let c = 0;
      for (const e of near(G.x, G.y, R)) {
        hit(G, e, w.ev ? d * 0.5 : d, { slow: 1.8 + w.lv * 0.15, by: "horchata", kb: w.ev ? 0 : 3 });
        c++;
      }
      if (w.ev) G.hp = Math.min(G.st.hp, G.hp + Math.min(0.5, c * 0.05));
      G.ev.push({ k: "nova", r: R, ev: w.ev });
    },
    gas(G, w, d, a) {
      for (let i = 0; i < wn(w); i++) G.sh.push({ k: "mine", x: G.x + (i ? rnd(1.6, -1.6) : 0), y: G.y + (i ? rnd(1.6, -1.6) : 0), u: 0, d, r: 1.6 * a, ev: w.ev });
    },
    abuela(G, w, d, a) {
      const t = near(G.x, G.y, 8.5);
      if (!t.length) return false;
      t.sort((p, q) => q.hp - p.hp);
      const n = w.ev ? 8 : wn(w);
      for (let i = 0; i < n; i++) {
        const e = t[i % Math.min(t.length, n)], q = -1.57 + rnd(1.2, -1.2);
        G.sh.push({ k: "chan", x: G.x, y: G.y, e, vx: Math.cos(q) * 6, vy: Math.sin(q) * 6, u: -i * 0.05, d, r: 0.75 * a });
      }
    },
    cazo(G, w, d, a) {
      const t = near(G.x, G.y, 6.5);
      if (!t.length) return false;
      const n = w.ev ? 5 : wn(w);
      for (let i = 0; i < n; i++) {
        let b = null, s = -1;
        for (let j = 0; j < 7; j++) {
          const e = pick(t), c = near(e.x, e.y, 1.6).length + rnd(1);
          if (c > s) s = c, b = e;
        }
        G.sh.push({ k: "meteor", x: b.x, y: b.y, u: -i * 0.22, T: 0.75, d, r: 1.75 * a, ev: w.ev });
      }
    }
  };
  const drip = (G, q, d, by, o) => G.sh.length < 420 && G.sh.push({ k: "corn", x: G.x, y: G.y, vx: Math.cos(q) * 9, vy: Math.sin(q) * 9, u: 0, d, pc: 0, hs: /* @__PURE__ */ new Set(), by, ...o });
  FIRE.cohete = (G, w, d, a) => {
    const t = near(G.x, G.y, 8);
    if (!t.length) return false;
    if (w.ev) {
      w.s = (w.s || 0) + 0.7;
      const q = w.s, R = rnd(5.5, 2.5);
      G.sh.push({ k: "rock", x: G.x, y: G.y, x0: G.x, y0: G.y, tx: G.x + Math.cos(q) * R, ty: G.y + Math.sin(q) * R, u: 0, T: 0.4, r: 1.15 * a, d, n: 7 });
      return;
    }
    for (let i = 0; i < wn(w); i++) {
      const e = pick(t);
      G.sh.push({ k: "rock", x: G.x, y: G.y, x0: G.x, y0: G.y, tx: e.x, ty: e.y, u: -i * 0.13, T: 0.5, r: 1.05 * a, d, n: 5 });
    }
  };
  FIRE.chesco = (G, w, d, a) => {
    const q = Math.atan2(G.fy, G.fx), n = w.ev ? 4 : wn(w);
    for (let i = 0; i < n; i++) drip(G, w.ev ? q + i * TAU / 4 + rnd(0.16, -0.16) : q + (n > 1 ? (i - (n - 1) / 2) * 0.3 : 0) + rnd(0.14, -0.14), d, "chesco", { L: 0.5 * a, kb: 2.2, st: w.ev ? 0.35 : 0, pc: w.lv >= 3 ? 1 : 0, c: "#8a3f1a", z0: 0.15 });
  };
  FIRE.escoba = (G, w, d, a) => {
    const q = Math.atan2(G.fy, G.fx), n = w.ev ? 4 : wn(w);
    for (let i = 0; i < n; i++) {
      const g = q + (w.ev ? i * TAU / 4 : i * Math.PI);
      G.sh.push({ k: "broom", x: G.x, y: G.y, vx: Math.cos(g) * 6.5, vy: Math.sin(g) * 6.5, u: 0, T: 0.75, r: 1.15 * a, d, ev: w.ev, hs: /* @__PURE__ */ new Set() });
    }
    G.ev.push({ k: "sweep" });
  };
  const disc = (G, q, d, a, ev) => G.sh.push({ k: "disc", x: G.x, y: G.y, vx: Math.cos(q) * 8.5, vy: Math.sin(q) * 8.5, u: 0, T: 0.55 * Math.sqrt(a), r: 0.42 * a, d, ev, hs: /* @__PURE__ */ new Set() });
  const corn = (G, q, d, pc) => G.sh.push({ k: "corn", x: G.x, y: G.y, vx: Math.cos(q) * 9, vy: Math.sin(q) * 9, u: 0, d, pc: pc ? pc > 1 ? 2 : 1 : 0, sl: pc > 1, hs: /* @__PURE__ */ new Set() });
  const orbN = (w) => w.ev ? 8 : wn(w), orbR = (G, w, i) => w.ev ? (1.3 + (Math.sin(G.orb * 0.55 + i * 0.8) + 1) * 0.95) * G.st.area : (1.3 + 0.05 * w.lv) * G.st.area;
  const off = (G, w, i) => {
    var _a;
    return (((_a = w.off) == null ? void 0 : _a[i]) || 0) > G.t;
  };
  function tapar(G, w, i, X, Y, R) {
    var _a;
    for (const p of G.eb) if (p.k === "influ" && p.t > 0 && hyp(p.x - X, p.y - Y) < R + 0.2) {
      p.t = 0;
      ((_a = w.off) != null ? _a : w.off = {})[i] = G.t + 3;
      G.blq = (G.blq || 0) + 1;
      G.ev.push({ k: "block", x: X, y: Y });
      return true;
    }
    return false;
  }
  const gira = (G, i) => {
    const q = -G.orb * 0.8 + i * TAU / 8, R = 2.75 * G.st.area;
    return [G.x + Math.cos(q) * R, G.y + Math.sin(q) * R];
  };
  function arms(G, dt) {
    const hs = G.st.haste * (G.fever > 0 ? 2 : 1);
    G.orb += dt * 2.7 * hs;
    for (const w of G.w) {
      if (w.seal > 0) {
        w.seal -= dt;
        continue;
      }
      const d = wd(G, w), a = wa(G, w);
      if (w.k === "trompo") {
        const n = orbN(w);
        for (let i = 0; i < n; i++) {
          const q = G.orb + i * TAU / n, R = orbR(G, w, i);
          if (off(G, w, i) || tapar(G, w, i, G.x + Math.cos(q) * R, G.y + Math.sin(q) * R, 0.34 * a)) continue;
          for (const e of near(G.x + Math.cos(q) * R, G.y + Math.sin(q) * R, 0.34 * a)) {
            if ((w.hits[e.id] || 0) > G.t) continue;
            w.hits[e.id] = G.t + 0.42 / hs;
            hit(G, e, d, { kb: w.ev ? -2.5 : 3.2, by: "trompo" });
          }
        }
        if (Math.random() < 4e-3) {
          for (const k in w.hits) if (w.hits[k] < G.t) delete w.hits[k];
        }
        continue;
      }
      if (w.k === "tortilla" && w.pl === "huarache") {
        for (let i = 0; i < 8; i++) {
          if (off(G, w, i)) continue;
          const [X, Y] = gira(G, i);
          if (tapar(G, w, i, X, Y, 0.42 * a)) continue;
          for (const e of near(X, Y, 0.42 * a)) {
            if ((w.hits[e.id] || 0) > G.t) continue;
            w.hits[e.id] = G.t + 0.4 / hs;
            hit(G, e, d, { kb: 2, by: "tortilla" });
          }
        }
        if (Math.random() < 4e-3) {
          for (const k in w.hits) if (w.hits[k] < G.t) delete w.hits[k];
        }
        continue;
      }
      if (w.k === "perro") {
        const n = w.ev ? 5 : wn(w);
        while (G.dogs.length < n) G.dogs.push({ x: G.x, y: G.y, cd: 0, f: 1 });
        continue;
      }
      w.cd -= dt * hs;
      if (w.cd <= 0) {
        const C = W[w.k].cd * (1 - 0.05 * (w.lv - 1));
        w.cd = FIRE[w.k](G, w, d, a) === false ? 0.15 : w.ev ? w.k === "elote" ? 0.07 : w.k === "horchata" ? 0.45 : w.k === "machete" ? 0.5 : w.k === "cohete" ? 0.3 : C : C;
      }
    }
    const pw = G.w.find((w) => w.k === "perro");
    if (pw && !(pw.seal > 0)) for (const o of G.dogs) {
      o.cd -= dt * hs;
      if (!o.e || o.e.dead || hyp(o.e.x - G.x, o.e.y - G.y) > 7.5) {
        const c = near(G.x + rnd(3, -3), G.y + rnd(3, -3), 3.4);
        o.e = c.length ? pick(c) : null;
      }
      const tx = o.e ? o.e.x : G.x + 0.8, ty = o.e ? o.e.y : G.y + 0.5, dx = tx - o.x, dy = ty - o.y, q = hyp(dx, dy), v = (o.e ? 6.8 : 3.6) * dt * (pw.ev ? 1.3 : 1);
      if (q > 0.2) {
        o.x += dx / q * Math.min(v, q);
        o.y += dy / q * Math.min(v, q);
        if (Math.abs(dx) > 0.1) o.f = dx < 0 ? 1 : -1;
      }
      o.run = q > 0.3;
      if (o.e && q < 0.55 + o.e.r && o.cd <= 0) {
        o.cd = 0.34;
        const d = wd(G, pw) * (pw.ev ? 1.3 : 1);
        if (pw.ev) boom(G, o.e.x, o.e.y, 1 * G.st.area, d, "perro", { kb: 4 });
        else hit(G, o.e, d, { kb: 4, x: o.x, y: o.y, by: "perro" });
        G.ev.push({ k: "bite", x: o.x, y: o.y });
        o.e = null;
      }
    }
  }
  function shots(G, dt) {
    const nue = [];
    for (const s of G.sh) {
      s.u += dt;
      if (s.u < 0) {
        if (s.k === "bomb") {
          s.x0 = G.x;
          s.y0 = G.y;
        }
        continue;
      }
      if (s.k === "disc") {
        if (s.u < s.T) {
          s.x += s.vx * dt;
          s.y += s.vy * dt;
        } else {
          if (!s.b) {
            s.b = 1;
            s.hs.clear();
          }
          const dx = G.x - s.x, dy = G.y - s.y, q = hyp(dx, dy);
          if (q < 0.4 || s.u > 4) {
            s.dead = 1;
            continue;
          }
          s.x += dx / q * 10 * dt;
          s.y += dy / q * 10 * dt;
        }
        for (const e of near(s.x, s.y, s.r)) if (!s.hs.has(e.id)) {
          s.hs.add(e.id);
          hit(G, e, s.d, { kb: 1.5, burn: s.ev ? s.d * 0.5 : 0, by: "tortilla" });
        }
      } else if (s.k === "corn") {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.u > (s.L || 0.85)) s.dead = 1;
        for (const e of near(s.x, s.y, 0.12)) if (!s.hs.has(e.id)) {
          s.hs.add(e.id);
          hit(G, e, s.d, { kb: s.kb || 1.4, slow: s.sl ? 1 : 0, stun: s.st || 0, by: s.by || "elote" });
          if (s.pc-- <= 0) {
            s.dead = 1;
            break;
          }
        }
      } else if (s.k === "bomb") {
        const k = Math.min(1, s.u / s.T);
        s.x = s.x0 + (s.tx - s.x0) * k;
        s.y = s.y0 + (s.ty - s.y0) * k;
        s.z = Math.sin(k * Math.PI) * 1.6;
        if (k >= 1) {
          s.dead = 1;
          boom(G, s.x, s.y, s.r, s.d, "molca", { crit: s.ev ? 0.4 : 0, kb: 1 });
          if (G.zn.length < 40) G.zn.push({ x: s.x, y: s.y, r: s.r, t: s.ev ? 4 : 2.2, d: s.d * 0.4, tk: 0 });
          G.ev.push({ k: "splash", x: s.x, y: s.y, r: s.r });
        }
      } else if (s.k === "broom") {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.u > s.T) s.dead = 1;
        for (const p of G.eb) if (hyp(p.x - s.x, p.y - s.y) < s.r + 0.2) p.t = 0;
        for (const e of near(s.x, s.y, s.r)) if (!s.hs.has(e.id)) {
          s.hs.add(e.id);
          hit(G, e, s.d, { kb: 8, x: s.x - s.vx * 0.2, y: s.y - s.vy * 0.2, burn: s.ev ? s.d * 0.5 : 0, by: "escoba" });
        }
      } else if (s.k === "rock") {
        const k = Math.min(1, s.u / s.T);
        s.x = s.x0 + (s.tx - s.x0) * k;
        s.y = s.y0 + (s.ty - s.y0) * k;
        if (k >= 1) {
          s.dead = 1;
          boom(G, s.x, s.y, s.r, s.d, "cohete", { kb: 4 });
          G.ev.push({ k: "firew", x: s.x, y: s.y, r: s.r });
          const o = rnd(TAU);
          for (let i = 0; i < s.n; i++) nue.push({ k: "corn", x: s.x, y: s.y, vx: Math.cos(o + i * TAU / s.n) * 6, vy: Math.sin(o + i * TAU / s.n) * 6, u: 0, L: 0.32, d: s.d * 0.35, pc: 0, hs: /* @__PURE__ */ new Set(), by: "cohete", c: ["#ff6fb0", "#ffc928", "#19cdbb"][i % 3] });
        }
      } else if (s.k === "mine") {
        if (s.u > 0.35 && (s.u > 7 || near(s.x, s.y, 0.5).length)) {
          s.dead = 1;
          bang(G, s.x, s.y, s.r, s.d);
          if (s.ev && !s.ch) for (let i = 0; i < 4; i++) {
            const q = i * 1.57 + rnd(1);
            G.sh.push({ k: "mine", x: s.x + Math.cos(q) * s.r * 1.15, y: s.y + Math.sin(q) * s.r * 1.15, u: 6.75 - i * 0.1, d: s.d * 0.7, r: s.r * 0.85, ev: 1, ch: 1 });
          }
        }
      } else if (s.k === "chan") {
        let e = s.e;
        if (!e || e.dead) e = s.e = closest(G, s.x, s.y, 6);
        if (!e || s.u > 3) {
          s.dead = 1;
          continue;
        }
        const dx = e.x - s.x, dy = e.y - s.y, q = hyp(dx, dy) || 1, k = Math.min(1, dt * 7);
        s.vx += (dx / q * 11 - s.vx) * k;
        s.vy += (dy / q * 11 - s.vy) * k;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (q < 0.45 + e.r) {
          s.dead = 1;
          boom(G, e.x, e.y, s.r, s.d * 0.5, "abuela", { kb: 3 });
          hit(G, e, s.d * 0.5, { stun: 0.5, by: "abuela" });
          G.ev.push({ k: "chan", x: e.x, y: e.y, r: s.r });
        }
      } else if (s.k === "meteor") {
        if (s.u >= s.T) {
          s.dead = 1;
          boom(G, s.x, s.y, s.r, s.d, "cazo", { kb: 5, stun: 0.4 });
          G.ev.push({ k: "crash", x: s.x, y: s.y, r: s.r });
          if (s.ev && Math.random() < 0.035) drop(G, "taco", s.x, s.y);
        }
      }
    }
    for (const z of G.zn) {
      z.t -= dt;
      z.tk -= dt;
      if (z.tk <= 0) {
        z.tk = 0.4;
        for (const e of near(z.x, z.y, z.r)) hit(G, e, z.d * 0.4 * G.st.burn, { dot: 1, by: "molca" });
      }
    }
    G.sh = G.sh.filter((s) => !s.dead);
    if (nue.length && G.sh.length < 420) G.sh.push(...nue);
    G.zn = G.zn.filter((z) => z.t > 0);
  }
  const bang = (G, x, y, r, d) => {
    boom(G, x, y, r, d, "gas", { kb: 7 });
    G.ev.push({ k: "boom", x, y, r });
  };
  const ultD = (G) => (45 + 25 * hpT(G)) * (1 + 0.3 * (G.cm.fuerza || 0)), ultF = { chuy: 1, guera: 0.6, beto: 1.4, concha: 0.42, catrin: 0.8 }, ultR = (G) => 4.6 * (1 + 0.2 * (G.cm.alcance || 0));
  function pegaU(G, e, k, o = {}) {
    if (e.dead) return;
    const h = Math.max(0, e.hp), B = E[e.k].boss;
    hit(G, e, ultD(G) * k / G.st.might * (B ? 2.2 : 1), { kb: 9, stun: 1.2, by: "chancla", ...o });
    if (G.ult) {
      G.ult.g++;
      if (B) G.ult.b = Math.max(G.ult.b, 0) + (h - Math.max(0, e.hp)) / e.mx;
    }
  }
  function golpe(G, f) {
    var _a;
    const h = G.hero, R = ultR(G), k = (ultF[h] || 1) * f;
    if (h === "guera") {
      G.ev.push({ k: "ult", r: R * 1.1, h });
      for (const e of near(G.x, G.y, R * 1.1)) pegaU(G, e, k, { burn: 26 * hpT(G) / 6 });
      for (let i = 0; i < 9; i++) G.zn.push({ x: G.x + Math.cos(i * 0.7) * R * 0.7, y: G.y + Math.sin(i * 0.7) * R * 0.7, r: 1.3, t: 3.5, d: 8 * hpT(G) / 4, tk: 0 });
    } else if (h === "beto") {
      G.dash = { t: 0.38, vx: G.fx * R * 3.1, vy: G.fy * R * 3.1, k, hs: /* @__PURE__ */ new Set() };
      G.inv = Math.max(G.inv, 0.75);
      G.ev.push({ k: "dash" });
    } else if (h === "concha") {
      for (let i = 0; i < 12; i++) ((_a = G.rain) != null ? _a : G.rain = []).push({ t: i * 0.11, k, R });
      G.ev.push({ k: "ult", r: 1.5, h });
    } else if (h === "catrin") {
      G.ev.push({ k: "ult", r: R * 0.95, h });
      for (const e of near(G.x, G.y, R * 0.95)) {
        pegaU(G, e, k);
        if (e.dead) {
          G.ev.push({ k: "firew", x: e.x, y: e.y, r: 1.2 });
          for (const q of near(e.x, e.y, 1.3)) pegaU(G, q, k * 0.4, { x: e.x, y: e.y, kb: 3 });
        }
      }
    } else {
      G.ev.push({ k: "ult", r: R, h });
      for (const e of near(G.x, G.y, R)) pegaU(G, e, k);
    }
  }
  function chancla(G) {
    if (G.chan < 1 || G.phase !== "play") return false;
    G.chan = 0;
    G.cu++;
    G.eb = [];
    G.inv = Math.max(G.inv, 0.7);
    G.ult = { k: 0, g: 0, b: -1, t: G.hero === "concha" ? 1.9 : G.hero === "beto" ? 0.6 : 0.5 };
    golpe(G, 1);
    if (G.cm.eco) G.eco = G.hero === "concha" ? 1.6 : 0.45;
    if (G.eco) G.ult.t += G.hero === "concha" ? 1.7 : 0.7;
    if (G.cm.iman) G.gm.forEach((g) => g.f || (g.f = 1));
    return true;
  }
  function ultStep(G, dt) {
    if (G.eco > 0 && (G.eco -= dt) <= 0) {
      G.eco = 0;
      golpe(G, 0.5);
    }
    if (G.dash) {
      const D = G.dash;
      D.t -= dt;
      G.x += D.vx * dt;
      G.y += D.vy * dt;
      for (const e of near(G.x, G.y, 1.7)) if (!D.hs.has(e.id)) {
        D.hs.add(e.id);
        pegaU(G, e, D.k);
      }
      if (D.t <= 0) G.dash = null;
    }
    if (G.rain) {
      for (const q of G.rain) if ((q.t -= dt) <= 0) {
        const c = near(G.x, G.y, q.R * 1.4), e = c.length ? pick(c) : null, X = e ? e.x : G.x + rnd(4, -4), Y = e ? e.y : G.y + rnd(4, -4);
        G.ev.push({ k: "cae", x: X, y: Y });
        for (const o of near(X, Y, 1.5)) pegaU(G, o, q.k, { x: X, y: Y });
      }
      G.rain = G.rain.filter((q) => q.t > 0);
      if (!G.rain.length) G.rain = null;
    }
    if (G.ult && (G.ult.t -= dt) <= 0) {
      const U = G.ult;
      G.ult = null;
      G.cs.n++;
      G.cs.k += U.k;
      if (G.cm.cura) G.hp = Math.min(G.st.hp, G.hp + Math.min(30, U.g / 2));
      G.ev.push({ k: "ultres", n: U.k, g: U.g, b: U.b });
    }
  }
  const NOM = ["Chava", "Nacho", "Lupita", "To\xF1o", "Meche", "Beny"];
  function aliado(G, dt) {
    let a = G.al;
    if (!a) {
      if ((G.alT -= dt) <= 0) {
        const q2 = rnd(TAU), R = 7.5;
        a = G.al = { x: G.x + Math.cos(q2) * R, y: G.y + Math.sin(q2) * R, w: 1, p: 0, life: 45, rk: 0, xp: 0, dn: 0, inv: 0, cd: 0, tc: 20, gr: 8, n: pick(NOM), f: 1 };
        for (let i = 0; i < 9; i++) spawn(G, "crudo", a.x + Math.cos(i * 0.7) * 1.7, a.y + Math.sin(i * 0.7) * 1.7);
        G.ev.push({ k: "auxilio", n: a.n });
      }
      return;
    }
    const q = hyp(G.x - a.x, G.y - a.y);
    if (a.w) {
      a.life -= dt;
      if (q < 1.5) a.p += dt;
      else a.p = Math.max(0, a.p - dt * 0.5);
      if (a.p >= 1.2) {
        a.w = 0;
        a.hp = a.mx = vidaA(G, 0);
        G.ev.push({ k: "chalan", n: a.n });
      } else if (a.life <= 0) {
        G.al = null;
        G.alT = 50;
        G.ev.push({ k: "alfue" });
      }
      return;
    }
    if (a.dn > 0) {
      a.dn -= dt;
      if (a.dn <= 0) {
        a.hp = a.mx = vidaA(G, a.rk);
        a.inv = 2;
        a.x = G.x + 0.8;
        a.y = G.y;
        stats(G);
      }
      return;
    }
    if (a.inv > 0) a.inv -= dt;
    a.mx = vidaA(G, a.rk);
    a.hp = Math.min(a.mx, a.hp + a.mx * 0.025 * dt);
    if (q > 12) {
      a.x = G.x + 1;
      a.y = G.y;
    }
    if (a.rk < 3 && (a.xp += dt) >= RKT[a.rk]) {
      a.xp = 0;
      a.rk++;
      a.hp = a.mx = vidaA(G, a.rk);
      if (a.rk === 3) G.mae = 1;
      stats(G);
      G.ev.push({ k: "rango", x: a.x, y: a.y, n: a.n, rk: a.rk });
    }
    const c = near(a.x, a.y, 1.1), tx = G.x - G.fx * 1.1 + 0.3, ty = G.y - G.fy * 1.1 + 0.3;
    let dx = tx - a.x, dy = ty - a.y, l = hyp(dx, dy);
    if (l > 0.3) {
      dx /= l;
      dy /= l;
    } else dx = dy = 0;
    for (const e of c) {
      const z = hyp(a.x - e.x, a.y - e.y) || 0.1;
      dx += (a.x - e.x) / z * 0.5;
      dy += (a.y - e.y) / z * 0.5;
    }
    l = hyp(dx, dy);
    a.mv = l > 0.2;
    if (a.mv) {
      const v = 3.3 * G.st.speed * dt / Math.max(1, l);
      a.x += dx * v;
      a.y += dy * v;
      if (Math.abs(dx) > 0.15) a.f = dx < 0 ? -1 : 1;
    }
    if (a.inv <= 0) {
      for (const e of near(a.x, a.y, 0.3)) if (E[e.k].d) {
        a.hp -= e.d * 0.8;
        a.inv = 0.6;
        if (a.hp <= 0) {
          const o = a.rk;
          a.rk = Math.max(0, a.rk - 1);
          a.xp = 0;
          a.dn = 9;
          stats(G);
          G.ev.push({ k: "alcae", x: a.x, y: a.y, n: a.n, b: o > a.rk });
          return;
        }
        break;
      }
    }
    a.cd -= dt * (G.fever > 0 ? 2 : 1);
    if (a.cd <= 0) {
      const t = near(a.x, a.y, 6).sort((p, r) => (p.x - a.x) ** 2 + (p.y - a.y) ** 2 - (r.x - a.x) ** 2 - (r.y - a.y) ** 2), n = a.rk ? 2 : 1;
      if (t.length) {
        a.cd = [1.1, 0.8, 0.65, 0.5][a.rk];
        for (let i = 0; i < n; i++) {
          const e = t[i % t.length], g = Math.atan2(e.y - a.y, e.x - a.x) + (i >= t.length ? 0.25 : 0);
          G.sh.push({ k: "corn", x: a.x, y: a.y, vx: Math.cos(g) * 9, vy: Math.sin(g) * 9, u: 0, d: 13 * (1 + a.rk * 0.7) * (1 + G.t / 75), pc: a.rk >= 2 ? 1 : 0, hs: /* @__PURE__ */ new Set(), by: "chalan", c: "#9fdc3a", kb: 2 });
        }
      }
    }
    if (a.rk >= 2 && (a.tc -= dt) <= 0) {
      a.tc = 40;
      drop(G, "taco", a.x, a.y);
    }
    if (a.rk >= 3 && (a.gr -= dt) <= 0) {
      a.gr = 13;
      for (const e of near(a.x, a.y, 3.2)) hit(G, e, 20, { stun: 1.3, kb: 4, x: a.x, y: a.y, by: "chalan" });
      G.ev.push({ k: "grito", x: a.x, y: a.y });
    }
  }
  const vidaA = (G, k) => (60 + 35 * k) * (1 + G.t / 60 * 0.16);
  function ofrenda(G, dt) {
    let o = G.of;
    if (!o) {
      if ((G.ofT -= dt) <= 0) {
        const q = rnd(TAU);
        G.of = { x: G.x + Math.cos(q) * 6, y: G.y + Math.sin(q) * 6, p: 0, life: 24 };
        G.ev.push({ k: "ofr" });
      }
      return;
    }
    o.life -= dt;
    if (hyp(o.x - G.x, o.y - G.y) < 1.7) {
      if (!o.on) {
        o.on = 1;
        for (let i = 0; i < 14 + G.t / 25; i++) spawn(G, "crudo", o.x + Math.cos(i) * 6, o.y + Math.sin(i) * 6);
      }
      o.p += dt;
      o.life = Math.max(o.life, 2);
      if (o.p >= 3.5) {
        G.hp = Math.min(G.st.hp, G.hp + 30);
        if (G.mod !== "chancla") G.chan = Math.min(1, G.chan + 0.5);
        G.of = null;
        G.ofT = 38;
        G.ev.push({ k: "ofrok", x: o.x, y: o.y });
        return;
      }
    }
    if (o.life <= 0) {
      G.of = null;
      G.ofT = 25;
    }
  }
  const shootAt = (G, e, n, v, sp) => {
    const q = Math.atan2(G.y - e.y, G.x - e.x);
    for (let i = 0; i < n; i++) {
      const a = n > 6 ? i * TAU / n + (e.of || 0) : q + (i - (n - 1) / 2) * sp;
      G.eb.push({ x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 6, d: e.d * 0.7, k: e.k });
    }
  };
  function foes(G, dt) {
    var _a;
    const mar = G.es.filter((e) => e.k === "mariachi");
    for (const e of G.es) {
      if (e.dead) continue;
      const b = E[e.k];
      if (e.hit > 0) e.hit -= dt;
      if (e.slow > 0) e.slow -= dt;
      if (e.bt > 0) {
        e.bt -= dt;
        e.btk = (e.btk || 0) - dt;
        if (e.btk <= 0) {
          e.btk = 0.4;
          hit(G, e, e.burn * 0.4, { dot: 1, by: "ardor" });
          if (e.dead) continue;
        }
      }
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      const f = Math.exp(-7 * dt);
      e.vx *= f;
      e.vy *= f;
      if (e.stun > 0) {
        e.stun -= dt;
        continue;
      }
      let dx = G.x - e.x, dy = G.y - e.y;
      const q = hyp(dx, dy) || 1;
      dx /= q;
      dy /= q;
      let v = e.s * (e.slow > 0 ? b.boss ? 0.8 : 0.5 : 1);
      e.fc = dx < 0 ? -1 : 1;
      if (e.dx != null) {
        dx = e.dx;
        dy = e.dy;
        e.fc = dx < 0 ? -1 : 1;
        e.life -= dt;
        if (e.life <= 0) {
          e.dead = 2;
          continue;
        }
      } else if (e.k === "dorado") {
        dx = -dx;
        dy = -dy;
        e.fc = -e.fc;
        v *= q < 4 ? 1 : 0.55;
        e.life -= dt;
        if (e.life <= 0) {
          e.dead = 2;
          G.ev.push({ k: "gone" });
          continue;
        }
      } else if (e.k === "influ" && !e.el) {
        if (q < 4.6) {
          v = q < 3.4 ? -v * 0.6 : 0;
        }
        e.cd -= dt;
        if (e.cd <= 0 && q < 8) {
          e.cd = 3.6;
          shootAt(G, e, 1, 3.4, 0);
        }
      }
      if (e.k !== "mariachi" && !b.boss) {
        for (const m of mar) if (!m.dead && (m.x - e.x) ** 2 + (m.y - e.y) ** 2 < 5) {
          v *= 1.35;
          break;
        }
      }
      if (e.k === "mamado" || e.k === "suegra" || e.k === "dueno") {
        if (e.ch > 0) {
          e.ch -= dt;
          dx = e.cx;
          dy = e.cy;
          v = b.boss ? 8 : 6.5;
        } else if (e.wn > 0) {
          e.wn -= dt;
          v = 0;
          if (e.wn <= 0) {
            e.ch = b.boss ? 0.75 : 0.65;
          }
        } else {
          e.cd -= dt;
          if (e.cd <= 0 && q < 7) {
            e.cd = b.boss ? 3.6 : 5;
            e.wn = 0.75;
            e.cx = dx;
            e.cy = dy;
            v = 0;
          }
        }
      }
      if (b.boss) {
        e.c2 = ((_a = e.c2) != null ? _a : 3) - dt;
        if (e.c2 <= 0) {
          if (e.k === "inspector") {
            e.of = rnd(TAU);
            shootAt(G, e, 11, 2.6, 0);
            e.nn = (e.nn || 0) + 1;
            e.c2 = 3.2;
            if (e.nn % 4 === 0) {
              const o = G.w.filter((w) => !w.sec && !(w.seal > 0));
              if (o.length > 1) {
                const w = pick(o);
                w.seal = 3.5;
                if (w.pl) G.w.forEach((q2) => {
                  if (q2 !== w && q2.sec === w.k) q2.seal = 3.5;
                });
                G.ev.push({ k: "seal", w: w.k });
              }
            }
          } else if (e.k === "dueno") {
            e.c2 = 2.9;
            e.nn = (e.nn || 0) + 1;
            e.of = rnd(TAU);
            shootAt(G, e, 13, 2.7, 0);
            if (e.nn % 2 === 0) for (let i = 0; i < 4; i++) G.tg.push({ x: G.x + rnd(2.4, -2.4) * (i ? 1 : 0), y: G.y + rnd(2.4, -2.4) * (i ? 1 : 0), r: 1.2, t: 1.1 + i * 0.12, T: 1.1 + i * 0.12, d: e.d, fx: e.x, fy: e.y });
            if (e.nn % 3 === 0) {
              for (let i = 0; i < 8; i++) spawn(G, pick(["godin", "godin", "mamado"]), e.x + rnd(2, -2), e.y + rnd(2, -2));
              G.ev.push({ k: "say", x: e.x, y: e.y, t: pick(["\xA1La renta sube cada mes!", "Ese local ya lo promet\xED", "\xBFY el dep\xF3sito?", "Son tres meses por adelantado"]) });
            }
          } else if (e.k === "suegra") {
            e.c2 = 7;
            for (let i = 0; i < 9; i++) spawn(G, "godin", e.x + rnd(2, -2), e.y + rnd(2, -2));
            G.ev.push({ k: "say", x: e.x, y: e.y, t: pick(["\xBFY a esto le llaman taco?", "\xA1Cu\xF1ados, \xE9ntrenle!", "Mi hija merec\xEDa m\xE1s"]) });
            shootAt(G, e, 5, 3.6, 0.3);
          } else {
            e.c2 = 2.3 - (2 - e.rev) * 0.35;
            const n = 3 + (2 - e.rev);
            for (let i = 0; i < n; i++) G.tg.push({ x: G.x + G.mx * 1.2 * i / n + rnd(1.5, -1.5) * (i ? 1 : 0), y: G.y + G.my * 1.2 * i / n + rnd(1.5, -1.5) * (i ? 1 : 0), r: 1.15, t: 0.95 + i * 0.12, T: 0.95 + i * 0.12, d: e.d, fx: e.x, fy: e.y });
            if (Math.random() < 0.35) {
              e.of = rnd(TAU);
              shootAt(G, e, 12, 2.8, 0);
            }
            if (Math.random() < 0.3) G.ev.push({ k: "say", x: e.x, y: e.y, t: pick(["\xA1No sean putos!", "Yo pago la otra", "\xA1Ni es tan tarde!"]) });
          }
        }
      }
      e.x += dx * v * dt;
      e.y += dy * v * dt;
      if (e.dx == null && !b.boss && q > (G.R || 11) * 1.45) {
        const a = Math.atan2(G.my, G.mx) + (G.mx || G.my ? rnd(1.1, -1.1) : rnd(TAU));
        e.x = G.x + Math.cos(a) * (G.R || 11);
        e.y = G.y + Math.sin(a) * (G.R || 11);
      }
      if (b.d && q < e.r + 0.26) hurt(G, e.d, e.k);
    }
    for (const [, a] of grid) for (let i = 0; i < a.length; i++) {
      const e = a[i];
      if (e.dead || E[e.k].fly) continue;
      const lim = Math.min(a.length, i + 5);
      for (let j = i + 1; j < lim; j++) {
        const o = a[j];
        if (E[o.k].fly) continue;
        const dx = o.x - e.x, dy = o.y - e.y, q = hyp(dx, dy) || 0.01, m = (e.r + o.r) * 0.85 - q;
        if (m > 0) {
          const p = m * 0.3 / q, eb = E[e.k].boss, ob = E[o.k].boss;
          if (!eb) {
            e.x -= dx * p;
            e.y -= dy * p;
          }
          if (!ob) {
            o.x += dx * p;
            o.y += dy * p;
          }
        }
      }
    }
    G.es = G.es.filter((e) => !e.dead);
    for (const p of G.eb) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.t -= dt;
      if (hyp(p.x - G.x, p.y - G.y) < 0.34) {
        hurt(G, p.d, p.k);
        p.t = 0;
      }
    }
    G.eb = G.eb.filter((p) => p.t > 0);
    for (const z of G.tg) {
      z.t -= dt;
      if (z.t <= 0) {
        G.ev.push({ k: "bottle", x: z.x, y: z.y, r: z.r });
        if (hyp(z.x - G.x, z.y - G.y) < z.r + 0.1) hurt(G, z.d, "ultima");
      }
    }
    G.tg = G.tg.filter((z) => z.t > 0);
  }
  function director(G, dt) {
    const t = G.t, boss = G.es.some((e) => E[e.k].boss), want = (13 + t * +(TU.N || 0.36)) * (boss ? 0.6 : 1) * PN[G.pic] * (1 + G.st.dens);
    G.sp += dt * (2 + t / 38);
    if (G.sp > 6) G.sp = 6;
    while (G.sp >= 1) {
      G.sp--;
      if (G.es.length >= Math.min(G.pic >= 4 ? 260 : 230, want)) break;
      const ks = Object.keys(E).filter((k2) => E[k2].w && E[k2].a <= t);
      let s = ks.reduce((a, k2) => a + E[k2].w, 0) * Math.random(), k = "crudo";
      for (const q of ks) {
        s -= E[q].w;
        if (s <= 0) {
          k = q;
          break;
        }
      }
      spawn(G, k);
    }
    if ((G.evT -= dt) <= 0) {
      G.evT = (30 - Math.min(10, t / 60)) * (t > 420 ? 0.6 : 1) * (G.mod === "palomas" ? 0.4 : 1);
      const o = G.mod === "palomas" ? ["parvada"] : ["bola", ...t > 75 || G.mod === "palomas" ? ["parvada", "parvada"] : [], ...t > 60 ? ["estampida"] : []], k = pick(o), R = G.R || 11;
      if (k === "bola") {
        const n = 16 + t / 18 | 0;
        for (let i = 0; i < n; i++) spawn(G, "crudo", null, null, { a: i * TAU / n, R: R * 0.92 });
        G.ev.push({ k: "event", t: "\xA1Te rodearon!" });
      } else if (k === "parvada") {
        const a = rnd(TAU), n = 14 + t / 30 | 0;
        for (let i = 0; i < n; i++) {
          const l = rnd(4, -4), b = rnd(4) + R;
          spawn(G, "paloma", G.x - Math.cos(a) * b - Math.sin(a) * l, G.y - Math.sin(a) * b + Math.cos(a) * l, { dx: Math.cos(a), dy: Math.sin(a), life: 9 });
        }
        G.ev.push({ k: "event", t: "\xA1Palomas!" });
      } else {
        const a = rnd(TAU);
        for (let i = 0; i < 14 + t / 25; i++) spawn(G, "godin", null, null, { a: a + rnd(0.5, -0.5), R: R + rnd(3) });
        G.ev.push({ k: "event", t: "\xA1Se les hizo tarde!" });
      }
    }
    if ((G.elT -= dt) <= 0 && !boss) {
      G.elT = (G.mod === "pesados" ? 24 : G.pic >= 4 ? 34 : 48) / (1 + G.st.elf);
      spawn(G, pick(t < 120 ? ["crudo", "godin"] : t < 260 ? ["crudo", "mariachi", "influ"] : ["mamado", "compas", "mariachi"]), null, null, { elite: 1 });
      if (t > 420) spawn(G, pick(["mamado", "compas", "influ"]), null, null, { elite: 1 });
      G.ev.push({ k: "elite" });
    }
    if ((G.goT -= dt) <= 0) {
      G.goT = rnd(110, 70);
      spawn(G, "dorado", null, null, { R: 5.5, life: 14 });
      G.ev.push({ k: "gold" });
    }
    if ((G.crT -= dt) <= 0) {
      G.crT = G.map === 1 ? 6 : 9;
      if (G.it.filter((i) => i.k === "crate").length < 5) {
        const a = rnd(TAU), R = rnd(8, 5);
        drop(G, "crate", G.x + Math.cos(a) * R, G.y + Math.sin(a) * R);
      }
      G.it = G.it.filter((i) => i.k !== "crate" || hyp(i.x - G.x, i.y - G.y) < 18);
    }
    if (G.map === 1 && (G.torT -= dt) <= 0) {
      G.torT = rnd(17, 12);
      const a = rnd(TAU), o = rnd(2.5, -2.5), R = (G.R || 11) + 3;
      G.tor.push({ x: G.x - Math.cos(a) * R - Math.sin(a) * o, y: G.y - Math.sin(a) * R + Math.cos(a) * o, dx: Math.cos(a), dy: Math.sin(a), w: 1.5, l: R * 2.2, id: /* @__PURE__ */ new Set() });
      G.ev.push({ k: "torito" });
    }
    for (const q of G.tor) {
      if (q.w > 0) {
        q.w -= dt;
        continue;
      }
      q.x += q.dx * 8.5 * dt;
      q.y += q.dy * 8.5 * dt;
      q.l -= 8.5 * dt;
      for (const e of near(q.x, q.y, 1)) if (!q.id.has(e.id)) {
        q.id.add(e.id);
        hit(G, e, 35 * hpT(G) / G.st.might, { kb: 8, x: q.x, y: q.y, by: "torito" });
      }
      if (hyp(q.x - G.x, q.y - G.y) < 0.95) hurt(G, 20, "torito");
    }
    G.tor = G.tor.filter((q) => q.l > 0);
    const bt = [180, 360, END], bs = ["inspector", "suegra", "ultima"];
    if (G.dt > 0 && (G.dt -= dt) <= 0) spawn(G, "dueno");
    if (G.bi < 3 ? t >= bt[G.bi] : G.after && t >= G.nb) {
      spawn(G, G.bi < 3 ? bs[G.bi] : pick(bs));
      G.bi++;
      if (G.bi >= 3) G.nb = t + 75;
    }
  }
  function pickups(G, dt) {
    const M = 1.25 * G.st.mag;
    for (const g of G.gm) {
      const dx = G.x - g.x, dy = G.y - g.y, q = hyp(dx, dy);
      if (g.f || q < M) {
        g.f += dt * 26;
        const m = Math.min(q, (3 + g.f) * dt);
        g.x += dx / (q || 1) * m;
        g.y += dy / (q || 1) * m;
        if (q < 0.4) {
          g.dead = 1;
          G.xp += g.v * G.st.xp;
          G.ev.push({ k: "xp" });
          while (G.xp >= need(G.lv)) {
            G.xp -= need(G.lv);
            G.lv++;
            G.lvq++;
          }
        }
      }
    }
    G.gm = G.gm.filter((g) => !g.dead);
    for (const i of G.it) {
      const dx = G.x - i.x, dy = G.y - i.y, q = hyp(dx, dy);
      if (i.k === "crate") {
        if (q < 0.65 || near(i.x, i.y, -0.1).length && q < 5 && Math.random() < 4e-3) {
          i.dead = 1;
          const r = Math.random();
          G.ev.push({ k: "crate", x: i.x, y: i.y });
          const k = r < 0.36 ? "taco" : r < 0.52 ? "mag" : r < 0.66 ? "bomb" : "coin";
          for (let j = 0; j < (k === "coin" ? 5 : 1); j++) G.nw = (G.nw || []).concat({ k, x: i.x + (j ? rnd(0.6, -0.6) : 0), y: i.y + (j ? rnd(0.6, -0.6) : 0), v: 1, f: 0, w: 0.35 });
        }
        continue;
      }
      if (i.w > 0) {
        i.w -= dt;
        continue;
      }
      if (q < 0.6) {
        i.dead = 1;
        if (i.k === "coin") {
          G.coin += i.v * G.st.coin;
          G.ev.push({ k: "coin" });
        } else if (i.k === "taco") {
          {
            const c = G.st.tk ? 12 : 25;
            G.hp = Math.min(G.st.hp, G.hp + c);
            G.ev.push({ k: "heal", c });
          }
        } else if (i.k === "mag") {
          G.gm.forEach((g) => g.f || (g.f = 1));
          G.it.forEach((o) => {
            if (o.k === "coin") o.f = 1;
          });
          G.ev.push({ k: "mag" });
        } else if (i.k === "bomb") {
          G.ev.push({ k: "boom", x: G.x, y: G.y, r: 6 });
          boom(G, G.x, G.y, 7, 40 * hpT(G) / G.st.might, "gas", { kb: 4 });
        } else if (i.k === "chest") {
          G.phase = "chest";
          G.cv = i.v;
        }
      } else if (i.k === "coin" && (i.f || q < M) || i.k !== "chest" && q < M * 0.8) {
        i.f += dt * 26;
        const m = Math.min(q, (3 + i.f) * dt);
        i.x += dx / q * m;
        i.y += dy / q * m;
      }
    }
    if (G.nw) {
      G.it.push(...G.nw);
      G.nw = null;
    }
    G.it = G.it.filter((i) => !i.dead);
  }
  function step(G, dt) {
    if (G.phase !== "play") return;
    if (G.wt > 0) {
      G.wt -= dt;
      for (const e of G.es) if (!e.dead) {
        e.dead = 2;
        G.ev.push({ k: "poof", x: e.x, y: e.y });
        if (G.es.length % 9 === 0) break;
      }
      G.es = G.es.filter((e) => !e.dead);
      G.eb = [];
      pickups(G, dt);
      if (G.phase === "chest") G.phase = "play";
      if (G.wt <= 0) {
        G.phase = "win";
        G.wt = 0;
      }
      return;
    }
    G.t += dt;
    const s = G.st, m = hyp(G.mx, G.my);
    if (m > 0.08) {
      const k = Math.min(1, m) / m;
      G.fx = G.mx / m;
      G.fy = G.my / m;
      const v = 2.75 * s.speed * dt;
      G.x += G.mx * k * v;
      G.y += G.my * k * v;
    }
    if (G.inv > 0) G.inv -= dt;
    if (G.fever > 0) G.fever -= dt;
    if (G.mod !== "ayuno") G.hp = Math.min(s.hp, G.hp + s.regen * dt);
    if (G.ct > 0 && (G.ct -= dt) <= 0) G.combo = 0;
    const h0 = G.hp;
    if (G.mod === "chancla") G.chan = 0;
    if (G.mod && !G.modok && G.t >= MOD[G.mod].g) {
      G.modok = 1;
      G.ev.push({ k: "modok" });
    }
    regrid(G);
    arms(G, dt);
    shots(G, dt);
    foes(G, dt);
    if (G.phase !== "play") return;
    director(G, dt);
    ultStep(G, dt);
    aliado(G, dt);
    if (G.map === 2) ofrenda(G, dt);
    pickups(G, dt);
    if (G.mod === "ayuno") G.hp = Math.min(G.hp, h0);
    if (G.phase === "play" && G.cmq > 0) {
      G.phase = "chup";
      const k = Object.keys(CM).filter((k2) => (G.cm[k2] || 0) < CM[k2][2]).sort(() => Math.random() - 0.5);
      G.cof = k.slice(0, 2);
      if (G.mod === "chancla") {
        G.phase = "play";
        G.cmq = 0;
      }
    }
    if (G.phase === "play" && G.lvq > 0) {
      G.phase = "level";
      G.off = offer(G);
    }
  }
  const evoReady = (G) => G.w.filter((w) => !w.ev && w.lv >= LW && G.p.some((p) => p.k === W[w.k].ev.p));
  const slots = (G) => G.w.filter((w) => !w.sec).length;
  function platos(G) {
    const f = G.w.filter((w) => w.ev && !w.pl).map((w) => w.k);
    return Object.keys(PL).filter((k) => PL[k].a && f.includes(PL[k].a) && f.includes(PL[k].b));
  }
  function servir(G, id, a, b) {
    const A = G.w.find((w) => w.k === a), B = G.w.find((w) => w.k === b);
    A.pl = B.pl = id;
    B.sec = a;
    G.mp++;
    G.pls++;
    A.cd = B.cd = 0;
    if (id !== "combinado" && !G.newPl.includes(id)) G.newPl.push(id);
    firmas(G);
  }
  const firmas = (G) => {
    G.sig = {};
    for (const w of G.w) if (w.pl) G.sig[w.k] = PL[w.pl].s;
  };
  function tratos(G, n) {
    return Object.keys(TR).filter((k) => (G.tr[k] || 0) < 5 && !(k === "suero" && G.tr.suero) && !(k === "chan" && (G.tr.chan > 1 || G.mod === "chancla" || G.st.hp < 70))).sort(() => Math.random() - 0.5).slice(0, n).map((k) => ({ t: "t", k }));
  }
  function pool(G) {
    const o = [];
    for (const w of G.w) if (w.lv < LW) o.push({ t: "w", k: w.k, lv: w.lv + 1, w: 3.2 });
    for (const p of G.p) if (p.lv < LP) o.push({ t: "p", k: p.k, lv: p.lv + 1, w: 2 });
    if (slots(G) < G.mw) {
      for (const k in W) if (!G.w.some((w) => w.k === k) && G.ok.w.includes(k)) o.push({ t: "w", k, lv: 1, w: (slots(G) < 3 ? 2 : 1.2) * (G.known[k] ? 0.8 : 1.5) });
    }
    if (G.p.length < G.mp) {
      for (const k in P) if (!G.p.some((p) => p.k === k) && G.ok.p.includes(k)) o.push({ t: "p", k, lv: 1, w: G.w.some((w) => !w.ev && w.lv >= 2 && W[w.k].ev.p === k) ? 2.6 : 1 });
    }
    return o;
  }
  function offer(G) {
    const out = evoReady(G).slice(0, 2).map((w) => ({ t: "e", k: w.k })), o = pool(G), n = Math.random() < (G.st.luck - 1) * 0.6 ? 4 : 3;
    for (const id of platos(G).slice(0, 3 - out.length)) out.push({ t: "f", k: PL[id].a, k2: PL[id].b, id });
    if (!out.length && !o.length) {
      const f = G.w.filter((w) => w.ev && !w.pl);
      if (f.length > 1) out.push({ t: "f", k: f[0].k, k2: f[1].k, id: "combinado" });
    }
    while (out.length < n && o.length) {
      let s = o.reduce((a, q) => a + q.w, 0) * Math.random(), i = 0;
      for (; i < o.length - 1; i++) {
        s -= o[i].w;
        if (s <= 0) break;
      }
      out.push(o.splice(i, 1)[0]);
    }
    if (out.length < 3) out.push(...tratos(G, 3 - out.length));
    if (!out.length) out.push({ t: "x", k: "taco" });
    return out;
  }
  function apply(G, o) {
    if (o.t === "e") {
      const w = G.w.find((w2) => w2.k === o.k);
      w.ev = 1;
      w.cd = 0;
      G.evos++;
      if (!G.known[o.k]) {
        G.known[o.k] = 1;
        G.newEvo.push(o.k);
      }
      G.ev.push({ k: "evolve", w: o.k });
    } else if (o.t === "f") {
      servir(G, o.id, o.k, o.k2);
      G.ev.push({ k: "evolve", w: o.k });
    } else if (o.t === "t") {
      G.tr[o.k] = (G.tr[o.k] || 0) + 1;
      stats(G);
    } else if (o.t === "w") {
      const w = G.w.find((w2) => w2.k === o.k);
      w ? w.lv++ : G.w.push({ k: o.k, lv: 1, cd: 0.2, hits: {} });
    } else if (o.t === "p") {
      const p = G.p.find((p2) => p2.k === o.k);
      p ? p.lv++ : G.p.push({ k: o.k, lv: 1 });
      stats(G);
    } else if (o.k === "taco") {
      if (G.mod !== "ayuno") G.hp = Math.min(G.st.hp, G.hp + 35);
    } else G.coin += 15;
  }
  function choose(G, i) {
    if (i >= 0) apply(G, G.off[i]);
    G.lvq--;
    if (G.lvq > 0) G.off = offer(G);
    else {
      G.off = null;
      G.phase = "play";
      G.inv = Math.max(G.inv, 0.5);
    }
  }
  function mejora(G, k) {
    G.cm[k] = (G.cm[k] || 0) + 1;
    G.cmq--;
    G.phase = G.cmq > 0 ? "chup" : "play";
    G.inv = Math.max(G.inv, 0.6);
  }
  function reroll(G) {
    if (G.rr <= 0) return false;
    G.rr--;
    G.off = offer(G);
    return true;
  }
  function chest(G) {
    const got = [], ev = evoReady(G)[0];
    if (ev) {
      const o = { t: "e", k: ev.k };
      apply(G, o);
      got.push(o);
    } else {
      const id = platos(G)[0];
      if (id) {
        const o = { t: "f", k: PL[id].a, k2: PL[id].b, id };
        apply(G, o);
        got.push(o);
      }
    }
    const r = Math.random() / G.st.luck, n = G.cv > 1 ? 3 : r < 0.07 ? 5 : r < 0.3 ? 3 : 1;
    while (got.length < n) {
      const o = pool(G).filter((q2) => q2.lv > 1);
      if (!o.length) break;
      const q = pick(o);
      apply(G, q);
      got.push(q);
    }
    const c = 8 + n * 5 + (rnd(8) | 0);
    G.coin += c;
    G.phase = G.lvq > 0 ? "level" : "play";
    if (G.lvq > 0) G.off = offer(G);
    G.inv = 0.6;
    return { got, c };
  }
  function desc(o) {
    if (o.t === "p") return P[o.k].t;
    if (o.t === "f") return PL[o.id].t;
    if (o.t === "t") return TR[o.k].g + ", pero " + TR[o.k].p;
    if (o.t === "x") return o.k === "taco" ? "Recupera 35 de vida" : "+15 de feria";
    const w = W[o.k];
    if (o.t === "e") return w.ev.t;
    if (o.lv === 1) return w.t;
    const n = w.c[o.lv - 1] - w.c[o.lv - 2], a = [];
    if (n) a.push("+" + n + " " + (n > 1 ? w.u + "s" : w.u));
    a.push("+" + Math.round(27 / (1 + 0.27 * (o.lv - 2))) + "% de da\xF1o");
    a.push(w.cd ? "m\xE1s seguido" : "m\xE1s \xE1rea");
    return a.join(", ");
  }
  const after = (G) => {
    G.phase = "play";
    G.after = 1;
    G.nb = G.t + 60;
    G.bi = 3;
    G.inv = 2;
  };
  const slim = (G) => ({ t: G.t, hero: G.hero, pic: G.pic, w: G.w.map((w) => ({ k: w.k, lv: w.lv, ev: w.ev, pl: w.pl, sec: w.sec })), p: G.p, tr: G.tr, ant: G.ant, pls: G.pls, newPl: G.newPl, mp: G.mp, cm: G.cm, cs: G.cs, mae: G.mae, dt: G.dt, alT: G.alT, al: G.al && !G.al.w ? { ...G.al } : null, hp: G.hp, lv: G.lv, xp: G.xp, kills: G.kills, best: G.best, coin: G.coin, chan: G.chan, cu: G.cu, evos: G.evos, newEvo: G.newEvo, bk: G.bk, bi: G.es.some((e) => E[e.k].boss) && !G.after ? G.bi - 1 : G.bi, rr: G.rr, rev: G.rev, won: G.won, map: G.map, mod: G.mod, modok: G.modok, limpio: G.limpio, paid: G.paid, after: G.after, nb: G.nb, by: G.by, hurtBy: G.hurtBy, lvq: G.lvq });
  function revive(o, s) {
    var _a;
    const G = newRun({ ...o, hero: s.hero, pic: s.pic, map: s.map, mod: s.mod });
    Object.assign(G, JSON.parse(JSON.stringify(s)));
    G.tr || (G.tr = {});
    G.ant || (G.ant = []);
    G.newPl || (G.newPl = []);
    G.pls || (G.pls = 0);
    G.cm || (G.cm = {});
    G.cs || (G.cs = { n: 0, k: 0 });
    if (G.al) {
      G.al.x = 0.8;
      G.al.y = 0;
    } else G.alT = Math.min((_a = G.alT) != null ? _a : 20, 40);
    if (G.pic >= 5 && G.bk.ultima && !G.bk.dueno && !G.after) G.dt = 4;
    G.w.forEach((w) => {
      w.cd = 0.3;
      w.hits = {};
    });
    firmas(G);
    stats(G);
    G.hp = Math.max(s.hp, 25);
    G.inv = 2;
    return G;
  }
  return { PREM, CH, CM, RK, RKT, ultD, ultF, ultR, mejora, off, PL, TR, ANT, gira, slots, MOD, MAPS, W, P, HERO, LIB, RETO, E, PIC, END, LW, LP, MAXW, MAXP, need, newRun, step, near, hpT, choose, reroll, chest, desc, chancla, after, slim, revive, orbN, orbR, wa, offer, stats, spawn, evoReady, apply, drop };
})();
if (typeof module !== "undefined") module.exports = S;
