const { calc, dishPreset, PRICE } = require('./src/engine.js').DEHO;
let pass = 0, fail = 0;
function eq(name, got, exp) { if (got === exp) { pass++; } else { fail++; console.log('FAIL', name, 'got', got, 'expected', exp); } }
const base = { pkg: 'coffeeB', people: 100, days: 1, date: '2027-04-15', today: '2026-12-08', start: 14, end: 17, region: 'seoul', stairs: 0, cateringTables: 1, servers: 0 };
const S = (o) => Object.assign({}, base, o);

// T1 커피 Basic 100명, 14~17시, 서울 — 엑셀 견적서 양식과 같은 구성(25,000×100 + 30만 + 15만 + 5만) + 테이블 1
let r = calc(S({ cateringTables: 0 }));
eq('T1 supply', r.supply, 3000000); eq('T1 vat', r.vat, 300000); eq('T1 total', r.total, 3300000); eq('T1 night', r.meta.nightH, 0);

// T2 핑거 Basic 30명 18~21시: 음식 1,050,000 + 출장 500,000 + 야간 1h(21시) 100,000 = 1,650,000 → 최소 금액 미달(4월)
r = calc(S({ pkg: 'fingerB', people: 30, start: 18, end: 21, cateringTables: 0 }));
eq('T2 nightH', r.meta.nightH, 1); eq('T2 supply', r.supply, 1650000); eq('T2 total', r.total, 1815000); eq('T2 minType', r.meta.minType, 'min');

// T3 디너 B 250명 18~22시, 서울 외 1~1.5h, 계단 3층, 서버 8, 테이블 5, 식기 기본세트 (+ 식기 대여에 따른 렌탈 운임료 200,000)
r = calc(S({ pkg: 'dinnerB', people: 250, start: 18, end: 22, region: 'mid', stairs: 3, servers: 8, cateringTables: 5, dishes: dishPreset('dinnerB', 250) }));
eq('T3 food', r.meta.food, 18750000); eq('T3 fixed 10%', r.meta.fixed, 1875000);
eq('T3 overtimeH', r.meta.overtimeH, 1); eq('T3 nightH', r.meta.nightH, 2);
eq('T3 supply', r.supply, 26350000 + 200000); eq('T3 vat', r.vat, 2655000); eq('T3 total', r.total, 29205000);
eq('T3 freight once', r.lines.filter(l => l.label === '렌탈 운임료').length, 1);
eq('T3 cleaning forced', r.meta.cleaningForced, true);

// T4 350명 야간 → 상담(금액 없음)
r = calc(S({ pkg: 'fingerB', people: 350, start: 19, end: 22 }));
const nightLine = r.lines.find(l => l.label === '야간 작업');
eq('T4 night consult', nightLine.amount, null);
// 음식 12,250,000 → 출장 1,225,000, 테이블 50,000 = 13,525,000 (야간 제외)
eq('T4 supply', r.supply, 12250000 + 1225000 + 50000);

// T5 비수기(1월) 최소 금액 미달 → offseason
r = calc(S({ pkg: 'coffeeB', people: 30, date: '2027-01-20', cateringTables: 0 }));
eq('T5 supply', r.supply, 750000 + 500000); eq('T5 minType', r.meta.minType, 'offseason');
// 8월도 비수기, 9월은 아님
eq('T5b aug', calc(S({ people: 30, date: '2027-08-10' })).meta.minType, 'offseason');
eq('T5c sep', calc(S({ people: 30, date: '2027-09-10' })).meta.minType, 'min');
eq('T5d ok', calc(S({ people: 100 })).meta.minType, null);

