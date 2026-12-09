/* 드호 케이터링 통합 견적 — 접수 서버. 이 파일 전체를 Apps Script 편집기에 붙여 넣습니다. (자동 생성 파일: 직접 고치지 마세요) */
var window = (typeof globalThis !== 'undefined') ? globalThis : this;
var ENGINE_VER = '76fcb8b47c';

/* ===== 1. 단가표와 계산 엔진 (화면과 같은 코드) ===== */
/* DEHO STYLE 통합 견적 — 단가표와 계산 엔진 (화면과 검산이 같은 코드를 씁니다) */
(function (root) {
  'use strict';

  var PRICE = {
    packages: [
      { id: 'coffeeB', cat: 'coffee', name: '커피푸드 Basic', price: 25000, kinds: 8, dinner: false, sandwich: false,
        desc: '드립 커피와 다과 중심의 베이직 구성',
        menu: [['Drink', ['고급 드립 커피', '과일 주스 1종']], ['Food', ['시그니쳐 수제쿠키', '코코넛 쇼콜라 브라우니', '프로스팅 미니 머핀', '생과일 타르트', '레몬 블룸 마들렌', '신선한 제철 과일']]] },
      { id: 'coffeeP', cat: 'coffee', name: '커피푸드 Premium', price: 35000, kinds: 13, dinner: false, sandwich: false,
        desc: '드립 커피와 프리미엄 다과 구성',
        menu: [['Drink', ['고급 드립 커피 & 허브 티 2종', '과일주스 2종 & 디톡스 워터']], ['Food', ['시그니쳐 수제쿠키 2종', '코코넛 쇼콜라 브라우니', '프로스팅 미니 머핀 2종', '생과일 타르트', '까눌레', '신선한 제철 과일', '쁘띠 마카롱', '티그레 레몬 벨로', '블랑 돔 판나코타']]] },
      { id: 'fingerB', cat: 'finger', name: '핑거푸드 Basic', price: 35000, kinds: 12, dinner: false, sandwich: true,
        desc: '스탠딩 행사에 선호도가 높은 핑거푸드 구성',
        menu: [['Drink', ['디톡스 워터', '과일주스 2종']], ['Dessert', ['프로슈토 멜론', '신선한 제철 과일', '쁘띠 마카롱', '코코넛 쇼콜라 브라우니']], ['Food', ['카나페', '부르스케타', '카프레제 스퀴어', '구운 야채와 소시지 스퀴어', '알자시엔 키슈', '크로아상 샌드위치 (2종 중 택 1)']]] },
      { id: 'fingerP', cat: 'finger', name: '핑거푸드 Premium', price: 45000, kinds: 15, dinner: false, sandwich: true,
        desc: '와인·샴페인과 어울리는 프리미엄 핑거푸드',
        menu: [['Drink', ['디톡스 워터', '프리미엄 주스 2종']], ['Dessert', ['프로슈토 멜론', '신선한 제철 과일', '쁘띠 마카롱', '코코넛 쇼콜라 브라우니']], ['Food', ['크리스피 쉬림프 라이스 카나페', '치즈 플레터', '부르스케타', '카프레제 스퀴어', '구운 야채와 소시지 스퀴어', '알자시엔 키슈', '파인애플과 베지 쉬림프 스퀴어', '크로아상 샌드위치 (2종 중 택 1)']]] },
      { id: 'party', cat: 'party', name: '파티푸드', price: 45000, kinds: 16, dinner: false, sandwich: true,
        desc: '핑거푸드에 간단한 식사류를 더한 구성',
        menu: [['Drink', ['디톡스 워터', '과일주스 2종']], ['Starter', ['크리스피 쉬림프 라이스 카나페', '콥 샐러드', '모짜렐라 카프레제', '프로슈토 멜론', '부르스케타']], ['Main', ['구운 야채와 소시지 스퀴어', '알자시엔 키슈', '파인애플과 베지 쉬림프 스퀴어', '명란마요 미니 감태 주먹밥', '매쉬 양송이 스터프드', '트러플 리가토니 크림 파스타', '크로아상 샌드위치 (2종 중 택 1)']], ['Dessert', ['티그레 레몬 벨로', '신선한 제철 과일']]] },
      { id: 'dinnerA', cat: 'dinner', name: '디너푸드 A Type', price: 55000, kinds: 17, dinner: true, sandwich: false,
        desc: '찹스테이크와 라이스류가 포함된 실속 식사 구성',
        menu: [['Drink', ['디톡스 워터', '과일주스 2종']], ['Starter', ['신선한 샐러드바', '모짜렐라 카프레제', '매쉬 포테이토 양송이 스터프드']], ['Main', ['아란치니', '구운 야채와 수비드 찹스테이크', '아스파라거스 베이컨말이', '스파이시 치킨볼', '모듬 야채와 데리야끼 떡갈비', '브로콜리와 칠리새우', '트러플 리가토니 크림 파스타', '명란마요 미니 감태 주먹밥', '훈제오리와 야채 무쌈말이', '어니언 드레싱을 곁들인 캘리포니아롤']], ['Dessert', ['코코넛 쇼콜라 브라우니', '수제쿠키', '신선한 제철 과일']]] },
      { id: 'dinnerB', cat: 'dinner', name: '디너푸드 B Type', price: 75000, kinds: 20, dinner: true, sandwich: false,
        desc: '해산물과 육류를 더한 프리미엄 식사 구성',
        menu: [['Drink', ['디톡스 워터', '과일주스 2종']], ['Starter', ['신선한 샐러드바', '해산물 세비체', '모짜렐라 카프레제', '매쉬 포테이토 양송이 스터프드']], ['Main', ['부채살 수비드 찹스테이크', '버팔로윙 & 웨지감자', '페페로니 피자', '스파이시 치킨볼', '모듬 야채와 데리야끼 떡갈비', '명란마요 미니 감태 주먹밥', '아란치니', '타이거 새우 갈릭버터 구이', '훈제오리와 야채 무쌈말이', '연어 카르파쵸', '필라프']], ['Dessert', ['코코넛 쇼콜라 브라우니', '티그레 레몬 벨로', '신선한 제철 과일']]] },
      { id: 'dinnerC', cat: 'dinner', name: '디너푸드 C Type', price: 85000, kinds: 22, dinner: true, sandwich: false,
        desc: '스시와 고급 디저트가 더해진 VIP 식사 구성',
        menu: [['Drink', ['디톡스 워터', '과일주스 2종']], ['Starter', ['신선한 샐러드바', '해산물 세비체', '치즈 플레터와 프로슈토 멜론', '미트소스와 올리브를 곁들인 양송이 스터프드']], ['Main', ['훈제오리와 야채 무쌈말이', '소불고기', '연어 카르파쵸', '부채살 수비드 찹스테이크', '그릴드 베지와 모듬 소시지', '스파이시 치킨볼', '버팔로윙 & 웨지감자', '모듬 야채와 데리야끼 떡갈비', '필라프', '감바스 알 아히요', '타이거 새우 갈릭버터 구이', '까넬로니', '아란치니']], ['Dessert', ['쁘띠 마카롱', '티그레 레몬 벨로', '신선한 제철 과일']]] },
      { id: 'dinnerS', cat: 'dinner', name: '디너푸드 S Type', price: 120000, kinds: 24, dinner: true, sandwich: false, tablewareS: true,
        desc: '전복·스시·등심이 포함된 VVIP 식사 구성',
        menu: [['Drink', ['디톡스 워터', '과일주스 3종']], ['Starter', ['신선한 샐러드바', '모짜렐라 카프레제', '치즈 플레터와 프로슈토 멜론', '미트소스와 올리브를 곁들인 양송이 스터프드', '해산물 세비체']], ['Main', ['훈제오리와 야채 무쌈말이', '소불고기', '연어 카르파쵸', '등심 수비드 찹스테이크', '그릴드 베지와 모듬 소시지', '감바스 알 아히요', '스파이시 치킨볼', '타이거 새우 갈릭버터 구이', '스시 3종', '갈릭버터 전복구이', '아란치니', '까넬로니', '필라프']], ['Dessert', ['블랑 돔 판나코타', '쁘띠 마카롱', '티그레 레몬 벨로', '신선한 제철 과일']]] }
    ],
    categories: [
      { id: 'coffee', name: 'Coffee Food', ko: '다과', img: 'img/pk-coffee.jpg' },
      { id: 'finger', name: 'Finger Food', ko: '핑거푸드', img: 'img/pk-finger.jpg' },
      { id: 'party', name: 'Party Food', ko: '파티푸드', img: 'img/pk-party.jpg' },
      { id: 'dinner', name: 'Dinner Food', ko: '식사', img: 'img/pk-dinner.jpg' }
    ],
    /* 기본 출장비: 출장·세팅 30만 + 철수·회수 15만 + 환경부담금 5만. 음식비 500만원 초과 시 음식비의 10% (기존 셀프견적 규칙) */
    fixed: { setup: 300000, ret: 150000, env: 50000, foodThreshold: 5000000, foodRate: 0.1 },
    baseHours: 3, cleanupHours: 1, setupHours: 2, setupHoursDinner: 3,
    overtimePerHour: 100000,
    /* 야간 작업비(PM9~AM9, 세팅·철수 포함) — 인원 구간별 시간당. 301명 이상은 상담 */
    nightTiers: [{ max: 100, fee: 100000 }, { max: 200, fee: 200000 }, { max: 300, fee: 300000 }],
    /* 지역 출장비: 과천 본사에서 행사장까지의 주행거리(카카오내비 추천 경로)를 5km 단위로 반올림한 뒤, 50km까지는 추가 없음, 그 이후로는 50km마다 10만원을 더한다. (2026-12-09 대표 확정: B안) */
    distRound: 5, distFree: 50, distStep: 50, distStepFee: 100000,
    /* (이전 방식) 시간 기준 지역 구분. km 값이 없을 때만 쓴다. */
    regions: [
      { id: 'seoul', label: '서울', fee: 0 },
      { id: 'near', label: '서울 외 · 1시간 이내', fee: 0 },
      { id: 'mid', label: '서울 외 · 1~1.5시간', fee: 100000 },
      { id: 'far', label: '서울 외 · 1.5시간 이상', fee: 200000 },
      { id: 'local', label: '지방', fee: null }
    ],
    stairs: { first: 200000, extra: 150000 },
    server: 200000, serverPer: 30,
    cateringTable: 50000,
    tablecloth: 10000, /* 테이블은 보유, 테이블보만 대여 */
    /* 식기 대여(개당). 1인 기본 세트 = 식사 접시 2 + 커틀러리 1 + 잔 1 = 9,500원, 디너 S는 잔 2개로 12,000원 */
    dishes: [
      { id: 'dinner', name: '식사 접시', price: 2500 },
      { id: 'dessert', name: '디저트 접시', price: 2000 },
      { id: 'glass', name: '잔 (하이볼 · 와인 · 샴페인)', price: 2500 },
      { id: 'cutlery', name: '커틀러리 세트 (포크 · 스푼 · 나이프)', price: 2000 }
    ],
    cleaning: 200000, cleaningMinPeople: 50,
    photo: 500000, video: 1500000,
    centerpieces: [
      { id: 'reco', name: '드호 추천', note: '공간에 맞춰 담당 팀장이 기획합니다' },
      { id: 'cp01', name: '골드', img: 'img/cp01.jpg' }, { id: 'cp02', name: '핑크', img: 'img/cp02.jpg' },
      { id: 'cp03', name: '그린 A', img: 'img/cp03.jpg' }, { id: 'cp04', name: '옐로우 그린', img: 'img/cp04.jpg' },
      { id: 'cp05', name: '레드', img: 'img/cp05.jpg' }, { id: 'cp06', name: '화이트 & 핑크 A', img: 'img/cp06.jpg' },
      { id: 'cp07', name: '화이트 & 핑크 B', img: 'img/cp07.jpg' }, { id: 'cp08', name: '크리스마스', img: 'img/cp08.jpg' },
      { id: 'cp09', name: '그린 B', img: 'img/cp09.jpg' }, { id: 'cp10', name: '가을', img: 'img/cp10.jpg' }
    ],
    flowerMain: [
      { id: 'f30', name: '심플 세팅', price: 300000, img: 'img/fl-30.jpg' },
      { id: 'f50', name: '볼륨 세팅', price: 500000, img: 'img/fl-50.jpg' },
      { id: 'f60', name: '테이블 전체 세팅', price: null, from: 600000, img: 'img/fl-60.jpg' }
    ],
    flowerGuest: [
      { id: 'bar', name: '바 테이블용', price: 50000 },
      { id: 'round', name: '라운드 테이블용', price: 100000 },
      { id: 'roundL', name: '라운드 테이블용 · 볼륨', price: 150000 },
      { id: 'prem', name: '프리미엄', price: 250000 }
    ],
    flowerMin: 300000,
    macaron: 3000,
    sticker: 500, stickerMin: 100, stickerLeadDays: 7,
    cup: 300000, cupQty: 1000, cupLeadDays: 21,
    rental: [
      { id: 'round10', name: '원형 테이블 · 10인 (D1800)', price: 45000, colors: ['화이트', '블랙'] },
      { id: 'round6', name: '원형 테이블 · 6인 (D1500)', price: 40000, colors: ['화이트', '블랙'] },
      { id: 'rect', name: '직사각 테이블 · 6인 (1800×750)', price: 35000, colors: ['화이트', '블랙'] },
      { id: 'bar', name: '바 테이블 (D600 H1100)', price: 45000, colors: ['화이트', '블랙'] },
      { id: 'chairH', name: '호텔식 의자', price: 9000, colors: ['화이트', '블랙'] },
      { id: 'chairB', name: '대나무 파티 의자', price: 9000, colors: ['골드', '화이트', '실버', '블랙'] },
      /* more: 화면에서 '더 보기'를 눌러야 보이는 품목 (기존 렌탈안내 시트 단가) */
      { id: 'tent', name: '몽골텐트 (W3000)', price: 150000, more: true },
      { id: 'stool1', name: '사각 스툴 의자 · 1인용', price: 15000, more: true },
      { id: 'stool3', name: '직사각 스툴 의자 · 3~4인용', price: 40000, more: true },
      { id: 'barChair', name: '바 의자 (높낮이 조절)', price: 30000, more: true }
    ],
    rentalFreightFrom: 200000, rentalLabor: 200000,
    consultOptions: [
      { id: 'liquor', name: '주류', note: '와인 · 샴페인 · 맥주' },
      { id: 'balloon', name: '벌룬 연출', note: '300,000원부터' },
      { id: 'photozone', name: '포토존', note: '현수막 · 플라워 데코' },
      { id: 'chef', name: '쉐프 출장', note: '바비큐 · 하몽 카빙 등' },
      { id: 'dj', name: 'DJ · 음향', note: '장비 렌탈 포함' }
    ],
    minOrder: 2000000, offSeasonMonths: [1, 2, 3, 7, 8],
    urgentDays: 7,
    vat: 0.1
  };

  function won(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원';
  }
  function daysBetween(a, b) {
    var x = a.split('-').map(Number), y = b.split('-').map(Number);
    return Math.round((Date.UTC(y[0], y[1] - 1, y[2]) - Date.UTC(x[0], x[1] - 1, x[2])) / 86400000);
  }
  function int(v) { var n = Math.floor(Number(v)); return isFinite(n) && n > 0 ? n : 0; }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }

  function calc(s) {
    var lines = [], consult = [], recheck = [], notices = [];
    var pkg = find(PRICE.packages, s.pkg);
    var people = int(s.people), days = Math.max(1, int(s.days) || 1);
    /* m: 수량(q) × 단가(u), 단위(l). 엑셀 견적서의 수량·단가 칸에 쓴다. 없으면 일식(1식)으로 본다. */
    function line(group, label, detail, amount, perDay, m) { lines.push({ group: group, label: label, detail: detail, amount: amount, perDay: !!perDay, qty: m ? m.q : null, unit: m ? m.u : null, ul: m ? m.l : '' }); }

    /* 일정 */
    var du = (s.date && s.today) ? daysBetween(s.today, s.date) : null;
    var month = s.date ? Number(s.date.split('-')[1]) : null;
    var cupAllowed = du === null || du >= PRICE.cupLeadDays;
    var stickerAllowed = du === null || du >= PRICE.stickerLeadDays;

    /* 음식 + 기본 출장비 */
    var food = 0, fixed = 0;
    if (pkg && people > 0) {
      food = pkg.price * people;
      line('기본', pkg.name, won(pkg.price) + ' × ' + people + '명', food, true, { q: people, u: pkg.price, l: '명' });
      var over = food > PRICE.fixed.foodThreshold;
      fixed = over ? Math.round(food * PRICE.fixed.foodRate) : (PRICE.fixed.setup + PRICE.fixed.ret + PRICE.fixed.env);
      line('기본', '출장 · 세팅 · 철수 · 회수', over ? '음식비의 10% 적용' : '환경부담금 포함', fixed, true);
      if (over) recheck.push('음식비가 500만원을 넘어 기본 출장비가 음식비의 10%(' + won(fixed) + ')로 계산되었습니다. 적용 여부를 확인하세요.');
    }

    /* 시간: 초과 / 야간 */
    var start = Number(s.start), end = Number(s.end), eventHours = 0, overtimeH = 0, nightH = 0, overnight = false;
    if (isFinite(start) && isFinite(end) && s.start !== '' && s.end !== '' && s.start != null && s.end != null) {
      var e = end;
      if (e <= start) { e += 24; overnight = true; }
      eventHours = e - start;
      overtimeH = Math.max(0, eventHours - PRICE.baseHours);
      var setup = (pkg && pkg.dinner) ? PRICE.setupHoursDinner : PRICE.setupHours;
      for (var h = start - setup; h < e + PRICE.cleanupHours; h++) {
        var hh = ((h % 24) + 24) % 24;
        if (hh >= 21 || hh < 9) nightH++;
      }
    }
    if (overtimeH > 0) line('시간', '시간 초과', '기본 3시간 초과 ' + overtimeH + '시간 × ' + won(PRICE.overtimePerHour), overtimeH * PRICE.overtimePerHour, true, { q: overtimeH, u: PRICE.overtimePerHour, l: '시간' });
    if (nightH > 0) {
      var tier = null;
      for (var t = 0; t < PRICE.nightTiers.length; t++) { if (people <= PRICE.nightTiers[t].max) { tier = PRICE.nightTiers[t].fee; break; } }
      if (tier === null) {
        line('시간', '야간 작업', '세팅·철수 포함 ' + nightH + '시간', null, true);
        consult.push('야간 작업비: 301명 이상 행사라 금액을 직접 산정해야 합니다. (야간 ' + nightH + '시간, ' + people + '명)');
      } else {
        line('시간', '야간 작업', '세팅·철수 포함 ' + nightH + '시간 × ' + won(tier), nightH * tier, true, { q: nightH, u: tier, l: '시간' });
        recheck.push('야간 작업 ' + nightH + '시간이 포함됩니다(PM9~AM9, 세팅·철수 포함). 스텝 배치를 확인하세요.');
      }
    }
    if (overnight) recheck.push('종료 시간이 시작 시간보다 이릅니다. 익일 종료로 계산했으니 시간을 확인하세요.');

    /* 지역: 주행거리 기준 (km 값이 없고 이전 방식의 region 값이 있으면 그 값을 쓴다) */
    var kmRaw = (s.km === '' || s.km === null || s.km === undefined) ? null : Number(s.km), km = null, distFee, distKnown = false;
    if (kmRaw !== null && isFinite(kmRaw) && kmRaw >= 0) {
      distKnown = true;
      km = Math.round(kmRaw / PRICE.distRound) * PRICE.distRound;
      var distSteps = km <= PRICE.distFree ? 0 : Math.ceil((km - PRICE.distFree) / PRICE.distStep);
      distFee = distSteps * PRICE.distStepFee;
      if (distFee > 0) line('장소', '지역 추가 출장비', '과천 본사에서 주행거리 ' + kmRaw + 'km', distFee, true);
    } else {
      kmRaw = null;
      var region = find(PRICE.regions, s.region);
      if (region) {
        if (region.fee === null) {
          line('장소', '지방 출장', region.label, null, true);
          consult.push('지방 출장비: 거리에 따라 금액을 산정해야 합니다.' + (s.address ? ' (' + s.address + ')' : ''));
        } else if (region.fee > 0) {
          line('장소', '지역 추가 출장비', region.label, region.fee, true);
        }
      } else if (pkg && people > 0) {
        recheck.push('행사장까지의 주행거리가 확인되지 않았습니다. 주소로 거리를 조회해 지역 추가 출장비 구간을 적용하세요.' + (s.address ? ' (' + s.address + ')' : ''));
      }
    }

    /* 계단 */
    var floors = int(s.stairs);
    if (floors > 0) {
      var stairFee = PRICE.stairs.first + (floors - 1) * PRICE.stairs.extra;
      line('장소', '계단 운임', floors + '개 층' + (floors > 1 ? ' (1개 층 ' + won(PRICE.stairs.first) + ' + 추가 층당 ' + won(PRICE.stairs.extra) + ')' : ''), stairFee, true);
      recheck.push('계단 ' + floors + '개 층 이동이 있습니다. 장소 사진으로 동선을 확인하세요.');
    }

    /* 테이블 · 서비스 */
    /* 세팅 장소가 2곳 이상이면 추가 세팅료가 붙는다. 금액은 정해져 있지 않아(기존 견적서 '별도책정') 상담 후 확정한다. */
    var spots = Math.max(1, int(s.spots) || 1);
    if (spots > 1) {
      line('서비스', '추가 세팅료', spots + '곳에 나눠 세팅', null, true);
      consult.push('추가 세팅료: 음식을 ' + spots + '곳에 나눠 세팅합니다. 추가 ' + (spots - 1) + '곳의 세팅료를 산정해야 합니다.');
    }
    var ct = int(s.cateringTables);
    /* 케이터링 테이블 금액에는 테이블보가 포함된다(2026-12-09 확정). 테이블보만 대여는 고객이 보유한 테이블에 씌울 때만 쓴다. */
    if (ct > 0) line('서비스', '케이터링 테이블 (테이블보 포함)', ct + '개 × ' + won(PRICE.cateringTable), ct * PRICE.cateringTable, true, { q: ct, u: PRICE.cateringTable, l: '개' });
    var tc = int(s.tablecloths);
    if (tc > 0) line('서비스', '테이블보만 대여', tc + '개 × ' + won(PRICE.tablecloth), tc * PRICE.tablecloth, true, { q: tc, u: PRICE.tablecloth, l: '개' });
    var sv = int(s.servers);
    if (sv > 0) line('서비스', '서버', sv + '명 × ' + won(PRICE.server), sv * PRICE.server, true, { q: sv, u: PRICE.server, l: '명' });
    var serverReco = people >= PRICE.serverPer ? Math.floor(people / PRICE.serverPer) : 0;
    if (sv === 0 && serverReco > 0) recheck.push('서버를 선택하지 않았습니다. 권장 인원은 ' + serverReco + '명(30명당 1명)입니다. 안내 여부를 판단하세요.');
    var cleaningForced = !!(pkg && pkg.dinner && people >= PRICE.cleaningMinPeople);
    if (cleaningForced || s.cleaning) {
      line('서비스', '클리닝피', cleaningForced ? '디너 50인 이상 필수' : '선택', PRICE.cleaning, true);
      if (cleaningForced) recheck.push('디너 50인 이상이라 클리닝피가 자동 적용되었습니다.');
    }
    var ds = s.dishes || {}, hasDish = false;
    PRICE.dishes.forEach(function (d) {
      var q = int(ds[d.id]);
      if (q > 0) { hasDish = true; line('식기', d.name, q + '개 × ' + won(d.price), q * d.price, true, { q: q, u: d.price, l: '개' }); }
    });
    if (hasDish) recheck.push('다회용 식기 대여가 있습니다. 수량을 확인하고 파손·분실 시 비용 청구를 안내하세요.');
    if (ct === 0 && tc === 0) recheck.push('케이터링 테이블을 고객이 보유한 것으로 접수되었습니다. 규격과 테이블보 필요 여부를 확인하세요.');
    if (tc > 0 && ct > 0) recheck.push('테이블보만 대여 ' + tc + '개가 케이터링 테이블(테이블보 포함) ' + ct + '개와 함께 선택되었습니다. 고객 보유 테이블에 쓰는 것이 맞는지, 중복 선택은 아닌지 확인하세요.');
    else if (tc > 0) recheck.push('테이블보만 대여 ' + tc + '개: 고객 보유 테이블의 규격을 확인하세요.');

    /* 무드 */
    if (s.customConcept) {
      line('무드', '특정 컨셉 · 컬러', s.customText ? s.customText : '내용 미입력', null, false);
      consult.push('특정 컨셉·컬러 요청: 추가 비용을 산정해야 합니다.' + (s.customText ? ' 요청 내용: ' + s.customText : ' 요청 내용이 비어 있어 확인이 필요합니다.'));
    }

    /* 생화 */
    var flowerSum = 0, hasFlower = false;
    var fm = find(PRICE.flowerMain, s.flowerMain);
    if (fm) {
      hasFlower = true;
      if (fm.price === null) {
        line('센터피스', '생화 · 케이터링 테이블 ' + fm.name, won(fm.from) + '부터', null, false);
        consult.push('생화 ' + fm.name + '(60만원 이상): 규모를 확인해 금액을 확정해야 합니다.');
      } else {
        line('센터피스', '생화 · 케이터링 테이블 ' + fm.name, '', fm.price, false);
        flowerSum += fm.price;
      }
    }
    var fg = s.flowerGuest || {};
    PRICE.flowerGuest.forEach(function (f) {
      var q = int(fg[f.id]);
      if (q > 0) { hasFlower = true; line('센터피스', '생화 · ' + f.name, q + '개 × ' + won(f.price), q * f.price, false, { q: q, u: f.price, l: '개' }); flowerSum += q * f.price; }
    });
    var flowerUnderMin = hasFlower && !(fm && fm.price === null) && flowerSum < PRICE.flowerMin;
    if (flowerUnderMin) {
      notices.push({ type: 'flowerMin', text: '생화는 합계 ' + won(PRICE.flowerMin) + '부터 주문할 수 있습니다. 현재 ' + won(flowerSum) + '입니다.' });
      recheck.push('생화 합계가 ' + won(flowerSum) + '으로 최소 주문 금액(' + won(PRICE.flowerMin) + ')에 못 미칩니다.');
    }

    /* 브랜딩 */
    var needLogo = false;
    if (s.logoPick) needLogo = true;
    if (s.logoSign && s.logoSign !== 'none') needLogo = true;
    var mq = int(s.macaron);
    if (mq > 0) {
      line('브랜딩', '로고 마카롱', mq + '개 × ' + won(PRICE.macaron), mq * PRICE.macaron, false, { q: mq, u: PRICE.macaron, l: '개' }); needLogo = true;
      recheck.push('로고 마카롱 ' + mq + '개: 제작 일정과 수량을 확인하세요.');
    }
    if (s.sticker) {
      if (stickerAllowed) {
        var sq = Math.max(PRICE.stickerMin, int(s.stickerQty));
        line('브랜딩', '로고 스티커', sq + '개 × ' + won(PRICE.sticker), sq * PRICE.sticker, false, { q: sq, u: PRICE.sticker, l: '개' }); needLogo = true;
        recheck.push('로고 스티커 ' + sq + '개: 부착할 품목을 정하고 행사 7일 전까지 제작을 맡기세요.');
      } else {
        notices.push({ type: 'stickerBlocked', text: '로고 스티커는 행사 7일 전까지 주문할 수 있어 이번 일정에는 선택할 수 없습니다.' });
      }
    }
    if (s.cup) {
      if (cupAllowed) {
        line('브랜딩', '컵 프린팅', PRICE.cupQty + '개 · 1도 인쇄', PRICE.cup, false); needLogo = true;
        recheck.push('컵 프린팅: 제작에 2~3주가 걸립니다. 로고 파일을 받는 즉시 발주하세요.');
      } else {
        notices.push({ type: 'cupBlocked', text: '컵 프린팅은 행사 3주 전까지 주문할 수 있어 이번 일정에는 선택할 수 없습니다. 로고 스티커를 권합니다.' });
      }
    }
    if (needLogo) recheck.push('로고 파일(AI·PSD 권장)을 받아야 합니다.');

    /* 촬영 */
    if (s.photo) line('옵션', '포토그래퍼 촬영', '셀렉 컷 리터칭 포함', PRICE.photo, false);
    if (s.video) line('옵션', '영상 촬영 · 편집', '', PRICE.video, false);

    /* 렌탈 */
    var rt = s.rental || {}, hasRental = false;
    PRICE.rental.forEach(function (r) {
      var q = int(rt[r.id]);
      if (q > 0) { hasRental = true; line('렌탈', r.name, q + '개 × ' + won(r.price), q * r.price, false, { q: q, u: r.price, l: '개' }); }
    });
    /* 렌탈 품목 컬러(금액과 무관, 기타 컬러도 추가 비용 없음: 2026-12-09 확정). 고르지 않으면 드호 추천. */
    var rcs = s.rc || {}, rcx = s.rcx || {}, rcList = [], rcOther = [];
    PRICE.rental.forEach(function (r) {
      if (!(int(rt[r.id]) > 0) || !r.colors) return;
      var v = rcs[r.id] || '드호 추천';
      rcList.push(r.name + ' → ' + (v === '기타 컬러' ? '기타 컬러(' + (rcx[r.id] || '컬러 미입력') + ')' : v));
      if (v === '기타 컬러') rcOther.push(r.name + ' ' + (rcx[r.id] || '(컬러 미입력)'));
    });
    if (rcOther.length) recheck.push('렌탈 기타 컬러 요청: ' + rcOther.join(', ') + '. 렌탈협력사에 준비 가능 여부를 확인하세요. (컬러에 따른 추가 금액은 없음)');
    if (hasRental || hasDish) {
      /* 렌탈 품목이나 다회용 식기 대여가 하나라도 있으면 기본 운임료(1톤 왕복, 서울 기준)를 자동으로 더한다(식기 포함: 2026-12-09 확정).
         둘 다 있어도 운임료는 1회만 계산한다. 추가분과 인력비는 담당자가 확인한다. */
      var freightWhy = hasRental && hasDish ? '렌탈 품목과 다회용 식기를 합쳐 1회분,' : (hasDish ? '다회용 식기 대여가 있어' : '렌탈 품목이 있어');
      line('렌탈', '렌탈 운임료', '1톤 왕복 · 서울 기준', PRICE.rentalFreightFrom, false, { q: 1, u: PRICE.rentalFreightFrom, l: '회' });
      /* 운임료 추가분은 렌탈협력사와 확인한 뒤 확정한다(2026-12-09 확정): 야간, 서울 외 지역, 물품이 많은 경우.
         기준 수량이 정해져 있지 않으므로 자동 판단하지 않고, 이번 건의 조건을 그대로 적어 담당자가 판단하게 한다. */
      var rentQty = 0, dishQty = 0;
      PRICE.rental.forEach(function (r) { rentQty += int(rt[r.id]); });
      PRICE.dishes.forEach(function (d) { dishQty += int(ds[d.id]); });
      var addr = String(s.address || '').replace(/^\s+/, '');
      var inSeoul = addr ? /^서울/.test(addr) : (!distKnown && s.region === 'seoul');
      var fx = [];
      fx.push(nightH > 0 ? '야간 시간대(21~09시) ' + nightH + '시간 포함' : '야간 시간대 없음');
      fx.push(inSeoul ? '서울' : ((addr || s.region) ? '서울 외 지역' + (distKnown ? '(주행거리 ' + kmRaw + 'km)' : '') : '지역 미확인'));
      fx.push('수량 ' + [rentQty ? '테이블·의자 등 ' + rentQty + '개' : '', dishQty ? '식기 ' + dishQty + '개' : ''].filter(Boolean).join(', '));
      if (floors > 0) fx.push('계단 ' + floors + '개 층');
      recheck.push('[렌탈협력사 확인 필요] 렌탈 운임료는 ' + freightWhy + ' 기본 ' + won(PRICE.rentalFreightFrom) + '(1톤 왕복, 서울 기준)만 계산했습니다. 야간 작업, 서울 외 지역, 렌탈 물품이 많은 경우에는 추가 비용이 발생할 수 있으니 렌탈협력사와 확인한 뒤 확정하세요. 이번 건: ' + fx.join(' · ') + '. 렌탈 인력비(' + won(PRICE.rentalLabor) + ') 적용 여부도 함께 확인하세요.');
    }

    /* 상담 옵션 */
    var co = s.consult || {};
    PRICE.consultOptions.forEach(function (o) {
      if (co[o.id]) { line('상담', o.name, o.note, null, false); consult.push(o.name + ': 고객이 상담을 요청했습니다.'); }
    });

    /* 합계 */
    var perDaySum = 0, oneTimeSum = 0;
    lines.forEach(function (l) { if (l.amount !== null) { if (l.perDay) perDaySum += l.amount; else oneTimeSum += l.amount; } });
    /* 2일 이상 행사는 모든 항목을 일수만큼 계산하는 것이 기본 (상담 후 조정 가능) */
    var dayBase = perDaySum + oneTimeSum;
    var supply = dayBase * days;
    var vat = Math.round(supply * PRICE.vat);
    var total = supply + vat;
    if (days > 1) recheck.push('행사가 ' + days + '일이라 모든 항목을 ' + days + '회로 계산했습니다. 센터피스·브랜딩·촬영·렌탈처럼 매일 새로 들어가지 않는 항목은 상담하면서 조정하세요.');

    /* 최소 금액 */
    var minType = null;
    if (pkg && people > 0 && supply < PRICE.minOrder) {
      if (month !== null && PRICE.offSeasonMonths.indexOf(month) >= 0) {
        minType = 'offseason';
        notices.push({ type: 'minOff', text: month + '월 행사는 ' + won(PRICE.minOrder) + '(부가세 별도) 미만도 상담 후 진행할 수 있습니다.' });
        consult.push('최소 금액 미달(비수기 ' + month + '월): 공급가 ' + won(supply) + '. 진행 여부를 상담으로 결정하세요.');
      } else {
        minType = 'min';
        notices.push({ type: 'min', text: '출장 케이터링은 ' + won(PRICE.minOrder) + '(부가세 별도)부터 진행됩니다. 현재 예상 공급가는 ' + won(supply) + '입니다.' });
        recheck.push('최소 금액 미달: 공급가 ' + won(supply) + ' (기준 ' + won(PRICE.minOrder) + '). 구성 조정 또는 박스 케이터링을 안내하세요.');
      }
    }
    if (s.boxRequest) consult.push('박스 케이터링 상담을 요청했습니다.');
    if (people > 300) consult.push('301명 이상 대형 행사입니다. 전체 견적을 개별 검토하세요.');
    if (du !== null && du < PRICE.urgentDays) recheck.push('행사까지 ' + du + '일 남았습니다(예약 권장 기준 1주일 전). 진행 가능 여부를 먼저 확인하세요.');

    return {
      lines: lines, consult: consult, recheck: recheck, notices: notices,
      dayBase: dayBase, days: days, supply: supply, vat: vat, total: total,
      meta: { rentColors: rcList, km: km, kmRaw: kmRaw, distKnown: distKnown, distFee: distKnown ? distFee : undefined, food: food, fixed: fixed, eventHours: eventHours, overtimeH: overtimeH, nightH: nightH, du: du, month: month,
        cupAllowed: cupAllowed, stickerAllowed: stickerAllowed, serverReco: serverReco, cleaningForced: cleaningForced,
        minType: minType, flowerSum: flowerSum, hasConsult: lines.some(function (l) { return l.amount === null; }) }
    };
  }

  /* 1인 기본 식기 세트 수량 (기존 견적서의 '1인 식기 및 커틀러리'와 같은 구성) */
  function dishPreset(pkgId, people) {
    var pkg = find(PRICE.packages, pkgId), n = int(people);
    return { dinner: n * 2, dessert: 0, glass: n * ((pkg && pkg.tablewareS) ? 2 : 1), cutlery: n };
  }

  root.DEHO = { PRICE: PRICE, calc: calc, won: won, find: find, daysBetween: daysBetween, dishPreset: dishPreset };
})(typeof module !== 'undefined' && module.exports ? module.exports : window);


