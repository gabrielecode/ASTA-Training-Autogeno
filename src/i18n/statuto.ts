/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Testo integrale dello Statuto ASTA (approvato il 04.09.2026, Bellinzona).
 * Convenzioni per i paragrafi:
 *  - "# testo"  -> sottotitolo
 *  - "• testo"  -> voce di elenco
 *  - altro      -> paragrafo normale
 * Solo la versione italiana è l'originale; le altre sono traduzioni di cortesia.
 */

import type { Lang } from './types';

export interface StatutoArticle {
  title: string;
  paragraphs: readonly string[];
}

export interface StatutoSection {
  heading: string;
  articles: readonly StatutoArticle[];
}

export interface StatutoDoc {
  navLabel: string;
  metaTitle: string;
  pageTitle: string;
  orgTitle: string;
  notice: string;
  backLabel: string;
  sections: readonly StatutoSection[];
}

const IT: StatutoDoc = {
  navLabel: 'Statuto',
  metaTitle: 'Statuto – ASTA',
  pageTitle: 'Statuto',
  orgTitle: 'Associazione Svizzera di Training Autogeno (ASTA)',
  notice:
    'Il testo originale dello Statuto è disponibile solo in italiano.',
  backLabel: 'Torna alla home',
  sections: [
    {
      heading: 'I. Nome, sede e finalità',
      articles: [
        {
          title: 'Art. 1. Nome e sede',
          paragraphs: [
            '1. Con la denominazione Associazione Svizzera di Training Autogeno (ASTA) (di seguito denominata semplicemente “ASTA”) è costituita un’associazione senza scopo di lucro ai sensi degli art. 60 e segg. del Codice Civile Svizzero.',
            '2. La sede legale dell’associazione è stabilita a Lugano (Canton Ticino) e può essere trasferita in qualsiasi altra località della Svizzera.',
            '3. L’associazione ha durata illimitata.',
          ],
        },
        {
          title: 'Art. 2. Scopo',
          paragraphs: [
            'L’associazione ha lo scopo di promuovere il Training Autogeno (TA) e di tutelare professionalmente i propri soci, favorendo la coesione interna e rafforzando la notorietà e la qualità della pratica.',
            'Nello specifico, l’associazione si occupa della divulgazione del Training Autogeno (TA), promuovendo la conoscenza e la corretta applicazione del TA, favorendo la consapevolezza dei benefici psicofisici e la diffusione di informazioni scientificamente fondate.',
            'L’associazione si occupa parimenti della promozione, organizzando seminari, manifestazioni, eventi e pubblicazioni per i soci e per il pubblico, di scambio professionale, creando spazi strutturati di discussione e intervisione tra professionisti qualificati, finalizzati al confronto su esperienze pratiche, casi e aspetti metodologici, nel pieno rispetto della riservatezza e della deontologia e di supervisione professionale, organizzando incontri di supervisione individuale e di gruppo per garantire l’elevata qualità dell’applicazione del TA e sostenere le competenze dei soci.',
            'L’associazione si occupa altresì di standardizzazione ed etica, definendo criteri comuni per la pratica del TA in Ticino e in Svizzera, stabilendo standard qualitativi e principi etici condivisi per tutelare i praticanti e i beneficiari, di collaborazione istituzionale, favorendo la cooperazione con enti sanitari, istituzioni, assicuratori e reti professionali, contribuendo al riconoscimento del TA nei percorsi di prevenzione e benessere complementare, di supporto con i registri e le casse malati, dialogando e collaborando con gli organismi di accredito della medicina complementare (RME/EMR, ASCA, SNE/EGK), facilitando il mantenimento dei requisiti e il riconoscimento per le assicurazioni complementari e di valore sociale e sanitario, rispondendo ai bisogni della comunità offrendo strumenti non invasivi, sicuri e orientati alla gestione dello stress e delle tensioni psicofisiche.',
            'L’associazione persegue uno scopo di pubblica utilità e può intraprendere qualsiasi attività idonea a facilitare il raggiungimento dei suoi obiettivi.',
          ],
        },
      ],
    },
    {
      heading: 'II. Soci',
      articles: [
        {
          title: 'Art. 3. Categorie di soci',
          paragraphs: [
            'Vi sono 2 categorie di soci:',
            '• Soci attivi: persone fisiche qualificate ammesse dal Comitato che adempiono i criteri d’ammissione di cui all’Art. 4 del presente Statuto.',
            '• Soci passivi (sostenitori): persone fisiche o giuridiche che intendono sostenere gli scopi e le attività dell’ASTA senza esercitare la pratica professionale e che sono ammesse come soci passivi (sostenitori) ai sensi dell’Art. 4 del presente Statuto.',
          ],
        },
        {
          title: 'Art. 4. Ammissione, dimissioni ed esclusione',
          paragraphs: [
            '# Socio attivo',
            'Può essere ammessa come socio attivo qualunque persona fisica autorizzata a portare il titolo di Terapista complementare di TA RME. Chi non porta più – per qualsiasi ragione (mancato rinnovo, revoca, etc.) – il titolo di Terapista complementare di TA RME perde automaticamente la qualità di socio.',
            '1. Ammissione: l’ammissione è decisa dal Comitato previa domanda scritta. Una domanda di ammissione può essere rifiutata senza indicazione dei motivi.',
            '2. Dimissioni: ogni socio attivo può recedere dall’ASTA per la fine di un anno civile con un preavviso scritto di almeno 30 giorni inviato al Comitato.',
            '3. Esclusione: il Comitato può escludere qualsiasi socio attivo che non adempia più i criteri d’ammissione quale socio e/o che violi lo Statuto, e/o che violi il Codice Etico dell’ASTA e/o danneggi la reputazione dell’ASTA e/o violi le norme deontologiche RME. Il socio attivo oggetto di una decisione di esclusione può ricorrere presso la successiva Assemblea sociale entro 30 giorni dalla notifica tramite lettera raccomandata al Comitato.',
            'Il mancato pagamento della quota associativa, nonostante il richiamo, può comportare l’esclusione senza diritto di ricorso.',
            '# Socio passivo (sostenitore)',
            'Può essere ammessa come socio passivo (sostenitore) qualunque persona fisica o giuridica che intende sostenere gli scopi e le attività dell’ASTA senza esercitare la pratica professionale. Questo a sola discrezione del Comitato che deciderà al riguardo in maniera inappellabile.',
            '1. Ammissione: l’ammissione è decisa dal Comitato previa domanda scritta. Una domanda di ammissione può essere rifiutata senza indicazione dei motivi.',
            '2. Dimissioni: ogni socio passivo (sostenitore) può recedere dall’ASTA in ogni momento.',
            '3. Esclusione: il Comitato può escludere qualsiasi socio passivo (sostenitore) che non adempia più i criteri d’ammissione quale socio e/o che violi lo Statuto, e/o che violi il Codice Etico dell’ASTA e/o danneggi la reputazione dell’ASTA e/o violi le norme deontologiche RME e/o per qualsiasi altro motivo, nessuno escluso. La decisione è inappellabile.',
          ],
        },
      ],
    },
    {
      heading: 'III. Organi dell’ASTA',
      articles: [
        {
          title: 'Art. 5. Organi',
          paragraphs: [
            'Gli organi dell’ASTA sono:',
            '• a) l’Assemblea sociale;',
            '• b) il Comitato direttivo;',
            '• c) l’Organo di revisione interno.',
          ],
        },
        {
          title: 'Art. 6. Assemblea sociale',
          paragraphs: [
            '1. L’Assemblea sociale è l’organo supremo dell’ASTA, ha luogo ogni anno su convocazione del Comitato; può tenersi in presenza e/o tramite videoconferenza, secondo quanto deciso dal Comitato.',
            '2. Competenze dell’Assemblea: modifica dello statuto, decidere sui reclami nelle decisioni di esclusione di soci, determinazione del contributo annuale, approvazione dei conti, elezione e revoca dei membri del Comitato, nonché sorveglianza e discarico per il loro operato, elezione e revoca dell’organo di revisione interno e discarico per suo operato.',
            '3. Le decisioni vengono prese a maggioranza semplice dei voti espressi, salvo diversa disposizione statutaria.',
            '4. Un’Assemblea sociale straordinaria deve essere convocata se il Comitato o un quinto dei membri lo richiede. Deve aver luogo entro tre mesi dalla richiesta.',
            '5. La convocazione deve essere inviata per e-mail almeno 20 giorni prima della data dell’assemblea e indicare l’ordine del giorno.',
            '6. Ogni socio (attivo o passivo) può presentare proposte da inserire all’ordine del giorno, a condizione che siano comunicate al Comitato con almeno 10 giorni di anticipo.',
          ],
        },
        {
          title: 'Art. 7. Comitato',
          paragraphs: [
            '1. Il Comitato è composto da almeno 3 membri (Presidente, Vicepresidente, Segretaria e Tesoriera) eletti dall’Assemblea sociale per un mandato di 2 anni, rieleggibili.',
            '2. Il Comitato gestisce gli affari correnti, rappresenta l’ASTA verso l’esterno e organizza le attività principali (supervisioni, gruppi di lavoro, iniziative pubbliche e applicazione del Codice Etico dell’ASTA).',
          ],
        },
        {
          title: 'Art. 8. Presidenza',
          paragraphs: [
            'La seduta è diretta dalla presidenza del comitato o, in caso di impedimento, da un altro membro del comitato. La presidenza designa le scrutatrici o gli scrutatori e la persona incaricata del verbale.',
          ],
        },
        {
          title: 'Art. 9. Rappresentanza',
          paragraphs: [
            'Un membro può farsi rappresentare da un altro membro mediante delega scritta. Un membro può rappresentare al massimo tre altri membri.',
          ],
        },
        {
          title: 'Art. 10. Ordine del giorno',
          paragraphs: [
            'Le decisioni possono essere prese solo sugli oggetti figuranti nell’ordine del giorno inviato con la convocazione, salvo se tutti i membri sono presenti.',
          ],
        },
        {
          title: 'Art. 11. Diritto di voto',
          paragraphs: [
            'Ogni socio attivo dispone di un voto. I soci passivi (sostenitori) non hanno diritto di voto.',
          ],
        },
        {
          title: 'Art. 12. Decisioni',
          paragraphs: [
            'Le decisioni sono prese a maggioranza dei voti espressi. La presidenza vota e decide in caso di parità.',
          ],
        },
      ],
    },
    {
      heading: 'IV. Risorse finanziarie e responsabilità',
      articles: [
        {
          title: 'Art. 13. Risorse',
          paragraphs: [
            'Le entrate dell’ASTA sono costituite da:',
            '• quote associative annuali: ogni socio attivo è tenuto a pagare una quota annuale fissata dall’Assemblea sociale. Il primo anno di adesione, la quota è pagata per intero indipendentemente dalla data di entrata nell’ASTA. Oltre alla quota annuale, non vi è l’obbligo di effettuare altri versamenti suppletivi;',
            '• eventuali ricavi del patrimonio sociale;',
            '• eventuali ricavi dell’attività sociale, tra cui attività di supervisione ed eventi;',
            '• eventuali donazioni, contributi pubblici, privati e sponsorizzazioni.',
            'I soci passivi (sostenitori) non hanno l’obbligo di pagare una quota annuale.',
          ],
        },
        {
          title: 'Art. 14. Rimborsi spese',
          paragraphs: [
            'Eventuali spese vive fatte da membri del Comitato in nome e per conto e/o a favore di ASTA possono essere rimborsate agli stessi a condizione che siano documentate e riconosciute dal Comitato. Il rimborso è effettuato compatibilmente con le disponibilità finanziarie dell’ASTA e non costituisce distribuzione di utili.',
            'Riservati detti rimborsi spese, ogni attività espletata da soci e/o membri di Comitato è espletata a titolo gratuito per cui è vietato ogni tipo di compenso come segnatamente gettoni, compensi e altre forme di indennità.',
          ],
        },
        {
          title: 'Art. 15. Responsabilità',
          paragraphs: [
            'Per gli impegni assunti dall’ASTA risponde unicamente il patrimonio sociale. È esclusa qualsiasi responsabilità personale dei soci.',
          ],
        },
      ],
    },
    {
      heading: 'V. Disposizioni finali',
      articles: [
        {
          title: 'Art. 16. Scioglimento',
          paragraphs: [
            'Lo scioglimento dell’ASTA può essere deliberato solo da un’Assemblea sociale straordinaria con la maggioranza dei due terzi dei votanti. In caso di scioglimento, l’eventuale patrimonio residuo non sarà redistribuito tra i soci ma sarà devoluto obbligatoriamente a un ente con finalità analoghe.',
            'Qualora ASTA ottenga un’esenzione fiscale, in caso di scioglimento l’eventuale patrimonio residuo non sarà redistribuito tra i soci ma sarà devoluto obbligatoriamente a un altro ente svizzero esente da imposte che persegue scopi analoghi.',
          ],
        },
        {
          title: 'Art. 17. Entrata in vigore',
          paragraphs: [
            'Il presente Statuto, datato 04.09.2026, è stato approvato nell’Assemblea Costitutiva del 04.09.2026 a Bellinzona.',
            'Luogo e data: Bellinzona, 04.09.2026',
          ],
        },
      ],
    },
  ],
};