// T6 브랜딩: 마카롱 50, 스티커 80→100개, 컵 프린팅 (행사 128일 뒤)
r = calc(S({ cateringTables: 0, macaron: 50, sticker: true, stickerQty: 80, cup: true }));
eq('T6 supply', r.supply, 3000000 + 150000 + 50000 + 300000);
// 행사 10일 전: 컵 프린팅 불가, 스티커 가능
r = calc(S({ cateringTables: 0, date: '2026-12-18', sticker: true, stickerQty: 200, cup: true }));
eq('T6b cup blocked', r.meta.cupAllowed, false); eq('T6b supply', r.supply, 3000000 + 100000);
// 행사 5일 전: 둘 다 불가 + 긴급
r = calc(S({ cateringTables: 0, date: '2026-12-13', sticker: true, stickerQty: 200, cup: true }));
eq('T6c supply', r.supply, 3000000); eq('T6c urgent', r.recheck.some(x => x.includes('5일 남았습니다')), true);
// 경계: 정확히 21일 뒤 컵 가능, 7일 뒤 스티커 가능
eq('T6d cup 21d', calc(S({ date: '2026-12-29', cup: true })).meta.cupAllowed, true);
eq('T6e cup 20d', calc(S({ date: '2026-12-28', cup: true })).meta.cupAllowed, false);
eq('T6f sticker 7d', calc(S({ date: '2026-12-15', sticker: true })).meta.stickerAllowed, true);
eq('T6g sticker 6d', calc(S({ date: '2026-12-14', sticker: true })).meta.stickerAllowed, false);

// T7 생화: 케이터링 테이블 30만 + 바 테이블 4개 = 50만 / 바 3개만 = 15만(최소 미달)
r = calc(S({ cateringTables: 0, flowerMain: 'f30', flowerGuest: { bar: 4 } }));
eq('T7 supply', r.supply, 3000000 + 300000 + 200000);
r = calc(S({ cateringTables: 0, flowerGuest: { bar: 3 } }));
eq('T7b flower under min', r.notices.some(n => n.type === 'flowerMin'), true); eq('T7b sum', r.meta.flowerSum, 150000);
r = calc(S({ cateringTables: 0, flowerMain: 'f60' }));
eq('T7c f60 consult', r.lines.find(l => l.label.includes('테이블 전체')).amount, null);

// T8 2일 행사: 모든 항목 ×2 (촬영 포함)
r = calc(S({ cateringTables: 2, days: 2, photo: true }));
eq('T8 dayBase', r.dayBase, 2500000 + 500000 + 100000 + 500000);
eq('T8 supply', r.supply, 7200000); eq('T8 total', r.total, 7920000);
// 3일 + 생화·브랜딩도 3회
r = calc(S({ cateringTables: 0, days: 3, flowerMain: 'f30', macaron: 100 }));
eq('T8b supply', r.supply, (3000000 + 300000 + 300000) * 3);

// T9 오전 행사 10~13시(디너 아님): 세팅 8시 시작 → 야간 1시간 (기존 셀프견적과 동일)
r = calc(S({ start: 10, end: 13, cateringTables: 0 }));
eq('T9 nightH', r.meta.nightH, 1); eq('T9 supply', r.supply, 3000000 + 100000);
// 11시 시작은 야간 0
eq('T9b', calc(S({ start: 11, end: 14 })).meta.nightH, 0);
// 디너는 세팅 3시간: 11시 시작 → 8시부터 → 야간 1
eq('T9c dinner', calc(S({ pkg: 'dinnerA', start: 11, end: 14 })).meta.nightH, 1);

// T10 식기: 기본 세트 = 1인 9,500 / 디너 S = 12,000
let d = dishPreset('fingerB', 100);
r = calc(S({ pkg: 'fingerB', cateringTables: 0, dishes: d }));
eq('T10 fingerB', r.supply, 3500000 + 500000 + 950000 + 200000);
d = dishPreset('dinnerS', 40);
r = calc(S({ pkg: 'dinnerS', people: 40, cateringTables: 0, dishes: d }));
eq('T10 dinnerS dishes', r.lines.filter(l => l.group === '식기').reduce((a, l) => a + l.amount, 0), 480000);
// 개별 단가
r = calc(S({ cateringTables: 0, dishes: { dessert: 10, dinner: 10, glass: 10, cutlery: 10 } }));
eq('T10 items', r.supply, 3000000 + 20000 + 25000 + 25000 + 20000 + 200000);

// T11 지방 → 상담, 서울 외 1.5h+ 20만
r = calc(S({ region: 'local' })); eq('T11 local', r.lines.find(l => l.label === '지방 출장').amount, null);
r = calc(S({ region: 'far', cateringTables: 0 })); eq('T11 far', r.supply, 3200000);

