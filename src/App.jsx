import React, { useState, useEffect, useRef, useMemo, Fragment, Component } from "react";

// ═══════════════════════════════════════════════════════════════
// LOGO ASIK (incrustado, ~3KB)
// ═══════════════════════════════════════════════════════════════
const LOGO_ASIK = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCAA+AJYDASIAAhEBAxEB/8QAHAAAAQUBAQEAAAAAAAAAAAAABgACBAUHAwEI/8QAQxAAAQMDAwIDBQIKBwkAAAAAAQIDBAAFEQYSIQcxE0GBIjJRYXEUkQgVFyMkUlNiobEWc5KzwdHwMzQ3QldygpTh/8QAGgEBAAIDAQAAAAAAAAAAAAAAAAIEAQMFBv/EACsRAAIBAwIEBAcBAAAAAAAAAAABAgMEERIxIVGR4QVBYXEGEyIyobHRwf/aAAwDAQACEQMRAD8A+xs0s0zPzqJdLnCtkbx5z4aRnAHcqPwA86jOcYLVJ4QfAm5pZoEm9QUhREK3FSf1nl4z6Dt99cYvUF8K/SLa0pPn4ThB/jXKfjlkpY1/s1/NjzNBJrjLkx4kdciU62yy2MrWtWEpHzNQbVeoVwtarilS2WEZ3l4bduO/PYj5ihe1zF631CZKUqTp+2uAtgj/AHp4dlEfqp74+OPS7O6h9Oji5bf32LlC3dWLqPhFbv8AS92HiVApBHIIyK9zTM0Ga16maX0lckW25vSXZZQFrbjNb/DSexUcgDPkO9WkVw2zSzVdYLxb79aI91tcgSIkhO5Cxx8iCPIg8EV2uM6LboD0+c+iPFYQVuurOEoSO5NAS80s1mb/AFu0E04UCXPcA7KTDVg/TOK5/ly0F+3uX/qH/OgNQzSzQszrixO6Hc1khco2ptJUpXgnxMBYQfZ+pp+ntaWW+6Yl6it6pKoMQuB3xGilf5tIUrA8+CKAJs0s0NaH1nZdYxZMmyqkluMtKHC80WzkjPHpVVeeqOlrXqRzT7jk2RPbcDa0x45WlKsZI3Zxxnn4ViUlFZYDrNLNRoMpEyI3JbS4hDidyQtODjy4rtn50TTWUB+aVMz86VZBHnSmYcN6U+ra20gqUflWWpFx1bfz7W0nnknay2P9epo71lEmT7SmDDGVvPJCyTgBA5JP8KANTarh6JQdPaYYN61PJwlaW0FYaPluA8/gketcS+tat7cRpPhTW/qzVOLlLHkG9tsemoExFtUI0i4KaLux5QLikA4KgnyGflU64afscllXjwWEJAyVIGwj1FYFY7ZcrRqpvVmrdROtXdDniGJGUHpC/ihw+4hJHG3nA8qKuoHUBd6gIt1rS5HjONhUonhSjjPh5/VHmfP6UuriwtKbhhNryO1Y+B3N3KOIYi/N7e5J1VfH9V3ePpHTf5u3BYQpSRhLmO6j+4O/z+6tQ07DgWy2t2u3kFuJ+bVg87sZJPzOc0FdPLC7p7Scu+ONAXKRHLjaVj/ZoAykfU+8fSpPTCW65NuKHHFLLiUvEnuVZIJ9c1XsqsqVeHzl9dT8LySJeMXVKE42dv8AZD8vzb/wM7rcI1stcq4y1hEeKyp5w/BKRmvnvphpr8peo9TaivjeWXULQ0VdkPOD2CP6tOPvFF34TOpDC09F03GWfHuK/EeA7hlB7f8AkrH9k1T6Cu2v9IabZs0LptIeSlSnFvLUoKcUo5JPpgD6V6M5B1/BvvL9qvN30NcyW3m3FOsoV5OI9lxI9MK9DRn+EFGlyul9wERC3PCdaddSkEktpVzx8BwfSsY1hctSWrqBD1xP0y/Y3lvpX4ZzseUgYXg/vJ7ivpy2zY1ztsefFUHI0ppLrZ7gpUMigME6H37p1DsCrfqKPAauan1KMibHDiHEn3cLIO3HPBxWzW+zaNuLAft9qsMto9lsR2lj7wKqtQ9MNFXtS3H7K3GfXyXYhLKs/QcH7qzDXvSiTo20ytS6Z1FLbbhjxFtrPhuBOQMpWjAJ5HBAzQGk9ZIkWF0fv0eFGZjMpYBS20gISPzqOwFCHRfjoRqH+sm/3KahRdU3HVH4PGpl3VwvS4O2Op893U7m1JKv3sHBPyz51M6M/wDAjUP9ZN/uUUAKdJ9WJ0d0u1DcWwlUx6W0xDQfN0tH2j8kjJ9KsOg+jnLrcV3+6JU6FHeVOclQJzk/NRz6fWh3Quk5Gquld7EEbpsCc3JZb/agNEKR9SO3zFGnQHW6EJ/ENwWG1ABIKuO3AP8AIH0NUr3aKl9uePt/OZGRugwBgcAUs03NLNXcY2JDs0qZSoCn1CzcJjC48e4i1xdpMiUjBe2+YRnhBx/zHJHkM81UaGj6Rtj7tu05GQh3aVuPqBU4+c8krPKvifLmipaUrQpC0hSSMEHsR8KzfUVjm2Gf9ugKcMYK3NuI5LZ+B/1zXM8Suq9qo1IRzFb8zXOTjxIXVrR4YU5f7Y0PCUcy2kj3T+0A+B8/nzVJ0s01+O70JcpvMCIQpYxw4vulH08z/wDaOoWuGnI5ZukHxMp2qU3gpUPPKTXKDqez2a2/YbHa3UthSlJCyEjJOST5muDJeHTuVc60o7teeT0dL4mqQsHbv7tk/QINdXBEKwPN7h4skeEgfXufu/nVT0viLSzLnqGELw0jjvjkmqKNHu2q7r4rqyUg4U6RhDSfgkf4d60m2xGYMRmHGTtbbASkH+Z9av2mu+u1dNYhFYXqeajmUtRnV26bzb11Qa1ZeLtEdhMvIU3CS2rcENj2EZJx73J9a0zenOSoffWYStX9OSiXKdsz7i21jd+gjc4VNlwqGVYIGCCSQAe/HNdpd+6fxZiYb+nyh9TgaCfAaPtkIOMhzA4WDuOEnnBPn3c1eS69i5ppc307hH1M0uxrHSztpL7bEgLS7GeUNwbWD5geRBIP1ofgaH1FE6cJ0wzqsRpsWR4kOZGK0BLZPLahnJHJ/hXdMzSDr6Wo+kpT+991lpTcRva4WiUvFOXBwgjBJxk+7uqtd1NoFplM1zTb34vcwhh9MMEuObkBaAndkbfETnPwX8OWavJdexnTS5vp3K/8nHUX/qc9/ad/zqNcOlGtbnHMS59RDKjKIK23fFWk45GUlXPNGCpmhAYATaG1/jB1bMPbGB+0LQ74Skp55Pdf/YCryNMEvRZnsxBpteH5bkVh4xkJbeW2cLKSVg4B4yQM+QNM1eS69hppc307njfTqLC6WT9G22elL01O52W8j3nNySVEDywnAFdNDaJk6d6eXPTDtyjSX5inyl5CClKfEQlIyDzxjNQLfe9Dzm0OMaUlqS4tKQfsbfZTJeSThzjKATjuPMDivGr/ANP3mGXWdPPO/aHVMx0piJ3POJUhOxI38HLicbsDvzxWM1eS6jTR5vp3LHo9oeXoa2zosq4R5qpLyHEqZQU7cJxjms5656Rf03fW9aWJvw4rzuZKED2WXT54/VX/AD+taXE1Npq0zpVrg2mY1OSphJisx073nXEk7E+3tKkAe3yAnjk1wv8ArbTEy0XSJc7dc5EBtS4k39GSUpc9seGfbzuJbIGMjJTyM8T0644mtzTJLOFsduk2sGNS2NpC3MSWk4IUecDuD8x/EYNG2awbSETR+m5T90s971G+hiL9scb+zNE7QndwCQSrkgjHGCDjGa2+2S0TrexMQ2ttDyAtKVlJOD290qT9xNareE6cXB8Utn6diKzsSs0qbxSqwZG7q8PIKSMg8EGvPWlz8aw0nuCmmaXskpwuKieEo9/CWUZ9O1Mj6SsbKgox3HiPJx0kVeetLmqr8PtnLU6az7ENEeR4w20w0lpltDbafdSlIAHpTwoggjuDmm8/Gl61aSSWETB9nRWmWJEeRHtymHY6nFNLakupUkuIDa+QrnKUgfLnHJNexdF6Yi28wY1qbYZLqHiW3Fpc3pxtPiA7+MDjOPlV/wCtL1rIKUaVsaXg6iPJQtL630lE15IStefEIAXgBeSVAcKJycmuDGiNMMuNKRb1FDCkrZZVIcU02sFB3BJOMnYnJ88HPc5IfWl60BV2vTtmtsK2w4kPazbHFuQwpxSy0pYUFHJOSSFq7k9+O1cv6L2QTEy0x30OokLko2y3kpQ4v3ylIVtAV5gDBPOM1c+tL1oCmgaU09AYDEO2NMMhwO7EKUBvDXg7jzyS37JPc8E81zOj9NiHGiJtuxqKtS2PDfcSptSlJUVJUFZCsoQQc5GOMVe+tL1oAeXojSypQmfivbMDqnvtaH3EPlaiCVFwK3E8Dkn/ABrx3ROmnXXVrguEPLLjzf2p3Y44So71DdyoFasHyz8hRF60vWgKG26O09bZb0u3xHojz6nFLUzLeRkrUVK4CuOSSPgTxirWz26FaLc3b7ez4MZsqKUbirBUoqVySTypRPrUn1petAOzSpppUB//2Q==";

// ═══════════════════════════════════════════════════════════════
// ILUMIRA EXTERIOR — Inspección de Iluminación Exterior RETILAP
// Iluminación y Energía SAS · Reinaldo Vides · OIN ASIK
// ═══════════════════════════════════════════════════════════════

// ── Cargador de librerías externas (PDF + ZIP) ─────────────────
function useScripts(urls) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let n = 0;
    const onLoad = () => { n++; if (n === urls.length) setReady(true); };
    urls.forEach(url => {
      if (document.querySelector(`script[src="${url}"]`)) { onLoad(); return; }
      const s = document.createElement("script");
      s.src = url; s.onload = onLoad; s.onerror = onLoad;
      document.head.appendChild(s);
    });
  }, []);
  return ready;
}

const CDN_URLS = [
  "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js",
];

// ═══════════════════════════════════════════════════════════════
// CATÁLOGO RETILAP — Clases de iluminación con valores normativos
// ═══════════════════════════════════════════════════════════════
const CLASES_VIAL = [
  { id: "M1", nombre: "M1 - Vías de muy alta velocidad", emed: 30, uo: 0.4, ul: 0.7, ti: 10 },
  { id: "M2", nombre: "M2 - Vías de alta velocidad",     emed: 20, uo: 0.4, ul: 0.7, ti: 10 },
  { id: "M3", nombre: "M3 - Vías de velocidad media",    emed: 15, uo: 0.4, ul: 0.6, ti: 15 },
  { id: "M4", nombre: "M4 - Vías de velocidad moderada", emed: 10, uo: 0.4, ul: 0.6, ti: 15 },
  { id: "M5", nombre: "M5 - Vías de baja velocidad",     emed:  8, uo: 0.35,ul: 0.4, ti: 15 },
  { id: "M6", nombre: "M6 - Vías de muy baja velocidad", emed:  5, uo: 0.35,ul: 0.4, ti: 20 },
];

const CLASES_PEATONAL = [
  { id: "P1", nombre: "P1 - Tráfico peatonal alto",   emed: 15, emin: 3   },
  { id: "P2", nombre: "P2 - Tráfico peatonal medio",  emed: 10, emin: 2   },
  { id: "P3", nombre: "P3 - Tráfico peatonal medio-bajo", emed: 7.5, emin: 1.5 },
  { id: "P4", nombre: "P4 - Tráfico peatonal bajo",    emed: 5,  emin: 1   },
  { id: "P5", nombre: "P5 - Tráfico peatonal muy bajo",emed: 3,  emin: 0.6 },
  { id: "P6", nombre: "P6 - Caminos secundarios",     emed: 2,  emin: 0.4 },
];

const CLASES_DEPORTIVO = [
  { id: "DEP-I",   nombre: "Clase I - Competencia internacional/profesional", emed: 500, uo: 0.7 },
  { id: "DEP-II",  nombre: "Clase II - Competencia nacional/regional",        emed: 200, uo: 0.6 },
  { id: "DEP-III", nombre: "Clase III - Recreativo / entrenamiento",          emed: 75,  uo: 0.5 },
  { id: "TENIS-I", nombre: "Tenis - Competencia profesional",                 emed: 750, uo: 0.7 },
  { id: "TENIS-R", nombre: "Tenis - Recreativo",                              emed: 300, uo: 0.6 },
  { id: "BASKET",  nombre: "Baloncesto - Recreativo",                         emed: 200, uo: 0.5 },
  { id: "VOLEY",   nombre: "Voleibol - Recreativo",                           emed: 200, uo: 0.5 },
  { id: "BEISBOL", nombre: "Béisbol - Recreativo",                            emed: 200, uo: 0.5 },
  { id: "ATL",     nombre: "Pista atlética - Recreativo",                     emed: 100, uo: 0.5 },
  { id: "PISC",    nombre: "Piscina - Recreativo",                            emed: 200, uo: 0.5 },
];

const CLASES_PARQUE = [
  { id: "PARQ-A", nombre: "Parque urbano - Zonas centrales",   emed: 20, emin: 4   },
  { id: "PARQ-B", nombre: "Parque - Senderos principales",     emed: 10, emin: 2   },
  { id: "PARQ-C", nombre: "Parque - Senderos secundarios",     emed: 5,  emin: 1   },
  { id: "PLAZA",  nombre: "Plaza / plazoleta",                 emed: 15, emin: 3   },
  { id: "MAL",    nombre: "Malecón / paseo peatonal",          emed: 10, emin: 2   },
  { id: "CICLO",  nombre: "Ciclorruta",                        emed: 10, emin: 2   },
];

const CLASES_OTROS = [
  { id: "EST-A",  nombre: "Estacionamiento Clase A (alto tráfico)", emed: 20, uo: 0.25 },
  { id: "EST-B",  nombre: "Estacionamiento Clase B (medio)",        emed: 10, uo: 0.25 },
  { id: "EST-C",  nombre: "Estacionamiento Clase C (bajo)",         emed: 5,  uo: 0.20 },
  { id: "GAS",    nombre: "Estación de servicio - Islas",           emed: 100, uo: 0.4 },
  { id: "GAS-P",  nombre: "Estación de servicio - Periferia",       emed: 30,  uo: 0.4 },
  { id: "TUN-D",  nombre: "Túnel - Día (zona umbral)",              emed: 200, uo: 0.4 },
  { id: "TUN-N",  nombre: "Túnel - Noche",                          emed: 30,  uo: 0.4 },
  { id: "PEAT-X", nombre: "Paso peatonal (sobre-iluminación)",      emed: 50,  uo: 0.4 },
  { id: "ESC",    nombre: "Zona escolar exterior",                  emed: 30,  uo: 0.4 },
  { id: "FACH",   nombre: "Fachada - Iluminación arquitectónica",   emed: 50,  uo: 0.3 },
];

const TODAS_CLASES = {
  vial: CLASES_VIAL,
  peatonal: CLASES_PEATONAL,
  deportivo: CLASES_DEPORTIVO,
  parque: CLASES_PARQUE,
  otros: CLASES_OTROS,
};

// ── Tipos de luminaria comunes en exterior ──────────────────────
const TIPOS_LUMINARIA = [
  "LED de potencia", "Sodio Alta Presión (SAP)", "Sodio Baja Presión (SBP)",
  "Haluro Metálico", "Mercurio Alta Presión", "Inducción", "Fluorescente compacta", "Otro"
];

const DISPOSICIONES = [
  "Unilateral", "Bilateral pareada", "Bilateral tresbolillo (zigzag)",
  "Central doble (separador)", "Suspendida (catenaria)", "Otra"
];

const TIPOS_APOYO = [
  "Poste metálico", "Poste de concreto", "Poste de fibra de vidrio",
  "Poste ornamental", "Brazo en fachada", "Torre de iluminación", "Otro"
];

// ═══════════════════════════════════════════════════════════════
// CHECKLIST RETILAP EXTERIOR (F-OI-06-07) — 24 ítems
// ═══════════════════════════════════════════════════════════════
// Textos EXACTOS del formato oficial F-OI-06-07 (con su grafía original)
const CHECKLIST_RETILAP = [
  { n: 1,  ref: "450-2-3-4-5",         texto: "Verificar que todos los sistemas de control funcionen correctamente." },
  { n: 2,  ref: "540",                  texto: "verificar que el sistema de alumbrado publico o ecenarios exteriore tenga 100 horas de uso" },
  { n: 3,  ref: "210.2.3 - 540.2",     texto: "Verificar el levantamiento de la infraestructura de  alumbrado público o exterior existente corresponda con los planos.(distancia, alturas  y otros elementos que se muestre ne le plano o diseño)" },
  { n: 4,  ref: "390",                  texto: "Vericar la tierra de carcasas de luminarias." },
  { n: 5,  ref: "510.5",                texto: "Verificar que la localización de las luminarias en la vía está relacionada con su patrón de distribución, con el ancho de la vía (W), con los requerimientos lumínicos de la vía, con la altura de montaje (H) de las luminarias, con el perfil de la vía, la proximidad a redes de AT, MT, líneas férreas, mobiliario urbano, etc." },
  { n: 6,  ref: "510.7",                texto: "Veriifcar que la arborización en el casco urbano de un municipio debe estar sometida, como todo lo público, a unas normas regulatorias que faciliten la coexistencia con la red eléctrica aérea o subterránea, los andenes, la iluminación y demás elementos del mobiliario urbano." },
  { n: 7,  ref: "520.1 h)",             texto: "Verificar que en lo referente a la proyección de arborización o coexistencia con árboles, deben considerarse distancias mínimas a los postes de alumbrado público, dependiendo del porte de los árboles proyectados o existentes, con el fin de evitar la interferencia futura del follaje con la distribución del flujo luminoso." },
  { n: 8,  ref: "550.2",                texto: "Verificar la puesta a tierra de los postes metálicos." },
  { n: 9,  ref: "510.5.1  y 520.1 g)", texto: "Veriifcar que cuando exista o se proyecten vías con separadores con un ancho mayor o igual a 1,5 metros, deberá darse prioridad al diseño con disposición central doble, sin detrimento de la cantidad y la calidad de la iluminación de las áreas peatonales, ciclo rutas y demás áreas en los andenes, garantizando el cumplimiento de las distancias mínimas de seguridad de los postes al sardinel, que debe ser de 0,6 m." },
  { n: 10, ref: "540.1",                texto: "verificar que en la selecion del area a medir no se encuantre ningun tipo de obstaculo, ifluencia de iluminacion adicional y que el suelo este seco" },
  { n: 11, ref: "540.1",                texto: "Verificar que los vanos a ser medidos deberán cumplir los siguientes requisitos: 1. No debe presentar obstáculos que obstruyan la distribución luminosa  2. El recubrimiento de las calzadas no debe presentar ondulaciones  3. No estar ubicados en las zonas calificadas como altamente peligrosas  4. La calzada deberá estar seca para la medición. 5. Estar libres de influencia de iluminación diferente al sistema a evaluar" },
  { n: 12, ref: "540.2",                texto: "verificar el nivel de tension de la red y de la luminaria" },
  { n: 13, ref: "450-2-3-4-5",         texto: "Accesibilidad a todos los dispositivos de control de luminarias" },
  { n: 14, ref: "550.2",                texto: "Verificar los transformadores alimentados de redes trifásicas deben tener salida secundaria del tipo trifásico tetrafilar de 380/220 V" },
  { n: 15, ref: "550.2",                texto: "Verificar para sistemas de redes primarias monofásicas deben tener salida secundaria del tipo monofásicos trifilar 480/240 V." },
  { n: 16, ref: "110.2 - 820.3",        texto: "verificar estado de los equipos" },
  { n: 17, ref: "320.5",                texto: "verificar que los conductores y los aislamientos del alambrado de las luminarias se encuentre en buen estado, bien sujetos para evitar la abrecion y que ademas no debe haber empalmes o conexiones." },
  { n: 18, ref: "550.2",                texto: "Verificar la potencias si es estandarizadas  de transformadores que faciliten su adquisición y cada transformador de uso exclusivo de alumbrado público  no debe ser mayor a 75 KVA" },
];

const CHECKLIST_MEDICIONES = [
  { n: 19, ref: "540.2.1 y 540.2.2",   texto: "realizar las marcaciones de los puntos para la toma de las medidas. a) Medición de iluminancia. Para las vías con clase de iluminación Tipo M1 y M2 se debe utilizar el sistema recomendado en las normas CIE 140- 2000 o el indicado en el presente reglamento adaptado de la NTC 900, que consiste en tomar los siguientes puntos de acuerdo con la Figura 540.2.2.   b) Medición de la luminancia. De acuerdo con las normas CIE 140-2000 o NTC-900, los puntos de medición se deben espaciar uniformemente en el campo de medición y situarse como se indica en la Figura 540.2.2  c)Para las vías de la malla vial Intermedia y de la malla vial Local se recomienda utilizar el sistema de los 9 PUNTOS.  d)Para intersecciones, rampas,pendientes, secciones de intercambio, plazas, cruces y puentes peatonales, óvalos, glorietas, y vías curvas. En estos casos, la marcación de los puntos para medición de la iluminancia, debe estar de acuerdo con los puntos utilizados en el diseño FOTOMÉTRICO" },
  { n: 20, ref: "490",                  texto: "Realizar las mediciones fotométricas del sistema de iluminación general" },
  { n: 21, ref: "490",                  texto: "Comprobar el coeficiente de uniformidad de iluminancias (luxes)." },
  { n: 22, ref: "490",                  texto: "Realizar las mediciones fotométricas del sistema de luminancia general" },
  { n: 23, ref: "490",                  texto: "Comprobar el coeficiente de uniformidad de luminancia(cd/m)." },
];

const CHECKLIST_DISENO = [
  { n: 24, ref: "210.2.4", texto: "Verificar el Cumplimiento de los valores ofrecidos en el diseño contra las mediciones realizadas." },
];

// ═══════════════════════════════════════════════════════════════
// AST — Riesgos y EPPs predefinidos
// ═══════════════════════════════════════════════════════════════
// Listas EXACTAS del formato oficial F-OI-01-06 (ASIK)
const RIESGOS_AST = [
  "Caida a mismo - distinto nivel", "Caida Objetos", "Contacto sustancias quimicas",
  "Contacto electrico", "incendio - explosion", "Desprendimiento - derrumbe",
  "Ataques de animales", "Exposicion contaminantes biologicos", "Posturas Forzadas",
  "Iluminacion", "Ruido/vibraciones", "Atrapamientos",
  "Atropellos", "Choques", "Golpes / cortes",
  "Proyecciones", "Radiaciones", "Inseguridad Publica",
];

const EPP_LISTA = [
  "Casco", "Barboquejo", "Guantes", "Gafas de Seguridad",
  "Proteccion respiratoria", "Proteccion Auditiva", "Botas de seguridad", "Proteccion para Alturas",
];

const EQUIPOS_TRABAJO = [
  "Luxómetro digital calibrado", "Luminancímetro", "Multímetro", "Pinza amperimétrica",
  "Cinta métrica", "Distanciómetro láser", "Cámara fotográfica", "GPS",
  "Tablet / dispositivo móvil", "Conos de señalización", "Linternas",
];

// ═══════════════════════════════════════════════════════════════
// Helpers de cálculo
// ═══════════════════════════════════════════════════════════════
// Generador de IDs únicos: timestamp + contador + random para evitar colisiones
let _seq = 0;
const uid = () => {
  _seq++;
  return Date.now() * 1000 + _seq + Math.floor(Math.random() * 1000);
};

// Promedio simple (para mallas rectangulares y áreas irregulares)
function calcStats(readings) {
  const nums = readings.filter(r => r.lux != null && r.lux !== "" && !isNaN(+r.lux) && +r.lux >= 0).map(r => +r.lux);
  if (!nums.length) return null;
  const sum = nums.reduce((a, b) => a + b, 0);
  const avg = sum / nums.length;
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  const uo = avg > 0 ? min / avg : 0;
  const ug = max > 0 ? min / max : 0;
  return { avg, min, max, uo, ug, n: nums.length, metodo: "Promedio simple" };
}

// ────────────────────────────────────────────────────────────────
// MÉTODO DE LOS 9 PUNTOS PONDERADO (RETILAP / CIE)
// Eprom = ((P1+P3+P7+P9) + 2·(P2+P4+P6+P8) + 4·P5) / 16
// Pesos: esquinas=1, laterales=2, centro=4
// ────────────────────────────────────────────────────────────────
const PESOS_9P = { P1: 1, P2: 2, P3: 1, P4: 2, P5: 4, P6: 2, P7: 1, P8: 2, P9: 1 };

function calcStats9P(readings) {
  // readings deben tener pos = "P1".."P9"
  const map = {};
  readings.forEach(r => { if (r.lux !== "" && !isNaN(+r.lux)) map[r.pos] = +r.lux; });
  const claves = ["P1","P2","P3","P4","P5","P6","P7","P8","P9"];
  if (!claves.every(k => map[k] != null)) {
    // Si no están todos, hacemos promedio simple con los que haya
    return calcStats(readings);
  }
  const sumaPonderada =
    (map.P1 + map.P3 + map.P7 + map.P9) +
    2 * (map.P2 + map.P4 + map.P6 + map.P8) +
    4 * map.P5;
  const avg = sumaPonderada / 16;
  const valores = claves.map(k => map[k]);
  const min = Math.min(...valores);
  const max = Math.max(...valores);
  const uo = avg > 0 ? min / avg : 0;
  // Uniformidad longitudinal: mín / máx de la fila central (P4, P5, P6)
  const ulCentros = [map.P4, map.P5, map.P6];
  const ul = Math.max(...ulCentros) > 0 ? Math.min(...ulCentros) / Math.max(...ulCentros) : 0;
  return { avg, min, max, uo, ul, n: 9, metodo: "9 puntos ponderado RETILAP" };
}

// ────────────────────────────────────────────────────────────────
// MÉTODO CIE 140 (vías M1, M2 — RETILAP 540.2.1)
// N = IF(S≤30, 10, ROUNDUP(S/3))
// D = S/N (longitudinal)  d = W/3 (transversal, 3 carriles)
// Total puntos = 3·N
// ────────────────────────────────────────────────────────────────
function calcGrillaCIE140(S, W) {
  if (!S || !W || S <= 0 || W <= 0) return null;
  const N = S <= 30 ? 10 : Math.ceil(S / 3);
  const D = S / N;
  const d = W / 3;
  const puntos = [];
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < 3; j++) {
      puntos.push({
        id: `CIE_${i + 1}_${j + 1}`,
        pos: `P_${i + 1}_${j + 1}`,
        x: +(D / 2 + i * D).toFixed(2),
        y: +(d / 2 + j * d).toFixed(2),
        lux: "",
        obs: "",
      });
    }
  }
  return { N, D: +D.toFixed(2), d: +d.toFixed(2), puntos, total: puntos.length };
}

// ────────────────────────────────────────────────────────────────
// MÉTODO ÁREA IRREGULAR (parques, plazas — RETILAP)
// p = 0.2 · √(L·W)
// Si área ≤ 100 m² → malla completa, sino malla reducida
// ────────────────────────────────────────────────────────────────
function calcGrillaIrregular(L, W) {
  if (!L || !W || L <= 0 || W <= 0) return null;
  const area = L * W;
  const p = +(0.2 * Math.sqrt(area)).toFixed(2);
  const malla = area <= 100 ? "completa" : "reducida";
  const sep = malla === "completa" ? p : +(p / 1.5).toFixed(2);
  const cols = Math.max(1, Math.floor(L / sep));
  const filas = Math.max(1, Math.floor(W / sep));
  const x0 = +(sep / 2).toFixed(2);
  const y0 = +(sep / 2).toFixed(2);
  const puntos = [];
  for (let i = 0; i < filas; i++) {
    for (let j = 0; j < cols; j++) {
      puntos.push({
        id: `IRR_${i + 1}_${j + 1}`,
        pos: `P_${i + 1}_${j + 1}`,
        x: +(x0 + j * sep).toFixed(2),
        y: +(y0 + i * sep).toFixed(2),
        lux: "",
        obs: "",
      });
    }
  }
  return { area: +area.toFixed(2), p, malla, sep, cols, filas, total: puntos.length, puntos };
}

// Evaluar uniformidad longitudinal para grillas con coordenadas (CIE 140)
function calcUlongitudinalGrilla(readings) {
  // La uniformidad longitudinal en CIE 140 se calcula sobre el centro de los carriles
  // Tomamos el carril central (j=2 de 3, columna del medio)
  const centrales = readings.filter(r => r.pos && r.pos.endsWith("_2") && r.lux !== "" && !isNaN(+r.lux)).map(r => +r.lux);
  if (centrales.length < 2) return 0;
  const min = Math.min(...centrales);
  const max = Math.max(...centrales);
  return max > 0 ? min / max : 0;
}

// Selecciona el cálculo correcto según el tipo de área y método
function statsArea(area) {
  if (!area || !area.readings || !Array.isArray(area.readings) || area.readings.length === 0) return null;
  try {
    if (area.tipo === "AP" && area.metodoMedicion === "9P") {
      return calcStats9P(area.readings);
    }
    if (area.tipo === "AP" && area.metodoMedicion === "CIE140") {
      const s = calcStats(area.readings);
      if (s) s.ul = calcUlongitudinalGrilla(area.readings);
      if (s) s.metodo = "CIE 140";
      return s;
    }
    return calcStats(area.readings);
  } catch (e) {
    console.warn("Error en statsArea:", e);
    return null;
  }
}

function fmt(n, dec = 2) {
  if (n == null || isNaN(n)) return "—";
  return Number(n).toFixed(dec);
}

async function fileToDataURL(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}

async function compressImage(dataURL, maxW = 1200, quality = 0.7) {
  return new Promise((res) => {
    const img = new Image();
    img.onload = () => {
      const ratio = Math.min(1, maxW / img.width);
      const w = img.width * ratio, h = img.height * ratio;
      const c = document.createElement("canvas");
      c.width = w; c.height = h;
      c.getContext("2d").drawImage(img, 0, 0, w, h);
      res(c.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => res(dataURL);
    img.src = dataURL;
  });
}

// ═══════════════════════════════════════════════════════════════
// Persistencia local
// localStorage: solo datos estructurales (sin fotos ni croquis grandes)
// IndexedDB: fotos y croquis (dataURLs grandes)
// ═══════════════════════════════════════════════════════════════
const STORAGE_KEY = "ilumira_exterior_v2";
const DB_NAME = "ilumira_exterior";
const DB_STORE = "blobs";

// ── IndexedDB para blobs ────────────────────────────────────────
let _dbInstance = null;
function openDB() {
  if (_dbInstance) return Promise.resolve(_dbInstance);
  return new Promise((res, rej) => {
    if (!window.indexedDB) return rej(new Error("IndexedDB no disponible"));
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
    };
    req.onsuccess = () => { _dbInstance = req.result; res(req.result); };
    req.onerror = () => rej(req.error);
  });
}

async function dbSet(key, val) {
  try {
    const db = await openDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).put(val, key);
      tx.oncomplete = () => res(true);
      tx.onerror = () => rej(tx.error);
    });
  } catch { return false; }
}

async function dbGet(key) {
  try {
    const db = await openDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(DB_STORE, "readonly");
      const r = tx.objectStore(DB_STORE).get(key);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  } catch { return null; }
}

async function dbClear() {
  try {
    const db = await openDB();
    return new Promise((res) => {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).clear();
      tx.oncomplete = () => res(true);
    });
  } catch { return false; }
}

// ── Limpiar datos viejos de versiones anteriores (auto-migración) ──
function limpiarDatosViejos() {
  try {
    // Borrar datos de la v1 (que tenían fotos como "[foto]")
    if (localStorage.getItem("ilumira_exterior_v1")) {
      localStorage.removeItem("ilumira_exterior_v1");
    }
  } catch {}
}