const FR: StatutoDoc = {
  navLabel: 'Statuts',
  metaTitle: 'Statuts – ASTA',
  pageTitle: 'Statuts',
  orgTitle: 'Association Suisse de Training Autogène (ASTA)',
  notice:
    'Traduction de courtoisie. Le texte original des statuts n’est disponible qu’en italien.',
  backLabel: 'Retour à l’accueil',
  sections: [
    {
      heading: 'I. Nom, siège et but',
      articles: [
        {
          title: 'Art. 1. Nom et siège',
          paragraphs: [
            '1. Sous la dénomination Association Suisse de Training Autogène (ASTA) (ci-après simplement « ASTA ») est constituée une association à but non lucratif au sens des art. 60 ss du Code civil suisse.',
            '2. Le siège juridique de l’association est fixé à Lugano (canton du Tessin) et peut être transféré en tout autre lieu de Suisse.',
            '3. L’association est constituée pour une durée indéterminée.',
          ],
        },
        {
          title: 'Art. 2. But',
          paragraphs: [
            'L’association a pour but de promouvoir le Training Autogène (TA) et de défendre professionnellement ses membres, en favorisant la cohésion interne et en renforçant la notoriété et la qualité de la pratique.',
            'Plus précisément, l’association s’occupe de la diffusion du Training Autogène (TA), en promouvant la connaissance et la bonne application du TA, en favorisant la prise de conscience de ses bienfaits psychophysiques et la diffusion d’informations scientifiquement fondées.',
            'L’association s’occupe également de la promotion, en organisant des séminaires, manifestations, événements et publications pour les membres et pour le public ; de l’échange professionnel, en créant des espaces structurés de discussion et d’intervision entre professionnels qualifiés, destinés à confronter expériences pratiques, cas et aspects méthodologiques, dans le plein respect de la confidentialité et de la déontologie ; et de la supervision professionnelle, en organisant des rencontres de supervision individuelle et de groupe afin de garantir la haute qualité de l’application du TA et de soutenir les compétences des membres.',
            'L’association s’occupe en outre de standardisation et d’éthique, en définissant des critères communs pour la pratique du TA au Tessin et en Suisse, en établissant des standards de qualité et des principes éthiques partagés pour protéger les praticiens et les bénéficiaires ; de collaboration institutionnelle, en favorisant la coopération avec les organismes de santé, les institutions, les assureurs et les réseaux professionnels, en contribuant à la reconnaissance du TA dans les parcours de prévention et de bien-être complémentaire ; de soutien auprès des registres et des caisses maladie, en dialoguant et en collaborant avec les organismes d’accréditation de la médecine complémentaire (RME/EMR, ASCA, SNE/EGK), en facilitant le maintien des exigences et la reconnaissance auprès des assurances complémentaires et de la valeur sociale et sanitaire ; et de la réponse aux besoins de la communauté, en offrant des outils non invasifs, sûrs et orientés vers la gestion du stress et des tensions psychophysiques.',
            'L’association poursuit un but d’utilité publique et peut entreprendre toute activité propre à faciliter la réalisation de ses objectifs.',
          ],
        },
      ],
    },
    {
      heading: 'II. Membres',
      articles: [
        {
          title: 'Art. 3. Catégories de membres',
          paragraphs: [
            'Il existe 2 catégories de membres :',
            '• Membres actifs : personnes physiques qualifiées, admises par le Comité, qui remplissent les critères d’admission prévus à l’art. 4 des présents statuts.',
            '• Membres passifs (soutiens) : personnes physiques ou morales qui souhaitent soutenir les buts et les activités de l’ASTA sans exercer la pratique professionnelle et qui sont admises comme membres passifs (soutiens) conformément à l’art. 4 des présents statuts.',
          ],
        },
        {
          title: 'Art. 4. Admission, démission et exclusion',
          paragraphs: [
            '# Membre actif',
            'Peut être admise comme membre actif toute personne physique autorisée à porter le titre de Thérapeute complémentaire de TA RME. Celui qui ne porte plus – pour quelque raison que ce soit (non-renouvellement, retrait, etc.) – le titre de Thérapeute complémentaire de TA RME perd automatiquement la qualité de membre.',
            '1. Admission : l’admission est décidée par le Comité sur demande écrite. Une demande d’admission peut être refusée sans indication de motifs.',
            '2. Démission : tout membre actif peut quitter l’ASTA pour la fin d’une année civile moyennant un préavis écrit d’au moins 30 jours adressé au Comité.',
            '3. Exclusion : le Comité peut exclure tout membre actif qui ne remplit plus les critères d’admission en tant que membre et/ou qui viole les statuts, et/ou qui viole le Code éthique de l’ASTA et/ou porte atteinte à la réputation de l’ASTA et/ou viole les normes déontologiques du RME. Le membre actif visé par une décision d’exclusion peut recourir auprès de la prochaine Assemblée générale dans un délai de 30 jours dès la notification, par lettre recommandée adressée au Comité.',
            'Le non-paiement de la cotisation, malgré rappel, peut entraîner l’exclusion sans droit de recours.',
            '# Membre passif (soutien)',
            'Peut être admise comme membre passif (soutien) toute personne physique ou morale qui souhaite soutenir les buts et les activités de l’ASTA sans exercer la pratique professionnelle. Cela relève de la seule discrétion du Comité, qui décidera à ce sujet de manière définitive.',
            '1. Admission : l’admission est décidée par le Comité sur demande écrite. Une demande d’admission peut être refusée sans indication de motifs.',
            '2. Démission : tout membre passif (soutien) peut quitter l’ASTA à tout moment.',
            '3. Exclusion : le Comité peut exclure tout membre passif (soutien) qui ne remplit plus les critères d’admission en tant que membre et/ou qui viole les statuts, et/ou qui viole le Code éthique de l’ASTA et/ou porte atteinte à la réputation de l’ASTA et/ou viole les normes déontologiques du RME et/ou pour tout autre motif, sans exception. La décision est définitive.',
          ],
        },
      ],
    },
    {
      heading: 'III. Organes de l’ASTA',
      articles: [
        {
          title: 'Art. 5. Organes',
          paragraphs: [
            'Les organes de l’ASTA sont :',
            '• a) l’Assemblée générale ;',
            '• b) le Comité directeur ;',
            '• c) l’Organe de révision interne.',
          ],
        },
        {
          title: 'Art. 6. Assemblée générale',
          paragraphs: [
            '1. L’Assemblée générale est l’organe suprême de l’ASTA ; elle a lieu chaque année sur convocation du Comité et peut se tenir en présentiel et/ou par visioconférence, selon la décision du Comité.',
            '2. Compétences de l’Assemblée : modification des statuts, décision sur les recours contre les décisions d’exclusion de membres, fixation de la cotisation annuelle, approbation des comptes, élection et révocation des membres du Comité ainsi que surveillance et décharge de leur activité, élection et révocation de l’organe de révision interne et décharge de son activité.',
            '3. Les décisions sont prises à la majorité simple des voix exprimées, sauf disposition statutaire contraire.',
            '4. Une Assemblée générale extraordinaire doit être convoquée si le Comité ou un cinquième des membres le demande. Elle doit avoir lieu dans les trois mois suivant la demande.',
            '5. La convocation doit être envoyée par e-mail au moins 20 jours avant la date de l’assemblée et indiquer l’ordre du jour.',
            '6. Chaque membre (actif ou passif) peut présenter des propositions à inscrire à l’ordre du jour, à condition qu’elles soient communiquées au Comité au moins 10 jours à l’avance.',
          ],
        },
        {
          title: 'Art. 7. Comité',
          paragraphs: [
            '1. Le Comité est composé d’au moins 3 membres (Présidente, Vice-présidente, Secrétaire et Trésorière) élus par l’Assemblée générale pour un mandat de 2 ans, rééligibles.',
            '2. Le Comité gère les affaires courantes, représente l’ASTA vis-à-vis de l’extérieur et organise les activités principales (supervisions, groupes de travail, initiatives publiques et application du Code éthique de l’ASTA).',
          ],
        },
        {
          title: 'Art. 8. Présidence',
          paragraphs: [
            'La séance est dirigée par la présidence du comité ou, en cas d’empêchement, par un autre membre du comité. La présidence désigne les scrutateurs ou scrutatrices et la personne chargée du procès-verbal.',
          ],
        },
        {
          title: 'Art. 9. Représentation',
          paragraphs: [
            'Un membre peut se faire représenter par un autre membre au moyen d’une procuration écrite. Un membre peut représenter au maximum trois autres membres.',
          ],
        },
        {
          title: 'Art. 10. Ordre du jour',
          paragraphs: [
            'Les décisions ne peuvent être prises que sur les objets figurant à l’ordre du jour envoyé avec la convocation, sauf si tous les membres sont présents.',
          ],
        },
        {
          title: 'Art. 11. Droit de vote',
          paragraphs: [
            'Chaque membre actif dispose d’une voix. Les membres passifs (soutiens) n’ont pas le droit de vote.',
          ],
        },
        {
          title: 'Art. 12. Décisions',
          paragraphs: [
            'Les décisions sont prises à la majorité des voix exprimées. La présidence vote et tranche en cas d’égalité.',
          ],
        },
      ],
    },
    {
      heading: 'IV. Ressources financières et responsabilité',
      articles: [
        {
          title: 'Art. 13. Ressources',
          paragraphs: [
            'Les recettes de l’ASTA sont constituées par :',
            '• les cotisations annuelles : chaque membre actif est tenu de payer une cotisation annuelle fixée par l’Assemblée générale. La première année d’adhésion, la cotisation est due en entier, indépendamment de la date d’entrée dans l’ASTA. Outre la cotisation annuelle, il n’existe aucune obligation d’effectuer d’autres versements supplémentaires ;',
            '• les éventuels revenus du patrimoine de l’association ;',
            '• les éventuels revenus de l’activité de l’association, notamment les activités de supervision et les événements ;',
            '• les éventuels dons, contributions publiques et privées et parrainages.',
            'Les membres passifs (soutiens) ne sont pas tenus de payer une cotisation annuelle.',
          ],
        },
        {
          title: 'Art. 14. Remboursement des frais',
          paragraphs: [
            'Les frais effectifs engagés par des membres du Comité au nom et pour le compte et/ou en faveur de l’ASTA peuvent leur être remboursés, à condition d’être documentés et reconnus par le Comité. Le remboursement est effectué dans la mesure des disponibilités financières de l’ASTA et ne constitue pas une distribution de bénéfices.',
            'Sous réserve de ces remboursements de frais, toute activité accomplie par des membres et/ou des membres du Comité est exercée à titre gratuit ; est donc interdite toute forme de rémunération, notamment jetons de présence, honoraires et autres formes d’indemnités.',
          ],
        },
        {
          title: 'Art. 15. Responsabilité',
          paragraphs: [
            'Seul le patrimoine de l’association répond des engagements pris par l’ASTA. Toute responsabilité personnelle des membres est exclue.',
          ],
        },
      ],
    },
    {
      heading: 'V. Dispositions finales',
      articles: [
        {
          title: 'Art. 16. Dissolution',
          paragraphs: [
            'La dissolution de l’ASTA ne peut être décidée que par une Assemblée générale extraordinaire à la majorité des deux tiers des votants. En cas de dissolution, l’éventuel patrimoine restant ne sera pas redistribué entre les membres, mais sera obligatoirement attribué à une entité poursuivant des buts analogues.',
            'Si l’ASTA obtient une exonération fiscale, en cas de dissolution l’éventuel patrimoine restant ne sera pas redistribué entre les membres, mais sera obligatoirement attribué à une autre entité suisse exonérée d’impôts poursuivant des buts analogues.',
          ],
        },
        {
          title: 'Art. 17. Entrée en vigueur',
          paragraphs: [
            'Les présents statuts, datés du 04.09.2026, ont été approuvés lors de l’Assemblée constitutive du 04.09.2026 à Bellinzone.',
            'Lieu et date : Bellinzone, 04.09.2026',
          ],
        },
      ],
    },
  ],
};

