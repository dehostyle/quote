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
      { id: 'balloon', name: '벌룬 연출', note: '500,000원부터' },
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
