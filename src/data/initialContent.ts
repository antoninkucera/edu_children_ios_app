import { Lesson, SubjectMeta } from '../types';

export const SUBJECTS: SubjectMeta[] = [
  // 2nd Grade Subjects
  {
    id: 'matematika',
    name: 'Matematika',
    grade: 2,
    color: 'from-amber-400 to-orange-500',
    iconName: 'Calculator',
    description: 'Počítání do 20 a 100, malá násobilka',
  },
  {
    id: 'anglictina',
    name: 'Angličtina',
    grade: 2,
    color: 'from-sky-400 to-blue-600',
    iconName: 'Languages',
    description: 'Barvy, zvířata, čísla a základní slovíčka',
  },
  {
    id: 'basnicky',
    name: 'Básničky',
    grade: 2,
    color: 'from-pink-400 to-rose-500',
    iconName: 'BookHeart',
    description: 'Trénink paměti, rýmy a básně do školy',
  },
  {
    id: 'prvouka',
    name: 'Prvouka',
    grade: 2,
    color: 'from-emerald-400 to-green-600',
    iconName: 'Sprout',
    description: 'Příroda, roční období a svět kolem nás',
  },

  // 5th Grade Subjects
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
  // --- 2. TŘÍDA: MATEMATIKA ---
  {
    id: 'g2_math_1',
    subjectId: 'matematika',
    grade: 2,
    title: 'Sčítání a odčítání do 20 s přechodem',
    description: 'Procvič si rychlé počítání přes desítku!',
    xpReward: 25,
    exercises: [
      {
        id: 'g2_m_1',
        type: 'multiple_choice',
        question: 'Kolik je 8 + 7?',
        options: ['14', '15', '16', '13'],
        correctIndex: 1,
        explanation: '8 + 2 = 10, a zbývá 5, takže 10 + 5 = 15.',
      },
      {
        id: 'g2_m_2',
        type: 'math_input',
        question: 'Vypočítej: 14 - 6 = ?',
        correctAnswer: 8,
        hint: '14 - 4 = 10, a 10 - 2 = 8',
      },
      {
        id: 'g2_m_3',
        type: 'multiple_choice',
        question: 'Kolik je 9 + 6?',
        options: ['15', '14', '16', '17'],
        correctIndex: 0,
        explanation: '9 + 1 = 10, a 10 + 5 = 15.',
      },
      {
        id: 'g2_m_4',
        type: 'math_input',
        question: 'Vypočítej: 13 - 7 = ?',
        correctAnswer: 6,
        hint: '13 - 3 = 10, 10 - 4 = 6',
      },
    ],
  },
  {
    id: 'g2_math_2',
    subjectId: 'matematika',
    grade: 2,
    title: 'Začínáme násobilku 2 a 3',
    description: 'Skákání po dvou a třech.',
    xpReward: 30,
    exercises: [
      {
        id: 'g2_m2_1',
        type: 'multiple_choice',
        question: 'Kolik je 3 × 4?',
        options: ['10', '12', '14', '9'],
        correctIndex: 1,
        explanation: '3 + 3 + 3 + 3 = 12.',
      },
      {
        id: 'g2_m2_2',
        type: 'matching',
        instruction: 'Spoj příklad se správným výsledkem:',
        pairs: [
          { left: '2 × 5', right: '10' },
          { left: '2 × 8', right: '16' },
          { left: '3 × 3', right: '9' },
          { left: '3 × 6', right: '18' },
        ],
      },
    ],
  },

  // --- 2. TŘÍDA: ANGLIČTINA ---
  {
    id: 'g2_eng_1',
    subjectId: 'anglictina',
    grade: 2,
    title: 'Barvy a zvířata (Colours & Animals)',
    description: 'Základní slovíčka, která se ti budou hodit.',
    xpReward: 25,
    exercises: [
      {
        id: 'g2_e_1',
        type: 'matching',
        instruction: 'Spoj anglické zvířátko s českým:',
        pairs: [
          { left: 'Dog', right: 'Pes' },
          { left: 'Cat', right: 'Kočka' },
          { left: 'Frog', right: 'Žába' },
          { left: 'Bird', right: 'Pták' },
        ],
      },
      {
        id: 'g2_e_2',
        type: 'multiple_choice',
        question: 'Jaká barva je "Yellow"?',
        options: ['Zelená', 'Žlutá', 'Červená', 'Modrá'],
        correctIndex: 1,
        explanation: 'Yellow je žlutá jako sluníčko!',
      },
      {
        id: 'g2_e_3',
        type: 'matching',
        instruction: 'Spoj barvy:',
        pairs: [
          { left: 'Red', right: 'Červená' },
          { left: 'Blue', right: 'Modrá' },
          { left: 'Green', right: 'Zelená' },
          { left: 'Black', right: 'Černá' },
        ],
      },
    ],
  },

  // --- 2. TŘÍDA: BÁSNIČKY ---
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

  // --- 2. TŘÍDA: PRVOUKA ---
  {
    id: 'g2_prv_1',
    subjectId: 'prvouka',
    grade: 2,
    title: 'Roční období a měsíce',
    description: 'Jak se střídá jaro, léto, podzim a zima.',
    xpReward: 25,
    exercises: [
      {
        id: 'g2_pr_1',
        type: 'multiple_choice',
        question: 'Které roční období začíná v březnu, kdy kvetou sněženky?',
        options: ['Podzim', 'Jaro', 'Léto', 'Zima'],
        correctIndex: 1,
        explanation: 'Jaro začíná 21. března a probouzí se příroda.',
      },
      {
        id: 'g2_pr_2',
        type: 'matching',
        instruction: 'Spoj roční období s typickým znakem:',
        pairs: [
          { left: 'Jaro', right: 'Kvetou stromy a rodí se mláďata' },
          { left: 'Léto', right: 'Prázdniny a dozrávají jahody' },
          { left: 'Podzim', right: 'Padá listí a pouští se draci' },
          { left: 'Zima', right: 'Sníh, mráz a Vánoce' },
        ],
      },
    ],
  },

  // ================= 5. TŘÍDA =================

  // --- 5. TŘÍDA: VLASTIVĚDA ---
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
      {
        id: 'g5_vl_3',
        type: 'multiple_choice',
        question: 'Kdo byl otcem Karla IV.?',
        options: ['Přemysl Otakar II.', 'Jan Lucemburský', 'Jiří z Poděbrad', 'Rudolf II.'],
        correctIndex: 1,
        explanation: 'Jan Lucemburský, známý jako Král cizinec a udatný rytíř.',
      },
    ],
  },

  // --- 5. TŘÍDA: ČESKÝ JAZYK ---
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
      {
        id: 'g5_cj_ex3',
        type: 'fill_blank',
        instruction: 'Doplň správné koncovky:',
        sentenceWithBlanks: 'Koťata spal_ v pelíšku a psi hlasitě štěkal_.',
        optionsPool: ['a', 'i', 'y'],
        correctAnswers: ['a', 'i'],
        explanation: 'Koťata (rod střední, ta koťata) -> spala. Psi (rod mužský životný, ti psi) -> štěkali.',
      },
    ],
  },

  // --- 5. TŘÍDA: PŘÍRODOVĚDA ---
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

  // --- 5. TŘÍDA: MATEMATIKA ---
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