function saveLocal(data) {
  try {
    const slim = JSON.parse(JSON.stringify(data));
    // Reemplazar fotos y croquis por referencias (los blobs van a IndexedDB)
    if (slim.areas) slim.areas.forEach(a => {
      if (a.fotosGen && Array.isArray(a.fotosGen)) {
        a.fotosGen = a.fotosGen
          .filter(f => f && typeof f === "object")
          .map(f => ({
            id: f.id, ts: f.ts, gps: f.gps, descripcion: f.descripcion,
            _ref: `foto_${a.id}_${f.id}`,
          }));
      } else {
        a.fotosGen = [];
      }
      // Fotos por punto (en cada reading)
      if (a.readings && Array.isArray(a.readings)) {
        a.readings.forEach(r => {
          if (r && r.foto && typeof r.foto === "object" && r.foto.data) {
            r.foto = {
              ts: r.foto.ts, gps: r.foto.gps,
              _ref: `puntofoto_${a.id}_${r.id}`,
            };
          }
        });
      }
      if (a.croquis && typeof a.croquis === "string" && a.croquis.startsWith("data:")) {
        a.croquisRef = `croquis_${a.id}`;
        delete a.croquis;
      } else {
        delete a.croquis;
      }
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(slim));
    // Guardar blobs en IndexedDB (asíncrono, no bloqueamos)
    if (data.areas) data.areas.forEach(async (a) => {
      if (a.croquis && typeof a.croquis === "string" && a.croquis.startsWith("data:")) {
        await dbSet(`croquis_${a.id}`, a.croquis);
      }
      if (Array.isArray(a.fotosGen)) {
        for (const f of a.fotosGen) {
          if (f && f.data && typeof f.data === "string" && f.data.startsWith("data:")) {
            await dbSet(`foto_${a.id}_${f.id}`, f.data);
          }
        }
      }
      // Fotos por punto
      if (Array.isArray(a.readings)) {
        for (const r of a.readings) {
          if (r && r.foto && r.foto.data && typeof r.foto.data === "string" && r.foto.data.startsWith("data:")) {
            await dbSet(`puntofoto_${a.id}_${r.id}`, r.foto.data);
          }
        }
      }
    });
    return true;
  } catch (e) {
    console.warn("saveLocal falló:", e);
    return false;
  }
}

function loadLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

// Hidrata blobs de IndexedDB en las áreas cargadas
async function hidratarBlobs(areas) {
  if (!areas || !Array.isArray(areas)) return [];
  const resultado = [];
  const idsVistos = new Set();
  for (const a of areas) {
    if (!a || typeof a !== "object") continue;
    const area = { ...a };

    // Asegurar ID único (si está repetido o falta, generar uno nuevo)
    if (!area.id || idsVistos.has(area.id)) {
      area.id = uid();
    }
    idsVistos.add(area.id);

    // Asegurar campos básicos
    if (!Array.isArray(area.readings)) area.readings = [];
    if (!Array.isArray(area.fotosGen)) area.fotosGen = [];

    // Asegurar IDs únicos en readings y fotos también
    const readingIdsVistos = new Set();
    area.readings = area.readings.map(r => {
      if (!r || typeof r !== "object") return null;
      let nuevo = { ...r };
      if (!nuevo.id || readingIdsVistos.has(nuevo.id)) nuevo.id = uid();
      readingIdsVistos.add(nuevo.id);
      return nuevo;
    }).filter(r => r);

    const fotoIdsVistos = new Set();
    const fotosHidratadas = [];

    // Hidratar croquis
    if (area.croquisRef) {
      try {
        const c = await dbGet(area.croquisRef);
        if (c) area.croquis = c;
      } catch {}
      delete area.croquisRef;
    }

    // Hidratar fotos
    for (const f of area.fotosGen) {
      if (!f || typeof f !== "object") continue;
      let foto = { ...f };
      if (!foto.id || fotoIdsVistos.has(foto.id)) foto.id = uid();
      fotoIdsVistos.add(foto.id);

      if (foto._ref) {
        try {
          const data = await dbGet(foto._ref);
          if (data) {
            fotosHidratadas.push({ ...foto, data });
          }
        } catch {}
        delete foto._ref;
      } else if (foto.data) {
        fotosHidratadas.push(foto);
      }
    }
    area.fotosGen = fotosHidratadas;

    // Hidratar fotos por punto
    for (const r of area.readings) {
      if (r && r.foto && typeof r.foto === "object" && r.foto._ref) {
        try {
          const data = await dbGet(r.foto._ref);
          if (data) {
            r.foto = { ts: r.foto.ts, gps: r.foto.gps, data };
          } else {
            // Si no existe el blob, eliminar referencia
            delete r.foto;
          }
        } catch {
          delete r.foto;
        }
      }
    }

    resultado.push(area);
  }
  return resultado;
}

// Limpiar datos viejos al arrancar
limpiarDatosViejos();

// ═══════════════════════════════════════════════════════════════
// ERROR BOUNDARY — Captura crashes y los muestra amigablemente
// ═══════════════════════════════════════════════════════════════
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error("ErrorBoundary capturó:", error, info);
  }
  reset = () => {
    this.setState({ hasError: false, error: null });
  };
  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: "100vh", background: "#0e1116", color: "#e8ecf1",
          padding: 20, fontFamily: "system-ui, sans-serif",
        }}>
          <div style={{
            maxWidth: 600, margin: "60px auto", background: "#181c24",
            border: "1px solid #2a3140", borderRadius: 12, padding: 24,
          }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>⚠</div>
            <h2 style={{ color: "#ef4444", margin: "0 0 8px 0", fontSize: 18 }}>
              Algo salió mal
            </h2>
            <p style={{ color: "#7a8499", fontSize: 13, lineHeight: 1.5, marginBottom: 16 }}>
              La aplicación encontró un error. Tus datos están guardados localmente y no se han perdido.
              Intenta lo siguiente:
            </p>
            <div style={{
              background: "#0e1116", padding: 12, borderRadius: 6,
              fontSize: 11, fontFamily: "monospace", color: "#ef4444",
              marginBottom: 16, overflow: "auto", maxHeight: 120,
            }}>
              {String(this.state.error?.message || this.state.error || "Error desconocido")}
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button onClick={this.reset} style={btnStyle("#ffb000", "#0a0a0a")}>↻ Reintentar</button>
              <button onClick={() => window.location.reload()} style={btnStyle("transparent", "#e8ecf1", "#2a3140")}>↺ Recargar página</button>
              <button onClick={() => {
                if (confirm("Esto borra todos los datos locales. ¿Estás seguro?")) {
                  localStorage.clear();
                  if (window.indexedDB) {
                    indexedDB.deleteDatabase("ilumira_exterior");
                  }
                  window.location.reload();
                }
              }} style={btnStyle("transparent", "#ef4444", "#ef4444")}>🗑 Borrar datos y reiniciar</button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function btnStyle(bg, color, border) {
  return {
    padding: "10px 16px", background: bg, color, border: border ? `1px solid ${border}` : "none",
    borderRadius: 6, fontSize: 13, fontWeight: 700, cursor: "pointer",
  };
}

// ═══════════════════════════════════════════════════════════════
// COMPONENTE PRINCIPAL
// ═══════════════════════════════════════════════════════════════
export default function App() {
  const ready = useScripts(CDN_URLS);
  const [step, setStep] = useState("inicio"); // inicio | ast | proyecto | retilap | mediciones | resumen
  const [nightMode, setNightMode] = useState(false);

  // Estado global del proyecto
  const [proyecto, setProyecto] = useState({
    nombre: "",
    cliente: "",
    direccion: "",
    ciudad: "",
    fecha: new Date().toISOString().slice(0, 10),
    hora: new Date().toTimeString().slice(0, 5),
    inspector: "",
    matricula: "",
    luxometro: "",
    luxSerial: "",
    luxCalibracion: "",
    condiciones: "",
    tensionRed: "",
    gps: null,
  });

  const [ast, setAst] = useState({
    fecha: new Date().toISOString().slice(0, 10),
    horaInicio: "",
    duracion: "",
    trabajo: "Inspección de alumbrado público / iluminación exterior bajo RETILAP",
    tiempoEstimado: "3 horas",
    equipos: [],
    condiciones: { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true },
    puntoEncuentro: "",
    riesgos: {},
    epps: {},
    eppsOtros: "",
    pasoApaso: [
      { actividad: "Traslado a obra", riesgo: "Riesgo público / vial", control: "Transporte por empresa contratada, uso cinturón" },
      { actividad: "Llegada y reunión de apertura", riesgo: "Riesgo público / psicosocial", control: "Mantener comunicación con cliente" },
      { actividad: "Inicio de labores y demarcación de zona", riesgo: "Riesgo mecánico / vial", control: "Uso de EPP, conos de señalización" },
      { actividad: "Mediciones fotométricas y verificación", riesgo: "Riesgo eléctrico / atropellos", control: "Uso de EPP, vigilancia tráfico" },
      { actividad: "Reunión de cierre", riesgo: "Riesgo psicosocial", control: "Comunicación adecuada" },
      { actividad: "Traslado de regreso", riesgo: "Riesgo público / vial", control: "Transporte seguro" },
    ],
    observaciones: "",
  });

  const [retilap, setRetilap] = useState({
    items: [...CHECKLIST_RETILAP, ...CHECKLIST_MEDICIONES, ...CHECKLIST_DISENO].reduce((acc, it) => {
      acc[it.n] = { conforme: "", obs: "" };
      return acc;
    }, {}),
    observacionesGenerales: "",
  });

  // Áreas de medición
  const [areas, setAreas] = useState([]);
  const [areaActiva, setAreaActiva] = useState(null);

  // Cargar guardado (con hidratación de blobs desde IndexedDB)
  useEffect(() => {
    (async () => {
      try {
        const saved = loadLocal();
        if (saved && saved.proyecto) {
          setProyecto(saved.proyecto);
          if (saved.ast) setAst(saved.ast);
          if (saved.retilap) setRetilap(saved.retilap);
          if (saved.areas) {
            const hidratadas = await hidratarBlobs(saved.areas);
            setAreas(hidratadas);
          }
        }
      } catch (e) {
        console.warn("Error al cargar datos guardados:", e);
      }
    })();
  }, []);

  // Auto-guardar con debounce (cada 800ms tras última edición)
  const saveTimerRef = useRef(null);
  useEffect(() => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      saveLocal({ proyecto, ast, retilap, areas });
    }, 800);
    return () => { if (saveTimerRef.current) clearTimeout(saveTimerRef.current); };
  }, [proyecto, ast, retilap, areas]);

  // Tema (modo nocturno)
  const theme = nightMode
    ? { bg: "#0a0000", panel: "#1a0505", text: "#ff6b6b", accent: "#ff3333", border: "#3a0a0a", muted: "#7a3030" }
    : { bg: "#0e1116", panel: "#181c24", text: "#e8ecf1", accent: "#ffb000", border: "#2a3140", muted: "#7a8499" };

  return (
    <ErrorBoundary>
      <div style={{
        minHeight: "100vh",
        background: theme.bg,
        color: theme.text,
        fontFamily: "'IBM Plex Sans', system-ui, -apple-system, sans-serif",
        paddingBottom: 100,
      }}>
        <Header
          theme={theme} nightMode={nightMode} setNightMode={setNightMode}
          proyecto={proyecto} ast={ast} retilap={retilap} areas={areas}
          setProyecto={setProyecto} setAst={setAst} setRetilap={setRetilap} setAreas={setAreas}
          setStep={setStep} setAreaActiva={setAreaActiva}
        />

        <div style={{ maxWidth: 980, margin: "0 auto", padding: "16px" }}>
          {step === "inicio"     && <Inicio setStep={setStep} theme={theme} proyecto={proyecto} areas={areas} ast={ast} retilap={retilap} />}
          {step === "ast"        && <ASTForm ast={ast} setAst={setAst} proyecto={proyecto} setProyecto={setProyecto} theme={theme} />}
          {step === "proyecto"   && <ProyectoForm proyecto={proyecto} setProyecto={setProyecto} theme={theme} />}
          {step === "retilap"    && <RetilapForm retilap={retilap} setRetilap={setRetilap} theme={theme} />}
          {step === "mediciones" && <Mediciones areas={areas} setAreas={setAreas} areaActiva={areaActiva} setAreaActiva={setAreaActiva} proyecto={proyecto} theme={theme} />}
          {step === "resumen"    && <Resumen proyecto={proyecto} ast={ast} retilap={retilap} areas={areas} theme={theme} pdfReady={ready} setProyecto={setProyecto} setAst={setAst} setRetilap={setRetilap} setAreas={setAreas} setStep={setStep} />}
        </div>

        <FooterNav step={step} setStep={setStep} theme={theme} />
      </div>
    </ErrorBoundary>
  );
}

