// IV Respublika Koreys Tili Olimpiadasi — Yozma ish (50 ball)
// 1. Qisqa savol (15 ball): Bo'sh qoldirilgan joyni to'ldirish
// 2. Insho (35 ball): Berilgan mavzu bo'yicha yozish (TOPIK 5-6 daraja, 600-700자)

(function () {
  window.OLIMPIADA_WRITING = {
    shortQuestions: [
      {
        id: "w1",
        inExam: true,
        isOriginal: true,
        originalNum: 15,
        points: 7.5,
        title: "Qisqa savol 1 (Rasmiy e’lon — -ㅂ니다/습니다 uslubi)",
        prompt: "Quyidagi rasmiy e’lon matnidagi ( ㉠ ) va ( ㉡ ) o‘rinlarga uslubga mos (-ㅂ니다/습니다) iboralarni yozing.",
        passage: "[도서관 이용 시간 변경 안내]\n교내 도서관 내부 시설 수리로 인하여 다음 주 월요일부터 금요일까지 도서관 이용 시간이 아래와 같이 ( ㉠ ).\n학생 여러분께서는 도서관 이용에 착오가 없으시길 바라며, 궁금한 사항이 있으면 도서관 안내 데스크로 ( ㉡ ).",
        blanks: [
          {
            label: "㉠",
            accepted: ["변경됩니다", "조정됩니다", "단축됩니다", "바뀝니다", "변경될 예정입니다", "조정될 예정입니다"],
            model: "변경됩니다",
            hint: "Rasmiy e’lonlarda majhul nisbat + -ㅂ니다 uslubi: 변경됩니다 / 조정됩니다"
          },
          {
            label: "㉡",
            accepted: ["문의해 주시기 바랍니다", "문의하시기 바랍니다", "연락해 주시기 바랍니다", "연락하시기 바랍니다", "문의 바랍니다", "문의해 주세요"],
            model: "문의해 주시기 바랍니다",
            hint: "Murojaat qilishni so‘rashda rasmiy shakl: 문의해 주시기 바랍니다 / 문의하시기 바랍니다"
          }
        ],
        explanation: "Rasmiy e’lon matnlarida xushmuomala rasmiy uslub (-ㅂ니다/습니다) qat’iy saqlanadi. ㉠ da ish-harakat o‘z-o‘zidan yoki muassasa tomonidan o‘zgartirilishini bildiruvchi '변경됩니다 / 조정됩니다', ㉡ da esa '문의해 주시기 바랍니다' iborasi eng tabiiy va to‘g‘ri variantdir."
      },
      {
        id: "w2",
        inExam: true,
        isOriginal: true,
        originalNum: 16,
        points: 7.5,
        title: "Qisqa savol 2 (Ilmiy-ommabop matn — -ㄴ다/는다 uslubi)",
        prompt: "Quyidagi ilmiy-ommabop matndagi ( ㉠ ) va ( ㉡ ) o‘rinlarga yozma uslubga (-ㄴ다/는다) mos so‘zlarni yozing.",
        passage: "식물은 햇빛을 이용해 스스로 양분을 만들어 살아간다. 만약 식물이 햇빛을 충분히 받지 못하면 잎의 색깔이 누렇게 변하고 제대로 ( ㉠ ). 이처럼 식물이 건강하게 자라기 위해서는 물과 공기뿐만 아니라 적당한 햇빛이 반드시 ( ㉡ ).",
        blanks: [
          {
            label: "㉠",
            accepted: ["자라지 못한다", "성장하지 못한다", "자랄 수 없다", "크지 못한다", "자라지 않는다"],
            model: "자라지 못한다",
            hint: "Inkor + yozma uslub (-ㄴ다/는다): 자라지 못한다 / 성장하지 못한다"
          },
          {
            label: "㉡",
            accepted: ["필요하다", "요구된다", "있어야 한다", "필수적이다"],
            model: "필요하다",
            hint: "Sifatlarning neytral yozma shakli (-다): 필요하다 / 필수적이다"
          }
        ],
        explanation: "Ilmiy-ommabop va tushuntiruvchi matnlarda neytral yozma shakl (-ㄴ다/는다, sifatlar uchun -다) qo‘llanadi. ㉠ da quyosh nuri yetishmasligining salbiy oqibati '자라지 못한다 (성장하지 못한다)', ㉡ da esa zaruratni bildiruvchi '필요하다' qo‘llanadi."
      },
      {
        id: "w3",
        inExam: false,
        isOriginal: false,
        points: 7.5,
        title: "Qo‘shimcha mashq 3 (TOPIK 5–6 daraja · 51-savol uslubi: Akademik/rasmiy taklif)",
        prompt: "Quyidagi rasmiy so‘rovnoma xatidagi ( ㉠ ) va ( ㉡ ) o‘rinlarga mazmun va uslubga mos keladigan iborani yozing.",
        passage: "안녕하십니까? 한국어교육원 연구팀입니다.\n본 연구팀에서는 외국인 유학생들의 한국 생활 적응 실태를 파악하기 위하여 온라인 설문 조사를 ( ㉠ ).\n응답해 주신 모든 내용은 연구 목적 외에는 절대 사용되지 않으니, 바쁘시더라도 잠시 시간을 내어 솔직한 의견을 ( ㉡ ).",
        blanks: [
          {
            label: "㉠",
            accepted: ["실시하고 있습니다", "진행하고 있습니다", "실시하고자 합니다", "진행하고자 합니다", "실시합니다"],
            model: "실시하고 있습니다",
            hint: "So‘rovnoma o‘tkazilayotganini bildiruvchi rasmiy shakl: 실시하고 있습니다 / 진행하고 있습니다"
          },
          {
            label: "㉡",
            accepted: ["남겨 주시기 바랍니다", "작성해 주시기 바랍니다", "제출해 주시기 바랍니다", "보내 주시기 바랍니다", "들려주시기 바랍니다"],
            model: "남겨 주시기 바랍니다",
            hint: "Fikr bildirishni iltimos qilish: 남겨 주시기 바랍니다 / 작성해 주시기 바랍니다"
          }
        ],
        explanation: "Rasmiy murojaat xatida tadqiqot o‘tkazilayotganini bildirish uchun '실시하고 있습니다 / 진행하고 있습니다', respondentdan fikr qoldirishni iltimos qilishda esa '남겨 주시기 바랍니다 / 작성해 주시기 바랍니다' shakllari qo‘llanadi."
      },
      {
        id: "w4",
        inExam: false,
        isOriginal: false,
        points: 7.5,
        title: "Qo‘shimcha mashq 4 (TOPIK 5–6 daraja · 52-savol uslubi: Ilmiy mantiq)",
        prompt: "Quyidagi ilmiy matndagi ( ㉠ ) va ( ㉡ ) o‘rinlarga mantiqan va grammatik jihatdan mos iborani (-ㄴ다/는다) yozing.",
        passage: "같은 온도라도 바람이 강하게 불면 사람이 느끼는 체감 온도는 실제 기온보다 훨씬 낮아진다. 이는 피부 표면의 열이 바람에 의해 빠르게 ( ㉠ ). 반대로 여름철에 습도가 높으면 땀이 잘 증발하지 않아 실제 기온보다 더 ( ㉡ ).",
        blanks: [
          {
            label: "㉠",
            accepted: ["빼앗기기 때문이다", "날아가기 때문이다", "사라지기 때문이다", "식기 때문이다", "방출되기 때문이다"],
            model: "빼앗기기 때문이다",
            hint: "Sababni tushuntiruvchi tuzilma (-기 때문이다): 빼앗기기 때문이다"
          },
          {
            label: "㉡",
            accepted: ["덥게 느껴진다", "덥다고 느낀다", "무덥게 느껴진다", "높게 느껴진다"],
            model: "덥게 느껴진다",
            hint: "Qiyosiy natija ('~보다 더 ...'): 덥게 느껴진다 / 덥다고 느낀다"
          }
        ],
        explanation: "'이는 ~기 때문이다' (bu ...ganligi sabablidir) ilmiy izoh qolipi 52-savolda juda ko‘p uchraydi. Ikkinchi gapda esa '반대로 (aksincha)' bog‘lovchisidan keyin namlik yuqori bo‘lganda issiqroq sezilishi ('덥게 느껴진다') yoziladi."
      }
    ],

    essays: [
      {
        id: "e1",
        inExam: true,
        points: 35,
        title: "Insho 1 (Imtihon asosiy mavzusi · TOPIK 5–6 daraja): Raqamli davrda muloqot va fikrlash",
        targetChars: "600~700자",
        promptKor: "스마트폰과 인공지능 기술의 발달로 우리는 언제 어디서나 방대한 정보를 얻고 편리하게 연락을 주고받을 수 있게 되었습니다. 그러나 한편에서는 직접 만나 소통하는 기회와 스스로 깊이 생각하는 힘이 약화되고 있다는 우려도 제기됩니다. ‘디지털 시대의 진정한 소통과 사고력’이라는 주제로 아래의 내용을 포함하여 자신의 생각을 600~700자로 쓰십시오.",
        promptUzb: "Smartfon va sun’iy intellekt texnologiyalarining rivojlanishi tufayli istalgan vaqt va joyda ulkan ma’lumot olish hamda qulay aloqa qilish imkoniga ega bo‘ldik. Biroq bir tomondan yuzma-yuz muloqot va mustaqil chuqur fikrlash qobiliyati susayib borayotgani haqida xavotirlar bildirilmoqda. Quyidagi 3 bandni qamrab olgan holda 600–700 belgi hajmida insho yozing:",
        subQuestions: [
          "1. 디지털 환경에서 직접적인 소통과 깊은 사고력이 줄어드는 원인은 무엇인가? (Sabablari)",
          "2. 이러한 변화가 개인의 삶과 사회 공동체에 미치는 부정적 영향은 무엇인가? (Salbiy oqibatlari)",
          "3. 진정한 소통과 주체적인 사고력을 기르기 위해 어떠한 노력이 필요한가? (Yechim va takliflar)"
        ],
        connectors: [
          "-는 추세이다 (tendensiya kuzatilmoqda)",
          "-기 마련이다 (tabiiyki shunday bo‘ladi)",
          "-는 데 그치지 않고 (bilan cheklanib qolmay)",
          "단기적으로는 ~지만 장기적으로는 ~ (qisqa muddatda ..., biroq uzoq muddatda ...)",
          "이와 같은 문제를 해결하기 위해서는 ~ (bunday muammoni hal qilish uchun ...)",
          "따라서 ~해야 할 것이다 (shuning uchun ... qilish lozim)"
        ],
        modelEssay: "스마트폰과 인공지능의 확산은 현대인의 일상을 획기적으로 편리하게 만들었지만, 동시에 진정한 소통과 깊은 사유 능력을 약화시키는 그림자도 낳고 있다. 디지털 환경에서 이러한 현상이 심화되는 가장 큰 원인은 즉각적이고 자극적인 정보 소비 방식에 있다. 짧은 영상과 단편적인 메시지에 익숙해질수록 사람들은 긴 호흡으로 문맥을 파악하거나 상대방의 미묘한 감정을 살피는 데 필요한 인내심을 잃기 마련이다.\n\n이와 같은 변화는 개인과 사회 모두에 심각한 부정적 영향을 미친다. 개인 차원에서는 검색과 알고리즘에 의존하는 습관이 굳어지면서 스스로 문제를 분석하고 판단하는 비판적 사고력이 저하된다. 사회적으로는 화면 너머의 피상적인 관계만 늘어나고 대면 소통이 줄어들어, 타인의 처지에 공감하고 갈등을 조율하는 공동체적 유대감이 약해진다.\n\n따라서 디지털 시대의 편의를 누리면서도 인간다운 소통과 주체적인 사고력을 지키기 위한 의식적인 노력이 요구된다. 우선 개인은 하루 중 일정 시간을 정해 디지털 기기를 내려놓고 독서나 사색에 집중하며, 주변 사람들과 눈을 맞추고 대화하는 습관을 길러야 한다. 또한 학교와 사회는 단순 지식 암기보다 토론과 글쓰기 교육을 강화하여, 기술을 맹목적으로 소비하는 존재가 아니라 비판적으로 활용하는 주체를 양성해야 할 것이다.",
        structureNotes: [
          "1-xatboshi (Kirish + 1-savol, ~180자): Muammoning dolzarbligi va qisqa/tezkor axborot iste’moli sabab sabr va chuqur tahlil kamayishi.",
          "2-xatboshi (2-savol: Shaxsiy va ijtimoiy oqibatlar, ~210자): Tanqidiy fikrlashning pasayishi (개인 차원) va hamdardlik/jamoaviy rishtalar zaiflashuvi (사회적 차원).",
          "3-xatboshi (3-savol: Yechim va xulosa, ~240자): Shaxsiy raqamli tanaffus + mutolaa/yuzma-yuz suhbat (개인) hamda munozara/yozish ta’limini kuchaytirish (학교·사회)."
        ]
      },
      {
        id: "e2",
        inExam: false,
        points: 35,
        title: "Insho 2 (Qo‘shimcha mashq · TOPIK 5–6 daraja): Muvaffaqiyatsizlikka munosabat va qayta urinish",
        targetChars: "600~700자",
        promptKor: "현대 사회에서는 실패를 두려워하여 새로운 도전을 피하려는 경향이 강해지고 있습니다. 그러나 실패를 성장의 밑거름으로 삼는 태도 또한 중요합니다. ‘실패에 대한 인식과 재도전의 가치’를 주제로 아래의 내용을 포함하여 600~700자로 쓰십시오.",
        promptUzb: "Zamonaviy jamiyatda muvaffaqiyatsizlikdan qo‘rqib yangi qadam tashlashdan qochish kuchaymoqda. Holbuki, xatoni o‘sish poydevoriga aylantirish ham muhim. Quyidagi 3 band asosida 600–700 belgi yozing:",
        subQuestions: [
          "1. 사람들이 실패를 두려워하고 도전을 망설이는 이유는 무엇인가?",
          "2. 실패를 부정적으로만 바라보는 사회적 분위기는 어떤 문제를 일으키는가?",
          "3. 실패를 통해 성장하고 재도전이 가능한 사회를 만들기 위해 어떤 변화가 필요한가?"
        ],
        connectors: [
          "-을/를 망설이다 (ikkilanmoq)",
          "-기 십상이다 (osonlikcha shunday bo‘lib qoladi)",
          "그럼에도 불구하고 (shunga qaramay)",
          "-을/를 발판 삼아 (tayanch/poydevor qilib)",
          "개인적 차원뿐만 아니라 사회적 차원에서도 (nafaqat shaxsiy, balki ijtimoiy darajada ham)"
        ],
        modelEssay: "치열한 경쟁 속에서 많은 현대인들이 실패를 두려워하며 새로운 분야에 도전하기를 주저한다. 이는 실패를 곧 그동안의 노력이 수포로 돌아가는 완전한 패배로 여기기 때문이다. 특히 결과만을 중시하고 한 번의 실수도 용납하지 않는 사회적 시선은 사람들로 하여금 안전한 길만 택하게 만든다.\n\n실패를 부정적으로만 규정하는 분위기는 개인과 사회의 발전을 가로막는 걸림돌이 된다. 개인은 자신의 잠재력을 시험해 볼 기회를 스스로 차단함으로써 성장의 폭이 좁아진다. 나아가 사회 전체적으로도 실패의 위험을 감수하는 창의적 시도와 혁신이 줄어들어, 결국 변화에 유연하게 대응하지 못하는 경직된 구조가 고착화될 수 있다.\n\n그러므로 실패를 배움의 과정으로 받아들이고 재도전을 장려하는 문화가 정착되어야 한다. 먼저 개인은 실패의 원인을 냉철하게 분석하여 다음 단계로 나아가는 밑거름으로 삼는 자세가 필요하다. 아울러 정부와 기업 등 사회 공동체는 실패한 이들에게도 다시 일어설 수 있는 제도적 안전망과 재교육 기회를 제공함으로써, 누구나 두려움 없이 도전할 수 있는 건강한 환경을 조성해야 할 것이다.",
        structureNotes: [
          "1-xatboshi: Natijaga haddan ortiq urg‘u berish tufayli xavfsiz yo‘lni tanlash sabablari.",
          "2-xatboshi: Shaxsiy salohiyat cheklanishi va jamiyatda innovatsiya kamayishi.",
          "3-xatboshi: Shaxsiy tahlil madaniyati + ijtimoiy qayta imkoniyat (안전망) yaratish."
        ]
      },
      {
        id: "e3",
        inExam: false,
        points: 35,
        title: "Insho 3 (Qo‘shimcha mashq · TOPIK 5–6 daraja): Barqaror iste’mol va ekologiya",
        targetChars: "600~700자",
        promptKor: "기후 위기가 심화됨에 따라 일회용품 사용을 줄이고 지속 가능한 소비를 실천하려는 움직임이 커지고 있습니다. ‘친환경 소비문화의 정착’을 주제로 아래의 내용을 포함하여 600~700자로 쓰십시오.",
        promptUzb: "Iqlim inqirozi chuqurlashar ekan, bir martalik buyumlarni kamaytirish va barqaror iste’molga o‘tish harakati kuchaymoqda. Quyidagilar asosida 600–700 belgi yozing:",
        subQuestions: [
          "1. 최근 친환경·지속 가능 소비가 강조되는 배경은 무엇인가?",
          "2. 친환경 소비가 일상 속에 완전히 자리 잡지 못하는 현실적 장애물은 무엇인가?",
          "3. 올바른 친환경 소비문화를 정착시키기 위해 어떤 노력이 필요한가?"
        ],
        connectors: [
          "-에 직면하다 (bilan yuzlashmoq)",
          "-에도 불구하고 (-ga qaramay)",
          "불가피하다 (muqarrar/zarur)",
          "실효성을 거두다 (amaliy samara bermoq)"
        ],
        modelEssay: "전 세계적인 이상 기후와 환경 오염이 심각해지면서 인류는 지속 가능한 생존 방식을 모색해야 하는 과제에 직면했다. 특히 대량 생산과 대량 폐기로 이어지는 기존의 소비 방식이 지구 생태계를 위협한다는 인식이 확산되면서, 환경에 미치는 부담을 최소화하는 친환경 소비의 중요성이 그 어느 때보다 강조되고 있다.\n\n그러나 이러한 공감대에도 불구하고 친환경 소비가 일상에 완전히 정착하는 데에는 여러 장애물이 존재한다. 친환경 제품은 일반 제품에 비해 가격이 높아 경제적 부담이 크며, 일부 기업이 실질적인 개선 없이 이미지만 포장하는 ‘그린워싱’ 사례가 소비자의 신뢰를 떨어뜨리고 있다. 또한 바쁜 현대인의 생활 속에서 다회용기를 휴대하거나 분리배출을 철저히 하는 것이 번거롭게 느껴지는 현실도 무시할 수 없다.\n\n따라서 친환경 소비문화를 확산시키기 위해서는 다각적인 노력이 병행되어야 한다. 소비자는 과시적이거나 충동적인 구매를 자제하고 작은 실천부터 꾸준히 이어 가야 하며, 기업은 투명한 정보 공개와 친환경 공정 개발에 힘써야 한다. 더 나아가 정부는 친환경 제품에 대한 세제 혜택과 엄격한 표시 기준을 마련하여 올바른 소비가 자연스러운 선택이 되도록 뒷받침해야 할 것이다.",
        structureNotes: [
          "1-xatboshi: Ekologik inqiroz va ortiqcha iste’mol muammosi.",
          "2-xatboshi: Narx yuqoriligi, greenwashing ishonchsizligi va kundalik noqulayliklar.",
          "3-xatboshi: Iste’molchi + Kompaniya + Davlat (3 tomonlama yechim — TOPIK 6 klassik usuli!)."
        ]
      }
    ]
  };
})();
