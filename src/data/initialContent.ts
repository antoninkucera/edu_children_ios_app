import { Lesson, SubjectMeta } from '../types';

export const SUBJECTS: SubjectMeta[] = [
  // 2nd Grade Subjects (Matyáš)
  {
    id: 'matematika',
    name: 'Matematika (Matýsek)',
    grade: 2,
    color: 'from-amber-400 to-orange-500',
    iconName: 'Calculator',
    description: 'Počítání do 20 s přechodem přes desítku dle sešitu',
  },
  {
    id: 'anglictina',
    name: 'Angličtina (Kate & Happy House)',
    grade: 2,
    color: 'from-sky-400 to-blue-600',
    iconName: 'Languages',
    description: 'Kate English, poslech s porozuměním, fotbal a Happy House 2',
  },
  {
    id: 'prvouka',
    name: 'Prvouka (Já a můj svět)',
    grade: 2,
    color: 'from-emerald-400 to-green-600',
    iconName: 'Sprout',
    description: 'Cesta do školy, podzim v přírodě a první pomoc',
  },
  {
    id: 'basnicky',
    name: 'Básničky',
    grade: 2,
    color: 'from-pink-400 to-rose-500',
    iconName: 'BookHeart',
    description: 'Trénink paměti, rýmy a básně do školy',
  },

  // 5th Grade Subjects (Adélka)
  {
    id: 'vlastiveda',
    name: 'Vlastivěda',
    grade: 5,
    color: 'from-indigo-400 to-purple-600',
    iconName: 'MapPin',
    description: 'Historie ČR, panovníci, kraje a mapy',
  },
  {
    id: 'prirodoveda',
    name: 'Přírodověda',
    grade: 5,
    color: 'from-teal-400 to-emerald-600',
    iconName: 'Trees',
    description: 'Ekosystémy, lidské tělo, vesmír a neživá příroda',
  },
  {
    id: 'matematika',
    name: 'Matematika',
    grade: 5,
    color: 'from-amber-400 to-orange-500',
    iconName: 'Binary',
    description: 'Zlomky, geometrie, slovní úlohy a velká čísla',
  },
  {
    id: 'cesky-jazyk',
    name: 'Český jazyk',
    grade: 5,
    color: 'from-red-400 to-rose-600',
    iconName: 'BookOpen',
    description: 'Shoda podmětu s přísudkem, vyjmenovaná slova, větné členy',
  },
];

