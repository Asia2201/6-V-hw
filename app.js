/* ==========================================================================
   Інтерактивна семестрова контрольна робота з математики (6 клас)
   6 розділів по 12 балів = 6 оцінок + сторінка звіту
   ========================================================================== */

const STORAGE_KEY = 'math6_semestr_nude_v1';

const SECTIONS_DATA = [
  {
    id: 1,
    sheetNum: 2,
    shortTitle: 'Розділ 1. Подільність',
    fullTitle: 'РОЗДІЛ 1. ОЗНАКИ ПОДІЛЬНОСТІ',
    tasks: [
      {
        id: '1_1',
        num: 'Завдання 1',
        text: 'Із чисел 125, 234, 360, 415, 728, 945 випишіть (через кому або пробіл) ті, які діляться:',
        subtasks: [
          { key: 'a', label: '• на 2:', placeholder: 'Наприклад: 234, 360, 728', type: 'numset', expected: [234, 360, 728], hint: '234, 360, 728' },
          { key: 'b', label: '• на 3:', placeholder: 'Впишіть числа', type: 'numset', expected: [234, 360, 945], hint: '234, 360, 945' },
          { key: 'c', label: '• на 5:', placeholder: 'Впишіть числа', type: 'numset', expected: [125, 360, 415, 945], hint: '125, 360, 415, 945' },
          { key: 'd', label: '• на 9:', placeholder: 'Впишіть числа', type: 'numset', expected: [234, 360, 945], hint: '234, 360, 945' },
          { key: 'e', label: '• на 10:', placeholder: 'Впишіть числа', type: 'numset', expected: [360], hint: '360' }
        ]
      },
      {
        id: '1_2',
        num: 'Завдання 2',
        text: 'Замість зірочки поставте таку цифру, щоб число ділилося на 3 (вкажіть одну або всі можливі цифри):',
        subtasks: [
          { key: 'a', label: '• 24* (цифра):', placeholder: '0, 3, 6 або 9', type: 'digit_in_set', allowed: [0, 3, 6, 9], hint: '0, 3, 6 або 9' },
          { key: 'b', label: '• 5*1 (цифра):', placeholder: '0, 3, 6 або 9', type: 'digit_in_set', allowed: [0, 3, 6, 9], hint: '0, 3, 6 або 9' },
          { key: 'c', label: '• 73*5 (цифра):', placeholder: '0, 3, 6 або 9', type: 'digit_in_set', allowed: [0, 3, 6, 9], hint: '0, 3, 6 або 9' }
        ]
      },
      {
        id: '1_3',
        num: 'Завдання 3',
        text: 'Визначте, які з чисел 126, 225, 342, 455 є кратними числу 9 (сума цифр ділиться на 9). Випишіть усі кратні числа та коротко поясніть чому:',
        subtasks: [
          { key: 'a', label: 'Числа, кратні 9:', placeholder: 'Впишіть числа через кому', type: 'numset', expected: [126, 225, 342], hint: '126, 225, 342 (суми цифр: 9, 9, 9 діляться на 9, а у 455 сума 14 — ні)' },
          { key: 'b', label: 'Пояснення (ознака подільності):', placeholder: 'Наприклад: сума цифр ділиться на 9', type: 'text_keywords', keywords: ['сум', 'цифр', '9'], hint: 'Сума цифр кожного з чисел 126, 225, 342 дорівнює 9 і ділиться на 9' }
        ]
      },
      {
        id: '1_4',
        num: 'Завдання 4',
        text: 'Знайдіть усі натуральні значення цифри a, за яких число 47a ділиться на 5 і на 3 одночасно (натуральні цифри — від 1 до 9):',
        subtasks: [
          { key: 'a', label: 'Значення цифри a:', placeholder: 'Впишіть цифру', type: 'numset', expected: [4], hint: '4 (число 474 ділиться на 3, але на 5 діляться числа на 0 або 5; єдина натуральна цифра — жодної? Увага: 470 ділиться на 5, 4+7+0=11; 475 ділиться на 5, 4+7+5=16 — натуральних цифр немає, відповідь: немає або 0)' }
        ],
        customCheck: (vals) => {
          const raw = (vals.a || '').toLowerCase().trim();
          if (!raw) return false;
          if (raw.includes('нема') || raw.includes('жодн') || raw === '-' || raw === '∅' || raw === 'не існує') return true;
          return false;
        },
        customHint: 'Натуральних значень немає (бо на 5 закінчуються лише 470 і 475, а суми їхніх цифр 11 і 16 не діляться на 3)'
      },
      {
        id: '1_5',
        num: 'Завдання 5',
        text: 'Запишіть три різні чотирицифрові числа, які діляться одночасно на 2, 3 і 5 (тобто діляться на 30):',
        subtasks: [
          { key: 'a', label: 'Три чотирицифрові числа (через кому):', placeholder: 'Наприклад: 1020, 1050, 1200', type: 'custom' }
        ],
        customCheck: (vals) => {
          const nums = parseNumberList(vals.a || '');
          const uniqueValid = [...new Set(nums)].filter(n => Number.isInteger(n) && n >= 1000 && n <= 9999 && n % 30 === 0);
          return uniqueValid.length >= 3;
        },
        customHint: 'Будь-які три різні чотирицифрові числа, що діляться на 30 (наприклад: 1020, 1050, 1080)'
      },
      {
        id: '1_6',
        num: 'Завдання 6',
        text: 'Замість зірочок (*42* або 42**) поставте цифри так, щоб чотирицифрове число з початком 42** ділилося одночасно на 2, 3 і 5. Наведіть два можливі варіанти:',
        subtasks: [
          { key: 'a', label: 'Варіант 1:', placeholder: 'Наприклад: 4200', type: 'custom' },
          { key: 'b', label: 'Варіант 2:', placeholder: 'Наприклад: 4230', type: 'custom' }
        ],
        customCheck: (vals) => {
          const n1 = Number(String(vals.a || '').replace(/\s+/g, ''));
          const n2 = Number(String(vals.b || '').replace(/\s+/g, ''));
          const valid = (n) => Number.isInteger(n) && n >= 4200 && n <= 4299 && n % 30 === 0;
          return valid(n1) && valid(n2) && n1 !== n2;
        },
        customHint: 'Два різні числа з 4200, 4230, 4260, 4290'
      }
    ]
  },
  {
    id: 2,
    sheetNum: 3,
    shortTitle: 'Розділ 2. НСД і НСК',
    fullTitle: 'РОЗДІЛ 2. НСД І НСК',
    tasks: [
      {
        id: '2_1',
        num: 'Завдання 1',
        text: 'Знайдіть найбільший спільний дільник (НСД) чисел:',
        subtasks: [
          { key: 'a', label: '• НСД (24; 36) =', placeholder: 'Відповідь', type: 'number', expected: 12, hint: '12' },
          { key: 'b', label: '• НСД (42; 56) =', placeholder: 'Відповідь', type: 'number', expected: 14, hint: '14' }
        ]
      },
      {
        id: '2_2',
        num: 'Завдання 2',
        text: 'Знайдіть найменше спільне кратне (НСК) чисел:',
        subtasks: [
          { key: 'a', label: '• НСК (12; 18) =', placeholder: 'Відповідь', type: 'number', expected: 36, hint: '36' },
          { key: 'b', label: '• НСК (15; 20) =', placeholder: 'Відповідь', type: 'number', expected: 60, hint: '60' }
        ]
      },
      {
        id: '2_3',
        num: 'Завдання 3',
        text: 'Розкладіть числа 84 і 126 на прості множники та знайдіть їхній НСД:',
        subtasks: [
          { key: 'a', label: '• Розклад 84 на прості множники:', placeholder: 'Наприклад: 2 * 2 * 3 * 7', type: 'factors', expected: [2, 2, 3, 7], hint: '2 · 2 · 3 · 7' },
          { key: 'b', label: '• Розклад 126 на прості множники:', placeholder: 'Наприклад: 2 * 3 * 3 * 7', type: 'factors', expected: [2, 3, 3, 7], hint: '2 · 3 · 3 · 7' },
          { key: 'c', label: '• НСД (84; 126) =', placeholder: 'Число', type: 'number', expected: 42, hint: '42' }
        ]
      },
      {
        id: '2_4',
        num: 'Завдання 4',
        text: 'Знайдіть НСД і НСК чисел 36 і 60:',
        subtasks: [
          { key: 'a', label: '• НСД (36; 60) =', placeholder: 'Відповідь', type: 'number', expected: 12, hint: '12' },
          { key: 'b', label: '• НСК (36; 60) =', placeholder: 'Відповідь', type: 'number', expected: 180, hint: '180' }
        ]
      },
      {
        id: '2_5',
        num: 'Завдання 5',
        text: 'Є 48 зошитів і 60 ручок. Яку найбільшу кількість однакових наборів можна скласти, використавши всі зошити та ручки? Скільки зошитів і ручок буде в кожному наборі?',
        subtasks: [
          { key: 'a', label: '• Найбільша кількість наборів:', placeholder: 'Число', type: 'number', expected: 12, hint: '12 наборів' },
          { key: 'b', label: '• Зошитів у кожному наборі:', placeholder: 'Число', type: 'number', expected: 4, hint: '4 зошити' },
          { key: 'c', label: '• Ручок у кожному наборі:', placeholder: 'Число', type: 'number', expected: 5, hint: '5 ручок' }
        ]
      },
      {
        id: '2_6',
        num: 'Завдання 6',
        text: 'Два автобуси відправляються з автостанції одночасно. Перший повертається через кожні 24 хвилини, а другий — через кожні 36 хвилин. Через скільки хвилин вони знову одночасно відправляться з автостанції?',
        subtasks: [
          { key: 'a', label: '• Відповідь (у хвилинах):', placeholder: 'Число', type: 'number', expected: 72, hint: '72 хв' }
        ]
      }
    ]
  },
  {
    id: 3,
    sheetNum: 4,
    shortTitle: 'Розділ 3. Додавання і віднімання дробів',
    fullTitle: 'РОЗДІЛ 3. ДОДАВАННЯ І ВІДНІМАННЯ ЗВИЧАЙНИХ ДРОБІВ',
    tasks: [
      {
        id: '3_1',
        num: 'Завдання 1',
        text: 'Обчисліть:',
        subtasks: [
          { key: 'a', label: '• 3/7 + 2/7 =', placeholder: 'Наприклад: 5/7', type: 'fraction', expected: 5 / 7, hint: '5/7' },
          { key: 'b', label: '• 9/11 − 4/11 =', placeholder: 'Наприклад: 5/11', type: 'fraction', expected: 5 / 11, hint: '5/11' }
        ]
      },
      {
        id: '3_2',
        num: 'Завдання 2',
        text: 'Обчисліть:',
        subtasks: [
          { key: 'a', label: '• 2/3 + 1/6 =', placeholder: 'Скорочений дріб', type: 'fraction', expected: 5 / 6, hint: '5/6' },
          { key: 'b', label: '• 7/8 − 1/4 =', placeholder: 'Скорочений дріб', type: 'fraction', expected: 5 / 8, hint: '5/8' }
        ]
      },
      {
        id: '3_3',
        num: 'Завдання 3',
        text: 'Обчисліть:',
        subtasks: [
          { key: 'a', label: '• 5/12 + 7/18 =', placeholder: 'Наприклад: 29/36', type: 'fraction', expected: 29 / 36, hint: '29/36' },
          { key: 'b', label: '• 11/15 − 2/9 =', placeholder: 'Наприклад: 23/45', type: 'fraction', expected: 23 / 45, hint: '23/45' }
        ]
      },
      {
        id: '3_4',
        num: 'Завдання 4',
        text: 'Знайдіть значення виразу: 3/4 + 5/6 − 1/3',
        subtasks: [
          { key: 'a', label: '• Відповідь (дріб або мішане число):', placeholder: 'Наприклад: 1 1/4 або 5/4', type: 'fraction', expected: 5 / 4, hint: '1 1/4 (або 5/4)' }
        ]
      },
      {
        id: '3_5',
        num: 'Завдання 5',
        text: 'Обчисліть: 2 1/3 − 1 5/6 + 3/4',
        subtasks: [
          { key: 'a', label: '• Відповідь (дріб або мішане число):', placeholder: 'Наприклад: 1 1/4 або 5/4', type: 'fraction', expected: 5 / 4, hint: '1 1/4 (або 5/4)' }
        ]
      },
      {
        id: '3_6',
        num: 'Завдання 6',
        text: 'За перший день туристи подолали 3/8 усього маршруту, а за другий — 2/5 маршруту. Яку частину маршруту їм залишилося подолати?',
        subtasks: [
          { key: 'a', label: '• Частина маршруту, що залишилася:', placeholder: 'Наприклад: 9/40', type: 'fraction', expected: 9 / 40, hint: '9/40' }
        ]
      }
    ]
  },
  {
    id: 4,
    sheetNum: 5,
    shortTitle: 'Розділ 4. Множення і ділення дробів',
    fullTitle: 'РОЗДІЛ 4. МНОЖЕННЯ ТА ДІЛЕННЯ ЗВИЧАЙНИХ ДРОБІВ',
    tasks: [
      {
        id: '4_1',
        num: 'Завдання 1',
        text: 'Виконайте множення:',
        subtasks: [
          { key: 'a', label: '• 2/5 · 3/7 =', placeholder: 'Відповідь', type: 'fraction', expected: 6 / 35, hint: '6/35' },
          { key: 'b', label: '• 4/9 · 3/8 =', placeholder: 'Відповідь', type: 'fraction', expected: 1 / 6, hint: '1/6' }
        ]
      },
      {
        id: '4_2',
        num: 'Завдання 2',
        text: 'Виконайте ділення:',
        subtasks: [
          { key: 'a', label: '• 3/4 : 2/5 =', placeholder: 'Наприклад: 1 7/8 або 15/8', type: 'fraction', expected: 15 / 8, hint: '1 7/8 (або 15/8)' },
          { key: 'b', label: '• 5/6 : 10/9 =', placeholder: 'Відповідь', type: 'fraction', expected: 3 / 4, hint: '3/4' }
        ]
      },
      {
        id: '4_3',
        num: 'Завдання 3',
        text: 'Обчисліть:',
        subtasks: [
          { key: 'a', label: '• 2 1/3 · 3/7 =', placeholder: 'Відповідь', type: 'fraction', expected: 1, hint: '1' },
          { key: 'b', label: '• 1 1/2 : 3/4 =', placeholder: 'Відповідь', type: 'fraction', expected: 2, hint: '2' }
        ]
      },
      {
        id: '4_4',
        num: 'Завдання 4',
        text: 'Знайдіть значення виразу: 5/8 · 4/15 + 1/3',
        subtasks: [
          { key: 'a', label: '• Відповідь:', placeholder: 'Відповідь', type: 'fraction', expected: 1 / 2, hint: '1/2' }
        ]
      },
      {
        id: '4_5',
        num: 'Завдання 5',
        text: 'Обчисліть: (3/4 − 1/6) · 12/7',
        subtasks: [
          { key: 'a', label: '• Відповідь:', placeholder: 'Відповідь', type: 'fraction', expected: 1, hint: '1' }
        ]
      },
      {
        id: '4_6',
        num: 'Завдання 6',
        text: 'Знайдіть значення виразу: (2 1/4 : 1 1/2) · (3/5 + 1/10)',
        subtasks: [
          { key: 'a', label: '• Відповідь:', placeholder: 'Наприклад: 1 1/20 або 21/20', type: 'fraction', expected: 21 / 20, hint: '1 1/20 (або 21/20, або 1,05)' }
        ]
      }
    ]
  },
  {
    id: 5,
    sheetNum: 6,
    shortTitle: 'Розділ 5. Дріб від числа і число за дробом',
    fullTitle: 'РОЗДІЛ 5. ЗНАХОДЖЕННЯ ДРОБУ ВІД ЧИСЛА ТА ЧИСЛА ЗА ЙОГО ДРОБОМ',
    tasks: [
      {
        id: '5_1',
        num: 'Завдання 1',
        text: 'Знайдіть дріб від числа:',
        subtasks: [
          { key: 'a', label: '• 2/5 від 30 =', placeholder: 'Число', type: 'number', expected: 12, hint: '12' },
          { key: 'b', label: '• 3/7 від 42 =', placeholder: 'Число', type: 'number', expected: 18, hint: '18' }
        ]
      },
      {
        id: '5_2',
        num: 'Завдання 2',
        text: 'Знайдіть число, якщо:',
        subtasks: [
          { key: 'a', label: '• 1/4 цього числа дорівнює 12:', placeholder: 'Число', type: 'number', expected: 48, hint: '48' },
          { key: 'b', label: '• 2/3 цього числа дорівнює 18:', placeholder: 'Число', type: 'number', expected: 27, hint: '27' }
        ]
      },
      {
        id: '5_3',
        num: 'Завдання 3',
        text: 'У бібліотеці 240 книжок. 3/8 усіх книжок — пригодницька література. Скільки пригодницьких книжок у бібліотеці?',
        subtasks: [
          { key: 'a', label: '• Кількість книжок:', placeholder: 'Число', type: 'number', expected: 90, hint: '90 книжок' }
        ]
      },
      {
        id: '5_4',
        num: 'Завдання 4',
        text: 'За день туристи пройшли 18 км, що становить 3/5 усього запланованого маршруту. Яка довжина всього маршруту?',
        subtasks: [
          { key: 'a', label: '• Довжина маршруту (у км):', placeholder: 'Число', type: 'number', expected: 30, hint: '30 км' }
        ]
      },
      {
        id: '5_5',
        num: 'Завдання 5',
        text: 'У магазин завезли 360 кг яблук. За перший день продали 2/5 усіх яблук, а за другий — 1/3 від залишку. Скільки кілограмів яблук залишилося після двох днів?',
        subtasks: [
          { key: 'a', label: '• Залишилося яблук (у кг):', placeholder: 'Число', type: 'number', expected: 144, hint: '144 кг' }
        ]
      },
      {
        id: '5_6',
        num: 'Завдання 6',
        text: 'Учень прочитав 48 сторінок книжки, що становить 4/9 усієї книжки. Скільки сторінок йому залишилося прочитати?',
        subtasks: [
          { key: 'a', label: '• Залишилося прочитати (сторінок):', placeholder: 'Число', type: 'number', expected: 60, hint: '60 сторінок' }
        ]
      }
    ]
  },
  {
    id: 6,
    sheetNum: 7,
    shortTitle: 'Розділ 6. Відношення та пропорції',
    fullTitle: 'РОЗДІЛ 6. ВІДНОШЕННЯ ТА ПРОПОРЦІЇ',
    tasks: [
      {
        id: '6_1',
        num: 'Завдання 1',
        text: 'Знайдіть значення відношень:',
        subtasks: [
          { key: 'a', label: '• 24 : 8 =', placeholder: 'Число', type: 'fraction', expected: 3, hint: '3' },
          { key: 'b', label: '• 35 : 49 =', placeholder: 'Дріб (наприклад 5/7)', type: 'fraction', expected: 5 / 7, hint: '5/7' },
          { key: 'c', label: '• 1,2 : 0,4 =', placeholder: 'Число', type: 'fraction', expected: 3, hint: '3' }
        ]
      },
      {
        id: '6_2',
        num: 'Завдання 2',
        text: 'Знайдіть невідомий член пропорції:',
        subtasks: [
          { key: 'a', label: '• x/5 = 12/15 → x =', placeholder: 'Число', type: 'fraction', expected: 4, hint: '4' },
          { key: 'b', label: '• 7/14 = 3/x → x =', placeholder: 'Число', type: 'fraction', expected: 6, hint: '6' }
        ]
      },
      {
        id: '6_3',
        num: 'Завдання 3',
        text: 'Перевірте, чи є пропорцією рівність (введіть «так» або «ні»):',
        subtasks: [
          { key: 'a', label: '• 4/6 = 10/15 (так / ні):', placeholder: 'так або ні', type: 'yesno', expected: true, hint: 'Так (4·15 = 6·10 = 60)' },
          { key: 'b', label: '• 8/12 = 14/20 (так / ні):', placeholder: 'так або ні', type: 'yesno', expected: false, hint: 'Ні (8·20 = 160 ≠ 12·14 = 168)' }
        ]
      },
      {
        id: '6_4',
        num: 'Завдання 4',
        text: 'Розв’яжіть рівняння:',
        subtasks: [
          { key: 'a', label: '• x : 12 = 5 : 4 → x =', placeholder: 'Число', type: 'fraction', expected: 15, hint: '15' },
          { key: 'b', label: '• 18 : x = 6 : 5 → x =', placeholder: 'Число', type: 'fraction', expected: 15, hint: '15' }
        ]
      },
      {
        id: '6_5',
        num: 'Завдання 5',
        text: 'Для приготування 4 однакових порцій напою потрібно 600 мл соку. Скільки мілілітрів соку потрібно для приготування 10 таких порцій?',
        subtasks: [
          { key: 'a', label: '• Потрібно соку (у мл):', placeholder: 'Число', type: 'number', expected: 1500, hint: '1500 мл' }
        ]
      },
      {
        id: '6_6',
        num: 'Завдання 6',
        text: 'Відстань між двома містами на карті, масштаб якої 1 : 500 000, дорівнює 8 см. Яка справжня відстань між містами в кілометрах?',
        subtasks: [
          { key: 'a', label: '• Відстань між містами (у км):', placeholder: 'Число', type: 'number', expected: 40, hint: '40 км' }
        ]
      }
    ]
  }
];

