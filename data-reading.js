// IV Respublika Koreys Tili Olimpiadasi — O'qish va grammatika (40 ta savol, 50 ball)
// Darajalar: Oson (1-10: 0.9), O'rta (11-20: 1.1), Qiyin (21-30: 1.3), O'ta qiyin (31-40: 1.7)
// Yo'nalishlar: So'z va ibora ma'nosini topish | So'zlarni o'z o'rniga qo'yish | Bo'sh joyga mos so'zni topish | Matnga sarlavha topish | Ma'nodosh so'zni topish

(function () {
  window.OLIMPIADA_READING = [
    // ==================== OSON (1–10, 0.9 ball) — Asl sinov 1–10 ====================
    {
      id: 1,
      tier: "oson",
      points: 0.9,
      category: "Bo‘sh joyga mos so‘zni topish",
      isOriginal: true,
      originalNum: 1,
      prompt: "Bo‘sh joyga mazmunan va grammatik jihatdan eng mos variantni tanlang.",
      passage: "어제 오후에 갑자기 폭우가 ( ㅤㅤ ) 야외에서 열릴 예정이었던 문화 행사가 취소되고 말았다.",
      options: [
        "쏟아지는 바람에",
        "쏟아지느라고",
        "쏟아질 뻔해서",
        "쏟아지더라도"
      ],
      answer: 0,
      explanation: "-는 바람에 kutilmagan sabab tufayli salbiy natija (tadbir bekor bo‘lishi) kelib chiqqanini bildiradi. -느라고 faqat ongli harakat egasiga nisbatan ishlatiladi."
    },
    {
      id: 2,
      tier: "oson",
      points: 0.9,
      category: "Bo‘sh joyga mos so‘zni topish",
      isOriginal: true,
      originalNum: 2,
      prompt: "Bo‘sh joyga eng mos keladigan grammatik shaklni tanlang.",
      passage: "아침에 집을 나설 때 우산을 챙겨 ( ㅤㅤ ) 하마터면 퇴근길에 비를 흠뻑 맞을 뻔했다.",
      options: [
        "나왔기에 망정이지",
        "나왔을 뿐만 아니라",
        "나오는 대신에",
        "나오기는커녕"
      ],
      answer: 0,
      explanation: "-기에 망정이지 (\"yaxshiyamki ... qilgan ekanman, bo‘lmasa...\") — salbiy holatdan qutulib qolingan vaziyatni ifodalaydi."
    },
    {
      id: 3,
      tier: "oson",
      points: 0.9,
      category: "Bo‘sh joyga mos so‘zni topish",
      isOriginal: true,
      originalNum: 3,
      prompt: "Grammatik jihatdan NOTO‘G‘RI tuzilgan gapni toping.",
      passage: "",
      options: [
        "아무리 바쁘더라도 아침 식사는 거르지 않는 것이 건강에 좋다.",
        "동생은 시험공부를 하기는커녕 하루 종일 컴퓨터 게임만 하고 있다.",
        "지민 씨는 내년에 한국으로 유학을 가고 싶어요.",
        "그 영화가 얼마나 감동적이던지 나도 모르게 눈물이 났다."
      ],
      answer: 2,
      explanation: "Dastlabki darak gapda 3-shaxs (지민 씨는) ning istagini bildirish uchun -고 싶다 emas, balki -고 싶어하다 (가고 싶어해요) qo‘llanishi shart."
    },
    {
      id: 4,
      tier: "oson",
      points: 0.9,
      category: "Ma’nodosh so‘zni topish",
      isOriginal: true,
      originalNum: 4,
      prompt: "Tagiga chizilgan ibora bilan ma’nosi eng yaqin bo‘lgan variantni tanlang.",
      passage: "최근 1인 가구가 증가하면서 집에서 직접 요리하기보다 배달 음식을 시켜 먹는 사람이 <u>늘어나는 추세이다</u>.",
      options: [
        "늘어나기 마련이다",
        "늘어나는 편이었다",
        "늘어나는 경향이 있다",
        "늘어날 수밖에 없다"
      ],
      answer: 2,
      explanation: "-는 추세이다 (\"...tendensiyasi kuzatilmoqda\") iborasi -는 경향이 있다 (\"...moyilligi/tendensiyasi bor\") bilan ma’nodosh."
    },
    {
      id: 5,
      tier: "oson",
      points: 0.9,
      category: "Bo‘sh joyga mos so‘zni topish",
      isOriginal: true,
      originalNum: 5,
      prompt: "Dialogdagi bo‘sh joyga mos keladigan ko‘chirma gap qisqartmasini tanlang.",
      passage: "가: 수진 씨가 이번 주 토요일에 열리는 말하기 대회에 참가한대요?\n나: 아니요, 다음 주에 중요한 시험이 있어서 이번에는 참가하지 ( ㅤㅤ ).",
      options: [
        "못 한대요",
        "못 하재요",
        "못 하래요",
        "못 하냬요"
      ],
      answer: 0,
      explanation: "Darak gapning ko‘chirma qisqartmasi (-다고 해요 → -대요). -재요 (taklif), -래요 (buyruq), -냬요 (so‘roq) bu kontekstga mos emas."
    },
    {
      id: 6,
      tier: "oson",
      points: 0.9,
      category: "So‘z va ibora ma’nosini topish",
      isOriginal: true,
      originalNum: 6,
      prompt: "Bo‘sh joyga mos keladigan iborani tanlang.",
      passage: "연말이라서 처리해야 할 업무가 한꺼번에 몰리는 바람에 요즘 정말 ( ㅤㅤ ) 바쁘게 지내고 있습니다.",
      options: [
        "눈코 뜰 새 없이",
        "입이 무겁게",
        "손이 크게",
        "귀가 얇게"
      ],
      answer: 0,
      explanation: "눈코 뜰 새 없이 — \"ko‘z ochishga ham vaqt yo‘q darajada\" (o‘ta band)."
    },
    {
      id: 7,
      tier: "oson",
      points: 0.9,
      category: "So‘z va ibora ma’nosini topish",
      isOriginal: true,
      originalNum: 7,
      prompt: "Gap mazmuniga eng mos iborani tanlang.",
      passage: "민호 씨는 주변 사람들의 말에 너무 쉽게 흔들려서 물건을 살 때마다 충동구매를 하곤 한다. 정말 ( ㅤㅤ ) 편이다.",
      options: [
        "귀가 얇은",
        "발이 넓은",
        "눈이 높은",
        "손을 떼는"
      ],
      answer: 0,
      explanation: "귀가 얇다 — \"qulog‘i yupqa\", ya’ni birovning gapiga tez ishonuvchan va ta’sirchan."
    },
    {
      id: 8,
      tier: "oson",
      points: 0.9,
      category: "So‘z va ibora ma’nosini topish",
      isOriginal: true,
      originalNum: 8,
      prompt: "Bo‘sh joyga mos iborani tanlang.",
      passage: "마을에 갑작스러운 홍수 피해가 발생하자 주민들이 모두 ( ㅤㅤ ) 복구 작업을 도왔다.",
      options: [
        "발 벗고 나서서",
        "발을 동동 굴러서",
        "발목을 잡혀서",
        "발걸음을 돌려서"
      ],
      answer: 0,
      explanation: "발 벗고 나서다 — \"oyoq yalang bo‘lib oldinga chiqmoq\", ya’ni biror ishga astoydil, jonbozlik bilan kirishmoq."
    },
    {
      id: 9,
      tier: "oson",
      points: 0.9,
      category: "So‘z va ibora ma’nosini topish",
      isOriginal: true,
      originalNum: 9,
      prompt: "Quyidagi vaziyatga eng mos keladigan koreys maqolini (속담) toping.\nVaziyat: Oldindan tayyorgarlik ko‘rmay yurib, ko‘ngilsiz hodisa yuz berganidan keyingina shoshib-pishib chorasini ko‘rishga urinish.",
      passage: "",
      options: [
        "소 잃고 외양간 고친다",
        "꿩 먹고 알 먹는다",
        "누워서 떡 먹기다",
        "가는 말이 고와야 오는 말이 곱다"
      ],
      answer: 0,
      explanation: "소 잃고 외양간 고친다 — \"Sigirni yo‘qotgandan keyin og‘ilxonani ta’mirlaydi\", ya’ni ko‘ngilsizlik sodir bo‘lgandan keyingina kech chora ko‘rish."
    },
    {
      id: 10,
      tier: "oson",
      points: 0.9,
      category: "So‘z va ibora ma’nosini topish",
      isOriginal: true,
      originalNum: 10,
      prompt: "Quyidagi vaziyatga eng mos keladigan koreys maqolini (속담) toping.\nVaziyat: Yolg‘iz odamga og‘irlik qiladigan ishni ham ko‘pchilik bo‘lib birgalashib bajarsa, ancha yengil va tez bitadi.",
      passage: "",
      options: [
        "백지장도 맞들면 낫다",
        "세 살 버릇 여든까지 간다",
        "낮말은 새가 듣고 밤말은 쥐가 듣는다",
        "원숭이도 나무에서 떨어진다"
      ],
      answer: 0,
      explanation: "백지장도 맞들면 낫다 — \"Bir varaq oq qog‘ozni ham birgalashib ko‘tarsa yengilroq bo‘ladi\"."
    },

    // ==================== O'RTA (11–20, 1.1 ball) — Asl 11-14 + TOPIK II ====================
    {
      id: 11,
      tier: "orta",
      points: 1.1,
      category: "Bo‘sh joyga mos so‘zni topish",
      isOriginal: true,
      originalNum: 11,
      prompt: "[11–12] Matndagi ( ㅤㅤ ) o‘ringa mazmunan eng mos keladigan iborani tanlang.",
      passage: "현대 사회에서 스마트폰은 우리 생활에 없어서는 안 될 필수품이 되었다. 언제 어디서나 필요한 정보를 즉시 찾을 수 있고 멀리 떨어진 사람과도 실시간으로 연락할 수 있기 때문이다. 그러나 스마트폰에 지나치게 의존하다 보니 가족이나 친구와 한자리에 있을 때조차 서로의 얼굴 대신 화면만 바라보는 경우가 많아졌다. 이로 인해 직접 대화를 나누며 상대방의 감정을 깊이 이해하는 기회가 점차 줄어들고 있다. 진정한 소통을 위해서는 하루 중 일정 시간만이라도 스마트폰을 내려놓고 ( ㅤㅤ ) 노력이 필요하다.",
      options: [
        "최신 기종의 스마트폰으로 교체하는",
        "주변 사람들과 눈을 맞추며 대화하는",
        "더 많은 정보를 빠르게 검색하는",
        "소셜 미디어에 일상을 자주 공유하는"
      ],
      answer: 1,
      explanation: "Matn muammosi — odamlar ekranga tikilib, jonli muloqotni yo‘qotayotgani. Yechim — atrofdagilar bilan ko‘z urishtirib suhbatlashish."
    },
    {
      id: 12,
      tier: "orta",
      points: 1.1,
      category: "Matnga sarlavha topish",
      isOriginal: true,
      originalNum: 12,
      prompt: "[11–12] Ushbu matnning asosiy g‘oyasini (중심 생각) aniqlang.",
      passage: "현대 사회에서 스마트폰은 우리 생활에 없어서는 안 될 필수품이 되었다. 언제 어디서나 필요한 정보를 즉시 찾을 수 있고 멀리 떨어진 사람과도 실시간으로 연락할 수 있기 때문이다. 그러나 스마트폰에 지나치게 의존하다 보니 가족이나 친구와 한자리에 있을 때조차 서로의 얼굴 대신 화면만 바라보는 경우가 많아졌다. 이로 인해 직접 대화를 나누며 상대방의 감정을 깊이 이해하는 기회가 점차 줄어들고 있다. 진정한 소통을 위해서는 하루 중 일정 시간만이라도 스마트폰을 내려놓고 주변 사람들과 눈을 맞추며 대화하는 노력이 필요하다.",
      options: [
        "스마트폰의 기술적 기능은 날마다 발전하고 있다.",
        "멀리 있는 지인과 연락하려면 스마트폰이 반드시 필요하다.",
        "진정한 인간관계를 지키기 위해 스마트폰 사용을 줄이고 직접 소통해야 한다.",
        "현대인들은 불필요한 정보를 찾는 데 너무 많은 시간을 낭비한다."
      ],
      answer: 2,
      explanation: "Matnning oxirgi jumlasi muallifning asosiy xulosasini umumlashtiradi: haqiqiy munosabatlar uchun smartfonni chetga surib bevosita suhbatlashish zarur."
    },
    {
      id: 13,
      tier: "orta",
      points: 1.1,
      category: "So‘z va ibora ma’nosini topish",
      isOriginal: true,
      originalNum: 13,
      prompt: "[13–14] Matn mazmuniga MOS keladigan (맞는) hukmni toping.",
      passage: "많은 사람들이 실패를 두려워하여 새로운 분야에 도전하는 것을 망설인다. 실패하면 그동안 기울인 시간과 노력이 모두 헛수고가 된다고 생각하기 때문이다. 하지만 역사 속 위대한 발명가나 예술가들의 삶을 살펴보면 수많은 실패를 겪지 않고 성공에 이른 사람은 거의 없다. 실패는 단순히 모든 것의 끝을 의미하는 것이 아니라, 무엇이 잘못되었는지를 깨닫고 다음 단계로 나아가기 위한 귀중한 배움의 과정이다. 따라서 실패를 피하려고만 하기보다는 그 원인을 냉철하게 분석하고 다시 일어서는 태도가 중요하다.",
      options: [
        "성공한 예술가들은 대부분 한 번도 실패를 경험하지 않았다.",
        "실패를 겪으면 그 이전의 모든 노력이 완전히 무의미해진다.",
        "실패는 문제점을 파악하고 한 단계 성장하게 해 주는 과정이다.",
        "실패를 피하기 위해서는 익숙한 일만 반복하는 것이 바람직하다."
      ],
      answer: 2,
      explanation: "Matnning 4-gapida muvaffaqiyatsizlik xatolarni anglab, keyingi bosqichga o‘tish uchun qimmatli o‘rganish jarayoni ekani aytilgan."
    },
    {
      id: 14,
      tier: "orta",
      points: 1.1,
      category: "Matnga sarlavha topish",
      isOriginal: true,
      originalNum: 14,
      prompt: "[13–14] Muallifning ushbu matndagi asosiy munosabati (필자의 태도) qanday?",
      passage: "많은 사람들이 실패를 두려워하여 새로운 분야에 도전하는 것을 망설인다. 실패하면 그동안 기울인 시간과 노력이 모두 헛수고가 된다고 생각하기 때문이다. 하지만 역사 속 위대한 발명가나 예술가들의 삶을 살펴보면 수많은 실패를 겪지 않고 성공에 이른 사람은 거의 없다. 실패는 단순히 모든 것의 끝을 의미하는 것이 아니라, 무엇이 잘못되었는지를 깨닫고 다음 단계로 나아가기 위한 귀중한 배움의 과정이다. 따라서 실패를 피하려고만 하기보다는 그 원인을 냉철하게 분석하고 다시 일어서는 태도가 중요하다.",
      options: [
        "실패가 가져오는 부정적인 결과를 강하게 경고하고 있다.",
        "실패를 배움의 기회로 받아들이는 긍정적이고 적극적인 태도를 강조하고 있다.",
        "발명가와 예술가의 직업적 성취 방식을 비교하고 있다.",
        "실패의 원인을 개인이 아닌 외부 환경에서 찾아야 한다고 주장하고 있다."
      ],
      answer: 1,
      explanation: "Muallif muvaffaqiyatsizlikdan qo‘rqmaslikka, uni tahlil qilib, o‘sish imkoniyati sifatida qabul qilishga chaqirmoqda."
    },
    {
      id: 15,
      tier: "orta",
      points: 1.1,
      category: "So‘zlarni o‘z o‘rniga qo‘yish",
      isOriginal: false,
      prompt: "다음 (가)~(라)를 순서대로 맞게 배열한 것을 고르십시오. (Gaplarni mantiqiy tartibda joylashtiring.)",
      passage: "(가) 그러나 운동을 시작할 때부터 무리하게 강도를 높이면 오히려 근육을 다치기 쉽다.\n(나) 규칙적인 유산소 운동은 심폐 기능을 강화하고 스트레스를 해소하는 데 큰 도움을 준다.\n(다) 그 후 몸이 운동에 적응하면 서서히 시간과 속도를 늘려 나가는 것이 바람직하다.\n(라) 따라서 처음에는 가벼운 걷기나 스트레칭으로 몸을 충분히 풀어 주는 것이 좋다.",
      options: [
        "(나) - (가) - (라) - (다)",
        "(나) - (라) - (가) - (다)",
        "(가) - (나) - (다) - (라)",
        "(라) - (다) - (가) - (나)"
      ],
      answer: 0,
      explanation: "(나) Umumiy foyda -> (가) '그러나' (lekin boshidan qiyinlashtirsa jarohatlanadi) -> (라) '따라서' (shuning uchun yengil boshlash kerak) -> (다) '그 후' (undan so‘ng yuklamani oshirish)."
    },
    {
      id: 16,
      tier: "orta",
      points: 1.1,
      category: "So‘zlarni o‘z o‘rniga qo‘yish",
      isOriginal: false,
      prompt: "다음 (가)~(라)를 순서대로 맞게 배열한 것을 고르십시오. (Gaplarni mantiqiy tartibda joylashtiring.)",
      passage: "(가) 이처럼 식물은 주변 환경의 변화를 감지하고 스스로 생존 전략을 바꾼다.\n(나) 가을이 되어 낮의 길이가 짧아지고 기온이 떨어지면 나무는 겨울을 날 준비를 한다.\n(다) 잎을 떨어뜨리는 것은 추운 겨울 동안 수분 손실을 줄이고 양분을 보존하기 위해서이다.\n(라) 우선 잎의 색깔이 단풍으로 물든 뒤 서서히 가지에서 떨어지기 시작한다.",
      options: [
        "(나) - (다) - (라) - (가)",
        "(나) - (라) - (다) - (가)",
        "(라) - (나) - (다) - (가)",
        "(다) - (나) - (가) - (라)"
      ],
      answer: 1,
      explanation: "(나) Kuz kelishi bilan tayyorgarlik -> (라) Barglar sarg‘ayib to‘kila boshlaydi -> (다) Barg to‘kilishining sababi -> (가) '이처럼' umumlashtiruvchi xulosa."
    },
    {
      id: 17,
      tier: "orta",
      points: 1.1,
      category: "Matnga sarlavha topish",
      isOriginal: false,
      prompt: "다음 신문 기사의 제목으로 가장 알맞은 것을 고르십시오. (Gazeta xabariga eng mos sarlavhani toping.)",
      passage: "최근 대형 마트와 온라인 쇼핑몰에서 소포장 상품의 판매량이 급증하고 있다. 1~2인 가구가 전체 가구의 절반 가까이 차지하면서 대용량 제품을 사서 남기기보다 필요한 만큼만 구매하려는 소비자가 늘었기 때문이다. 식품 업계는 이러한 흐름에 발맞추어 과일 반 통, 1인분 반찬 등 소량 맞춤형 상품군을 확대하고 있다.",
      options: [
        "1~2인 가구 증가, 소포장·맞춤형 소비 대세로",
        "대용량 할인 행사로 대형 마트 매출 급감",
        "온라인 쇼핑몰 배송 지연에 소비자 불만 고조",
        "식품 가격 상승으로 가정 내 직접 요리 증가"
      ],
      answer: 0,
      explanation: "1–2 kishilik xonadonlar ko‘paygani sabab kichik qadoqlangan (소포장) mahsulotlar sotuvi oshayotgani haqidagi yangilikka ① sarlavha to‘liq mos."
    },
    {
      id: 18,
      tier: "orta",
      points: 1.1,
      category: "Matnga sarlavha topish",
      isOriginal: false,
      prompt: "다음 글의 제목으로 가장 적절한 것을 고르십시오. (Matn mazmuniga eng mos sarlavhani toping.)",
      passage: "공공장소에서 다른 사람을 배려하는 작은 습관이 사회의 품격을 결정한다. 지하철에서 내리는 사람이 먼저 내린 뒤 탑승하거나, 도서관에서 휴대전화를 무음으로 설정하는 일은 거창한 규칙이 아니다. 하지만 이러한 사소한 질서가 지켜질 때 모두가 쾌적하고 안전하게 공간을 이용할 수 있다.",
      options: [
        "공공장소 이용 요금 인상의 불가피성",
        "대중교통 노선 확충과 시민 편의 증대",
        "사소한 배려가 만드는 성숙한 공공 질서",
        "도서관 내 전자기기 반입 전면 금지 논란"
      ],
      answer: 2,
      explanation: "Kichik odob-axloq va boshqalarni o‘ylash odatlari yetuk jamoat tartibini yaratishi haqida so‘z boradi."
    },
    {
      id: 19,
      tier: "orta",
      points: 1.1,
      category: "Ma’nodosh so‘zni topish",
      isOriginal: false,
      prompt: "밑줄 친 부분과 의미가 가장 비슷한 것을 고르십시오. (Tagiga chizilgan ibora bilan ma’nodosh variantni toping.)",
      passage: "이번 국제 학술 대회는 각국의 연구자들이 모여 최신 기술 동향을 공유하는 <u>뜻깊은</u> 자리였다.",
      options: [
        "의미 있는",
        "번거로운",
        "단조로운",
        "사소한"
      ],
      answer: 0,
      explanation: "'뜻깊다' = chuqur ma’noga ega, ahamiyatli = '의미 있다'."
    },
    {
      id: 20,
      tier: "orta",
      points: 1.1,
      category: "Ma’nodosh so‘zni topish",
      isOriginal: false,
      prompt: "밑줄 친 부분과 바꾸어 쓸 수 있는 가장 알맞은 표현을 고르십시오. (Tagiga chizilgan ibora o‘rniga qo‘ysa bo‘ladigan variantni toping.)",
      passage: "장마철이 시작되기 전에 배수로를 미리 점검하고 보수해야 큰 피해를 <u>막을 수 있다</u>.",
      options: [
        "예방할 수 있다",
        "유발할 수 있다",
        "방치할 수 있다",
        "초래할 수 있다"
      ],
      answer: 0,
      explanation: "Katta talafotning oldini olmoq ('막다') = '예방하다' (oldini olmoq). '유발하다/초래하다' (keltirib chiqarmoq) va '방치하다' (e’tiborsiz tashlab qo‘ymoq) zid ma’noda."
    },

    // ==================== QIYIN (21–30, 1.3 ball · TOPIK 4–5) ====================
    {
      id: 21,
      tier: "qiyin",
      points: 1.3,
      category: "Bo‘sh joyga mos so‘zni topish",
      isOriginal: false,
      prompt: "다음 글의 빈칸에 들어갈 말로 가장 알맞은 것을 고르십시오.",
      passage: "경제학에서 ‘기회비용’이란 어떤 선택을 함으로써 포기해야 하는 다른 대안의 가치를 뜻한다. 제한된 자원과 시간 속에서 모든 것을 동시에 가질 수는 없기 때문에, 하나의 선택을 내릴 때는 반드시 다른 선택의 이익을 ( ㅤㅤ ) 합리적인 판단을 내릴 수 있다.",
      options: [
        "무시하고서야",
        "고려해야만",
        "회피하더라도",
        "과장할수록"
      ],
      answer: 1,
      explanation: "Muqobil imkoniyat xarajatini (기회비용) inobatga olgandagina ('고려해야만') oqilona qaror chiqarish mumkin."
    },
    {
      id: 22,
      tier: "qiyin",
      points: 1.3,
      category: "Bo‘sh joyga mos so‘zni topish",
      isOriginal: false,
      prompt: "다음 글의 빈칸에 가장 알맞은 연결 표현을 고르십시오.",
      passage: "새로운 제도를 도입할 때에는 기대되는 긍정적 효과뿐만 아니라 예상치 못한 부작용까지 면밀히 검토해야 한다. 충분한 사전 논의 없이 성급하게 정책을 추진하다가는 본래의 취지와는 정반대의 결과를 ( ㅤㅤ ).",
      options: [
        "낳기 십상이다",
        "외면할 법하다",
        "거두기 마련이다",
        "이루고야 만다"
      ],
      answer: 0,
      explanation: "-기 십상이다 = \"osonlikcha (salbiy) natijaga olib keladi / ko‘pincha shunday bo‘ladi\". Oldindan muhokamasiz shoshilinch joriy etilsa, aks natija berishi oson ('낳기 십상이다')."
    },
    {
      id: 23,
      tier: "qiyin",
      points: 1.3,
      category: "So‘z va ibora ma’nosini topish",
      isOriginal: false,
      prompt: "밑줄 친 관용 표현이 문맥상 의미하는 바로 가장 알맞은 것을 고르십시오.",
      passage: "오랫동안 갈등을 겪던 두 기업이 이번 기술 협력을 계기로 과거의 앙금을 털고 <u>손을 맞잡기로</u> 했다.",
      options: [
        "서로 책임을 떠넘기며 경쟁하기로",
        "갈등을 멈추고 공동의 목표를 위해 협력하기로",
        "기존 계약을 해지하고 독자 노선을 걷기로",
        "상대방의 기술 유출 여부를 조사하기로"
      ],
      answer: 1,
      explanation: "'손을 맞잡다' — qo‘l ushlashmoq, ya’ni kelishmovchilikni unutib hamkorlik qilmoq."
    },
    {
      id: 24,
      tier: "qiyin",
      points: 1.3,
      category: "So‘z va ibora ma’nosini topish",
      isOriginal: false,
      prompt: "다음 상황에 가장 잘 어울리는 사자성어(to‘rt iyeroglifli ibora)를 고르십시오.\nVaziyat: Bahs paytida faqat o‘z nuqtai nazaridan turib gapirmay, o‘zini suhbatdoshning o‘rniga qo‘yib fikrlash.",
      passage: "",
      options: [
        "역지사지(易地思之)",
        "일석이조(一石二鳥)",
        "동문서답(東問西答)",
        "금상첨화(錦上添花)"
      ],
      answer: 0,
      explanation: "역지사지(易地思之) — o‘rnini almashtirib o‘ylab ko‘rish (boshqaning o‘rniga o‘zini qo‘yish). 일석이조 = bir o‘q bilan ikki quyon; 동문서답 = savolga aloqasiz javob; 금상첨화 = yaxshi ustiga yana yaxshi."
    },
    {
      id: 25,
      tier: "qiyin",
      points: 1.3,
      category: "So‘zlarni o‘z o‘rniga qo‘yish",
      isOriginal: false,
      prompt: "다음 [보기]의 문장이 들어가기에 가장 알맞은 곳을 고르십시오. (Berilgan gapni matnning qaysi o‘rniga qo‘yish to‘g‘ri?)",
      passage: "[보기] 그러나 이러한 편견과 달리, 적당한 낮잠은 오후의 인지 능력과 집중력을 회복시키는 데 효과적이다.\n\n현대 직장인이나 학생들 사이에서는 낮잠을 게으름의 상징으로 여기는 경우가 적지 않다. ( ㉠ ) 바쁜 일과 중에 잠깐이라도 눈을 붙이는 것을 시간 낭비로 치부하기 때문이다. ( ㉡ ) 실제로 여러 수면 의학 연구에 따르면 15~20분 정도의 짧은 낮잠은 뇌의 피로를 풀어 주고 기억력을 향상시키는 것으로 나타났다. ( ㉢ ) 다만 30분 이상 깊게 잠들면 오히려 밤 수면을 방해할 수 있으므로 시간 조절에 유의해야 한다. ( ㉣ )",
      options: [
        "㉠",
        "㉡",
        "㉢",
        "㉣"
      ],
      answer: 1,
      explanation: "㉠–㉡ orasida xurofotning sababi tushuntiriladi ('...시간 낭비로 치부하기 때문이다'). Shundan so‘ng ㉡ da '그러나 이러한 편견과 달리...' (ammo bunday qarashdan farqli o‘laroq) kirib keladi va uning ortidan tadqiqot dalili ('실제로...') davom etadi."
    },
    {
      id: 26,
      tier: "qiyin",
      points: 1.3,
      category: "So‘zlarni o‘z o‘rniga qo‘yish",
      isOriginal: false,
      prompt: "다음 [보기]의 문장이 들어가기에 가장 알맞은 곳을 고르십시오.",
      passage: "[보기] 문제는 이렇게 편리한 자동화 기능이 오히려 사용자의 기초 판단력을 무디게 만든다는 점이다.\n\n내비게이션이나 자동 완성 기능 같은 디지털 보조 도구는 인간의 실수를 줄이고 업무 효율을 높여 준다. ( ㉠ ) 낯선 길을 찾을 때 지도를 일일이 읽지 않아도 음성 안내만 따라가면 목적지에 쉽게 도착할 수 있다. ( ㉡ ) 내비게이션에 전적으로 의존하다 보면 공간 감각이 퇴화해 기기가 작동하지 않을 때 전혀 방향을 잡지 못하게 된다. ( ㉢ ) 따라서 기술을 활용하되 기본적인 인지 역량을 유지하려는 균형 감각이 필요하다. ( ㉣ )",
      options: [
        "㉠",
        "㉡",
        "㉢",
        "㉣"
      ],
      answer: 1,
      explanation: "㉠ va ㉡ da navigatorning qulayligi ta’riflanadi. ㉡ da esa '문제는... (muammo shundaki...)' gapi qo‘yilib, ortidan '내비게이션에 전적으로 의존하다 보면...' degan salbiy misol keladi."
    },
    {
      id: 27,
      tier: "qiyin",
      points: 1.3,
      category: "Matnga sarlavha topish",
      isOriginal: false,
      prompt: "다음 글의 제목으로 가장 알맞은 것을 고르십시오.",
      passage: "과거에는 박물관이나 미술관이 유물을 유리 진열장 안에 보관하고 관람객이 수동적으로 감상하는 공간으로 여겨졌다. 하지만 최근에는 관람객이 직접 디지털 콘텐츠를 조작하거나 가상의 역사 현장을 체험하는 참여형 전시가 대세를 이루고 있다. 관람객을 단순한 구경꾼이 아니라 이야기를 함께 만들어 가는 주체로 초대함으로써 문화 향유의 깊이를 더하고 있는 것이다.",
      options: [
        "관람객 참여로 진화하는 박물관의 전시 방식",
        "유물 보존을 위한 전시실 출입 제한 강화",
        "디지털 기기 오작동으로 인한 미술관 관람 불편",
        "역사 유물의 해외 반출과 환수 노력"
      ],
      answer: 0,
      explanation: "Muzeylar passiv tomoshadan faol ishtirokchi (참여형 전시) modeliga o‘tib rivojlanayotgani matnning asosiy mavzusi."
    },
    {
      id: 28,
      tier: "qiyin",
      points: 1.3,
      category: "Matnga sarlavha topish",
      isOriginal: false,
      prompt: "다음 글의 중심 내용을 가장 잘 나타낸 제목을 고르십시오.",
      passage: "사람들은 흔히 갈등이 없는 상태만을 평화롭다고 생각한다. 그러나 서로 다른 가치관을 지닌 구성원들이 모인 사회에서 의견 충돌은 피할 수 없는 자연스러운 현상이다. 진정한 성숙함은 갈등을 억지로 덮어 두는 데 있는 것이 아니라, 상호 존중의 규칙 아래에서 이견을 공론화하고 합리적인 타협점을 찾아내는 과정에 있다.",
      options: [
        "갈등 없는 사회를 만들기 위한 엄격한 여론 통제",
        "타협의 부재가 초래한 현대 사회의 경제적 손실",
        "이견을 덮기보다 존중과 대화로 풀어 가는 성숙한 갈등 관리",
        "개인주의 확산으로 인한 공동체 의식의 완전한 소멸"
      ],
      answer: 2,
      explanation: "Ixtilofni yashirish emas, o‘zaro hurmat va muloqot orqali murosaga kelish yetuk jamiyat belgisi ekani aytilgan."
    },
    {
      id: 29,
      tier: "qiyin",
      points: 1.3,
      category: "Ma’nodosh so‘zni topish",
      isOriginal: false,
      prompt: "밑줄 친 부분과 의미가 가장 가까운 것을 고르십시오.",
      passage: "작가는 화려한 미사여구를 배제하고 담백한 문체로 인물의 내면을 <u>섬세하게</u> 그려 냈다.",
      options: [
        "정교하게",
        "조잡하게",
        "급박하게",
        "모호하게"
      ],
      answer: 0,
      explanation: "'섬세하다' (nozik, mayda tafsilotlargacha e’tiborli) ma’nosiga '정교하다' (nafis, puxta) eng yaqin."
    },
    {
      id: 30,
      tier: "qiyin",
      points: 1.3,
      category: "Ma’nodosh so‘zni topish",
      isOriginal: false,
      prompt: "밑줄 친 부분과 바꾸어 쓸 수 있는 가장 알맞은 표현을 고르십시오.",
      passage: "지속적인 연구 개발 투자가 뒷받침되지 않는다면 기업의 경쟁력은 머지않아 한계에 <u>부딪히게 될 것이다</u>.",
      options: [
        "직면하게 될 것이다",
        "기여하게 될 것이다",
        "부합하게 될 것이다",
        "편승하게 될 것이다"
      ],
      answer: 0,
      explanation: "Chegaraga/muammoga duch kelmoq ('부딪히다') = '직면하다'. '기여하다' (hissa qo‘shmoq), '부합하다' (mos kelmoq), '편승하다' (foydalanib ergashmoq)."
    },

    // ==================== O'TA QIYIN (31–40, 1.7 ball · TOPIK 5–6) ====================
    {
      id: 31,
      tier: "ota_qiyin",
      points: 1.7,
      category: "Bo‘sh joyga mos so‘zni topish",
      isOriginal: false,
      prompt: "다음 글의 빈칸에 들어갈 말로 가장 적절한 것을 고르십시오. (TOPIK 5–6 daraja)",
      passage: "우리는 종종 타인의 행동은 그의 성격이나 기질 같은 내적 요인에서 비롯된 것으로 해석하는 반면, 자신의 실수는 어쩔 수 없는 외부 상황 탓으로 돌리는 경향이 있다. 심리학에서는 이를 ‘행위자-관찰자 편향’이라고 부른다. 자신이 행동의 주체일 때는 주변 환경의 제약이 눈에 잘 들어오지만, 타인을 바라볼 때는 그 사람의 행동 자체에만 시선이 집중되기 때문이다. 결국 인간은 객관적 사실을 판단할 때조차 ( ㅤㅤ ) 벗어나기 어렵다.",
      options: [
        "타인의 시선을 지나치게 의식하는 태도에서",
        "관점의 비대칭성에서 비롯되는 인지적 편향에서",
        "과거의 성공 경험에 대한 막연한 낙관에서",
        "공동체의 규범을 무조건적으로 따르려는 관성에서"
      ],
      answer: 1,
      explanation: "Matnda harakatlanuvchi (o‘zi) va kuzatuvchi (boshqalar) nuqtai nazaridagi nomutanosiblik tufayli yuzaga keladigan kognitiv moyillik ('관점의 비대칭성에서 비롯되는 인지적 편향') haqida gap ketmoqda."
    },
    {
      id: 32,
      tier: "ota_qiyin",
      points: 1.7,
      category: "Bo‘sh joyga mos so‘zni topish",
      isOriginal: false,
      prompt: "다음 글의 ( ㅤㅤ ) 안에 들어갈 가장 논리적인 내용을 고르십시오. (TOPIK 5–6 daraja)",
      passage: "민주주의 사회에서 다수결의 원칙은 신속하고 합법적인 의사 결정을 가능하게 하는 핵심 장치이다. 그러나 다수결이 언제나 최선의 진리나 정의를 보장하는 것은 아니다. 만약 소수의 의견이 수적 열세라는 이유만으로 논의 과정 자체에서 배제된다면, 다수결은 합리적 합의의 도구가 아니라 또 다른 형태의 폭력으로 전락할 수 있다. 그러므로 다수결이 정당성을 확보하기 위해서는 ( ㅤㅤ ) 전제가 반드시 수반되어야 한다.",
      options: [
        "소수의 반론이 충분히 숙의되고 존중받는 절차적 공론의",
        "다수의 결정에 대해 사후 이의 제기를 원천 봉쇄하는",
        "경제적 효율성을 최우선 기준으로 삼아 투표권을 제한하는",
        "모든 안건을 만장일치가 이루어질 때까지 무한정 연기하는"
      ],
      answer: 0,
      explanation: "Ko‘pchilik ovozining qonuniyligi ozchilik fikri chetlatilmay, muhokama jarayonida tinglanib hurmat qilinishiga ('소수의 반론이 충분히 숙의되고 존중받는 절차적 공론') bog‘liq."
    },
    {
      id: 33,
      tier: "ota_qiyin",
      points: 1.7,
      category: "So‘z va ibora ma’nosini topish",
      isOriginal: false,
      prompt: "밑줄 친 표현이 문맥 속에서 뜻하는 바로 가장 알맞은 것을 고르십시오. (TOPIK 5–6 daraja)",
      passage: "최근 데이터 기반의 맞춤형 행정이 효율성을 높이고 있으나, 개인정보 침해와 감시 사회화라는 <u>양날의 검을 쥐고 있다</u>는 비판 역시 거세다.",
      options: [
        "시행 시기가 너무 늦어 실질적 효과를 기대하기 어렵다",
        "유용성과 위험성이라는 상반된 두 측면을 동시에 지니고 있다",
        "관련 부처 간의 의견 대립으로 정책 집행이 중단되었다",
        "기존 행정 체계를 완전히 대체할 만큼 압도적인 우위를 점하고 있다"
      ],
      answer: 1,
      explanation: "'양날의 검' (ikki tig‘li qilich) — bir vaqtning o‘zida ham katta foyda (유용성), ham jiddiy xavf (위험성) tug‘diradigan hodisa."
    },
    {
      id: 34,
      tier: "ota_qiyin",
      points: 1.7,
      category: "So‘z va ibora ma’nosini topish",
      isOriginal: false,
      prompt: "밑줄 친 ‘도마 위에 오르다’와 문맥적 의미가 가장 잘 통하는 상황을 고르십시오. (TOPIK 5–6 daraja)",
      passage: "오랫동안 관행이라는 이름으로 묵인되어 왔던 채용 비리 문제가 감사 결과를 계기로 본격적으로 <u>도마 위에 올랐다</u>.",
      options: [
        "문제가 언론과 여론의 집중적인 비판 및 검증의 대상이 되었다.",
        "관련 당사자들이 원만하게 합의하여 사건이 조용히 종결되었다.",
        "비리 의혹이 사실무근으로 밝혀져 기관의 명예가 회복되었다.",
        "새로운 규정이 제정되기 전까지 논의 자체를 보류하기로 했다."
      ],
      answer: 0,
      explanation: "'도마 위에 오르다' (taxtakach ustiga chiqmoq) — jamoatchilik va OAV tomonidan qizg‘in tanqid, muhokama va tekshiruv obyektiga aylanmoq."
    },
    {
      id: 35,
      tier: "ota_qiyin",
      points: 1.7,
      category: "So‘zlarni o‘z o‘rniga qo‘yish",
      isOriginal: false,
      prompt: "다음 [보기]의 문장이 들어가기에 가장 알맞은 곳을 고르십시오. (TOPIK 5–6 daraja)",
      passage: "[보기] 그럼에도 불구하고 완벽히 공정해 보이는 알고리즘 역시 설계 과정에서 인간의 가치 판단과 기존 데이터의 편향성이 스며들 수밖에 없다.\n\n채용이나 대출 심사처럼 공정성이 생명인 영역에 인공지능 알고리즘을 도입하는 사례가 늘고 있다. ( ㉠ ) 사람의 주관적인 감정이나 선입견을 배제하고 오직 수치와 데이터에 근거해 판단할 수 있다는 기대감 때문이다. ( ㉡ ) 예컨대 과거의 인사 데이터를 학습한 인공지능이 특정 성별이나 배경에 불리한 점수를 매기는 오류가 실제로 보고된 바 있다. ( ㉢ ) 따라서 알고리즘의 판단을 맹신하기보다 그 작동 원리를 투명하게 검증할 수 있는 제도적 장치가 뒷받침되어야 한다. ( ㉣ )",
      options: [
        "㉠",
        "㉡",
        "㉢",
        "㉣"
      ],
      answer: 1,
      explanation: "㉠–㉡ da algoritmdan kutilayotgan xolislik umidi aytiladi. ㉡ da [보기] ('그럼에도 불구하고... 편향성이 스며들 수밖에 없다') qo‘yilib, ortidan '예컨대...' bilan aniq misol keltiriladi."
    },
    {
      id: 36,
      tier: "ota_qiyin",
      points: 1.7,
      category: "So‘zlarni o‘z o‘rniga qo‘yish",
      isOriginal: false,
      prompt: "다음 (가)~(라)를 논리적 흐름에 맞게 배열한 것을 고르십시오. (TOPIK 5–6 daraja)",
      passage: "(가) 이처럼 자원의 순환을 전제로 하는 ‘순환 경제’는 단순한 재활용을 넘어 설계 단계부터 폐기물을 줄이는 전략을 지향한다.\n(나) 그러나 자원의 고갈과 생태계 파괴가 임계점에 다다르면서 이러한 선형적 모델은 지속 가능성을 상실했다.\n(다) 대안으로 제시된 체계에서는 제품을 수리하거나 부품을 재사용해 수명을 극대화함으로써 가치 손실을 최소화한다.\n(라) 산업화 이후 인류 경제는 자원을 채굴해 제품을 만들고 사용한 뒤 버리는 ‘선형 경제’ 구조에 기반해 성장해 왔다.",
      options: [
        "(라) - (나) - (다) - (가)",
        "(라) - (다) - (나) - (가)",
        "(나) - (라) - (다) - (가)",
        "(다) - (라) - (나) - (가)"
      ],
      answer: 0,
      explanation: "(라) Tarixiy chiziqli iqtisodiyot (선형 경제) -> (나) '그러나... 이러한 선형적 모델은' inqirozi -> (다) Muqobil tizimning ishlash prinsipi -> (가) '이처럼 ... 순환 경제' deb nomlanuvchi xulosa."
    },
    {
      id: 37,
      tier: "ota_qiyin",
      points: 1.7,
      category: "Matnga sarlavha topish",
      isOriginal: false,
      prompt: "다음 글의 제목으로 가장 적절한 것을 고르십시오. (TOPIK 5–6 daraja)",
      passage: "고전 문학을 읽는 일은 단순히 옛사람들의 이야기를 감상하는 데 그치지 않는다. 시대적 배경과 사회 제도는 달라도 그 안에는 인간의 욕망과 고뇌, 사랑과 배신 같은 보편적 질문이 응축되어 있기 때문이다. 오늘날 우리가 수백 년 전의 텍스트에서 여전히 깊은 울림을 얻는 이유는, 고전이 당대의 한계를 넘어 시대를 초월하는 성찰의 거울 역할을 수행하기 때문이다.",
      options: [
        "고전 문학의 현대어 번역 과정에서 나타나는 오역 문제",
        "시대를 초월해 인간의 본질을 비추는 거울로서의 고전",
        "현대 소설과 고전 문학의 서사 구조 비교 분석",
        "역사적 사실 왜곡을 방지하기 위한 고문헌 고증의 중요성"
      ],
      answer: 1,
      explanation: "Matn mumtoz adabiyot davr chegarasidan oshib, insoniyatning abadiy savollarini aks ettiruvchi ko‘zgu ('시대를 초월해 인간의 본질을 비추는 거울') vazifasini bajarishi haqida."
    },
    {
      id: 38,
      tier: "ota_qiyin",
      points: 1.7,
      category: "Matnga sarlavha topish",
      isOriginal: false,
      prompt: "다음 글의 핵심 주제를 가장 잘 포괄하는 제목을 고르십시오. (TOPIK 5–6 daraja)",
      passage: "지역 소멸 위기가 가시화되면서 지방 도시들이 대규모 축제나 랜드마크 건설을 통해 단기 관광객 유치에 사활을 걸고 있다. 하지만 일회성 볼거리에 치중한 전략은 반짝 효과에 그칠 뿐, 정주 인구를 늘리거나 지역 경제를 자생적으로 유지하는 데에는 한계가 뚜렷하다. 진정한 지역 활성화는 외부인의 일시적 방문이 아니라, 그곳에 사는 주민들의 일자리와 교육, 의료 인프라가 선순환하는 삶의 터전을 가꾸는 데서 출발해야 한다.",
      options: [
        "외부 관광객 유치를 위한 대형 랜드마크 건립의 시급성",
        "일회성 축제를 넘어 자생적 정주 여건 개선으로: 지역 활성화의 조건",
        "지방 도시의 재정 자립도 하락과 중앙 정부의 무관심",
        "문화유산 관광 자원화를 통한 지역 브랜드 가치 상승"
      ],
      answer: 1,
      explanation: "Bir martalik festival va yodgorliklar o‘rniga aholining yashash sharoiti, ish o‘rinlari va infratuzilmani yaxshilash orqali hududni barqaror rivojlantirish zarurligi ta’kidlangan."
    },
    {
      id: 39,
      tier: "ota_qiyin",
      points: 1.7,
      category: "Ma’nodosh so‘zni topish",
      isOriginal: false,
      prompt: "밑줄 친 단어와 문맥상 의미가 가장 가까운 것을 고르십시오. (TOPIK 5–6 daraja)",
      passage: "경제 지표의 단기적인 수치 상승에만 몰두하다 보면 분배 불균형이나 환경 비용과 같은 구조적 문제를 <u>간과하기</u> 쉽다.",
      options: [
        "도외시하기",
        "부각하기",
        "타파하기",
        "견지하기"
      ],
      answer: 0,
      explanation: "'간과하다' (e’tibordan chetda qoldirmoq / ko‘z yummoq) = '도외시하다'. '부각하다' (bo‘rttirib ko‘rsatmoq), '타파하다' (bartaraf etmoq), '견지하다' (qat’iy saqlamoq)."
    },
    {
      id: 40,
      tier: "ota_qiyin",
      points: 1.7,
      category: "Ma’nodosh so‘zni topish",
      isOriginal: false,
      prompt: "밑줄 친 부분과 의미가 가장 비슷한 것을 고르십시오. (TOPIK 5–6 daraja)",
      passage: "개인의 사생활 보호라는 가치와 범죄 예방을 위한 공공의 안전이라는 가치는 정책 수립 과정에서 종종 <u>상충한다</u>.",
      options: [
        "충돌한다",
        "융합한다",
        "상승한다",
        "수렴한다"
      ],
      answer: 0,
      explanation: "'상충하다' (o‘zaro zid kelmoq / to‘qnashmoq) = '충돌하다'. '융합하다' (birikmoq), '수렴하다' (yaqinlashmoq / yig‘ilmoq)."
    }
  ];
})();