export const INITIAL_LESSONS: Lesson[] = [
  // =========================================================================
  // 2. TŘÍDA: ANGLIČTINA (KATE ENGLISH + HAPPY HOUSE 2 + POSLECH)
  // =========================================================================
  {
    id: 'g2_kate_football_food',
    subjectId: 'anglictina',
    grade: 2,
    title: 'Kate: Football English & Food (s poslechem)',
    description: 'Fotbalová hvězda, oblíbené jídlo a poslechová cvičení od lektorky Kate.',
    xpReward: 35,
    exercises: [
      {
        id: 'kate_l1',
        type: 'listening',
        audioText: 'My favourite pizza is salami and cheese.',
        instruction: 'Poslechni si větu a vyber správnou odpověď:',
        options: [
          'My favourite pizza is salami and cheese (Moje oblíbená pizza je salámová se sýrem)',
          'I like ham pizza with mushrooms (Mám rád šunkovou pizzu se žampiony)',
          'We will have pizza for dinner (Dneska budeme mít k večeři pizzu)',
          'I do not like pizza with cheese (Nemám rád pizzu se sýrem)',
        ],
        correctIndex: 0,
        explanation: '„My favourite pizza is salami and cheese“ = Moje oblíbená pizza je salámová se sýrem.',
      },
      {
        id: 'kate_l2',
        type: 'multiple_choice',
        question: 'Who is it? "He is 19. He is from Spain. He plays for FC Barcelona."',
        speechText: 'He is 19. He is from Spain. He plays for FC Barcelona.',
        options: [
          'Lamine Yamal (FC Barcelona, Spain)',
          'Cristiano Ronaldo (Al-Nassr, Portugal)',
          'Kylian Mbappé (Real Madrid, France)',
          'Lionel Messi (Inter Miami, Argentina)',
        ],
        correctIndex: 0,
        explanation: 'Ano! Lamine Yamal hraje za FC Barcelona a je ze Španělska.',
      },
      {
        id: 'kate_l3',
        type: 'listening',
        audioText: 'Potatoes and fishfingers.',
        instruction: 'Co lektorka Kate říká v nahrávce?',
        options: [
          'Potatoes and fishfingers (Brambory a rybí prsty)',
          'Rice and roast chicken (Rýže a kuřecí maso)',
          'Codfish with vegetables (Treska se zeleninou)',
          'French fries with ketchup (Hranolky s kečupem)',
        ],
        correctIndex: 0,
        explanation: '„Potatoes and fishfingers“ jsou brambory a rybí prsty.',
      },
      {
        id: 'kate_l4',
        type: 'matching',
        instruction: 'Spoj fotbalová a pocitová slovíčka z hodiny:',
        pairs: [
          { left: 'tired', right: 'unavený', leftSpeech: 'tired' },
          { left: 'fresh', right: 'čerstvý / plný sil', leftSpeech: 'fresh' },
          { left: 'sometimes', right: 'někdy', leftSpeech: 'sometimes' },
          { left: 'a football', right: 'fotbalový míč (kopačák)', leftSpeech: 'a football' },
        ],
      },
      {
        id: 'kate_l5',
        type: 'listening',
        audioText: 'He plays for the Wolves. He is from Czechia.',
        instruction: 'Poslechni si indicii o fotbalistovi:',
        options: [
          'He plays for the Wolves. He is from Czechia. (Hraje za Wolves a je z Česka)',
          'He plays for Barcelona. He is from Spain. (Hraje za Barcelonu a je ze Španělska)',
          'He plays for Al-Nassr. He is from Portugal. (Hraje za Al-Nassr v Saúdské Arábii)',
          'He plays for Sparta in Prague. (Hraje za Spartu v Praze)',
        ],
        correctIndex: 0,
        explanation: '„He plays for the Wolves. He is from Czechia.“ (např. Vladimír Coufal / Láďa Krejčí v Anglii).',
      },
    ],
  },
  {
    id: 'g2_kate_commands_games',
    subjectId: 'anglictina',
    grade: 2,
    title: 'Kate: Games, Instructions & Hláskování',
    description: 'Pokyny a kartičky z lekcí 01-03: Bring the yellow box, shuffle, your turn.',
    xpReward: 30,
    exercises: [
      {
        id: 'kate_g1',
        type: 'listening',
        audioText: 'Bring the yellow box, please.',
        instruction: 'Co po tobě chce lektorka Kate?',
        options: [
          'Bring the yellow box, please (Přines tu žlutou krabici, prosím)',
          'Open the blue box (Otevři modrou krabici)',
          'Find three red pencils (Najdi tři červené pastelky)',
          'Sit down on the chair (Sedni si na židli)',
        ],
        correctIndex: 0,
        explanation: '„Bring the yellow box“ = Přines tu žlutou krabici.',
      },
      {
        id: 'kate_g2',
        type: 'matching',
        instruction: 'Spoj slovíčka z karetních her (Kate Lesson 03):',
        pairs: [
          { left: 'shuffle', right: 'zamíchat karty', leftSpeech: 'shuffle' },
          { left: 'draw', right: 'vytáhnout kartu', leftSpeech: 'draw' },
          { left: 'your turn', right: 'jsi na řadě', leftSpeech: 'your turn' },
          { left: 'guess', right: 'hádej', leftSpeech: 'guess' },
        ],
      },
      {
        id: 'kate_g3',
        type: 'multiple_choice',
        question: 'Když ti někdo něco podává a řekne "Here you are", co to znamená?',
        speechText: 'Here you are.',
        options: [
          'Here you are (Tady to máš / Na)',
          'Thank you very much (Děkuji moc)',
          'Where were you? (Kde jsi byl?)',
          'See you tomorrow (Ahoj zítra)',
        ],
        correctIndex: 0,
        explanation: '„Here you are“ znamená česky „Tady to máš“ nebo „Na“.',
      },
      {
        id: 'kate_g4',
        type: 'listening',
        audioText: 'What is your phone number?',
        instruction: 'Poslechni si otázku a vyber její význam:',
        options: [
          'What is your phone number? (Jaké je tvoje telefonní číslo?)',
          'How old are you? (Kolik je ti let?)',
          'When is your birthday? (Kdy máš narozeniny?)',
          'What is your name? (Jak se jmenuješ?)',
        ],
        correctIndex: 0,
        explanation: '„What is your phone number?“ = Jaké je tvoje telefonní číslo?',
      },
    ],
  },
  {
    id: 'g2_happy_house_colors',
    subjectId: 'anglictina',
    grade: 2,
    title: 'Happy House 2: Colours & Animals',
    description: 'Procvičování z učebnice Oxford Happy House 2.',
    xpReward: 25,
    exercises: [
      {
        id: 'hh_1',
        type: 'matching',
        instruction: 'Spoj barvy (klepnutím na slovo uslyšíš výslovnost):',
        pairs: [
          { left: 'Red', right: 'Červená', leftSpeech: 'Red' },
          { left: 'Blue', right: 'Modrá', leftSpeech: 'Blue' },
          { left: 'Green', right: 'Zelená', leftSpeech: 'Green' },
          { left: 'Yellow', right: 'Žlutá', leftSpeech: 'Yellow' },
        ],
      },
      {
        id: 'hh_2',
        type: 'listening',
        audioText: 'A frog and a cat.',
        instruction: 'Která dvě zvířátka zazněla?',
        options: [
          'A frog and a cat (Žába a kočka)',
          'A dog and a bird (Pes a ptáček)',
          'A mouse and a horse (Myš a kůň)',
          'A frog and a dog (Žába a pes)',
        ],
        correctIndex: 0,
        explanation: '„Frog“ = žába a „cat“ = kočka.',
      },
    ],
  },

  // =========================================================================
  // 2. TŘÍDA: MATEMATIKA (PROCVIČUJEME S MATÝSKEM - NOVÁ ŠKOLA)
  // =========================================================================
  {
    id: 'g2_matysek_plus',
    subjectId: 'matematika',
    grade: 2,
    title: 'Matýsek: Sčítání do 20 s přechodem desítky',
    description: 'Příklady typu 9 + a 8 + s rozkladem přes 10 z pracovního sešitu.',
    xpReward: 30,
    exercises: [
      {
        id: 'mat_p1',
        type: 'math_input',
        question: 'Vypočítej: 9 + 4 = ?',
        correctAnswer: 13,
        hint: 'Rozlož si 4 na 1 a 3. Nejdřív 9 + 1 = 10, a pak 10 + 3 = 13.',
      },
      {
        id: 'mat_p2',
        type: 'math_input',
        question: 'Vypočítej: 8 + 5 = ?',
        correctAnswer: 13,
        hint: '8 + 2 = 10, a zbývá 3, takže 10 + 3 = 13.',
      },
      {
        id: 'mat_p3',
        type: 'multiple_choice',
        question: 'Jak rozložíme číslo 6 při příkladu 9 + 6?',
        options: [
          'Rozložíme 6 na 1 a 5 (9 + 1 = 10, 10 + 5 = 15)',
          'Rozložíme 6 na 2 a 4',
          'Rozložíme 6 na 3 a 3',
        ],
        correctIndex: 0,
        explanation: 'K devítce potřebujeme 1 do desítky, takže 6 rozložíme na 1 a 5.',
      },
      {
        id: 'mat_p4',
        type: 'math_input',
        question: 'Vypočítej: 8 + 7 = ?',
        correctAnswer: 15,
        hint: '8 + 2 = 10, 10 + 5 = 15.',
      },
      {
        id: 'mat_p5',
        type: 'multiple_choice',
        question: 'Slovní úloha: Matýsek měl 7 jablek. Maminka mu ze zahrady přinesla ještě 6 jablek. Kolik má Matýsek celkem?',
        options: ['13 jablek', '12 jablek', '14 jablek', '11 jablek'],
        correctIndex: 0,
        explanation: '7 + 6: 7 + 3 = 10, 10 + 3 = 13 jablek.',
      },
    ],
  },
  {
    id: 'g2_matysek_minus',
    subjectId: 'matematika',
    grade: 2,
    title: 'Matýsek: Odčítání do 20 s přechodem desítky',
    description: 'Příklady typu 11 - , 12 - , 13 - s rozkladem na desítku.',
    xpReward: 30,
    exercises: [
      {
        id: 'mat_m1',
        type: 'math_input',
        question: 'Vypočítej: 12 - 5 = ?',
        correctAnswer: 7,
        hint: '12 - 2 = 10, a zbývá odečíst ještě 3: 10 - 3 = 7.',
      },
      {
        id: 'mat_m2',
        type: 'math_input',
        question: 'Vypočítej: 14 - 8 = ?',
        correctAnswer: 6,
        hint: '14 - 4 = 10, a 10 - 4 = 6.',
      },
      {
        id: 'mat_m3',
        type: 'multiple_choice',
        question: 'Který příklad má výsledek 9?',
        options: ['15 - 6', '14 - 6', '12 - 4', '13 - 5'],
        correctIndex: 0,
        explanation: '15 - 5 = 10, 10 - 1 = 9. Správně je 15 - 6 = 9.',
      },
      {
        id: 'mat_m4',
        type: 'math_input',
        question: 'Vypočítej: 13 - 7 = ?',
        correctAnswer: 6,
        hint: '13 - 3 = 10, 10 - 4 = 6.',
      },
    ],
  },

  // =========================================================================
  // 2. TŘÍDA: PRVOUKA (JÁ A MŮJ SVĚT - NOVÁ ŠKOLA)
  // =========================================================================
  {
    id: 'g2_prvouka_skola_doprava',
    subjectId: 'prvouka',
    grade: 2,
    title: 'Já a můj svět: Cesta do školy a bezpečnost',
    description: 'Dopravní pravidla pro chodce, semafor a čísla tísňového volání z učebnice Nové školy.',
    xpReward: 30,
    exercises: [
      {
        id: 'prv_d1',
        type: 'multiple_choice',
        question: 'Po které straně silnice chodí chodec, když u silnice není chodník?',
        options: [
          'Po levé straně (čelně proti protijedoucím autům)',
          'Po pravé straně',
          'Uprostřed silnice',
        ],
        correctIndex: 0,
        explanation: 'Chodec bez chodníku chodí vždy po levé krajnici, aby viděl blížící se auta a řidiči viděli jeho.',
      },
      {
        id: 'prv_d2',
        type: 'matching',
        instruction: 'Spoj důležitá telefonní čísla tísňového volání:',
        pairs: [
          { left: '150', right: 'Hasiči (oheň má nulu jako rybník)' },
          { left: '155', right: 'Záchranná služba (pětka je jako vozíček)' },
          { left: '158', right: 'Policie ČR (osmička má pouta)' },
          { left: '112', right: 'Jednotné evropské číslo tísňového volání' },
        ],
      },
      {
        id: 'prv_d3',
        type: 'multiple_choice',
        question: 'Co musí mít chodec na sobě za snížené viditelnosti nebo za tmy na neosvětlené silnici?',
        options: [
          'Reflexní prvky (pásek, odrazku na batohu)',
          'Sluneční brýle',
          'Černou mikinu',
        ],
        correctIndex: 0,
        explanation: 'Reflexní prvky odrážejí světlo reflektorů a řidič chodce uvidí na trojnásobnou vzdálenost.',
      },
    ],
  },
  {
    id: 'g2_prvouka_podzim',
    subjectId: 'prvouka',
    grade: 2,
    title: 'Já a můj svět: Podzim v přírodě',
    description: 'Změny v přírodě, stěhovaví ptáci a příprava zvířat na zimu.',
    xpReward: 25,
    exercises: [
      {
        id: 'prv_p1',
        type: 'matching',
        instruction: 'Který pták odlétá na podzim do teplých krajin a který u nás zůstává?',
        pairs: [
          { left: 'Čáp bílý', right: 'Odlétá do Afriky' },
          { left: 'Vlaštovka', right: 'Odlétá do teplých krajin' },
          { left: 'Sýkora koňadra', right: 'Zůstává u nás v zimě' },
          { left: 'Vrabec', right: 'Zůstává u nás v zimě' },
        ],
      },
      {
        id: 'prv_p2',
        type: 'multiple_choice',
        question: 'Které zvířátko si na podzim staví hnízdo z listí a prospí celou zimu (zimní spánek)?',
        options: ['Ježek západní', 'Veverka obecná', 'Zajíc polní', 'Liška obecná'],
        correctIndex: 0,
        explanation: 'Ježek upadá do pravého zimního spánku (hibernace). Veverka nespí celou zimu, jen odpočívá a hledá oříšky.',
      },
    ],
  },

  // =========================================================================
  // 2. TŘÍDA: BÁSNIČKY
  // =========================================================================
  {
    id: 'g2_poem_1',
    subjectId: 'basnicky',
    grade: 2,
    title: 'Polámal se mraveneček',
    description: 'Sestav známou básničku do správného pořadí a doplň rýmy.',
    xpReward: 35,
    exercises: [
      {
        id: 'g2_p_1',
        type: 'poem_order',
        title: 'Polámal se mraveneček (1. sloka)',
        author: 'Josef Kožíšek',
        scrambledLines: [
          'ví to celá obora.',
          'Polámal se mraveneček,',
          'zavolejte doktora!',
          'O půlnoci po stolečku',
        ],
        correctOrder: [1, 0, 3, 2],
      },
      {
        id: 'g2_p_2',
        type: 'fill_blank',
        instruction: 'Doplň chybějící rým do básničky:',
        sentenceWithBlanks: 'Mraveneček pláče, bolí ho celá tlapka, na bolavé bříško dá se teplá ______ .',
        optionsPool: ['lžička', 'šáteček', 'klapka', 'čepice'],
        correctAnswers: ['klapka'],
        explanation: 'Do rýmu ke slovu tlapka se nejlépe hodí klapka!',
      },
    ],
  },

  // =========================================================================
  // 5. TŘÍDA (ADÉLKA): VLASTIVĚDA, ČESKÝ JAZYK, PŘÍRODOVĚDA, MATEMATIKA
  // =========================================================================
  {
    id: 'g5_vlast_1',
    subjectId: 'vlastiveda',
    grade: 5,
    title: 'Karel IV. a doba Lucemburků',
    description: 'Otec vlasti, Karlův most a zlatý věk Českého království.',
    xpReward: 30,
    exercises: [
      {
        id: 'g5_vl_1',
        type: 'multiple_choice',
        question: 'V kterém roce byla v Praze založena první univerzita ve střední Evropě (Univerzita Karlova)?',
        options: ['1348', '1415', '1212', '1355'],
        correctIndex: 0,
        explanation: 'Karel IV. založil pražskou univerzitu dne 7. dubna 1348.',
      },
      {
        id: 'g5_vl_2',
        type: 'matching',
        instruction: 'Spoj stavbu Karla IV. s jejím účelem:',
        pairs: [
          { left: 'Hrad Karlštejn', right: 'Uložení korunovačních klenotů' },
          { left: 'Karlův most', right: 'Pevné kamenné spojení břehů Vltavy' },
          { left: 'Katedrála sv. Víta', right: 'Hlavní chrám na Pražském hradě' },
          { left: 'Nové Město pražské', right: 'Rozšíření rozlohy Prahy' },
        ],
      },
    ],
  },
  {
    id: 'g5_cj_1',
    subjectId: 'cesky-jazyk',
    grade: 5,
    title: 'Shoda přísudku s podmětem',
    description: 'Koncovky -i, -y, -a u sloves v minulém čase.',
    xpReward: 30,
    exercises: [
      {
        id: 'g5_cj_ex1',
        type: 'fill_blank',
        instruction: 'Doplň správné i/y do koncovek sloves:',
        sentenceWithBlanks: 'Chlapci hrál_ fotbal na hřišti a dívky se na ně díval_.',
        optionsPool: ['i', 'y', 'a'],
        correctAnswers: ['i', 'y'],
        explanation: 'Chlapci = rod mužský životný -> -i. Dívky = rod ženský -> -y.',
      },
      {
        id: 'g5_cj_ex2',
        type: 'multiple_choice',
        question: 'Ve které větě je správně napsaná shoda?',
        options: [
          'Děti si vesele hrály na louce.',
          'Děti si vesele hráli na louce.',
          'Děti si vesele hrála na louce.',
        ],
        correctIndex: 0,
        explanation: 'Slovo "děti" je v množném čísle rodu ženského (ty děti), proto píšeme měkké i v kořeni, ale v přísudku -y (hrály).',
      },
    ],
  },
  {
    id: 'g5_prirod_1',
    subjectId: 'prirodoveda',
    grade: 5,
    title: 'Ekosystém lesa a fotosyntéza',
    description: 'Jak fungují patra lesa a jak stromy vyrábějí kyslík.',
    xpReward: 30,
    exercises: [
      {
        id: 'g5_pr_1',
        type: 'multiple_choice',
        question: 'Co rostliny uvolňují do vzduchu při fotosyntéze?',
        options: ['Kyslík (O2)', 'Oxid uhličitý (CO2)', 'Dusík', 'Metan'],
        correctIndex: 0,
        explanation: 'Rostliny pohlcují oxid uhličitý a za pomoci slunečního světla vyrábějí kyslík a cukry.',
      },
      {
        id: 'g5_pr_2',
        type: 'matching',
        instruction: 'Přiřaď lesní patro k organismu, který v něm žije:',
        pairs: [
          { left: 'Stromové patro', right: 'Sova a veverka' },
          { left: 'Keřové patro', right: 'Brusnice borůvka a ostružiník' },
          { left: 'Bylinné patro', right: 'Sasanka hajní a kapradiny' },
          { left: 'Mechové patro', right: 'Ploník a lišejníky' },
        ],
      },
    ],
  },
  {
    id: 'g5_math_1',
    subjectId: 'matematika',
    grade: 5,
    title: 'Zlomky – základy a porovnávání',
    description: 'Čitatel, jmenovatel a polovina vs. čtvrtina.',
    xpReward: 30,
    exercises: [
      {
        id: 'g5_m_1',
        type: 'multiple_choice',
        question: 'Co je větší: 1/2 nebo 1/4 pizzy?',
        options: ['1/2 pizzy', '1/4 pizzy', 'Obojí je stejně velké'],
        correctIndex: 0,
        explanation: '1/2 je polovina, což jsou dvě čtvrtiny (2/4), takže je větší než 1/4.',
      },
      {
        id: 'g5_m_2',
        type: 'math_input',
        question: 'Kolik je 3/4 z 20 jablek?',
        correctAnswer: 15,
        hint: 'Jedna čtvrtina (1/4) z 20 je 20 : 4 = 5. Tři čtvrtiny jsou 3 × 5 = ?',
      },
    ],
  },
];