/* ===== 2. 접수 서버 ===== */
/* ============================================================
   드호 케이터링 통합 견적 — 접수 서버 (메일 전용)
   Google Apps Script 웹 앱. 고객이 제출하면 고객과 드호에 메일을 보냅니다.
   저장소(시트)는 쓰지 않습니다. 드호 메일함에 들어온 메일이 접수 기록입니다.
   금액은 화면에서 받은 값을 쓰지 않고, 이 서버가 같은 단가표로 다시 계산합니다.
   ============================================================ */
var CFG = {
  SITES: ["https://dehostyle.github.io/quote/"],                 // 프로그램을 올린 주소(끝에 /). 첫 번째가 기본 주소
  STAFF_MAIL: 'deho@dehostyle.co.kr',     // 드호가 접수 메일을 받는 주소
  SENDER_NAME: '드호스타일 DEHO STYLE',   // 고객에게 보이는 보내는 사람 이름
  REPLY_TO: 'deho@dehostyle.co.kr',       // 고객이 답장하면 가는 주소
  TZ: 'Asia/Seoul',
  CUSTOMER_MAILS_PER_DAY: 40,             // 하루에 보내는 고객 메일 상한 (자동 프로그램 악용 방지)
  PER_ADDRESS_PER_DAY: 3,                 // 같은 주소로 하루에 보내는 상한
  MAX_BODY_MB: 34, MAX_FILES: 14, MAX_FILE_MB: 10, MAX_ATTACH_MB: 18
};
var SERVER_VER = '2026.12.09-2';
var TEL = '02-3416-0069';
var WD_ = ['일', '월', '화', '수', '목', '금', '토'];
var PAYS_ = ['세금계산서 발행', '카드 결제', '계약서 작성'];
var FILE_LABEL_ = { photos: '장소사진', cook: '조리공간', biz: '사업자등록증', logo: '로고' };