/* ==========================================================================
   Математичні парсери та перевірка відповідей
   ========================================================================== */

function parseNumberList(str) {
  const matches = String(str).match(/-?\d+(?:[.,]\d+)?/g);
  if (!matches) return [];
  return matches.map(m => Number(m.replace(',', '.')));
}

function parseMathValue(raw) {
  if (!raw) return NaN;
  let s = String(raw).trim().replace(',', '.').replace(/:/g, '/').replace(/\s+/g, ' ');
  // Мішане число: "1 1/4" або "-2 3/5"
  const mixed = s.match(/^(-?\d+)\s+(\d+)\/(\d+)$/);
  if (mixed) {
    const whole = Number(mixed[1]);
    const num = Number(mixed[2]);
    const den = Number(mixed[3]);
    if (den === 0) return NaN;
    return whole < 0 ? whole - num / den : whole + num / den;
  }
  // Звичайний дріб: "5/7"
  const frac = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (frac) {
    const num = Number(frac[1]);
    const den = Number(frac[2]);
    if (den === 0) return NaN;
    return num / den;
  }
  const val = Number(s);
  return Number.isFinite(val) ? val : NaN;
}

function checkSubtask(sub, rawValue) {
  const valStr = String(rawValue || '').trim();
  if (!valStr) return false;

  switch (sub.type) {
    case 'number': {
      const n = parseMathValue(valStr);
      return Number.isFinite(n) && Math.abs(n - sub.expected) < 1e-6;
    }
    case 'fraction': {
      const n = parseMathValue(valStr);
      return Number.isFinite(n) && Math.abs(n - sub.expected) < 1e-4;
    }
    case 'numset': {
      const nums = parseNumberList(valStr);
      const unique = [...new Set(nums)].sort((a, b) => a - b);
      const exp = [...sub.expected].sort((a, b) => a - b);
      return unique.length === exp.length && unique.every((v, i) => Math.abs(v - exp[i]) < 1e-6);
    }
    case 'digit_in_set': {
      const nums = parseNumberList(valStr);
      if (nums.length === 0) return false;
      return nums.every(n => Number.isInteger(n) && sub.allowed.includes(n));
    }
    case 'factors': {
      const nums = parseNumberList(valStr).sort((a, b) => a - b);
      const exp = [...sub.expected].sort((a, b) => a - b);
      return nums.length === exp.length && nums.every((v, i) => v === exp[i]);
    }
    case 'yesno': {
      const low = valStr.toLowerCase();
      if (sub.expected === true) return ['так', 'yes', 'є', '+'].some(w => low.includes(w));
      return ['ні', 'no', 'не є', '-'].some(w => low.includes(w));
    }
    case 'text_keywords': {
      const low = valStr.toLowerCase();
      return sub.keywords.every(kw => low.includes(kw));
    }
    default:
      return false;
  }
}