// T12 계단: 1층 20만, 2층 35만, 4층 65만
eq('T12 1', calc(S({ stairs: 1, cateringTables: 0 })).supply, 3200000);
eq('T12 2', calc(S({ stairs: 2, cateringTables: 0 })).supply, 3350000);
eq('T12 4', calc(S({ stairs: 4, cateringTables: 0 })).supply, 3650000);

// T13 야간 구간: 100명 10만, 101명 20만, 200명 20만, 201명 30만, 300명 30만 (19~22시: 야간 21,22 = 2h)
const nf = (p) => calc(S({ pkg: 'coffeeB', people: p, start: 19, end: 22 })).lines.find(l => l.label === '야간 작업').amount;
eq('T13 100', nf(100), 200000); eq('T13 101', nf(101), 400000); eq('T13 200', nf(200), 400000); eq('T13 201', nf(201), 600000); eq('T13 300', nf(300), 600000); eq('T13 301', nf(301), null);

// T14 음식비 정확히 500만원은 기본 출장비, 초과부터 10%
eq('T14 5.0M', calc(S({ pkg: 'coffeeB', people: 200 })).meta.fixed, 500000);
eq('T14 5.025M', calc(S({ pkg: 'coffeeB', people: 201 })).meta.fixed, 502500);

// T15 익일 종료 22~01시: 3시간, 운영 20~02 → 야간 21,22,23,0,1 = 5h
r = calc(S({ start: 22, end: 1 })); eq('T15 hours', r.meta.eventHours, 3); eq('T15 night', r.meta.nightH, 5);

