/* 접수 서버 검증: 실제 서버 코드를 모의 환경에서 직접 호출 */
const { makeCtx, state } = require('./mock.js');
const { calc, won, dishPreset } = require('../src/engine.js').DEHO;
const ENGINE_VER = require('fs').readFileSync(__dirname + '/engine.ver', 'utf8');
let pass = 0, fail = 0;
const SITE = 'http://127.0.0.1:8765/';
function ok(name, cond, extra) { if (cond) pass++; else { fail++; console.log('FAIL', name, extra === undefined ? '' : extra); } }
function reset() { state.sent = []; state.props = {}; state.quota = 100; state.failStaff = false; state.failCustomer = false; state.now = '2026-12-09T06:30:00Z'; const c = makeCtx(); c.CFG.SITES = [SITE, 'https://second.example/q/']; return c; }
function post(ctx, o) { return JSON.parse(ctx.doPost({ postData: { contents: JSON.stringify(o) } }).s); }
function unpack(link) { const d = link.split('#')[1].replace(/^[ps]\./, ''); return JSON.parse(Buffer.from(d.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8')); }
const base = { pkg: 'fingerB', people: 80, days: 1, date: '2027-01-23', start: 18, end: 21, km: 8.9, kmBasis: '', address: '서울 강남구 테헤란로 000', stairs: 0, sandwich: 'basil', moodColor: '', moodStyle: '', customConcept: false, customText: '',
  centerpiece: '', flowerMain: 'none', flowerGuest: {}, logoPick: true, logoSign: 'digital', macaron: 0, sticker: false, stickerQty: 100, cup: false, spots: 1, cateringTables: 1, tablecloths: 0, servers: 0, cleaning: false, dishes: {}, photo: false, video: false,
  rental: {}, consult: {}, request: '', company: '테스트상사', name: '김담당', tel: '01012345678', email: 'kim@example.com', agree: true, boxRequest: false };
const mk = (o) => Object.assign({}, base, o);
const exp = (S) => calc(Object.assign({}, S, { today: '2026-12-09' }));
const quote = (ctx, S, o) => post(ctx, Object.assign({ a: 'quote', S, ev: ENGINE_VER, ct: exp(S).total, site: SITE }, o || {}));

// 1. 기본 접수: 메일 2통, 금액 일치
let ctx = reset(), S = mk({}), E = exp(S), r = quote(ctx, S);
ok('1 ok', r.ok === true && /^DH-261209-\d{6}$/.test(r.no), JSON.stringify(r).slice(0, 200));
ok('1 date', r.date === '2026-12-09'); ok('1 mailed', r.mailed === true);
ok('1 R totals', r.R.supply === E.supply && r.R.vat === E.vat && r.R.total === E.total, [r.R.total, E.total]);
ok('1 R hides staff notes', r.R.consult.length === 0 && r.R.recheck.length === 0);
ok('1 two mails', state.sent.length === 2);
const cm = state.sent[0], sm = state.sent[1];
ok('1 customer to', cm.to === 'kim@example.com' && cm.replyTo === 'deho@dehostyle.co.kr' && cm.name === '드호스타일 DEHO STYLE');
ok('1 staff to', sm.to === 'deho@dehostyle.co.kr' && sm.replyTo === 'kim@example.com');
ok('1 customer total in html', cm.html.includes(won(E.total)) && cm.html.includes(won(E.supply)) && cm.html.includes(won(E.vat)));
ok('1 customer total in text', cm.text.includes('합계 (부가세 포함) ' + won(E.total)));
ok('1 staff total', sm.html.includes(won(E.total)) && sm.subject.includes('예상 ' + won(E.total)) && sm.text.includes(won(E.total)));
ok('1 all lines in customer mail', E.lines.every(l => cm.html.includes(l.label.replace(/&/g, '&amp;')) && (l.amount === null || cm.html.includes(won(l.amount)))));
ok('1 all lines in staff mail', E.lines.every(l => sm.html.includes(l.label.replace(/&/g, '&amp;'))));
ok('1 staff recheck listed', E.recheck.every(x => sm.text.includes(x)) && E.consult.every(x => sm.text.includes(x)));
ok('1 customer has no staff notes', E.recheck.every(x => !cm.html.includes(x.slice(0, 30)) || x.length < 5));
ok('1 tel formatted', sm.html.includes('010-1234-5678'));
ok('1 subject', cm.subject === '[드호스타일] 케이터링 예상 견적 제안서 · 핑거푸드 Basic 80명 · 2027년 1월 23일 (토)', cm.subject);
const pl = cm.html.match(/href="([^"]+#p\.[^"]+)"/), sl = sm.html.match(/href="([^"]+#s\.[^"]+)"/);
ok('1 links', pl && sl && pl[1].startsWith(SITE) && sl[1].startsWith(SITE));
const U = unpack(pl[1]);
ok('1 link data', U.pkg === 'fingerB' && U.people === 80 && U.date === '2027-01-23' && U.company === '테스트상사' && U.x.n === r.no && U.x.t === E.total && U.x.d === '2026-12-09' && !('agree' in U) && !('today' in U), JSON.stringify(U));
ok('1 link recalculates to same total', calc(Object.assign({}, base, U, { today: U.x.d })).total === E.total);
ok('1 link length', pl[1].length < 1200, pl[1].length);
ok('1 fixed step links', sm.html.includes(SITE + 'pay/') && sm.html.includes(SITE + 'check/') && !sm.html.includes('#step2') && !sm.html.includes('#step3'));
console.log('link length', pl[1].length, '| staff', sl[1].length);

// 2. 화면 계산과 다르면 서버 계산을 쓰고 드호에 알림
ctx = reset(); r = quote(ctx, S, { ct: 1 });
ok('2 ok', r.ok && r.R.total === E.total);
ok('2 staff warned', state.sent[1].html.includes('서버 계산') && state.sent[0].html.includes(won(E.total)) && !state.sent[0].html.includes('서버 계산'));
ctx = reset(); r = quote(ctx, S, { ev: 'old' }); ok('2b version drift warned', state.sent[1].text.includes('프로그램 버전'));
ctx = reset(); r = quote(ctx, S); ok('2c no warning normally', !state.sent[1].text.includes('서버 계산'));

// 3. 이메일 없음 / 형식 오류
ctx = reset(); r = quote(ctx, mk({ email: '' })); ok('3 no email', r.ok && r.mailed === false && state.sent.length === 1 && state.sent[0].to === 'deho@dehostyle.co.kr' && state.sent[0].replyTo === 'deho@dehostyle.co.kr' && state.sent[0].html.includes('이메일을 적지 않아'));
ctx = reset(); r = quote(ctx, mk({ email: 'kim@@x' })); ok('3 bad email', r.ok && r.mail === 'bad' && state.sent.length === 1 && state.sent[0].html.includes('형식이 맞지 않아'));
ctx = reset(); r = quote(ctx, mk({ email: 'a@b.co\nBcc: x@y.com' })); ok('3 header injection blocked', r.ok && r.mail === 'bad' && state.sent.length === 1);

// 4. 필수값
ctx = reset(); ok('4 no company', quote(ctx, mk({ company: ' ' })).error === 'required' && state.sent.length === 0);
ok('4 no tel', quote(ctx, mk({ tel: '' })).error === 'required');
ok('4 past date', quote(ctx, mk({ date: '2026-12-01' })).error === 'required');
ok('4 bad date', quote(ctx, mk({ date: '' })).error === 'required');
ok('4 no people', quote(ctx, mk({ people: 0 })).error === 'required');
ok('4 bad pkg', quote(ctx, mk({ pkg: 'zzz' })).error === 'required');
ok('4 no agree', quote(ctx, mk({ agree: false })).error === 'agree' && state.sent.length === 0);
ok('4 garbage', post(ctx, { a: 'nope' }).error === 'bad_request' && JSON.parse(ctx.doPost({ postData: { contents: '{{{' } }).s).error === 'server');

// 5. 자동 프로그램(숨은 칸) → 아무 일도 하지 않음
ctx = reset(); r = post(ctx, { a: 'quote', S, hp: 'x' }); ok('5 honeypot', r.ok === false && state.sent.length === 0);
ctx = reset(); r = quote(ctx, S, { site: 'https://second.example/q/' }); ok('5b allowed site', state.sent[0].html.includes('https://second.example/q/#p.'));
ctx = reset(); r = quote(ctx, S, { site: 'https://evil.example/' }); ok('5c unknown site falls back', !state.sent[0].html.includes('evil.example') && state.sent[0].html.includes(SITE + '#p.'));
ctx = reset(); ctx.CFG.SITES = []; r = quote(ctx, S); ok('5d no site configured', r.ok && !/href=/.test(state.sent[0].html.replace(/href="mailto[^"]*"/g, '')) && state.sent.length === 2);

// 6. 드호 메일 실패 → 접수 실패로 알림 / 고객 메일 실패 → 접수는 되고 드호에 알림
ctx = reset(); state.failStaff = true; r = quote(ctx, S); ok('6 staff fail', r.ok === false && r.error === 'server');
ctx = reset(); state.failCustomer = true; r = quote(ctx, S); ok('6 customer fail', r.ok && r.mailed === false && state.sent.length === 1 && state.sent[0].html.includes('보내지 못했습니다'));
ctx = reset(); state.quota = 1; ok('6 quota', quote(ctx, S).error === 'quota' && state.sent.length === 0);

// 7. 같은 주소 하루 3통 상한
ctx = reset(); for (let i = 0; i < 3; i++) quote(ctx, S); r = quote(ctx, S);
ok('7 per-address cap', r.ok && r.mail === 'limit' && state.sent.filter(m => m.to === 'kim@example.com').length === 3 && state.sent.filter(m => m.to === 'deho@dehostyle.co.kr').length === 4);
state.now = '2026-12-10T06:30:00Z'; r = quote(ctx, S); ok('7 resets next day', r.mail === 'sent');

// 8. 글자 주입 차단
ctx = reset(); r = quote(ctx, mk({ company: '<script>alert(1)</script>', request: '=HYPERLINK("x") <b>굵게</b>\n둘째 줄', address: '"><img src=x onerror=1>' }));
ok('8 escaped', r.ok && state.sent.every(m => !/<script>alert|<img src=x|<b>굵게/.test(m.html)) && state.sent[1].html.includes('&lt;script&gt;alert(1)&lt;/script&gt;') && state.sent[1].html.includes('둘째 줄'));
ok('8 request not in customer mail', !state.sent[0].html.includes('HYPERLINK'));
ctx = reset(); r = quote(ctx, mk({ request: '가'.repeat(2000), junk: { a: { b: 1 } }, people: '80', __proto__x: 1 }));
ok('8 long request cut', r.ok && !state.sent[1].text.includes('가'.repeat(601)) && state.sent[1].text.includes('가'.repeat(600)));
ok('8 link request cut', unpack(state.sent[1].html.match(/href="([^"]+#s\.[^"]+)"/)[1]).request.length === 201);

// 9. 다양한 견적: 디너 250명 2일 · 지방 · 계단 · 식기 / 350명 야간(상담) / 컵 프린팅 불가 일정
[ mk({ pkg: 'dinnerB', people: 250, days: 2, start: 18, end: 22, km: 120, stairs: 3, servers: 8, cateringTables: 5, dishes: dishPreset('dinnerB', 250), rental: { round10: 25, chairB: 250 }, rc: { round10: '화이트', chairB: '기타 컬러' }, rcx: { chairB: '로즈골드' } }),
  mk({ people: 350, start: 19, end: 22, km: '' , address: '' }),
  mk({ pkg: 'coffeeB', people: 30, date: '2027-04-15', start: 14, end: 17, macaron: 30, flowerMain: 'f50' }) ].forEach((s, i) => {
  ctx = reset(); const e = exp(s), q = quote(ctx, s);
  ok('9.' + i + ' totals', q.ok && q.R.total === e.total && q.R.supply === e.supply && q.R.vat === e.vat && q.R.lines.length === e.lines.length, [q.error, q.R && q.R.total, e.total]);
  ok('9.' + i + ' mail totals', state.sent[0].html.includes(won(e.total)) && state.sent[1].html.includes(won(e.total)));
  ok('9.' + i + ' consult lines', e.lines.filter(l => l.amount === null).length === (state.sent[0].html.match(/상담 후 확정<\/td>/g) || []).length);
  ok('9.' + i + ' link total', calc(Object.assign({}, { flowerGuest: {}, dishes: {}, rental: {}, consult: {} }, unpack(state.sent[0].html.match(/href="([^"]+#p\.[^"]+)"/)[1]), { today: '2026-12-09' })).total === e.total);
  if (i === 0) ok('9.0 two days row', state.sent[0].html.includes('1일 합계 × 2일') && state.sent[1].text.includes('기타 컬러'));
});
ctx = reset(); const sCup = mk({ date: '2026-12-20', cup: true, sticker: true }); r = quote(ctx, sCup, { ct: 0 });
const eCup = exp(Object.assign({}, sCup, { cup: false })); 
ok('9 cup removed like screen', r.ok && r.S.cup === false && r.R.total === exp(Object.assign({}, sCup, { cup: r.S.cup, sticker: r.S.sticker })).total && !r.R.lines.some(l => /컵 프린팅/.test(l.label)), JSON.stringify(r.S));

// 10. 결제 · 계약
const png = Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex').toString('base64');
const who = { company: '테스트상사', name: '김담당', tel: '0212345678', date: '2027-01-23' };
ctx = reset(); r = post(ctx, { a: 'pay', id: who, C: { pay: '세금계산서 발행', taxEmail: 'tax@example.com', taxDate: '2027-01-10' }, files: [{ k: 'biz', name: '사업자등록증.png', type: 'image/png', b64: png }] });
ok('10 pay ok', r.ok && r.files === 1 && state.sent.length === 1 && state.sent[0].to === 'deho@dehostyle.co.kr');
ok('10 pay content', state.sent[0].subject === '[결제 · 계약 접수] 테스트상사 · 세금계산서 발행 · 2027년 1월 23일 (토)' && state.sent[0].html.includes('tax@example.com') && state.sent[0].html.includes('2027년 1월 10일 (일)') && state.sent[0].html.includes('02-1234-5678'), state.sent[0].subject);
ok('10 pay attachment', state.sent[0].att.length === 1 && state.sent[0].att[0].name === '사업자등록증_사업자등록증.png' && state.sent[0].att[0].size === 16);
ctx = reset(); r = post(ctx, { a: 'pay', id: who, C: { pay: '세금계산서 발행' } }); ok('10 pay no biz flagged', r.ok && state.sent[0].html.includes('사업자등록증이 첨부되지 않았습니다'));
ctx = reset(); r = post(ctx, { a: 'pay', id: who, C: { pay: '계약서 작성' } }); ok('10 contract flagged', r.ok && state.sent[0].html.includes('50% 계약금 + 계약서 대체'));
ctx = reset(); ok('10 pay invalid', post(ctx, { a: 'pay', id: who, C: { pay: '외상' } }).error === 'required' && post(ctx, { a: 'pay', id: { company: '', tel: '' }, C: { pay: '카드 결제' } }).error === 'required' && state.sent.length === 0);
ctx = reset(); r = post(ctx, { a: 'pay', id: who, C: { pay: '카드 결제' }, files: [{ k: 'logo', name: 'x.png', type: 'image/png', b64: png }] }); ok('10 wrong kind ignored', r.ok && state.sent[0].att.length === 0);

// 11. 체크사항
const rows = [['주차 위치', '지하 2층'], ['세팅 도착 가능 시간', '15:00부터'], ['화기 사용', '오븐만 가능'], ['전달 사항', '<i>기울임</i>']];
ctx = reset(); r = post(ctx, { a: 'check', id: who, rows, warn: ['화기는 오븐만 사용할 수 있습니다.'], miss: ['정수기', '전기 사용량'],
  files: [{ k: 'photos', name: 'a.jpg', type: 'image/jpeg', b64: png }, { k: 'photos', name: 'b.jpg', type: 'image/jpeg', b64: png }, { k: 'cook', name: 'c.jpg', type: 'image/jpeg', b64: png }, { k: 'logo', name: '로고/최종:v2.ai', type: 'application/postscript', b64: png }, { k: 'logo', name: 'bad.bin', type: 'x', b64: '!!!' }] });
ok('11 check ok', r.ok && r.files === 4 && r.skipped.length === 1 && state.sent.length === 1, JSON.stringify(r));
ok('11 names', state.sent[0].att.map(a => a.name).join('|') === '장소사진1_a.jpg|장소사진2_b.jpg|조리공간1_c.jpg|로고_로고_최종_v2.ai', state.sent[0].att.map(a => a.name).join('|'));
ok('11 content', state.sent[0].subject === '[체크사항 접수] 테스트상사 · 2027년 1월 23일 (토) · 주의 2건' && state.sent[0].html.includes('지하 2층') && state.sent[0].html.includes('정수기, 전기 사용량') && state.sent[0].html.includes('&lt;i&gt;기울임&lt;/i&gt;') && state.sent[0].html.includes('첨부하지 못한 파일'), state.sent[0].subject);
ctx = reset(); const big = Buffer.alloc(11 * 1024 * 1024).toString('base64');
r = post(ctx, { a: 'check', id: who, rows, files: [{ k: 'logo', name: 'big.psd', type: 'image/vnd.adobe.photoshop', b64: big }] });
ok('11 oversize skipped & reported', r.ok && r.files === 0 && r.skipped[0].includes('big.psd') && state.sent[0].html.includes('big.psd (용량 초과)'));
ctx = reset(); ok('11 empty rows', post(ctx, { a: 'check', id: who, rows: [] }).error === 'required');
ctx = reset(); state.failStaff = true; ok('11 staff fail', post(ctx, { a: 'check', id: who, rows }).ok === false);

// 12. 상태 확인 · 설치 확인
ctx = reset(); const g = JSON.parse(ctx.doGet({ parameter: {} }).s); ok('12 ping', g.ok && g.ev === ENGINE_VER);
ctx.setupTest(); ok('12 setup mail', state.sent.length === 1 && state.sent[0].to === 'deho@dehostyle.co.kr');
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