const DE: StatutoDoc = {
  navLabel: 'Statuten',
  metaTitle: 'Statuten – ASTA',
  pageTitle: 'Statuten',
  orgTitle: 'Schweizerische Vereinigung für Autogenes Training (ASTA)',
  notice:
    'Übersetzung als Orientierungshilfe. Der Originaltext der Statuten ist nur auf Italienisch verfügbar.',
  backLabel: 'Zurück zur Startseite',
  sections: [
    {
      heading: 'I. Name, Sitz und Zweck',
      articles: [
        {
          title: 'Art. 1. Name und Sitz',
          paragraphs: [
            '1. Unter der Bezeichnung Schweizerische Vereinigung für Autogenes Training (ASTA) (nachfolgend einfach «ASTA») besteht ein Verein ohne Erwerbszweck im Sinne von Art. 60 ff. des Schweizerischen Zivilgesetzbuches.',
            '2. Der rechtliche Sitz des Vereins befindet sich in Lugano (Kanton Tessin) und kann an einen beliebigen anderen Ort in der Schweiz verlegt werden.',
            '3. Der Verein ist auf unbestimmte Dauer errichtet.',
          ],
        },
        {
          title: 'Art. 2. Zweck',
          paragraphs: [
            'Der Verein bezweckt die Förderung des Autogenen Trainings (AT) und die berufliche Interessenvertretung seiner Mitglieder, indem er den inneren Zusammenhalt fördert und die Bekanntheit und die Qualität der Praxis stärkt.',
            'Im Einzelnen befasst sich der Verein mit der Verbreitung des Autogenen Trainings (AT), indem er das Wissen über das AT und dessen korrekte Anwendung fördert, das Bewusstsein für die psychophysischen Vorteile stärkt und wissenschaftlich fundierte Informationen verbreitet.',
            'Der Verein befasst sich ebenso mit der Förderung, indem er Seminare, Veranstaltungen, Anlässe und Publikationen für die Mitglieder und die Öffentlichkeit organisiert; mit dem fachlichen Austausch, indem er strukturierte Räume für Diskussion und Intervision unter qualifizierten Fachpersonen schafft, die dem Austausch über praktische Erfahrungen, Fälle und methodische Aspekte dienen, unter vollständiger Wahrung der Vertraulichkeit und der Berufsethik; und mit der fachlichen Supervision, indem er Einzel- und Gruppensupervisionen organisiert, um die hohe Qualität der Anwendung des AT zu gewährleisten und die Kompetenzen der Mitglieder zu unterstützen.',
            'Der Verein befasst sich ferner mit Standardisierung und Ethik, indem er gemeinsame Kriterien für die Praxis des AT im Tessin und in der Schweiz festlegt und gemeinsame Qualitätsstandards und ethische Grundsätze zum Schutz der Praktizierenden und der Begünstigten aufstellt; mit der institutionellen Zusammenarbeit, indem er die Kooperation mit Gesundheitseinrichtungen, Institutionen, Versicherern und Berufsnetzwerken fördert und zur Anerkennung des AT in der Prävention und im komplementären Wohlbefinden beiträgt; mit der Unterstützung gegenüber Registern und Krankenkassen, indem er mit den Akkreditierungsstellen der Komplementärmedizin (RME/EMR, ASCA, SNE/EGK) im Dialog steht und zusammenarbeitet und die Erhaltung der Anforderungen sowie die Anerkennung durch die Zusatzversicherungen und den sozialen und gesundheitlichen Wert erleichtert; und mit dem Eingehen auf die Bedürfnisse der Gemeinschaft, indem er nicht-invasive, sichere und auf die Bewältigung von Stress und psychophysischen Spannungen ausgerichtete Instrumente anbietet.',
            'Der Verein verfolgt einen gemeinnützigen Zweck und kann jede Tätigkeit ausüben, die geeignet ist, die Erreichung seiner Ziele zu erleichtern.',
          ],
        },
      ],
    },
    {
      heading: 'II. Mitglieder',
      articles: [
        {
          title: 'Art. 3. Mitgliederkategorien',
          paragraphs: [
            'Es gibt 2 Mitgliederkategorien:',
            '• Aktivmitglieder: qualifizierte natürliche Personen, die vom Vorstand aufgenommen werden und die Aufnahmekriterien nach Art. 4 dieser Statuten erfüllen.',
            '• Passivmitglieder (Gönner): natürliche oder juristische Personen, die die Zwecke und Tätigkeiten der ASTA unterstützen möchten, ohne die berufliche Praxis auszuüben, und die gemäss Art. 4 dieser Statuten als Passivmitglieder (Gönner) aufgenommen werden.',
          ],
        },
        {
          title: 'Art. 4. Aufnahme, Austritt und Ausschluss',
          paragraphs: [
            '# Aktivmitglied',
            'Als Aktivmitglied kann jede natürliche Person aufgenommen werden, die berechtigt ist, den Titel Komplementärtherapeut/in AT RME zu führen. Wer den Titel Komplementärtherapeut/in AT RME – aus welchem Grund auch immer (fehlende Erneuerung, Entzug usw.) – nicht mehr führt, verliert automatisch die Mitgliedschaft.',
            '1. Aufnahme: Über die Aufnahme entscheidet der Vorstand auf schriftliches Gesuch hin. Ein Aufnahmegesuch kann ohne Angabe von Gründen abgelehnt werden.',
            '2. Austritt: Jedes Aktivmitglied kann auf Ende eines Kalenderjahres aus der ASTA austreten, mit einer schriftlichen Kündigungsfrist von mindestens 30 Tagen an den Vorstand.',
            '3. Ausschluss: Der Vorstand kann jedes Aktivmitglied ausschliessen, das die Aufnahmekriterien nicht mehr erfüllt und/oder die Statuten verletzt und/oder den Ethikkodex der ASTA verletzt und/oder dem Ansehen der ASTA schadet und/oder die berufsethischen Normen des RME verletzt. Das vom Ausschluss betroffene Aktivmitglied kann innert 30 Tagen nach der Mitteilung mittels eingeschriebenen Briefs an den Vorstand bei der nächsten Mitgliederversammlung Rekurs einlegen.',
            'Die Nichtzahlung des Mitgliederbeitrags trotz Mahnung kann zum Ausschluss ohne Rekursrecht führen.',
            '# Passivmitglied (Gönner)',
            'Als Passivmitglied (Gönner) kann jede natürliche oder juristische Person aufgenommen werden, die die Zwecke und Tätigkeiten der ASTA unterstützen möchte, ohne die berufliche Praxis auszuüben. Dies liegt im alleinigen Ermessen des Vorstands, der darüber endgültig entscheidet.',
            '1. Aufnahme: Über die Aufnahme entscheidet der Vorstand auf schriftliches Gesuch hin. Ein Aufnahmegesuch kann ohne Angabe von Gründen abgelehnt werden.',
            '2. Austritt: Jedes Passivmitglied (Gönner) kann jederzeit aus der ASTA austreten.',
            '3. Ausschluss: Der Vorstand kann jedes Passivmitglied (Gönner) ausschliessen, das die Aufnahmekriterien nicht mehr erfüllt und/oder die Statuten verletzt und/oder den Ethikkodex der ASTA verletzt und/oder dem Ansehen der ASTA schadet und/oder die berufsethischen Normen des RME verletzt und/oder aus jedem anderen Grund, ausnahmslos. Der Entscheid ist endgültig.',
          ],
        },
      ],
    },
    {
      heading: 'III. Organe der ASTA',
      articles: [
        {
          title: 'Art. 5. Organe',
          paragraphs: [
            'Die Organe der ASTA sind:',
            '• a) die Mitgliederversammlung;',
            '• b) der Vorstand;',
            '• c) die interne Revisionsstelle.',
          ],
        },
        {
          title: 'Art. 6. Mitgliederversammlung',
          paragraphs: [
            '1. Die Mitgliederversammlung ist das oberste Organ der ASTA; sie findet jährlich auf Einladung des Vorstands statt und kann, je nach Entscheid des Vorstands, vor Ort und/oder per Videokonferenz abgehalten werden.',
            '2. Zuständigkeiten der Versammlung: Änderung der Statuten, Entscheid über Rekurse gegen Ausschlussentscheide, Festlegung des Jahresbeitrags, Genehmigung der Rechnung, Wahl und Abberufung der Vorstandsmitglieder sowie Aufsicht und Entlastung für deren Tätigkeit, Wahl und Abberufung der internen Revisionsstelle und Entlastung für deren Tätigkeit.',
            '3. Die Beschlüsse werden mit der einfachen Mehrheit der abgegebenen Stimmen gefasst, sofern die Statuten nichts anderes bestimmen.',
            '4. Eine ausserordentliche Mitgliederversammlung muss einberufen werden, wenn der Vorstand oder ein Fünftel der Mitglieder dies verlangt. Sie muss innert drei Monaten nach dem Begehren stattfinden.',
            '5. Die Einladung muss mindestens 20 Tage vor dem Datum der Versammlung per E-Mail versandt werden und die Traktandenliste enthalten.',
            '6. Jedes Mitglied (aktiv oder passiv) kann Anträge zur Aufnahme in die Traktandenliste einreichen, sofern diese dem Vorstand mindestens 10 Tage im Voraus mitgeteilt werden.',
          ],
        },
        {
          title: 'Art. 7. Vorstand',
          paragraphs: [
            '1. Der Vorstand besteht aus mindestens 3 Mitgliedern (Präsidentin, Vizepräsidentin, Aktuarin und Kassierin), die von der Mitgliederversammlung für eine Amtsdauer von 2 Jahren gewählt werden und wiederwählbar sind.',
            '2. Der Vorstand führt die laufenden Geschäfte, vertritt die ASTA nach aussen und organisiert die Haupttätigkeiten (Supervisionen, Arbeitsgruppen, öffentliche Initiativen und Anwendung des Ethikkodex der ASTA).',
          ],
        },
        {
          title: 'Art. 8. Vorsitz',
          paragraphs: [
            'Die Sitzung wird vom Vorsitz des Vorstands oder, bei Verhinderung, von einem anderen Vorstandsmitglied geleitet. Der Vorsitz bestimmt die Stimmenzählerinnen oder Stimmenzähler und die mit dem Protokoll beauftragte Person.',
          ],
        },
        {
          title: 'Art. 9. Vertretung',
          paragraphs: [
            'Ein Mitglied kann sich mittels schriftlicher Vollmacht von einem anderen Mitglied vertreten lassen. Ein Mitglied kann höchstens drei andere Mitglieder vertreten.',
          ],
        },
        {
          title: 'Art. 10. Traktandenliste',
          paragraphs: [
            'Beschlüsse können nur über Gegenstände gefasst werden, die auf der mit der Einladung versandten Traktandenliste stehen, ausser wenn alle Mitglieder anwesend sind.',
          ],
        },
        {
          title: 'Art. 11. Stimmrecht',
          paragraphs: [
            'Jedes Aktivmitglied hat eine Stimme. Die Passivmitglieder (Gönner) haben kein Stimmrecht.',
          ],
        },
        {
          title: 'Art. 12. Beschlüsse',
          paragraphs: [
            'Die Beschlüsse werden mit der Mehrheit der abgegebenen Stimmen gefasst. Bei Stimmengleichheit gibt der Vorsitz den Stichentscheid.',
          ],
        },
      ],
    },
    {
      heading: 'IV. Finanzielle Mittel und Haftung',
      articles: [
        {
          title: 'Art. 13. Mittel',
          paragraphs: [
            'Die Einnahmen der ASTA bestehen aus:',
            '• jährlichen Mitgliederbeiträgen: Jedes Aktivmitglied ist verpflichtet, einen von der Mitgliederversammlung festgelegten Jahresbeitrag zu bezahlen. Im ersten Jahr der Mitgliedschaft wird der Beitrag unabhängig vom Eintrittsdatum in die ASTA in voller Höhe bezahlt. Über den Jahresbeitrag hinaus besteht keine Pflicht zu weiteren Zahlungen;',
            '• allfälligen Erträgen des Vereinsvermögens;',
            '• allfälligen Erträgen aus der Vereinstätigkeit, darunter Supervisionstätigkeiten und Veranstaltungen;',
            '• allfälligen Spenden, öffentlichen und privaten Beiträgen und Sponsoring.',
            'Die Passivmitglieder (Gönner) sind nicht verpflichtet, einen Jahresbeitrag zu bezahlen.',
          ],
        },
        {
          title: 'Art. 14. Spesenvergütung',
          paragraphs: [
            'Effektive Auslagen, die Vorstandsmitglieder im Namen und für Rechnung und/oder zugunsten der ASTA tätigen, können ihnen vergütet werden, sofern sie belegt und vom Vorstand anerkannt sind. Die Vergütung erfolgt im Rahmen der finanziellen Möglichkeiten der ASTA und stellt keine Gewinnausschüttung dar.',
            'Vorbehältlich dieser Spesenvergütungen erfolgt jede von Mitgliedern und/oder Vorstandsmitgliedern geleistete Tätigkeit unentgeltlich; jede Form von Entschädigung, namentlich Sitzungsgelder, Honorare und andere Vergütungen, ist untersagt.',
          ],
        },
        {
          title: 'Art. 15. Haftung',
          paragraphs: [
            'Für die von der ASTA eingegangenen Verpflichtungen haftet ausschliesslich das Vereinsvermögen. Jede persönliche Haftung der Mitglieder ist ausgeschlossen.',
          ],
        },
      ],
    },
    {
      heading: 'V. Schlussbestimmungen',
      articles: [
        {
          title: 'Art. 16. Auflösung',
          paragraphs: [
            'Die Auflösung der ASTA kann nur von einer ausserordentlichen Mitgliederversammlung mit der Mehrheit von zwei Dritteln der Stimmenden beschlossen werden. Im Fall der Auflösung wird ein allfälliges Restvermögen nicht unter den Mitgliedern verteilt, sondern zwingend einer Organisation mit ähnlichen Zwecken zugewendet.',
            'Sollte die ASTA eine Steuerbefreiung erlangen, wird im Fall der Auflösung ein allfälliges Restvermögen nicht unter den Mitgliedern verteilt, sondern zwingend einer anderen steuerbefreiten schweizerischen Organisation zugewendet, die ähnliche Zwecke verfolgt.',
          ],
        },
        {
          title: 'Art. 17. Inkrafttreten',
          paragraphs: [
            'Die vorliegenden Statuten, datiert vom 04.09.2026, wurden an der Gründungsversammlung vom 04.09.2026 in Bellinzona genehmigt.',
            'Ort und Datum: Bellinzona, 04.09.2026',
          ],
        },
      ],
    },
  ],
};

