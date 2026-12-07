// IV Respublika Koreys Tili Olimpiadasi — Tinglab tushunish (40 ta savol, 50 ball)
// Darajalar: Oson (1-10: 0.9), O'rta (11-20: 1.1), Qiyin (21-30: 1.3), O'ta qiyin (31-40: 1.7)

(function () {
  function svgBox(inner, viewBox = "0 0 260 135") {
    return `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
  }

  // Q4 SVGs: Exhibition rules (Camera X, Locker Bag, Drink X)
  function makeRuleIcon(x, label, iconPath, banned) {
    return `
      <g transform="translate(${x}, 18)">
        <rect x="0" y="0" width="66" height="72" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
        ${iconPath}
        ${banned
          ? `<circle cx="33" cy="34" r="22" fill="none" stroke="#dc2626" stroke-width="3.5"/>
             <line x1="18" y1="49" x2="48" y2="19" stroke="#dc2626" stroke-width="3.5"/>`
          : `<circle cx="51" cy="15" r="9" fill="#16a34a"/>
             <path d="M46 15 l3 3 l6 -6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>`
        }
        <text x="33" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">${label}</text>
      </g>`;
  }
  const camSvg = `<rect x="17" y="25" width="32" height="22" rx="4" fill="#334155"/><rect x="26" y="20" width="14" height="6" rx="2" fill="#334155"/><circle cx="33" cy="36" r="6" fill="#93c5fd"/>`;
  const lockerSvg = `<rect x="19" y="18" width="28" height="36" rx="3" fill="#1e40af"/><rect x="24" y="24" width="18" height="24" rx="2" fill="#dbeafe"/><circle cx="38" cy="36" r="2" fill="#1e40af"/>`;
  const cupSvg = `<path d="M23 23 h20 l-3 26 h-14 z" fill="#0ea5e9"/><rect x="21" y="19" width="24" height="4" rx="1.5" fill="#0369a1"/><line x1="36" y1="12" x2="33" y2="23" stroke="#0369a1" stroke-width="2.5"/>`;

  // Q5 SVGs: Desk arrangement (Left, Center, Right)
  function makeDeskSvg(left, center, right) {
    const items = {
      cup: (cx) => `<g transform="translate(${cx - 14}, 38)"><rect x="4" y="14" width="20" height="24" rx="3" fill="#0284c7"/><path d="M24 19 h5 a4 4 0 0 1 0 10 h-5" fill="none" stroke="#0284c7" stroke-width="2.5"/><text x="14" y="54" text-anchor="middle" font-size="10" fill="#334155" font-weight="700">컵</text></g>`,
      laptop: (cx) => `<g transform="translate(${cx - 26}, 32)"><rect x="4" y="6" width="44" height="28" rx="3" fill="#1e293b"/><rect x="8" y="10" width="36" height="20" fill="#93c5fd"/><polygon points="0,36 52,36 56,43 -4,43" fill="#475569"/><text x="26" y="60" text-anchor="middle" font-size="10" fill="#334155" font-weight="700">노트북</text></g>`,
      lamp: (cx) => `<g transform="translate(${cx - 16}, 24)"><path d="M16 48 v-18 l-8 -12 h18" fill="none" stroke="#334155" stroke-width="3"/><polygon points="18,10 34,20 22,26" fill="#f59e0b"/><rect x="6" y="48" width="22" height="5" rx="2" fill="#334155"/><text x="17" y="68" text-anchor="middle" font-size="10" fill="#334155" font-weight="700">스탠드</text></g>`
    };
    return svgBox(`
      <rect x="14" y="76" width="232" height="14" rx="4" fill="#cbd5e1"/>
      <rect x="24" y="90" width="12" height="32" fill="#94a3b8"/>
      <rect x="224" y="90" width="12" height="32" fill="#94a3b8"/>
      ${items[left](55)}
      ${items[center](130)}
      ${items[right](205)}
    `);
  }

  // Q6 SVGs: Laundry care icons
  function makeLaundrySvg(waterOk, shadeFlatOk, dryerOk, ironOk) {
    function badge(x, title, symbol, ok) {
      return `
        <g transform="translate(${x}, 18)">
          <rect width="54" height="62" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
          ${symbol}
          ${ok
            ? `<text x="27" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">${title} O</text>`
            : `<line x1="9" y1="53" x2="45" y2="9" stroke="#dc2626" stroke-width="3"/>
               <line x1="9" y1="9" x2="45" y2="53" stroke="#dc2626" stroke-width="3"/>
               <text x="27" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">${title} X</text>`
          }
        </g>`;
    }
    const sWater = `<path d="M10 24 l5 22 h24 l5 -22" fill="none" stroke="#0284c7" stroke-width="2.5"/><path d="M13 31 q7 4 14 0 t14 0" fill="none" stroke="#0284c7" stroke-width="2"/>`;
    const sShade = `<rect x="12" y="14" width="30" height="34" fill="none" stroke="#334155" stroke-width="2.2"/><line x1="12" y1="26" x2="24" y2="14" stroke="#334155" stroke-width="2"/><line x1="17" y1="32" x2="37" y2="32" stroke="#334155" stroke-width="2.5"/>`;
    const sDryer = `<rect x="12" y="14" width="30" height="34" fill="none" stroke="#334155" stroke-width="2.2"/><circle cx="27" cy="31" r="10" fill="none" stroke="#334155" stroke-width="2.2"/>`;
    const sIron = `<path d="M12 40 h28 l-5 -12 h-14 c-5 0 -9 5 -9 12 z" fill="none" stroke="#334155" stroke-width="2.2"/><path d="M19 28 l3 -6 h10" fill="none" stroke="#334155" stroke-width="2"/>`;
    return svgBox(`
      ${badge(10, "물세탁", sWater, waterOk)}
      ${badge(72, "그늘건조", sShade, shadeFlatOk)}
      ${badge(134, "건조기", sDryer, dryerOk)}
      ${badge(196, "다림질", sIron, ironOk)}
    `);
  }

  // Q14 SVGs: Grouped bar chart (2022 vs 올해)
  function makeBarChartSvg(vals2022, valsNow) {
    const cats = ["학원", "앱", "유튜브"];
    const xs = [44, 118, 192];
    const base = 104;
    const scale = 1.45;
    let bars = "";
    cats.forEach((c, idx) => {
      const h1 = vals2022[idx] * scale;
      const h2 = valsNow[idx] * scale;
      const x = xs[idx];
      bars += `
        <rect x="${x}" y="${base - h1}" width="18" height="${h1}" fill="#94a3b8" rx="2"/>
        <text x="${x + 9}" y="${base - h1 - 3}" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">${vals2022[idx]}</text>
        <rect x="${x + 21}" y="${base - h2}" width="18" height="${h2}" fill="#2563eb" rx="2"/>
        <text x="${x + 30}" y="${base - h2 - 3}" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">${valsNow[idx]}</text>
        <text x="${x + 19}" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">${c}</text>`;
    });
    return svgBox(`
      <line x1="26" y1="16" x2="26" y2="${base}" stroke="#64748b" stroke-width="1.5"/>
      <line x1="26" y1="${base}" x2="246" y2="${base}" stroke="#64748b" stroke-width="1.5"/>
      <rect x="150" y="8" width="10" height="10" fill="#94a3b8"/><text x="163" y="17" font-size="9.5" fill="#334155">2022</text>
      <rect x="196" y="8" width="10" height="10" fill="#2563eb"/><text x="209" y="17" font-size="9.5" fill="#1d4ed8">올해</text>
      ${bars}
    `);
  }

  // Q15 SVGs: Line chart (종이책 solid vs 전자책 dashed, 2021-2025)
  function makeLineChartSvg(paperPts, ebookPts) {
    const xs = [36, 86, 136, 186, 236];
    const yrs = ["21", "22", "23", "24", "25"];
    const pStr = paperPts.map((y, i) => `${xs[i]},${y}`).join(" ");
    const eStr = ebookPts.map((y, i) => `${xs[i]},${y}`).join(" ");
    const dotsP = paperPts.map((y, i) => `<circle cx="${xs[i]}" cy="${y}" r="3.2" fill="#0f172a"/>`).join("");
    const dotsE = ebookPts.map((y, i) => `<circle cx="${xs[i]}" cy="${y}" r="3.2" fill="#dc2626"/>`).join("");
    const xLbl = yrs.map((yr, i) => `<text x="${xs[i]}" y="122" text-anchor="middle" font-size="10" fill="#475569">${yr}년</text>`).join("");
    return svgBox(`
      <line x1="24" y1="16" x2="24" y2="106" stroke="#64748b" stroke-width="1.5"/>
      <line x1="24" y1="106" x2="248" y2="106" stroke="#64748b" stroke-width="1.5"/>
      <line x1="120" y1="14" x2="138" y2="14" stroke="#0f172a" stroke-width="2.5"/><text x="142" y="18" font-size="9.5" fill="#0f172a">종이책</text>
      <line x1="184" y1="14" x2="202" y2="14" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="4 3"/><text x="206" y="18" font-size="9.5" fill="#dc2626">전자책</text>
      <polyline fill="none" stroke="#0f172a" stroke-width="2.5" points="${pStr}"/>
      <polyline fill="none" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 3" points="${eStr}"/>
      ${dotsP}${dotsE}${xLbl}
    `);
  }

  window.OLIMPIADA_LISTENING = [
    // ==================== OSON (1–10, 0.9 ball) ====================
    {
      id: 1,
      tier: "oson",
      points: 0.9,
      category: "Gapning davomini topish",
      isOriginal: true,
      originalNum: 1,
      prompt: "남자가 이어서 할 행동으로 알맞은 것을 고르십시오. (Yigit keyingi navbatda qiladigan harakatni toping.)",
      script: [
        { speaker: "여자", text: "민수야, 내일 한국어 올림피아드 발표 자료는 다 준비했어?" },
        { speaker: "남자", text: "응, 대본은 어젯밤에 다 외웠는데 피피티(PPT) 디자인을 아직 못 끝냈어. 오늘 밤까지 마무리해야지." },
        { speaker: "여자", text: "그럼 내가 글씨 크기나 오탈자 같은 건 확인해 줄까?" },
        { speaker: "남자", text: "정말? 고마워. 지금 메일로 바로 보내 줄게." }
      ],
      options: [
        "발표 대본을 외운다.",
        "여자에게 메일을 보낸다.",
        "오탈자를 직접 수정한다.",
        "피피티 디자인을 새로 만든다."
      ],
      answer: 1,
      explanation: "Yigit oxirgi gapda \"지금 메일로 바로 보내 줄게\" (Hozir darhol elektron pochta orqali yuboraman) dedi."
    },
    {
      id: 2,
      tier: "oson",
      points: 0.9,
      category: "Gapning davomini topish",
      isOriginal: true,
      originalNum: 2,
      prompt: "여자의 마지막 말에 이어질 내용으로 가장 알맞은 것을 고르십시오. (Qizning oxirgi gapidan keyin davom etadigan eng mos javobni toping.)",
      script: [
        { speaker: "남자", text: "지수야, 이번 주말에 같이 도서관에 가서 모의고사 풀기로 한 거 기억하지?" },
        { speaker: "여자", text: "아, 미안해. 어제 갑자기 할머니 댁에 내려가게 돼서 이번 주말에는 시간이 안 될 것 같아." },
        { speaker: "남자", text: "그래? 어쩔 수 없지. 그럼 다음 주 월요일 방과 후에 만날까?" }
      ],
      options: [
        "응, 그때는 괜찮으니까 월요일에 보자.",
        "아니, 이번 주말에 할머니 댁에 안 갈 거야.",
        "미안하지만 모의고사는 어제 다 풀었어.",
        "그럼 이번 토요일 오전 10시에 도서관에서 만나."
      ],
      answer: 0,
      explanation: "Yigit dushanba kuni darsdan keyin ko‘rishishni taklif qildi (월요일 방과 후에 만날까?). Bunga mantiqiy rozilik ① variantda berilgan."
    },
    {
      id: 3,
      tier: "oson",
      points: 0.9,
      category: "Suhbatdagi asosiy fikrni topish",
      isOriginal: true,
      originalNum: 3,
      prompt: "여자의 중심 생각으로 알맞은 것을 고르십시오. (Qizning asosiy fikrini toping.)",
      script: [
        { speaker: "남자", text: "요즘 어휘력이 부족한 것 같아서 매일 단어장을 50개씩 무작정 외우고 있어." },
        { speaker: "여자", text: "단어를 많이 외우는 것도 좋지만, 예문 속에서 어떻게 쓰이는지 같이 익혀야 오래 기억에 남아." },
        { speaker: "남자", text: "하긴, 외울 때는 아는 것 같은데 막상 문장을 만들려고 하면 잘 떠오르지 않더라." },
        { speaker: "여자", text: "그러니까 오늘부터는 새 단어를 외울 때마다 짧은 문장이라도 직접 만들어 봐." }
      ],
      options: [
        "매일 50개 이상의 단어를 암기해야 한다.",
        "어휘력을 높이려면 예문과 함께 익히고 직접 써 봐야 한다.",
        "단어장을 자주 보는 것보다 듣기 연습을 먼저 해야 한다.",
        "어려운 한자어는 따로 정리해서 외우는 것이 효과적이다."
      ],
      answer: 1,
      explanation: "Qiz so‘zlarni misol gaplar ichida o‘rganishni (예문 속에서 어떻게 쓰이는지) va qisqa gaplar tuzishni (직접 만들어 봐) maslahat bermoqda."
    },
    {
      id: 4,
      tier: "oson",
      points: 0.9,
      category: "Suhbatga mos rasmni topish",
      isOriginal: false,
      prompt: "다음을 듣고 내용에 맞는 그림을 고르십시오. (Suhbat mazmuniga mos keladigan rasm/belgini toping.)",
      script: [
        { speaker: "안내", text: "관람객 여러분께 안내 말씀 드립니다. 전시실 내부에서는 작품 보호를 위해 사진 촬영이 금지되어 있습니다." },
        { speaker: "안내", text: "또한 큰 가방이나 우산은 입구 옆 물품 보관함에 보관하시고, 음료나 음식물은 가지고 들어오실 수 없습니다." }
      ],
      options: [
        {
          svg: svgBox(makeRuleIcon(12, "사진 촬영", camSvg, true) + makeRuleIcon(96, "물품 보관", lockerSvg, false) + makeRuleIcon(180, "음식 반입", cupSvg, true)),
          caption: "Suratga olish taqiqlangan · Buyumlar kamerada · Ichimlik taqiqlangan"
        },
        {
          svg: svgBox(makeRuleIcon(12, "사진 촬영", camSvg, false) + makeRuleIcon(96, "물품 보관", lockerSvg, false) + makeRuleIcon(180, "음식 반입", cupSvg, true)),
          caption: "Suratga olish ruxsat · Buyumlar kamerada · Ichimlik taqiqlangan"
        },
        {
          svg: svgBox(makeRuleIcon(12, "사진 촬영", camSvg, true) + makeRuleIcon(96, "물품 보관", lockerSvg, true) + makeRuleIcon(180, "음식 반입", cupSvg, true)),
          caption: "Hamma narsa taqiqlangan"
        },
        {
          svg: svgBox(makeRuleIcon(12, "사진 촬영", camSvg, true) + makeRuleIcon(96, "물품 보관", lockerSvg, false) + makeRuleIcon(180, "음식 반입", cupSvg, false)),
          caption: "Suratga olish taqiqlangan · Buyumlar kamerada · Ichimlik ruxsat"
        }
      ],
      answer: 0,
      explanation: "E’londa suratga olish taqiqlangani (촬영 금지), katta sumkalarni saqlash kamerasiga qo‘yish (보관함에 보관) va ichimlik/ovqat olib kirish mumkin emasligi (반입 불가) aytilgan. Bu ① rasmga to‘liq mos keladi."
    },
    {
      id: 5,
      tier: "oson",
      points: 0.9,
      category: "Suhbatga mos rasmni topish",
      isOriginal: false,
      prompt: "두 사람이 정리한 책상의 모습으로 알맞은 것을 고르십시오. (Ikki kishi tartibga keltirgan stol ko‘rinishini toping.)",
      script: [
        { speaker: "여자", text: "민수 씨, 공부하기 전에 책상 좀 정리합시다. 스탠드는 책상 오른쪽 끝에 놓을까요?" },
        { speaker: "남자", text: "네, 좋아요. 그리고 노트북은 가장 보기 편하게 한가운데에 두는 게 낫겠어요." },
        { speaker: "여자", text: "그럼 물 컵은 실수로 엎지르지 않도록 왼쪽 끝에 놓을게요." }
      ],
      options: [
        { svg: makeDeskSvg("cup", "laptop", "lamp"), caption: "Chap: 컵 · O‘rta: 노트북 · O‘ng: 스탠드" },
        { svg: makeDeskSvg("lamp", "laptop", "cup"), caption: "Chap: 스탠드 · O‘rta: 노트북 · O‘ng: 컵" },
        { svg: makeDeskSvg("cup", "lamp", "laptop"), caption: "Chap: 컵 · O‘rta: 스탠드 · O‘ng: 노트북" },
        { svg: makeDeskSvg("laptop", "cup", "lamp"), caption: "Chap: 노트북 · O‘rta: 컵 · O‘ng: 스탠드" }
      ],
      answer: 0,
      explanation: "Chiroq (스탠드) o‘ng chetga, noutbuk (노트북) o‘rtaga, stakan (컵) esa chap chetga qo‘yiladi. To‘g‘ri joylashuv ① rasmda ko‘rsatilgan."
    },
    {
      id: 6,
      tier: "oson",
      points: 0.9,
      category: "Suhbatga mos rasmni topish",
      isOriginal: false,
      prompt: "다음을 듣고 세탁 안내 표시로 알맞은 것을 고르십시오. (Eshitilgan ko‘rsatmaga mos kir yuvish belgilarini toping.)",
      script: [
        { speaker: "여자", text: "손님, 이 니트는 물세탁이 가능하지만 건조기를 사용하면 옷이 줄어들 수 있어요." },
        { speaker: "남자", text: "아, 그렇군요. 그럼 어떻게 말려야 하나요?" },
        { speaker: "여자", text: "그늘에서 평평하게 뉘어서 말리셔야 해요. 그리고 소재가 약하니까 다림질은 절대 하지 마세요." }
      ],
      options: [
        { svg: makeLaundrySvg(true, true, true, false), caption: "Suvda yuvish O · Soyada quritish O · Quritgich O · Dazmol X" },
        { svg: makeLaundrySvg(false, true, false, false), caption: "Suvda yuvish X · Soyada quritish O · Quritgich X · Dazmol X" },
        { svg: makeLaundrySvg(true, true, false, false), caption: "Suvda yuvish O · Soyada quritish O · Quritgich X · Dazmol X" },
        { svg: makeLaundrySvg(true, false, false, true), caption: "Suvda yuvish O · Soyada quritish X · Quritgich X · Dazmol O" }
      ],
      answer: 2,
      explanation: "Suvda yuvish mumkin (물세탁 가능), soyada yotqizib quritish kerak (그늘에 뉘어서 건조), quritgich va dazmol taqiqlangan (건조기·다림질 금지). Bu ③ variantga mos."
    },
    {
      id: 7,
      tier: "oson",
      points: 0.9,
      category: "Suhbat joyini aniqlash",
      isOriginal: false,
      prompt: "두 사람이 대화하고 있는 장소로 알맞은 곳을 고르십시오. (Ikki kishi suhbatlashayotgan joyni aniqlang.)",
      script: [
        { speaker: "남자", text: "저기요, 지난주에 대출한 한국 현대사 관련 도서 두 권을 반납하려고 하는데요." },
        { speaker: "여자", text: "네, 회원증과 책을 함께 주시면 바로 처리해 드리겠습니다. 연체된 날짜는 없네요." },
        { speaker: "남자", text: "혹시 대출 기간을 일주일 더 연장할 수도 있나요? 아직 다 못 읽어서요." },
        { speaker: "여자", text: "예약자가 없는 책이라서 1회에 한해 7일 연장이 가능합니다. 연장 처리해 드릴까요?" }
      ],
      options: [
        "서점 계산대 (Kitob do‘koni kassasi)",
        "도서관 대출·반납 데스크 (Kutubxona kitob berish/qaytarish stoli)",
        "박물관 안내실 (Muzey ma’lumotxonasi)",
        "출판사 편집실 (Nashriyot tahririyati)"
      ],
      answer: 1,
      explanation: "Kitob topshirish (반납), a’zolik kartasi (회원증), kechikish (연체) va muddatni uzaytirish (대출 기간 연장) iboralari suhbat kutubxonada bo‘layotganini ko‘rsatadi."
    },
    {
      id: 8,
      tier: "oson",
      points: 0.9,
      category: "Suhbat joyini aniqlash",
      isOriginal: false,
      prompt: "두 사람이 대화하고 있는 장소로 가장 알맞은 곳을 고르십시오. (Suhbat bo‘lib o‘tayotgan joyni toping.)",
      script: [
        { speaker: "여자", text: "이 셔츠가 색감은 예쁜데 소매가 조금 긴 것 같아서 한 치수 작은 걸로 입어 보고 싶어요." },
        { speaker: "남자", text: "잠시만요, 손님. 95 사이즈로 바로 가져다드리겠습니다. 탈의실은 저쪽 오른쪽에 있습니다." },
        { speaker: "여자", text: "감사합니다. 입어 보고 어울리면 바로 결제할게요." }
      ],
      options: [
        "세탁소 (Kimyoviy tozalash)",
        "의류 매장 (Kiyim do‘koni)",
        "우체국 (Pochta)",
        "수선실 (Tikuvchilik ustaxonasi)"
      ],
      answer: 1,
      explanation: "O‘lcham almashtirish (한 치수 작은 것 / 95 사이즈), kiyib ko‘rish xonasi (탈의실) va to‘lov (결제) kiyim do‘koniga xos."
    },
    {
      id: 9,
      tier: "oson",
      points: 0.9,
      category: "Savolga to‘g‘ri javob berish",
      isOriginal: false,
      prompt: "여자의 말에 이어질 남자의 대답으로 가장 알맞은 것을 고르십시오. (Qizning gapiga mos keladigan javobni tanlang.)",
      script: [
        { speaker: "여자", text: "준호 씨, 다음 주 금요일까지 제출해야 하는 보고서 초안은 다 작성했어요?" },
        { speaker: "남자", text: "아직 참고 자료를 정리하고 있어서 오늘 오후쯤에야 초안을 완성할 수 있을 것 같아요." },
        { speaker: "여자", text: "그럼 초안이 나오는 대로 저한테 먼저 보내 주세요. 제가 오탈자나 형식을 검토해 드릴게요." }
      ],
      options: [
        "네, 감사합니다. 다 쓰는 대로 바로 이메일로 보내 드리겠습니다.",
        "아니요, 지난주 금요일에 이미 보고서를 제출했습니다.",
        "미안하지만 다음 주에는 제가 휴가라서 보고서를 쓸 수 없어요.",
        "그럼 오탈자만 수정하고 보고서는 작성하지 않겠습니다."
      ],
      answer: 0,
      explanation: "Qiz qoralamani tugashi bilan yuborishni, o‘zi tekshirib berishini taklif qildi. Bunga minnatdorlik bilan yuborishga rozi bo‘lgan ① javob mos."
    },
    {
      id: 10,
      tier: "oson",
      points: 0.9,
      category: "Savolga to‘g‘ri javob berish",
      isOriginal: false,
      prompt: "남자의 마지막 말에 이어질 여자의 대답으로 알맞은 것을 고르십시오. (Yigitning gapidan keyin keladigan to‘g‘ri javobni tanlang.)",
      script: [
        { speaker: "남자", text: "수연 씨, 이번 주말에 열리는 한국 전통 음악회 표가 두 장 생겼는데 같이 갈래요?" },
        { speaker: "여자", text: "와, 정말요? 저도 평소에 가야금 연주를 꼭 한 번 직접 들어 보고 싶었어요." },
        { speaker: "남자", text: "잘됐네요! 공연이 토요일 오후 4시 시작이니까 3시 30분까지 공연장 앞에서 만날까요?" }
      ],
      options: [
        "네, 좋아요. 늦지 않게 3시 30분까지 도착할게요.",
        "아니요, 지난주 토요일에 이미 음악회를 보고 왔어요.",
        "글쎄요, 가야금보다는 서양 클래식 음악이 더 좋아요.",
        "그럼 표를 취소하고 다음 달에 다시 예매하는 게 어때요?"
      ],
      answer: 0,
      explanation: "Qiz konsertga borishni xohlagan va yigit soat 15:30 da uchrashishni taklif qilgan. Bunga rozilik bildirgan ① javob to‘g‘ri."
    },

    // ==================== O'RTA (11–20, 1.1 ball) ====================
    {
      id: 11,
      tier: "orta",
      points: 1.1,
      category: "Suhbatdagi asosiy fikrni topish",
      isOriginal: true,
      originalNum: 4,
      prompt: "들은 내용과 일치하는 것을 고르십시오. (Eshitilgan matn mazmuniga mos keladigan javobni toping.)",
      script: [
        { speaker: "남자", text: "수진 씨, 이번 교내 독서 토론 대회에 참가 신청했어요?" },
        { speaker: "여자", text: "네, 어제 신청서를 냈어요. 그런데 지정 도서가 생각보다 두꺼워서 기간 안에 다 읽을 수 있을지 걱정이에요." },
        { speaker: "남자", text: "저도 작년에 참가해 봤는데, 처음부터 끝까지 정독하는 것도 중요하지만 핵심 주제를 중심으로 메모하면서 읽으면 훨씬 수월해요." },
        { speaker: "여자", text: "좋은 방법이네요. 혹시 토론할 때 주의할 점도 있을까요?" },
        { speaker: "남자", text: "상대방의 의견을 끝까지 경청한 뒤에 논리적으로 반박하는 태도가 심사 기준에서 큰 비중을 차지해요." }
      ],
      options: [
        "여자는 내일 토론 대회 신청서를 제출할 예정이다.",
        "남자는 올해 처음으로 독서 토론 대회에 참가한다.",
        "지정 도서를 읽을 때는 핵심 주제를 메모하는 것이 도움이 된다.",
        "토론 심사에서는 상대방의 말을 끊고 빠르게 반박할수록 유리하다."
      ],
      answer: 2,
      explanation: "Yigit asosiy g‘oyalarni qayd etib o‘qish osonroq ekanini aytdi (핵심 주제를 중심으로 메모하면서 읽으면 훨씬 수월해요)."
    },
    {
      id: 12,
      tier: "orta",
      points: 1.1,
      category: "Suhbatdagi asosiy fikrni topish",
      isOriginal: true,
      originalNum: 5,
      prompt: "남자의 태도로 가장 알맞은 것을 고르십시오. (Yigitning suhbatdagi munosabatini aniqlang.)",
      script: [
        { speaker: "여자", text: "과장님, 이번에 새로 기획한 청소년 문화 축제 홍보 영상을 인터넷에만 올리면 어떨까요? 요즘 학생들은 TV보다 SNS를 훨씬 많이 보니까요." },
        { speaker: "남자", text: "물론 SNS 홍보가 파급력이 크다는 점은 인정합니다. 하지만 학부모님이나 지역 주민들에게까지 행사를 알리려면 지역 방송이나 학교 안내문도 병행해야 하지 않을까요?" },
        { speaker: "여자", text: "아, 학생들뿐만 아니라 가족 단위 방문객도 고려해야겠네요." },
        { speaker: "남자", text: "네, 그렇습니다. 온라인과 오프라인 홍보를 균형 있게 추진하는 것이 더 효과적일 겁니다." }
      ],
      options: [
        "여자의 의견을 전적으로 반대하며 기존 방식을 고수하고 있다.",
        "여자의 의견에 일부 공감하면서도 보완할 점을 제시하고 있다.",
        "홍보 예산을 줄이기 위해 온라인 홍보를 중단하자고 제안하고 있다.",
        "축제 대상을 청소년으로만 제한해야 한다고 주장하고 있다."
      ],
      answer: 1,
      explanation: "Yigit \"~점은 인정합니다. 하지만 ~도 병행해야 하지 않을까요?\" iborasi orqali fikrga qisman qo‘shilib, qo‘shimcha taklif kiritmoqda."
    },
    {
      id: 13,
      tier: "orta",
      points: 1.1,
      category: "Savolga to‘g‘ri javob berish",
      isOriginal: true,
      originalNum: 6,
      prompt: "남자가 점심시간에 교실에 있는 이유로 알맞은 것을 고르십시오. (Yigitning tushlik vaqtida sinfxonada o‘tirish sababini toping.)",
      script: [
        { speaker: "여자", text: "민재야, 너 원래 점심시간마다 운동장에서 축구했잖아. 요즘은 왜 계속 교실에만 있어?" },
        { speaker: "남자", text: "아, 다음 달에 열리는 전국 한국어 올림피아드 본선에 진출하게 됐거든." },
        { speaker: "여자", text: "와, 정말 축하해! 그런데 점심시간까지 쉴 틈 없이 공부하면 너무 피곤하지 않아?" },
        { speaker: "남자", text: "조금 힘들긴 하지만, 본선에서는 듣기랑 읽기뿐만 아니라 쓰기 문제도 출제된다고 해서 틈틈이 기출문제를 분석하고 있어." }
      ],
      options: [
        "다리를 다쳐서 축구를 할 수 없기 때문에",
        "올림피아드 본선 시험을 준비하기 위해",
        "점심시간에 교실 청소 당번을 맡았기 때문에",
        "친구들과 함께 쓰기 스터디 모임을 운영하기 위해"
      ],
      answer: 1,
      explanation: "Yigit final bosqichiga (올림피아드 본선) chiqqani uchun o‘tgan yilgi savollarni (기출문제) tahlil qilayotganini aytdi."
    },
    {
      id: 14,
      tier: "orta",
      points: 1.1,
      category: "Suhbatga mos rasmni topish",
      isOriginal: false,
      prompt: "다음 담화의 내용과 일치하는 그래프를 고르십시오. (Ma’lumot mazmuniga mos keladigan grafikni toping.)",
      script: [
        { speaker: "아나운서", text: "대학생들이 주로 이용하는 외국어 학습 방식을 조사한 결과, 2022년에는 '학원 수강'이 45%로 가장 높았고, '모바일 앱'이 30%, '유튜브 강의'가 25%를 차지했습니다." },
        { speaker: "아나운서", text: "그러나 올해 조사에서는 '모바일 앱'이 50%로 1위에 올랐고, '유튜브 강의'가 32%로 뒤를 이었으며, '학원 수강'은 18%로 크게 하락했습니다." }
      ],
      options: [
        { svg: makeBarChartSvg([45, 30, 25], [32, 50, 18]), caption: "2022: 45/30/25 · 올해: 32/50/18" },
        { svg: makeBarChartSvg([45, 30, 25], [18, 50, 32]), caption: "2022: 45/30/25 · 올해: 18/50/32" },
        { svg: makeBarChartSvg([30, 45, 25], [18, 50, 32]), caption: "2022: 30/45/25 · 올해: 18/50/32" },
        { svg: makeBarChartSvg([45, 25, 30], [50, 18, 32]), caption: "2022: 45/25/30 · 올해: 50/18/32" }
      ],
      answer: 1,
      explanation: "2022-yilda 학원 45%, 앱 30%, 유튜브 25%; bu yil esa 학원 18%, 앱 50%, 유튜브 32% ga teng. Bu ② grafikda aniq aks etgan."
    },
    {
      id: 15,
      tier: "orta",
      points: 1.1,
      category: "Suhbatga mos rasmni topish",
      isOriginal: false,
      prompt: "들은 내용에 맞는 변화 추이 그래프를 고르십시오. (Eshitilgan ma’lumotga mos o‘zgarish grafigini toping.)",
      script: [
        { speaker: "여자", text: "최근 5년간 시립 도서관 이용 통계를 살펴보면, 종이책 대출 건수는 2021년부터 올해까지 매년 꾸준히 감소하고 있습니다." },
        { speaker: "여자", text: "반면에 전자책 대출 건수는 2021년부터 2023년까지는 완만하게 증가하다가, 2024년에 급격하게 치솟았고 2025년에도 상승세를 이어 갔습니다." }
      ],
      options: [
        { svg: makeLineChartSvg([34, 46, 58, 70, 82], [86, 80, 74, 68, 62]), caption: "Qog‘oz kitob pasaymoqda · Elektron kitob bir tekis o‘smoqda" },
        { svg: makeLineChartSvg([82, 70, 58, 46, 34], [34, 42, 50, 78, 88]), caption: "Qog‘oz kitob o‘smoqda · Elektron kitob pasaymoqda" },
        { svg: makeLineChartSvg([34, 46, 58, 70, 82], [86, 80, 42, 68, 76]), caption: "Elektron kitob 2023-yilda sakrab, 2024-yilda tushgan" },
        { svg: makeLineChartSvg([34, 46, 58, 70, 82], [88, 82, 76, 38, 28]), caption: "Qog‘oz kitob muntazam pasaymoqda · Elektron kitob 2024-yilda keskin oshgan" }
      ],
      answer: 3,
      explanation: "Qog‘oz kitob (yaxlit chiziq) 2021-yildan 2025-yilgacha uzluksiz pasaymoqda; elektron kitob (uzuk chiziq) 2021–2023 da sekin o‘sib, 2024-yilda keskin ko‘tarilgan va 2025-yilda ham o‘sishda davom etgan. Bu ④ grafik."
    },
    {
      id: 16,
      tier: "orta",
      points: 1.1,
      category: "Suhbat joyini aniqlash",
      isOriginal: false,
      prompt: "이 대화가 이루어지고 있는 장소로 알맞은 곳을 고르십시오. (Ushbu suhbat kechayotgan joyni aniqlang.)",
      script: [
        { speaker: "남자", text: "죄송합니다, 선생님. 어제 제출한 한국어 에세이에서 문법 오류가 많았을 것 같아 걱정입니다." },
        { speaker: "여자", text: "아, 전반적인 논리 전개는 아주 훌륭했어요. 다만 구어체 표현이 몇 군데 섞여 있어서 격식 있는 문어체로 고치면 훨씬 완성도가 높아질 거예요." },
        { speaker: "남자", text: "어떤 부분을 수정하면 좋을지 구체적으로 짚어 주실 수 있을까요?" },
        { speaker: "여자", text: "여기 빨간색으로 표시해 둔 문장들을 함께 보면서 자연스러운 연결 어미로 바꿔 봅시다." }
      ],
      options: [
        "대학교 연구실 / 교수 상담실 (Universitet o‘qituvchi maslahat xonasi)",
        "방송국 녹음실 (Tele-radio studiyasi)",
        "시청 민원실 (Shahar hokimiyati qabulxonasi)",
        "서점 행사장 (Kitob do‘koni tadbir zali)"
      ],
      answer: 0,
      explanation: "Talabaning ustozga (선생님) topshirgan inshosini (에세이) qizil qalamda belgilab birga tahrir qilishi universitet maslahat/o‘qituvchi xonasida sodir bo‘ladi."
    },
    {
      id: 17,
      tier: "orta",
      points: 1.1,
      category: "Suhbat joyini aniqlash",
      isOriginal: false,
      prompt: "두 사람이 대화하고 있는 장소로 가장 알맞은 곳을 고르십시오. (Suhbat bo‘layotgan joyni toping.)",
      script: [
        { speaker: "여자", text: "안녕하세요. 오늘 오후 2시에 인천에서 출발한 비행기를 타고 왔는데, 제 수하물이 아직 나오지 않아서요." },
        { speaker: "남자", text: "불편을 드려 죄송합니다. 항공권과 수하물 영수증을 보여 주시겠어요? 어느 편명인지 확인해 보겠습니다." },
        { speaker: "여자", text: "여기 있습니다. 가방 색깔은 진한 남색이고 손잡이에 노란색 이름표가 붙어 있어요." },
        { speaker: "남자", text: "확인 결과 환승 과정에서 짐이 다음 편으로 늦게 실렸네요. 도착 주소지를 적어 주시면 오늘 저녁 안으로 직접 배송해 드리겠습니다." }
      ],
      options: [
        "기차역 매표소 (Temiryo‘l chipta kassasi)",
        "공항 수하물 분실물 센터 (Aeroport yo‘qolgan yuklar bo‘limi)",
        "호텔 프런트 데스크 (Mehmonxona qabulxonasi)",
        "여행사 상담 창구 (Sayohat agentligi)"
      ],
      answer: 1,
      explanation: "Parvoz (비행기), yuk kvitansiyasi (수하물 영수증), reys raqami (편명) va tranzitda yuk qolib ketishi (환승 과정) aeroportning yuklar bo‘limiga ishora qiladi."
    },
    {
      id: 18,
      tier: "orta",
      points: 1.1,
      category: "Gapning davomini topish",
      isOriginal: false,
      prompt: "여자가 이어서 할 행동으로 가장 알맞은 것을 고르십시오. (Qiz keyingi navbatda qiladigan harakatni toping.)",
      script: [
        { speaker: "남자", text: "팀장님, 내일 오전 신제품 발표회 자료 인쇄는 다 마쳤습니다. 그런데 발표장 음향 시설 점검은 아직 못 했어요." },
        { speaker: "여자", text: "그래요? 발표 직전에 문제가 생기면 큰일이니까 지금 바로 확인해야겠네요." },
        { speaker: "남자", text: "제가 내려가서 볼까요, 아니면 팀장님께서 직접 가시겠어요?" },
        { speaker: "여자", text: "박 대리는 회의실 자리 배치부터 마무리해 주세요. 음향 장비는 제가 직접 기술팀 직원과 함께 내려가서 테스트해 볼게요." }
      ],
      options: [
        "발표 자료를 다시 인쇄한다.",
        "기술팀 직원과 음향 시설을 점검한다.",
        "회의실의 좌석 배치를 변경한다.",
        "박 대리에게 음향 점검을 맡긴다."
      ],
      answer: 1,
      explanation: "Ayol rahbar (팀장) o‘zi texnik bo‘lim xodimi bilan tushib ovoz uskunalarini tekshirib ko‘rishini aytdi (제가 직접 기술팀 직원과 함께 내려가서 테스트해 볼게요)."
    },
    {
      id: 19,
      tier: "orta",
      points: 1.1,
      category: "Suhbatga sarlavha topish",
      isOriginal: false,
      prompt: "이 대화를 가장 잘 요약한 제목을 고르십시오. (Ushbu suhbatga eng mos sarlavhani toping.)",
      script: [
        { speaker: "남자", text: "요즘 젊은 세대 사이에서 '소확행'을 넘어 불필요한 지출을 줄이고 꼭 필요한 것만 사는 '요노(YONO)' 소비가 확산되고 있더군요." },
        { speaker: "여자", text: "맞아요. 물가가 오르고 경기 침체가 길어지면서 과시용 소비보다는 실용성과 가성비를 따지는 경향이 뚜렷해진 것 같아요." },
        { speaker: "남자", text: "단순히 돈을 아끼는 것뿐만 아니라 중고 거래나 공유 경제를 적극 활용하는 모습도 인상적이네요." }
      ],
      options: [
        "과시적 소비의 증가와 명품 시장의 호황",
        "물가 상승으로 인한 대학생들의 취업난",
        "실용성을 중시하는 새로운 소비문화, 요노의 확산",
        "온라인 쇼핑몰의 할인 경쟁과 문제점"
      ],
      answer: 2,
      explanation: "Suhbatda amaliylik va tejamkorlikni ustun qo‘yadigan yangi iste’mol madaniyati — YONO (요노 소비)ning tarqalishi haqida gap ketmoqda."
    },
    {
      id: 20,
      tier: "orta",
      points: 1.1,
      category: "Savolga to‘g‘ri javob berish",
      isOriginal: false,
      prompt: "남자의 마지막 말에 이어질 여자의 대답으로 가장 알맞은 것을 고르십시오. (Yigitning gapidan keyin qizning eng mos javobini toping.)",
      script: [
        { speaker: "여자", text: "부장님, 다음 달에 진행될 한국 문화 교류 행사 예산안이 예상보다 조금 초과되었습니다." },
        { speaker: "남자", text: "그래요? 어느 항목에서 비용이 많이 늘어난 건가요?" },
        { speaker: "여자", text: "초청 강사료와 통역 비용이 올랐습니다. 기념품 단가를 낮추면 전체 예산을 맞출 수 있을 것 같은데 어떻게 할까요?" },
        { speaker: "남자", text: "행사 취지상 강연의 질과 통역의 정확성이 무엇보다 중요하니까, 그쪽 예산은 그대로 유지하고 기념품 비용을 조정하는 방향으로 다시 정리해 보세요." }
      ],
      options: [
        "알겠습니다. 강사료와 통역비는 유지하고 기념품 예산을 줄여서 수정안을 올리겠습니다.",
        "네, 그럼 강연과 통역 시간을 절반으로 단축해서 비용을 절감하겠습니다.",
        "죄송하지만 기념품 단가를 더 올려서 고급스러운 제품으로 준비하겠습니다.",
        "그렇다면 행사 일정 자체를 내년으로 연기하는 편이 낫겠습니다."
      ],
      answer: 0,
      explanation: "Bo‘lim boshlig‘i ma’ruza va tarjima xarajatlarini o‘zgarishsiz qoldirib, esdalik sovg‘alari xarajatini kamaytirishni buyurdi. Bunga ① javob to‘liq mos."
    },

    // ==================== QIYIN (21–30, 1.3 ball) ====================
    {
      id: 21,
      tier: "qiyin",
      points: 1.3,
      category: "Savolga to‘g‘ri javob berish",
      isOriginal: true,
      originalNum: 7,
      prompt: "들은 내용과 일치하는 것을 고르십시오. (Eshitilgan e’lon mazmuniga mos keladigan javobni toping.)",
      script: [
        { speaker: "안내", text: "안내 말씀 드립니다. 잠시 후 오전 10시부터 대강당에서 제4회 전국 한국어 올림피아드 결선 대회가 시작됩니다. 참가 학생들은 시작 15분 전까지 지정된 좌석에 착석해 주시기 바라며, 신분증과 수험표를 책상 오른쪽 위에 놓아 주십시오. 아울러 시험이 시작된 후에는 휴대전화 전원을 완전히 꺼 주셔야 하며, 진동으로 설정해 둔 경우에도 부정행위로 간주될 수 있으니 각별히 유의하시기 바랍니다." }
      ],
      options: [
        "대회는 오전 10시 15분에 대강당에서 시작된다.",
        "신분증은 가방 안에 넣고 수험표만 책상 위에 둔다.",
        "시험 중 휴대전화를 진동으로 해 두어도 문제가 없다.",
        "참가자는 대회 시작 15분 전까지 지정석에 앉아야 한다."
      ],
      answer: 3,
      explanation: "E’londa tadbir boshlanishidan 15 daqiqa oldin belgilangan o‘ringa o‘tirish (시작 15분 전까지 지정된 좌석에 착석) so‘ralgan. Telefonni vibratsiyada qoldirish ham qoidabuzarlik (부정행위) hisoblanadi."
    },
    {
      id: 22,
      tier: "qiyin",
      points: 1.3,
      category: "Suhbatdagi asosiy fikrni topish",
      isOriginal: true,
      originalNum: 8,
      prompt: "이 뉴스의 중심 내용으로 가장 알맞은 것을 고르십시오. (Ushbu yangilikning asosiy mazmunini toping.)",
      script: [
        { speaker: "아나운서", text: "최근 종이책 대신 전자책이나 오디오북을 이용하는 젊은 층이 빠르게 늘고 있습니다. 출판 업계에 따르면 올해 20대 독자의 전자책 구매율은 지난해보다 35% 이상 증가했습니다. 스마트폰이나 태블릿 PC만 있으면 언제 어디서든 원하는 책을 가볍게 읽을 수 있다는 점이 가장 큰 장점으로 꼽힙니다. 이에 따라 대형 서점들도 무제한 구독 서비스를 확대하며 변화하는 독서 환경에 발 빠르게 대응하고 있습니다." }
      ],
      options: [
        "종이책의 가격이 급등하면서 독서 인구가 줄어들고 있다.",
        "전자책 이용자가 늘어나면서 서점들도 관련 서비스를 확대하고 있다.",
        "오디오북 제작 비용이 높아져 출판사들이 어려움을 겪고 있다.",
        "스마트폰 사용 시간 증가로 청소년의 시력 저하 문제가 심각하다."
      ],
      answer: 1,
      explanation: "Elektron kitob xaridorlari ko‘paygani sababli yirik kitob do‘konlari cheksiz obuna xizmatlarini kengaytirmoqda (무제한 구독 서비스를 확대)."
    },
    {
      id: 23,
      tier: "qiyin",
      points: 1.3,
      category: "Suhbatdagi asosiy fikrni topish",
      isOriginal: true,
      originalNum: 9,
      prompt: "강연자의 중심 생각으로 가장 알맞은 것을 고르십시오. (Ma’ruzachining asosiy fikrini toping.)",
      script: [
        { speaker: "강연자", text: "우리는 흔히 ‘제로 웨이스트(Zero Waste)’라고 하면 쓰레기를 단 하나도 만들지 않는 완벽한 생활을 떠올립니다. 하지만 일상생활에서 쓰레기를 완전히 없애는 것은 현실적으로 불가능에 가깝습니다. 진정한 제로 웨이스트의 핵심은 완벽함이 아니라, 불필요한 소비를 줄이고 재사용할 수 있는 물건을 선택하려는 지속적인 실천에 있습니다. 처음부터 거창한 목표를 세우기보다 텀블러를 챙기거나 일회용 빨대를 거절하는 작은 행동부터 시작하는 것이 중요합니다." }
      ],
      options: [
        "쓰레기를 완전히 없애지 못하면 환경 보호는 의미가 없다.",
        "제로 웨이스트를 실천하려면 비싼 친환경 제품을 구매해야 한다.",
        "완벽함을 추구하기보다 일상 속 작은 실천을 이어 가는 것이 중요하다.",
        "일회용품 사용을 줄이기 위해 정부의 강력한 규제가 먼저 필요하다."
      ],
      answer: 2,
      explanation: "Ma’ruzachi mukammallikdan ko‘ra (완벽함보다는) kichik kundalik harakatlardan boshlash muhimligini (작은 행동부터 시작하는 것이 중요) ta’kidladi."
    },
    {
      id: 24,
      tier: "qiyin",
      points: 1.3,
      category: "Savolga to‘g‘ri javob berish",
      isOriginal: true,
      originalNum: 10,
      prompt: "측우기에 대한 설명으로 옳은 것을 고르십시오. (Chugugi haqidagi to‘g‘ri ma’lumotni toping.)",
      script: [
        { speaker: "내레이션", text: "조선 시대의 과학자 장영실이 만든 ‘측우기’는 세계 최초로 강우량을 과학적으로 측정한 기구입니다. 이전까지는 땅이 젖은 깊이를 눈대중으로 재어 비가 온 양을 짐작했기 때문에 지역마다 기준이 달랐습니다. 그러나 측우기가 보급되면서 전국 각지의 강우량을 동일한 규격의 통에 모아 정확한 수치로 기록할 수 있게 되었습니다. 이러한 체계적인 기록은 가뭄이나 홍수에 대비하고 농업 생산량을 예측하는 데 결정적인 역할을 했습니다." }
      ],
      options: [
        "땅이 젖은 깊이를 눈으로 확인하여 강우량을 측정했다.",
        "지역마다 서로 다른 크기의 통을 사용하여 기록을 남겼다.",
        "정확한 강우량 기록을 통해 자연재해 대비와 농업에 도움을 주었다.",
        "조선 후기에 외국에서 도입되어 전국적으로 보급되었다."
      ],
      answer: 2,
      explanation: "Chugugi yomg‘ir miqdorini aniq raqamlarda qayd etib, qurg‘oqchilik va toshqinga tayyorlanish hamda qishloq xo‘jaligi hosilini bashorat qilishda hal qiluvchi rol o‘ynagan."
    },
    {
      id: 25,
      tier: "qiyin",
      points: 1.3,
      category: "Suhbatga sarlavha topish",
      isOriginal: false,
      prompt: "다음 방송 내용의 제목으로 가장 알맞은 것을 고르십시오. (Ushbu eshittirish mazmuniga eng mos sarlavhani toping.)",
      script: [
        { speaker: "아나운서", text: "최근 도심 속 버려진 철길이나 고가도로 아래의 유휴 공간을 시민들을 위한 녹지 공원이나 복합 문화 공간으로 탈바꿈시키는 도시 재생 사업이 주목받고 있습니다. 과거에는 낡은 시설을 완전히 철거하고 새 건물을 짓는 방식이 주를 이뤘지만, 최근에는 기존의 역사적 흔적을 보존하면서 지역 주민의 삶의 질을 높이는 방향으로 전환되고 있습니다." }
      ],
      options: [
        "노후 철도 시설의 전면 철거와 신도시 개발 계획",
        "유휴 공간의 재탄생: 보존과 활용을 결합한 도시 재생",
        "도심 교통 체증 해소를 위한 고가도로 증설 사업",
        "대도시 인구 집중으로 인한 주거 환경 악화 문제"
      ],
      answer: 1,
      explanation: "Matn eski infratuzilmani butunlay buzmasdan, bo‘sh turgan hududlarni saqlab qolgan holda madaniy va yashil maydonga aylantiruvchi shahar yangilanishi (도시 재생) haqida."
    },
    {
      id: 26,
      tier: "qiyin",
      points: 1.3,
      category: "Suhbatga sarlavha topish",
      isOriginal: false,
      prompt: "이 강연의 제목으로 가장 적절한 것을 고르십시오. (Ma’ruzaga eng mos sarlavhani toping.)",
      script: [
        { speaker: "강연자", text: "사람들은 흔히 기억력을 타고난 능력이라고 생각합니다. 하지만 뇌과학 연구에 따르면 장기 기억을 강화하는 가장 효과적인 방법은 배운 내용을 일정한 시간 간격을 두고 반복해 떠올리는 것입니다. 한 번에 밤새워 암기하는 벼락치기는 단기 기억에는 도움이 될지 모르나, 며칠만 지나도 급격히 망각되는 한계를 보입니다. 반면 망각이 시작될 무렵에 다시 복습하는 ‘분산 학습’은 신경 회로를 더욱 견고하게 만듭니다." }
      ],
      options: [
        "단기 기억력 저하의 원인과 수면 부족의 상관관계",
        "시험 직전 벼락치기 학습법의 숨겨진 장점",
        "기억을 오래 유지하는 비결: 시간 간격을 둔 분산 복습",
        "선천적 지능이 학업 성취도에 미치는 결정적 영향"
      ],
      answer: 2,
      explanation: "Ma’ruzaning asosiy g‘oyasi — bir kechada yodlash (벼락치기) emas, ma’lum vaqt oralig‘i bilan takrorlash (분산 학습) uzoq muddatli xotirani mustahkamlashi."
    },
    {
      id: 27,
      tier: "qiyin",
      points: 1.3,
      category: "Suhbatga sarlavha topish",
      isOriginal: false,
      prompt: "다음 대담 내용에 가장 잘 어울리는 제목을 고르십시오. (Suhbat mazmuniga eng mos sarlavhani toping.)",
      script: [
        { speaker: "사회자", text: "최근 여러 지자체에서 '15분 도시' 개념을 도시 설계에 도입하고 있다고 들었습니다." },
        { speaker: "남자", text: "네, 집에서 도보나 자전거로 15분 이내에 직장, 학교, 병원, 문화 시설에 모두 접근할 수 있도록 생활권을 재구성하는 모델입니다. 장거리 출퇴근에 소모되는 시간과 탄소 배출을 동시에 줄일 수 있다는 점에서 지속 가능한 미래 도시의 대안으로 평가받고 있습니다." }
      ],
      options: [
        "자전거 도로 확충과 교통사고 예방 대책",
        "직장인의 출퇴근 스트레스와 근무 환경 개선",
        "도보 15분 생활권: 지속 가능한 도시 설계의 새로운 흐름",
        "지방 소멸 위기와 수도권 교통망 확대의 필요성"
      ],
      answer: 2,
      explanation: "Uy yaqinida piyoda yoki velosipedda 15 daqiqa ichida barcha asosiy xizmatlardan foydalanish imkonini beruvchi barqaror shahar modeli (15분 도시) haqida so‘z boradi."
    },
    {
      id: 28,
      tier: "qiyin",
      points: 1.3,
      category: "Suhbatdagi asosiy fikrni topish",
      isOriginal: false,
      prompt: "남자가 강조하는 핵심 내용으로 가장 알맞은 것을 고르십시오. (Yigit ta’kidlayotgan asosiy fikrni toping.)",
      script: [
        { speaker: "여자", text: "박사님, 최근 번역기의 성능이 놀라울 정도로 발전해서 이제 외국어를 배울 필요가 없다는 말도 나옵니다." },
        { speaker: "남자", text: "단순한 정보 전달이나 여행 회화 수준에서는 기계 번역이 큰 도움을 주는 것이 사실입니다. 하지만 언어에는 단어의 사전적 의미 너머에 있는 문화적 맥락과 미묘한 감정선이 담겨 있습니다. 상대방의 문화와 사고방식을 깊이 이해하고 진정한 신뢰를 쌓으려면 여전히 직접 언어를 익히는 과정이 필수적입니다." }
      ],
      options: [
        "기계 번역 기술은 아직 단순한 정보 전달조차 어려운 수준이다.",
        "번역기가 발전하더라도 문화적 이해와 깊은 소통을 위해 외국어 학습은 필요하다.",
        "여행 시에는 번역기보다 현지 통역사를 고용하는 것이 안전하다.",
        "외국어 교육 과정에서는 회화보다 번역기 사용법을 먼저 가르쳐야 한다."
      ],
      answer: 1,
      explanation: "Tarjimon dasturlar rivojlansa ham, madaniy kontekst va nozik his-tuyg‘ularni tushunib chuqur ishonch qurish uchun tilni bevosita o‘rganish zarur ekani ta’kidlangan."
    },
    {
      id: 29,
      tier: "qiyin",
      points: 1.3,
      category: "Gapning davomini topish",
      isOriginal: false,
      prompt: "이 대화를 들은 후 두 사람이 앞으로 취할 조치로 가장 알맞은 것을 고르십시오. (Suhbatdan keyin ikki kishi ko‘radigan chorani toping.)",
      script: [
        { speaker: "여자", text: "이번 신제품 출시 설문 결과를 보니 고객들이 기능 자체에는 만족하는데, 초기 설정 과정이 너무 복잡하다는 의견이 절반을 넘었어요." },
        { speaker: "남자", text: "맞습니다. 사용 설명서가 두껍고 전문 용어가 많아서 고령층이나 초보자가 따라 하기 어렵다는 지적이 반복되고 있더군요." },
        { speaker: "여자", text: "그렇다면 제품 기능을 새로 추가하기 전에 안내 방식부터 직관적으로 손봐야겠네요." },
        { speaker: "남자", text: "네, 당장 다음 주부터 짧은 동영상 가이드와 그림 위주의 간편 설명서를 제작해 배포합시다." }
      ],
      options: [
        "제품의 핵심 기능을 전면 삭제하고 가격을 인하한다.",
        "전문 용어를 보강하여 더 두꺼운 설명서를 새로 출판한다.",
        "그림과 짧은 영상 중심의 알기 쉬운 사용 안내 자료를 만든다.",
        "초보자를 대상으로 별도의 유료 교육 강좌를 개설한다."
      ],
      answer: 2,
      explanation: "Yangi funksiya qo‘shishdan oldin foydalanish yo‘riqnomasini soddalashtirib, qisqa video qo‘llanma va rasmga asoslangan ixcham qo‘llanma tayyorlashga kelishildi."
    },
    {
      id: 30,
      tier: "qiyin",
      points: 1.3,
      category: "Suhbatdagi asosiy fikrni topish",
      isOriginal: false,
      prompt: "여자의 태도로 가장 알맞은 것을 고르십시오. (Ayolning suhbatdagi pozitsiyasi/munosabatini toping.)",
      script: [
        { speaker: "남자", text: "교수님, 요즘 청소년들이 짧은 영상 플랫폼에 과도하게 노출되면서 문해력이 떨어지고 있다는 우려가 큽니다. 아예 스마트폰 사용을 법적으로 엄격히 제한해야 하지 않을까요?" },
        { speaker: "여자", text: "문해력 저하에 대한 문제의식에는 충분히 공감합니다. 그러나 일방적인 금지나 규제는 오히려 반발을 부르고 실질적인 효과를 거두기 어렵습니다. 그보다는 학교와 가정에서 긴 글을 읽고 비판적으로 토론하는 경험을 늘려 스스로 매체를 조절할 수 있는 역량을 길러 주는 것이 우선입니다." }
      ],
      options: [
        "문해력 저하 문제 자체를 근거 없는 과장이라고 부정하고 있다.",
        "법적 규제의 필요성을 인정하며 즉각적인 사용 금지를 촉구하고 있다.",
        "문제 해결을 위해 강제적 규제보다 자기 조절 역량과 독서 교육을 강조하고 있다.",
        "짧은 영상 플랫폼이 청소년의 문해력 향상에 도움이 된다고 반박하고 있다."
      ],
      answer: 2,
      explanation: "Ayol professor muammoni tan olsa-da, qat’iy taqiq o‘rniga o‘quvchilarda tanqidiy fikrlash va o‘zini boshqarish (미디어 리터러시) ko‘nikmasini rivojlantirishni taklif qilmoqda."
    },

    // ==================== O'TA QIYIN (31–40, 1.7 ball, TOPIK 5-6) ====================
    {
      id: 31,
      tier: "ota_qiyin",
      points: 1.7,
      category: "Suhbatga sarlavha topish",
      isOriginal: false,
      prompt: "다음 강연의 주제로 가장 알맞은 것을 고르십시오. (TOPIK 5–6 daraja: Ma’ruza mavzusini aniqlang.)",
      script: [
        { speaker: "강연자", text: "한국 전통 건축인 한옥의 처마는 단순히 비바람을 막는 지붕의 끝자락이 아닙니다. 처마의 길이와 기울기는 계절별 태양의 고도를 정교하게 계산한 과학적 산물입니다. 여름철에는 태양의 고도가 높아 처마가 직사광선을 차단함으로써 실내 온도를 낮춰 주고, 반대로 겨울철에는 태양의 고도가 낮아 햇빛이 처마 아래를 통과해 방 안 깊숙이 스며들도록 설계되어 있습니다. 즉 한옥의 처마는 자연의 순환에 순응하면서도 쾌적한 주거 환경을 구현한 선조들의 지혜라 할 수 있습니다." }
      ],
      options: [
        "한옥 건축 자재의 내구성과 방수 처리 기술",
        "기후 변화에 따른 현대 건축의 냉난방 비용 절감",
        "태양의 고도를 활용한 한옥 처마의 과학적 원리",
        "전통 목조 건축의 미학적 가치와 세계문화유산 등재"
      ],
      answer: 2,
      explanation: "Ma’ruzada yoz va qish fasllaridagi quyosh balandligiga (태양의 고도) qarab yorug‘lik va haroratni boshqaradigan hanok bo‘g‘otining (처마) ilmiy prinsipi tushuntirilgan."
    },
    {
      id: 32,
      tier: "ota_qiyin",
      points: 1.7,
      category: "Suhbatdagi asosiy fikrni topish",
      isOriginal: false,
      prompt: "언어의 변화에 대한 강연자의 관점으로 가장 알맞은 것을 고르십시오. (Til o‘zgarishiga ma’ruzachining munosabatini toping.)",
      script: [
        { speaker: "강연자", text: "신조어나 줄임말의 범람을 두고 언어 파괴라며 우려하는 시각이 적지 않습니다. 물론 세대 간 소통을 저해할 정도의 무분별한 은어는 지양해야 합니다. 그러나 언어학의 관점에서 보면, 최소한의 노력으로 최대의 정보를 전달하려는 '언어의 경제성' 원리에 따라 새로운 어휘가 탄생하는 것은 지극히 자연스러운 현상입니다. 시대의 변화와 새로운 개념을 담아내기 위해 끊임없이 생성되고 소멸하는 과정 자체가 언어가 살아 숨 쉬고 있다는 증거이기도 합니다." }
      ],
      options: [
        "모든 신조어와 줄임말은 언어 순수성을 해치므로 엄격히 통제해야 한다.",
        "언어의 경제성에 따른 어휘 생성은 시대의 변화를 반영하는 자연스러운 현상이다.",
        "세대 간 갈등을 해소하기 위해서는 기성세대가 은어를 의무적으로 배워야 한다.",
        "어휘가 소멸하는 현상은 해당 언어의 쇠퇴를 의미하는 부정적 징후다."
      ],
      answer: 1,
      explanation: "Ma’ruzachi haddan tashqari jargonni cheklash kerakligini aytish bilan birga, tilning tejamkorlik tamoyiliga ko‘ra yangi so‘zlar paydo bo‘lishi tilning tirikligi va tabiiy jarayoni ekanini ta’kidlamoqda."
    },
    {
      id: 33,
      tier: "ota_qiyin",
      points: 1.7,
      category: "Suhbatdagi asosiy fikrni topish",
      isOriginal: false,
      prompt: "인공지능 시대의 직무 변화에 대한 남자의 견해와 일치하는 것을 고르십시오. (Sun’iy intellekt davridagi kasblar o‘zgarishi haqidagi fikrni toping.)",
      script: [
        { speaker: "여자", text: "생성형 인공지능이 방대한 데이터를 순식간에 분석하고 보고서까지 작성하는 시대에, 인간의 전문성은 점차 설 자리를 잃게 되지 않을까요?" },
        { speaker: "남자", text: "정형화된 자료 정리나 단순 반복 업무는 분명 빠르게 대체될 것입니다. 하지만 인공지능이 내놓은 결과물의 타당성을 검증하고, 서로 다른 영역의 문제를 연결해 새로운 질문을 던지는 역량은 여전히 인간의 몫입니다. 결국 미래의 핵심 경쟁력은 인공지능과의 대결이 아니라, 그것을 도구 삼아 문제를 재정의하는 능력에서 판가름 날 것입니다." }
      ],
      options: [
        "인공지능의 발전으로 인해 인간의 모든 직무가 완전히 사라질 것이다.",
        "단순 데이터 분석 영역에서는 인간이 인공지능보다 우위를 지킬 것이다.",
        "인공지능의 결과를 검증하고 새로운 문제를 설정하는 능력이 중요해진다.",
        "전문성을 유지하기 위해 기업들은 인공지능 도입을 최대한 늦추어야 한다."
      ],
      answer: 2,
      explanation: "Yigit takroriy ishlar o‘rnini AI egallashini, biroq natijani tekshirish (타당성 검증) va yangi savol/muammoni qo‘yish (문제를 재정의하는 능력) inson qo‘lida qolishini ta’kidladi."
    },
    {
      id: 34,
      tier: "ota_qiyin",
      points: 1.7,
      category: "Gapning davomini topish",
      isOriginal: false,
      prompt: "남자의 설명에 이어질 결론으로 가장 논리적인 것을 고르십시오. (Yigitning tushuntirishidan kelib chiqadigan eng mantiqiy xulosani toping.)",
      script: [
        { speaker: "남자", text: "흔히 선택지가 많을수록 소비자의 만족도가 높아질 것이라고 생각하기 쉽습니다. 하지만 심리학자 배리 슈워츠가 제시한 '선택의 역설'에 따르면, 선택의 폭이 일정 수준을 넘어서면 오히려 결정을 내리는 데 드는 인지적 피로가 커집니다. 그 결과 소비자는 선택 자체를 포기하거나, 결정을 내린 후에도 다른 대안에 대한 미련 때문에 만족감이 떨어지는 경향을 보입니다." }
      ],
      options: [
        "따라서 기업은 소비자에게 가능한 한 무한대의 선택지를 제공해야 매출을 극대화할 수 있다.",
        "그러므로 적절한 수의 핵심 선택지를 선별해 제시하는 것이 오히려 구매 전환과 만족도를 높일 수 있다.",
        "결국 소비자는 가격이 가장 비싼 상품을 선택할 때 심리적 안정감을 느끼게 된다.",
        "이로 인해 소비자들은 오프라인 매장보다 선택지가 적은 전통 시장을 기피하게 된다."
      ],
      answer: 1,
      explanation: "Tanlovlar haddan ziyod ko‘p bo‘lsa qaror qabul qilish charchog‘i va qoniqmaslik ortadi ('선택의 역설'). Shu bois optimal va saralangan tanlov taklif qilish foydaliroq bo‘ladi."
    },
    {
      id: 35,
      tier: "ota_qiyin",
      points: 1.7,
      category: "Savolga to‘g‘ri javob berish",
      isOriginal: false,
      prompt: "다큐멘터리의 내용과 일치하지 않는 것을 고르십시오. (Hujjatli matn mazmuniga MOS KELMAYDIGAN javobni toping.)",
      script: [
        { speaker: "내레이션", text: "고층 건물이 밀집한 대도시에서는 콘크리트와 아스팔트가 낮 동안 열을 흡수했다가 밤에 방출하면서 주변 지역보다 기온이 높아지는 ‘열섬 현상’이 발생합니다. 이를 완화하기 위해 최근 주목받는 해법이 바로 ‘바람길 숲’입니다. 바람길 숲은 도시 외곽의 차갑고 신선한 공기가 도심 내부로 원활하게 유입되도록 하천이나 도로 주변에 선형으로 조성하는 녹지 축을 말합니다. 실제로 바람길 숲이 조성된 일부 도시에서는 한여름 도심 기온이 최대 3도가량 낮아지고 미세먼지 농도 역시 감소하는 효과가 확인되었습니다." }
      ],
      options: [
        "아스팔트와 콘크리트는 도심 열섬 현상을 심화시키는 요인 중 하나다.",
        "바람길 숲은 외곽의 찬 공기가 도심으로 흐르도록 돕는 녹지 통로다.",
        "바람길 숲은 기온 저하뿐만 아니라 미세먼지 저감에도 효과가 있다.",
        "바람길 숲은 도심 한가운데에 원형으로만 집중 조성해야 효과가 나타난다."
      ],
      answer: 3,
      explanation: "Matnda shamol yo‘lagi o‘rmonlari daryo va yo‘llar bo‘ylab chiziqli shaklda (선형으로 조성) barpo etilishi aytilgan; ④ da esa faqat markazda doira shaklida (원형으로만) deyilgani uchun xato."
    },
    {
      id: 36,
      tier: "ota_qiyin",
      points: 1.7,
      category: "Suhbatga sarlavha topish",
      isOriginal: false,
      prompt: "이 보도의 제목으로 가장 적절한 것을 고르십시오. (Ushbu reportajga eng mos sarlavhani toping.)",
      script: [
        { speaker: "아나운서", text: "디지털 전환이 가속화되면서 방대한 기록물이 파일 형태로만 보관되는 경우가 늘고 있습니다. 그러나 저장 매체의 노후화나 파일 형식의 변화로 인해 불과 십수 년 전의 공공 문서조차 열람이 불가능해지는 ‘디지털 암흑기’ 현상이 우려되고 있습니다. 전문가들은 중요한 역사적·사회적 기록은 주기적으로 최신 형식으로 변환해 다중 백업하는 동시에, 종이나 마이크로필름 같은 아날로그 매체로도 병행 보존하는 이중 안전장치가 필요하다고 강조합니다." }
      ],
      options: [
        "종이 문서의 완전 폐기와 클라우드 전환의 경제적 이점",
        "디지털 기록 소실 위기, 장기 보존을 위한 이중 전략 시급",
        "공공기관의 보안 강화를 위한 파일 암호화 의무화",
        "고문서 디지털화 작업을 통한 박물관 관람객 유치"
      ],
      answer: 1,
      explanation: "Raqamli fayllar format eskirishi sabab o‘qilmay qolish xavfi ('디지털 암흑기') va uni oldini olish uchun raqamli hamda analog (qo‘shaloq) saqlash zarurati haqida."
    },
    {
      id: 37,
      tier: "ota_qiyin",
      points: 1.7,
      category: "Suhbatdagi asosiy fikrni topish",
      isOriginal: false,
      prompt: "강연자가 지적하는 알고리즘 추천 시스템의 문제점으로 가장 알맞은 것을 고르십시오. (Ma’ruzachi ta’kidlayotgan algoritm muammosini toping.)",
      script: [
        { speaker: "강연자", text: "온라인 플랫폼의 추천 알고리즘은 사용자의 취향과 검색 이력을 분석해 맞춤형 정보를 제공함으로써 탐색 비용을 획기적으로 줄여 줍니다. 하지만 여기에는 심각한 부작용이 따릅니다. 알고리즘이 이용자의 기존 신념에 부합하는 콘텐츠만 반복적으로 노출하기 때문에, 자신과 다른 관점을 접할 기회가 차단되는 ‘필터 버블’ 현상이 심화되는 것입니다. 이는 결국 개인의 사고를 편협하게 만들고 사회 전반의 양극화를 부추기는 요인으로 작용합니다." }
      ],
      options: [
        "사용자의 검색 이력을 저장하지 못해 정보 탐색 시간이 길어진다.",
        "이용자의 기존 성향에 맞는 정보만 노출해 편향과 양극화를 심화시킨다.",
        "광고 수익이 줄어들어 플랫폼 기업의 운영이 어려워진다.",
        "모든 사용자에게 동일한 뉴스만 제공하여 개인의 취향을 무시한다."
      ],
      answer: 1,
      explanation: "Algoritm foydalanuvchining mavjud qarashlariga mos kontentnigina qayta-qayta ko‘rsatishi ('필터 버블') boshqa nuqtai nazarlardan uzib qo‘yib, qutblanishni kuchaytiradi."
    },
    {
      id: 38,
      tier: "ota_qiyin",
      points: 1.7,
      category: "Suhbatdagi asosiy fikrni topish",
      isOriginal: false,
      prompt: "토론에서 남자가 비판하고 있는 핵심 대상은 무엇인지 고르십시오. (Bahsda yigit tanqid qilayotgan asosiy holatni toping.)",
      script: [
        { speaker: "여자", text: "요즘은 기업들이 환경 보호 활동을 대대적으로 홍보하면서 친환경 이미지를 앞세우는 경우가 많네요." },
        { speaker: "남자", text: "진정성 있는 친환경 전환이라면 환영할 일이지만, 실제로는 제품 생산 과정에서 막대한 탄소를 배출하면서도 포장지 색깔만 녹색으로 바꾸거나 모호한 문구를 붙여 소비자들을 현혹하는 사례가 많습니다. 이른바 '그린워싱'이라고 하죠. 실질적인 공정 개선 없이 이미지만 포장하는 행태는 오히려 환경 운동에 대한 소비자의 신뢰를 무너뜨립니다." }
      ],
      options: [
        "친환경 제품 개발에 과도한 예산을 투자하는 기업 문화",
        "실질적 개선 없이 겉으로만 친환경을 내세워 소비자를 기만하는 행위",
        "환경 보호 관련 법규가 지나치게 엄격하여 기업 활동이 위축되는 현상",
        "소비자들이 재활용품 분리배출 기준을 정확히 지키지 않는 태도"
      ],
      answer: 1,
      explanation: "Yigit '그린워싱(Greenwashing)' — ishlab chiqarishni haqiqatda o‘zgartirmay, faqat tashqi ko‘rinish va reklama orqali ekologik toza ko‘rinishga urinishni tanqid qilmoqda."
    },
    {
      id: 39,
      tier: "ota_qiyin",
      points: 1.7,
      category: "Gapning davomini topish",
      isOriginal: false,
      prompt: "다음 담화의 뒷부분에 이어질 내용으로 가장 알맞은 것을 고르십시오. (Ushbu nutqning davomida kelishi eng tabiiy bo‘lgan fikrni toping.)",
      script: [
        { speaker: "강연자", text: "예술 작품의 복원은 손상된 부분을 되살려 후대에 전한다는 점에서 숭고한 작업입니다. 그러나 과도한 복원은 오히려 작품이 지닌 시간의 흔적과 작가의 본래 의도를 훼손할 위험을 안고 있습니다. 예컨대 수백 년 된 유화에서 자연스럽게 생긴 미세한 균열까지 모두 덮어 버린다면, 그것은 역사적 원형이 아니라 현대 기술로 재창조된 모조품에 가까워질 것입니다. 따라서 복원 전문가가 지녀야 할 가장 중요한 원칙은..." }
      ],
      options: [
        "최신 기술을 총동원하여 작품을 제작 당시와 완전히 똑같이 새로 그리는 것이다.",
        "훼손된 부분을 덮기 위해 원래의 재료와 전혀 다른 합성 수지를 사용하는 것이다.",
        "원형의 보존을 최우선으로 삼아 개입을 최소화하고 복원 기록을 투명하게 남기는 것이다.",
        "관람객의 미적 취향에 맞추어 작품의 색채를 현대적으로 재해석하는 것이다."
      ],
      answer: 2,
      explanation: "Ortiqcha ta’mirlash asarning asl holati va tarixiy izini buzishini tushuntirgandan so‘ng, asl nusxani asrash va minimal aralashuv tamoyili mantiqiy davom bo‘ladi."
    },
    {
      id: 40,
      tier: "ota_qiyin",
      points: 1.7,
      category: "Suhbatga sarlavha topish",
      isOriginal: false,
      prompt: "다음 학술 대담의 핵심을 가장 잘 드러낸 제목을 고르십시오. (Ilmiy suhbat mazmunini eng aniq ifodalaydigan sarlavhani toping.)",
      script: [
        { speaker: "사회자", text: "기후 위기가 심화되면서 과거의 평균 기온이나 강수량 데이터만으로는 미래의 재난을 예측하기 어려워졌다는 지적이 나옵니다." },
        { speaker: "여자", text: "그렇습니다. 과거에는 수백 년에 한 번 일어날 법한 극단적 폭우나 폭염이 최근에는 수년 주기로 반복되고 있습니다. 기존의 통계 모형은 기후 조건이 일정한 범위 내에서 움직인다는 전제 위에 세워졌기 때문에, 변동성이 급격히 커진 현재의 '비정상성'을 반영하지 못합니다. 이제는 과거 데이터의 단순 연장선에서 벗어나 복합적 시나리오를 반영한 새로운 예측 체계로의 전환이 불가피합니다." }
      ],
      options: [
        "과거 기상 관측 기록의 복원과 역사적 기후 연구",
        "기후 변화의 비정상성 시대, 새로운 재난 예측 모형의 필요성",
        "극단적 폭우로 인한 도시 배수 시설의 한계와 증설",
        "전통적 통계학의 발전 과정과 데이터 수집의 어려움"
      ],
      answer: 1,
      explanation: "Iqlim keskin o‘zgarayotgan ('비정상성') davrda eski statistik modellar yetarli emasligi va yangi bashorat tizimiga o‘tish zarurligi asosiy mavzudir."
    }
  ];
})();
