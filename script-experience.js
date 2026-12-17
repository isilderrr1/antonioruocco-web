document.addEventListener('DOMContentLoaded', function() {
    const expTranslations = {
        en: {
            title: "[ EVENT_LOG: CAREER_HISTORY ]",
            exit: "EXIT",
            at: "@",
            exp1: {
                title: "Front Desk & Night Shift Supervisor",
                company: "Royal Continental Hotel (Naples)",
                details: [
                    "IT Reference (night shift): ticket handling, troubleshooting of management systems and network, autonomous recovery of critical services with no escalation available.",
                    "Operational Continuity: real-time incident handling and prioritisation under pressure in a 24/7 property.",
                    "Data Protection: secure handling of guest identity data (GDPR); daily use of Protel PMS for financial reconciliation."
                ]
            },
            exp2: {
                title: "Gaming Inspector",
                company: "Casino St. Moritz (Switzerland)",
                details: [
                    "Fraud Prevention: real-time monitoring of anomalous behaviour in a high-risk, heavily regulated environment.",
                    "Regulatory Compliance: enforcement of gaming regulations, anti-money-laundering requirements and internal control procedures.",
                    "Anomaly Detection: pattern recognition and rapid risk assessment, the same analytical logic I now apply to threat hunting."
                ]
            },
            exp3: {
                title: "Senior Croupier",
                company: "Dragonara Casino (Malta)",
                details: [
                    "Procedural Control: high-pressure table management with strict procedures and constant vigilance for irregularities.",
                    "Asset Protection: accurate handling of high-volume cash and chip transactions."
                ]
            },
            exp4: {
                title: "Logistics Manager",
                company: "Newlat Food S.p.A.",
                details: [
                    "Supply Chain: managed end-to-end distribution logistics and warehouse integrity.",
                    "Inventory Data: coordinated commercial distribution networks and inventory data management."
                ]
            },
            exp5: {
                title: "Croupier",
                company: "Opera House Casino (UK)",
                details: [
                    "Operational Security: table operations with strict procedural security in a fast-paced international environment.",
                    "Financial Integrity: payout accuracy across Roulette, Blackjack and Poker."
                ]
            }
        },
        it: {
            title: "[ REGISTRO_EVENTI: STORIA_CARRIERA ]",
            exit: "ESCI",
            at: "@",
            exp1: {
                title: "Front Desk & Responsabile Turno Notturno",
                company: "Royal Continental Hotel (Napoli)",
                details: [
                    "Riferimento IT (turno notturno): gestione ticket, troubleshooting di sistemi gestionali e rete, ripristino in autonomia di servizi critici senza possibilità di escalation.",
                    "Continuità Operativa: gestione degli incidenti in tempo reale e prioritizzazione sotto pressione in una struttura attiva 24/7.",
                    "Protezione dei Dati: gestione sicura dei dati identificativi degli ospiti (GDPR); uso quotidiano di Protel PMS per la riconciliazione finanziaria."
                ]
            },
            exp2: {
                title: "Ispettore di Gioco",
                company: "Casino St. Moritz (Svizzera)",
                details: [
                    "Prevenzione Frodi: monitoraggio in tempo reale di comportamenti anomali in un ambiente ad alto rischio e fortemente regolamentato.",
                    "Conformità Normativa: applicazione delle norme sul gioco, degli obblighi antiriciclaggio e delle procedure di controllo interno.",
                    "Rilevamento Anomalie: riconoscimento di pattern e valutazione rapida del rischio, la stessa logica analitica che oggi applico al threat hunting."
                ]
            },
            exp3: {
                title: "Croupier Senior",
                company: "Dragonara Casino (Malta)",
                details: [
                    "Controllo Procedurale: gestione dei tavoli ad alta pressione con procedure rigorose e vigilanza costante sulle irregolarità.",
                    "Protezione degli Asset: gestione accurata di transazioni in contanti e fiche ad alto volume."
                ]
            },
            exp4: {
                title: "Logistics Manager",
                company: "Newlat Food S.p.A.",
                details: [
                    "Supply Chain: gestione end-to-end della logistica distributiva e dell'integrità del magazzino.",
                    "Dati di Inventario: coordinamento delle reti di distribuzione commerciale e gestione dei dati inventariali."
                ]
            },
            exp5: {
                title: "Croupier",
                company: "Opera House Casino (UK)",
                details: [
                    "Sicurezza Operativa: gestione dei tavoli con rigorosa sicurezza procedurale in un ambiente internazionale dinamico.",
                    "Integrità Finanziaria: precisione nei pagamenti a Roulette, Blackjack e Poker."
                ]
            }
        },
        es: {
            title: "[ LOG_EVENTOS: HISTORIAL_PROFESIONAL ]",
            exit: "SALIR",
            at: "@",
            exp1: {
                title: "Recepción & Responsable del Turno de Noche",
                company: "Royal Continental Hotel (Nápoles)",
                details: [
                    "Referente IT (turno de noche): gestión de tickets, resolución de incidencias en sistemas de gestión y red, recuperación autónoma de servicios críticos sin posibilidad de escalado.",
                    "Continuidad Operativa: gestión de incidentes en tiempo real y priorización bajo presión en una estructura activa 24/7.",
                    "Protección de Datos: manejo seguro de los datos de identidad de los huéspedes (RGPD); uso diario de Protel PMS para la conciliación financiera."
                ]
            },
            exp2: {
                title: "Inspector de Juego",
                company: "Casino St. Moritz (Suiza)",
                details: [
                    "Prevención de Fraude: monitorización en tiempo real de comportamientos anómalos en un entorno de alto riesgo y fuertemente regulado.",
                    "Cumplimiento Normativo: aplicación de la normativa de juego, de las obligaciones contra el blanqueo de capitales y de los procedimientos de control interno.",
                    "Detección de Anomalías: reconocimiento de patrones y evaluación rápida del riesgo, la misma lógica analítica que hoy aplico al threat hunting."
                ]
            },
            exp3: {
                title: "Crupier Senior",
                company: "Dragonara Casino (Malta)",
                details: [
                    "Control Procedimental: gestión de mesas bajo alta presión con procedimientos estrictos y vigilancia constante de irregularidades.",
                    "Protección de Activos: manejo preciso de transacciones de efectivo y fichas de alto volumen."
                ]
            },
            exp4: {
                title: "Gerente de Logística",
                company: "Newlat Food S.p.A.",
                details: [
                    "Cadena de Suministro: gestión integral de la logística de distribución y de la integridad del almacén.",
                    "Datos de Inventario: coordinación de las redes de distribución comercial y gestión de los datos de inventario."
                ]
            },
            exp5: {
                title: "Crupier",
                company: "Opera House Casino (Reino Unido)",
                details: [
                    "Seguridad Operativa: gestión de mesas con estricta seguridad procedimental en un entorno internacional dinámico.",
                    "Integridad Financiera: precisión en los pagos de Ruleta, Blackjack y Póker."
                ]
            }
        }
    };

    function changeLanguage(lang) {
        const data = expTranslations[lang];
        
        // Titoli e Nav
        document.querySelector('.log-title').textContent = data.title;
        document.querySelector('.home-text').textContent = data.exit;
        
        const entries = document.querySelectorAll('.log-entry');
        
        // Mappa delle chiavi nell'oggetto traduzione per facilitare il ciclo
        const keys = ['exp1', 'exp2', 'exp3', 'exp4', 'exp5'];

        entries.forEach((entry, index) => {
            const key = keys[index];
            if (data[key]) {
                const titleEl = entry.querySelector('h3');
                titleEl.innerHTML = `${data[key].title} <span class="at">${data.at}</span> ${data[key].company}`;
                
                const listItems = entry.querySelectorAll('li');
                data[key].details.forEach((text, i) => {
                    if (listItems[i]) listItems[i].textContent = text;
                });
            }
        });
    }

    document.getElementById('english').onclick = () => changeLanguage('en');
    document.getElementById('italian').onclick = () => changeLanguage('it');
    document.getElementById('spanish').onclick = () => changeLanguage('es');

    // Default: English
    changeLanguage('en'); 
});