const EN: StatutoDoc = {
  navLabel: 'Statutes',
  metaTitle: 'Statutes – ASTA',
  pageTitle: 'Statutes',
  orgTitle: 'Swiss Association of Autogenic Training (ASTA)',
  notice:
    'Courtesy translation. The original text of the statutes is available in Italian only.',
  backLabel: 'Back to home',
  sections: [
    {
      heading: 'I. Name, seat and purpose',
      articles: [
        {
          title: 'Art. 1. Name and seat',
          paragraphs: [
            '1. Under the name Swiss Association of Autogenic Training (ASTA) (hereinafter simply “ASTA”), a non-profit association is established pursuant to Art. 60 et seq. of the Swiss Civil Code.',
            '2. The legal seat of the association is in Lugano (Canton Ticino) and may be transferred to any other place in Switzerland.',
            '3. The association is established for an unlimited duration.',
          ],
        },
        {
          title: 'Art. 2. Purpose',
          paragraphs: [
            'The purpose of the association is to promote Autogenic Training (AT) and to protect its members professionally, fostering internal cohesion and strengthening the visibility and quality of the practice.',
            'Specifically, the association is concerned with the dissemination of Autogenic Training (AT), promoting knowledge and correct application of AT, raising awareness of its psychophysical benefits and spreading scientifically grounded information.',
            'The association is likewise concerned with promotion, by organising seminars, events and publications for members and the public; with professional exchange, by creating structured spaces for discussion and peer consultation among qualified professionals, aimed at comparing practical experiences, cases and methodological aspects, in full respect of confidentiality and professional ethics; and with professional supervision, by organising individual and group supervision meetings to ensure the high quality of AT application and to support members’ skills.',
            'The association is also concerned with standardisation and ethics, by defining common criteria for the practice of AT in Ticino and in Switzerland and establishing shared quality standards and ethical principles to protect practitioners and beneficiaries; with institutional collaboration, by fostering cooperation with health bodies, institutions, insurers and professional networks and contributing to the recognition of AT in prevention and complementary wellbeing pathways; with support in relation to registers and health insurers, by engaging and collaborating with the accreditation bodies of complementary medicine (RME/EMR, ASCA, SNE/EGK) and facilitating the maintenance of requirements and recognition for complementary insurance and for its social and health value; and with responding to community needs, by offering non-invasive, safe tools oriented to managing stress and psychophysical tension.',
            'The association pursues a public-benefit purpose and may undertake any activity suitable to facilitate the achievement of its objectives.',
          ],
        },
      ],
    },
    {
      heading: 'II. Members',
      articles: [
        {
          title: 'Art. 3. Categories of members',
          paragraphs: [
            'There are 2 categories of members:',
            '• Active members: qualified natural persons admitted by the Committee who meet the admission criteria set out in Art. 4 of these Statutes.',
            '• Passive members (supporters): natural or legal persons who wish to support the purposes and activities of ASTA without practising professionally and who are admitted as passive members (supporters) pursuant to Art. 4 of these Statutes.',
          ],
        },
        {
          title: 'Art. 4. Admission, resignation and exclusion',
          paragraphs: [
            '# Active member',
            'Any natural person authorised to hold the title of Complementary Therapist AT RME may be admitted as an active member. Anyone who no longer holds the title of Complementary Therapist AT RME – for any reason (non-renewal, revocation, etc.) – automatically loses membership.',
            '1. Admission: admission is decided by the Committee upon written application. An application for admission may be rejected without stating reasons.',
            '2. Resignation: every active member may withdraw from ASTA at the end of a calendar year by giving the Committee at least 30 days’ written notice.',
            '3. Exclusion: the Committee may exclude any active member who no longer meets the admission criteria and/or violates the Statutes, and/or violates the ASTA Code of Ethics and/or damages the reputation of ASTA and/or violates the RME professional ethics rules. An active member subject to an exclusion decision may appeal to the next General Assembly within 30 days of notification, by registered letter to the Committee.',
            'Failure to pay the membership fee, despite a reminder, may result in exclusion without right of appeal.',
            '# Passive member (supporter)',
            'Any natural or legal person who wishes to support the purposes and activities of ASTA without practising professionally may be admitted as a passive member (supporter). This is at the sole discretion of the Committee, whose decision is final.',
            '1. Admission: admission is decided by the Committee upon written application. An application for admission may be rejected without stating reasons.',
            '2. Resignation: every passive member (supporter) may withdraw from ASTA at any time.',
            '3. Exclusion: the Committee may exclude any passive member (supporter) who no longer meets the admission criteria and/or violates the Statutes, and/or violates the ASTA Code of Ethics and/or damages the reputation of ASTA and/or violates the RME professional ethics rules and/or for any other reason, without exception. The decision is final.',
          ],
        },
      ],
    },
    {
      heading: 'III. Bodies of ASTA',
      articles: [
        {
          title: 'Art. 5. Bodies',
          paragraphs: [
            'The bodies of ASTA are:',
            '• a) the General Assembly;',
            '• b) the Executive Committee;',
            '• c) the internal auditing body.',
          ],
        },
        {
          title: 'Art. 6. General Assembly',
          paragraphs: [
            '1. The General Assembly is the supreme body of ASTA; it is held every year upon convocation by the Committee and may take place in person and/or by videoconference, as decided by the Committee.',
            '2. Powers of the Assembly: amendment of the statutes, deciding on appeals against member exclusion decisions, setting the annual contribution, approval of the accounts, election and removal of Committee members as well as oversight and discharge for their work, election and removal of the internal auditing body and discharge for its work.',
            '3. Decisions are taken by simple majority of the votes cast, unless the statutes provide otherwise.',
            '4. An extraordinary General Assembly must be convened if the Committee or one fifth of the members so request. It must be held within three months of the request.',
            '5. The notice of meeting must be sent by e-mail at least 20 days before the date of the assembly and state the agenda.',
            '6. Every member (active or passive) may submit proposals for the agenda, provided they are communicated to the Committee at least 10 days in advance.',
          ],
        },
        {
          title: 'Art. 7. Committee',
          paragraphs: [
            '1. The Committee consists of at least 3 members (President, Vice-President, Secretary and Treasurer) elected by the General Assembly for a term of 2 years, and may be re-elected.',
            '2. The Committee manages current affairs, represents ASTA externally and organises the main activities (supervision, working groups, public initiatives and application of the ASTA Code of Ethics).',
          ],
        },
        {
          title: 'Art. 8. Chair',
          paragraphs: [
            'The meeting is chaired by the Committee’s presidency or, in case of impediment, by another Committee member. The chair appoints the tellers and the person in charge of the minutes.',
          ],
        },
        {
          title: 'Art. 9. Representation',
          paragraphs: [
            'A member may be represented by another member by written proxy. A member may represent no more than three other members.',
          ],
        },
        {
          title: 'Art. 10. Agenda',
          paragraphs: [
            'Decisions may only be taken on items on the agenda sent with the notice of meeting, unless all members are present.',
          ],
        },
        {
          title: 'Art. 11. Voting rights',
          paragraphs: [
            'Each active member has one vote. Passive members (supporters) have no voting rights.',
          ],
        },
        {
          title: 'Art. 12. Decisions',
          paragraphs: [
            'Decisions are taken by majority of the votes cast. The chair has the casting vote in the event of a tie.',
          ],
        },
      ],
    },
    {
      heading: 'IV. Financial resources and liability',
      articles: [
        {
          title: 'Art. 13. Resources',
          paragraphs: [
            'The income of ASTA consists of:',
            '• annual membership fees: every active member must pay an annual fee set by the General Assembly. In the first year of membership, the fee is paid in full regardless of the date of joining ASTA. Beyond the annual fee, there is no obligation to make additional payments;',
            '• any income from the association’s assets;',
            '• any income from the association’s activities, including supervision activities and events;',
            '• any donations, public and private contributions and sponsorships.',
            'Passive members (supporters) are not obliged to pay an annual fee.',
          ],
        },
        {
          title: 'Art. 14. Reimbursement of expenses',
          paragraphs: [
            'Out-of-pocket expenses incurred by Committee members in the name and on behalf of and/or for the benefit of ASTA may be reimbursed to them, provided they are documented and recognised by the Committee. Reimbursement is made in line with ASTA’s financial availability and does not constitute a distribution of profits.',
            'Subject to such reimbursement of expenses, all activity carried out by members and/or Committee members is performed free of charge; any form of remuneration, in particular attendance fees, fees and other forms of compensation, is therefore prohibited.',
          ],
        },
        {
          title: 'Art. 15. Liability',
          paragraphs: [
            'Only the association’s assets are liable for the commitments undertaken by ASTA. Any personal liability of the members is excluded.',
          ],
        },
      ],
    },
    {
      heading: 'V. Final provisions',
      articles: [
        {
          title: 'Art. 16. Dissolution',
          paragraphs: [
            'The dissolution of ASTA may only be resolved by an extraordinary General Assembly with a two-thirds majority of the votes cast. In the event of dissolution, any remaining assets will not be distributed among the members but will necessarily be transferred to an entity with similar purposes.',
            'Should ASTA obtain a tax exemption, in the event of dissolution any remaining assets will not be distributed among the members but will necessarily be transferred to another Swiss tax-exempt entity pursuing similar purposes.',
          ],
        },
        {
          title: 'Art. 17. Entry into force',
          paragraphs: [
            'These Statutes, dated 04.09.2026, were approved at the Constituent Assembly of 04.09.2026 in Bellinzona.',
            'Place and date: Bellinzona, 04.09.2026',
          ],
        },
      ],
    },
  ],
};

export const STATUTO: Record<Lang, StatutoDoc> = {
  it: IT,
  fr: FR,
  de: DE,
  en: EN,
};