// ═══════════════════════════════════════════════════════════════
// HEADER
// ═══════════════════════════════════════════════════════════════
function Header({ theme, nightMode, setNightMode, proyecto, ast, retilap, areas, setProyecto, setAst, setRetilap, setAreas, setStep, setAreaActiva }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const importRef = useRef(null);

  // Estado por defecto (limpio)
  const proyectoVacio = () => ({
    nombre: "", cliente: "", direccion: "", ciudad: "",
    fecha: new Date().toISOString().slice(0, 10),
    hora: new Date().toTimeString().slice(0, 5),
    inspector: "", matricula: "", luxometro: "", luxSerial: "",
    luxCalibracion: "", condiciones: "", tensionRed: "",
    gps: null, firma: null,
  });

  const astVacio = () => ({
    fecha: new Date().toISOString().slice(0, 10),
    horaInicio: "", duracion: "",
    trabajo: "Inspección de alumbrado público / iluminación exterior bajo RETILAP",
    tiempoEstimado: "3 horas",
    equipos: [], condiciones: { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true },
    puntoEncuentro: "", riesgos: {}, epps: {}, eppsOtros: "",
    pasoApaso: [
      { actividad: "Traslado a obra", riesgo: "Riesgo público / vial", control: "Transporte por empresa contratada, uso cinturón" },
      { actividad: "Llegada y reunión de apertura", riesgo: "Riesgo público / psicosocial", control: "Mantener comunicación con cliente" },
      { actividad: "Inicio de labores y demarcación de zona", riesgo: "Riesgo mecánico / vial", control: "Uso de EPP, conos de señalización" },
      { actividad: "Mediciones fotométricas y verificación", riesgo: "Riesgo eléctrico / atropellos", control: "Uso de EPP, vigilancia tráfico" },
      { actividad: "Reunión de cierre", riesgo: "Riesgo psicosocial", control: "Comunicación adecuada" },
      { actividad: "Traslado de regreso", riesgo: "Riesgo público / vial", control: "Transporte seguro" },
    ],
    observaciones: "",
  });

  const retilapVacio = () => ({
    items: [...CHECKLIST_RETILAP, ...CHECKLIST_MEDICIONES, ...CHECKLIST_DISENO].reduce((acc, it) => {
      acc[it.n] = { conforme: "", obs: "" };
      return acc;
    }, {}),
    observacionesGenerales: "",
  });

  const cerrarMenu = () => setMenuOpen(false);

  // ── Acciones del menú ───────────────────────────────────────
  const accionNueva = async () => {
    const tieneCambios = proyecto?.nombre || (areas && areas.length > 0);
    if (tieneCambios) {
      const opcion = window.prompt(
        "Tienes una inspección sin guardar.\n\n" +
        "Escribe:\n" +
        "  1 = Descargar respaldo y empezar nueva\n" +
        "  2 = Empezar nueva sin guardar (PIERDES los datos)\n" +
        "  Cancelar = no hacer nada"
      );
      if (opcion === "1") {
        descargarJSON();
      } else if (opcion !== "2") {
        cerrarMenu();
        return;
      }
    }
    // Limpiar todo
    localStorage.removeItem(STORAGE_KEY);
    await dbClear();
    setProyecto(proyectoVacio());
    setAst(astVacio());
    setRetilap(retilapVacio());
    setAreas([]);
    setAreaActiva(null);
    setStep("inicio");
    cerrarMenu();
  };

  const descargarJSON = () => {
    try {
      const data = { proyecto, ast, retilap, areas, _versionApp: "ilumira-exterior-v2", _exportadoEn: new Date().toISOString() };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      const nombre = (proyecto?.nombre || "inspeccion").replace(/[^a-zA-Z0-9]/g, "_").slice(0, 40);
      const fecha = (proyecto?.fecha || new Date().toISOString().slice(0, 10));
      a.download = `ILUMIRA_${nombre}_${fecha}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      cerrarMenu();
    } catch (e) {
      alert("Error al descargar: " + e.message);
    }
  };

  const cargarJSON = () => {
    importRef.current?.click();
  };

  const onFileSelected = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const tieneCambios = proyecto?.nombre || (areas && areas.length > 0);
    if (tieneCambios && !confirm("Cargar este respaldo reemplazará la inspección actual. ¿Continuar?")) {
      e.target.value = ""; return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (data.proyecto) setProyecto(data.proyecto);
        if (data.ast) setAst(data.ast);
        if (data.retilap) setRetilap(data.retilap);
        if (data.areas) setAreas(data.areas);
        setAreaActiva(null);
        setStep("inicio");
        alert("✓ Inspección cargada correctamente");
        cerrarMenu();
      } catch (err) {
        alert("Error: el archivo no es un respaldo válido. " + err.message);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const limpiarTodo = async () => {
    if (!confirm("¿Borrar la inspección actual? Esto NO se puede deshacer.\n\nSi tienes algo importante, primero descarga el respaldo JSON.")) return;
    localStorage.removeItem(STORAGE_KEY);
    await dbClear();
    setProyecto(proyectoVacio());
    setAst(astVacio());
    setRetilap(retilapVacio());
    setAreas([]);
    setAreaActiva(null);
    setStep("inicio");
    cerrarMenu();
  };

  // Estado del proyecto actual (para mostrar en el menú)
  const tieneProyecto = !!(proyecto?.nombre);
  const numAreas = (areas || []).length;

  return (
    <>
      <div style={{
        background: `linear-gradient(135deg, ${theme.panel} 0%, ${theme.bg} 100%)`,
        borderBottom: `1px solid ${theme.border}`,
        padding: "14px 16px",
        position: "sticky", top: 0, zIndex: 100,
        backdropFilter: "blur(10px)",
      }}>
        <div style={{ maxWidth: 980, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 8,
              background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent}80)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, fontWeight: 900, color: "#0a0a0a",
            }}>◐</div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: 1.5 }}>
                ILUMIRA <span style={{ color: theme.accent }}>EXTERIOR</span>
              </div>
              <div style={{ fontSize: 10, color: theme.muted, letterSpacing: 1, textTransform: "uppercase" }}>
                Iluminación y Energía SAS
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              onClick={() => setNightMode(!nightMode)}
              style={{
                background: "transparent", border: `1px solid ${theme.border}`,
                color: theme.text, padding: "6px 10px", borderRadius: 6,
                cursor: "pointer", fontSize: 14,
              }}
              title="Modo nocturno (campo en obra)"
            >{nightMode ? "☀" : "☾"}</button>
            <button
              onClick={() => setMenuOpen(true)}
              style={{
                background: theme.accent, border: "none",
                color: "#0a0a0a", padding: "6px 12px", borderRadius: 6,
                cursor: "pointer", fontSize: 16, fontWeight: 700,
              }}
              title="Menú"
            >☰</button>
          </div>
        </div>
      </div>

      {/* Input oculto para cargar JSON */}
      <input ref={importRef} type="file" accept=".json,application/json" onChange={onFileSelected} style={{ display: "none" }} />

      {/* MODAL del menú */}
      {menuOpen && (
        <div
          onClick={cerrarMenu}
          style={{
            position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(0,0,0,0.7)", zIndex: 200,
            display: "flex", alignItems: "flex-start", justifyContent: "flex-end",
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              width: "85%", maxWidth: 380, height: "100%",
              background: theme.panel, borderLeft: `1px solid ${theme.border}`,
              padding: 16, overflowY: "auto",
              boxShadow: "-4px 0 30px rgba(0,0,0,0.5)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: 1 }}>MENÚ</div>
              <button onClick={cerrarMenu} style={{
                background: "transparent", border: `1px solid ${theme.border}`,
                color: theme.text, width: 30, height: 30, borderRadius: 6,
                cursor: "pointer", fontSize: 14,
              }}>✕</button>
            </div>

            {/* Estado actual */}
            <div style={{
              background: theme.bg, padding: 12, borderRadius: 8,
              border: `1px solid ${theme.border}`, marginBottom: 16,
            }}>
              <div style={{ fontSize: 9, color: theme.muted, letterSpacing: 1, fontWeight: 700, marginBottom: 4 }}>
                INSPECCIÓN ACTUAL
              </div>
              {tieneProyecto ? (
                <>
                  <div style={{ fontSize: 13, fontWeight: 700, color: theme.accent }}>
                    {proyecto.nombre}
                  </div>
                  <div style={{ fontSize: 11, color: theme.muted, marginTop: 2 }}>
                    {proyecto.cliente || "Sin cliente"} · {numAreas} área(s) · {proyecto.fecha || ""}
                  </div>
                </>
              ) : (
                <div style={{ fontSize: 12, color: theme.muted }}>
                  Sin inspección iniciada
                </div>
              )}
            </div>

            {/* Acciones */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <MenuItem theme={theme} icon="🆕" title="Nueva inspección" desc="Empieza una nueva (te ofrece descargar respaldo primero)" onClick={accionNueva} color="#10b981" />
              <MenuItem theme={theme} icon="💾" title="Descargar respaldo (JSON)" desc="Guarda toda la inspección actual en un archivo" onClick={descargarJSON} color="#3b82f6" disabled={!tieneProyecto} />
              <MenuItem theme={theme} icon="📂" title="Cargar respaldo (JSON)" desc="Abre una inspección guardada" onClick={cargarJSON} color="#a855f7" />
              <MenuItem theme={theme} icon="🗑" title="Borrar inspección actual" desc="Elimina TODOS los datos actuales" onClick={limpiarTodo} color="#ef4444" disabled={!tieneProyecto} />
            </div>

            <div style={{ height: 1, background: theme.border, margin: "20px 0" }}></div>

            <div style={{ fontSize: 10, color: theme.muted, lineHeight: 1.5 }}>
              💡 <b>Tip:</b> los datos se autoguardan en el dispositivo. Si cambias de celular o limpias el navegador, descarga el respaldo JSON antes y luego cárgalo de nuevo.
              <br/><br/>
              ☰ disponible siempre desde cualquier pantalla.
            </div>

            <div style={{ marginTop: 20, fontSize: 9, color: theme.muted, textAlign: "center", letterSpacing: 1 }}>
              ILUMIRA EXTERIOR · OIN ASIK<br/>
              R. Vides · Iluminación y Energía SAS
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function MenuItem({ theme, icon, title, desc, onClick, color, disabled }) {
  return (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      style={{
        display: "flex", alignItems: "center", gap: 12,
        background: theme.bg, border: `1px solid ${theme.border}`,
        borderRadius: 10, padding: "12px 14px",
        cursor: disabled ? "not-allowed" : "pointer",
        color: theme.text, textAlign: "left", width: "100%",
        opacity: disabled ? 0.4 : 1,
        fontFamily: "inherit",
      }}
    >
      <div style={{
        fontSize: 18, width: 36, height: 36,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: color + "22", borderRadius: 8, flexShrink: 0,
      }}>{icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 13 }}>{title}</div>
        <div style={{ fontSize: 10, color: theme.muted, marginTop: 2, lineHeight: 1.3 }}>{desc}</div>
      </div>
    </button>
  );
}

// ═══════════════════════════════════════════════════════════════
// PANTALLA INICIO
// ═══════════════════════════════════════════════════════════════
function Inicio({ setStep, theme, proyecto, areas, ast, retilap }) {
  // Defensivo: asegurar tipos correctos
  const areasSafe = (areas || []).map(a => ({
    ...a,
    readings: Array.isArray(a?.readings) ? a.readings : [],
  }));
  const astSafe = ast || {};
  const retilapItems = retilap?.items || {};

  // Calcular progreso de cada sección
  const progAst = (() => {
    try {
      const condOK = astSafe.condiciones && Object.keys(astSafe.condiciones).length > 0;
      const equiposOK = Array.isArray(astSafe.equipos) && astSafe.equipos.length > 0;
      const riesgosOK = astSafe.riesgos && Object.values(astSafe.riesgos).some(v => v);
      const eppsOK = astSafe.epps && Object.values(astSafe.epps).some(v => v);
      const completos = [condOK, equiposOK, riesgosOK, eppsOK, !!astSafe.puntoEncuentro].filter(x => x).length;
      return Math.round((completos / 5) * 100);
    } catch { return 0; }
  })();

  const progProyecto = (() => {
    try {
      const items = [proyecto?.nombre, proyecto?.cliente, proyecto?.direccion, proyecto?.ciudad, proyecto?.inspector, proyecto?.matricula, proyecto?.luxometro];
      return Math.round((items.filter(x => x && String(x).length > 0).length / items.length) * 100);
    } catch { return 0; }
  })();

  const totalItems = Object.keys(retilapItems).length;
  const itemsRespondidos = Object.values(retilapItems).filter(v => v?.conforme).length;
  const progRetilap = totalItems > 0 ? Math.round((itemsRespondidos / totalItems) * 100) : 0;

  const progMediciones = (() => {
    try {
      if (areasSafe.length === 0) return 0;
      const conPuntos = areasSafe.filter(a => {
        const llenos = a.readings.filter(r => r?.lux !== "" && r?.lux != null).length;
        return llenos === a.readings.length && llenos > 0;
      }).length;
      return Math.round((conPuntos / areasSafe.length) * 100);
    } catch { return 0; }
  })();

  const totalLecturas = areasSafe.reduce((s, a) => s + a.readings.filter(r => r?.lux !== "" && r?.lux != null).length, 0);
  const totalFotosPunto = areasSafe.reduce((s, a) => s + a.readings.filter(r => r?.foto?.data).length, 0);
  const totalFotosGen = areasSafe.reduce((s, a) => s + (a.fotosGen || []).filter(f => f?.data).length, 0);

  const tiles = [
    { id: "ast",        title: "1. AST",                 desc: "Análisis Seguro de Trabajo",        icon: "⚠", color: "#ef4444", prog: progAst },
    { id: "proyecto",   title: "2. Datos del Proyecto",  desc: "Cliente, sitio, equipo, GPS",       icon: "▣", color: "#3b82f6", prog: progProyecto },
    { id: "retilap",    title: "3. Verificación RETILAP",desc: `${itemsRespondidos}/${totalItems} ítems respondidos`, icon: "✓", color: "#10b981", prog: progRetilap },
    { id: "mediciones", title: "4. Mediciones",          desc: `${areasSafe.length} área(s) · ${totalLecturas} lecturas · 📷 ${totalFotosPunto + totalFotosGen} fotos`, icon: "◉", color: "#f59e0b", prog: progMediciones },
    { id: "resumen",    title: "5. Resumen y Exportar",  desc: "Genera 3 PDFs + ZIP de fotos",      icon: "↓", color: "#a855f7", prog: null },
  ];

  return (
    <div>
      <div style={{
        background: `linear-gradient(135deg, ${theme.panel}, ${theme.bg})`,
        border: `1px solid ${theme.border}`, borderRadius: 12,
        padding: 20, marginBottom: 16,
      }}>
        <div style={{ fontSize: 11, color: theme.muted, letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>
          Software de inspección RETILAP · Exterior
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.2, marginBottom: 8 }}>
          Alumbrado público, escenarios deportivos y parques
        </div>
        <div style={{ fontSize: 13, color: theme.muted, lineHeight: 1.5 }}>
          Diligencia los 3 formatos normativos (AST · Verificación RETILAP · Medidas de Iluminancia) y exporta los PDFs listos para entregar.
        </div>
        {proyecto?.nombre && (
          <div style={{ marginTop: 14, padding: 10, background: theme.bg, borderRadius: 8, fontSize: 12 }}>
            <div style={{ color: theme.muted }}>Proyecto en curso:</div>
            <div style={{ fontWeight: 700, color: theme.accent }}>{proyecto.nombre}</div>
            <div style={{ color: theme.muted, fontSize: 11 }}>
              {areasSafe.length} área(s) · {proyecto?.cliente || "sin cliente"} · {proyecto?.fecha || ""}
            </div>
          </div>
        )}
      </div>

      <div style={{ display: "grid", gap: 10 }}>
        {tiles.map(t => (
          <button
            key={t.id}
            onClick={() => setStep(t.id)}
            style={{
              display: "flex", alignItems: "center", gap: 14,
              background: theme.panel, border: `1px solid ${theme.border}`,
              borderRadius: 10, padding: "14px 16px",
              cursor: "pointer", color: theme.text, textAlign: "left",
              transition: "transform .15s, border-color .15s",
              position: "relative", overflow: "hidden",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = t.color; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = theme.border; }}
          >
            {/* Barra de progreso al fondo */}
            {t.prog != null && (
              <div style={{
                position: "absolute", left: 0, bottom: 0, height: 2,
                width: `${t.prog}%`, background: t.color,
                transition: "width .3s",
              }}></div>
            )}
            <div style={{
              width: 40, height: 40, borderRadius: 8,
              background: `${t.color}22`, color: t.color,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, fontWeight: 800, flexShrink: 0,
            }}>{t.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{t.title}</div>
              <div style={{ fontSize: 11, color: theme.muted, marginTop: 2 }}>{t.desc}</div>
            </div>
            {t.prog != null && (
              <div style={{
                fontSize: 11, fontWeight: 700, color: t.prog >= 100 ? "#10b981" : theme.muted,
                flexShrink: 0,
              }}>{t.prog >= 100 ? "✓" : `${t.prog}%`}</div>
            )}
            <div style={{ color: theme.muted }}>›</div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// AST — Análisis Seguro de Trabajo
// ═══════════════════════════════════════════════════════════════
function ASTForm({ ast, setAst, proyecto, setProyecto, theme }) {
  const upd = (k, v) => setAst({ ...ast, [k]: v });
  const updRiesgo = (r) => setAst({ ...ast, riesgos: { ...ast.riesgos, [r]: !ast.riesgos[r] } });
  const updEpp = (e) => setAst({ ...ast, epps: { ...ast.epps, [e]: !ast.epps[e] } });
  const updEquipo = (e) => {
    const has = ast.equipos.includes(e);
    setAst({ ...ast, equipos: has ? ast.equipos.filter(x => x !== e) : [...ast.equipos, e] });
  };
  const updPaso = (i, k, v) => {
    const arr = [...ast.pasoApaso];
    arr[i] = { ...arr[i], [k]: v };
    setAst({ ...ast, pasoApaso: arr });
  };
  const addPaso = () => setAst({ ...ast, pasoApaso: [...ast.pasoApaso, { actividad: "", riesgo: "", control: "" }] });
  const delPaso = (i) => setAst({ ...ast, pasoApaso: ast.pasoApaso.filter((_, x) => x !== i) });

  return (
    <div>
      <SectionTitle theme={theme} title="ANÁLISIS SEGURO DE TRABAJO" sub="F-OI-01-06" color="#ef4444" />

      <Card theme={theme} title="Información del proyecto">
        <Field theme={theme} label="Proyecto"><Input theme={theme} v={proyecto.nombre} on={v => setProyecto({ ...proyecto, nombre: v })} /></Field>
        <Field theme={theme} label="Cliente"><Input theme={theme} v={proyecto.cliente} on={v => setProyecto({ ...proyecto, cliente: v })} /></Field>
        <Row>
          <Field theme={theme} label="Dirección"><Input theme={theme} v={proyecto.direccion} on={v => setProyecto({ ...proyecto, direccion: v })} /></Field>
          <Field theme={theme} label="Ciudad"><Input theme={theme} v={proyecto.ciudad} on={v => setProyecto({ ...proyecto, ciudad: v })} /></Field>
        </Row>
        <Row>
          <Field theme={theme} label="Fecha"><Input theme={theme} type="date" v={ast.fecha} on={v => upd("fecha", v)} /></Field>
          <Field theme={theme} label="Hora inicio"><Input theme={theme} type="time" v={ast.horaInicio} on={v => upd("horaInicio", v)} /></Field>
          <Field theme={theme} label="Tiempo estimado"><Input theme={theme} v={ast.tiempoEstimado} on={v => upd("tiempoEstimado", v)} /></Field>
        </Row>
        <Field theme={theme} label="Inspector(es)"><Input theme={theme} v={proyecto.inspector} on={v => setProyecto({ ...proyecto, inspector: v })} /></Field>
        <Field theme={theme} label="Trabajo a realizar"><Textarea theme={theme} v={ast.trabajo} on={v => upd("trabajo", v)} /></Field>
      </Card>

      <Card theme={theme} title="Equipos a utilizar">
        <CheckGrid theme={theme} options={EQUIPOS_TRABAJO} selected={ast.equipos} onToggle={updEquipo} />
      </Card>

      <Card theme={theme} title="Condiciones de seguridad del lugar (marca SI)">
        {[
          "Soporte físico de seguridad social al día",
          "Áreas identificadas donde se ejecuta el trabajo",
          "Inspección ocular de condiciones de seguridad realizada",
          "Observación preventiva con las 7A's",
          "Riesgos identificados al realizar los trabajos",
          "Rutas de evacuación y punto de encuentro identificadas",
        ].map((t, i) => {
          const k = i + 1;
          return (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: `1px solid ${theme.border}` }}>
              <div style={{ flex: 1, fontSize: 12 }}>{k}. {t}</div>
              <CheckPill theme={theme} active={ast.condiciones[k] === true} label="SI" onClick={() => setAst({ ...ast, condiciones: { ...ast.condiciones, [k]: true } })} color="#10b981" />
              <CheckPill theme={theme} active={ast.condiciones[k] === false} label="NO" onClick={() => setAst({ ...ast, condiciones: { ...ast.condiciones, [k]: false } })} color="#ef4444" />
            </div>
          );
        })}
        <Field theme={theme} label="7. Punto de encuentro"><Input theme={theme} v={ast.puntoEncuentro} on={v => upd("puntoEncuentro", v)} placeholder="Ej: portería principal, parqueadero..." /></Field>
      </Card>

      <Card theme={theme} title={`Riesgos previstos · ${Object.values(ast.riesgos).filter(v => v).length} marcados`}>
        <CheckGrid theme={theme} options={RIESGOS_AST} selected={Object.keys(ast.riesgos).filter(k => ast.riesgos[k])} onToggle={updRiesgo} />
      </Card>

      <Card theme={theme} title={`Elementos de Protección Personal · ${Object.values(ast.epps).filter(v => v).length} marcados`}>
        <CheckGrid theme={theme} options={EPP_LISTA} selected={Object.keys(ast.epps).filter(k => ast.epps[k])} onToggle={updEpp} />
        <Field theme={theme} label="Otros EPPs"><Input theme={theme} v={ast.eppsOtros} on={v => upd("eppsOtros", v)} placeholder="Especifica si aplica" /></Field>
      </Card>

      <Card theme={theme} title="Paso a paso de la actividad">
        {ast.pasoApaso.map((p, i) => (
          <div key={i} style={{ background: theme.bg, padding: 10, borderRadius: 8, marginBottom: 8, border: `1px solid ${theme.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <div style={{ fontSize: 11, color: theme.muted, fontWeight: 600 }}>PASO {i + 1}</div>
              <button onClick={() => delPaso(i)} style={{ background: "transparent", border: "none", color: "#ef4444", cursor: "pointer", fontSize: 12 }}>✕ Eliminar</button>
            </div>
            <Field theme={theme} label="Actividad"><Input theme={theme} v={p.actividad} on={v => updPaso(i, "actividad", v)} /></Field>
            <Field theme={theme} label="Riesgo / peligro"><Input theme={theme} v={p.riesgo} on={v => updPaso(i, "riesgo", v)} /></Field>
            <Field theme={theme} label="Control"><Input theme={theme} v={p.control} on={v => updPaso(i, "control", v)} /></Field>
          </div>
        ))}
        <Button theme={theme} onClick={addPaso}>+ Agregar paso</Button>
      </Card>

      <Card theme={theme} title="Observaciones">
        <Textarea theme={theme} v={ast.observaciones} on={v => upd("observaciones", v)} rows={3} />
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// PROYECTO — Datos generales del proyecto
// ═══════════════════════════════════════════════════════════════
function ProyectoForm({ proyecto, setProyecto, theme }) {
  const upd = (k, v) => setProyecto({ ...proyecto, [k]: v });

  const tomarGPS = () => {
    if (!navigator.geolocation) return alert("GPS no disponible en este dispositivo.");
    navigator.geolocation.getCurrentPosition(
      (pos) => upd("gps", { lat: pos.coords.latitude, lng: pos.coords.longitude, acc: pos.coords.accuracy }),
      (err) => alert("Error GPS: " + err.message),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <div>
      <SectionTitle theme={theme} title="DATOS DEL PROYECTO" sub="Información general — se replica en los 3 formatos" color="#3b82f6" />

      <Card theme={theme} title="Identificación">
        <Field theme={theme} label="Nombre de la instalación"><Input theme={theme} v={proyecto.nombre} on={v => upd("nombre", v)} placeholder="Ej: Alumbrado público Av. Murillo Tramo 3" /></Field>
        <Field theme={theme} label="Cliente"><Input theme={theme} v={proyecto.cliente} on={v => upd("cliente", v)} /></Field>
        <Row>
          <Field theme={theme} label="Dirección"><Input theme={theme} v={proyecto.direccion} on={v => upd("direccion", v)} /></Field>
          <Field theme={theme} label="Ciudad"><Input theme={theme} v={proyecto.ciudad} on={v => upd("ciudad", v)} /></Field>
        </Row>
        <Row>
          <Field theme={theme} label="Fecha"><Input theme={theme} type="date" v={proyecto.fecha} on={v => upd("fecha", v)} /></Field>
          <Field theme={theme} label="Hora"><Input theme={theme} type="time" v={proyecto.hora} on={v => upd("hora", v)} /></Field>
        </Row>
      </Card>

      <Card theme={theme} title="Inspector responsable">
        <Field theme={theme} label="Nombre del inspector"><Input theme={theme} v={proyecto.inspector} on={v => upd("inspector", v)} /></Field>
        <Field theme={theme} label="Matrícula profesional"><Input theme={theme} v={proyecto.matricula} on={v => upd("matricula", v)} /></Field>
      </Card>

      <Card theme={theme} title="Equipo de medida">
        <Field theme={theme} label="Luxómetro (marca / referencia)"><Input theme={theme} v={proyecto.luxometro} on={v => upd("luxometro", v)} placeholder="Ej: Extech HD450" /></Field>
        <Row>
          <Field theme={theme} label="N° Serie"><Input theme={theme} v={proyecto.luxSerial} on={v => upd("luxSerial", v)} /></Field>
          <Field theme={theme} label="Última calibración"><Input theme={theme} type="date" v={proyecto.luxCalibracion} on={v => upd("luxCalibracion", v)} /></Field>
        </Row>
      </Card>

      <Card theme={theme} title="Condiciones del sitio">
        <Field theme={theme} label="Condiciones atmosféricas de la noche">
          <Input theme={theme} v={proyecto.condiciones} on={v => upd("condiciones", v)} placeholder="Ej: cielo despejado, sin lluvia, T° 27°C" />
        </Field>
        <Field theme={theme} label="Tensión medida en la red (V)">
          <Input theme={theme} v={proyecto.tensionRed} on={v => upd("tensionRed", v)} placeholder="Ej: 220 V" />
        </Field>
        <Field theme={theme} label="Ubicación GPS">
          {proyecto.gps ? (
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <div style={{ fontSize: 12, color: theme.muted }}>
                {fmt(proyecto.gps.lat, 6)}, {fmt(proyecto.gps.lng, 6)} (±{fmt(proyecto.gps.acc, 0)}m)
              </div>
              <Button theme={theme} onClick={tomarGPS} small>Actualizar</Button>
            </div>
          ) : <Button theme={theme} onClick={tomarGPS}>📍 Tomar ubicación GPS</Button>}
        </Field>
      </Card>
      <Card theme={theme} title="Firma del inspector">
        <FirmaDigital
          firma={proyecto.firma}
          setFirma={(f) => upd("firma", f)}
          theme={theme}
        />
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// FIRMA DIGITAL
// ═══════════════════════════════════════════════════════════════
function FirmaDigital({ firma, setFirma, theme }) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastRef = useRef({ x: 0, y: 0 });

  // Restaurar firma si existe
  useEffect(() => {
    if (firma && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      };
      img.src = firma;
    }
  }, []);

  const getPos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const t = e.touches ? e.touches[0] : e;
    return {
      x: (t.clientX - rect.left) * (canvas.width / rect.width),
      y: (t.clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  const start = (e) => {
    e.preventDefault();
    drawingRef.current = true;
    lastRef.current = getPos(e);
  };

  const move = (e) => {
    if (!drawingRef.current) return;
    e.preventDefault();
    const ctx = canvasRef.current.getContext("2d");
    const p = getPos(e);
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(lastRef.current.x, lastRef.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    lastRef.current = p;
  };

  const end = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    setFirma(canvasRef.current.toDataURL("image/png"));
  };

  const limpiar = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setFirma(null);
  };

  return (
    <div>
      <div style={{ background: "#fff", borderRadius: 8, border: `1px solid ${theme.border}`, overflow: "hidden" }}>
        <canvas
          ref={canvasRef}
          width={500} height={140}
          style={{ display: "block", width: "100%", height: "auto", touchAction: "none", cursor: "crosshair" }}
          onMouseDown={start} onMouseMove={move} onMouseUp={end} onMouseLeave={end}
          onTouchStart={start} onTouchMove={move} onTouchEnd={end}
        />
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
        <Button theme={theme} onClick={limpiar} small>🗑 Borrar firma</Button>
        {firma && <span style={{ fontSize: 11, color: "#10b981", alignSelf: "center" }}>✓ Firma capturada</span>}
      </div>
    </div>
  );
}
function RetilapForm({ retilap, setRetilap, theme }) {
  const setItem = (n, key, val) => {
    setRetilap({
      ...retilap,
      items: { ...retilap.items, [n]: { ...retilap.items[n], [key]: val } }
    });
  };

  const renderGroup = (title, items, color) => (
    <Card theme={theme} title={title} headerColor={color}>
      {items.map(it => {
        const v = retilap.items[it.n] || {};
        return (
          <div key={it.n} style={{
            background: theme.bg, padding: 12, borderRadius: 8,
            marginBottom: 8, border: `1px solid ${theme.border}`,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
              <div style={{ fontSize: 11, color: theme.muted, fontWeight: 700 }}>
                ÍTEM {it.n} · Ref. RETILAP {it.ref}
              </div>
            </div>
            <div style={{ fontSize: 13, marginBottom: 10, lineHeight: 1.4 }}>{it.texto}</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
              <CheckPill theme={theme} active={v.conforme === "SI"}  label="✓ Conforme"      onClick={() => setItem(it.n, "conforme", "SI")}  color="#10b981" />
              <CheckPill theme={theme} active={v.conforme === "NO"}  label="✗ No conforme"   onClick={() => setItem(it.n, "conforme", "NO")}  color="#ef4444" />
              <CheckPill theme={theme} active={v.conforme === "NA"}  label="No aplica"       onClick={() => setItem(it.n, "conforme", "NA")}  color="#6b7280" />
            </div>
            <Input theme={theme} v={v.obs || ""} on={x => setItem(it.n, "obs", x)} placeholder="Observación (opcional)" small />
          </div>
        );
      })}
    </Card>
  );

  // Resumen de cumplimiento
  const total = Object.keys(retilap.items).length;
  const conformes = Object.values(retilap.items).filter(v => v.conforme === "SI").length;
  const noConf = Object.values(retilap.items).filter(v => v.conforme === "NO").length;
  const na = Object.values(retilap.items).filter(v => v.conforme === "NA").length;
  const pend = total - conformes - noConf - na;

  // Ítems pendientes (sin responder)
  const itemsPendientes = [...CHECKLIST_RETILAP, ...CHECKLIST_MEDICIONES, ...CHECKLIST_DISENO]
    .filter(it => !retilap.items[it.n] || !retilap.items[it.n].conforme);

  return (
    <div>
      <SectionTitle theme={theme} title="VERIFICACIÓN EN CAMPO RETILAP" sub="F-OI-06-07 · Checklist exterior" color="#10b981" />

      <Card theme={theme} title="Estado del checklist">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          <Stat theme={theme} label="Conformes" value={conformes} color="#10b981" />
          <Stat theme={theme} label="No conformes" value={noConf} color="#ef4444" />
          <Stat theme={theme} label="No aplican" value={na} color="#6b7280" />
          <Stat theme={theme} label="Pendientes" value={pend} color="#f59e0b" />
        </div>
        {/* Barra de progreso */}
        <div style={{ marginTop: 12, height: 6, background: theme.bg, borderRadius: 3, overflow: "hidden", display: "flex" }}>
          <div style={{ width: `${(conformes/total)*100}%`, background: "#10b981" }}></div>
          <div style={{ width: `${(noConf/total)*100}%`, background: "#ef4444" }}></div>
          <div style={{ width: `${(na/total)*100}%`, background: "#6b7280" }}></div>
        </div>
        <div style={{ fontSize: 10, color: theme.muted, marginTop: 6, textAlign: "center" }}>
          {Math.round(((total - pend) / total) * 100)}% completado · {pend} ítem(s) por responder
        </div>
        {itemsPendientes.length > 0 && itemsPendientes.length <= 6 && (
          <div style={{ marginTop: 10, padding: 8, background: theme.bg, borderRadius: 6, fontSize: 10, color: theme.muted }}>
            <b style={{ color: "#f59e0b" }}>Pendientes:</b> {itemsPendientes.map(it => `#${it.n}`).join(", ")}
          </div>
        )}
      </Card>

      {renderGroup("Verificaciones generales (1-18)", CHECKLIST_RETILAP, "#10b981")}
      {renderGroup("Mediciones generales (19-23)", CHECKLIST_MEDICIONES, "#f59e0b")}
      {renderGroup("Cumplimiento de diseño (24)", CHECKLIST_DISENO, "#a855f7")}

      <Card theme={theme} title="Observaciones generales">
        <Textarea theme={theme} v={retilap.observacionesGenerales} on={v => setRetilap({ ...retilap, observacionesGenerales: v })} rows={4} />
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MEDICIONES — Manejo de áreas
// ═══════════════════════════════════════════════════════════════
function Mediciones({ areas, setAreas, areaActiva, setAreaActiva, proyecto, theme }) {
  const [mostrarTipo, setMostrarTipo] = useState(false);

  const crearArea = (tipo) => {
    const id = uid();
    let area = { id, tipo, nombre: "", clase: null, fotosGen: [], obsGen: "", readings: [], croquis: null };

    if (tipo === "AP") {
      area = {
        ...area,
        nombre: "Tramo de vía",
        ancho: "", interdistancia: "", altura: "", avance: "",
        distPosteCalzada: "", angulo: "", tipoLuminaria: "", potencia: "",
        tipoApoyo: "", longApoyo: "", disposicion: "Unilateral", tensionLum: "",
        separador: false, nSeparadores: "",
        suciedad: false,
        metodoMedicion: "9P", // "9P" | "CIE140"
        // 9 puntos ponderados (P1..P9 según RETILAP)
        readings: [
          { id: uid(), pos: "P1", lux: "", obs: "" }, { id: uid(), pos: "P2", lux: "", obs: "" }, { id: uid(), pos: "P3", lux: "", obs: "" },
          { id: uid(), pos: "P4", lux: "", obs: "" }, { id: uid(), pos: "P5", lux: "", obs: "" }, { id: uid(), pos: "P6", lux: "", obs: "" },
          { id: uid(), pos: "P7", lux: "", obs: "" }, { id: uid(), pos: "P8", lux: "", obs: "" }, { id: uid(), pos: "P9", lux: "", obs: "" },
        ],
        cieGrilla: null, // se calcula al elegir CIE 140
      };
    } else if (tipo === "DEP") {
      area = { ...area, largo: "", ancho: "", filas: 4, columnas: 4, alturaMontaje: "", tipoLuminaria: "", potencia: "", nLuminarias: "", readings: [] };
      area.readings = generarGrillaReadings(area.filas, area.columnas);
    } else if (tipo === "PARQUE") {
      // Parque usa método de área irregular automático
      area = {
        ...area,
        largo: "", ancho: "", alturaMontaje: "", tipoLuminaria: "", potencia: "", nLuminarias: "",
        usarAuto: true, // si true, calcula con la fórmula irregular; si false, grilla manual
        filas: 4, columnas: 4,
        irrInfo: null,
        readings: [],
      };
    } else if (tipo === "MALLA") {
      area = { ...area, descripcion: "", readings: [{ id: uid(), pos: "P1", lux: "", obs: "" }] };
    }

    setAreas([...areas, area]);
    setAreaActiva(id);
    setMostrarTipo(false);
  };

  const updArea = (id, patch) => setAreas(areas.map(a => a.id === id ? { ...a, ...patch } : a));
  const delArea = (id) => {
    if (!confirm("¿Eliminar esta área?")) return;
    setAreas(areas.filter(a => a.id !== id));
    if (areaActiva === id) setAreaActiva(null);
  };
  const duplicarArea = (id) => {
    const orig = areas.find(a => a.id === id);
    if (!orig) return;
    if (!confirm(`Duplicar "${orig.nombre || "esta área"}"? Se copiarán todos los datos pero no las mediciones, fotos ni croquis.`)) return;
    // Deep clone, nuevo id, vaciar lecturas, fotos y croquis
    const copia = JSON.parse(JSON.stringify(orig));
    copia.id = uid();
    copia.nombre = (orig.nombre || "Área") + " (copia)";
    copia.fotosGen = [];
    copia.croquis = null;
    copia.croquisPostes = [];
    copia.croquisTextos = [];
    copia.croquisTrazos = [];
    copia.obsGen = "";
    // Vaciar mediciones pero mantener estructura de puntos
    if (copia.readings) copia.readings = copia.readings.map(r => ({ ...r, id: uid(), lux: "", obs: "" }));
    setAreas([...areas, copia]);
    setAreaActiva(copia.id);
  };

  const activa = areas.find(a => a.id === areaActiva);

  if (activa) {
    return <AreaEditor area={activa} updArea={(p) => updArea(activa.id, p)} onClose={() => setAreaActiva(null)} onDelete={() => delArea(activa.id)} onDuplicate={() => duplicarArea(activa.id)} theme={theme} proyecto={proyecto} />;
  }

  return (
    <div>
      <SectionTitle theme={theme} title="MEDICIONES" sub="F-OI-07-02 · Niveles de iluminancia" color="#f59e0b" />

      <Card theme={theme} title={`Áreas medidas (${areas.length})`}>
        {areas.length === 0 && (
          <div style={{ padding: 20, textAlign: "center", color: theme.muted, fontSize: 13 }}>
            No has agregado áreas todavía. Comienza creando una.
          </div>
        )}
        {areas.map((a, idx) => {
          const stats = statsArea(a);
          const cumple = evaluarCumplimiento(a, stats);
          return (
            <div key={`${a.id || "noid"}_${idx}`} style={{
              background: theme.bg, padding: 12, borderRadius: 8,
              border: `1px solid ${theme.border}`, marginBottom: 8,
              cursor: "pointer",
            }} onClick={() => setAreaActiva(a.id)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 10 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{
                      fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 4,
                      background: tipoColor(a.tipo) + "33", color: tipoColor(a.tipo),
                    }}>{tipoLabel(a.tipo)}</span>
                    <span style={{ fontWeight: 700, fontSize: 14 }}>{a.nombre || "Sin nombre"}</span>
                  </div>
                  <div style={{ fontSize: 11, color: theme.muted, marginTop: 4 }}>
                    {a.clase ? a.clase.nombre : "Sin clase asignada"} · {(a.readings || []).length} puntos
                  </div>
                  {stats && (
                    <div style={{ display: "flex", gap: 12, marginTop: 6, fontSize: 11, flexWrap: "wrap" }}>
                      <span>Ē = <b>{fmt(stats.avg, 1)}</b> lx</span>
                      <span>Emín = <b>{fmt(stats.min, 1)}</b></span>
                      <span>U₀ = <b>{fmt(stats.uo, 2)}</b></span>
                    </div>
                  )}
                </div>
                {cumple !== null && (
                  <span style={{
                    fontSize: 10, fontWeight: 700, padding: "4px 10px", borderRadius: 4,
                    background: cumple ? "#10b98133" : "#ef444433",
                    color: cumple ? "#10b981" : "#ef4444",
                    flexShrink: 0,
                  }}>{cumple ? "CUMPLE" : "NO CUMPLE"}</span>
                )}
              </div>
            </div>
          );
        })}
      </Card>

      {!mostrarTipo ? (
        <Button theme={theme} onClick={() => setMostrarTipo(true)} primary>+ Agregar área de medición</Button>
      ) : (
        <Card theme={theme} title="Selecciona el tipo de medición">
          <div style={{ display: "grid", gap: 8 }}>
            <TipoBtn theme={theme} icon="🛣" title="Alumbrado Público vial" desc="Método de los 9 puntos (entre 2 postes)" onClick={() => crearArea("AP")} color="#3b82f6" />
            <TipoBtn theme={theme} icon="⚽" title="Escenario deportivo" desc="Cancha, pista, piscina — grilla rectangular" onClick={() => crearArea("DEP")} color="#10b981" />
            <TipoBtn theme={theme} icon="🌳" title="Parque / zona peatonal" desc="Senderos, plazas, malecones" onClick={() => crearArea("PARQUE")} color="#a855f7" />
            <TipoBtn theme={theme} icon="◈" title="Malla personalizada" desc="Otras áreas (estacionamiento, fachada, etc.)" onClick={() => crearArea("MALLA")} color="#f59e0b" />
            <Button theme={theme} onClick={() => setMostrarTipo(false)}>Cancelar</Button>
          </div>
        </Card>
      )}
    </div>
  );
}

function tipoColor(t) { return { AP: "#3b82f6", DEP: "#10b981", PARQUE: "#a855f7", MALLA: "#f59e0b" }[t] || "#6b7280"; }
function tipoLabel(t) { return { AP: "ALUMBRADO PÚBLICO", DEP: "DEPORTIVO", PARQUE: "PARQUE", MALLA: "MALLA" }[t] || t; }

function generarGrillaReadings(filas, cols) {
  const arr = [];
  for (let i = 1; i <= filas; i++) {
    for (let j = 1; j <= cols; j++) {
      arr.push({ id: uid(), pos: `${i}.${j}`, lux: "", obs: "" });
    }
  }
  return arr;
}

function evaluarCumplimiento(area, stats) {
  if (!stats || !area || !area.clase) return null;
  const c = area.clase;
  if (c.emed != null && stats.avg < c.emed) return false;
  if (c.uo   != null && stats.uo  < c.uo)   return false;
  if (c.emin != null && stats.min < c.emin) return false;
  if (c.ul   != null && stats.ul != null && stats.ul < c.ul) return false;
  return true;
}

// Devuelve la lista detallada de motivos por los que no cumple
function razonesIncumplimiento(area, stats) {
  if (!stats || !area || !area.clase) return [];
  const c = area.clase;
  const razones = [];
  if (c.emed != null && stats.avg < c.emed) razones.push(`Eprom (${fmt(stats.avg, 1)}) < ${c.emed} lx`);
  if (c.emin != null && stats.min < c.emin) razones.push(`Emín (${fmt(stats.min, 1)}) < ${c.emin} lx`);
  if (c.uo   != null && stats.uo  < c.uo)   razones.push(`U₀ (${fmt(stats.uo, 2)}) < ${c.uo}`);
  if (c.ul   != null && stats.ul != null && stats.ul < c.ul) razones.push(`Ul (${fmt(stats.ul, 2)}) < ${c.ul}`);
  return razones;
}

function TipoBtn({ theme, icon, title, desc, onClick, color }) {
  return (
    <button onClick={onClick} style={{
      display: "flex", alignItems: "center", gap: 12,
      background: theme.bg, border: `1px solid ${theme.border}`,
      borderRadius: 10, padding: "12px 14px", cursor: "pointer",
      color: theme.text, textAlign: "left", width: "100%",
    }}>
      <div style={{
        fontSize: 24, width: 40, height: 40,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: color + "22", color, borderRadius: 8,
      }}>{icon}</div>
      <div>
        <div style={{ fontWeight: 700, fontSize: 14 }}>{title}</div>
        <div style={{ fontSize: 11, color: theme.muted }}>{desc}</div>
      </div>
    </button>
  );
}

// ═══════════════════════════════════════════════════════════════
// EDITOR DE UN ÁREA
// ═══════════════════════════════════════════════════════════════
function AreaEditor({ area, updArea, onClose, onDelete, onDuplicate, theme, proyecto }) {
  const upd = (k, v) => updArea({ [k]: v });

  const updReading = (id, key, val) => {
    updArea({ readings: area.readings.map(r => r.id === id ? { ...r, [key]: val } : r) });
  };

  // Estado de medición rápida
  const [puntoActivoId, setPuntoActivoId] = useState(null);
  const [modoCaptura, setModoCaptura] = useState(null); // {readingId, fotoTemp}
  const [verResultados, setVerResultados] = useState(true);
  const camRef = useRef(null);

  // Auto-seleccionar primer punto vacío al entrar (solo si no hay nada activo)
  useEffect(() => {
    if (!puntoActivoId && area.readings && area.readings.length > 0) {
      const primerVacio = area.readings.find(r => r.lux === "" || r.lux == null);
      if (primerVacio) setPuntoActivoId(primerVacio.id);
    }
  }, [area.id]);

  const stats = statsArea(area);
  const cumple = evaluarCumplimiento(area, stats);

  // Encontrar el reading del punto activo
  const puntoActivo = useMemo(() => {
    if (!puntoActivoId) return null;
    return area.readings.find(r => r.id === puntoActivoId);
  }, [puntoActivoId, area.readings]);

  // Lista de clases según tipo
  const clasesDisponibles = useMemo(() => {
    if (area.tipo === "AP")     return [...CLASES_VIAL, ...CLASES_PEATONAL];
    if (area.tipo === "DEP")    return CLASES_DEPORTIVO;
    if (area.tipo === "PARQUE") return [...CLASES_PARQUE, ...CLASES_PEATONAL];
    return [...CLASES_VIAL, ...CLASES_PEATONAL, ...CLASES_DEPORTIVO, ...CLASES_PARQUE, ...CLASES_OTROS];
  }, [area.tipo]);

  // Cuántos puntos hay en total y cuántos están medidos
  const totalPts = (area.readings || []).length;
  const ptsMedidos = (area.readings || []).filter(r => r.lux !== "" && r.lux != null).length;

  // Acción del botón gigante: dispara cámara para el punto activo
  const onCapturar = () => {
    if (!puntoActivoId) {
      alert("Toca primero un punto en el plano para seleccionarlo.");
      return;
    }
    camRef.current?.click();
  };

  // Cuando llega la foto, abrir modal de captura
  const onFotoTomada = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !puntoActivoId) return;
    try {
      const dataURL = await fileToDataURL(file);
      const compressed = await compressImage(dataURL, 1200, 0.7);
      // Guardar la foto en el reading
      const fotoData = {
        data: compressed,
        ts: new Date().toISOString(),
        gps: proyecto?.gps ? { lat: proyecto.gps.lat, lng: proyecto.gps.lng } : null,
      };
      updArea({
        readings: area.readings.map(r => r.id === puntoActivoId ? { ...r, foto: fotoData } : r),
      });
      // Abrir modal de captura para que escriba el lux
      setModoCaptura({ readingId: puntoActivoId });
    } catch (err) {
      alert("Error al cargar foto: " + err.message);
    }
  };

  // Al guardar la captura, avanzar al siguiente punto vacío automáticamente
  const onCapturaGuardada = () => {
    setModoCaptura(null);
    // Avanzar al siguiente punto vacío (si lo hay)
    const idx = area.readings.findIndex(r => r.id === puntoActivoId);
    const siguienteVacio = area.readings.slice(idx + 1).find(r => r.lux === "" || r.lux == null);
    if (siguienteVacio) {
      setPuntoActivoId(siguienteVacio.id);
    } else {
      // Buscar desde el inicio
      const desdeInicio = area.readings.find(r => r.lux === "" || r.lux == null);
      setPuntoActivoId(desdeInicio?.id || null);
    }
  };

  return (
    <div>
      <input ref={camRef} type="file" accept="image/*" capture="environment" onChange={onFotoTomada} style={{ display: "none" }} />

      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 16 }}>
        <Button theme={theme} onClick={onClose} small>← Volver</Button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 10, color: theme.muted, fontWeight: 700 }}>{tipoLabel(area.tipo)}</div>
          <div style={{ fontSize: 16, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{area.nombre || "Sin nombre"}</div>
        </div>
        <Button theme={theme} onClick={onDuplicate} small>⎘</Button>
        <Button theme={theme} onClick={onDelete} small danger>🗑</Button>
      </div>

      <Card theme={theme} title="Identificación del área">
        <Field theme={theme} label="Nombre / ubicación">
          <Input theme={theme} v={area.nombre} on={v => upd("nombre", v)} placeholder="Ej: Calle 50 entre Cra 40 y 41" />
        </Field>
        <Field theme={theme} label="Clase de iluminación RETILAP">
          <Select theme={theme} v={area.clase?.id || ""} on={(v) => {
            const c = clasesDisponibles.find(x => x.id === v);
            upd("clase", c || null);
          }}>
            <option value="">Selecciona...</option>
            {clasesDisponibles.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
          </Select>
        </Field>
        {area.clase && (
          <div style={{
            background: theme.bg, padding: 10, borderRadius: 6,
            fontSize: 12, marginTop: 8, color: theme.muted,
          }}>
            <b>Requerimientos RETILAP:</b><br/>
            {area.clase.emed != null && <>• Iluminancia promedio mín: <b style={{ color: theme.accent }}>{area.clase.emed} lx</b><br/></>}
            {area.clase.emin != null && <>• Iluminancia mínima: <b style={{ color: theme.accent }}>{area.clase.emin} lx</b><br/></>}
            {area.clase.uo   != null && <>• Uniformidad U₀: <b style={{ color: theme.accent }}>{area.clase.uo}</b><br/></>}
            {area.clase.ul   != null && <>• Uniformidad longitudinal Ul: <b style={{ color: theme.accent }}>{area.clase.ul}</b><br/></>}
            {area.clase.ti   != null && <>• Incremento de umbral TI: <b style={{ color: theme.accent }}>{area.clase.ti}%</b></>}
          </div>
        )}
      </Card>

      {area.tipo === "AP" && <APInfo area={area} upd={upd} updArea={updArea} theme={theme} />}
      {area.tipo === "DEP" && <GrillaInfo area={area} upd={upd} updArea={updArea} theme={theme} />}
      {area.tipo === "PARQUE" && <ParqueInfo area={area} upd={upd} updArea={updArea} theme={theme} />}
      {area.tipo === "MALLA" && (
        <Card theme={theme} title="Descripción de la malla">
          <Textarea theme={theme} v={area.descripcion || ""} on={v => upd("descripcion", v)} placeholder="Describe el área a medir y la distribución de puntos" />
        </Card>
      )}

      <Card theme={theme} title={`Mediciones (${ptsMedidos}/${totalPts} puntos)`}>
        {/* Barra de progreso */}
        {totalPts > 0 && (
          <div style={{ marginBottom: 10 }}>
            <div style={{
              height: 6, background: theme.bg, borderRadius: 3, overflow: "hidden",
            }}>
              <div style={{
                height: "100%",
                width: `${(ptsMedidos / totalPts) * 100}%`,
                background: ptsMedidos === totalPts ? "#10b981" : theme.accent,
                transition: "width 0.3s ease",
              }}></div>
            </div>
            <div style={{ fontSize: 10, color: theme.muted, marginTop: 4, textAlign: "center" }}>
              {ptsMedidos} de {totalPts} puntos medidos
            </div>
          </div>
        )}

        {/* Indicador del punto activo */}
        {puntoActivo && (
          <div style={{
            background: "#f59e0b20", border: `1px solid #f59e0b`,
            borderRadius: 8, padding: "8px 12px", marginBottom: 10,
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <span style={{ fontSize: 16 }}>▶</span>
            <span style={{ fontSize: 12, color: "#f59e0b", fontWeight: 700 }}>
              Punto activo: {puntoActivo.pos}
            </span>
            <span style={{ flex: 1 }}></span>
            <button onClick={() => setPuntoActivoId(null)} style={{
              background: "transparent", border: "none", color: theme.muted,
              cursor: "pointer", fontSize: 16, padding: 0,
            }}>✕</button>
          </div>
        )}

        {/* Grilla de puntos */}
        {area.tipo === "AP" && area.metodoMedicion === "9P" && (
          <Grilla9PuntosPonderado area={area} updReading={updReading} theme={theme} gps={proyecto?.gps}
            puntoActivoId={puntoActivoId} setPuntoActivoId={setPuntoActivoId} />
        )}
        {area.tipo === "AP" && area.metodoMedicion === "CIE140" && (
          <GrillaCIE140 area={area} updReading={updReading} theme={theme} gps={proyecto?.gps}
            puntoActivoId={puntoActivoId} setPuntoActivoId={setPuntoActivoId} />
        )}
        {area.tipo === "DEP" && (
          <GrillaRectangular area={area} updReading={updReading} theme={theme} gps={proyecto?.gps}
            puntoActivoId={puntoActivoId} setPuntoActivoId={setPuntoActivoId} />
        )}
        {area.tipo === "PARQUE" && (
          <GrillaParque area={area} updReading={updReading} theme={theme} gps={proyecto?.gps}
            puntoActivoId={puntoActivoId} setPuntoActivoId={setPuntoActivoId} />
        )}
        {area.tipo === "MALLA" && (
          <MallaPersonalizada area={area} updArea={updArea} updReading={updReading} theme={theme} gps={proyecto?.gps}
            puntoActivoId={puntoActivoId} setPuntoActivoId={setPuntoActivoId} />
        )}

        {/* BOTÓN GIGANTE FOTOGRAFIAR + REGISTRAR */}
        {totalPts > 0 && (
          <div style={{ marginTop: 14 }}>
            <button
              onClick={onCapturar}
              disabled={!puntoActivoId}
              style={{
                width: "100%", padding: "20px",
                background: puntoActivoId ? "#10b98140" : theme.bg,
                border: `2px solid ${puntoActivoId ? "#10b981" : theme.border}`,
                color: puntoActivoId ? "#10b981" : theme.muted,
                borderRadius: 10, cursor: puntoActivoId ? "pointer" : "not-allowed",
                fontSize: 16, fontWeight: 800, letterSpacing: 1,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
              }}
            >
              📷 FOTOGRAFIAR + REGISTRAR
              {puntoActivo && <span style={{ fontSize: 13, fontWeight: 600 }}>· {puntoActivo.pos}</span>}
            </button>
            {!puntoActivoId && (
              <div style={{ fontSize: 11, color: theme.muted, textAlign: "center", marginTop: 6 }}>
                ⓘ Toca un punto vacío del plano para seleccionarlo
              </div>
            )}
          </div>
        )}

        {/* Toggle de resultados */}
        {stats && totalPts > 0 && (
          <div style={{ marginTop: 14 }}>
            <button
              onClick={() => setVerResultados(!verResultados)}
              style={{
                background: theme.bg, border: `1px solid ${theme.border}`,
                color: theme.text, padding: "8px 12px", borderRadius: 6,
                cursor: "pointer", fontSize: 11, width: "100%",
                display: "flex", justifyContent: "space-between", alignItems: "center",
              }}
            >
              <span>📊 Resultados en tiempo real</span>
              <span>{verResultados ? "▲ Ocultar" : "▼ Mostrar"}</span>
            </button>
            {verResultados && (
              <div style={{ marginTop: 10 }}>
                <ResultsBoxV2 theme={theme} stats={stats} clase={area.clase} cumple={cumple} area={area} />
              </div>
            )}
          </div>
        )}
      </Card>

      <Card theme={theme} title="Croquis del sitio (opcional)">
        <Croquis area={area} updArea={updArea} theme={theme} />
      </Card>

      <Card theme={theme} title="Fotos del área">
        <FotosUploader fotos={area.fotosGen || []} setFotos={(f) => updArea({ fotosGen: f })} theme={theme} gps={proyecto.gps} />
      </Card>

      <Card theme={theme} title="Observaciones">
        <Textarea theme={theme} v={area.obsGen || ""} on={v => upd("obsGen", v)} rows={3} />
      </Card>

      {/* Modal de captura rápida (después de tomar foto desde botón gigante) */}
      {modoCaptura && puntoActivo && (
        <ModalCapturaRapida
          reading={puntoActivo}
          updReading={updReading}
          totalPts={totalPts}
          posIdx={area.readings.findIndex(r => r.id === puntoActivoId) + 1}
          onCancel={() => setModoCaptura(null)}
          onGuardar={onCapturaGuardada}
          theme={theme}
        />
      )}
    </div>
  );
}

// ── Datos específicos AP ───────────────────────────────────────
function APInfo({ area, upd, updArea, theme }) {
  const cambiarMetodo = (metodo) => {
    if (metodo === area.metodoMedicion) return;
    if (metodo === "9P") {
      const nuevasReadings = ["P1","P2","P3","P4","P5","P6","P7","P8","P9"].map(pos => ({
        id: uid(), pos, lux: "", obs: ""
      }));
      updArea({ metodoMedicion: "9P", readings: nuevasReadings, cieGrilla: null });
    } else {
      // CIE 140 — calcula grilla automática con S y W
      const S = +area.interdistancia, W = +area.ancho;
      if (!S || !W) {
        alert("Diligencia primero el ancho W y la interdistancia S para usar CIE 140.");
        return;
      }
      const grilla = calcGrillaCIE140(S, W);
      if (!grilla) return;
      const nuevasReadings = grilla.puntos.map(p => ({
        id: uid(), pos: p.pos, x: p.x, y: p.y, lux: "", obs: ""
      }));
      updArea({ metodoMedicion: "CIE140", readings: nuevasReadings, cieGrilla: grilla });
    }
  };

  // Si están en CIE 140, regenerar grilla cuando cambien S o W
  const recalcCIE = () => {
    if (area.metodoMedicion !== "CIE140") return;
    const S = +area.interdistancia, W = +area.ancho;
    if (!S || !W) return;
    const grilla = calcGrillaCIE140(S, W);
    if (!grilla) return;
    if (area.cieGrilla && grilla.total === area.cieGrilla.total) return; // mismo número, no recrear
    if (!confirm(`Cambiar grilla CIE 140 a ${grilla.N}×3 = ${grilla.total} puntos? (Se perderán las mediciones actuales)`)) return;
    const nuevasReadings = grilla.puntos.map(p => ({ id: uid(), pos: p.pos, x: p.x, y: p.y, lux: "", obs: "" }));
    updArea({ readings: nuevasReadings, cieGrilla: grilla });
  };

  return (
    <Card theme={theme} title="Información del tramo (Alumbrado Público)">
      <Field theme={theme} label="Método de medición">
        <div style={{ display: "flex", gap: 6 }}>
          <CheckPill theme={theme} active={area.metodoMedicion === "9P"} label="9 Puntos (RETILAP M3-M6)" onClick={() => cambiarMetodo("9P")} color="#3b82f6" />
          <CheckPill theme={theme} active={area.metodoMedicion === "CIE140"} label="CIE 140 (M1, M2)" onClick={() => cambiarMetodo("CIE140")} color="#a855f7" />
        </div>
        <div style={{ fontSize: 10, color: theme.muted, marginTop: 6, lineHeight: 1.4 }}>
          {area.metodoMedicion === "9P" && "Método ponderado oficial RETILAP: Eprom = (∑esquinas + 2·∑laterales + 4·centro) / 16"}
          {area.metodoMedicion === "CIE140" && "Método CIE 140 para vías M1-M2: grilla automática N×3 según S y W"}
        </div>
      </Field>

      <Row>
        <Field theme={theme} label="Ancho calzada W (m)"><Input theme={theme} v={area.ancho} on={v => { upd("ancho", v); }} type="number" /></Field>
        <Field theme={theme} label="Interdistancia S (m)"><Input theme={theme} v={area.interdistancia} on={v => upd("interdistancia", v)} type="number" /></Field>
      </Row>
      {area.metodoMedicion === "CIE140" && (
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: -4, marginBottom: 8 }}>
          <Button theme={theme} onClick={recalcCIE} small>↻ Recalcular grilla CIE 140</Button>
          {area.cieGrilla && (
            <span style={{ fontSize: 11, color: theme.muted }}>
              N={area.cieGrilla.N} · D={area.cieGrilla.D}m · d={area.cieGrilla.d}m · {area.cieGrilla.total} puntos
            </span>
          )}
        </div>
      )}
      <Row>
        <Field theme={theme} label="Altura montaje H (m)"><Input theme={theme} v={area.altura} on={v => upd("altura", v)} type="number" /></Field>
        <Field theme={theme} label="Avance A2 (m)"><Input theme={theme} v={area.avance} on={v => upd("avance", v)} type="number" /></Field>
      </Row>
      <Row>
        <Field theme={theme} label="Dist. poste-calzada A1 (m)"><Input theme={theme} v={area.distPosteCalzada} on={v => upd("distPosteCalzada", v)} type="number" /></Field>
        <Field theme={theme} label="Ángulo inclinación (°)"><Input theme={theme} v={area.angulo} on={v => upd("angulo", v)} type="number" /></Field>
      </Row>
      <Field theme={theme} label="Disposición de luminarias">
        <Select theme={theme} v={area.disposicion} on={v => upd("disposicion", v)}>
          {DISPOSICIONES.map(d => <option key={d}>{d}</option>)}
        </Select>
      </Field>

      {/* Esquema visual de disposición */}
      <EsquemaDisposicion area={area} theme={theme} />

      <Row>
        <Field theme={theme} label="Tipo luminaria">
          <Select theme={theme} v={area.tipoLuminaria} on={v => upd("tipoLuminaria", v)}>
            <option value="">Selecciona...</option>
            {TIPOS_LUMINARIA.map(t => <option key={t}>{t}</option>)}
          </Select>
        </Field>
        <Field theme={theme} label="Potencia (W)"><Input theme={theme} v={area.potencia} on={v => upd("potencia", v)} type="number" /></Field>
      </Row>
      <Row>
        <Field theme={theme} label="Tipo apoyo">
          <Select theme={theme} v={area.tipoApoyo} on={v => upd("tipoApoyo", v)}>
            <option value="">Selecciona...</option>
            {TIPOS_APOYO.map(t => <option key={t}>{t}</option>)}
          </Select>
        </Field>
        <Field theme={theme} label="Longitud apoyo (m)"><Input theme={theme} v={area.longApoyo} on={v => upd("longApoyo", v)} type="number" /></Field>
      </Row>
      <Field theme={theme} label="Tensión nominal de la luminaria (V)"><Input theme={theme} v={area.tensionLum} on={v => upd("tensionLum", v)} type="number" /></Field>
      <div style={{ display: "flex", gap: 14, alignItems: "center", padding: "8px 0" }}>
        <span style={{ fontSize: 12 }}>Separador:</span>
        <CheckPill theme={theme} active={area.separador} label="SI" onClick={() => upd("separador", true)} color="#10b981" />
        <CheckPill theme={theme} active={!area.separador} label="NO" onClick={() => upd("separador", false)} color="#ef4444" />
        {area.separador && <Input theme={theme} v={area.nSeparadores} on={v => upd("nSeparadores", v)} placeholder="N°" small />}
      </div>
      <div style={{ display: "flex", gap: 14, alignItems: "center", padding: "8px 0" }}>
        <span style={{ fontSize: 12, flex: 1 }}>¿El conjunto óptico de las luminarias está sucio por la polución?</span>
        <CheckPill theme={theme} active={area.suciedad} label="SI" onClick={() => upd("suciedad", true)} color="#ef4444" />
        <CheckPill theme={theme} active={!area.suciedad} label="NO" onClick={() => upd("suciedad", false)} color="#10b981" />
      </div>
    </Card>
  );
}

// ═══════════════════════════════════════════════════════════════
// ESQUEMA VISUAL — Disposición + 9 puntos
// ═══════════════════════════════════════════════════════════════
function EsquemaDisposicion({ area, theme }) {
  const W = +area.ancho || 6;
  const S = +area.interdistancia || 30;
  const disp = area.disposicion || "Unilateral";

  // Canvas SVG
  const cw = 300, ch = 140;
  const margin = { top: 20, right: 20, bottom: 20, left: 30 };
  const plotW = cw - margin.left - margin.right;
  const plotH = ch - margin.top - margin.bottom;

  const xScale = x => margin.left + (x / S) * plotW;
  const yScale = y => margin.top + (y / W) * plotH;

  // Puntos del método 9 (siempre dentro del tramo) — distribuidos según RETILAP
  // P1-P3 en x=S/4, P4-P6 en x=S/2, P7-P9 en x=3S/4
  // P1,P4,P7 en y=W·1/6, P2,P5,P8 en y=W/2, P3,P6,P9 en y=W·5/6
  const xs = [S/4, S/2, 3*S/4];
  const ys = [W/6, W/2, 5*W/6];
  const puntos9 = [];
  ["P1","P4","P7"].forEach((p, i) => puntos9.push({ pos: p, x: xs[i], y: ys[0] }));
  ["P2","P5","P8"].forEach((p, i) => puntos9.push({ pos: p, x: xs[i], y: ys[1] }));
  ["P3","P6","P9"].forEach((p, i) => puntos9.push({ pos: p, x: xs[i], y: ys[2] }));

  // Postes según disposición
  let postes = [];
  if (disp === "Unilateral") {
    postes = [{ x: 0, y: -1 }, { x: S, y: -1 }];
  } else if (disp === "Bilateral pareada") {
    postes = [{ x: 0, y: -1 }, { x: 0, y: W + 1 }, { x: S, y: -1 }, { x: S, y: W + 1 }];
  } else if (disp === "Bilateral tresbolillo (zigzag)") {
    postes = [{ x: 0, y: -1 }, { x: S/2, y: W + 1 }, { x: S, y: -1 }];
  } else if (disp === "Central doble (separador)") {
    postes = [{ x: 0, y: W/2 }, { x: S, y: W/2 }];
  } else {
    postes = [{ x: 0, y: -1 }, { x: S, y: -1 }];
  }

  return (
    <div style={{ background: theme.bg, padding: 10, borderRadius: 8, marginBottom: 10, border: `1px solid ${theme.border}` }}>
      <div style={{ fontSize: 10, color: theme.muted, fontWeight: 700, marginBottom: 6 }}>
        ESQUEMA: {disp.toUpperCase()} · S = {S}m · W = {W}m
      </div>
      <svg width="100%" viewBox={`0 0 ${cw} ${ch}`} style={{ background: theme.panel, borderRadius: 4 }}>
        {/* Calzada */}
        <rect x={margin.left} y={margin.top} width={plotW} height={plotH} fill={theme.bg} stroke={theme.border} />
        {/* Línea central de la vía */}
        <line x1={margin.left} y1={margin.top + plotH/2} x2={margin.left + plotW} y2={margin.top + plotH/2} stroke={theme.muted} strokeDasharray="4 4" strokeWidth="0.5" />

        {/* Postes */}
        {postes.map((p, i) => (
          <g key={i}>
            <circle cx={xScale(p.x)} cy={p.y < 0 ? margin.top - 8 : p.y > W ? margin.top + plotH + 8 : yScale(p.y)} r={4} fill="#f59e0b" />
            <line
              x1={xScale(p.x)} y1={p.y < 0 ? margin.top - 4 : p.y > W ? margin.top + plotH + 4 : yScale(p.y)}
              x2={xScale(p.x)} y2={p.y < 0 ? margin.top : p.y > W ? margin.top + plotH : yScale(p.y)}
              stroke="#f59e0b" strokeWidth="1"
            />
          </g>
        ))}

        {/* Puntos de medición (si es 9 puntos) */}
        {area.metodoMedicion === "9P" && puntos9.map(p => {
          const reading = area.readings.find(r => r.pos === p.pos);
          const filled = reading && reading.lux !== "" && !isNaN(+reading.lux);
          return (
            <g key={p.pos}>
              <circle
                cx={xScale(p.x)} cy={yScale(p.y)} r={p.pos === "P5" ? 5 : 4}
                fill={filled ? theme.accent : "transparent"}
                stroke={p.pos === "P5" ? theme.accent : theme.text} strokeWidth={p.pos === "P5" ? 2 : 1}
              />
              <text x={xScale(p.x)} y={yScale(p.y) - 7} fontSize="7" fill={theme.text} textAnchor="middle">{p.pos}</text>
            </g>
          );
        })}

        {/* Para CIE 140: dibuja la grilla pequeñita */}
        {area.metodoMedicion === "CIE140" && area.cieGrilla && area.cieGrilla.puntos.slice(0, 60).map(p => {
          const reading = area.readings.find(r => r.pos === p.pos);
          const filled = reading && reading.lux !== "" && !isNaN(+reading.lux);
          return (
            <circle
              key={p.pos}
              cx={xScale(p.x)} cy={yScale(p.y)} r={2}
              fill={filled ? theme.accent : "transparent"}
              stroke={theme.text} strokeWidth={0.5}
            />
          );
        })}

        {/* Labels */}
        <text x={margin.left + plotW/2} y={ch - 4} fontSize="9" fill={theme.muted} textAnchor="middle">S = {S} m →</text>
        <text x={8} y={margin.top + plotH/2} fontSize="9" fill={theme.muted} textAnchor="middle" transform={`rotate(-90 8 ${margin.top + plotH/2})`}>W = {W} m</text>
      </svg>
      <div style={{ fontSize: 10, color: theme.muted, marginTop: 4, display: "flex", gap: 12, flexWrap: "wrap" }}>
        <span>● Poste/luminaria</span>
        <span>○ Punto sin medir</span>
        <span style={{ color: theme.accent }}>● Punto medido</span>
      </div>
    </div>
  );
}

function GrillaInfo({ area, upd, updArea, theme }) {
  const cambiarGrilla = (filas, columnas) => {
    if (filas < 2 || columnas < 2) return;
    if (filas > 12 || columnas > 12) return alert("Máximo 12×12");
    const tieneData = area.readings.some(r => r.lux !== "" && r.lux != null);
    if (tieneData && !confirm(`Cambiar grilla a ${filas}×${columnas} borrará las ${area.readings.filter(r => r.lux !== "").length} mediciones actuales. ¿Continuar?`)) return;
    updArea({ filas, columnas, readings: generarGrillaReadings(filas, columnas) });
  };

  return (
    <>
      <Card theme={theme} title="OBJETIVOS">
        <Field theme={theme} label="Nivel de iluminancia de diseño (Lux)">
          <Input theme={theme} v={area.nivelDiseno} on={v => upd("nivelDiseno", v)} type="number" />
        </Field>
        <Field theme={theme} label="Densidad de potencia DPEA (W/m²)">
          <Input theme={theme} v={area.dpea} on={v => upd("dpea", v)} type="number" />
        </Field>
        <Field theme={theme} label="Otros">
          <Input theme={theme} v={area.objetivosOtros} on={v => upd("objetivosOtros", v)} placeholder="Otras consideraciones de diseño" />
        </Field>
        <Row>
          <Field theme={theme} label="Iluminación de exteriores (avisos)">
            <Select theme={theme} v={area.iluminacionExt ? "SI" : "NO"} on={v => upd("iluminacionExt", v === "SI")}>
              <option value="NO">NO</option>
              <option value="SI">SI</option>
            </Select>
          </Field>
          <Field theme={theme} label="¿Cuántos?">
            <Input theme={theme} v={area.ilumExtCuantos} on={v => upd("ilumExtCuantos", v)} type="number" />
          </Field>
        </Row>
        {area.iluminacionExt && (
          <Field theme={theme} label="¿Cuáles?">
            <Input theme={theme} v={area.ilumExtCuales} on={v => upd("ilumExtCuales", v)} placeholder="Tipo y ubicación de avisos" />
          </Field>
        )}
      </Card>

      <Card theme={theme} title="LUMINARIA Y APOYO">
        <Row>
          <Field theme={theme} label="Altura de la luminaria (m)">
            <Input theme={theme} v={area.alturaMontaje} on={v => upd("alturaMontaje", v)} type="number" />
          </Field>
          <Field theme={theme} label="N° luminarias">
            <Input theme={theme} v={area.nLuminarias} on={v => upd("nLuminarias", v)} type="number" />
          </Field>
        </Row>
        <Row>
          <Field theme={theme} label="Tipo apoyo (Poste)">
            <Select theme={theme} v={area.tipoApoyo || ""} on={v => upd("tipoApoyo", v)}>
              <option value="">Selecciona...</option>
              {TIPOS_APOYO.map(t => <option key={t}>{t}</option>)}
            </Select>
          </Field>
          <Field theme={theme} label="Longitud apoyo (m)">
            <Input theme={theme} v={area.longApoyo} on={v => upd("longApoyo", v)} type="number" />
          </Field>
        </Row>
      </Card>

      <Card theme={theme} title="ILUMINACIÓN ARTIFICIAL — ÁREA DE TRABAJO">
        <Row>
          <Field theme={theme} label="Largo (m)"><Input theme={theme} v={area.largo} on={v => upd("largo", v)} type="number" /></Field>
          <Field theme={theme} label="Ancho (m)"><Input theme={theme} v={area.ancho} on={v => upd("ancho", v)} type="number" /></Field>
        </Row>
      </Card>

      <Card theme={theme} title="BOMBILLAS o LÁMPARAS">
        <Row>
          <Field theme={theme} label="Fabricante y referencia">
            <Input theme={theme} v={area.bombFabricante} on={v => upd("bombFabricante", v)} />
          </Field>
          <Field theme={theme} label="Tipo de bombilla">
            <Select theme={theme} v={area.bombTipo || ""} on={v => upd("bombTipo", v)}>
              <option value="">Selecciona...</option>
              {TIPOS_LUMINARIA.map(t => <option key={t}>{t}</option>)}
            </Select>
          </Field>
        </Row>
        <Row>
          <Field theme={theme} label="Potencia bombilla (W)">
            <Input theme={theme} v={area.bombPotencia} on={v => upd("bombPotencia", v)} type="number" />
          </Field>
          <Field theme={theme} label="Lúmenes iniciales (100h) (lm)">
            <Input theme={theme} v={area.bombLumenes} on={v => upd("bombLumenes", v)} type="number" />
          </Field>
        </Row>
        <Row>
          <Field theme={theme} label="Período reemplazo (horas)">
            <Input theme={theme} v={area.bombHorasReemplazo} on={v => upd("bombHorasReemplazo", v)} type="number" />
          </Field>
          <Field theme={theme} label="Factor depreciación lúmenes">
            <Input theme={theme} v={area.factorDepreciacion} on={v => upd("factorDepreciacion", v)} type="number" />
          </Field>
        </Row>
      </Card>

      <Card theme={theme} title="LUMINARIA">
        <Field theme={theme} label="Fabricante y referencia">
          <Input theme={theme} v={area.lumFabricante} on={v => upd("lumFabricante", v)} />
        </Field>
        <Row>
          <Field theme={theme} label="Bombillas por luminaria">
            <Input theme={theme} v={area.bombsPorLuminaria} on={v => upd("bombsPorLuminaria", v)} type="number" />
          </Field>
          <Field theme={theme} label="Potencia total por luminaria (W)">
            <Input theme={theme} v={area.potTotalLuminaria} on={v => upd("potTotalLuminaria", v)} type="number" />
          </Field>
        </Row>
      </Card>

      <Card theme={theme} title="CONTROLES Y ESQUEMA">
        <Field theme={theme} label="Controles">
          <Input theme={theme} v={area.controles} on={v => upd("controles", v)} placeholder="Ej: Fotoceldas, temporizador, manual" />
        </Field>
        <Row>
          <Field theme={theme} label="Cálculo iluminancia inicial promedio (lux)">
            <Input theme={theme} v={area.calcInicialIlumProm} on={v => upd("calcInicialIlumProm", v)} type="number" />
          </Field>
          <Field theme={theme} label="Factor mantenimiento estimado">
            <Input theme={theme} v={area.factorMantenimiento} on={v => upd("factorMantenimiento", v)} type="number" />
          </Field>
        </Row>
        <Field theme={theme} label="Cálculo iluminancia promedio mínima mantenida (lux)">
          <Input theme={theme} v={area.calcIlumPromMin} on={v => upd("calcIlumPromMin", v)} type="number" />
        </Field>
        <Row>
          <Field theme={theme} label="Carga eléctrica instalada (kW)">
            <Input theme={theme} v={area.cargaElectrica} on={v => upd("cargaElectrica", v)} type="number" />
          </Field>
          <Field theme={theme} label="Factor de potencia">
            <Input theme={theme} v={area.factorPotencia} on={v => upd("factorPotencia", v)} type="number" />
          </Field>
        </Row>
        <Field theme={theme} label="¿Existen elementos que incidan en las mediciones? (árboles, vehículos, humedad)">
          <Input theme={theme} v={area.elementosIncidentes} on={v => upd("elementosIncidentes", v)} placeholder="Sí/No y descripción" />
        </Field>
      </Card>

      <Card theme={theme} title="MANTENIMIENTO">
        <Row>
          <Field theme={theme} label="Período limpieza luminarias (meses)">
            <Input theme={theme} v={area.periodoLimpieza} on={v => upd("periodoLimpieza", v)} type="number" />
          </Field>
          <Field theme={theme} label="Período reemplazo bombillas (meses)">
            <Input theme={theme} v={area.periodoReemplazo} on={v => upd("periodoReemplazo", v)} type="number" />
          </Field>
        </Row>
      </Card>

      <Card theme={theme} title="Grilla de medición">
        <Field theme={theme} label="Tamaño de la grilla">
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <Input theme={theme} v={area.filas} on={v => cambiarGrilla(+v || 4, area.columnas)} type="number" small />
            <span style={{ color: theme.muted }}>×</span>
            <Input theme={theme} v={area.columnas} on={v => cambiarGrilla(area.filas, +v || 4)} type="number" small />
            <span style={{ fontSize: 11, color: theme.muted }}>= {area.filas * area.columnas} puntos</span>
          </div>
        </Field>
      </Card>
    </>
  );
}

// ═══════════════════════════════════════════════════════════════
// GRILLA 9 PUNTOS PONDERADO (RETILAP oficial)
// P1 P2 P3
// P4 P5 P6   ← peso 4 en P5, 2 en P2,P4,P6,P8, 1 en P1,P3,P7,P9
// P7 P8 P9
// ═══════════════════════════════════════════════════════════════
function Grilla9PuntosPonderado({ area, updReading, theme, gps, puntoActivoId, setPuntoActivoId }) {
  const orden = [
    ["P1", "P2", "P3"],
    ["P4", "P5", "P6"],
    ["P7", "P8", "P9"],
  ];

  return (
    <div>
      <div style={{ background: theme.bg, padding: 10, borderRadius: 8, fontSize: 11, color: theme.muted, marginBottom: 12, lineHeight: 1.4 }}>
        <b>Método 9 puntos ponderado RETILAP:</b> Toca un punto vacío para activarlo, luego usa el botón verde abajo.<br/>
        Pesos: P5 ×4 (centro), P2/P4/P6/P8 ×2 (laterales), esquinas ×1.
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
        {orden.flat().map(pos => {
          const r = area.readings.find(x => x.pos === pos);
          if (!r) return <div key={pos}></div>;
          const peso = PESOS_9P[pos];
          const colorPeso = peso === 4 ? "#ef4444" : peso === 2 ? "#f59e0b" : "#3b82f6";
          return (
            <div key={pos} style={{ position: "relative" }}>
              {/* Etiqueta de peso arriba a la derecha */}
              <span style={{
                position: "absolute", top: -4, right: -4, zIndex: 2,
                fontSize: 9, padding: "1px 5px", borderRadius: 8,
                background: colorPeso, color: "#fff", fontWeight: 700,
              }}>×{peso}</span>
              <CeldaPunto
                reading={r} updReading={updReading}
                theme={theme} gps={gps}
                titulo={`PUNTO 9P · peso ×${peso}`}
                ancho="100%" alto={80}
                esActivo={puntoActivoId === r.id}
                onSeleccionar={setPuntoActivoId}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// GRILLA CIE 140 — Vías M1, M2 con N×3 puntos calculados
// ═══════════════════════════════════════════════════════════════
function GrillaCIE140({ area, updReading, theme, gps, puntoActivoId, setPuntoActivoId }) {
  if (!area.cieGrilla) {
    return <div style={{ color: theme.muted, fontSize: 12 }}>Diligencia el ancho W y la interdistancia S, luego presiona "Recalcular grilla CIE 140".</div>;
  }

  const N = area.cieGrilla.N;
  // Agrupar lecturas por fila longitudinal (i = 1..N), columnas (j = 1..3)
  const filas = [];
  for (let i = 1; i <= N; i++) {
    const fila = [];
    for (let j = 1; j <= 3; j++) {
      const r = area.readings.find(r => r.pos === `P_${i}_${j}`);
      fila.push(r);
    }
    filas.push(fila);
  }

  return (
    <div>
      <div style={{ background: theme.bg, padding: 10, borderRadius: 8, fontSize: 11, color: theme.muted, marginBottom: 12 }}>
        <b>Grilla CIE 140:</b> {N} divisiones longitudinales × 3 carriles = {N * 3} puntos.<br/>
        D (long.) = {area.cieGrilla.D} m · d (transv.) = {area.cieGrilla.d} m · Toca un punto vacío para activarlo.
      </div>

      <div style={{ overflowX: "auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: `28px repeat(3, minmax(70px, 1fr))`,
          gap: 4, minWidth: 28 + 3 * 74,
        }}>
          <div style={{ fontSize: 9, color: theme.muted, fontWeight: 700, textAlign: "center" }}></div>
          <div style={{ fontSize: 9, color: theme.muted, fontWeight: 700, textAlign: "center" }}>Carril 1</div>
          <div style={{ fontSize: 9, color: theme.muted, fontWeight: 700, textAlign: "center" }}>Carril 2</div>
          <div style={{ fontSize: 9, color: theme.muted, fontWeight: 700, textAlign: "center" }}>Carril 3</div>
          {filas.map((fila, i) => (
            <Fragment key={`row-${i}`}>
              <div style={{ fontSize: 9, color: theme.muted, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>F{i + 1}</div>
              {fila.map((r, j) => r ? (
                <CeldaPunto
                  key={r.id}
                  reading={r}
                  updReading={updReading}
                  theme={theme} gps={gps}
                  titulo={`PUNTO CIE 140 · F${i+1} · C${j+1}`}
                  esActivo={puntoActivoId === r.id}
                  onSeleccionar={setPuntoActivoId}
                  ancho="100%" alto={70}
                />
              ) : <div key={j}></div>)}
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// PARQUE / ÁREA IRREGULAR
// ═══════════════════════════════════════════════════════════════
function ParqueInfo({ area, upd, updArea, theme }) {
  const recalcAuto = () => {
    const L = +area.largo, W = +area.ancho;
    if (!L || !W) return alert("Diligencia el largo L y el ancho W primero.");
    const irr = calcGrillaIrregular(L, W);
    if (!irr) return;
    if (area.readings.length > 0) {
      if (!confirm(`Generar nueva grilla automática (${irr.filas} × ${irr.cols} = ${irr.total} puntos)? Se perderán las mediciones actuales.`)) return;
    }
    const nuevasReadings = irr.puntos.map(p => ({ id: uid(), pos: p.pos, x: p.x, y: p.y, lux: "", obs: "" }));
    updArea({ irrInfo: irr, readings: nuevasReadings, filas: irr.filas, columnas: irr.cols });
  };

  const cambiarManual = () => {
    upd("usarAuto", false);
    if (area.readings.length === 0) {
      updArea({ readings: generarGrillaReadings(area.filas || 4, area.columnas || 4) });
    }
  };

  return (
    <Card theme={theme} title="Información del parque/zona">
      <Row>
        <Field theme={theme} label="Largo L (m)"><Input theme={theme} v={area.largo} on={v => upd("largo", v)} type="number" /></Field>
        <Field theme={theme} label="Ancho W (m)"><Input theme={theme} v={area.ancho} on={v => upd("ancho", v)} type="number" /></Field>
      </Row>
      <Row>
        <Field theme={theme} label="Altura montaje (m)"><Input theme={theme} v={area.alturaMontaje} on={v => upd("alturaMontaje", v)} type="number" /></Field>
        <Field theme={theme} label="N° luminarias"><Input theme={theme} v={area.nLuminarias} on={v => upd("nLuminarias", v)} type="number" /></Field>
      </Row>
      <Row>
        <Field theme={theme} label="Tipo luminaria">
          <Select theme={theme} v={area.tipoLuminaria || ""} on={v => upd("tipoLuminaria", v)}>
            <option value="">Selecciona...</option>
            {TIPOS_LUMINARIA.map(t => <option key={t}>{t}</option>)}
          </Select>
        </Field>
        <Field theme={theme} label="Potencia (W)"><Input theme={theme} v={area.potencia} on={v => upd("potencia", v)} type="number" /></Field>
      </Row>

      <Field theme={theme} label="Modo de grilla">
        <div style={{ display: "flex", gap: 6 }}>
          <CheckPill theme={theme} active={area.usarAuto !== false} label="Automático (RETILAP)" onClick={() => upd("usarAuto", true)} color="#10b981" />
          <CheckPill theme={theme} active={area.usarAuto === false} label="Manual" onClick={cambiarManual} color="#a855f7" />
        </div>
      </Field>

      {area.usarAuto !== false ? (
        <div style={{ background: theme.bg, padding: 10, borderRadius: 8, fontSize: 12 }}>
          <div style={{ color: theme.muted, marginBottom: 8 }}>
            <b>Cálculo automático según RETILAP:</b><br/>
            • p = 0.2 × √(Área) — separación base<br/>
            • Si Área ≤ 100 m² → malla completa, sino malla reducida (2p)
          </div>
          <Button theme={theme} onClick={recalcAuto}>↻ Calcular grilla automática</Button>
          {area.irrInfo && (
            <div style={{ marginTop: 10, fontSize: 11, color: theme.text }}>
              <b>Grilla generada:</b> {area.irrInfo.filas} filas × {area.irrInfo.cols} columnas = <b>{area.irrInfo.total} puntos</b><br/>
              Área = {area.irrInfo.area} m² · p = {area.irrInfo.p} m · Separación = {area.irrInfo.sep} m · Modo: <b>{area.irrInfo.malla}</b>
            </div>
          )}
        </div>
      ) : (
        <Field theme={theme} label="Grilla manual">
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <Input theme={theme} v={area.filas} on={v => {
              const f = +v || 4;
              updArea({ filas: f, readings: generarGrillaReadings(f, area.columnas || 4) });
            }} type="number" small />
            <span style={{ color: theme.muted }}>×</span>
            <Input theme={theme} v={area.columnas} on={v => {
              const c = +v || 4;
              updArea({ columnas: c, readings: generarGrillaReadings(area.filas || 4, c) });
            }} type="number" small />
            <span style={{ fontSize: 11, color: theme.muted }}>= {(area.filas || 4) * (area.columnas || 4)} pts</span>
          </div>
        </Field>
      )}
    </Card>
  );
}

function GrillaParque({ area, updReading, theme, gps, puntoActivoId, setPuntoActivoId }) {
  const f = area.filas || (area.irrInfo ? area.irrInfo.filas : 4);
  const c = area.columnas || (area.irrInfo ? area.irrInfo.cols : 4);

  return (
    <div>
      {area.irrInfo && (
        <div style={{ background: theme.bg, padding: 10, borderRadius: 8, fontSize: 11, color: theme.muted, marginBottom: 12 }}>
          Grilla {f}×{c} · separación {area.irrInfo.sep} m · primer punto en ({area.irrInfo.puntos[0]?.x}, {area.irrInfo.puntos[0]?.y}) m · Toca un punto vacío.
        </div>
      )}
      <GrillaInputsRect area={area} f={f} c={c} updReading={updReading} theme={theme} gps={gps}
        puntoActivoId={puntoActivoId} setPuntoActivoId={setPuntoActivoId} />
    </div>
  );
}

function GrillaInputsRect({ area, f, c, updReading, theme, gps, puntoActivoId, setPuntoActivoId }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: `28px repeat(${c}, minmax(64px, 1fr))`,
        gap: 4, minWidth: 28 + c * 68,
      }}>
        <div></div>
        {Array.from({ length: c }).map((_, j) => (
          <div key={j} style={{ textAlign: "center", fontSize: 9, color: theme.muted, fontWeight: 700 }}>C{j + 1}</div>
        ))}
        {Array.from({ length: f }).map((_, i) => (
          <Fragment key={`row-${i}`}>
            <div style={{ fontSize: 9, color: theme.muted, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>F{i + 1}</div>
            {Array.from({ length: c }).map((_, j) => {
              const pos = `${i + 1}.${j + 1}`;
              const posIrr = `P_${i + 1}_${j + 1}`;
              const r = area.readings.find(x => x.pos === pos || x.pos === posIrr);
              if (!r) return <div key={pos}></div>;
              return (
                <CeldaPunto
                  key={r.id}
                  reading={r}
                  updReading={updReading}
                  theme={theme} gps={gps}
                  titulo={`F${i+1} · C${j+1}`}
                  ancho="100%" alto={64}
                  esActivo={puntoActivoId === r.id}
                  onSeleccionar={setPuntoActivoId}
                />
              );
            })}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// GRILLA RECTANGULAR (Deportivo / Parque)
// ═══════════════════════════════════════════════════════════════
function GrillaRectangular({ area, updReading, theme, gps, puntoActivoId, setPuntoActivoId }) {
  const f = area.filas, c = area.columnas;

  return (
    <div>
      <div style={{ background: theme.bg, padding: 10, borderRadius: 8, fontSize: 11, color: theme.muted, marginBottom: 12 }}>
        <b>Grilla {f}×{c}:</b> Toca un punto vacío para activarlo, luego usa el botón verde abajo.
      </div>
      <div style={{ overflowX: "auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: `28px repeat(${c}, minmax(64px, 1fr))`,
          gap: 4, minWidth: 28 + c * 68,
        }}>
          <div></div>
          {Array.from({ length: c }).map((_, j) => (
            <div key={j} style={{ textAlign: "center", fontSize: 9, color: theme.muted, fontWeight: 700 }}>C{j + 1}</div>
          ))}
          {Array.from({ length: f }).map((_, i) => (
            <Fragment key={`row-${i}`}>
              <div style={{ fontSize: 9, color: theme.muted, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>F{i + 1}</div>
              {Array.from({ length: c }).map((_, j) => {
                const pos = `${i + 1}.${j + 1}`;
                const r = area.readings.find(x => x.pos === pos);
                if (!r) return <div key={pos}></div>;
                return (
                  <CeldaPunto
                    key={r.id}
                    reading={r}
                    updReading={updReading}
                    theme={theme} gps={gps}
                    titulo={`F${i+1} · C${j+1}`}
                    ancho="100%" alto={64}
                    esActivo={puntoActivoId === r.id}
                    onSeleccionar={setPuntoActivoId}
                  />
                );
              })}
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MALLA PERSONALIZADA
// ═══════════════════════════════════════════════════════════════
function MallaPersonalizada({ area, updArea, updReading, theme, gps, puntoActivoId, setPuntoActivoId }) {
  const addPto = () => {
    // Buscar el siguiente número P libre
    const usados = new Set(area.readings.map(r => {
      const m = (r.pos || "").match(/^P(\d+)$/);
      return m ? +m[1] : null;
    }).filter(n => n != null));
    let n = 1;
    while (usados.has(n)) n++;
    updArea({ readings: [...area.readings, { id: uid(), pos: `P${n}`, lux: "", obs: "" }] });
  };
  const delPto = (id) => updArea({ readings: area.readings.filter(r => r.id !== id) });

  return (
    <div>
      <div style={{ background: theme.bg, padding: 10, borderRadius: 8, fontSize: 11, color: theme.muted, marginBottom: 12 }}>
        <b>Malla personalizada:</b> Toca un punto vacío para activarlo, luego usa el botón verde abajo.
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(80px, 1fr))", gap: 6 }}>
        {area.readings.map(r => (
          <div key={r.id} style={{ position: "relative" }}>
            {area.readings.length > 1 && (
              <button onClick={() => delPto(r.id)} style={{
                position: "absolute", top: -4, right: -4, zIndex: 2,
                width: 18, height: 18, borderRadius: "50%",
                background: "#ef4444", color: "#fff", border: "none",
                cursor: "pointer", fontSize: 11, lineHeight: 1,
                display: "flex", alignItems: "center", justifyContent: "center",
              }} title="Eliminar punto">×</button>
            )}
            <CeldaPunto
              reading={r}
              updReading={updReading}
              theme={theme} gps={gps}
              titulo={`PUNTO MALLA`}
              ancho="100%" alto={70}
              esActivo={puntoActivoId === r.id}
              onSeleccionar={setPuntoActivoId}
            />
          </div>
        ))}
      </div>
      <div style={{ marginTop: 10 }}>
        <Button theme={theme} onClick={addPto} small>+ Agregar punto</Button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// CAJA DE RESULTADOS unificada (con método y Ul cuando aplique)
// ═══════════════════════════════════════════════════════════════
function ResultsBoxV2({ theme, stats, clase, cumple, area }) {
  // Si es 9P completo, podemos mostrar la fórmula con valores
  const mostrarFormula = area && area.tipo === "AP" && area.metodoMedicion === "9P" && stats.completo;
  const esquinas = mostrarFormula ? area.readings.filter(r => ["P1","P3","P7","P9"].includes(r.pos)).reduce((a,r) => a + (+r.lux || 0), 0) : null;
  const laterales = mostrarFormula ? area.readings.filter(r => ["P2","P4","P6","P8"].includes(r.pos)).reduce((a,r) => a + (+r.lux || 0), 0) : null;
  const centro = mostrarFormula ? +(area.readings.find(r => r.pos === "P5")?.lux || 0) : null;

  return (
    <div style={{
      background: theme.bg, padding: 12, borderRadius: 8,
      border: `2px solid ${cumple === true ? "#10b981" : cumple === false ? "#ef4444" : theme.border}`,
      marginBottom: 12,
    }}>
      <div style={{ fontSize: 9, color: theme.muted, fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>
        {(stats.metodo || "Cálculo").toUpperCase()}
        {!stats.completo && <span style={{ color: "#f59e0b", marginLeft: 6 }}>(INCOMPLETO)</span>}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
        <Stat theme={theme} label="Eprom" value={`${fmt(stats.avg, 1)} lx`} color={theme.accent} small />
        <Stat theme={theme} label="Emín" value={fmt(stats.min, 1)} small />
        <Stat theme={theme} label="Emáx" value={fmt(stats.max, 1)} small />
        <Stat theme={theme} label="U₀ = Emín/Eprom" value={fmt(stats.uo, 2)} color={theme.accent} small />
      </div>
      {stats.ul != null && (
        <div style={{ marginTop: 8, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
          <Stat theme={theme} label="Ul (longitudinal)" value={fmt(stats.ul, 2)} small />
          <Stat theme={theme} label="N puntos" value={`${stats.n}/${stats.total || stats.n}`} small />
        </div>
      )}
      {mostrarFormula && (
        <div style={{
          marginTop: 10, padding: 8, background: theme.panel,
          borderRadius: 6, fontSize: 10, color: theme.muted,
          fontFamily: "monospace", lineHeight: 1.6,
        }}>
          Eprom = (∑esq + 2·∑lat + 4·P5) / 16<br/>
          Eprom = ({fmt(esquinas, 1)} + 2·{fmt(laterales, 1)} + 4·{fmt(centro, 1)}) / 16<br/>
          Eprom = <b style={{ color: theme.accent }}>{fmt(stats.avg, 1)} lx</b>
        </div>
      )}
      {clase && (
        <div style={{ marginTop: 10, fontSize: 11, color: theme.muted, lineHeight: 1.5 }}>
          <b>Mín. RETILAP:</b>
          {clase.emed != null && <> Eprom ≥ {clase.emed} lx</>}
          {clase.emin != null && <> · Emín ≥ {clase.emin} lx</>}
          {clase.uo   != null && <> · U₀ ≥ {clase.uo}</>}
          {clase.ul   != null && <> · Ul ≥ {clase.ul}</>}
          <br/>
          {cumple !== null && (
            <span style={{
              display: "inline-block", marginTop: 4,
              padding: "3px 10px", borderRadius: 4, fontWeight: 700,
              background: cumple ? "#10b98133" : "#ef444433",
              color: cumple ? "#10b981" : "#ef4444",
            }}>{cumple ? "✓ CUMPLE RETILAP" : "✗ NO CUMPLE RETILAP"}</span>
          )}
        </div>
      )}
    </div>
  );
}

function APResultsBox({ theme, stats, clase, cumple, area }) {
  return <ResultsBoxV2 theme={theme} stats={stats} clase={clase} cumple={cumple} area={area} />;
}
function ResultsBox({ theme, stats, clase, cumple, area }) {
  return <ResultsBoxV2 theme={theme} stats={stats} clase={clase} cumple={cumple} area={area} />;
}

// ═══════════════════════════════════════════════════════════════
// CROQUIS DEL SITIO — Canvas interactivo para dibujar
// El inspector puede dibujar a mano alzada el sitio, ubicar postes
// con un toque, y agregar etiquetas con distancias.
// ═══════════════════════════════════════════════════════════════
function Croquis({ area, updArea, theme }) {
  const canvasRef = useRef(null);
  const [modo, setModo] = useState("dibujar"); // dibujar | poste | borrar | texto
  const [color, setColor] = useState(theme.text);
  const [grosor, setGrosor] = useState(2);
  const [postes, setPostes] = useState(area.croquisPostes || []);
  const [textos, setTextos] = useState(area.croquisTextos || []);
  const [trazos, setTrazos] = useState(area.croquisTrazos || []);
  const [trazoActual, setTrazoActual] = useState(null);
  const dirtyRef = useRef(false);

  const W = 600, H = 400;

  // Solo sincronizar cuando hay cambios del usuario, no en cada render
  useEffect(() => {
    if (!dirtyRef.current) return;
    updArea({ croquisPostes: postes, croquisTextos: textos, croquisTrazos: trazos });
    dirtyRef.current = false;
  }, [postes, textos, trazos]);

  const markDirty = () => { dirtyRef.current = true; };

  const getCoords = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    const t = e.touches ? e.touches[0] : e;
    const x = (t.clientX - r.left) * (W / r.width);
    const y = (t.clientY - r.top) * (H / r.height);
    return { x, y };
  };

  const onStart = (e) => {
    e.preventDefault();
    const { x, y } = getCoords(e);
    if (modo === "dibujar") {
      setTrazoActual({ color, grosor, puntos: [{ x, y }] });
    } else if (modo === "poste") {
      setPostes([...postes, { id: uid(), x, y }]); markDirty();
    } else if (modo === "texto") {
      const txt = prompt("Texto / distancia:");
      if (txt) { setTextos([...textos, { id: uid(), x, y, txt }]); markDirty(); }
    } else if (modo === "borrar") {
      // Borrar último elemento cercano
      let mejor = null, dMejor = Infinity, tipo = null;
      postes.forEach(p => { const d = Math.hypot(p.x - x, p.y - y); if (d < 20 && d < dMejor) { mejor = p.id; dMejor = d; tipo = "poste"; } });
      textos.forEach(t => { const d = Math.hypot(t.x - x, t.y - y); if (d < 30 && d < dMejor) { mejor = t.id; dMejor = d; tipo = "texto"; } });
      if (mejor) {
        if (tipo === "poste") { setPostes(postes.filter(p => p.id !== mejor)); markDirty(); }
        if (tipo === "texto") { setTextos(textos.filter(t => t.id !== mejor)); markDirty(); }
      }
    }
  };

  const onMove = (e) => {
    if (!trazoActual) return;
    e.preventDefault();
    const { x, y } = getCoords(e);
    setTrazoActual({ ...trazoActual, puntos: [...trazoActual.puntos, { x, y }] });
  };

  const onEnd = () => {
    if (trazoActual) {
      setTrazos([...trazos, trazoActual]);
      setTrazoActual(null);
      markDirty();
    }
  };

  const limpiar = () => {
    if (!confirm("¿Borrar todo el croquis?")) return;
    setTrazos([]); setPostes([]); setTextos([]);
    markDirty();
  };

  const undo = () => {
    if (trazos.length > 0) { setTrazos(trazos.slice(0, -1)); markDirty(); }
  };

  const exportarImagen = async () => {
    // Render SVG → PNG y guardar en area.croquis (dataURL)
    const svgEl = canvasRef.current;
    const xml = new XMLSerializer().serializeToString(svgEl);
    const svg64 = btoa(unescape(encodeURIComponent(xml)));
    const url = `data:image/svg+xml;base64,${svg64}`;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = W * 2; canvas.height = H * 2;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const dataURL = canvas.toDataURL("image/png");
      updArea({ croquis: dataURL });
      alert("✓ Croquis guardado correctamente");
    };
    img.src = url;
  };

  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
        <CheckPill theme={theme} active={modo === "dibujar"} label="✏ Dibujar" onClick={() => setModo("dibujar")} color="#3b82f6" />
        <CheckPill theme={theme} active={modo === "poste"} label="● Poste" onClick={() => setModo("poste")} color="#f59e0b" />
        <CheckPill theme={theme} active={modo === "texto"} label="A Texto" onClick={() => setModo("texto")} color="#10b981" />
        <CheckPill theme={theme} active={modo === "borrar"} label="✕ Borrar" onClick={() => setModo("borrar")} color="#ef4444" />
      </div>

      {modo === "dibujar" && (
        <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontSize: 10, color: theme.muted }}>Color:</span>
          {[theme.text, "#ef4444", "#3b82f6", "#10b981", "#f59e0b"].map(c => (
            <button key={c} onClick={() => setColor(c)} style={{
              width: 22, height: 22, borderRadius: 4, background: c, cursor: "pointer",
              border: color === c ? `2px solid ${theme.accent}` : `1px solid ${theme.border}`,
            }} />
          ))}
          <span style={{ fontSize: 10, color: theme.muted, marginLeft: 6 }}>Grosor:</span>
          {[1, 2, 4].map(g => (
            <button key={g} onClick={() => setGrosor(g)} style={{
              padding: "2px 10px", fontSize: 11, cursor: "pointer",
              background: grosor === g ? theme.accent : "transparent",
              color: grosor === g ? "#0a0a0a" : theme.text,
              border: `1px solid ${theme.border}`, borderRadius: 4,
            }}>{g}px</button>
          ))}
        </div>
      )}

      <div style={{ position: "relative", background: "#fff", borderRadius: 8, overflow: "hidden", border: `1px solid ${theme.border}` }}>
        <svg
          ref={canvasRef}
          viewBox={`0 0 ${W} ${H}`}
          style={{ display: "block", width: "100%", height: "auto", touchAction: "none", cursor: modo === "dibujar" ? "crosshair" : "pointer" }}
          onMouseDown={onStart} onMouseMove={onMove} onMouseUp={onEnd} onMouseLeave={onEnd}
          onTouchStart={onStart} onTouchMove={onMove} onTouchEnd={onEnd}
        >
          {/* Grilla de fondo */}
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e5e7eb" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width={W} height={H} fill="url(#grid)" />

          {/* Trazos */}
          {trazos.map((t, i) => (
            <polyline
              key={i}
              points={t.puntos.map(p => `${p.x},${p.y}`).join(" ")}
              fill="none" stroke={t.color} strokeWidth={t.grosor}
              strokeLinecap="round" strokeLinejoin="round"
            />
          ))}
          {trazoActual && (
            <polyline
              points={trazoActual.puntos.map(p => `${p.x},${p.y}`).join(" ")}
              fill="none" stroke={trazoActual.color} strokeWidth={trazoActual.grosor}
              strokeLinecap="round" strokeLinejoin="round"
            />
          )}

          {/* Postes con luminarias (símbolo) */}
          {postes.map(p => (
            <g key={p.id}>
              <circle cx={p.x} cy={p.y} r={6} fill="#f59e0b" stroke="#000" strokeWidth={1} />
              <line x1={p.x - 12} y1={p.y - 8} x2={p.x + 12} y2={p.y - 8} stroke="#f59e0b" strokeWidth={3} />
              <line x1={p.x} y1={p.y} x2={p.x} y2={p.y - 8} stroke="#000" strokeWidth={1.5} />
            </g>
          ))}

          {/* Textos */}
          {textos.map(t => (
            <g key={t.id}>
              <rect x={t.x - 4} y={t.y - 12} width={t.txt.length * 7 + 8} height={16} fill="rgba(255,255,255,0.9)" stroke="#000" strokeWidth={0.5} rx={2} />
              <text x={t.x} y={t.y} fontSize="12" fill="#000" fontWeight="600">{t.txt}</text>
            </g>
          ))}
        </svg>
      </div>

      <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
        <Button theme={theme} onClick={undo} small>↶ Deshacer último trazo</Button>
        <Button theme={theme} onClick={limpiar} small>🗑 Limpiar todo</Button>
        <Button theme={theme} onClick={exportarImagen} small primary>💾 Guardar croquis</Button>
      </div>

      <div style={{ fontSize: 10, color: theme.muted, marginTop: 6, lineHeight: 1.4 }}>
        💡 <b>Tip:</b> Dibuja el contorno de la calle/cancha/parque, ubica los postes (con luminarias) tocando "Poste" y luego el sitio, y agrega medidas con "Texto" (ej: "30m", "W=6m", "Calle 50").
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════
// FOTOS
// ═══════════════════════════════════════════════════════════════
// MODAL DE EDICIÓN DE PUNTO — Lux + Foto + Observación en un solo modal
// Se abre al tocar la celda del punto. Más rápido para campo.
// ═══════════════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
// MODAL DE EDICIÓN DE PUNTO — Para puntos que YA tienen datos.
// Permite ver/editar foto, lux, observación.
// (Para puntos nuevos se usa ModalCapturaRapida disparado desde el botón gigante)
// ═══════════════════════════════════════════════════════════════
function ModalEdicionPunto({ reading, updReading, onClose, theme, gps, titulo }) {
  const camRef = useRef(null);
  const galeriaRef = useRef(null);
  const [luxLocal, setLuxLocal] = useState(reading.lux ?? "");
  const [obsLocal, setObsLocal] = useState(reading.obs || "");

  // Sincronizar cuando cambia el reading
  useEffect(() => {
    setLuxLocal(reading.lux ?? "");
    setObsLocal(reading.obs || "");
  }, [reading.id]);

  const guardarYCerrar = () => {
    if (luxLocal !== reading.lux) updReading(reading.id, "lux", luxLocal);
    if (obsLocal !== (reading.obs || "")) updReading(reading.id, "obs", obsLocal);
    onClose();
  };

  const onPickFoto = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const dataURL = await fileToDataURL(file);
      const compressed = await compressImage(dataURL, 1200, 0.7);
      updReading(reading.id, "foto", {
        data: compressed,
        ts: new Date().toISOString(),
        gps: gps ? { lat: gps.lat, lng: gps.lng } : null,
      });
    } catch (err) {
      alert("Error al cargar foto: " + err.message);
    }
  };

  const borrarFoto = () => {
    if (!confirm("¿Borrar la foto de este punto?")) return;
    updReading(reading.id, "foto", null);
  };

  const tieneFoto = reading.foto && reading.foto.data;
  const tieneLux = luxLocal !== "" && luxLocal != null;

  return (
    <div
      onClick={guardarYCerrar}
      style={{
        position: "fixed", inset: 0, zIndex: 500,
        background: "rgba(0,0,0,0.85)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 12,
      }}
    >
      <input ref={camRef} type="file" accept="image/*" capture="environment" onChange={onPickFoto} style={{ display: "none" }} />
      <input ref={galeriaRef} type="file" accept="image/*" onChange={onPickFoto} style={{ display: "none" }} />

      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: theme.panel, borderRadius: 12, padding: 16,
          width: "100%", maxWidth: 420, maxHeight: "90vh", overflow: "auto",
          display: "flex", flexDirection: "column", gap: 12,
        }}
      >
        {/* Foto arriba (si hay) */}
        {tieneFoto && (
          <div>
            <div style={{ position: "relative", borderRadius: 8, overflow: "hidden", border: `1px solid ${theme.border}` }}>
              <img src={reading.foto.data} alt={`Punto ${reading.pos}`}
                style={{ width: "100%", maxHeight: 200, objectFit: "contain", display: "block", background: "#000" }} />
              {(reading.foto.gps || reading.foto.ts) && (
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
                  color: "#fff", padding: "10px 8px 4px", fontSize: 9, fontFamily: "monospace",
                }}>
                  {reading.foto.ts && <div>🕐 {new Date(reading.foto.ts).toLocaleString()}</div>}
                  {reading.foto.gps && <div>📍 {reading.foto.gps.lat?.toFixed(5)}, {reading.foto.gps.lng?.toFixed(5)}</div>}
                </div>
              )}
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
              <button onClick={() => camRef.current?.click()} style={{
                flex: 1, padding: "8px", background: theme.bg, border: `1px solid ${theme.border}`,
                color: theme.text, borderRadius: 6, cursor: "pointer", fontSize: 11, fontWeight: 600,
              }}>📷 Volver a tomar</button>
              <button onClick={() => galeriaRef.current?.click()} style={{
                flex: 1, padding: "8px", background: theme.bg, border: `1px solid ${theme.border}`,
                color: theme.text, borderRadius: 6, cursor: "pointer", fontSize: 11, fontWeight: 600,
              }}>🖼 Galería</button>
              <button onClick={borrarFoto} style={{
                padding: "8px 12px", background: "transparent", border: `1px solid #ef4444`,
                color: "#ef4444", borderRadius: 6, cursor: "pointer", fontSize: 11, fontWeight: 600,
              }}>🗑</button>
            </div>
          </div>
        )}

        {/* Header punto */}
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 11, color: theme.muted, fontWeight: 700, letterSpacing: 2 }}>
            {titulo || `PUNTO ${reading.pos}`}
          </div>
        </div>

        {/* Input LUX gigante */}
        <div>
          <input
            type="number"
            inputMode="decimal"
            autoFocus
            value={luxLocal}
            onChange={e => setLuxLocal(e.target.value)}
            placeholder="0"
            style={{
              width: "100%", boxSizing: "border-box",
              background: theme.bg, color: theme.accent,
              border: `2px solid ${theme.accent}`, padding: "16px",
              borderRadius: 10, fontSize: 36, fontWeight: 800,
              textAlign: "center",
            }}
          />
        </div>

        {/* Si NO hay foto: botones de cámara/galería abajo del input */}
        {!tieneFoto && (
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => camRef.current?.click()} style={{
              flex: 1, padding: "12px",
              background: theme.bg, border: `1px solid ${theme.border}`,
              color: theme.text, borderRadius: 8, cursor: "pointer",
              fontSize: 13, fontWeight: 600,
            }}>📷 Tomar foto</button>
            <button onClick={() => galeriaRef.current?.click()} style={{
              flex: 1, padding: "12px",
              background: theme.bg, border: `1px solid ${theme.border}`,
              color: theme.text, borderRadius: 8, cursor: "pointer",
              fontSize: 13, fontWeight: 600,
            }}>🖼 Adjuntar foto</button>
          </div>
        )}

        {/* Observación */}
        <div>
          <label style={{ fontSize: 10, color: theme.muted, fontWeight: 700, letterSpacing: 1, display: "block", marginBottom: 4 }}>
            OBSERVACIONES
          </label>
          <textarea
            value={obsLocal}
            onChange={e => setObsLocal(e.target.value)}
            placeholder="Ej: cerca ventana..."
            rows={2}
            style={{
              width: "100%", boxSizing: "border-box",
              background: theme.bg, color: theme.text,
              border: `1px solid ${theme.border}`, padding: "10px",
              borderRadius: 8, fontSize: 13, resize: "vertical",
              fontFamily: "inherit",
            }}
          />
        </div>

        {/* Botones */}
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: "14px",
            background: "transparent", border: `1px solid #ef4444`,
            color: "#ef4444", borderRadius: 8, fontSize: 13, fontWeight: 700,
            cursor: "pointer",
          }}>CANCELAR</button>
          <button onClick={guardarYCerrar} style={{
            flex: 1, padding: "14px",
            background: theme.accent, border: "none",
            color: "#0a0a0a", borderRadius: 8, fontSize: 13, fontWeight: 700,
            cursor: "pointer",
          }}>✓ GUARDAR</button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MODAL DE CAPTURA RÁPIDA — se abre tras "Fotografiar + Registrar".
// La foto YA fue tomada y guardada. Solo pide el valor lux + obs.
// Botones grandes [✕ CANCELAR] [✓ GUARDAR] — estilo ILUMIRA Interior.
// ═══════════════════════════════════════════════════════════════
function ModalCapturaRapida({ reading, updReading, totalPts, posIdx, onCancel, onGuardar, theme }) {
  const [luxLocal, setLuxLocal] = useState(reading.lux ?? "");
  const [obsLocal, setObsLocal] = useState(reading.obs || "");

  const guardar = () => {
    if (luxLocal !== reading.lux) updReading(reading.id, "lux", luxLocal);
    if (obsLocal !== (reading.obs || "")) updReading(reading.id, "obs", obsLocal);
    onGuardar();
  };

  const cancelar = () => {
    // Si cancela, borrar la foto que se acabó de tomar (no quedó completa)
    if (reading.foto && !reading.lux) {
      updReading(reading.id, "foto", null);
    }
    onCancel();
  };

  const tieneFoto = reading.foto && reading.foto.data;

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 600,
      background: theme.bg,
      display: "flex", flexDirection: "column",
      overflow: "auto",
    }}>
      {/* Foto ocupando la mitad superior */}
      <div style={{ flex: "0 0 auto", background: "#000" }}>
        {tieneFoto && (
          <img
            src={reading.foto.data}
            alt={`Punto ${reading.pos}`}
            style={{
              width: "100%", height: "auto", maxHeight: "45vh",
              objectFit: "contain", display: "block",
            }}
          />
        )}
      </div>

      {/* Cuerpo con input + botones */}
      <div style={{
        flex: 1, padding: 16,
        display: "flex", flexDirection: "column", gap: 14,
      }}>
        {/* Indicador de punto */}
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 11, color: theme.muted, fontWeight: 700, letterSpacing: 2 }}>
            PUNTO {posIdx} DE {totalPts}
          </div>
        </div>

        {/* Input LUX gigante */}
        <input
          type="number"
          inputMode="decimal"
          autoFocus
          value={luxLocal}
          onChange={e => setLuxLocal(e.target.value)}
          placeholder="0"
          style={{
            width: "100%", boxSizing: "border-box",
            background: theme.bg, color: theme.accent,
            border: `2px solid ${theme.accent}`, padding: "20px 16px",
            borderRadius: 10, fontSize: 42, fontWeight: 800,
            textAlign: "center",
          }}
        />

        {/* Observaciones */}
        <div>
          <label style={{ fontSize: 10, color: theme.muted, fontWeight: 700, letterSpacing: 1, display: "block", marginBottom: 4 }}>
            OBSERVACIONES
          </label>
          <textarea
            value={obsLocal}
            onChange={e => setObsLocal(e.target.value)}
            placeholder="Ej: cerca ventana..."
            rows={2}
            style={{
              width: "100%", boxSizing: "border-box",
              background: theme.panel, color: theme.text,
              border: `1px solid ${theme.border}`, padding: "10px",
              borderRadius: 8, fontSize: 13, resize: "vertical",
              fontFamily: "inherit",
            }}
          />
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }}></div>

        {/* Botones grandes */}
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={cancelar} style={{
            flex: 1, padding: "16px",
            background: "transparent", border: `2px solid #ef4444`,
            color: "#ef4444", borderRadius: 10, fontSize: 14, fontWeight: 800,
            cursor: "pointer", letterSpacing: 1,
          }}>CANCELAR</button>
          <button onClick={guardar} style={{
            flex: 1, padding: "16px",
            background: theme.accent, border: "none",
            color: "#0a0a0a", borderRadius: 10, fontSize: 14, fontWeight: 800,
            cursor: "pointer", letterSpacing: 1,
          }}>✓ GUARDAR</button>
        </div>
      </div>
    </div>
  );
}


//  - Punto VACÍO: tocar lo selecciona como activo (resaltado amarillo).
//  - Punto CON DATOS: tocar abre el modal de edición (foto + lux + obs).
function CeldaPunto({ reading, updReading, theme, gps, titulo, ancho = "auto", alto = 60, esActivo, onSeleccionar, contexto }) {
  const [editando, setEditando] = useState(false);
  const tieneFoto = reading?.foto && reading.foto.data;
  const tieneLux = reading?.lux !== "" && reading?.lux != null;
  const yaTieneAlgo = tieneFoto || tieneLux;

  const onTocar = () => {
    if (yaTieneAlgo) {
      // Ya tiene datos → abrir modal de edición
      setEditando(true);
    } else {
      // Vacío → marcarlo como activo para que el botón grande capture
      if (onSeleccionar) onSeleccionar(reading.id);
    }
  };

  // Color del borde según estado
  let borderColor = theme.border;
  if (tieneFoto && tieneLux) borderColor = "#10b981"; // verde: completo
  else if (tieneLux) borderColor = theme.accent;       // accent: solo lux
  else if (esActivo) borderColor = "#f59e0b";          // amarillo: activo
  const borderWidth = esActivo ? 2 : 1;

  return (
    <>
      <button
        onClick={onTocar}
        style={{
          width: ancho, height: alto,
          background: tieneLux ? "#10b98120" : (esActivo ? "#f59e0b20" : theme.panel),
          border: `${borderWidth}px solid ${borderColor}`,
          borderRadius: 6, cursor: "pointer",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          padding: "4px 6px", color: theme.text,
          fontFamily: "inherit",
          position: "relative",
          transition: "all 0.15s ease",
        }}
      >
        <div style={{
          fontSize: 11,
          color: esActivo ? "#f59e0b" : (tieneLux ? "#10b981" : theme.muted),
          fontWeight: 700, letterSpacing: 0.5,
        }}>
          {reading?.pos || "—"}
        </div>
        <div style={{
          fontSize: tieneLux ? 14 : 12,
          fontWeight: 700,
          color: tieneLux ? theme.text : theme.muted,
          marginTop: tieneLux ? 2 : 0,
        }}>
          {tieneLux ? reading.lux : (esActivo ? "▶ activo" : (tieneFoto ? "📷" : "—"))}
        </div>
        {tieneLux && (
          <div style={{ fontSize: 8, color: theme.muted }}>lux</div>
        )}
        {tieneFoto && tieneLux && (
          <div style={{
            position: "absolute", top: 3, right: 3,
            fontSize: 9, color: "#10b981",
          }}>📷</div>
        )}
      </button>

      {editando && (
        <ModalEdicionPunto
          reading={reading}
          updReading={updReading}
          onClose={() => setEditando(false)}
          theme={theme}
          gps={gps}
          titulo={titulo}
        />
      )}
    </>
  );
}

// ═══════════════════════════════════════════════════════════════
// FOTOS GENERALES DEL ÁREA
// ═══════════════════════════════════════════════════════════════
function FotosUploader({ fotos, setFotos, theme, gps }) {
  const fileRef = useRef(null);

  const onPick = async (e) => {
    const files = Array.from(e.target.files || []);
    const news = [];
    for (const f of files) {
      const dataURL = await fileToDataURL(f);
      const compressed = await compressImage(dataURL, 1200, 0.7);
      news.push({
        id: uid(),
        data: compressed,
        nombre: f.name,
        ts: new Date().toISOString(),
        gps: gps ? { lat: gps.lat, lng: gps.lng } : null,
        descripcion: "",
      });
    }
    setFotos([...fotos, ...news]);
    e.target.value = "";
  };

  const delFoto = (id) => setFotos(fotos.filter(f => f.id !== id));
  const updFoto = (id, k, v) => setFotos(fotos.map(f => f.id === id ? { ...f, [k]: v } : f));

  return (
    <div>
      <input ref={fileRef} type="file" accept="image/*" multiple capture="environment" onChange={onPick} style={{ display: "none" }} />
      <Button theme={theme} onClick={() => fileRef.current?.click()}>📷 Tomar / subir foto</Button>

      {fotos.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 8, marginTop: 12 }}>
          {fotos.map(f => (
            <div key={f.id} style={{ background: theme.bg, borderRadius: 8, overflow: "hidden", border: `1px solid ${theme.border}` }}>
              <div style={{ position: "relative" }}>
                <img src={f.data} style={{ width: "100%", height: 100, objectFit: "cover", display: "block" }} alt="" />
                <button onClick={() => delFoto(f.id)} style={{
                  position: "absolute", top: 4, right: 4,
                  background: "rgba(0,0,0,.7)", color: "#fff", border: "none",
                  borderRadius: "50%", width: 24, height: 24, cursor: "pointer", fontSize: 12,
                }}>✕</button>
              </div>
              <input
                value={f.descripcion}
                onChange={e => updFoto(f.id, "descripcion", e.target.value)}
                placeholder="Descripción"
                style={{
                  width: "100%", background: "transparent", border: "none",
                  borderTop: `1px solid ${theme.border}`, padding: "6px 8px",
                  color: theme.text, fontSize: 11, boxSizing: "border-box",
                }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// RESUMEN Y EXPORTACIÓN
// ═══════════════════════════════════════════════════════════════
function Resumen({ proyecto, ast, retilap, areas, theme, pdfReady, setProyecto, setAst, setRetilap, setAreas, setStep }) {
  const [exportando, setExportando] = useState(false);
  const [progreso, setProgreso] = useState("");

  // Asegurar que areas y readings existan (defensivo)
  const areasSafe = (areas || []).map(a => ({
    ...a,
    readings: Array.isArray(a?.readings) ? a.readings : [],
    fotosGen: Array.isArray(a?.fotosGen) ? a.fotosGen : [],
  }));

  // Estadísticas globales (con guardas)
  const totalPuntos = areasSafe.reduce((s, a) => s + (a.readings?.length || 0), 0);
  const areasCumple = areasSafe.filter(a => evaluarCumplimiento(a, statsArea(a)) === true).length;
  const areasNoCumple = areasSafe.filter(a => evaluarCumplimiento(a, statsArea(a)) === false).length;

  const retilapItems = retilap?.items || {};
  const conf = Object.values(retilapItems).filter(v => v?.conforme === "SI").length;
  const noConf = Object.values(retilapItems).filter(v => v?.conforme === "NO").length;
  const naItems = Object.values(retilapItems).filter(v => v?.conforme === "NA").length;

  const exportarTodo = async () => {
    if (!pdfReady) return alert("Aún cargando PDF... espera unos segundos.");
    if (!window.jspdf || !window.JSZip) return alert("Librerías no listas.");
    setExportando(true);
    try {
      const zip = new window.JSZip();

      setProgreso("Generando AST...");
      await new Promise(r => setTimeout(r, 50));
      const pdfAst = generarPDFAst(proyecto, ast);
      zip.file(`AST_${slug(proyecto.nombre)}.pdf`, pdfAst.output("blob"));

      setProgreso("Generando Verificación RETILAP...");
      await new Promise(r => setTimeout(r, 50));
      const pdfRetilap = generarPDFRetilap(proyecto, retilap);
      zip.file(`Verificacion_RETILAP_${slug(proyecto.nombre)}.pdf`, pdfRetilap.output("blob"));

      setProgreso("Generando Mediciones...");
      await new Promise(r => setTimeout(r, 50));
      const pdfMediciones = generarPDFMediciones(proyecto, areasSafe);
      zip.file(`Mediciones_${slug(proyecto.nombre)}.pdf`, pdfMediciones.output("blob"));

      // Carpeta de fotos organizadas por área y tipo
      setProgreso("Empaquetando fotos...");
      await new Promise(r => setTimeout(r, 50));
      const fotosFolder = zip.folder("Fotos");
      let fotosOK = 0, fotosFail = 0, fotosPuntoOK = 0;

      areasSafe.forEach(a => {
        const carpetaArea = fotosFolder.folder(slug(a.nombre || ("area_" + a.id)));

        // Fotos generales del área
        (a.fotosGen || []).forEach((f, i) => {
          if (!f || !f.data || typeof f.data !== "string" || !f.data.startsWith("data:")) {
            fotosFail++;
            return;
          }
          try {
            const partes = f.data.split(",");
            if (partes.length !== 2 || !partes[1]) { fotosFail++; return; }
            const nombre = `General_${String(i + 1).padStart(2, "0")}.jpg`;
            carpetaArea.file(nombre, partes[1], { base64: true });
            fotosOK++;
          } catch { fotosFail++; }
        });

        // Fotos por punto medido
        (a.readings || []).forEach(r => {
          if (!r.foto || !r.foto.data || typeof r.foto.data !== "string" || !r.foto.data.startsWith("data:")) return;
          try {
            const partes = r.foto.data.split(",");
            if (partes.length !== 2 || !partes[1]) return;
            const luxStr = (r.lux !== "" && r.lux != null) ? `_${r.lux}lx` : "";
            const nombre = `Punto_${slug(r.pos || "")}${luxStr}.jpg`;
            carpetaArea.file(nombre, partes[1], { base64: true });
            fotosPuntoOK++;
          } catch {}
        });

        // Croquis del área
        if (a.croquis && typeof a.croquis === "string" && a.croquis.startsWith("data:")) {
          try {
            const partes = a.croquis.split(",");
            if (partes.length === 2 && partes[1]) {
              carpetaArea.file("Croquis.png", partes[1], { base64: true });
            }
          } catch {}
        }
      });

      // JSON respaldo
      setProgreso("Generando respaldo JSON...");
      const respaldo = JSON.parse(JSON.stringify({ proyecto, ast, retilap, areas }));
      zip.file("respaldo_inspeccion.json", JSON.stringify(respaldo, null, 2));

      setProgreso("Comprimiendo ZIP...");
      const blob = await zip.generateAsync({ type: "blob" }, (meta) => {
        if (meta.percent) setProgreso(`Comprimiendo ZIP... ${meta.percent.toFixed(0)}%`);
      });
      const aLink = document.createElement("a");
      aLink.href = URL.createObjectURL(blob);
      aLink.download = `ILUMIRA_Exterior_${slug(proyecto.nombre)}_${proyecto.fecha}.zip`;
      aLink.click();
      setTimeout(() => URL.revokeObjectURL(aLink.href), 1000);

      setProgreso(`✓ Exportado · ${fotosOK} generales · ${fotosPuntoOK} por punto${fotosFail ? ` · ${fotosFail} fallaron` : ""}`);
      setTimeout(() => setProgreso(""), 4000);
    } catch (e) {
      alert("Error al exportar: " + e.message);
      console.error(e);
      setProgreso("");
    } finally {
      setExportando(false);
    }
  };

  return (
    <div>
      <SectionTitle theme={theme} title="RESUMEN Y EXPORTACIÓN" sub="Genera los 3 PDFs + ZIP de fotos" color="#a855f7" />

      <Card theme={theme} title="Resumen ejecutivo">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
          <Stat theme={theme} label="Áreas medidas" value={areasSafe.length} color="#3b82f6" />
          <Stat theme={theme} label="Total puntos" value={totalPuntos} color="#3b82f6" />
          <Stat theme={theme} label="Cumplen RETILAP" value={areasCumple} color="#10b981" />
          <Stat theme={theme} label="No cumplen" value={areasNoCumple} color="#ef4444" />
          <Stat theme={theme} label="Items conformes" value={conf} color="#10b981" />
          <Stat theme={theme} label="Items no conformes" value={noConf} color="#ef4444" />
        </div>
      </Card>

      <Card theme={theme} title="Áreas y resultados">
        {areasSafe.map((a, idx) => {
          const s = statsArea(a);
          const c = evaluarCumplimiento(a, s);
          const razones = c === false ? razonesIncumplimiento(a, s) : [];
          return (
            <div key={`${a.id || "noid"}_${idx}`} style={{ display: "flex", justifyContent: "space-between", alignItems: "start", padding: "8px 0", borderBottom: `1px solid ${theme.border}`, gap: 8 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 13 }}>{a.nombre || "Sin nombre"}</div>
                <div style={{ fontSize: 11, color: theme.muted }}>
                  {tipoLabel(a.tipo)} · {a.clase?.nombre || "sin clase"} · {a.readings.length} puntos
                </div>
                {s && (
                  <div style={{ fontSize: 11, marginTop: 2 }}>
                    Ē={fmt(s.avg, 1)} lx · U₀={fmt(s.uo, 2)}{s.ul != null && ` · Ul=${fmt(s.ul, 2)}`}
                  </div>
                )}
                {razones.length > 0 && (
                  <div style={{ fontSize: 10, color: "#ef4444", marginTop: 3 }}>
                    ⚠ {razones.join(" · ")}
                  </div>
                )}
              </div>
              {c !== null && (
                <span style={{
                  fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 4,
                  background: c ? "#10b98133" : "#ef444433",
                  color: c ? "#10b981" : "#ef4444", flexShrink: 0,
                }}>{c ? "CUMPLE" : "NO CUMPLE"}</span>
              )}
            </div>
          );
        })}
        {areasSafe.length === 0 && <div style={{ color: theme.muted, fontSize: 12, padding: 8 }}>No hay áreas medidas.</div>}
      </Card>

      <Card theme={theme} title="Exportar inspección completa">
        <Button theme={theme} onClick={exportarTodo} primary disabled={exportando || !proyecto?.nombre}>
          {exportando ? "Generando..." : "↓ Exportar 3 PDFs + Fotos (ZIP)"}
        </Button>
        {progreso && (
          <div style={{
            marginTop: 8, padding: 8, borderRadius: 6,
            background: theme.bg, fontSize: 11, color: theme.accent,
            border: `1px solid ${theme.border}`,
          }}>{progreso}</div>
        )}
        {!proyecto?.nombre && <div style={{ fontSize: 11, color: "#ef4444", marginTop: 6 }}>⚠ Diligencia primero el nombre del proyecto en la sección "Datos del Proyecto".</div>}
        {areasSafe.length === 0 && <div style={{ fontSize: 11, color: "#f59e0b", marginTop: 6 }}>⚠ No hay áreas medidas. El PDF de mediciones quedará vacío.</div>}
      </Card>

      <Card theme={theme} title="Datos guardados">
        <div style={{ fontSize: 11, color: theme.muted, lineHeight: 1.6 }}>
          Los datos se autoguardan automáticamente en este dispositivo.<br/><br/>
          Para gestionar la inspección (nueva, descargar, cargar, borrar), usa el botón <b style={{ color: theme.accent }}>☰ MENÚ</b> en la parte superior derecha.
        </div>
      </Card>
    </div>
  );
}

function slug(s) { return (s || "inspeccion").replace(/[^a-zA-Z0-9]/g, "_").slice(0, 40); }

// ═══════════════════════════════════════════════════════════════
// GENERADORES DE PDF
// ═══════════════════════════════════════════════════════════════
function pdfHeader(doc, titulo, codigo) {
  doc.setFontSize(8);
  doc.setFont(undefined, "normal");
  doc.text("ILUMIRA Exterior · Iluminación y Energía SAS", 14, 10);
  doc.text("OIN ASIK", 196, 10, { align: "right" });

  doc.setFillColor(255, 176, 0);
  doc.rect(14, 14, 182, 12, "F");
  doc.setFontSize(13);
  doc.setFont(undefined, "bold");
  doc.setTextColor(0, 0, 0);
  doc.text(titulo, 18, 22);
  doc.setFontSize(8);
  doc.setFont(undefined, "normal");
  doc.text(`Código: ${codigo}`, 192, 19, { align: "right" });
  doc.text(`Página`, 192, 23, { align: "right" });

  doc.setTextColor(0, 0, 0);
}

function pdfFooter(doc, proyecto) {
  const h = doc.internal.pageSize.getHeight();
  doc.setFontSize(7);
  doc.setTextColor(120, 120, 120);
  doc.text(`${proyecto.nombre || "Inspección"} · ${proyecto.fecha} · ${proyecto.cliente || ""}`, 14, h - 8);
  doc.text(`Generado por ILUMIRA Exterior`, 196, h - 8, { align: "right" });
  doc.setTextColor(0, 0, 0);
}

// Dibuja la firma digital + datos del inspector en el PDF
function dibujarFirmaPDF(doc, proyecto, y) {
  if (y > 240) { doc.addPage(); y = 20; }
  doc.setFontSize(9);
  doc.setFont(undefined, "normal");
  // Si hay imagen de firma, la dibujamos
  if (proyecto.firma && typeof proyecto.firma === "string" && proyecto.firma.startsWith("data:image")) {
    try {
      doc.addImage(proyecto.firma, "PNG", 14, y, 60, 22);
    } catch (e) {
      doc.text("_______________________________", 14, y + 18);
    }
    y += 24;
  } else {
    doc.text("_______________________________", 14, y + 8);
    y += 12;
  }
  doc.text(`Inspector: ${proyecto.inspector || "—"}`, 14, y); y += 5;
  doc.text(`Matrícula profesional: ${proyecto.matricula || "—"}`, 14, y);
  return y;
}

// ═══════════════════════════════════════════════════════════════
// PDF AST — F-OI-01-06 · Formato oficial ASIK (réplica exacta)
// ═══════════════════════════════════════════════════════════════
function generarPDFAst(proyecto, ast) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  // Layout
  const PAGE_W = 210;
  const PAGE_H = 297;
  const MARGIN_X = 15;
  const LEFT = MARGIN_X;
  const RIGHT = PAGE_W - MARGIN_X;
  const FORM_W = RIGHT - LEFT;

  // Colores
  const C_AZUL = [38, 38, 100];          // Bandas título azul oscuro
  const C_GRIS = [217, 217, 217];        // Fondo de etiquetas
  const C_BLANCO = [255, 255, 255];

  doc.setFont("helvetica", "normal");
  doc.setLineWidth(0.2);
  doc.setDrawColor(0, 0, 0);

  let y = MARGIN_X;

  // ════════════════════════════════════════════════════════════
  // ENCABEZADO
  // ════════════════════════════════════════════════════════════
  const HEADER_H = 18;
  const LOGO_W = 50;
  const TITULO_W = 90;
  const CODIGO_W = FORM_W - LOGO_W - TITULO_W;

  // Marco general
  doc.rect(LEFT, y, FORM_W, HEADER_H);
  doc.line(LEFT + LOGO_W, y, LEFT + LOGO_W, y + HEADER_H);
  doc.line(LEFT + LOGO_W + TITULO_W, y, LEFT + LOGO_W + TITULO_W, y + HEADER_H);

  // Logo
  try {
    if (typeof LOGO_ASIK === "string" && LOGO_ASIK.startsWith("data:")) {
      const logoH = 12;
      const logoW = (logoH * 198) / 82; // proporción 198x82
      const logoX = LEFT + (LOGO_W - logoW) / 2;
      const logoY = y + (HEADER_H - logoH) / 2;
      doc.addImage(LOGO_ASIK, "JPEG", logoX, logoY, logoW, logoH);
    } else {
      throw new Error("logo no disponible");
    }
  } catch (e) {
    doc.setFontSize(14); doc.setFont("helvetica", "bold");
    doc.setTextColor(204, 0, 0);
    doc.text("ASIK", LEFT + LOGO_W / 2, y + HEADER_H / 2 + 1, { align: "center" });
    doc.setTextColor(0, 0, 0);
  }

  // Título
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 0, 0);
  doc.text("ANALISIS SEGURO DE TRABAJO", LEFT + LOGO_W + TITULO_W / 2, y + HEADER_H / 2 + 1, { align: "center" });

  // Caja código (4 filas)
  const cxLeft = LEFT + LOGO_W + TITULO_W;
  const labelW = 14;
  doc.setFontSize(7.5);
  for (let i = 1; i < 4; i++) {
    doc.line(cxLeft, y + (HEADER_H / 4) * i, cxLeft + CODIGO_W, y + (HEADER_H / 4) * i);
  }
  doc.line(cxLeft + labelW, y, cxLeft + labelW, y + HEADER_H);

  const filasCodigo = [
    ["Código:", "F-OI-01-06"],
    ["Versión:", "5"],
    ["Fecha :", "2019-12-10"],
    ["Pagina:", "1 de 1"],
  ];
  const filaH = HEADER_H / 4;
  filasCodigo.forEach(([k, v], i) => {
    const yLine = y + filaH * i + filaH / 2 + 1;
    doc.setFont("helvetica", "bold");
    doc.text(k, cxLeft + 1, yLine);
    doc.setFont("helvetica", "normal");
    doc.text(v, cxLeft + labelW + 1, yLine);
  });

  y += HEADER_H + 2;

  // ════════════════════════════════════════════════════════════
  // BLOQUE 1: Datos generales (Fecha / Proyecto-Cliente / Dirección-Ciudad)
  // ════════════════════════════════════════════════════════════
  doc.setFontSize(8.5);
  const labelCol = 25;
  const labelCol2 = 18;
  const datoMid1 = LEFT + labelCol;
  const colMid = LEFT + 95;
  const datoMid2 = colMid + labelCol2;

  // Fila Fecha
  filaSimple(doc, LEFT, y, FORM_W, 6, "FECHA:", labelCol, formatearFechaShort(proyecto.fecha || ast.fecha), C_GRIS);
  y += 6;

  // Fila Proyecto / Cliente
  filaDoble(doc, LEFT, y, FORM_W, 6,
    "PROYECTO:", labelCol, truncar(proyecto.nombre, 35),
    "CLIENTE:", labelCol2, truncar(proyecto.cliente, 28),
    colMid, C_GRIS);
  y += 6;

  // Fila Dirección / Ciudad
  filaDoble(doc, LEFT, y, FORM_W, 6,
    "DIRECCION:", labelCol, truncar(proyecto.direccion, 35),
    "CIUDAD:", labelCol2, truncar(proyecto.ciudad, 28),
    colMid, C_GRIS);
  y += 6 + 4;

  // ════════════════════════════════════════════════════════════
  // BLOQUE 2: Nombre del inspector / Trabajo a realizar
  // ════════════════════════════════════════════════════════════
  const colNombreW = 75;
  const colTrabajoW = FORM_W - colNombreW;
  const altoBloque2 = 30;

  // Banda título: NOMBRE DEL INSPECTOR(ES) | TRABAJO A REALIZAR
  bandaTitulo(doc, LEFT, y, colNombreW, "NOMBRE DEL INSPECTOR(ES)", C_AZUL);
  bandaTitulo(doc, LEFT + colNombreW, y, colTrabajoW, "TRABAJO A REALIZAR", C_AZUL);
  y += 5;

  // Cuerpo
  doc.rect(LEFT, y, colNombreW, altoBloque2 - 5);
  doc.rect(LEFT + colNombreW, y, colTrabajoW, altoBloque2 - 5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  // Nombre inspector
  const inspectores = proyecto.inspector || "";
  doc.text(inspectores.toUpperCase(), LEFT + 2, y + 4, { maxWidth: colNombreW - 4 });

  // Trabajo a realizar (multilínea)
  const trabajoLineas = doc.splitTextToSize(ast.trabajo || "", colTrabajoW - 4);
  doc.text(trabajoLineas, LEFT + colNombreW + 2, y + 4);

  y += altoBloque2 - 5;

  // Tiempo estimado (último renglón del bloque)
  doc.rect(LEFT, y, colNombreW, 6);
  doc.rect(LEFT + colNombreW, y, colTrabajoW, 6);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text("Tiempo estimado en (Hrs)", LEFT + 2, y + 4);
  doc.setFont("helvetica", "bold");
  doc.text(ast.tiempoEstimado || "", LEFT + colNombreW + 2, y + 4);
  y += 6 + 2;

  // ════════════════════════════════════════════════════════════
  // BLOQUE 3: Equipos a utilizar (caja con borde redondeado simulado)
  // ════════════════════════════════════════════════════════════
  const equiposH = 16;
  doc.rect(LEFT, y, FORM_W, equiposH);
  doc.setFillColor(C_GRIS[0], C_GRIS[1], C_GRIS[2]);
  doc.rect(LEFT, y, 80, equiposH, "F");
  doc.rect(LEFT, y, 80, equiposH); // re-borde
  doc.line(LEFT + 80, y, LEFT + 80, y + equiposH);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  const eqLines = doc.splitTextToSize("EQUIPOS A UTILIZAR (Herramientas o equipos de trabajo):", 76);
  let eqY = y + 4;
  eqLines.forEach(l => { doc.text(l, LEFT + 2, eqY); eqY += 4; });

  // Lado derecho: equipos diligenciados
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  const equipsTxt = (Array.isArray(ast.equipos) && ast.equipos.length > 0)
    ? ast.equipos.join(", ")
    : "";
  const equipsLines = doc.splitTextToSize(equipsTxt, FORM_W - 84);
  let eY = y + 4;
  equipsLines.slice(0, 3).forEach(l => { doc.text(l, LEFT + 82, eY); eY += 4; });
  y += equiposH + 2;

  // ════════════════════════════════════════════════════════════
  // BLOQUE 4: CONDICIONES DE SEGURIDAD DEL LUGAR
  // ════════════════════════════════════════════════════════════
  bandaTitulo(doc, LEFT, y, FORM_W, "CONDICIONES DE SEGURIDAD DEL LUGAR DE TRABAJO Y EQUIPOS  ( MARQUE CON \"X\" )", C_AZUL);
  y += 5;

  const condTxt = [
    "1.Se cuenta con el soporte físico de la Seguridad social de los participantes al día, con su nivel de cotización y aporte según su actividad económica",
    "2. Se encuentran identificadas las áreas en las instalaciones donde se estén ejecutando trabajo.",
    "3. Se realizo la inspección ocular de las condiciones de seguridad del lugar donde se realizara la actividad",
    "4. Se realizo Observacion preventiva con ls 7A's",
    "5. Se identificaron los riesgos a los cuales se esta expuesto al realizar los trabajos descritos y los puntos anteriormente revisados.",
    "6. Se identificó las rutas de evacuación y punto de encuentros.",
  ];

  const colTextoW = FORM_W - 36;  // 36mm para SI / X / NO
  const colSI = 12, colX = 12, colNO = 12;

  doc.setFontSize(8);
  condTxt.forEach((txt, i) => {
    const lines = doc.splitTextToSize(txt, colTextoW - 4);
    const fH = Math.max(6, lines.length * 3.6 + 1);
    doc.rect(LEFT, y, colTextoW, fH);
    doc.rect(LEFT + colTextoW, y, colSI, fH);
    doc.rect(LEFT + colTextoW + colSI, y, colX, fH);
    doc.rect(LEFT + colTextoW + colSI + colX, y, colNO, fH);

    doc.setFont("helvetica", "normal");
    doc.text(lines, LEFT + 2, y + 3.5);

    // Marcar SI/X/NO
    const marca = ast.condiciones?.[i + 1];
    doc.setFont("helvetica", "bold");
    doc.text("SI", LEFT + colTextoW + colSI / 2, y + fH / 2 + 1, { align: "center" });
    doc.text(marca === true ? "X" : "", LEFT + colTextoW + colSI + colX / 2, y + fH / 2 + 1, { align: "center" });
    doc.text("NO", LEFT + colTextoW + colSI + colX + colNO / 2, y + fH / 2 + 1, { align: "center" });

    y += fH;
  });

  // Punto de encuentro
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text("7. El punto de encuentro es:", LEFT, y + 4);
  doc.setFont("helvetica", "bold");
  doc.text(ast.puntoEncuentro || "", LEFT + 50, y + 4);
  y += 7;

  // ════════════════════════════════════════════════════════════
  // BLOQUE 5: RIESGOS PREVISTOS | EPPs (dos columnas con casillas)
  // ════════════════════════════════════════════════════════════
  const halfW = FORM_W / 2;

  // Bandas título dobles
  bandaTitulo(doc, LEFT, y, halfW, "RIESGOS PREVISTOS MAS SIGNIFICATIVOS", C_AZUL);
  bandaTitulo(doc, LEFT + halfW, y, halfW, "ELEMENTOS DE PROTECCIÓN PERSONAL", C_AZUL);
  y += 5;
  // Subtítulo
  doc.setFontSize(7.5);
  doc.setFont("helvetica", "italic");
  doc.text("(Marque con una X )", LEFT + halfW / 2, y + 3, { align: "center" });
  doc.text("(Marque con una X los EPPs  a utilizar)", LEFT + halfW + halfW / 2, y + 3, { align: "center" });
  y += 4;

  // Cuerpo - listas
  const riesgosCol1 = [
    "Caida a mismo - distinto nivel", "Caida Objetos", "Contacto sustancias quimicas",
    "Contacto electrico", "incendio - explosion", "Desprendimiento - derrumbe",
    "Ataques de animales", "Exposicion contaminantes biologicos",
    "Posturas Forzadas",
  ];
  const riesgosCol2 = [
    "Iluminacion", "Ruido/vibraciones", "Atrapamientos",
    "Atropellos", "Choques", "Golpes / cortes",
    "Proyecciones", "Radiaciones", "Inseguridad Publica",
  ];
  const eppsList = [
    "Casco", "Barboquejo", "Guantes", "Gafas de Seguridad",
  ];
  const eppsList2 = [
    "Proteccion respiratoria", "Proteccion Auditiva", "Botas de seguridad", "Proteccion para Alturas",
  ];

  const filasMax = 9; // máximo de filas de riesgos
  const filaRH = 4.2;
  const bloqueH = filasMax * filaRH + 8; // + extras

  // Cajas grandes
  doc.rect(LEFT, y, halfW, bloqueH);
  doc.rect(LEFT + halfW, y, halfW, bloqueH);

  // Función helper para casillas con nombre
  const drawCheckRow = (xCell, yCell, label, marked, colW) => {
    const boxSize = 2.8;
    const boxX = xCell + colW - boxSize - 2;
    doc.setFontSize(7.5);
    doc.setFont("helvetica", "normal");
    doc.text(label, xCell + 2, yCell + 3, { maxWidth: colW - boxSize - 6 });
    // Caja chequeable
    doc.rect(boxX, yCell + 0.5, boxSize, boxSize);
    if (marked) {
      doc.setFontSize(8);
      doc.setFont("helvetica", "bold");
      doc.text("✓", boxX + boxSize / 2, yCell + 2.7, { align: "center" });
    }
  };

  // RIESGOS - Columna izquierda dividida en 2 columnas
  const riesgoColW = halfW / 2;
  for (let i = 0; i < filasMax; i++) {
    const yi = y + i * filaRH;
    if (riesgosCol1[i]) {
      drawCheckRow(LEFT, yi, riesgosCol1[i], !!ast.riesgos?.[riesgosCol1[i]], riesgoColW);
    }
    if (riesgosCol2[i]) {
      drawCheckRow(LEFT + riesgoColW, yi, riesgosCol2[i], !!ast.riesgos?.[riesgosCol2[i]], riesgoColW);
    }
  }
  // Otros, cuáles?
  doc.setFontSize(7.5);
  doc.setFont("helvetica", "normal");
  doc.text("Otros, cuales?:", LEFT + 2, y + filasMax * filaRH + 3);
  doc.text(ast.eppsOtros || "", LEFT + 25, y + filasMax * filaRH + 3, { maxWidth: halfW - 27 });

  // EPPs (columna derecha)
  // Texto guía
  doc.setFontSize(7);
  doc.setFont("helvetica", "italic");
  doc.text("Los trabajadores poseen los siguientes elementos de protección personal", LEFT + halfW + 2, y + 3);
  doc.setFont("helvetica", "normal");
  // Dos sub-columnas
  const eppColW = halfW / 2;
  for (let i = 0; i < eppsList.length; i++) {
    const yi = y + 5 + i * filaRH;
    drawCheckRow(LEFT + halfW, yi, eppsList[i], !!ast.epps?.[eppsList[i]], eppColW);
    if (eppsList2[i]) {
      drawCheckRow(LEFT + halfW + eppColW, yi, eppsList2[i], !!ast.epps?.[eppsList2[i]], eppColW);
    }
  }
  doc.text("Otros, cuales? :", LEFT + halfW + 2, y + 5 + eppsList.length * filaRH + 3);

  y += bloqueH + 2;

  // ════════════════════════════════════════════════════════════
  // BLOQUE 6: PASO A PASO DE LA ACTIVIDAD (3 columnas)
  // ════════════════════════════════════════════════════════════
  const colA = FORM_W * 0.35;  // PASO
  const colB = FORM_W * 0.30;  // RIESGO
  const colC = FORM_W * 0.35;  // CONTROL

  // Bandas título
  bandaTitulo(doc, LEFT, y, colA, "PASO A PASO DE LA ACTIVIDAD", C_AZUL, "(Procedimiento)");
  bandaTitulo(doc, LEFT + colA, y, colB, "LISTA DE RIESGOS / PELIGROS", C_AZUL);
  bandaTitulo(doc, LEFT + colA + colB, y, colC, "CONTROLES", C_AZUL);
  y += 8;

  // Filas de paso a paso
  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");
  const pasos = (ast.pasoApaso || []).filter(p => p && (p.actividad || p.riesgo || p.control));
  // Mínimo 12 filas (rellenamos con vacías)
  const minFilas = 12;
  const todasFilas = [...pasos];
  while (todasFilas.length < minFilas) todasFilas.push({ actividad: "", riesgo: "", control: "" });

  todasFilas.forEach(p => {
    const lA = doc.splitTextToSize(p.actividad || "", colA - 4);
    const lR = doc.splitTextToSize(p.riesgo || "", colB - 4);
    const lC = doc.splitTextToSize(p.control || "", colC - 4);
    const maxLn = Math.max(lA.length, lR.length, lC.length, 1);
    const fH = Math.max(7, maxLn * 3.5 + 2);

    if (y + fH > PAGE_H - 20) {
      doc.addPage();
      y = MARGIN_X;
    }

    doc.rect(LEFT, y, colA, fH);
    doc.rect(LEFT + colA, y, colB, fH);
    doc.rect(LEFT + colA + colB, y, colC, fH);

    doc.setFont("helvetica", "bold");
    if (lA.length > 0 && lA[0]) doc.text(lA, LEFT + colA / 2, y + 4, { align: "center", maxWidth: colA - 4 });
    doc.setFont("helvetica", "normal");
    if (lR.length > 0 && lR[0]) doc.text(lR, LEFT + colA + colB / 2, y + 4, { align: "center", maxWidth: colB - 4 });
    doc.setFont("helvetica", "bold");
    if (lC.length > 0 && lC[0]) doc.text(lC, LEFT + colA + colB + colC / 2, y + 4, { align: "center", maxWidth: colC - 4 });

    y += fH;
  });

  y += 2;

  // ════════════════════════════════════════════════════════════
  // OBSERVACIONES
  // ════════════════════════════════════════════════════════════
  if (y + 14 > PAGE_H - 20) { doc.addPage(); y = MARGIN_X; }
  doc.rect(LEFT, y, FORM_W, 10);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("OBSERVACIONES:", LEFT + 2, y + 4);
  doc.setFont("helvetica", "normal");
  doc.text(ast.observaciones || "Ninguna", LEFT + 35, y + 4, { maxWidth: FORM_W - 38 });
  y += 12;

  // ════════════════════════════════════════════════════════════
  // EQUIPO QUE ELABORÓ EL ATS
  // ════════════════════════════════════════════════════════════
  if (y + 30 > PAGE_H - 20) { doc.addPage(); y = MARGIN_X; }
  bandaTitulo(doc, LEFT, y, FORM_W, "EQUIPO QUE ELABORO EL ATS:", C_AZUL);
  y += 7;

  const filaFirmaH = 7;
  const colNL = 35;  // "NOMBRE Y APELLIDOS DE INSPECTORES:"
  const colNombre = 65;
  const colCC = 10, colCCval = 25, colFirma = 10, colFirmaVal = FORM_W - colNL - colNombre - colCC - colCCval - colFirma;

  // Fila inspector principal
  const filasInsp = [
    [proyecto.inspector || "", proyecto.matricula || "", proyecto.firma],
    ["N/A", "", null],
    ["N/A", "", null],
  ];

  doc.setFontSize(8);
  filasInsp.forEach((fila, idx) => {
    let xCol = LEFT;
    // Etiqueta solo en primera fila
    doc.setFont("helvetica", "bold");
    if (idx === 0) {
      doc.text("NOMBRE Y", xCol + 2, y + 3);
      doc.text("APELLIDOS DE", xCol + 2, y + 6);
      doc.text("INPECTORES:", xCol + 2, y + 9);
    }
    xCol += colNL;

    // Línea de nombre
    doc.line(xCol, y + filaFirmaH, xCol + colNombre, y + filaFirmaH);
    doc.setFont("helvetica", "normal");
    doc.text(fila[0], xCol + colNombre / 2, y + 5, { align: "center" });
    xCol += colNombre;

    // C.C.
    doc.setFont("helvetica", "bold");
    doc.text("C.C.", xCol + 2, y + 5);
    xCol += colCC;
    doc.line(xCol, y + filaFirmaH, xCol + colCCval, y + filaFirmaH);
    doc.setFont("helvetica", "bold");
    doc.text(fila[1], xCol + colCCval / 2, y + 5, { align: "center" });
    xCol += colCCval;

    // FIRMA
    doc.text("FIRMA:", xCol + 2, y + 5);
    xCol += colFirma;
    doc.line(xCol, y + filaFirmaH, xCol + colFirmaVal, y + filaFirmaH);
    // Si hay firma, intentar dibujarla
    if (fila[2] && typeof fila[2] === "string" && fila[2].startsWith("data:image")) {
      try {
        doc.addImage(fila[2], "PNG", xCol + 1, y - 2, Math.min(colFirmaVal - 2, 30), filaFirmaH + 1);
      } catch {}
    }

    y += filaFirmaH + 2;
  });

  y += 4;

  // ════════════════════════════════════════════════════════════
  // DIVULGADO A
  // ════════════════════════════════════════════════════════════
  if (y + 20 > PAGE_H - 20) { doc.addPage(); y = MARGIN_X; }
  bandaTitulo(doc, LEFT, y, FORM_W, "DIVULGADO A:", C_AZUL);
  y += 9;

  // 3 filas de "NOMBRE Y APELLIDOS"
  for (let idx = 0; idx < 3; idx++) {
    let xCol = LEFT;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    if (idx === 0) {
      doc.text("NOMBRE Y", xCol + 2, y + 3);
      doc.text("APELLIDOS:", xCol + 2, y + 6);
    }
    xCol += colNL;
    doc.line(xCol, y + filaFirmaH, xCol + colNombre, y + filaFirmaH);
    xCol += colNombre;
    doc.text("C.C.", xCol + 2, y + 5);
    xCol += colCC;
    doc.line(xCol, y + filaFirmaH, xCol + colCCval, y + filaFirmaH);
    xCol += colCCval;
    doc.text("FIRMA:", xCol + 2, y + 5);
    xCol += colFirma;
    doc.line(xCol, y + filaFirmaH, xCol + colFirmaVal, y + filaFirmaH);
    y += filaFirmaH + 2;
  }

  return doc;
}

// ── Helpers PDF ─────────────────────────────────────────────────
function bandaTitulo(doc, x, y, w, text, color, sub) {
  doc.setFillColor(color[0], color[1], color[2]);
  doc.rect(x, y, w, 5, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text(text, x + w / 2, y + 3.4, { align: "center" });
  if (sub) {
    doc.setFontSize(7);
    doc.setFont("helvetica", "italic");
    doc.text(sub, x + w / 2, y + 7, { align: "center" });
  }
  doc.setTextColor(0, 0, 0);
}

function filaSimple(doc, x, y, w, h, label, labelW, valor, gris) {
  // Fondo gris en label
  if (gris) {
    doc.setFillColor(gris[0], gris[1], gris[2]);
    doc.rect(x, y, labelW, h, "F");
  }
  doc.rect(x, y, w, h);
  doc.line(x + labelW, y, x + labelW, y + h);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text(label, x + 2, y + 4);
  doc.setFont("helvetica", "normal");
  doc.text(valor || "", x + labelW + 2, y + 4);
}

function filaDoble(doc, x, y, w, h, l1, lw1, v1, l2, lw2, v2, midX, gris) {
  doc.rect(x, y, w, h);
  // Línea entre las dos mitades (no visible si midX está bien)
  if (gris) {
    doc.setFillColor(gris[0], gris[1], gris[2]);
    doc.rect(x, y, lw1, h, "F");
    doc.rect(midX, y, lw2, h, "F");
  }
  doc.line(x + lw1, y, x + lw1, y + h);
  doc.line(midX, y, midX, y + h);
  doc.line(midX + lw2, y, midX + lw2, y + h);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text(l1, x + 2, y + 4);
  doc.text(l2, midX + 2, y + 4);
  doc.setFont("helvetica", "normal");
  doc.text(v1 || "", x + lw1 + 2, y + 4);
  doc.text(v2 || "", midX + lw2 + 2, y + 4);
}

function truncar(t, max) {
  if (!t) return "";
  return String(t).length > max ? String(t).slice(0, max - 1) + "…" : String(t);
}

function formatearFechaShort(f) {
  if (!f) return "";
  return String(f);
}

// ═══════════════════════════════════════════════════════════════
// PDF VERIFICACIÓN RETILAP — F-OI-06-07 · Formato oficial ASIK
// ═══════════════════════════════════════════════════════════════
function generarPDFRetilap(proyecto, retilap) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  // Layout
  const PAGE_W = 210;
  const PAGE_H = 297;
  const MARGIN_X = 10;
  const LEFT = MARGIN_X;
  const RIGHT = PAGE_W - MARGIN_X;
  const FORM_W = RIGHT - LEFT;     // 190 mm

  // Anchos de columnas de la tabla (proporciones tomadas del original)
  const COL_ITEM    = 14;
  const COL_ACTIV   = 86;
  const COL_REF     = 26;
  const COL_OBS     = 30;
  const COL_SI      = 11;
  const COL_NO      = 10;
  const COL_NA      = FORM_W - (COL_ITEM + COL_ACTIV + COL_REF + COL_OBS + COL_SI + COL_NO);

  // Colores
  const C_GRIS_HEAD = [220, 220, 220];

  doc.setFont("helvetica", "normal");
  doc.setLineWidth(0.2);
  doc.setDrawColor(0, 0, 0);

  let y = MARGIN_X;

  // ════════════════════════════════════════════════════════════
  // ENCABEZADO (Logo | Título | Caja Código)
  // ════════════════════════════════════════════════════════════
  const HEADER_H = 18;
  const LOGO_W = 50;
  const TITULO_W = 90;
  const CODIGO_W = FORM_W - LOGO_W - TITULO_W;

  doc.rect(LEFT, y, FORM_W, HEADER_H);
  doc.line(LEFT + LOGO_W, y, LEFT + LOGO_W, y + HEADER_H);
  doc.line(LEFT + LOGO_W + TITULO_W, y, LEFT + LOGO_W + TITULO_W, y + HEADER_H);

  // Logo
  try {
    if (typeof LOGO_ASIK === "string" && LOGO_ASIK.startsWith("data:")) {
      const logoH = 12;
      const logoW = (logoH * 198) / 82;
      const logoX = LEFT + (LOGO_W - logoW) / 2;
      const logoY = y + (HEADER_H - logoH) / 2;
      doc.addImage(LOGO_ASIK, "JPEG", logoX, logoY, logoW, logoH);
    } else { throw new Error("logo"); }
  } catch (e) {
    doc.setFontSize(14); doc.setFont("helvetica", "bold");
    doc.setTextColor(204, 0, 0);
    doc.text("ASIK", LEFT + LOGO_W / 2, y + HEADER_H / 2 + 1, { align: "center" });
    doc.setTextColor(0, 0, 0);
  }

  // Título
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 0, 0);
  doc.text("VERIFICACIÓN EN CAMPO RETILAP", LEFT + LOGO_W + TITULO_W / 2, y + HEADER_H / 2 + 1, { align: "center" });

  // Caja código (4 filas)
  const cxLeft = LEFT + LOGO_W + TITULO_W;
  const labelW = 14;
  doc.setFontSize(8);
  for (let i = 1; i < 4; i++) {
    doc.line(cxLeft, y + (HEADER_H / 4) * i, cxLeft + CODIGO_W, y + (HEADER_H / 4) * i);
  }
  doc.line(cxLeft + labelW, y, cxLeft + labelW, y + HEADER_H);

  const filasCodigo = [
    ["Codigo",  "F-OI-06-07"],
    ["Versión", "1"],
    ["Fecha",   "2021-03-16"],
    ["Pagina",  "1 de 1"],
  ];
  const filaH = HEADER_H / 4;
  filasCodigo.forEach(([k, v], i) => {
    const yLine = y + filaH * i + filaH / 2 + 1;
    doc.setFont("helvetica", "bold");
    doc.text(k, cxLeft + 1, yLine);
    doc.setFont("helvetica", "normal");
    doc.text(v, cxLeft + labelW + 1, yLine);
  });

  y += HEADER_H;

  // ════════════════════════════════════════════════════════════
  // BLOQUE: Cliente / Fecha
  // ════════════════════════════════════════════════════════════
  const lblW = 30;
  const fechaLblW = 22;
  // Fila Cliente
  doc.rect(LEFT, y, FORM_W, 6);
  doc.setFillColor(C_GRIS_HEAD[0], C_GRIS_HEAD[1], C_GRIS_HEAD[2]);
  doc.rect(LEFT, y, lblW, 6, "F");
  doc.rect(LEFT, y, lblW, 6);
  doc.line(LEFT + lblW, y, LEFT + lblW, y + 6);
  // Caja fecha (a la derecha)
  const fechaX = LEFT + FORM_W - 60;
  doc.line(fechaX, y, fechaX, y + 6);
  doc.setFillColor(C_GRIS_HEAD[0], C_GRIS_HEAD[1], C_GRIS_HEAD[2]);
  // No relleno la sub etiqueta de fecha porque va junto al valor

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("Cliente:", LEFT + 2, y + 4);
  doc.setFont("helvetica", "normal");
  doc.text(truncar(proyecto.cliente, 60), LEFT + lblW + 2, y + 4);

  doc.setFont("helvetica", "bold");
  doc.text(`Fecha:  ${formatearFechaShort(proyecto.fecha) || ""}`, fechaX + 2, y + 4);
  y += 6;

  // Fila Nombre Instalación
  doc.rect(LEFT, y, FORM_W, 8);
  doc.setFillColor(C_GRIS_HEAD[0], C_GRIS_HEAD[1], C_GRIS_HEAD[2]);
  doc.rect(LEFT, y, 50, 8, "F");
  doc.rect(LEFT, y, 50, 8);
  doc.line(LEFT + 50, y, LEFT + 50, y + 8);
  doc.line(fechaX, y, fechaX, y + 8);

  doc.setFont("helvetica", "bold");
  doc.text("Nombre de la Instalación:", LEFT + 2, y + 5);
  doc.setFont("helvetica", "normal");
  const nomLines = doc.splitTextToSize(truncar(proyecto.nombre, 100), fechaX - (LEFT + 50) - 4);
  doc.text(nomLines.slice(0, 2), LEFT + 52, y + 4);

  doc.setFont("helvetica", "bold");
  doc.text(proyecto.hora || "", fechaX + 2, y + 5);
  y += 8 + 2;

  // ════════════════════════════════════════════════════════════
  // TABLA PRINCIPAL — Encabezado
  // ════════════════════════════════════════════════════════════
  // Encabezados con dos filas: la primera con CONFORME (combinada SI/NO/NA)
  const hHead1 = 6;
  const hHead2 = 6;
  let xCol = LEFT;
  const xConforme = LEFT + COL_ITEM + COL_ACTIV + COL_REF + COL_OBS;

  // Fila 1 del header
  doc.setFillColor(C_GRIS_HEAD[0], C_GRIS_HEAD[1], C_GRIS_HEAD[2]);
  doc.rect(LEFT, y, COL_ITEM, hHead1 + hHead2, "FD");
  doc.rect(LEFT + COL_ITEM, y, COL_ACTIV, hHead1 + hHead2, "FD");
  doc.rect(LEFT + COL_ITEM + COL_ACTIV, y, COL_REF, hHead1 + hHead2, "FD");
  doc.rect(LEFT + COL_ITEM + COL_ACTIV + COL_REF, y, COL_OBS, hHead1 + hHead2, "FD");
  // CONFORME (caja completa con subdivisiones)
  doc.rect(xConforme, y, COL_SI + COL_NO + COL_NA, hHead1, "FD");
  doc.rect(xConforme, y + hHead1, COL_SI, hHead2, "FD");
  doc.rect(xConforme + COL_SI, y + hHead1, COL_NO, hHead2, "FD");
  doc.rect(xConforme + COL_SI + COL_NO, y + hHead1, COL_NA, hHead2, "FD");

  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 0, 0);
  doc.text("ITEM", LEFT + COL_ITEM / 2, y + hHead1 + 1.5, { align: "center" });
  doc.text("ACTIVIDAD DE LA VERIFICACION", LEFT + COL_ITEM + COL_ACTIV / 2, y + hHead1 + 1.5, { align: "center" });
  doc.text("Referencia Retilap", LEFT + COL_ITEM + COL_ACTIV + COL_REF / 2, y + hHead1 + 1.5, { align: "center" });
  doc.text("OBSERVACIONES", LEFT + COL_ITEM + COL_ACTIV + COL_REF + COL_OBS / 2, y + hHead1 + 1.5, { align: "center" });
  doc.text("CONFORME", xConforme + (COL_SI + COL_NO + COL_NA) / 2, y + hHead1 / 2 + 1, { align: "center" });
  doc.setFontSize(7.5);
  doc.text("SI", xConforme + COL_SI / 2, y + hHead1 + hHead2 / 2 + 1, { align: "center" });
  doc.text("NO", xConforme + COL_SI + COL_NO / 2, y + hHead1 + hHead2 / 2 + 1, { align: "center" });
  doc.text("No Aplica", xConforme + COL_SI + COL_NO + COL_NA / 2, y + hHead1 + hHead2 / 2 + 1, { align: "center" });

  y += hHead1 + hHead2;

  // ════════════════════════════════════════════════════════════
  // FILAS DE LA TABLA — Bloque 1: Items 1-18
  // ════════════════════════════════════════════════════════════
  const dibujarFila = (it, v) => {
    doc.setFontSize(7.5);
    doc.setFont("helvetica", "normal");
    const lText = doc.splitTextToSize(it.texto, COL_ACTIV - 4);
    const lObs  = doc.splitTextToSize(v.obs || "", COL_OBS - 4);
    const maxLn = Math.max(lText.length, lObs.length, 1);
    const fH = Math.max(7, maxLn * 3.2 + 2);

    // Si no cabe, nueva página
    if (y + fH > PAGE_H - 30) {
      doc.addPage();
      y = MARGIN_X;
      // Re-dibujar header de columnas en nueva página
      dibujarHeaderTabla();
    }

    // Bordes de las celdas
    doc.rect(LEFT, y, COL_ITEM, fH);
    doc.rect(LEFT + COL_ITEM, y, COL_ACTIV, fH);
    doc.rect(LEFT + COL_ITEM + COL_ACTIV, y, COL_REF, fH);
    doc.rect(LEFT + COL_ITEM + COL_ACTIV + COL_REF, y, COL_OBS, fH);
    doc.rect(xConforme, y, COL_SI, fH);
    doc.rect(xConforme + COL_SI, y, COL_NO, fH);
    doc.rect(xConforme + COL_SI + COL_NO, y, COL_NA, fH);

    // Contenido
    doc.setFont("helvetica", "normal");
    doc.text(String(it.n), LEFT + COL_ITEM / 2, y + fH / 2 + 1, { align: "center" });
    doc.text(lText, LEFT + COL_ITEM + 2, y + 3.5);
    doc.setFont("helvetica", "bold");
    doc.text(it.ref, LEFT + COL_ITEM + COL_ACTIV + COL_REF / 2, y + fH / 2 + 1, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.text(lObs, LEFT + COL_ITEM + COL_ACTIV + COL_REF + 2, y + 3.5);

    // Marcas SI / NO / NA
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    if (v.conforme === "SI") doc.text("X", xConforme + COL_SI / 2, y + fH / 2 + 1.5, { align: "center" });
    if (v.conforme === "NO") doc.text("X", xConforme + COL_SI + COL_NO / 2, y + fH / 2 + 1.5, { align: "center" });
    if (v.conforme === "NA") doc.text("X", xConforme + COL_SI + COL_NO + COL_NA / 2, y + fH / 2 + 1.5, { align: "center" });

    y += fH;
  };

  const dibujarHeaderTabla = () => {
    // Re-render encabezado en nueva página
    doc.setFillColor(C_GRIS_HEAD[0], C_GRIS_HEAD[1], C_GRIS_HEAD[2]);
    doc.rect(LEFT, y, COL_ITEM, hHead1 + hHead2, "FD");
    doc.rect(LEFT + COL_ITEM, y, COL_ACTIV, hHead1 + hHead2, "FD");
    doc.rect(LEFT + COL_ITEM + COL_ACTIV, y, COL_REF, hHead1 + hHead2, "FD");
    doc.rect(LEFT + COL_ITEM + COL_ACTIV + COL_REF, y, COL_OBS, hHead1 + hHead2, "FD");
    doc.rect(xConforme, y, COL_SI + COL_NO + COL_NA, hHead1, "FD");
    doc.rect(xConforme, y + hHead1, COL_SI, hHead2, "FD");
    doc.rect(xConforme + COL_SI, y + hHead1, COL_NO, hHead2, "FD");
    doc.rect(xConforme + COL_SI + COL_NO, y + hHead1, COL_NA, hHead2, "FD");
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.text("ITEM", LEFT + COL_ITEM / 2, y + hHead1 + 1.5, { align: "center" });
    doc.text("ACTIVIDAD DE LA VERIFICACION", LEFT + COL_ITEM + COL_ACTIV / 2, y + hHead1 + 1.5, { align: "center" });
    doc.text("Referencia Retilap", LEFT + COL_ITEM + COL_ACTIV + COL_REF / 2, y + hHead1 + 1.5, { align: "center" });
    doc.text("OBSERVACIONES", LEFT + COL_ITEM + COL_ACTIV + COL_REF + COL_OBS / 2, y + hHead1 + 1.5, { align: "center" });
    doc.text("CONFORME", xConforme + (COL_SI + COL_NO + COL_NA) / 2, y + hHead1 / 2 + 1, { align: "center" });
    doc.setFontSize(7.5);
    doc.text("SI", xConforme + COL_SI / 2, y + hHead1 + hHead2 / 2 + 1, { align: "center" });
    doc.text("NO", xConforme + COL_SI + COL_NO / 2, y + hHead1 + hHead2 / 2 + 1, { align: "center" });
    doc.text("No Aplica", xConforme + COL_SI + COL_NO + COL_NA / 2, y + hHead1 + hHead2 / 2 + 1, { align: "center" });
    y += hHead1 + hHead2;
  };

  // Banda secundaria (separador "MEDICIONES GENERALES" o "CUMPLIMIENTO...")
  const bandaSec = (texto) => {
    if (y + 7 > PAGE_H - 30) { doc.addPage(); y = MARGIN_X; dibujarHeaderTabla(); }
    doc.setFillColor(C_GRIS_HEAD[0], C_GRIS_HEAD[1], C_GRIS_HEAD[2]);
    doc.rect(LEFT, y, FORM_W, 6, "FD");
    doc.setFontSize(8.5);
    doc.setFont("helvetica", "bold");
    doc.text(texto, LEFT + FORM_W / 2, y + 4, { align: "center" });
    y += 6;
  };

  const items = retilap?.items || {};
  CHECKLIST_RETILAP.forEach(it => {
    dibujarFila(it, items[it.n] || {});
  });

  bandaSec("MEDICIONES GENERALES");
  CHECKLIST_MEDICIONES.forEach(it => {
    dibujarFila(it, items[it.n] || {});
  });

  bandaSec("CUMPLIMIENTO DE LOS VALORES OFRECIDOS EN EL DISEÑO SI ES POSIBLE");
  CHECKLIST_DISENO.forEach(it => {
    dibujarFila(it, items[it.n] || {});
  });

  // ════════════════════════════════════════════════════════════
  // OBSERVACIONES GENERALES
  // ════════════════════════════════════════════════════════════
  if (y + 22 > PAGE_H - 30) { doc.addPage(); y = MARGIN_X; }
  doc.rect(LEFT, y, FORM_W, 6);
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.text("Observaciones generales", LEFT + 2, y + 4);
  y += 6;

  // 3 líneas de observaciones (altura ~16mm)
  const obsH = 16;
  doc.rect(LEFT, y, FORM_W, obsH);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  const obsLines = doc.splitTextToSize(retilap?.observacionesGenerales || "", FORM_W - 4);
  doc.text(obsLines.slice(0, 4), LEFT + 2, y + 4);
  y += obsH + 2;

  // ════════════════════════════════════════════════════════════
  // INSPECTOR / FIRMA
  // ════════════════════════════════════════════════════════════
  if (y + 18 > PAGE_H - 15) { doc.addPage(); y = MARGIN_X; }
  const firmaH = 16;
  const colInsp = FORM_W * 0.55;
  const colFirma = FORM_W - colInsp;

  doc.rect(LEFT, y, colInsp, firmaH);
  doc.rect(LEFT + colInsp, y, colFirma, firmaH);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text(`Inspector: ${proyecto.inspector || ""}`, LEFT + 2, y + 5);
  doc.text(`Matricula profesional: ${proyecto.matricula || ""}`, LEFT + 2, y + 11);

  doc.text("Firma:", LEFT + colInsp + 2, y + 5);
  if (proyecto.firma && typeof proyecto.firma === "string" && proyecto.firma.startsWith("data:image")) {
    try {
      doc.addImage(proyecto.firma, "PNG", LEFT + colInsp + 18, y + 1, 50, firmaH - 2);
    } catch {}
  }

  return doc;
}

// ═══════════════════════════════════════════════════════════════
// PDF MEDICIONES — F-OI-07-02 · Formato oficial ASIK
// 3 plantillas: AP (9 puntos), Escenario Exterior, Malla
// Una hoja por cada área medida
// ═══════════════════════════════════════════════════════════════
function generarPDFMediciones(proyecto, areas) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  // Defensivo
  const areasSafe = (areas || []).map(a => ({
    ...a,
    readings: Array.isArray(a?.readings) ? a.readings : [],
  }));

  if (areasSafe.length === 0) {
    // Documento vacío con solo encabezado
    dibujarHojaMediciones(doc, proyecto, 1, 1);
    doc.setFontSize(11);
    doc.text("(Sin áreas medidas)", 105, 100, { align: "center" });
    return doc;
  }

  const total = areasSafe.length;

  areasSafe.forEach((area, idx) => {
    if (idx > 0) doc.addPage();
    dibujarHojaMediciones(doc, proyecto, idx + 1, total);

    // Según tipo de área usar plantilla correcta
    if (area.tipo === "AP") {
      dibujarHojaAP(doc, area, proyecto);
    } else if (area.tipo === "DEP" || area.tipo === "PARQUE") {
      dibujarHojaEscenario(doc, area, proyecto);
    } else if (area.tipo === "MALLA") {
      dibujarHojaMalla(doc, area, proyecto);
    }
  });

  return doc;
}

// ── Encabezado común a todas las hojas del F-OI-07-02 ──────────
function dibujarHojaMediciones(doc, proyecto, hojaActual, hojaTotal) {
  const PAGE_W = 210;
  const MARGIN = 10;
  const LEFT = MARGIN;
  const FORM_W = PAGE_W - 2 * MARGIN;

  let y = MARGIN;
  const HEADER_H = 18;
  const LOGO_W = 40;
  const TITULO_W = 95;
  const CODIGO_W = FORM_W - LOGO_W - TITULO_W;

  // Encabezado caja
  doc.setLineWidth(0.2);
  doc.setDrawColor(0, 0, 0);
  doc.rect(LEFT, y, FORM_W, HEADER_H);
  doc.line(LEFT + LOGO_W, y, LEFT + LOGO_W, y + HEADER_H);
  doc.line(LEFT + LOGO_W + TITULO_W, y, LEFT + LOGO_W + TITULO_W, y + HEADER_H);

  // Logo
  try {
    if (typeof LOGO_ASIK === "string" && LOGO_ASIK.startsWith("data:")) {
      const logoH = 12;
      const logoW = (logoH * 198) / 82;
      const logoX = LEFT + (LOGO_W - logoW) / 2;
      const logoY = y + (HEADER_H - logoH) / 2;
      doc.addImage(LOGO_ASIK, "JPEG", logoX, logoY, logoW, logoH);
    } else { throw new Error("logo"); }
  } catch (e) {
    doc.setFontSize(12); doc.setFont("helvetica", "bold");
    doc.setTextColor(204, 0, 0);
    doc.text("ASIK", LEFT + LOGO_W / 2, y + HEADER_H / 2 + 1, { align: "center" });
    doc.setTextColor(0, 0, 0);
  }

  // Título
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 0, 0);
  doc.text("MEDIDA DE NIVELES DE ILUMINANCIA", LEFT + LOGO_W + TITULO_W / 2, y + HEADER_H / 2 + 1, { align: "center" });

  // Caja código
  const cxLeft = LEFT + LOGO_W + TITULO_W;
  const labelW = 16;
  doc.setFontSize(8);
  for (let i = 1; i < 4; i++) {
    doc.line(cxLeft, y + (HEADER_H / 4) * i, cxLeft + CODIGO_W, y + (HEADER_H / 4) * i);
  }
  doc.line(cxLeft + labelW, y, cxLeft + labelW, y + HEADER_H);

  const filasCodigo = [
    ["Código:",  "F-OI-07-02"],
    ["Versión:", "3"],
    ["Fecha :",  "Sep de 2016"],
    ["Página:",  `${hojaActual} de ${hojaTotal}`],
  ];
  const filaH = HEADER_H / 4;
  filasCodigo.forEach(([k, v], i) => {
    const yLine = y + filaH * i + filaH / 2 + 1;
    doc.setFont("helvetica", "bold");
    doc.text(k, cxLeft + 1, yLine);
    doc.setFont("helvetica", "normal");
    doc.text(v, cxLeft + labelW + 1, yLine);
  });

  y += HEADER_H;

  // Filas FECHA / Nombre / Hora + HOJA
  const labelColW = 50;
  doc.setFontSize(9);

  // FECHA
  doc.rect(LEFT, y, FORM_W, 6);
  doc.line(LEFT + labelColW, y, LEFT + labelColW, y + 6);
  doc.setFont("helvetica", "bold");
  doc.text("FECHA:", LEFT + 2, y + 4);
  doc.setFont("helvetica", "normal");
  doc.text(proyecto.fecha || "", LEFT + labelColW + 2, y + 4);
  y += 6;

  // Nombre Instalación
  doc.rect(LEFT, y, FORM_W, 6);
  doc.line(LEFT + labelColW, y, LEFT + labelColW, y + 6);
  doc.setFont("helvetica", "bold");
  doc.text("Nombre de la Instalación:", LEFT + 2, y + 4);
  doc.setFont("helvetica", "normal");
  doc.text(truncar(proyecto.nombre, 90), LEFT + labelColW + 2, y + 4);
  y += 6;

  // Hora + HOJA
  const hojaX = LEFT + FORM_W - 50;
  doc.rect(LEFT, y, FORM_W, 6);
  doc.line(LEFT + labelColW, y, LEFT + labelColW, y + 6);
  doc.line(hojaX, y, hojaX, y + 6);
  doc.setFont("helvetica", "bold");
  doc.text("Hora:", LEFT + 2, y + 4);
  doc.setFont("helvetica", "normal");
  doc.text(proyecto.hora || "", LEFT + labelColW + 2, y + 4);
  doc.setFont("helvetica", "bold");
  doc.text(`HOJA ${hojaActual} DE ${hojaTotal}`, hojaX + 2, y + 4);
  y += 6;
  doc.rect(LEFT, y, FORM_W, 4);  // Fila separadora vacía
  y += 4 + 2;

  return y;
}

// ── HOJA AP — MÉTODO DE LOS NUEVE PUNTOS ──────────────────────
function dibujarHojaAP(doc, area, proyecto) {
  const PAGE_W = 210;
  const MARGIN = 10;
  const LEFT = MARGIN;
  const FORM_W = PAGE_W - 2 * MARGIN;

  let y = 50;  // Después del header común

  // Título sección
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("MÉTODO DE LOS NUEVE PUNTOS", PAGE_W / 2, y, { align: "center" });
  y += 6;

  doc.setFontSize(8.5);
  doc.setFont("helvetica", "normal");

  // Helper de fila simple a todo el ancho
  const filaFull = (label, valor, h = 6) => {
    doc.rect(LEFT, y, FORM_W, h);
    doc.line(LEFT + 95, y, LEFT + 95, y + h);
    doc.setFont("helvetica", "bold");
    doc.text(label, LEFT + 2, y + 4);
    doc.setFont("helvetica", "normal");
    doc.text(truncar(valor || "", 70), LEFT + 97, y + 4);
    y += h;
  };

  // Helper de fila doble (izq | der)
  const filaDosCol = (l1, v1, l2, v2, h = 6) => {
    doc.rect(LEFT, y, FORM_W, h);
    const halfW = FORM_W / 2;
    const labelLeft = 50;
    const labelRight = halfW + 50;
    doc.line(LEFT + labelLeft, y, LEFT + labelLeft, y + h);
    doc.line(LEFT + halfW, y, LEFT + halfW, y + h);
    doc.line(LEFT + labelRight, y, LEFT + labelRight, y + h);

    doc.setFont("helvetica", "bold");
    doc.text(l1, LEFT + 2, y + 4, { maxWidth: labelLeft - 3 });
    doc.text(l2, LEFT + halfW + 2, y + 4, { maxWidth: 50 - 3 });
    doc.setFont("helvetica", "normal");
    doc.text(truncar(v1 || "", 25), LEFT + labelLeft + 2, y + 4);
    doc.text(truncar(v2 || "", 25), LEFT + labelRight + 2, y + 4);
    y += h;
  };

  filaFull("TRAMO DE VIA QUE TIENE CONDICIONES UNIFORMES AL SITIO DE MEDIDA", area.tramo);
  filaFull("LUXÓMETRO (Marca -referencia – Nº serie)", `${proyecto.luxometro || ""} ${proyecto.luxSerial ? "S/N: " + proyecto.luxSerial : ""}`);
  filaFull("CONDICIONES ATMOSFÉRICAS DE LA NOCHE", area.condicionesAtm);

  filaDosCol("LUMINARIA (Tipo-referencia-marca)", area.tipoLuminaria, "BOMBILLA (Potencia- fuente)", `${area.bombillaPotencia || ""}W ${area.bombillaFuente || ""}`);
  filaDosCol("TIPO DE APOYO (Poste - longitud)", `${area.tipoApoyo || ""} ${area.longApoyo ? area.longApoyo + "m" : ""}`, "AVANCE LUMINARIA SOBRE CALZADA – A2 (m)", area.avance);
  filaDosCol("ANCHO DE CALZADA – W (m)", area.ancho, "ALTURA DE MONTAJE LUMINARIA –H (m)", area.altura);

  // Fila SEPARADOR especial
  doc.rect(LEFT, y, FORM_W, 6);
  const sepLabelW = 30, sepSiW = 12, sepNoW = 12, sepNumLabelW = 36, sepNumW = FORM_W / 2 - sepLabelW - sepSiW - sepNoW - sepNumLabelW;
  let xS = LEFT;
  doc.line(xS + sepLabelW, y, xS + sepLabelW, y + 6);
  doc.line(xS + sepLabelW + sepSiW, y, xS + sepLabelW + sepSiW, y + 6);
  doc.line(xS + sepLabelW + sepSiW + sepNoW, y, xS + sepLabelW + sepSiW + sepNoW, y + 6);
  doc.line(xS + sepLabelW + sepSiW + sepNoW + sepNumLabelW, y, xS + sepLabelW + sepSiW + sepNoW + sepNumLabelW, y + 6);
  doc.line(LEFT + FORM_W / 2, y, LEFT + FORM_W / 2, y + 6);
  doc.setFont("helvetica", "bold");
  doc.text("SEPARADOR", LEFT + 2, y + 4);
  doc.text("SI", LEFT + sepLabelW + sepSiW / 2, y + 4, { align: "center" });
  doc.text("NO", LEFT + sepLabelW + sepSiW + sepNoW / 2, y + 4, { align: "center" });
  doc.text("Nº SEPARADORES", LEFT + sepLabelW + sepSiW + sepNoW + 2, y + 4);
  if (area.separador === true) doc.text("X", LEFT + sepLabelW + sepSiW / 2, y + 4.5, { align: "center" });
  if (area.separador === false) doc.text("X", LEFT + sepLabelW + sepSiW + sepNoW / 2, y + 4.5, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.text(area.nSeparadores || "", LEFT + sepLabelW + sepSiW + sepNoW + sepNumLabelW + 2, y + 4);
  // Lado derecho: ALTURA H (continuación si es necesario)
  doc.setFont("helvetica", "bold");
  doc.text("(continúa fila anterior)", LEFT + FORM_W / 2 + 2, y + 4);
  y += 6;

  filaDosCol("DISPOSICIÓN DE LAS LUMINARIAS", area.disposicion, "TENSIÓN NOMINAL DE LA LUMINARIA", area.tensionLum);
  filaDosCol("INTERDISTANCIA ENTRE LUMINARIAS –S (m)", area.interdistancia, "DISTANCIA POSTE A BORDE CALZADA –A1 (m)", area.distPosteCalzada);
  filaDosCol("ÁNGULO DE INCLINACIÓN DE LA LUMINARIA", area.angulo, "TENSIÓN MEDIDA EN LA RED", proyecto.tensionRed);

  // Fila ¿Conjunto óptico sucio?
  doc.rect(LEFT, y, FORM_W, 6);
  doc.line(LEFT + FORM_W - 30, y, LEFT + FORM_W - 30, y + 6);
  doc.setFont("helvetica", "bold");
  doc.text("¿EL CONJUNTO ÓPTICO DE LAS LUMINARIAS ESTÁ SUCIO POR LA POLUCIÓN?", LEFT + 2, y + 4);
  doc.setFont("helvetica", "normal");
  doc.text(area.suciedad ? "SI" : "NO", LEFT + FORM_W - 15, y + 4, { align: "center" });
  y += 6 + 2;

  // ── Tabla de PUNTOS (3 filas × columnas 1, 4, 7 + Observaciones) ─
  // El formato oficial muestra esto: la columna izquierda es el N° fila (1, 2, 3),
  // y las columnas son los puntos 1, 4, 7 (P1-P3 = fila 1; P4-P6 = fila 2; P7-P9 = fila 3)
  doc.setFontSize(9);
  const colNumW = 35;
  const colP1W = 18, colP4W = 18, colP7W = 18;
  const colObsW = FORM_W - colNumW - colP1W - colP4W - colP7W;

  // Header
  doc.setFillColor(220, 220, 220);
  doc.rect(LEFT, y, colNumW, 6, "FD");
  doc.rect(LEFT + colNumW, y, colP1W, 6, "FD");
  doc.rect(LEFT + colNumW + colP1W, y, colP4W, 6, "FD");
  doc.rect(LEFT + colNumW + colP1W + colP4W, y, colP7W, 6, "FD");
  doc.rect(LEFT + colNumW + colP1W + colP4W + colP7W, y, colObsW, 6, "FD");
  doc.setFont("helvetica", "bold");
  doc.text("PUNTOS", LEFT + colNumW / 2, y + 4, { align: "center" });
  doc.text("1", LEFT + colNumW + colP1W / 2, y + 4, { align: "center" });
  doc.text("4", LEFT + colNumW + colP1W + colP4W / 2, y + 4, { align: "center" });
  doc.text("7", LEFT + colNumW + colP1W + colP4W + colP7W / 2, y + 4, { align: "center" });
  doc.text("OBSERVACIONES", LEFT + colNumW + colP1W + colP4W + colP7W + colObsW / 2, y + 4, { align: "center" });
  y += 6;

  // 3 filas de datos: fila 1 → P1,P4,P7; fila 2 → P2,P5,P8; fila 3 → P3,P6,P9
  // Mapeo: el formato oficial usa orientación distinta a la app
  // App: P1 P2 P3 / P4 P5 P6 / P7 P8 P9 (filas)
  // Formato: filas son los 3 puntos consecutivos en cada poste
  // Adaptamos: filas oficiales 1/2/3 → P1/P2/P3 col 1, P4/P5/P6 col 2, P7/P8/P9 col 3

  const getPos = (pos) => {
    const r = (area.readings || []).find(x => x.pos === pos);
    return r ? (r.lux !== "" ? r.lux : "") : "";
  };

  for (let f = 1; f <= 3; f++) {
    doc.rect(LEFT, y, colNumW, 6);
    doc.rect(LEFT + colNumW, y, colP1W, 6);
    doc.rect(LEFT + colNumW + colP1W, y, colP4W, 6);
    doc.rect(LEFT + colNumW + colP1W + colP4W, y, colP7W, 6);
    doc.rect(LEFT + colNumW + colP1W + colP4W + colP7W, y, colObsW, 6);
    doc.setFont("helvetica", "bold");
    doc.text(String(f), LEFT + colNumW / 2, y + 4, { align: "center" });
    doc.setFont("helvetica", "normal");
    // Fila 1 → P1, P4, P7. Fila 2 → P2, P5, P8. Fila 3 → P3, P6, P9.
    const p1 = getPos(`P${f}`);
    const p4 = getPos(`P${f + 3}`);
    const p7 = getPos(`P${f + 6}`);
    if (p1 !== "") doc.text(String(p1), LEFT + colNumW + colP1W / 2, y + 4, { align: "center" });
    if (p4 !== "") doc.text(String(p4), LEFT + colNumW + colP1W + colP4W / 2, y + 4, { align: "center" });
    if (p7 !== "") doc.text(String(p7), LEFT + colNumW + colP1W + colP4W + colP7W / 2, y + 4, { align: "center" });
    y += 6;
  }

  y += 4;

  // Resultados resumen (Eprom, Uo, Cumple/No)
  const stats = statsArea(area);
  if (stats) {
    doc.setFillColor(245, 245, 245);
    doc.rect(LEFT, y, FORM_W, 12, "FD");
    doc.setFontSize(8.5);
    doc.setFont("helvetica", "bold");
    doc.text("RESULTADOS:", LEFT + 2, y + 4);
    doc.setFont("helvetica", "normal");
    let txt = `Eprom = ${fmt(stats.avg, 1)} lx · Emín = ${fmt(stats.min, 1)} lx · U₀ = ${fmt(stats.uo, 2)}`;
    if (stats.ul != null) txt += ` · Ul = ${fmt(stats.ul, 2)}`;
    txt += ` · ${stats.metodo}`;
    doc.text(txt, LEFT + 25, y + 4, { maxWidth: FORM_W - 30 });

    if (area.clase) {
      const c = area.clase;
      doc.setFont("helvetica", "bold");
      doc.text(`Clase ${c.id}:`, LEFT + 2, y + 9);
      doc.setFont("helvetica", "normal");
      let req = "";
      if (c.emed != null) req += `Eprom≥${c.emed} `;
      if (c.emin != null) req += `Emín≥${c.emin} `;
      if (c.uo != null) req += `U₀≥${c.uo} `;
      if (c.ul != null) req += `Ul≥${c.ul} `;
      doc.text(req, LEFT + 22, y + 9);

      const cumple = evaluarCumplimiento(area, stats);
      if (cumple !== null) {
        doc.setFont("helvetica", "bold");
        if (cumple) {
          doc.setTextColor(16, 185, 129);
          doc.text("✓ CUMPLE", LEFT + FORM_W - 25, y + 9);
        } else {
          doc.setTextColor(239, 68, 68);
          doc.text("✗ NO CUMPLE", LEFT + FORM_W - 25, y + 9);
        }
        doc.setTextColor(0, 0, 0);
      }
    }
    y += 14;
  }

  dibujarPieMediciones(doc, area, proyecto, y);
  dibujarEvidenciaPuntos(doc, area);
}

// ── HOJA ESCENARIO EXTERIOR (Deportivo / Parque) ──────────────
function dibujarHojaEscenario(doc, area, proyecto) {
  const PAGE_W = 210;
  const PAGE_H = 297;
  const MARGIN = 10;
  const LEFT = MARGIN;
  const FORM_W = PAGE_W - 2 * MARGIN;

  let y = 50;
  const halfW = FORM_W / 2;

  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");

  // Caja contenedora a dos columnas
  const colHeight = 110;
  doc.rect(LEFT, y, halfW, colHeight);
  doc.rect(LEFT + halfW, y, halfW, colHeight);

  // ── COLUMNA IZQUIERDA ──────────────────────────────────────
  let yL = y + 4;
  const lpad = 2;

  // OBJETIVOS
  doc.setFont("helvetica", "bold"); doc.setFontSize(9);
  doc.text("OBJETIVOS:", LEFT + lpad, yL); yL += 5;
  doc.setFontSize(8); doc.setFont("helvetica", "normal");
  doc.text(`Nivel de iluminancia de diseño: ${area.nivelDiseno || "______"} Lux`, LEFT + lpad, yL); yL += 4;
  doc.text(`Densidad de potencia DPEA: ${area.dpea || "______________"}`, LEFT + lpad, yL); yL += 4;
  doc.text(`Otros: ${truncar(area.objetivosOtros || "____________________________________", 50)}`, LEFT + lpad, yL); yL += 5;
  doc.text(`Iluminación de exteriores (Incluye avisos) SI ${area.iluminacionExt ? "X" : "__"}  NO ${!area.iluminacionExt ? "X" : "__"}`, LEFT + lpad, yL); yL += 4;
  doc.text(`Cuantos(as) ${area.ilumExtCuantos || "_______"}`, LEFT + lpad, yL); yL += 4;
  if (area.ilumExtCuales) {
    const lin = doc.splitTextToSize(`Cuales: ${area.ilumExtCuales}`, halfW - 4);
    doc.text(lin.slice(0, 2), LEFT + lpad, yL);
    yL += 4 * Math.min(2, lin.length);
  } else {
    doc.text("Cuales: ___________________________________", LEFT + lpad, yL); yL += 4;
  }
  yL += 4;

  // ALTURA DE LA LUMINARIA
  doc.setFont("helvetica", "bold"); doc.setFontSize(9);
  doc.text(`ALTURA DE LA LUMINARIA: ${area.alturaMontaje || "_________________"} m`, LEFT + lpad, yL); yL += 6;

  // TIPO DE APOYO
  doc.text("TIPO DE APOYO (Poste - longitud)", LEFT + lpad, yL); yL += 4;
  doc.setFontSize(8); doc.setFont("helvetica", "normal");
  doc.text(truncar(`${area.tipoApoyo || ""} ${area.longApoyo ? area.longApoyo + "m" : ""}`, 50) || "_________________________________________", LEFT + lpad, yL); yL += 5;

  // ILUMINACIÓN ARTIFICIAL
  doc.setFont("helvetica", "bold"); doc.setFontSize(9);
  doc.text("ILUMINACIÓN ARTIFICIAL:", LEFT + lpad, yL); yL += 4;
  doc.setFontSize(8); doc.setFont("helvetica", "normal");
  doc.text(`Número de luminarias: ${area.nLuminarias || ""}`, LEFT + lpad, yL); yL += 4;
  doc.text(`Área de trabajo: Largo: ${area.largo || "_______"}  Ancho: ${area.ancho || "_______"}`, LEFT + lpad, yL); yL += 5;

  // BOMBILLAS
  doc.setFont("helvetica", "bold"); doc.setFontSize(9);
  doc.text("BOMBILLAS o LÁMPARAS:", LEFT + lpad, yL); yL += 4;
  doc.setFontSize(8); doc.setFont("helvetica", "normal");
  doc.text(`Fabricante y referencia: ${truncar(area.bombFabricante || "_______________________", 30)}`, LEFT + lpad, yL); yL += 4;
  doc.text(`Tipo de bombilla: ${truncar(area.bombTipo || "____________________________", 30)}`, LEFT + lpad, yL); yL += 4;
  doc.text(`Potencia de la bombilla: ${area.bombPotencia || "____________________"} W`, LEFT + lpad, yL); yL += 4;
  doc.text(`Lúmenes iniciales (100 h): ${area.bombLumenes || "____________"} lm`, LEFT + lpad, yL); yL += 4;
  doc.text(`Período reemplazo: ${area.bombHorasReemplazo || "____"} horas`, LEFT + lpad, yL); yL += 4;
  doc.text(`Factor depreciación lúmenes: ${area.factorDepreciacion || "______"}`, LEFT + lpad, yL); yL += 5;

  // LUMINARIA
  doc.setFont("helvetica", "bold"); doc.setFontSize(9);
  doc.text("LUMINARIA:", LEFT + lpad, yL); yL += 4;
  doc.setFontSize(8); doc.setFont("helvetica", "normal");
  doc.text(`Fabricante y referencia: ${truncar(area.lumFabricante || "____________", 30)}`, LEFT + lpad, yL); yL += 4;
  doc.text(`Bombillas por luminaria: ${area.bombsPorLuminaria || "___________"}`, LEFT + lpad, yL); yL += 4;
  doc.text(`Potencia total por luminaria: ${area.potTotalLuminaria || "_________________"} W`, LEFT + lpad, yL);

  // ── COLUMNA DERECHA ─────────────────────────────────────────
  let yR = y + 4;
  const xR = LEFT + halfW + lpad;
  const wR = halfW - 4;

  doc.setFont("helvetica", "bold"); doc.setFontSize(9);
  doc.text("CONTROLES:", xR, yR); yR += 4;
  doc.setFontSize(8); doc.setFont("helvetica", "normal");
  doc.text(area.controles || "Fotoceldas", xR, yR); yR += 6;

  doc.setFont("helvetica", "bold"); doc.setFontSize(9);
  doc.text("ESQUEMA", xR, yR); yR += 4;
  doc.setFontSize(8); doc.setFont("helvetica", "normal");
  doc.text("Cálculo inicial de iluminancia promedio:", xR, yR); yR += 4;
  doc.text(`${area.calcInicialIlumProm || "__________________"} lux`, xR, yR); yR += 5;
  doc.text(`Factor de mantenimiento estimado: ${area.factorMantenimiento || "___________"}`, xR, yR); yR += 5;
  const calcMin = doc.splitTextToSize(`Cálculo de iluminancia promedio mínima mantenida: ${area.calcIlumPromMin || "___________"} lux`, wR);
  doc.text(calcMin, xR, yR); yR += 4 * calcMin.length + 1;
  doc.text(`Carga eléctrica instalada en alumbrado: ${area.cargaElectrica || "____________"} kW.`, xR, yR); yR += 5;
  doc.text(`Factor de potencia: ${area.factorPotencia || "________"}`, xR, yR); yR += 5;
  doc.text("Existen elementos que incidan en las mediciones?: (Arboles", xR, yR); yR += 4;
  doc.text("vehículos, humedad, etc)", xR, yR); yR += 4;
  const elemLin = doc.splitTextToSize(`Cuales: ${area.elementosIncidentes || "____________________________________"}`, wR);
  doc.text(elemLin.slice(0, 2), xR, yR); yR += 4 * Math.min(2, elemLin.length) + 4;

  doc.setFont("helvetica", "bold"); doc.setFontSize(9);
  doc.text("MANTENIMIENTO:", xR, yR); yR += 5;
  doc.setFontSize(8); doc.setFont("helvetica", "normal");
  doc.text(`Período limpieza de luminarias: ${area.periodoLimpieza || "__________"} meses`, xR, yR); yR += 4;
  doc.text(`Período de reemplazo de las bombillas: ${area.periodoReemplazo || "_____"} meses`, xR, yR);

  y += colHeight + 3;

  // ── TABLA DE MEDICIONES ────────────────────────────────────
  if (y + 50 > PAGE_H - 30) { doc.addPage(); y = 20; }

  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.text(`Mediciones (grilla ${area.filas || 0}×${area.columnas || 0})`, LEFT, y); y += 5;

  const f = area.filas || 0;
  const c = area.columnas || 0;

  if (f > 0 && c > 0 && (area.readings || []).length > 0) {
    const cellW = Math.min(15, (FORM_W - 12) / c);
    const cellH = 6;
    // Header columnas
    doc.setFillColor(220, 220, 220);
    doc.rect(LEFT, y, 12, cellH, "FD");
    doc.setFontSize(7);
    for (let j = 0; j < c; j++) {
      doc.rect(LEFT + 12 + j * cellW, y, cellW, cellH, "FD");
      doc.text(`C${j + 1}`, LEFT + 12 + j * cellW + cellW / 2, y + 4, { align: "center" });
    }
    y += cellH;

    for (let i = 0; i < f; i++) {
      doc.setFillColor(220, 220, 220);
      doc.rect(LEFT, y, 12, cellH, "FD");
      doc.setFont("helvetica", "bold");
      doc.text(`F${i + 1}`, LEFT + 6, y + 4, { align: "center" });
      doc.setFont("helvetica", "normal");
      for (let j = 0; j < c; j++) {
        doc.rect(LEFT + 12 + j * cellW, y, cellW, cellH);
        const pos = `${i + 1}.${j + 1}`;
        const r = (area.readings || []).find(x => x.pos === pos);
        if (r && r.lux !== "" && r.lux != null) {
          doc.text(String(r.lux), LEFT + 12 + j * cellW + cellW / 2, y + 4, { align: "center" });
        }
      }
      y += cellH;
    }
    y += 3;

    // Estadísticas
    const stats = statsArea(area);
    if (stats) {
      doc.setFillColor(245, 245, 245);
      doc.rect(LEFT, y, FORM_W, 8, "FD");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.text(`Eprom = ${fmt(stats.avg, 1)} lx · Emín = ${fmt(stats.min, 1)} lx · U₀ = ${fmt(stats.uo, 2)}`, LEFT + 2, y + 5);
      const cumple = evaluarCumplimiento(area, stats);
      if (cumple !== null) {
        if (cumple) { doc.setTextColor(16, 185, 129); doc.text("✓ CUMPLE", LEFT + FORM_W - 25, y + 5); }
        else { doc.setTextColor(239, 68, 68); doc.text("✗ NO CUMPLE", LEFT + FORM_W - 25, y + 5); }
        doc.setTextColor(0, 0, 0);
      }
      y += 10;
    }
  }

  dibujarPieMediciones(doc, area, proyecto, y);
  dibujarEvidenciaPuntos(doc, area);
}

// ── HOJA MALLA ─────────────────────────────────────────────────
function dibujarHojaMalla(doc, area, proyecto) {
  const PAGE_W = 210;
  const PAGE_H = 297;
  const MARGIN = 10;
  const LEFT = MARGIN;
  const FORM_W = PAGE_W - 2 * MARGIN;

  let y = 50;

  // Info del área
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.text(`ÁREA: ${area.nombre || "Sin nombre"}`, LEFT, y); y += 5;
  if (area.descripcion) {
    doc.setFont("helvetica", "normal");
    const lin = doc.splitTextToSize(`Descripción: ${area.descripcion}`, FORM_W);
    doc.text(lin.slice(0, 2), LEFT, y);
    y += 4 * Math.min(2, lin.length);
  }
  y += 3;

  // Tabla con todas las mediciones (formato lista vertical)
  doc.setFontSize(9);
  doc.setFillColor(220, 220, 220);
  doc.rect(LEFT, y, 30, 6, "FD");
  doc.rect(LEFT + 30, y, 30, 6, "FD");
  doc.rect(LEFT + 60, y, FORM_W - 60, 6, "FD");
  doc.setFont("helvetica", "bold");
  doc.text("PUNTO", LEFT + 15, y + 4, { align: "center" });
  doc.text("LUX", LEFT + 45, y + 4, { align: "center" });
  doc.text("OBSERVACIONES", LEFT + 60 + (FORM_W - 60) / 2, y + 4, { align: "center" });
  y += 6;

  doc.setFont("helvetica", "normal");
  (area.readings || []).forEach(r => {
    if (y + 6 > PAGE_H - 50) {
      doc.addPage();
      y = 20;
    }
    doc.rect(LEFT, y, 30, 6);
    doc.rect(LEFT + 30, y, 30, 6);
    doc.rect(LEFT + 60, y, FORM_W - 60, 6);
    doc.text(r.pos || "", LEFT + 15, y + 4, { align: "center" });
    if (r.lux !== "" && r.lux != null) {
      doc.text(String(r.lux), LEFT + 45, y + 4, { align: "center" });
    }
    if (r.obs) doc.text(truncar(r.obs, 60), LEFT + 62, y + 4);
    y += 6;
  });

  y += 4;

  // Estadísticas
  const stats = statsArea(area);
  if (stats) {
    doc.setFillColor(245, 245, 245);
    doc.rect(LEFT, y, FORM_W, 8, "FD");
    doc.setFont("helvetica", "bold");
    doc.text(`Eprom = ${fmt(stats.avg, 1)} lx · Emín = ${fmt(stats.min, 1)} lx · U₀ = ${fmt(stats.uo, 2)}`, LEFT + 2, y + 5);
    y += 10;
  }

  dibujarPieMediciones(doc, area, proyecto, y);
  dibujarEvidenciaPuntos(doc, area);
}

// ── Pie común: observaciones generales + inspector + firma ───
// ── Galería de evidencia fotográfica por punto ───────────────
function dibujarEvidenciaPuntos(doc, area) {
  const PAGE_W = 210;
  const PAGE_H = 297;
  const MARGIN = 10;
  const LEFT = MARGIN;
  const FORM_W = PAGE_W - 2 * MARGIN;

  // Filtrar solo lecturas que tienen foto
  const conFoto = (area.readings || []).filter(r => r.foto && r.foto.data);
  if (conFoto.length === 0) return;

  // Nueva página para galería
  doc.addPage();
  let y = MARGIN;

  // Encabezado simple de galería
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(0, 0, 0);
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text(`EVIDENCIA FOTOGRÁFICA — ${area.nombre || ""} (${conFoto.length} fotos)`,
    PAGE_W / 2, y + 5, { align: "center" });
  y += 10;

  // Grilla de 3 columnas × N filas
  const cols = 3;
  const cellW = (FORM_W - (cols - 1) * 4) / cols;
  const cellH = cellW * 0.75 + 10; // proporción + espacio para etiqueta
  const fotoH = cellW * 0.75;

  let col = 0;
  let rowY = y;

  conFoto.forEach((r, idx) => {
    if (col >= cols) {
      col = 0;
      rowY += cellH + 4;
    }
    if (rowY + cellH > PAGE_H - MARGIN) {
      doc.addPage();
      rowY = MARGIN + 5;
      col = 0;
    }
    const x = LEFT + col * (cellW + 4);

    // Caja de la foto
    doc.setDrawColor(180, 180, 180);
    doc.setLineWidth(0.3);
    doc.rect(x, rowY, cellW, fotoH);

    // Foto
    try {
      const fmt = r.foto.data.includes("image/png") ? "PNG" : "JPEG";
      doc.addImage(r.foto.data, fmt, x + 1, rowY + 1, cellW - 2, fotoH - 2);
    } catch {
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text("(sin imagen)", x + cellW / 2, rowY + fotoH / 2, { align: "center" });
      doc.setTextColor(0, 0, 0);
    }

    // Etiqueta debajo
    doc.setFillColor(40, 40, 50);
    doc.rect(x, rowY + fotoH, cellW, 8, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    const lux = (r.lux !== "" && r.lux != null) ? `${r.lux} lx` : "—";
    doc.text(`${r.pos}`, x + 2, rowY + fotoH + 5);
    doc.text(lux, x + cellW - 2, rowY + fotoH + 5, { align: "right" });
    doc.setTextColor(0, 0, 0);

    col++;
  });
}

// ── Pie común: observaciones generales + inspector + firma ───
function dibujarPieMediciones(doc, area, proyecto, y) {
  const PAGE_W = 210;
  const PAGE_H = 297;
  const MARGIN = 10;
  const LEFT = MARGIN;
  const FORM_W = PAGE_W - 2 * MARGIN;

  if (y + 35 > PAGE_H - 10) {
    doc.addPage();
    y = 20;
  }

  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");

  // OBSERVACIONES GENERALES (3 filas)
  doc.rect(LEFT, y, FORM_W, 6);
  doc.text("OBSERVACIONES GENERALES:", LEFT + 2, y + 4);
  y += 6;

  const obsH = 12;
  doc.rect(LEFT, y, FORM_W, obsH);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  const obsLines = doc.splitTextToSize(area.obsGen || "", FORM_W - 4);
  doc.text(obsLines.slice(0, 3), LEFT + 2, y + 4);
  y += obsH + 2;

  // INSPECTOR + FIRMA + MAT. PROFESIONAL
  const firmaH = 14;
  const colInsp = FORM_W * 0.55;
  const colFirma = FORM_W - colInsp;

  doc.rect(LEFT, y, colInsp, firmaH);
  doc.line(LEFT, y + firmaH / 2, LEFT + colInsp, y + firmaH / 2);
  doc.rect(LEFT + colInsp, y, colFirma, firmaH);

  doc.setFont("helvetica", "bold");
  doc.text(`INSPECTOR: ${proyecto.inspector || ""}`, LEFT + 2, y + 5);
  doc.text(`MAT. PROFESIONAL: ${proyecto.matricula || ""}`, LEFT + 2, y + 11);

  doc.text("Firma:", LEFT + colInsp + 2, y + 5);
  if (proyecto.firma && typeof proyecto.firma === "string" && proyecto.firma.startsWith("data:image")) {
    try {
      doc.addImage(proyecto.firma, "PNG", LEFT + colInsp + 18, y + 1, 40, firmaH - 2);
    } catch {}
  }
}

// ═══════════════════════════════════════════════════════════════
// COMPONENTES UI REUTILIZABLES
// ═══════════════════════════════════════════════════════════════
function SectionTitle({ theme, title, sub, color }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ height: 3, width: 50, background: color || theme.accent, marginBottom: 6 }}></div>
      <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: 1 }}>{title}</div>
      {sub && <div style={{ fontSize: 11, color: theme.muted, letterSpacing: 1, marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

function Card({ theme, title, children, headerColor }) {
  return (
    <div style={{
      background: theme.panel, border: `1px solid ${theme.border}`,
      borderRadius: 10, padding: 14, marginBottom: 12,
    }}>
      {title && (
        <div style={{
          fontSize: 11, fontWeight: 700, color: headerColor || theme.muted,
          letterSpacing: 1, textTransform: "uppercase", marginBottom: 10,
          paddingBottom: 8, borderBottom: `1px solid ${theme.border}`,
        }}>{title}</div>
      )}
      {children}
    </div>
  );
}

function Field({ theme, label, children }) {
  return (
    <div style={{ marginBottom: 10, flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 10, color: theme.muted, marginBottom: 4, letterSpacing: 0.5, fontWeight: 600, textTransform: "uppercase" }}>{label}</div>
      {children}
    </div>
  );
}

function Row({ children }) {
  return <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{children}</div>;
}

function Input({ theme, v, on, type = "text", placeholder, small }) {
  return (
    <input
      type={type}
      value={v || ""}
      onChange={e => on(e.target.value)}
      placeholder={placeholder}
      style={{
        width: "100%", boxSizing: "border-box",
        background: theme.bg, color: theme.text,
        border: `1px solid ${theme.border}`,
        padding: small ? "6px 10px" : "10px 12px",
        borderRadius: 6, fontSize: small ? 12 : 13,
        fontFamily: "inherit",
      }}
    />
  );
}

function Textarea({ theme, v, on, rows = 2, placeholder }) {
  return (
    <textarea
      value={v || ""}
      onChange={e => on(e.target.value)}
      rows={rows}
      placeholder={placeholder}
      style={{
        width: "100%", boxSizing: "border-box",
        background: theme.bg, color: theme.text,
        border: `1px solid ${theme.border}`,
        padding: "10px 12px", borderRadius: 6, fontSize: 13,
        fontFamily: "inherit", resize: "vertical",
      }}
    />
  );
}

function Select({ theme, v, on, children }) {
  return (
    <select
      value={v || ""}
      onChange={e => on(e.target.value)}
      style={{
        width: "100%", boxSizing: "border-box",
        background: theme.bg, color: theme.text,
        border: `1px solid ${theme.border}`,
        padding: "10px 12px", borderRadius: 6, fontSize: 13,
      }}
    >
      {children}
    </select>
  );
}

function Button({ theme, onClick, children, primary, danger, small, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: "100%", padding: small ? "6px 12px" : "12px 16px",
        background: disabled ? theme.muted : primary ? theme.accent : danger ? "#ef4444" : "transparent",
        color: primary ? "#0a0a0a" : danger ? "#fff" : theme.text,
        border: primary || danger ? "none" : `1px solid ${theme.border}`,
        borderRadius: 6, fontSize: small ? 12 : 13, fontWeight: 700,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        fontFamily: "inherit",
      }}
    >{children}</button>
  );
}

function CheckPill({ theme, active, label, onClick, color }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? (color || theme.accent) : "transparent",
        color: active ? "#0a0a0a" : theme.text,
        border: `1px solid ${active ? (color || theme.accent) : theme.border}`,
        borderRadius: 4, padding: "4px 12px",
        fontSize: 11, fontWeight: 700, cursor: "pointer",
        fontFamily: "inherit",
      }}
    >{label}</button>
  );
}

function CheckGrid({ theme, options, selected, onToggle }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 6 }}>
      {options.map(opt => {
        const isSel = Array.isArray(selected) ? selected.includes(opt) : !!selected[opt];
        return (
          <button
            key={opt}
            onClick={() => onToggle(opt)}
            style={{
              display: "flex", alignItems: "center", gap: 8,
              background: isSel ? `${theme.accent}22` : theme.bg,
              border: `1px solid ${isSel ? theme.accent : theme.border}`,
              borderRadius: 6, padding: "8px 10px", cursor: "pointer",
              color: theme.text, fontSize: 11, textAlign: "left",
              fontFamily: "inherit",
            }}
          >
            <span style={{
              width: 14, height: 14, border: `1px solid ${isSel ? theme.accent : theme.border}`,
              borderRadius: 3, background: isSel ? theme.accent : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#0a0a0a", fontWeight: 900, fontSize: 10, flexShrink: 0,
            }}>{isSel ? "✓" : ""}</span>
            <span>{opt}</span>
          </button>
        );
      })}
    </div>
  );
}

function Stat({ theme, label, value, color, small }) {
  return (
    <div style={{
      background: theme.bg, padding: small ? 8 : 10, borderRadius: 6,
      border: `1px solid ${theme.border}`, textAlign: "center",
    }}>
      <div style={{ fontSize: 9, color: theme.muted, fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontSize: small ? 16 : 20, fontWeight: 800, color: color || theme.text, marginTop: 2 }}>{value}</div>
    </div>
  );
}

function FooterNav({ step, setStep, theme }) {
  const order = ["inicio", "ast", "proyecto", "retilap", "mediciones", "resumen"];
  const idx = order.indexOf(step);
  if (idx === -1) return null;

  return (
    <div style={{
      position: "fixed", bottom: 0, left: 0, right: 0,
      background: theme.panel, borderTop: `1px solid ${theme.border}`,
      padding: 10, zIndex: 50,
      display: "flex", gap: 8, maxWidth: 980, margin: "0 auto",
    }}>
      <button
        onClick={() => idx > 0 && setStep(order[idx - 1])}
        disabled={idx === 0}
        style={{
          flex: 1, padding: "10px",
          background: "transparent", border: `1px solid ${theme.border}`,
          color: theme.text, borderRadius: 6, fontSize: 12, fontWeight: 700,
          cursor: idx === 0 ? "not-allowed" : "pointer",
          opacity: idx === 0 ? 0.4 : 1,
        }}
      >← Anterior</button>
      <button
        onClick={() => setStep("inicio")}
        style={{
          padding: "10px 16px",
          background: "transparent", border: `1px solid ${theme.border}`,
          color: theme.text, borderRadius: 6, fontSize: 12, fontWeight: 700, cursor: "pointer",
        }}
      >⌂</button>
      <button
        onClick={() => idx < order.length - 1 && setStep(order[idx + 1])}
        disabled={idx === order.length - 1}
        style={{
          flex: 1, padding: "10px",
          background: theme.accent, border: "none", color: "#0a0a0a",
          borderRadius: 6, fontSize: 12, fontWeight: 700,
          cursor: idx === order.length - 1 ? "not-allowed" : "pointer",
          opacity: idx === order.length - 1 ? 0.4 : 1,
        }}
      >Siguiente →</button>
    </div>
  );
}