// T16 렌탈: 품목 금액 + 기본 운임료 20만원 자동 합산 (추가분·인력비는 담당자 확인)
r = calc(S({ cateringTables: 0, rental: { round10: 10, chairH: 100 } }));
eq('T16 supply', r.supply, 3000000 + 450000 + 900000 + 200000); eq('T16 freight', r.lines.find(l => l.label === '렌탈 운임료').amount, 200000);
eq('T16 freight recheck', r.recheck.some(x => x.includes('렌탈 운임료')), true); eq('T16 no consult line', r.lines.some(l => l.amount === null), false);
r = calc(S({ cateringTables: 0 })); eq('T16b no rental no freight', r.lines.some(l => l.label === '렌탈 운임료'), false);
// T16e 다회용 식기 대여만 있어도 렌탈 운임료 20만원이 기본으로 붙는다 (2026-12-09 확정)
r = calc(S({ cateringTables: 0, dishes: { dinner: 10 } }));
eq('T16e dish-only supply', r.supply, 3000000 + 25000 + 200000);
eq('T16e dish-only freight', r.lines.filter(l => l.label === '렌탈 운임료').map(l => l.amount).join(), '200000');
eq('T16e dish-only recheck', r.recheck.some(x => x.includes('다회용 식기 대여가 있어')), true);
// 식기 + 렌탈을 함께 골라도 운임료는 1회만
r = calc(S({ cateringTables: 0, dishes: { dinner: 10 }, rental: { round10: 10 } }));
eq('T16e both supply', r.supply, 3000000 + 25000 + 450000 + 200000);
eq('T16e both freight once', r.lines.filter(l => l.label === '렌탈 운임료').length, 1);
eq('T16e both recheck', r.recheck.some(x => x.includes('합쳐 1회분')), true);
// 2일 행사: 식기는 일수만큼, 운임료는 1회
r = calc(S({ cateringTables: 0, days: 2, dishes: { dinner: 10 } }));
eq('T16e 2days freight once', r.lines.filter(l => l.label === '렌탈 운임료').map(l => l.amount).join(), '200000');
// T16f 운임료 추가분은 렌탈협력사 확인 항목으로 반드시 남는다 (야간 · 서울 외 · 수량 · 계단을 그대로 적는다)
r = calc(S({ cateringTables: 0, region: undefined, address: '충남 천안시 서북구 번영로 156', km: 84.5, start: 18, end: 22, stairs: 2, rental: { round10: 10, chairH: 100 }, dishes: { dinner: 200 } }));
const fr = r.recheck.find(x => x.includes('렌탈협력사')) || '';
eq('T16f partner note', fr.includes('렌탈협력사와 확인한 뒤 확정'), true);
eq('T16f night', fr.includes('야간 시간대(21~09시) ' + r.meta.nightH + '시간 포함') && r.meta.nightH > 0, true);
eq('T16f region', fr.includes('서울 외 지역(주행거리 84.5km)'), true);
eq('T16f qty', fr.includes('테이블·의자 등 110개, 식기 200개'), true);
eq('T16f stairs', fr.includes('계단 2개 층'), true);
eq('T16f amount unchanged', r.lines.filter(l => l.label === '렌탈 운임료').map(l => l.amount).join(), '200000');
r = calc(S({ cateringTables: 0, region: undefined, address: '서울 강남구 테헤란로 152', km: 8.9, rental: { bar: 4 } }));
const fr2 = r.recheck.find(x => x.includes('렌탈협력사')) || '';
eq('T16f seoul day', fr2.includes('야간 시간대 없음 · 서울 · 수량 테이블·의자 등 4개'), true);
r = calc(S({ cateringTables: 0 })); eq('T16f none', r.recheck.some(x => x.includes('렌탈협력사')), false);
// T16g 렌탈 컬러: 고르지 않으면 드호 추천, 기타 컬러는 담당자 확인 문구(추가 금액 없음), 합계는 그대로
r = calc(S({ cateringTables: 0, rental: { round10: 2, chairB: 10, stool1: 3 } })); const sup0 = r.supply;
eq('T16g default', r.meta.rentColors.join(' / '), '원형 테이블 · 10인 (D1800) → 드호 추천 / 대나무 파티 의자 → 드호 추천');
r = calc(S({ cateringTables: 0, rental: { round10: 2, chairB: 10, stool1: 3 }, rc: { round10: '기타 컬러', chairB: '골드' }, rcx: { round10: '네이비' } }));
eq('T16g chosen', r.meta.rentColors.join(' / '), '원형 테이블 · 10인 (D1800) → 기타 컬러(네이비) / 대나무 파티 의자 → 골드');
eq('T16g recheck', r.recheck.some(x => x.includes('렌탈 기타 컬러 요청: 원형 테이블 · 10인 (D1800) 네이비')), true); eq('T16g same supply', r.supply, sup0);
// 케이터링 테이블·테이블보만으로는 운임료가 붙지 않는다
r = calc(S({ cateringTables: 4, tablecloths: 2 })); eq('T16e tables no freight', r.lines.some(l => l.label === '렌탈 운임료'), false);

// T16b2 더 보기 렌탈 품목: 몽골텐트 2 + 사각 스툴 10 + 직사각 스툴 3 + 바 의자 4 + 운임료
r = calc(S({ cateringTables: 0, rental: { tent: 2, stool1: 10, stool3: 3, barChair: 4 } }));
eq('T16b2 supply', r.supply, 3000000 + 300000 + 150000 + 120000 + 120000 + 200000); eq('T16b2 lines', r.lines.filter(l => l.group === '렌탈').length, 5);

// T16c 세팅 장소 2곳 이상: 추가 세팅료 줄(상담 후 확정) + 상담 항목, 합계는 그대로
r = calc(S({ cateringTables: 0, spots: 3 })); eq('T16c supply unchanged', r.supply, 3000000);
eq('T16c line', (r.lines.find(l => l.label === '추가 세팅료') || {}).amount, null); eq('T16c consult', r.consult.some(x => x.includes('추가 2곳')), true);
r = calc(S({ cateringTables: 0, spots: 1 })); eq('T16c none', r.lines.some(l => l.label === '추가 세팅료'), false);
r = calc(S({ cateringTables: 0, spots: 0 })); eq('T16c zero→1', r.lines.some(l => l.label === '추가 세팅료'), false);