/* ==========================================================================
   Стан застосунку (LocalStorage)
   ========================================================================== */

const DEFAULT_STATE = {
  activeSheet: 1,
  student: { fullName: '', studentClass: '', workDate: '' },
  answers: {},
  checkedSections: {},
  sectionScores: { 1: null, 2: null, 3: null, 4: null, 5: null, 6: null }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    const parsed = JSON.parse(raw);
    return {
      ...JSON.parse(JSON.stringify(DEFAULT_STATE)),
      ...parsed,
      student: { ...DEFAULT_STATE.student, ...(parsed.student || {}) },
      sectionScores: { ...DEFAULT_STATE.sectionScores, ...(parsed.sectionScores || {}) }
    };
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
}

let state = loadState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateHeaderStatus();
}

function updateHeaderStatus() {
  const nameBadge = document.getElementById('hdrStudentName');
  const classBadge = document.getElementById('hdrStudentClass');
  const gradesBadge = document.getElementById('hdrGradesCount');

  if (nameBadge) nameBadge.textContent = `👤 Учень: ${state.student.fullName || 'Не вказано'}`;
  if (classBadge) classBadge.textContent = `🏫 Клас: ${state.student.studentClass || '—'}`;

  const gradedCount = Object.values(state.sectionScores).filter(v => v !== null).length;
  if (gradesBadge) gradesBadge.textContent = `📊 Оцінок: ${gradedCount} / 6`;

  document.querySelectorAll('.sheet-tab').forEach(tab => {
    const sh = Number(tab.dataset.sheet);
    let isDone = false;
    if (sh === 1 && state.student.fullName && state.student.studentClass) isDone = true;
    if (sh >= 2 && sh <= 7 && state.sectionScores[sh - 1] !== null) isDone = true;
    tab.classList.toggle('done', isDone);
  });
}

