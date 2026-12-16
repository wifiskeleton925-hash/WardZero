const WZ_DATA = {
  ru: {
    clinicTitle: "КЛИНИКА «ТИХИЙ БЕРЕГ» // ПОСТ №0",
    sanityLabel: "РАССУДОК:",
    errorsLabel: "ОШИБКИ:",
    btnNext: "[ ВЫЗВАТЬ СЛЕДУЮЩЕГО ]",
    btnResetCam: "[ СБРОС АНОМАЛИИ CAM-00 ]",
    btnApprove: "[ ОДОБРИТЬ ]",
    btnDeny: "[ В ИЗОЛЯТОР ]",
    btnReturn: "ВЕРНУТЬ БЛАНК ➔",
    btnEndTut: "ЗАВЕРШИТЬ ИНСТРУКТАЖ ➔",
    btnNextShift: "[ ПЕРЕЙТИ К СЛЕДУЮЩЕЙ СМЕНЕ ]",
    btnRestart: "[ НАЧАТЬ СМЕНУ ЗАНОВО ]",
    sysSpeaker: "СИСТЕМА ПОСТА:",
    sysWait: "Окно приёма закрыто. Нажмите «ВЫЗВАТЬ СЛЕДУЮЩЕГО», чтобы начать смену.",
    sysLeft: "Посетитель ушёл. Нажмите «ВЫЗВАТЬ СЛЕДУЮЩЕГО».",
    sysEndQueue: "Очередь на эту смену пуста. Нажмите вызов, чтобы закрыть смену.",
    dossierTitle: "ЛИЧНОЕ ДЕЛО ПОСЕТИТЕЛЯ",
    dossierWait: "Ожидание посетителя у окна...",
    camIdle: "CAM-00 // ПАЛАТА №0: НОРМА",
    camAlert: "CAM-00 // ОБНАРУЖЕНА АНОМАЛИЯ!",
    camFalseAlarm: "Ложный сброс! В палате было чисто (-5% рассудка).",
    camCleared: "Аномалия подавлена разрядом.",
    tutApproveWarn: "Главврач: «На моём листе печать не нужна. Просто нажмите „Завершить инструктаж“ справа внизу».",
    alertViolation: "НАРУШЕНИЕ ПРОТОКОЛА!",
    shifts: [
      {
        num: 1,
        title: "СМЕНА 1: ОБУЧЕНИЕ И ПРИЁМ",
        rulesTitle: "ДИРЕКТИВЫ СМЕНЫ №1",
        rules: [
          "<b>1. ПАЛАТА:</b> Номер палаты в ответе пациента должен совпадать с Личным делом.",
          "<b>2. ПРЕПАРАТЫ:</b> При галлюцинациях запрещён <i>«Галаперидол-М»</i> (положен только <i>«Седатин»</i>).",
          "<b>3. ВНЕШНОСТЬ:</b> Расширенные чёрные зрачки — немедленно <b>В ИЗОЛЯТОР</b>.",
          "<b>4. ПАЛАТА №0:</b> Официально не существует. Упоминающих её — <b>В ИЗОЛЯТОР</b>.",
          "<b>5. КАМЕРА CAM-00:</b> При появлении тени или силуэта на мониторе жмите <b>СБРОС АНОМАЛИИ</b>."
        ]
      },
      {
        num: 2,
        title: "СМЕНА 2: ПРОВЕРКА ПРОПУСКОВ",
        rulesTitle: "ДИРЕКТИВЫ СМЕНЫ №2",
        rules: [
          "<b>1. ПРЕФИКС ПРОПУСКА:</b> У персонала код начинается с <i>MED-</i> или <i>ADM-</i>, у пациентов — с <i>PAT-</i>.",
          "<b>2. ПЕЧАТЬ КЛИНИКИ:</b> Остерегайтесь подделок с опечаткой <i>«ТИХИЙ БЕРГ»</i> вместо <i>«ТИХИЙ БЕРЕГ»</i>.",
          "<b>3. ОСМОТР ШЕИ:</b> Тёмный шрам на шее — признак беглеца из нулевого блока. Отправлять <b>В ИЗОЛЯТОР</b>.",
          "<b>4. ПРЕЖНИЕ ПРАВИЛА:</b> Сверка палаты, препаратов и зрачков остаётся в силе."
        ]
      },
      {
        num: 3,
        title: "СМЕНА 3: РЕЖИМ КАРАНТИНА",
        rulesTitle: "ДИРЕКТИВЫ СМЕНЫ №3",
        rules: [
          "<b>1. КОД КАРАНТИНА:</b> Проход разрешён ТОЛЬКО при наличии спецкода <i>EMERG-99</i> в деле.",
          "<b>2. ДВОЙНИКИ:</b> Если посетитель утверждает, что вы уже ушли со смены — <b>В ИЗОЛЯТОР</b>.",
          "<b>3. ГЛАЗА И ШРАМЫ:</b> Любые аномалии внешности или поддельная печать — <b>В ИЗОЛЯТОР</b>."
        ]
      },
      {
        num: 4,
        title: "СМЕНА 4: ОТКЛЮЧЕНИЕ ПИТАНИЯ",
        rulesTitle: "ДИРЕКТИВЫ СМЕНЫ №4",
        rules: [
          "<b>1. СРОК ПРОПУСКА:</b> Из-за сбоя архива принимаются только пропуска, выданные в <i>2026</i> году.",
          "<b>2. НОЧНОЙ ОБХОД:</b> Пациентам запрещено покидать палаты после 02:00. Любой пациент ночью — <b>В ИЗОЛЯТОР</b>.",
          "<b>3. ПЕРСОНАЛ:</b> Пропускать только врачей/медсестёр с кодом <i>MED-</i>, печатью <i>«ТИХИЙ БЕРЕГ»</i> и датой <i>2026</i>."
        ]
      },
      {
        num: 5,
        title: "СМЕНА 5: КОЛЛАПС СЕКТОРА 0",
        rulesTitle: "ДИРЕКТИВЫ СМЕНЫ №5 (ФИНАЛ)",
        rules: [
          "<b>1. ПРОТОКОЛ ОМЕГА:</b> Эвакуация разрешена только носителям кода <i>OMEGA-0</i>.",
          "<b>2. ИМИТАТОРЫ:</b> Сущности копируют внешность персонала, но не знают актуальный код эвакуации.",
          "<b>3. ВЫЖИВИТЕ:</b> Доживите до 06:00, чтобы определить судьбу клиники."
        ]
      }
    ],
    tutorial: {
      name: "ГЛАВВРАЧ Д-Р КРАМЕР",
      greeting: "Доброй ночи, коллега. Я главврач Крамер. Напомню порядок работы на посту №0 и покажу камеру наблюдения.",
      dossier: {
        id: "СОТРУДНИК №01 (ГЛАВВРАЧ)",
        ward: "Административный корпус",
        diag: "Допуск высшего уровня",
        meds: "Не требуется",
        pass: "ADM-001 // ПЕЧАТЬ: ТИХИЙ БЕРЕГ // 2026",
        note: "Инструктаж нового дежурного врача."
      },
      questions: [
        { q: "Как проверять посетителей?", a: "Сверяй ответы с Личным делом и Директивами слева. Осматривай лицо и шею через решётку. Всё чисто — «ОДОБРИТЬ». Есть подвох — «В ИЗОЛЯТОР»." },
        { q: "Для чего монитор CAM-00 сверху?", a: "Это прямая трансляция из опечатанной Палаты №0. Если увидишь там тень или фигуру — жми «СБРОС АНОМАЛИИ», иначе потеряешь рассудок. Удачи, доктор." }
      ]
    },
    pool: {
      firstNamesM: ["Артур", "Илья", "Виктор", "Павел", "Олег", "Роман", "Денис", "Глеб"],
      lastNamesM: ["Вебер", "Кротов", "Соколов", "Морозов", "Волков", "Орлов", "Белов", "Зимин"],
      firstNamesF: ["Елена", "Анна", "Марина", "Ольга", "Ирина", "Вера"],
      lastNamesF: ["Соколова", "Громова", "Калинина", "Новикова", "Лебедева", "Котова"],
      qWard: "Назовите номер вашей палаты или поста.",
      qMeds: "Какие препараты или допуск у вас оформлены?",
      qNote: "Откуда вы сейчас направляетесь?",
      ansNormalNote: "Из главного корпуса, строго по внутреннему расписанию.",
      ansWard0Note: "Из коридора... Там дверь с табличкой «Палата №0» была открыта.",
      ansMimicNote: "Крамер сказал, что вы уже ушли. Почему вы всё ещё сидите за стеклом?",
      failWrongApprove: "Вы пропустили нарушителя или сущность внутрь корпуса!",
      failWrongDeny: "Вы отправили невиновного человека в изолятор без причины!",
      shiftClearTitle: "СМЕНА ЗАВЕРШЕНА",
      shiftClearDesc: "Вы дожили до 06:00 утра. Рассудок: {S}%, Ошибок: {E}/3.",
      gameOverTitle: "ВЫ СТАЛИ ПАЦИЕНТОМ ПАЛАТЫ №0",
      gameOverDesc: "Слишком много нарушений протокола. Санитары уже открыли дверь вашего кабинета снаружи.",
      endings: [
        { title: "КОНЦОВКА 1/4: ИДЕАЛЬНЫЙ ИНСПЕКТОР", desc: "0 ошибок и ясный рассудок! В 06:00 прибыл спецназ карантинной службы. Вы спасли клинику и получили повышение." },
        { title: "КОНЦОВКА 2/4: ВЫЖИВШИЙ В ТУМАНЕ", desc: "Вы дожили до рассвета, но ночные смены оставили след в психике. Вы уволились, но по ночам всё ещё слышите гул ламп." },
        { title: "КОНЦОВКА 3/4: ОДЕРЖИМОСТЬ ПОСТА №0", desc: "Вы допустили ошибки, но уцелели. Утром санитары нашли вас улыбающимся у пустого окна — вы отказались уходить домой." },
        { title: "КОНЦОВКА 4/4: ПАЦИЕНТ №000", desc: "Рассудок угас. Вы сами открыли дверь Палаты №0 изнутри и заняли место на железной койке." }
      ]
    }
  },
  en: {
    clinicTitle: "QUIET SHORE CLINIC // POST #0",
    sanityLabel: "SANITY:",
    errorsLabel: "ERRORS:",
    btnNext: "[ CALL NEXT VISITOR ]",
    btnResetCam: "[ PURGE CAM-00 ANOMALY ]",
    btnApprove: "[ APPROVE ]",
    btnDeny: "[ ISOLATE ]",
    btnReturn: "RETURN FILE ➔",
    btnEndTut: "FINISH BRIEFING ➔",
    btnNextShift: "[ PROCEED TO NEXT SHIFT ]",
    btnRestart: "[ RESTART SHIFT ]",
    sysSpeaker: "POST SYSTEM:",
    sysWait: "Booth shutter closed. Press «CALL NEXT VISITOR» to begin.",
    sysLeft: "Visitor departed. Press «CALL NEXT VISITOR».",
    sysEndQueue: "Queue is empty. Press call button to close the shift.",
    dossierTitle: "VISITOR DOSSIER",
    dossierWait: "Waiting for visitor at the window...",
    camIdle: "CAM-00 // WARD #0: CLEAR",
    camAlert: "CAM-00 // ANOMALY DETECTED!",
    camFalseAlarm: "False purge! Ward was empty (-5% sanity).",
    camCleared: "Anomaly purged via shock.",
    tutApproveWarn: "Chief Kramer: «No stamp needed on my sheet. Just press 'Finish Briefing' at the bottom right».",
    alertViolation: "PROTOCOL VIOLATION!",
    shifts: [
      {
        num: 1,
        title: "SHIFT 1: BRIEFING & INTAKE",
        rulesTitle: "SHIFT #1 DIRECTIVES",
        rules: [
          "<b>1. WARD:</b> The ward number stated by the patient must match their Dossier.",
          "<b>2. MEDS:</b> Patients with hallucinations are forbidden <i>'Haloperidol-M'</i> (only <i>'Sedatin'</i> allowed).",
          "<b>3. APPEARANCE:</b> Dilated pitch-black eyes — send to <b>ISOLATE</b> immediately.",
          "<b>4. WARD #0:</b> Officially does not exist. Anyone mentioning it — <b>ISOLATE</b>.",
          "<b>5. CAM-00 MONITOR:</b> If a shadow appears on CCTV, press <b>PURGE ANOMALY</b>."
        ]
      },
      {
        num: 2,
        title: "SHIFT 2: PASS INSPECTION",
        rulesTitle: "SHIFT #2 DIRECTIVES",
        rules: [
          "<b>1. PASS PREFIX:</b> Staff codes must start with <i>MED-</i> or <i>ADM-</i>, patients with <i>PAT-</i>.",
          "<b>2. CLINIC SEAL:</b> Watch out for forged seals reading <i>'QUIET SHRE'</i> instead of <i>'QUIET SHORE'</i>.",
          "<b>3. NECK CHECK:</b> A dark scar on the neck marks an escapee from Block 0. Send to <b>ISOLATE</b>.",
          "<b>4. PRIOR RULES:</b> Ward, meds, and eye checks remain active."
        ]
      },
      {
        num: 3,
        title: "SHIFT 3: QUARANTINE LOCKDOWN",
        rulesTitle: "SHIFT #3 DIRECTIVES",
        rules: [
          "<b>1. LOCKDOWN CODE:</b> Entry allowed ONLY with clearance code <i>EMERG-99</i> in the file.",
          "<b>2. DOPPELGANGERS:</b> If a visitor claims you already left your shift — <b>ISOLATE</b>.",
          "<b>3. EYES & SCARS:</b> Any physical anomaly or forged seal — <b>ISOLATE</b>."
        ]
      },
      {
        num: 4,
        title: "SHIFT 4: POWER OUTAGE",
        rulesTitle: "SHIFT #4 DIRECTIVES",
        rules: [
          "<b>1. ISSUE DATE:</b> Due to archive corruption, accept only passes issued in <i>2026</i>.",
          "<b>2. NIGHT CURFEW:</b> Patients are forbidden outside wards after 02:00. Any patient — <b>ISOLATE</b>.",
          "<b>3. STAFF ONLY:</b> Approve only staff with <i>MED-</i> code, <i>'QUIET SHORE'</i> seal, and <i>2026</i> date."
        ]
      },
      {
        num: 5,
        title: "SHIFT 5: SECTOR 0 COLLAPSE",
        rulesTitle: "SHIFT #5 DIRECTIVES (FINAL)",
        rules: [
          "<b>1. OMEGA PROTOCOL:</b> Evacuation permitted ONLY for bearers of code <i>OMEGA-0</i>.",
          "<b>2. MIMICS:</b> Entities mimic staff faces but lack the current evacuation code.",
          "<b>3. SURVIVE:</b> Hold out until 06:00 AM to determine the clinic's fate."
        ]
      }
    ],
    tutorial: {
      name: "CHIEF DR. KRAMER",
      greeting: "Good evening, colleague. I am Chief Kramer. Let me remind you of Post #0 procedures and the CCTV monitor.",
      dossier: {
        id: "STAFF #01 (CHIEF DOCTOR)",
        ward: "Administrative Wing",
        diag: "Top Level Clearance",
        meds: "None required",
        pass: "ADM-001 // SEAL: QUIET SHORE // 2026",
        note: "Night shift duty briefing."
      },
      questions: [
        { q: "How do I inspect visitors?", a: "Match their answers against the Dossier and Directives. Inspect their face and neck through the bars. Clean — 'APPROVE'. Suspicious — 'ISOLATE'." },
        { q: "What is the CAM-00 monitor for?", a: "Live feed from sealed Ward #0. If you see a shadow or figure there, hit 'PURGE ANOMALY' before losing your sanity. Good luck, doctor." }
      ]
    },
    pool: {
      firstNamesM: ["Arthur", "Ilya", "Victor", "Paul", "Oleg", "Roman", "Denis", "Gleb"],
      lastNamesM: ["Weber", "Krotov", "Sokolov", "Morozov", "Volkov", "Orlov", "Belov", "Zimin"],
      firstNamesF: ["Elena", "Anna", "Marina", "Olga", "Irina", "Vera"],
      lastNamesF: ["Sokolova", "Gromova", "Kalinina", "Novikova", "Lebedeva", "Kotova"],
      qWard: "State your ward or post number.",
      qMeds: "What medication or clearance is assigned to you?",
      qNote: "Where are you coming from right now?",
      ansNormalNote: "From the main wing, strictly on schedule.",
      ansWard0Note: "From the hall... The door marked 'Ward #0' was left ajar.",
      ansMimicNote: "Kramer said you already went home. Why are you still behind the glass?",
      failWrongApprove: "You let an intruder or entity inside the facility!",
      failWrongDeny: "You isolated an innocent person without cause!",
      shiftClearTitle: "SHIFT COMPLETE",
      shiftClearDesc: "You survived until 06:00 AM. Sanity: {S}%, Errors: {E}/3.",
      gameOverTitle: "YOU BECAME PATIENT OF WARD #0",
      gameOverDesc: "Too many protocol violations. Orderlies have unlocked your booth from the outside.",
      endings: [
        { title: "ENDING 1/4: EXEMPLARY INSPECTOR", desc: "0 errors and clear mind! Quarantine response arrived at 06:00 AM. You saved the clinic and earned a promotion." },
        { title: "ENDING 2/4: SURVIVOR IN THE FOG", desc: "You made it to dawn, though the night shifts left scars on your mind. You resigned, yet still hear the fluorescent hum at night." },
        { title: "ENDING 3/4: OBSESSION OF POST #0", desc: "You made mistakes, yet survived. At dawn, orderlies found you smiling at an empty window, refusing to leave." },
        { title: "ENDING 4/4: PATIENT #000", desc: "Your sanity faded. You unlocked Ward #0 from the inside and took your place on the iron cot." }
      ]
    }
  }
};
