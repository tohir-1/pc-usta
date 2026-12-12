/* ============================================
   PC USTA - Smart Diagnostics Engine
   ============================================ */

const Diagnose = {
  state: {
    step: 1,
    device: null,
    problem: null,
    answers: {},
    result: null
  },

  // Problem definitions with questions and solutions
  problems: {
    slow: {
      id: 'slow',
      icon: 'gauge',
      questions: [
        { id: 'age', text: { uz: 'Kompyuter necha yillik?', ru: 'Сколько лет компьютеру?', en: 'How old is the PC?' }, options: [
          { v: 'new', t: { uz: '1 yildan kam', ru: 'Меньше 1 года', en: 'Less than 1 year' } },
          { v: 'mid', t: { uz: '1-4 yil', ru: '1-4 года', en: '1-4 years' } },
          { v: 'old', t: { uz: '4+ yil', ru: 'Более 4 лет', en: '4+ years' } }
        ]},
        { id: 'ram', text: { uz: 'RAM hajmi qancha?', ru: 'Сколько оперативной памяти?', en: 'How much RAM?' }, options: [
          { v: 'low', t: { uz: '4 GB yoki kam', ru: '4 ГБ или меньше', en: '4 GB or less' } },
          { v: 'mid', t: { uz: '8 GB', ru: '8 ГБ', en: '8 GB' } },
          { v: 'high', t: { uz: '16 GB+', ru: '16 ГБ+', en: '16 GB+' } }
        ]},
        { id: 'startup', text: { uz: 'Ko\'p dasturlar avtomatik ochiladimi?', ru: 'Много программ запускаются автоматически?', en: 'Many programs start automatically?' }, options: [
          { v: 'yes', t: { uz: 'Ha', ru: 'Да', en: 'Yes' } },
          { v: 'no', t: { uz: 'Yo\'q', ru: 'Нет', en: 'No' } },
          { v: 'unknown', t: { uz: 'Bilmayman', ru: 'Не знаю', en: 'Don\'t know' } }
        ]},
        { id: 'disk', text: { uz: 'Disk turi?', ru: 'Тип диска?', en: 'Disk type?' }, options: [
          { v: 'hdd', t: { uz: 'HDD (oddiy)', ru: 'HDD (обычный)', en: 'HDD' } },
          { v: 'ssd', t: { uz: 'SSD', ru: 'SSD', en: 'SSD' } },
          { v: 'unknown', t: { uz: 'Bilmayman', ru: 'Не знаю', en: 'Don\'t know' } }
        ]}
      ],
      analyze(answers) {
        let causes = [];
        let risk = 'low';
        let steps = [];
        let tips = [];

        if (answers.ram === 'low') {
          causes.push({ uz: 'Kam operativ xotira (RAM)', ru: 'Мало оперативной памяти', en: 'Insufficient RAM' });
          risk = 'medium';
          steps.push({ uz: 'Vazifa menejerini oching (Ctrl+Shift+Esc) va xotira yuklamasini tekshiring.', ru: 'Откройте Диспетчер задач (Ctrl+Shift+Esc) и проверьте загрузку памяти.', en: 'Open Task Manager (Ctrl+Shift+Esc) and check memory usage.' });
          steps.push({ uz: 'Keraksiz dasturlarni yoping. Agar mumkin bo\'lsa, RAM ni 8-16 GB ga oshiring.', ru: 'Закройте ненужные программы. По возможности увеличьте RAM до 8-16 ГБ.', en: 'Close unnecessary programs. Upgrade RAM to 8-16 GB if possible.' });
        }
        if (answers.startup === 'yes' || answers.startup === 'unknown') {
          causes.push({ uz: 'Ko\'p startup dasturlari', ru: 'Много автозагружаемых программ', en: 'Too many startup programs' });
          steps.push({ uz: 'Task Manager > Startup yoki Settings > Apps > Startup bo\'limiga o\'ting.', ru: 'Откройте Task Manager > Startup или Параметры > Приложения > Автозагрузка.', en: 'Go to Task Manager > Startup or Settings > Apps > Startup.' });
          steps.push({ uz: 'Keraksiz dasturlarni o\'chirib qo\'ying (Disable).', ru: 'Отключите ненужные программы (Disable).', en: 'Disable unnecessary programs.' });
        }
        if (answers.disk === 'hdd') {
          causes.push({ uz: 'HDD disk sekin ishlaydi', ru: 'HDD диск работает медленно', en: 'HDD is slow' });
          risk = risk === 'low' ? 'medium' : risk;
          steps.push({ uz: 'SSD ga o\'tishni tavsiya qilamiz — bu eng katta tezlik oshishi beradi.', ru: 'Рекомендуем перейти на SSD — это даст наибольший прирост скорости.', en: 'We recommend switching to SSD — it gives the biggest speed boost.' });
        }
        if (answers.age === 'old') {
          causes.push({ uz: 'Eski apparat va eskirgan dasturiy ta\'minot', ru: 'Старое железо и устаревшее ПО', en: 'Old hardware and outdated software' });
        }

        if (causes.length === 0) {
          causes.push({ uz: 'Vaqtincha yuklama yoki fon jarayonlari', ru: 'Временная нагрузка или фоновые процессы', en: 'Temporary load or background processes' });
        }

        tips = [
          { uz: 'Disk Cleanup (tozalash) ni ishga tushiring.', ru: 'Запустите Очистку диска.', en: 'Run Disk Cleanup.' },
          { uz: 'Windows Update ni tekshiring.', ru: 'Проверьте обновления Windows.', en: 'Check Windows Update.' },
          { uz: 'Antivirus skanerini ishga tushiring.', ru: 'Запустите антивирусное сканирование.', en: 'Run an antivirus scan.' }
        ];

        return {
          title: { uz: 'Kompyuter sekin ishlayapti', ru: 'Компьютер работает медленно', en: 'PC is running slow' },
          causes,
          risk,
          solution: { uz: 'Startup dasturlarini kamaytirish, RAM va disk holatini yaxshilash.', ru: 'Уменьшить автозагрузку, улучшить RAM и диск.', en: 'Reduce startup programs, improve RAM and disk.' },
          steps: steps.length ? steps : [
            { uz: 'Task Manager orqali yuklamani tekshiring.', ru: 'Проверьте нагрузку через Диспетчер задач.', en: 'Check load via Task Manager.' },
            { uz: 'Keraksiz dasturlarni o\'chiring.', ru: 'Удалите ненужные программы.', en: 'Uninstall unnecessary programs.' }
          ],
          tips
        };
      }
    },

    wont_start: {
      id: 'wont_start',
      icon: 'power',
      questions: [
        { id: 'power', text: { uz: 'Quvvat indikatori yonadimi?', ru: 'Горит ли индикатор питания?', en: 'Does the power LED light up?' }, options: [
          { v: 'yes', t: { uz: 'Ha', ru: 'Да', en: 'Yes' } },
          { v: 'no', t: { uz: 'Yo\'q', ru: 'Нет', en: 'No' } },
          { v: 'blink', t: { uz: 'Miltillaydi', ru: 'Мигает', en: 'Blinks' } }
        ]},
        { id: 'sound', text: { uz: 'Ichidan ovoz (bip) chiqadimi?', ru: 'Есть ли звуковые сигналы (бипы)?', en: 'Any beep sounds?' }, options: [
          { v: 'yes', t: { uz: 'Ha', ru: 'Да', en: 'Yes' } },
          { v: 'no', t: { uz: 'Yo\'q', ru: 'Нет', en: 'No' } }
        ]},
        { id: 'recent', text: { uz: 'Oxirgi o\'zgarishlar (yangi qism, dastur)?', ru: 'Были ли недавние изменения?', en: 'Any recent changes (parts, software)?' }, options: [
          { v: 'yes', t: { uz: 'Ha', ru: 'Да', en: 'Yes' } },
          { v: 'no', t: { uz: 'Yo\'q', ru: 'Нет', en: 'No' } }
        ]}
      ],
      analyze(answers) {
        let causes = [], steps = [], risk = 'high';
        if (answers.power === 'no') {
          causes.push({ uz: 'Quvvat manbai yoki kabel muammosi', ru: 'Проблема с блоком питания или кабелем', en: 'Power supply or cable issue' });
          steps.push({ uz: 'Quvvat kabelini va rozetkani tekshiring.', ru: 'Проверьте кабель питания и розетку.', en: 'Check power cable and outlet.' });
          steps.push({ uz: 'Boshqa rozetkaga ulang yoki boshqa kabel sinab ko\'ring.', ru: 'Попробуйте другую розетку или кабель.', en: 'Try another outlet or cable.' });
        } else if (answers.power === 'blink') {
          causes.push({ uz: 'Apparat xatosi (RAM, GPU yoki motherboard)', ru: 'Аппаратная ошибка (RAM, GPU или материнская плата)', en: 'Hardware fault (RAM, GPU or motherboard)' });
          steps.push({ uz: 'Bip kodlarini eslab qoling va ishlab chiqaruvchi qo\'llanmasiga qarang.', ru: 'Запомните коды бипов и сверьтесь с руководством.', en: 'Note beep codes and check manufacturer guide.' });
        } else {
          causes.push({ uz: 'Ekran yoki grafik muammo', ru: 'Проблема с экраном или графикой', en: 'Display or graphics issue' });
          steps.push({ uz: 'Monitor kabelini tekshiring.', ru: 'Проверьте кабель монитора.', en: 'Check monitor cable.' });
        }
        if (answers.recent === 'yes') {
          causes.push({ uz: 'Yaqinda o\'rnatilgan qism yoki dastur ziddiyati', ru: 'Конфликт недавно установленного компонента', en: 'Conflict from recently installed component' });
          steps.push({ uz: 'Yangi qismni olib tashlab qayta sinab ko\'ring.', ru: 'Извлеките новый компонент и попробуйте снова.', en: 'Remove the new component and try again.' });
        }
        return {
          title: { uz: 'Kompyuter yoqilmayapti', ru: 'Компьютер не включается', en: 'PC won\'t turn on' },
          causes, risk,
          solution: { uz: 'Quvvat va apparat ulanishlarini tekshirish.', ru: 'Проверить питание и аппаратные соединения.', en: 'Check power and hardware connections.' },
          steps: steps.length ? steps : [{ uz: 'Professional yordam oling.', ru: 'Обратитесь к специалисту.', en: 'Seek professional help.' }],
          tips: [{ uz: 'Agar kafolat mavjud bo\'lsa, servis markaziga murojaat qiling.', ru: 'Если есть гарантия — обратитесь в сервис.', en: 'If under warranty, contact service center.' }]
        };
      }
    },

    bsod: {
      id: 'bsod',
      icon: 'alert-triangle',
      questions: [
        { id: 'code', text: { uz: 'Xatolik kodini eslab qoldingizmi?', ru: 'Запомнили код ошибки?', en: 'Did you note the error code?' }, options: [
          { v: 'yes', t: { uz: 'Ha (masalan MEMORY_MANAGEMENT)', ru: 'Да (например MEMORY_MANAGEMENT)', en: 'Yes (e.g. MEMORY_MANAGEMENT)' } },
          { v: 'no', t: { uz: 'Yo\'q', ru: 'Нет', en: 'No' } }
        ]},
        { id: 'when', text: { uz: 'Qachon paydo bo\'ladi?', ru: 'Когда появляется?', en: 'When does it appear?' }, options: [
          { v: 'boot', t: { uz: 'Yuklanishda', ru: 'При загрузке', en: 'During boot' } },
          { v: 'game', t: { uz: 'O\'yin/dasturda', ru: 'В игре/программе', en: 'In game/app' } },
          { v: 'random', t: { uz: 'Tasodifan', ru: 'Случайно', en: 'Randomly' } }
        ]},
        { id: 'driver', text: { uz: 'Yaqinda drayver yangilandimi?', ru: 'Недавно обновляли драйверы?', en: 'Recently updated drivers?' }, options: [
          { v: 'yes', t: { uz: 'Ha', ru: 'Да', en: 'Yes' } },
          { v: 'no', t: { uz: 'Yo\'q', ru: 'Нет', en: 'No' } }
        ]}
      ],
      analyze(answers) {
        let causes = [{ uz: 'Drayver yoki apparat nosozligi', ru: 'Сбой драйвера или оборудования', en: 'Driver or hardware failure' }];
        let steps = [
          { uz: 'Kompyuterni xavfsiz rejimda (Safe Mode) ishga tushiring.', ru: 'Загрузите компьютер в безопасном режиме (Safe Mode).', en: 'Boot into Safe Mode.' },
          { uz: 'Device Manager da sariq undov belgilarini tekshiring.', ru: 'Проверьте жёлтые восклицательные знаки в Диспетчере устройств.', en: 'Check for yellow exclamation marks in Device Manager.' }
        ];
        if (answers.driver === 'yes') {
          causes.unshift({ uz: 'Yangi drayver ziddiyati', ru: 'Конфликт нового драйвера', en: 'New driver conflict' });
          steps.unshift({ uz: 'Oxirgi drayverni rollback qiling (Device Manager > Properties > Roll Back).', ru: 'Откатите последний драйвер (Диспетчер устройств > Свойства > Откатить).', en: 'Roll back the latest driver (Device Manager > Properties > Roll Back).' });
        }
        if (answers.when === 'boot') {
          steps.push({ uz: 'System Restore nuqtasidan tiklashni sinab ko\'ring.', ru: 'Попробуйте восстановление системы.', en: 'Try System Restore.' });
        }
        return {
          title: { uz: 'Blue Screen (BSOD)', ru: 'Синий экран (BSOD)', en: 'Blue Screen (BSOD)' },
          causes, risk: 'high',
          solution: { uz: 'Drayverlarni yangilash/rollback va apparatni tekshirish.', ru: 'Обновление/откат драйверов и проверка оборудования.', en: 'Update/rollback drivers and check hardware.' },
          steps,
          tips: [
            { uz: 'Xatolik kodini yozib qo\'ying — bu aniqroq yechim beradi.', ru: 'Запишите код ошибки — это поможет найти точное решение.', en: 'Note the error code for a more precise fix.' },
            { uz: 'Windows Memory Diagnostic ni ishga tushiring.', ru: 'Запустите Средство диагностики памяти Windows.', en: 'Run Windows Memory Diagnostic.' }
          ]
        };
      }
    },

    overheat: {
      id: 'overheat',
      icon: 'thermometer',
      questions: [
        { id: 'noise', text: { uz: 'Ventilyatorlar baland ovoz chiqaradimi?', ru: 'Вентиляторы сильно шумят?', en: 'Are fans very loud?' }, options: [
          { v: 'yes', t: { uz: 'Ha', ru: 'Да', en: 'Yes' } },
          { v: 'no', t: { uz: 'Yo\'q', ru: 'Нет', en: 'No' } }
        ]},
        { id: 'dust', text: { uz: 'Kompyuter ichi changli ko\'rinadimi?', ru: 'Внутри компьютера много пыли?', en: 'Is the inside dusty?' }, options: [
          { v: 'yes', t: { uz: 'Ha / bilmayman', ru: 'Да / не знаю', en: 'Yes / don\'t know' } },
          { v: 'no', t: { uz: 'Yo\'q, toza', ru: 'Нет, чисто', en: 'No, clean' } }
        ]},
        { id: 'surface', text: { uz: 'Laptop bo\'lsa, yumshoq sirt (yostiq/choyshab) ustidami?', ru: 'Ноутбук на мягкой поверхности?', en: 'Laptop on soft surface (bed/pillow)?' }, options: [
          { v: 'yes', t: { uz: 'Ha', ru: 'Да', en: 'Yes' } },
          { v: 'no', t: { uz: 'Yo\'q / Desktop', ru: 'Нет / Desktop', en: 'No / Desktop' } }
        ]}
      ],
      analyze(answers) {
        let causes = [], steps = [];
        if (answers.dust === 'yes') {
          causes.push({ uz: 'Chang to\'planishi — sovutish yomonlashgan', ru: 'Скопление пыли — ухудшение охлаждения', en: 'Dust buildup — reduced cooling' });
          steps.push({ uz: 'Kompyuterni o\'chirib, quvvatni uzing. Changni siqilgan havo bilan tozalang.', ru: 'Выключите ПК, отключите питание. Очистите сжатым воздухом.', en: 'Shut down and unplug. Clean with compressed air.' });
        }
        if (answers.surface === 'yes') {
          causes.push({ uz: 'Havo oqimi to\'siq — yumshoq sirt', ru: 'Блокировка воздушного потока', en: 'Blocked airflow from soft surface' });
          steps.push({ uz: 'Laptopni qattiq, tekis sirtga qo\'ying. Cooling pad ishlatish mumkin.', ru: 'Поставьте ноутбук на твёрдую ровную поверхность.', en: 'Place laptop on a hard, flat surface. Consider a cooling pad.' });
        }
        if (answers.noise === 'yes') {
          causes.push({ uz: 'Yuqori yuklama yoki termal pasta eskirgan', ru: 'Высокая нагрузка или высохшая термопаста', en: 'High load or dried thermal paste' });
        }
        if (!causes.length) causes.push({ uz: 'Sovutish tizimi yetarli emas', ru: 'Недостаточное охлаждение', en: 'Insufficient cooling' });
        steps.push({ uz: 'CPU/GPU haroratini HWMonitor yoki Core Temp bilan kuzating.', ru: 'Следите за температурой через HWMonitor или Core Temp.', en: 'Monitor CPU/GPU temps with HWMonitor or Core Temp.' });
        return {
          title: { uz: 'Kompyuter qizib ketyapti', ru: 'Компьютер перегревается', en: 'PC overheating' },
          causes, risk: 'medium',
          solution: { uz: 'Tozalash, havo oqimini ta\'minlash va termal pastani yangilash.', ru: 'Очистка, обеспечение воздушного потока и замена термопасты.', en: 'Cleaning, ensuring airflow and replacing thermal paste.' },
          steps,
          tips: [
            { uz: 'O\'yin vaqtida FPS cheklash yoki grafik sozlamalarini pasaytirish yordam beradi.', ru: 'Ограничение FPS или снижение настроек графики поможет.', en: 'Capping FPS or lowering graphics settings helps.' }
          ]
        };
      }
    },

    internet: {
      id: 'internet',
      icon: 'wifi-off',
      questions: [
        { id: 'type', text: { uz: 'Ulanish turi?', ru: 'Тип подключения?', en: 'Connection type?' }, options: [
          { v: 'wifi', t: { uz: 'Wi-Fi', ru: 'Wi-Fi', en: 'Wi-Fi' } },
          { v: 'cable', t: { uz: 'Kabel (Ethernet)', ru: 'Кабель (Ethernet)', en: 'Cable (Ethernet)' } }
        ]},
        { id: 'other', text: { uz: 'Boshqa qurilmalarda internet ishlayaptimi?', ru: 'Интернет работает на других устройствах?', en: 'Does internet work on other devices?' }, options: [
          { v: 'yes', t: { uz: 'Ha', ru: 'Да', en: 'Yes' } },
          { v: 'no', t: { uz: 'Yo\'q', ru: 'Нет', en: 'No' } }
        ]},
        { id: 'adapter', text: { uz: 'Tarmoq adapteri Device Manager da ko\'rinadimi?', ru: 'Сетевой адаптер виден в Диспетчере устройств?', en: 'Network adapter visible in Device Manager?' }, options: [
          { v: 'yes', t: { uz: 'Ha', ru: 'Да', en: 'Yes' } },
          { v: 'no', t: { uz: 'Yo\'q / xato', ru: 'Нет / ошибка', en: 'No / error' } },
          { v: 'unknown', t: { uz: 'Bilmayman', ru: 'Не знаю', en: 'Don\'t know' } }
        ]}
      ],
      analyze(answers) {
        let causes = [], steps = [];
        if (answers.other === 'no') {
          causes.push({ uz: 'Router yoki provayder muammosi', ru: 'Проблема роутера или провайдера', en: 'Router or ISP issue' });
          steps.push({ uz: 'Router va modemni 30 soniya o\'chirib, qayta yoqing.', ru: 'Выключите роутер и модем на 30 секунд, затем включите.', en: 'Power cycle router and modem for 30 seconds.' });
          steps.push({ uz: 'Provayder bilan bog\'laning.', ru: 'Свяжитесь с провайдером.', en: 'Contact your ISP.' });
        } else {
          causes.push({ uz: 'Kompyuter tarmoq sozlamalari yoki adapter muammosi', ru: 'Проблема настроек сети или адаптера на ПК', en: 'PC network settings or adapter issue' });
          steps.push({ uz: 'Settings > Network > Status > Network reset ni sinab ko\'ring.', ru: 'Параметры > Сеть > Состояние > Сброс сети.', en: 'Try Settings > Network > Status > Network reset.' });
          steps.push({ uz: 'CMD da: ipconfig /release va ipconfig /renew buyruqlarini bajaring.', ru: 'В CMD выполните: ipconfig /release и ipconfig /renew.', en: 'In CMD run: ipconfig /release then ipconfig /renew.' });
        }
        if (answers.adapter === 'no') {
          causes.push({ uz: 'Tarmoq drayveri o\'rnatilmagan yoki buzilgan', ru: 'Сетевой драйвер не установлен или повреждён', en: 'Network driver missing or corrupted' });
          steps.push({ uz: 'Ishlab chiqaruvchi saytidan tarmoq drayverini yuklab o\'rnating.', ru: 'Скачайте и установите сетевой драйвер с сайта производителя.', en: 'Download and install network driver from manufacturer site.' });
        }
        return {
          title: { uz: 'Internet ishlamayapti', ru: 'Интернет не работает', en: 'No internet' },
          causes, risk: 'low',
          solution: { uz: 'Tarmoqni qayta sozlash va drayverlarni tekshirish.', ru: 'Перенастройка сети и проверка драйверов.', en: 'Reset network and check drivers.' },
          steps,
          tips: [{ uz: 'Windows Network Troubleshooter ni ishga tushiring.', ru: 'Запустите средство устранения неполадок сети Windows.', en: 'Run Windows Network Troubleshooter.' }]
        };
      }
    },

    // Generic fallback for other problems
    generic: {
      id: 'generic',
      questions: [
        { id: 'desc', text: { uz: 'Muammo qachon boshlangan?', ru: 'Когда началась проблема?', en: 'When did the problem start?' }, options: [
          { v: 'sudden', t: { uz: 'To\'satdan', ru: 'Внезапно', en: 'Suddenly' } },
          { v: 'gradual', t: { uz: 'Asta-sekin', ru: 'Постепенно', en: 'Gradually' } },
          { v: 'after', t: { uz: 'Yangilanish/o\'rnatishdan keyin', ru: 'После обновления/установки', en: 'After update/install' } }
        ]},
        { id: 'repro', text: { uz: 'Muammo doimiy takrorlanadimi?', ru: 'Проблема постоянно повторяется?', en: 'Does the problem always repeat?' }, options: [
          { v: 'always', t: { uz: 'Ha, doim', ru: 'Да, всегда', en: 'Yes, always' } },
          { v: 'sometimes', t: { uz: 'Ba\'zan', ru: 'Иногда', en: 'Sometimes' } }
        ]}
      ],
      analyze(answers) {
        return {
          title: { uz: 'Umumiy diagnostika', ru: 'Общая диагностика', en: 'General diagnostics' },
          causes: [{ uz: 'Bir nechta mumkin bo\'lgan sabablar', ru: 'Несколько возможных причин', en: 'Several possible causes' }],
          risk: 'medium',
          solution: { uz: 'Asosiy tekshiruvlar va AI USTA dan yordam olish.', ru: 'Базовые проверки и помощь AI УСТА.', en: 'Basic checks and help from AI USTA.' },
          steps: [
            { uz: 'Windows Update ni tekshiring.', ru: 'Проверьте обновления Windows.', en: 'Check Windows Update.' },
            { uz: 'System File Checker: CMD (admin) da sfc /scannow.', ru: 'Проверка системных файлов: sfc /scannow в CMD от имени администратора.', en: 'System File Checker: run sfc /scannow in admin CMD.' },
            { uz: 'AI USTA chatiga batafsil yozing — aniqroq yordam olasiz.', ru: 'Опишите подробнее в чате AI УСТА.', en: 'Describe in more detail to AI USTA chat.' }
          ],
          tips: [{ uz: 'Screenshot yoki xatolik kodini saqlab qo\'ying.', ru: 'Сохраните скриншот или код ошибки.', en: 'Save a screenshot or error code.' }]
        };
      }
    }
  },

  // Map problem keys
  problemMap: {
    slow: 'slow', wont_start: 'wont_start', windows: 'generic', internet: 'internet',
    wifi: 'internet', sound: 'generic', black: 'wont_start', bsod: 'bsod',
    overheat: 'overheat', battery: 'generic', keyboard: 'generic', mouse: 'generic',
    usb: 'generic', apps: 'generic', fps: 'slow', shutdown: 'overheat',
    disk: 'slow', driver: 'bsod', virus: 'generic', other: 'generic'
  },

  t(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[Language.current] || obj.uz || obj.en || '';
  },

  reset() {
    this.state = { step: 1, device: null, problem: null, answers: {}, result: null };
  },

  selectDevice(device) {
    this.state.device = device;
    this.state.step = 2;
    this.render();
  },

  selectProblem(problemKey) {
    this.state.problem = problemKey;
    this.state.step = 3;
    this.state.answers = {};
    this.render();
  },

  answer(qId, value) {
    this.state.answers[qId] = value;
  },

  finish() {
    const key = this.problemMap[this.state.problem] || 'generic';
    const problemDef = this.problems[key] || this.problems.generic;
    this.state.result = problemDef.analyze(this.state.answers);
    this.state.step = 4;
    this.render();
  },

  saveToHistory() {
    if (!this.state.result) return;
    const history = App.storage.get('diag_history', []);
    history.unshift({
      id: Date.now(),
      date: new Date().toISOString(),
      device: this.state.device,
      problem: this.state.problem,
      result: this.state.result,
      answers: this.state.answers
    });
    App.storage.set('diag_history', history.slice(0, 50));
    App.toast(Language.t('success'), 'success');
  },

  render() {
    const container = document.getElementById('diag-content');
    if (!container) return;

    const stepsHtml = `
      <div class="diag-steps">
        <div class="diag-step ${this.state.step >= 1 ? (this.state.step > 1 ? 'done' : 'active') : ''}">
          <span>1</span> <span data-i18n="diag_step1">${Language.t('diag_step1')}</span>
        </div>
        <div class="diag-step ${this.state.step >= 2 ? (this.state.step > 2 ? 'done' : 'active') : ''}">
          <span>2</span> <span data-i18n="diag_step2">${Language.t('diag_step2')}</span>
        </div>
        <div class="diag-step ${this.state.step >= 3 ? (this.state.step > 3 ? 'done' : 'active') : ''}">
          <span>3</span> <span data-i18n="diag_step3">${Language.t('diag_step3')}</span>
        </div>
        <div class="diag-step ${this.state.step >= 4 ? 'active' : ''}">
          <span>4</span> <span data-i18n="diag_step4">${Language.t('diag_step4')}</span>
        </div>
      </div>
    `;

    let content = '';

    if (this.state.step === 1) {
      content = `
        <h3 class="text-center mb-3" data-i18n="diag_select_device">${Language.t('diag_select_device')}</h3>
        <div class="device-grid">
          ${['desktop', 'laptop', 'gaming', 'workstation'].map(d => `
            <div class="card device-card hover-lift ${this.state.device === d ? 'selected' : ''}" onclick="Diagnose.selectDevice('${d}')">
              <div class="icon">${this.deviceIcon(d)}</div>
              <h4 data-i18n="diag_${d}">${Language.t('diag_' + d)}</h4>
            </div>
          `).join('')}
        </div>
      `;
    } else if (this.state.step === 2) {
      const problems = ['slow','wont_start','windows','internet','wifi','sound','black','bsod','overheat','battery','keyboard','mouse','usb','apps','fps','shutdown','disk','driver','virus','other'];
      content = `
        <h3 class="text-center mb-3" data-i18n="diag_select_problem">${Language.t('diag_select_problem')}</h3>
        <div class="problem-list">
          ${problems.map(p => `
            <div class="problem-item" onclick="Diagnose.selectProblem('${p}')">
              <div class="icon">${this.problemIcon(p)}</div>
              <div class="info">
                <h4 data-i18n="p_${p}">${Language.t('p_' + p)}</h4>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="text-center mt-3">
          <button class="btn btn-outline" onclick="Diagnose.state.step=1;Diagnose.render()" data-i18n="diag_back">${Language.t('diag_back')}</button>
        </div>
      `;
    } else if (this.state.step === 3) {
      const key = this.problemMap[this.state.problem] || 'generic';
      const def = this.problems[key] || this.problems.generic;
      const qs = def.questions || [];
      content = `
        <h3 class="text-center mb-3">${Language.t('p_' + this.state.problem)}</h3>
        <div class="card" style="max-width:640px;margin:0 auto;">
          ${qs.map((q, i) => `
            <div class="form-group">
              <label class="form-label">${this.t(q.text)}</label>
              <div class="flex gap-1" style="flex-wrap:wrap;">
                ${q.options.map(opt => `
                  <button class="btn btn-outline btn-sm ${this.state.answers[q.id] === opt.v ? 'btn-primary' : ''}"
                    onclick="Diagnose.answer('${q.id}','${opt.v}');Diagnose.render()"
                    style="${this.state.answers[q.id] === opt.v ? 'background:var(--primary);color:white;border-color:var(--primary);' : ''}">
                    ${this.t(opt.t)}
                  </button>
                `).join('')}
              </div>
            </div>
          `).join('')}
          <div class="flex gap-2 mt-3" style="justify-content:space-between;">
            <button class="btn btn-outline" onclick="Diagnose.state.step=2;Diagnose.render()" data-i18n="diag_back">${Language.t('diag_back')}</button>
            <button class="btn btn-primary" onclick="Diagnose.finish()" ${Object.keys(this.state.answers).length < qs.length ? 'disabled' : ''} data-i18n="diag_finish">
              ${Language.t('diag_finish')}
            </button>
          </div>
        </div>
      `;
    } else if (this.state.step === 4 && this.state.result) {
      const r = this.state.result;
      const riskClass = r.risk === 'high' ? 'risk-high' : r.risk === 'medium' ? 'risk-medium' : 'risk-low';
      const riskLabel = r.risk === 'high' ? { uz: 'Yuqori', ru: 'Высокий', en: 'High' } : r.risk === 'medium' ? { uz: 'O\'rta', ru: 'Средний', en: 'Medium' } : { uz: 'Past', ru: 'Низкий', en: 'Low' };
      content = `
        <div class="result-card card">
          <div class="result-header">
            <div>
              <h3>${this.t(r.title)}</h3>
              <span class="risk-badge ${riskClass}">${Language.t('diag_risk')}: ${this.t(riskLabel)}</span>
            </div>
          </div>
          <div class="mb-3">
            <h4 class="mb-1">${Language.t('diag_cause')}</h4>
            <ul style="list-style:disc;padding-left:1.25rem;color:var(--text-secondary);">
              ${r.causes.map(c => `<li>${this.t(c)}</li>`).join('')}
            </ul>
          </div>
          <div class="mb-3">
            <h4 class="mb-1">${Language.t('diag_solution')}</h4>
            <p class="text-secondary">${this.t(r.solution)}</p>
          </div>
          <div class="mb-3">
            <h4 class="mb-2">${Language.t('diag_steps')}</h4>
            <div class="steps-list">
              ${r.steps.map((s, i) => `
                <div class="step-item">
                  <div class="step-num">${i + 1}</div>
                  <div>${this.t(s)}</div>
                </div>
              `).join('')}
            </div>
          </div>
          ${r.tips && r.tips.length ? `
            <div class="mb-3">
              <h4 class="mb-1">${Language.t('diag_tips')}</h4>
              <ul style="list-style:disc;padding-left:1.25rem;color:var(--text-secondary);">
                ${r.tips.map(t => `<li>${this.t(t)}</li>`).join('')}
              </ul>
            </div>
          ` : ''}
          <div class="flex gap-2" style="flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="Diagnose.saveToHistory()" data-i18n="diag_save">${Language.t('diag_save')}</button>
            <button class="btn btn-outline" onclick="Diagnose.reset();Diagnose.render()" data-i18n="diag_restart">${Language.t('diag_restart')}</button>
            <button class="btn btn-ghost" onclick="navigator.share ? navigator.share({title:'PC USTA',text:Diagnose.t(Diagnose.state.result.title),url:location.href}) : App.toast('Link copied','info')" data-i18n="diag_share">${Language.t('diag_share')}</button>
          </div>
        </div>
      `;
    }

    container.innerHTML = stepsHtml + content;
  },

  deviceIcon(d) {
    const icons = {
      desktop: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
      laptop: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="12" rx="2"/><path d="M2 16h20M6 20h12"/></svg>',
      gaming: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 12h4M8 10v4M15 13h.01M18 11h.01"/><rect x="2" y="6" width="20" height="12" rx="2"/></svg>',
      workstation: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M6 8h.01M10 8h.01"/></svg>'
    };
    return icons[d] || icons.desktop;
  },

  problemIcon(p) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>';
  },

  init() {
    if (document.getElementById('diag-content')) {
      this.render();
    }
  }
};

document.addEventListener('DOMContentLoaded', () => Diagnose.init());
window.Diagnose = Diagnose;