/* ---------- 입구 ---------- */
function doGet(e) {
  return json_({ ok: true, v: SERVER_VER, ev: ENGINE_VER });
}
function doPost(e) {
  var out;
  try {
    var raw = (e && e.postData && e.postData.contents) || '';
    if (raw.length > CFG.MAX_BODY_MB * 1024 * 1024) return json_({ ok: false, error: 'too_large' });
    var p = JSON.parse(raw);
    if (!p || typeof p !== 'object') return json_({ ok: false, error: 'bad_request' });
    if (p.hp) return json_({ ok: false, error: 'server' });   /* 숨은 칸이 채워져 있으면 자동 프로그램: 메일을 보내지 않는다 (사람이라면 오류 안내를 보고 전화할 수 있게 실패로 답한다) */
    if (p.a === 'quote') out = quote_(p);
    else if (p.a === 'pay') out = pay_(p);
    else if (p.a === 'check') out = check_(p);
    else out = { ok: false, error: 'bad_request' };
  } catch (err) {
    console.error('doPost ' + (err && err.stack || err));
    out = { ok: false, error: 'server' };
  }
  return json_(out);
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* ---------- 공통 도구 ---------- */
function esc_(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function pad_(n) { return (n < 10 ? '0' : '') + n; }
function today_() { return Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd'); }
function stamp_() { return Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd HH:mm'); }
function dateKo_(str) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(str || '')) return '미정';
  var a = str.split('-').map(Number), d = new Date(Date.UTC(a[0], a[1] - 1, a[2]));
  return a[0] + '년 ' + a[1] + '월 ' + a[2] + '일 (' + WD_[d.getUTCDay()] + ')';
}
function hourKo_(h) { return pad_(((h % 24) + 24) % 24) + ':00'; }
function prim_(v, max) {
  if (typeof v === 'string') return v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').slice(0, max);
  if (typeof v === 'number') return isFinite(v) ? v : undefined;
  if (typeof v === 'boolean') return v;
  return undefined;
}
/* 화면에서 받은 값은 글자·숫자·참거짓과 한 단계 묶음만 남기고 길이를 제한한다 */
function clean_(src) {
  var out = {}, n = 0;
  if (!src || typeof src !== 'object' || Array.isArray(src)) return out;
  Object.keys(src).forEach(function (k) {
    if (n >= 90 || !/^[A-Za-z][A-Za-z0-9]{0,23}$/.test(k) || k === 'constructor' || k === 'prototype') return;
    var v = src[k], c = prim_(v, k === 'request' ? 600 : 200);
    if (c !== undefined) { out[k] = c; n++; return; }
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      var o = {}, m = 0;
      Object.keys(v).forEach(function (kk) {
        if (m >= 40 || !/^[A-Za-z0-9가-힣]{1,24}$/.test(kk) || kk === 'constructor' || kk === 'prototype') return;
        var cc = prim_(v[kk], 60); if (cc !== undefined) { o[kk] = cc; m++; }
      });
      out[k] = o; n++;
    }
  });
  return out;
}
function list_(a, maxN, maxLen) {
  if (!Array.isArray(a)) return [];
  return a.slice(0, maxN).map(function (x) { return prim_(typeof x === 'string' ? x : String(x == null ? '' : x), maxLen) || ''; }).filter(Boolean);
}
function rows_(a, maxN) {
  if (!Array.isArray(a)) return [];
  return a.slice(0, maxN).filter(function (x) { return Array.isArray(x) && x.length >= 2; }).map(function (x) { return [prim_(String(x[0]), 40) || '', prim_(String(x[1] == null ? '' : x[1]), 600) || '']; });
}
function mailOk_(s) { return /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[A-Za-z]{2,}$/.test(String(s || '')) && String(s).length <= 120; }
function tel_(s) {
  var d = String(s || '').replace(/[^0-9]/g, '');
  if (/^01\d{8,9}$/.test(d)) return d.replace(/^(\d{3})(\d{3,4})(\d{4})$/, '$1-$2-$3');
  if (/^02\d{7,8}$/.test(d)) return d.replace(/^(02)(\d{3,4})(\d{4})$/, '$1-$2-$3');
  if (/^0\d{9,10}$/.test(d)) return d.replace(/^(\d{3})(\d{3,4})(\d{4})$/, '$1-$2-$3');
  return String(s || '').slice(0, 30);
}
function site_(asked) {
  var s = String(asked || '');
  for (var i = 0; i < CFG.SITES.length; i++) if (s === CFG.SITES[i]) return CFG.SITES[i];
  return CFG.SITES[0] || '';
}
/* 링크에 담는 내용: 비어 있지 않은 값만 추려 주소의 # 뒤에 싣는다 (서버에는 저장하지 않음) */
function pack_(S, extra) {
  var o = {};
  Object.keys(S).forEach(function (k) {
    var v = S[k];
    if (k === 'today' || k === 'agree') return;
    if (v === '' || v === 0 || v === false || v === null || v === undefined) return;
    if (typeof v === 'object') {
      var t = {}, any = false;
      Object.keys(v).forEach(function (kk) { var x = v[kk]; if (x === '' || x === 0 || x === false || x === null || x === undefined) return; t[kk] = x; any = true; });
      if (any) o[k] = t;
      return;
    }
    o[k] = (k === 'request' && v.length > 200) ? v.slice(0, 200) + '…' : v;
  });
  Object.keys(extra || {}).forEach(function (k) { o[k] = extra[k]; });
  return Utilities.base64EncodeWebSafe(JSON.stringify(o), Utilities.Charset.UTF_8).replace(/=+$/, '');
}
/* 하루 발송 상한 (자동 프로그램이 고객 메일 기능을 악용하지 못하게) */
function mayMailCustomer_(addr) {
  var props = PropertiesService.getScriptProperties(), day = today_();
  if (props.getProperty('day') !== day) { props.deleteAllProperties(); props.setProperty('day', day); }
  var total = Number(props.getProperty('n') || 0), key = 'a_' + String(addr).toLowerCase(), mine = Number(props.getProperty(key) || 0);
  if (total >= CFG.CUSTOMER_MAILS_PER_DAY || mine >= CFG.PER_ADDRESS_PER_DAY) return false;
  props.setProperty('n', String(total + 1)); props.setProperty(key, String(mine + 1));
  return true;
}
function send_(to, subject, text, html, opt) {
  var m = { to: to, subject: subject, body: text, htmlBody: html, name: CFG.SENDER_NAME, replyTo: (opt && opt.replyTo) || CFG.REPLY_TO };
  if (opt && opt.attachments && opt.attachments.length) m.attachments = opt.attachments;
  MailApp.sendEmail(m);
}
/* 첨부 파일: 종류별 이름을 붙이고, 메일 한 통에 실을 수 있는 크기까지만 싣는다 */
function files_(list, kinds) {
  var out = { blobs: [], names: [], skipped: [] }, total = 0;
  if (!Array.isArray(list)) return out;
  var seq = {};
  list.slice(0, CFG.MAX_FILES).forEach(function (f) {
    if (!f || kinds.indexOf(f.k) < 0 || typeof f.b64 !== 'string') return;
    var name = (prim_(String(f.name || ''), 80) || '파일').replace(/[\\\/:*?"<>|\r\n]/g, '_');
    var bytes;
    try { bytes = Utilities.base64Decode(f.b64); } catch (e) { out.skipped.push(name + ' (읽을 수 없음)'); return; }
    if (bytes.length > CFG.MAX_FILE_MB * 1024 * 1024 || total + bytes.length > CFG.MAX_ATTACH_MB * 1024 * 1024) { out.skipped.push(name + ' (용량 초과)'); return; }
    total += bytes.length; seq[f.k] = (seq[f.k] || 0) + 1;
    var label = FILE_LABEL_[f.k] + (f.k === 'photos' || f.k === 'cook' ? seq[f.k] : '') + '_' + name;
    var type = /^[\w.+-]+\/[\w.+-]+$/.test(String(f.type || '')) ? f.type : 'application/octet-stream';
    out.blobs.push(Utilities.newBlob(bytes, type, label)); out.names.push(label);
  });
  return out;
}

/* ---------- 메일 디자인 (메일 프로그램에서 깨지지 않게 표와 인라인 스타일만 사용) ---------- */
var FONT_ = "font-family:'Malgun Gothic','맑은 고딕','Apple SD Gothic Neo',AppleSDGothicNeo,'Noto Sans KR',sans-serif;";
function shell_(title, sub, body, foot) {
  return '<div style="margin:0;padding:0;background:#F3ECDF;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F3ECDF;"><tr><td align="center" style="padding:24px 12px;">' +
    '<table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:640px;background:#FFFFFF;border:1px solid #D9D2C3;">' +
    '<tr><td style="background:#1A1917;padding:28px 32px 26px;">' +
    '<div style="font-family:Georgia,\'Times New Roman\',serif;font-size:13px;letter-spacing:4px;color:#C9A96A;font-weight:bold;">DEHO STYLE</div>' +
    '<div style="' + FONT_ + 'font-size:22px;line-height:1.35;color:#F3ECDF;margin-top:12px;">' + esc_(title) + '</div>' +
    (sub ? '<div style="' + FONT_ + 'font-size:12.5px;color:#A49C8F;margin-top:6px;">' + esc_(sub) + '</div>' : '') +
    '</td></tr>' +
    '<tr><td style="padding:26px 32px 30px;' + FONT_ + 'font-size:14px;line-height:1.7;color:#2B2723;">' + body + '</td></tr>' +
    '<tr><td style="padding:18px 32px 20px;background:#F8F4EC;border-top:1px solid #D9D2C3;' + FONT_ + 'font-size:12px;line-height:1.7;color:#6E685E;">' +
    '<b style="color:#2B2723;">주식회사 드호</b> · ' + TEL + ' · deho@dehostyle.co.kr · www.dehostyle.com' + (foot ? '<br>' + foot : '') +
    '</td></tr></table></td></tr></table></div>';
}
function head_(t, right) {
  return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:26px 0 0;"><tr>' +
    '<td style="padding:0 0 8px;border-bottom:1px solid #1A1917;' + FONT_ + 'font-size:12px;letter-spacing:2px;color:#8A6D34;font-weight:bold;">' + esc_(t) + '</td>' +
    (right ? '<td align="right" style="padding:0 0 8px;border-bottom:1px solid #1A1917;' + FONT_ + 'font-size:12px;color:#6E685E;">' + esc_(right) + '</td>' : '') +
    '</tr></table>';
}
function kv_(rows) {
  return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">' + rows.map(function (r) {
    return '<tr><td width="136" valign="top" style="padding:9px 12px 9px 0;border-bottom:1px solid #EDE7DA;' + FONT_ + 'font-size:13px;color:#6E685E;">' + esc_(r[0]) + '</td>' +
      '<td valign="top" style="padding:9px 0;border-bottom:1px solid #EDE7DA;' + FONT_ + 'font-size:14px;color:#2B2723;">' + esc_(r[1]).replace(/\n/g, '<br>') + '</td></tr>';
  }).join('') + '</table>';
}
function lines_(R) {
  var td = 'padding:9px 0;border-bottom:1px solid #EDE7DA;' + FONT_, h = '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">';
  R.lines.forEach(function (l) {
    h += '<tr><td valign="top" style="' + td + 'font-size:14px;color:#2B2723;">' + esc_(l.label) + (l.detail ? '<br><span style="font-size:12px;color:#6E685E;">' + esc_(l.detail) + '</span>' : '') + '</td>' +
      '<td valign="top" align="right" style="' + td + 'font-size:14px;white-space:nowrap;padding-left:12px;color:' + (l.amount === null ? '#8A6D34' : '#2B2723') + ';">' + (l.amount === null ? '상담 후 확정' : DEHO.won(l.amount)) + '</td></tr>';
  });
  if (R.days > 1) h += '<tr><td style="' + td + 'font-size:14px;color:#2B2723;">1일 합계 × ' + R.days + '일<br><span style="font-size:12px;color:#6E685E;">1일 ' + DEHO.won(R.dayBase) + ' · 모든 항목을 일수만큼 계산</span></td><td align="right" style="' + td + 'font-size:14px;white-space:nowrap;padding-left:12px;">' + DEHO.won(R.dayBase * R.days) + '</td></tr>';
  var sm = 'padding:8px 0;' + FONT_ + 'font-size:13px;color:#6E685E;';
  h += '<tr><td style="' + sm + 'padding-top:14px;">공급가액</td><td align="right" style="' + sm + 'padding-top:14px;white-space:nowrap;">' + DEHO.won(R.supply) + '</td></tr>' +
    '<tr><td style="' + sm + '">부가세 10%</td><td align="right" style="' + sm + 'white-space:nowrap;">' + DEHO.won(R.vat) + '</td></tr></table>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#1A1917" style="margin-top:6px;background:#1A1917;"><tr>' +
    '<td style="background:#1A1917;padding:14px 16px;' + FONT_ + 'font-size:14px;color:#F3ECDF;">합계 (부가세 포함)</td>' +
    '<td align="right" style="background:#1A1917;padding:14px 16px;font-family:Georgia,\'Times New Roman\',serif;font-size:20px;color:#C9A96A;white-space:nowrap;">' + DEHO.won(R.total) + '</td></tr></table>';
  return h;
}
function button_(label, url) {
  return '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:22px 0 4px;"><tr><td style="background:#1A1917;">' +
    '<a href="' + esc_(url) + '" target="_blank" style="display:inline-block;padding:13px 26px;' + FONT_ + 'font-size:14px;color:#F3ECDF;text-decoration:none;">' + esc_(label) + '</a></td></tr></table>';
}
function bullets_(items, color) {
  return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">' + items.map(function (x) {
    return '<tr><td width="14" valign="top" style="padding:5px 0;' + FONT_ + 'font-size:13.5px;color:' + (color || '#8A6D34') + ';">·</td><td valign="top" style="padding:5px 0;' + FONT_ + 'font-size:13.5px;line-height:1.65;color:#2B2723;">' + esc_(x) + '</td></tr>';
  }).join('') + '</table>';
}
function flags_(items, bar) {
  return items.map(function (x) {
    return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:8px;"><tr><td style="border-left:3px solid ' + bar + ';background:#F8F4EC;padding:10px 14px;' + FONT_ + 'font-size:13.5px;line-height:1.65;color:#2B2723;">' + esc_(x) + '</td></tr></table>';
  }).join('');
}
function note_(t) { return '<p style="margin:10px 0 0;' + FONT_ + 'font-size:13px;color:#6E685E;">' + esc_(t) + '</p>'; }