// T16d 주행거리 기준 지역 출장비: 5km 단위 반올림 → 50km까지 추가 없음 → 이후 50km마다 +10만원
const K = (km, o) => { const st = Object.assign({}, base, { cateringTables: 0, km: km }, o || {}); delete st.region; return calc(st); };
const fee = (km) => K(km).meta.distFee;
r = K(24.9); eq('km 24.9→25 free', r.supply, 3000000); eq('km 24.9 meta', r.meta.km, 25); eq('km 24.9 raw', r.meta.kmRaw, 24.9); eq('km fee0', r.meta.distFee, 0);
eq('47.2 파주 0', fee(47.2), 0); eq('52.4→50 0', fee(52.4), 0); eq('52.5→55 +10', fee(52.5), 100000); eq('55.4 남양주 +10', fee(55.4), 100000); eq('69.2 평택 +10', fee(69.2), 100000);
eq('84.5 천안 +10', fee(84.5), 100000); eq('99.7 원주 +10', fee(99.7), 100000); eq('100.4 춘천 +10', fee(100.4), 100000); eq('102.4→100 +10', fee(102.4), 100000); eq('102.5→105 +20', fee(102.5), 200000);
eq('125.5 청주 +20', fee(125.5), 200000); eq('137.1 세종 +20', fee(137.1), 200000); eq('152.4→150 +20', fee(152.4), 200000); eq('153.0 대전 +30', fee(153.0), 300000);
eq('206.0 전주 +40', fee(206.0), 400000); eq('209.7 강릉 +40', fee(209.7), 400000); eq('282.0 대구 +50', fee(282.0), 500000); eq('291.3 광주 +50', fee(291.3), 500000); eq('366.9 울산 +70', fee(366.9), 700000); eq('388.3 부산 +70', fee(388.3), 700000); eq('0km', fee(0), 0);
r = K(153.0); eq('대전 supply', r.supply, 3300000); eq('대전 no consult', r.lines.some(l => l.amount === null), false);
r = K(''); eq('km empty: no fee', r.supply, 3000000); eq('km empty: recheck', r.recheck.some(x => x.includes('주행거리가 확인되지')), true); eq('km empty known', r.meta.distKnown, false);
r = K(69.2, { days: 2 }); eq('km 2days', r.supply, 6200000);

// T17 서버·클리닝·촬영
r = calc(S({ cateringTables: 0, servers: 3, cleaning: true, photo: true, video: true }));
eq('T17 supply', r.supply, 3000000 + 600000 + 200000 + 500000 + 1500000);

// T18 테이블보만 대여: 3개 × 10,000
r = calc(S({ cateringTables: 0, tablecloths: 3 }));
eq('T18 tablecloth', r.supply, 3000000 + 30000);
eq('T18 label', r.lines.some(l => l.label === '테이블보만 대여' && l.amount === 30000), true);
eq('T18 recheck', r.recheck.some(x => x.includes('테이블보만 대여 3개: 고객 보유 테이블')), true);
// T18b 케이터링 테이블에는 테이블보가 포함된다: 테이블 4개만 → 200,000, 테이블보 금액 없음
r = calc(S({ cateringTables: 4, tablecloths: 0 }));
eq('T18b supply', r.supply, 3000000 + 200000);
eq('T18b table label', r.lines.some(l => l.label === '케이터링 테이블 (테이블보 포함)' && l.amount === 200000), true);
eq('T18b no cloth line', r.lines.some(l => l.label.indexOf('테이블보만') >= 0), false);
// T18c 둘 다 선택(화면 예: 4개 + 4개) → 금액은 각각 합산 240,000, 담당자 확인 문구
r = calc(S({ cateringTables: 4, tablecloths: 4 }));
eq('T18c supply', r.supply, 3000000 + 200000 + 40000);
eq('T18c recheck', r.recheck.some(x => x.includes('중복 선택')), true);

// T19 화면 기본 예시: 핑거 Basic 80명 18~21시, 테이블 1 → 2,800,000 + 500,000 + 야간 1h 100,000 + 50,000
r = calc(S({ pkg: 'fingerB', people: 80, start: 18, end: 21, cateringTables: 1 }));
eq('T19 default supply', r.supply, 3450000); eq('T19 total', r.total, 3795000);

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