function goToSheet(sheetNumber) {
  const target = document.getElementById(`sheet-${sheetNumber}`);
  if (!target) return;

  document.querySelectorAll('.sheet-panel').forEach(p => p.classList.remove('active'));
  target.classList.add('active');

  document.querySelectorAll('.sheet-tab').forEach(tab => {
    tab.classList.toggle('active', Number(tab.dataset.sheet) === Number(sheetNumber));
  });

  state.activeSheet = Number(sheetNumber);
  saveState();

  if (Number(sheetNumber) === 8) renderReportSheet();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ==========================================================================
   Побудова сторінок розділів 1-6 (Аркуші 2-7)
   ========================================================================== */

function buildSectionSheets() {
  const mainContainer = document.getElementById('sheetsHost');

  SECTIONS_DATA.forEach(sec => {
    const panel = document.createElement('section');
    panel.className = 'sheet-panel';
    panel.id = `sheet-${sec.sheetNum}`;

    const tasksHtml = sec.tasks.map(task => {
      const subHtml = task.subtasks.map(sub => {
        const inputId = `ans_${task.id}_${sub.key}`;
        const savedVal = state.answers[inputId] || '';
        return `
          <div class="subtask-item">
            <label class="subtask-label" for="${inputId}">${sub.label}</label>
            <input type="text" id="${inputId}" class="answer-input" data-sec="${sec.id}" data-task="${task.id}" data-sub="${sub.key}" placeholder="${sub.placeholder}" value="${escapeHtml(savedVal)}">
          </div>
        `;
      }).join('');

      return `
        <div class="task-card" id="card_${task.id}">
          <div class="task-top">
            <div class="task-num">${task.num}. ${task.text}</div>
            <span class="task-points">2 бали</span>
          </div>
          <div class="subtasks-grid">${subHtml}</div>
          <div class="feedback-line" id="fb_${task.id}"></div>
        </div>
      `;
    }).join('');

    const currentScore = state.sectionScores[sec.id];
    const scoreText = currentScore !== null ? `Оцінка за розділ: ${currentScore} / 12 балів` : 'Максимум: 12 балів (по 2 бали за завдання)';

    panel.innerHTML = `
      <div class="card">
        <div class="sheet-header">
          <div>
            <span class="sheet-tag">Аркуш ${sec.sheetNum} із 8 • Оцінюється у 12 балів</span>
            <h2 class="sheet-title">${sec.fullTitle}</h2>
          </div>
          <div class="score-badge" id="secScoreBadge_${sec.id}">${scoreText}</div>
        </div>

        ${tasksHtml}

        <div class="sheet-actions">
          <button type="button" class="btn btn-outline" data-nav-sheet="${sec.sheetNum - 1}">← Попередній аркуш</button>
          <div style="display: flex; flex-wrap: wrap; gap: 10px;">
            <button type="button" class="btn btn-primary btn-check-section" data-sec-id="${sec.id}">✓ Перевірити розділ (12 балів)</button>
            <button type="button" class="btn btn-soft" data-nav-sheet="${sec.sheetNum + 1}">Наступний аркуш →</button>
          </div>
        </div>
      </div>
    `;

    mainContainer.appendChild(panel);

    if (state.checkedSections[sec.id]) {
      evaluateSection(sec.id, false);
    }
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function evaluateSection(secId, shouldSave = true) {
  const sec = SECTIONS_DATA.find(s => s.id === Number(secId));
  if (!sec) return;

  let totalScore = 0;

  sec.tasks.forEach(task => {
    const vals = {};
    task.subtasks.forEach(sub => {
      const inputEl = document.getElementById(`ans_${task.id}_${sub.key}`);
      vals[sub.key] = inputEl ? inputEl.value : '';
    });

    let taskPoints = 0;
    let hints = [];

    if (task.customCheck) {
      const ok = task.customCheck(vals);
      taskPoints = ok ? 2 : 0;
      task.subtasks.forEach(sub => {
        const inputEl = document.getElementById(`ans_${task.id}_${sub.key}`);
        if (inputEl) {
          inputEl.classList.remove('is-correct', 'is-wrong');
          inputEl.classList.add(ok ? 'is-correct' : 'is-wrong');
        }
      });
      if (!ok) hints.push(task.customHint);
    } else {
      let correctSubs = 0;
      task.subtasks.forEach(sub => {
        const inputEl = document.getElementById(`ans_${task.id}_${sub.key}`);
        const isOk = checkSubtask(sub, vals[sub.key]);
        if (inputEl) {
          inputEl.classList.remove('is-correct', 'is-wrong');
          inputEl.classList.add(isOk ? 'is-correct' : 'is-wrong');
        }
        if (isOk) correctSubs++;
        else hints.push(`${sub.label.replace(':', '')} → ${sub.hint}`);
      });

      const ratio = correctSubs / task.subtasks.length;
      if (ratio === 1) taskPoints = 2;
      else if (ratio >= 0.5) taskPoints = 1;
      else taskPoints = 0;
    }

    totalScore += taskPoints;

    const fbEl = document.getElementById(`fb_${task.id}`);
    if (fbEl) {
      if (taskPoints === 2) {
        fbEl.className = 'feedback-line ok';
        fbEl.textContent = '✅ Правильно! Нараховано 2 з 2 балів.';
      } else if (taskPoints === 1) {
        fbEl.className = 'feedback-line err';
        fbEl.textContent = `⚠️ Частково правильно (1 з 2 балів). Перевірте: ${hints.join('; ')}`;
      } else {
        fbEl.className = 'feedback-line err';
        fbEl.textContent = `❌ Помилка (0 з 2 балів). Правильна відповідь: ${hints.join('; ')}`;
      }
    }
  });

  state.sectionScores[sec.id] = totalScore;
  state.checkedSections[sec.id] = true;

  const badge = document.getElementById(`secScoreBadge_${sec.id}`);
  if (badge) badge.textContent = `Оцінка за розділ: ${totalScore} / 12 балів`;

  if (shouldSave) saveState();
}

/* ==========================================================================
   Аркуш 8 — Підсумковий звіт (6 оцінок по 12 балів)
   ========================================================================== */

function getAcademicLevel(score) {
  if (score >= 10) return 'Високий рівень';
  if (score >= 7) return 'Достатній рівень';
  if (score >= 4) return 'Середній рівень';
  return 'Початковий рівень';
}

function renderReportSheet() {
  document.getElementById('repStudentName').textContent = state.student.fullName || 'Не вказано';
  document.getElementById('repStudentClass').textContent = state.student.studentClass || '—';
  document.getElementById('repWorkDate').textContent = state.student.workDate || new Date().toISOString().split('T')[0];

  const tbody = document.getElementById('repGradesBody');
  let sumPoints = 0;
  let gradedCount = 0;

  tbody.innerHTML = SECTIONS_DATA.map((sec, index) => {
    const sc = state.sectionScores[sec.id];
    const hasScore = sc !== null;
    if (hasScore) {
      sumPoints += sc;
      gradedCount++;
    }
    return `
      <tr>
        <td><strong>Оцінка №${index + 1}</strong> (Аркуш ${sec.sheetNum})</td>
        <td>${sec.fullTitle}</td>
        <td><strong>${hasScore ? `${sc} / 12 балів` : 'Не перевірено'}</strong></td>
        <td>${hasScore ? getAcademicLevel(sc) : 'Очікує виконання'}</td>
      </tr>
    `;
  }).join('');

  const avgScore = gradedCount > 0 ? (sumPoints / 6).toFixed(1) : '0.0';

  document.getElementById('repGradedCount').textContent = `${gradedCount} із 6`;
  document.getElementById('repTotalSum').textContent = `${sumPoints} / 72 балів`;
  document.getElementById('repAverageGrade').textContent = `${avgScore} / 12 балів`;
}

/* ==========================================================================
   Ініціалізація подій
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  buildSectionSheets();

  // Поля реєстрації (Аркуш 1)
  const inpName = document.getElementById('inpFullName');
  const inpClass = document.getElementById('inpClass');
  const inpDate = document.getElementById('inpDate');
  const regMsg = document.getElementById('regStatusMsg');

  inpName.value = state.student.fullName || '';
  inpClass.value = state.student.studentClass || '';
  inpDate.value = state.student.workDate || new Date().toISOString().split('T')[0];

  if (state.student.fullName) {
    regMsg.style.display = 'block';
    regMsg.textContent = `✅ Дані учня збережено: ${state.student.fullName}, ${state.student.studentClass} клас.`;
  }

  document.getElementById('studentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const nameVal = inpName.value.trim();
    const classVal = inpClass.value.trim();
    const dateVal = inpDate.value;

    if (nameVal.length < 3 || classVal.length < 1) {
      regMsg.style.display = 'block';
      regMsg.textContent = '⚠️ Будь ласка, введіть прізвище, ім’я та клас учня.';
      return;
    }

    state.student = { fullName: nameVal, studentClass: classVal, workDate: dateVal };
    saveState();
    regMsg.style.display = 'block';
    regMsg.textContent = `✅ Вітаємо, ${nameVal}! Переходимо до Аркуша 2...`;
    setTimeout(() => goToSheet(2), 450);
  });

  // Автозбереження відповідей при введенні
  document.body.addEventListener('input', (e) => {
    const inp = e.target.closest('.answer-input');
    if (inp) {
      state.answers[inp.id] = inp.value;
      saveState();
    }
  });

  // Кліки на вкладки, навігацію та перевірку розділів
  document.body.addEventListener('click', (e) => {
    const tab = e.target.closest('.sheet-tab');
    if (tab) {
      goToSheet(Number(tab.dataset.sheet));
      return;
    }
    const navBtn = e.target.closest('[data-nav-sheet]');
    if (navBtn) {
      goToSheet(Number(navBtn.dataset.navSheet));
      return;
    }
    const checkBtn = e.target.closest('.btn-check-section');
    if (checkBtn) {
      evaluateSection(Number(checkBtn.dataset.secId), true);
    }
  });

  // Кнопки на Аркуші 8 (Звіт)
  document.getElementById('btnPrintPdf').addEventListener('click', () => {
    renderReportSheet();
    window.print();
  });

  document.getElementById('btnResetAll').addEventListener('click', () => {
    if (!confirm('Очистити всі відповіді та розпочати контрольну роботу заново?')) return;
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  });

  updateHeaderStatus();
  goToSheet(state.activeSheet || 1);
});