/* ---------- Step 1 견적 ---------- */
function quote_(p) {
  var S = clean_(p.S);
  S.today = today_();
  S.people = Math.max(0, Math.floor(Number(S.people) || 0));
  S.company = String(S.company || '').trim(); S.name = String(S.name || '').trim();
  S.tel = tel_(S.tel); S.email = String(S.email || '').trim(); S.address = String(S.address || '').trim();
  var pkg = DEHO.find(DEHO.PRICE.packages, S.pkg);
  if (!S.company || !S.tel || !pkg || !(S.people > 0) || !/^\d{4}-\d{2}-\d{2}$/.test(S.date || '') || S.date < S.today) return { ok: false, error: 'required' };
  if (S.agree !== true) return { ok: false, error: 'agree' };
  if (MailApp.getRemainingDailyQuota() < 2) return { ok: false, error: 'quota' };

  /* 화면과 같은 규칙으로 계산 (일정상 선택할 수 없는 항목은 화면과 똑같이 뺀다) */
  var R = DEHO.calc(S);
  if (!R.meta.cupAllowed && S.cup) { S.cup = false; R = DEHO.calc(S); }
  if (!R.meta.stickerAllowed && S.sticker) { S.sticker = false; R = DEHO.calc(S); }
  var drift = (p.ev !== ENGINE_VER) || (Number(p.ct) !== R.total);

  var now = new Date(), date = today_();
  var no = 'DH-' + Utilities.formatDate(now, CFG.TZ, 'yyMMdd') + '-' + Utilities.formatDate(now, CFG.TZ, 'HHmmss');
  var base = site_(p.site), ex = { n: no, d: date, t: R.total }, data = pack_(S, { x: ex });
  var links = base ? { proposal: base + '#p.' + data, staff: base + '#s.' + data, pay: base + 'pay/', check: base + 'check/' } : null;

  var endLabel = (S.end <= S.start ? '익일 ' : '') + (S.end === 24 ? '24:00' : hourKo_(S.end));
  var place = [S.address, R.meta.distKnown ? '과천 본사에서 주행거리 ' + Number(R.meta.kmRaw).toFixed(1) + 'km' : ''].filter(Boolean).join(' · ') || '미입력';
  var V = { no: no, date: date, pkg: pkg.name, when: dateKo_(S.date) + (S.days > 1 ? ' 부터 ' + S.days + '일' : ''), time: hourKo_(S.start) + ' ~ ' + endLabel + ' (' + R.meta.eventHours + '시간)', place: place };

  /* 1) 고객 메일 */
  var cust = 'none';
  if (S.email) {
    if (!mailOk_(S.email)) cust = 'bad';
    else if (!mayMailCustomer_(S.email)) cust = 'limit';
    else {
      try { var cm = customerQuoteMail_(S, R, V, links); send_(S.email, cm.subject, cm.text, cm.html); cust = 'sent'; }
      catch (e1) { console.error('customer mail ' + e1); cust = 'fail'; }
    }
  }
  /* 2) 드호 메일 — 이 메일이 접수 기록이므로 실패하면 접수 실패로 알린다 */
  var sm = staffQuoteMail_(S, R, V, links, cust, drift, p);
  send_(CFG.STAFF_MAIL, sm.subject, sm.text, sm.html, { replyTo: mailOk_(S.email) ? S.email : CFG.REPLY_TO });

  var pub = JSON.parse(JSON.stringify(R)); pub.consult = []; pub.recheck = [];
  return { ok: true, no: no, date: date, mailed: cust === 'sent', mail: cust, R: pub, S: { cup: !!S.cup, sticker: !!S.sticker } };
}
function customerQuoteMail_(S, R, V, links) {
  var who = S.company + (S.name ? ' ' + S.name : '') + ' 님';
  var notes = [];
  if (R.days > 1) notes.push('2일 이상 행사는 모든 항목을 일수만큼 계산했으며, 상담 후 조정될 수 있습니다.');
  if (R.meta.hasConsult) notes.push('상담 후 확정 항목은 합계에 포함되지 않았습니다. 담당자가 확인해 따로 안내해 드립니다.');
  notes.push('자동으로 계산한 예상 금액이며, 담당자 확인 후 확정 견적서를 보내드립니다.');
  notes.push('기본 서비스 시간은 3시간이며, 행사 2~3시간 전에 도착해 세팅합니다.');
  notes.push('예약은 행사 최소 1주일 전까지 부탁드립니다.');
  var body = '<p style="margin:0 0 4px;">' + esc_(who) + ',</p>' +
    '<p style="margin:0;">드호스타일 케이터링 견적을 요청해 주셔서 감사합니다.<br>알려주신 내용으로 계산한 예상 견적을 보내드립니다. 담당자가 내용을 확인한 뒤 연락드리겠습니다.</p>' +
    head_('행사 개요', '제안 번호 ' + V.no) +
    kv_([['행사일', V.when], ['시간', V.time], ['인원', S.people + '명'], ['장소', V.place], ['패키지', V.pkg]]) +
    head_('예상 견적') + lines_(R) +
    (links ? button_('제안서 전체 보기 · 메뉴 사진과 인쇄', links.proposal) : '') +
    head_('안내') + bullets_(notes) +
    '<p style="margin:22px 0 0;">궁금하신 점은 이 메일에 답장하시거나 ' + TEL + '로 연락해 주세요.</p>';
  var text = who + ',\n드호스타일 케이터링 견적을 요청해 주셔서 감사합니다.\n\n제안 번호 ' + V.no + '\n행사일 ' + V.when + '\n시간 ' + V.time + '\n인원 ' + S.people + '명\n장소 ' + V.place + '\n패키지 ' + V.pkg + '\n\n' +
    R.lines.map(function (l) { return '- ' + l.label + ': ' + (l.amount === null ? '상담 후 확정' : DEHO.won(l.amount)); }).join('\n') +
    '\n\n공급가액 ' + DEHO.won(R.supply) + '\n부가세 10% ' + DEHO.won(R.vat) + '\n합계 (부가세 포함) ' + DEHO.won(R.total) + '\n\n' + notes.map(function (x) { return '· ' + x; }).join('\n') +
    (links ? '\n\n제안서 전체 보기: ' + links.proposal : '') + '\n\n주식회사 드호 · ' + TEL + ' · deho@dehostyle.co.kr';
  return {
    subject: '[드호스타일] 케이터링 예상 견적 제안서 · ' + V.pkg + ' ' + S.people + '명 · ' + dateKo_(S.date),
    html: shell_('케이터링 예상 견적 제안서', 'Enterprise Catering & Event Directing', body, '이 메일은 드호스타일 견적 프로그램에서 견적을 요청하신 분께 자동으로 발송되었습니다. 요청하신 적이 없다면 이 메일은 무시하셔도 됩니다.'),
    text: text
  };
}
function staffQuoteMail_(S, R, V, links, cust, drift, p) {
  var custText = { sent: '고객에게 제안서 메일을 보냈습니다.', none: '고객이 이메일을 적지 않아 제안서 메일은 보내지 않았습니다.', bad: '고객 이메일 주소 형식이 맞지 않아 제안서 메일을 보내지 못했습니다. 주소를 확인하세요.', limit: '하루 발송 상한에 걸려 고객에게 제안서 메일을 보내지 않았습니다. 직접 보내 주세요.', fail: '고객에게 제안서 메일을 보내지 못했습니다. 직접 보내 주세요.' }[cust];
  var top = '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="background:#F8F4EC;border:1px solid #D9D2C3;padding:16px 18px;' + FONT_ + '">' +
    '<div style="font-size:12px;color:#6E685E;">예상 합계 (부가세 포함)</div><div style="font-family:Georgia,\'Times New Roman\',serif;font-size:24px;color:#1A1917;margin-top:2px;">' + DEHO.won(R.total) + '</div>' +
    '<div style="font-size:13px;color:#6E685E;margin-top:4px;">공급가액 ' + DEHO.won(R.supply) + ' · 부가세 ' + DEHO.won(R.vat) + (R.meta.hasConsult ? ' · 상담 후 확정 항목은 합계에 포함되지 않음' : '') + '</div></td></tr></table>';
  var warn = [];
  if (drift) warn.push('고객 화면의 계산(' + (isFinite(Number(p.ct)) ? DEHO.won(Number(p.ct)) : '값 없음') + ')과 서버 계산(' + DEHO.won(R.total) + ')이 다르거나 프로그램 버전이 다릅니다. 이 메일과 고객 메일은 서버 계산 기준입니다. 관리자에게 알려 주세요.');
  if (cust !== 'sent') warn.push(custText);
  var body = top +
    (warn.length ? flags_(warn, '#B5533C') : '') +
    (links ? button_('담당자 화면 열기 · 견적서 바로 만들기', links.staff) : '') +
    head_('고객') + kv_([['기업명', S.company], ['담당자', S.name || '미입력'], ['연락처', S.tel], ['이메일', S.email || '미입력']]) +
    head_('행사', '접수 번호 ' + V.no) + kv_([['행사일', V.when], ['시간', V.time], ['인원', S.people + '명'], ['장소', V.place], ['패키지', V.pkg]]) +
    head_('상담이 필요한 항목', R.consult.length + '건') + (R.consult.length ? flags_(R.consult, '#C9A96A') : note_('금액을 따로 정해야 하는 항목이 없습니다.')) +
    head_('드호에서 다시 확인할 항목', R.recheck.length + '건') + (R.recheck.length ? flags_(R.recheck, '#8A8A8A') : note_('추가로 확인할 항목이 없습니다.')) +
    (S.request ? head_('고객 요청 사항') + '<p style="margin:10px 0 0;">' + esc_(S.request).replace(/\n/g, '<br>') + '</p>' : '') +
    head_('예상 견적 내역') + lines_(R) +
    (cust === 'sent' ? note_(custText) : '') +
    (links ? head_('고객에게 보낼 링크') +
      '<p style="margin:10px 0 0;' + FONT_ + 'font-size:13.5px;">예약이 확정되면 아래 주소를 고객에게 보내세요. 모든 고객에게 같은 주소를 씁니다.</p>' +
      kv_([['결제 · 계약', links.pay], ['체크사항', links.check]]) : '');
  var text = '[견적 접수] ' + S.company + ' · ' + V.pkg + ' ' + S.people + '명 · ' + V.when + ' ' + V.time + ' · ' + V.place +
    '\n담당자 ' + (S.name || '미입력') + ' · ' + S.tel + (S.email ? ' · ' + S.email : '') +
    '\n예상 합계 ' + DEHO.won(R.total) + ' (부가세 포함) · 접수 번호 ' + V.no +
    (warn.length ? '\n\n' + warn.map(function (x) { return '※ ' + x; }).join('\n') : '') +
    '\n\n■ 상담 필요 ' + R.consult.length + '건\n' + (R.consult.map(function (x) { return '- ' + x; }).join('\n') || '- 없음') +
    '\n\n■ 드호 확인 ' + R.recheck.length + '건\n' + (R.recheck.map(function (x) { return '- ' + x; }).join('\n') || '- 없음') +
    (S.request ? '\n\n■ 고객 요청\n' + S.request : '') +
    '\n\n■ 예상 견적\n' + R.lines.map(function (l) { return '- ' + l.label + ': ' + (l.amount === null ? '상담 후 확정' : DEHO.won(l.amount)); }).join('\n') +
    '\n공급가액 ' + DEHO.won(R.supply) + ' / 부가세 ' + DEHO.won(R.vat) + ' / 합계 ' + DEHO.won(R.total) +
    (links ? '\n\n담당자 화면: ' + links.staff + '\n결제 · 계약 링크: ' + links.pay + '\n체크사항 링크: ' + links.check : '');
  return {
    subject: '[견적 접수] ' + S.company + ' · ' + V.pkg + ' ' + S.people + '명 · ' + dateKo_(S.date) + ' · 예상 ' + DEHO.won(R.total),
    html: shell_('견적 접수', S.company + ' · ' + V.pkg + ' ' + S.people + '명 · ' + V.when, body, '드호 내부용 · 접수 ' + stamp_() + (mailOk_(S.email) ? ' · 이 메일에 답장하면 고객에게 갑니다.' : '')),
    text: text
  };
}

/* ---------- Step 2 결제 · 계약 / Step 3 체크사항 ---------- */
function who_(p) {
  var id = clean_(p.id);
  var w = { company: String(id.company || '').trim().slice(0, 80), name: String(id.name || '').trim().slice(0, 40), tel: tel_(id.tel), date: /^\d{4}-\d{2}-\d{2}$/.test(id.date || '') ? id.date : '' };
  return (w.company && w.tel) ? w : null;
}
function whoRows_(w) { return [['기업명', w.company], ['담당자', w.name || '미입력'], ['연락처', w.tel], ['행사일', w.date ? dateKo_(w.date) : '미입력']]; }
function pay_(p) {
  var w = who_(p); if (!w) return { ok: false, error: 'required' };
  var C = clean_(p.C), pay = String(C.pay || '');
  if (PAYS_.indexOf(pay) < 0) return { ok: false, error: 'required' };
  if (MailApp.getRemainingDailyQuota() < 1) return { ok: false, error: 'quota' };
  var f = files_(p.files, ['biz']), rows = [['결제 방식', pay]], flag = [];
  if (pay === '세금계산서 발행') {
    rows.push(['사업자등록증', f.names.length ? '첨부됨 (' + f.names.join(', ') + ')' : '미첨부'], ['계산서 메일', String(C.taxEmail || '').trim() || '미입력'], ['발행 희망일', /^\d{4}-\d{2}-\d{2}$/.test(C.taxDate || '') ? dateKo_(C.taxDate) : '미입력']);
    if (!f.names.length) flag.push('사업자등록증이 첨부되지 않았습니다. 고객에게 요청하세요.');
  }
  if (pay === '계약서 작성') { rows.push(['계약서', '고객이 양식을 내려받아 작성 후 회신']); flag.push('계약서로 진행을 원합니다. 100% 선입금이 원칙이므로 50% 계약금 + 계약서 대체 조건을 상담해 확정하세요.'); }
  if (f.skipped.length) flag.push('첨부하지 못한 파일이 있습니다. 고객에게 메일로 다시 요청하세요: ' + f.skipped.join(', '));
  var body = head_('고객') + kv_(whoRows_(w)) + head_('결제 · 계약') + kv_(rows) + (flag.length ? flags_(flag, '#B5533C') : '');
  var text = '[결제 · 계약 접수] ' + w.company + ' · ' + pay + '\n' + whoRows_(w).concat(rows).map(function (r) { return '- ' + r[0] + ': ' + r[1]; }).join('\n') + (flag.length ? '\n\n' + flag.map(function (x) { return '※ ' + x; }).join('\n') : '');
  send_(CFG.STAFF_MAIL, '[결제 · 계약 접수] ' + w.company + ' · ' + pay + (w.date ? ' · ' + dateKo_(w.date) : ''), text,
    shell_('결제 · 계약 접수', w.company + ' · ' + pay, body, '드호 내부용 · 접수 ' + stamp_()), { attachments: f.blobs });
  return { ok: true, date: today_(), files: f.names.length, skipped: f.skipped };
}
function check_(p) {
  var w = who_(p); if (!w) return { ok: false, error: 'required' };
  if (MailApp.getRemainingDailyQuota() < 1) return { ok: false, error: 'quota' };
  var rows = rows_(p.rows, 40), warn = list_(p.warn, 20, 500), miss = list_(p.miss, 40, 40);
  if (!rows.length) return { ok: false, error: 'required' };
  var f = files_(p.files, ['photos', 'cook', 'logo']);
  if (f.skipped.length) warn.push('첨부하지 못한 파일이 있습니다. 고객에게 메일로 다시 요청하세요: ' + f.skipped.join(', '));
  var body = head_('고객') + kv_(whoRows_(w)) +
    head_('주의할 항목', warn.length + '건') + (warn.length ? flags_(warn, '#B5533C') : note_('주의할 항목이 없습니다.')) +
    head_('고객이 비워 둔 항목', miss.length + '건') + (miss.length ? flags_([miss.join(', ')], '#8A8A8A') : note_('모든 항목이 입력되었습니다.')) +
    head_('체크 내용') + kv_(rows) +
    head_('첨부 파일', f.names.length + '개') + (f.names.length ? bullets_(f.names) : note_('첨부된 파일이 없습니다.'));
  var text = '[체크사항 접수] ' + w.company + (w.date ? ' · ' + dateKo_(w.date) : '') + '\n' + whoRows_(w).map(function (r) { return '- ' + r[0] + ': ' + r[1]; }).join('\n') +
    '\n\n■ 주의 ' + warn.length + '건\n' + (warn.map(function (x) { return '- ' + x; }).join('\n') || '- 없음') + '\n\n■ 미입력 ' + miss.length + '건\n' + (miss.join(', ') || '없음') +
    '\n\n■ 체크 내용\n' + rows.map(function (r) { return '- ' + r[0] + ': ' + r[1]; }).join('\n') + '\n\n■ 첨부 ' + f.names.length + '개\n' + (f.names.join('\n') || '없음');
  send_(CFG.STAFF_MAIL, '[체크사항 접수] ' + w.company + (w.date ? ' · ' + dateKo_(w.date) : '') + (warn.length ? ' · 주의 ' + warn.length + '건' : ''), text,
    shell_('행사 준비 체크사항 접수', w.company + (w.date ? ' · ' + dateKo_(w.date) : ''), body, '드호 내부용 · 접수 ' + stamp_()), { attachments: f.blobs });
  return { ok: true, date: today_(), files: f.names.length, skipped: f.skipped };
}

/* ---------- 설치 확인용: 편집기에서 한 번 실행하면 권한 승인 창이 뜨고, 드호 메일로 시험 메일이 갑니다 ---------- */
function setupTest() {
  send_(CFG.STAFF_MAIL, '[드호 견적 프로그램] 접수 서버 설치 확인', '접수 서버가 정상적으로 설치되었습니다. (' + stamp_() + ')',
    shell_('접수 서버 설치 확인', '', '<p style="margin:0;">접수 서버가 정상적으로 설치되었습니다.<br>고객이 견적을 제출하면 이 주소로 접수 메일이 도착합니다.</p>' + kv_([['설치 시각', stamp_()], ['서버 버전', SERVER_VER], ['단가표 버전', ENGINE_VER], ['오늘 남은 발송 한도', String(MailApp.getRemainingDailyQuota()) + '통']]), '드호 내부용'));
}
