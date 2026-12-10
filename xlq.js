/* 드호 케이터링 견적서(엑셀) 생성기 — 브라우저에서 ExcelJS로 만든다.
   - 기존 엑셀 양식의 항목은 모두 들어간다. 해당하지 않는 항목은 수량·금액을 빈칸으로 두고, 수량을 적으면 금액이 계산된다.
   - 금액은 모두 수식(수량×단가, SUM, 부가세)이다.
   - 시트: 견적서(견적·메뉴 / 메뉴 이미지 / 참고 이미지·체크사항 / 안내) · 렌탈안내 · 주류안내 · 담당자 확인
   - 디자인: 고객 제안서와 같은 검정 상단 띠(골드·크림 글자) + 흰 바탕 본문 · 가는 선 */
(function (root) {
  'use strict';
  var NOTICE = {"lead": "드호 스타일의 모든 베이킹은 주문과 동시에 직접 만들어 방부제가 일체 들어가지 않으며, 드호 스타일의 대부분의 식재료는 친환경 혹은 무농약제품을 사용합니다. 메뉴 별 상세사진 및 세팅이미지는 홈페이지 內 케이터링 메뉴 카테고리를 참고 부탁드립니다.", "items": [["기본 제공 사항", " * 출장료에는 다양한 스타일링과 세팅 및 철수비용 및 인건비가 포함되어있습니다. (규모에 따라 변동가능)\n * 테이블 웨어, 개인 앞접시(일회용or다회용), 1회용 집기류, 칵테일 냅킨 등이 제공됩니다.\n * 저희 드호스타일은  플라워 및 캔들, 각종 소품을 활용, 고급스럽고 유니크한 연출을 제공합니다.\n * 커피는 테이크 아웃용 종이컵, 음료는 플라스틱 투명컵으로 기본 제공됩니다.\n * 평균 행사 시작 2~3시간 전에 도착하여 행사 성격에 맞춰 세팅 제공됩니다.\n * 전 직원 유니폼 착용으로 품격있는 서비스를 제공합니다.\n * 출장료는 기본 3시간 기준으로 측정되며, 시간 초과시 추가비용이 발생할 수 있습니다.\n"], ["예약정보", " * 행사 예정일로부터 최소 1주일 전까지는 예약 부탁드립니다. ( 행사규모 및 시즌 별 상이)\n * 예약은 100% 사전 입금을 원칙으로 하고 있습니다.\n * 세금 계산서는 전자 세금 계산서로 발행되며, \n   사업자 등록증은 이메일 또는 팩스로 보내주시기 바랍니다.\n * 예약금은 카드 결제가 불가하며(BC카드 가능), \n   카드 결제를 원하실 경우 미리 말씀 해 주시면 행사 당일 결제가 가능합니다.\n * 예약금 지급이 어려우신 경우, 드호 계약서를 작성하시어 보내주시면 대체가능합니다.(사전협의 후)"], ["계좌정보", " *기업은행  예금주: 주식회사 드호 257-151926-04-011"], ["환불정책", "\n* 계약 취소시(날짜와 상관없이) 10%, 10일전 취소시 15%, 7일전 30%,5일 전50%,3일전 80%의 위약금이 발생하며, \n  1~2 일전 혹은 당일 취소시 전액환불 불가합니다.\n (단, 사전물품 제작 및 예산이 투입되었을 경우, 이에 대한 비용을 청구 할 수 있으며 예약금 반환이 어려울 수 있습니다.)        \n"], ["참고사항", " * 행사의 원활한 진행과 품격있는 스타일링을 위하여 사전 미팅 또는 현장 답사가 필요할 경우\n   사전 협의하에 찾아 뵙도록 하겠습니다. (간단한 케이터링의 경우 보통 현장 사진으로 대체합니다.)\n * 행사 진행 시 물품 분실 및 파손 시 손해 비용이 청구 될 수 있사오니 이 점 양해 부탁드립니다."], ["주류 & 플라워 데코", " * 견적서 상 주류는 포함되지 않으며, 견적서 내 '주류안내' 시트를 확인하시어 추가 요청주시기 바랍니다.\n * 주류는 주최측에서 준비 예정이신 경우, 글라스와 서빙인력은 별도 요청 주시기 바랍니다.\n * 세팅용 푸드 테이블에 기본 제공되는 캔들 스타일링 이외에\n   조형작품 및 별도의 플라워 데코가 필요하실 경우 미리 요청 해 주시기 바랍니다."], ["기물 렌탈 품목", " * 음향장비 및 테이블, 의자 등을 포함한 행사에 필요한 모든 물품이 렌탈 가능합니다.\n * 자세한 렌탈 품목 및 가격안내는 견적서 내 '렌탈안내' 시트를 확인하여 별도 요청 주시기 바랍니다.\n * 렌탈 품목은 별도 운송료가 발생할 수 있습니다."], ["참고 비용 안내", " * 서울 이외 지역 시 별도의 출장료가 발생될 수 있습니다.(출장 거리에 따라 상이합니다.)\n * 추가 테이블 세팅료는 푸드 테이블을 2곳 이상으로 나눠서 세팅을 요청하실 경우, \n   발생 될 수 있습니다.\n * 계단 운임료는 케이터링 기물 이동 동선상 계단을 이용해야 할 경우 발생될 수 있습니다.\n * 사전 협의되지 않은 요청은 추가 비용이 발생할 수 있습니다.\n * 야간(PM09:00~AM09:00) 시간 중 행사진행 및 세팅이 진행 될 경우, 야간수당이 발생할 수 있습니다.\n * 출장비에는 세팅 및 철수, 연출비용 등이 포함되어 있으며, 상시 서버 비용은 별도입니다."]]};
  var RENT = [["원형 테이블 렌탈 (10인용) D:1800", 45000, "테이블보 포함"], ["원형 테이블 렌탈 (6인용) D:1500", 40000, "테이블보 포함"], ["직사각 테이블 (6인용) W:1800 / D:750", 35000, "테이블보 포함"], ["바 테이블 D:600 H:1100", 45000, "테이블보 포함"], ["스타킹 의자 (호텔식 의자)", 9000, "의자보 포함"], ["대나무 의자 (파티 의자)", 9000, ""], ["샴페인 및 와인잔 (외 글라스잔류)", 2500, ""], ["몽골텐트 W:3000", 150000, ""], ["사각 스툴 의자 (1인용)", 15000, ""], ["직사각 스툴 의자 (3~4인용)", 40000, ""], ["바 의자", 30000, "높낮이 조절 가능"], ["DJ 부스 설치 및 렌탈", 800000, ""], ["DJ 섭외 및 진행 (1시간 30분 기준)", "500,000~", ""], ["테이블보 (1800×750용)", 10000, "보 끝이 바닥에서 30cm가량. 바닥까지 원할 시 2개 사용 권장"], ["테이블보 (원탁)", 10000, ""], ["음향장비 렌탈", "300,000~", "스피커, 파워드 믹서, 마이크, 마이크 스탠드 etc"]];
  var LIQ = [["Basic", "오피쿠스 스파클링 브뤼 / 스페인", "샴페인", 25000, "사과, 배의 아로마와 약간의 오크향이 일품인 스파클링. 알콜도수 : 11%. 달지않은 섬세한 스파클링."], ["Basic", "벨라노바 모스카토 다스티 / 이탈리아", "샴페인", 35000, "상쾌한 청포도향, 꽃, 아카시아 꿀, 복숭아의 달콤한 향. 알콜도수 : 5.5%. 산뜻한 산미와 중간 정도의 감미."], ["Basic", "마르께스 드 모니스트롤 까바 / 스페인", "샴페인", 40000, "까바 정통 품종으로 만들어진 빈티지 까바. 알콜도수 : 11.5%. 버블감 있는 스파클링과 달지않은 스파클링."], ["Basic", "코스타베라 까베르네 쇼비뇽 / 칠레", "레드와인", 25000, "오크향과 은은한 과일향, 박하향, 레드베리향과 부드러운 탄닌. 알콜도수 : 13.5%. 미디엄 드라이로 데일리와인으로 좋다."], ["Basic", "8 밸리스 까베르네 쇼비뇽 / 칠레", "레드와인", 35000, "플럼, 블루베리, 붉은 과일과 부드러운 아로마. 알콜도수 : 13%. 부드럽고 지속적인 풍미, 탄닌, 볼륨감."], ["Basic", "테라푸라 피노누아 / 칠레", "레드와인", 40000, "후추향과 깊은 체리향, 풍부한 블루베리향. 알콜도수 : 14%. 실크같이 부드럽고 좋은 구조감의 긴 여운."], ["Basic", "코스타베라 샤도네이 / 칠레", "화이트와인", 25000, "부드러운 버터향과 복숭아의 은은한 사과향 등 세련된 정통와인. 알콜도수 : 13%. 풀바디의 중후한 맛을 지닌 세련된 정통와인."], ["Basic", "파소 델 솔 샤도네이 / 칠레", "화이트와인", 25000, "신선하고 잘 익은 과일향이 꿀의 뉘앙스와 잘 어우러진 와인. 알콜도수 : 12.5%. 산뜻한 산도와 둥근 감이 매우 좋은 밸런스."], ["Basic", "테라푸라 쇼비뇽블랑 / 칠레", "화이트와인", 45000, "복숭아 등 과일향의 풍미가 강하고 밸런스가 뛰어난 상큼한 와인. 13%. 발랄한 쇼비뇽의 맛을 100% 느낄 수 있는 와인."], ["Premium", "뵈브 클리코 옐로우라벨 브륏 / 프랑스", "샴페인", 120000, ""], ["Premium", "모엣샹동 브륏 / 프랑스", "샴페인", 90000, ""], ["Non-alcoholic\nchampagne", "크리스피 샤르도네 750ml / 프랑스", "샴페인", 39000, "IWSC 2021 low & non alcohol 부분 금상. 상쾌하고 신선한 과일향"], ["Non-alcoholic\nchampagne", "틴텔링 템프라니요 로제 750ml / 스페인", "샴페인", 39000, "드라이 하면서도 강력한 베리와 바닐라, 붉은 과일의 풍미"], ["Non-alcoholic\nchampagne", "어메이징 아이렌 골드 750ml / 스페인", "샴페인", 39000, "상쾌한 감귤류(레몬), 잘 익은 사과와 포도의 풍미"], ["Beer", "병맥주 (330ml)", "", 5000, "하이네켄, 버드와이저, 산미구엘, 코로나 등"], ["Beer", "캔맥주 (330ml)", "", 4000, "하이네켄, 버드와이저, 산미구엘, 코로나 등"], ["Beer", "캔맥주 (500ml)", "", 5000, "하이네켄, 버드와이저, 산미구엘, 코로나 등"], ["Beer", "생맥주 20L (약 40잔)", "", 200000, "설치비 15만원 별도"], ["Rental", "와인잔 및 샴페인잔 렌탈", "1", 2500, ""], ["Rental", "아이스 버킷(小) + 집게 + 얼음", "1set", 10000, ""], ["Rental", "아이스 버킷(大) + 집게 + 얼음", "1set", 20000, "캐주얼 타입 투명 아이스 버킷"], ["Rental", "아이스 버킷(大) + 집게 + 얼음", "1set", 50000, "블랙 럭셔리 아이스 버킷"]];
  var INK = 'FF1B1A18', MUTE = 'FF6F6A62', LINE = 'FFD9D2C3', GOLD = 'FF8A6D36', TINT = 'FFF8F4EC', FAINT = 'FFB9B2A5';
  var CHAR = 'FF1A1917', CREAM = 'FFF3ECDF', GOLDL = 'FFC9A96A';   /* 상단 띠 · 표 머리 · 합계 띠: 검정 바탕에 골드·크림 글자 */
  var KO = '맑은 고딕', EN = 'Georgia', EMU = 9525;
  var COLS = { A: 1.4, B: 10, C: 38, D: 7.5, E: 10.5, F: 11.5, G: 1.4, H: 10, I: 27, J: 1.4 }, LET = 'ABCDEFGHIJ';
  function px(c) { return Math.floor(COLS[c] * 7 + 5); }
  function units(s) { var n = 0; s = String(s); for (var i = 0; i < s.length; i++) n += s.charCodeAt(i) >= 0x1100 ? 2 : 1; return n; }
  function nlines(s, cap) { if (!s) return 1; cap = Math.floor(cap * 0.9);   /* 글자가 커진 만큼 한 줄에 들어가는 글자 수를 줄여 계산 */ return String(s).split('\n').reduce(function (a, seg) { return a + Math.max(1, Math.ceil(units(seg) / cap)); }, 0); }
  var WD = ['일', '월', '화', '수', '목', '금', '토'];
  function dateKo(s) { var a = String(s).split('-').map(Number), d = new Date(a[0], a[1] - 1, a[2]); return a[0] + '. ' + a[1] + '. ' + a[2] + ' (' + WD[d.getDay()] + ')'; }
  function hh(h) { return h === 24 ? '24:00' : ('0' + (((h % 24) + 24) % 24)).slice(-2) + ':00'; }
  function comma(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function F(size, bold, color, name, italic) { size = size || 10; if (size < 16) size += 1; return { name: name || KO, size: size, bold: !!bold, italic: !!italic, color: { argb: color || INK } }; }
  function AL(h, v, wrap, shrink, indent) { var a = { horizontal: h || 'left', vertical: v || 'middle' }; if (wrap) a.wrapText = true; if (shrink) a.shrinkToFit = true; if (indent) a.indent = indent; return a; }
  function side(style, color) { return { style: style, color: { argb: color } }; }
  var hair = side('hair', LINE), thin = side('thin', LINE), dark = side('thin', INK), rule = side('medium', INK);
  function fillOf(c) { return { type: 'pattern', pattern: 'solid', fgColor: { argb: c } }; }
  function none(v) { return v === null || v === undefined; }

  /* data: 접수 데이터(견적 상태 + 계산 결과)
     getImage(name, w, h, opt) → Promise<base64 JPEG | null>   opt.mode: cover | contain | tile(사진 + 메뉴명) */
  /* ExcelJS는 모든 그림에 같은 creationId를 넣는다. 엑셀(특히 웹·모바일)은 이것을 같은 그림으로 보고 하나만 표시하므로
     그림마다 고유 번호로 바꾼다. 압축 파일 안의 빈 폴더 항목도 지운다(일부 뷰어 호환). */
  var XLQ_BASE = (function () { try { var c = document.currentScript && document.currentScript.src; return c ? c.replace(/[^\/]*$/, '') : ''; } catch (e) { return ''; } })();
  function loadJSZip() {
    if (window.JSZip) return Promise.resolve(window.JSZip);
    return new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = XLQ_BASE + 'jszip.min.js';
      s.onload = function () { window.JSZip ? ok(window.JSZip) : no(new Error('jszip')); }; s.onerror = no; document.head.appendChild(s);
    });
  }
  function fixZip(buf) {
    return fixZip0(buf).catch(function () { return buf; });
  }
  function fixZip0(buf) {
    return loadJSZip().then(function (JSZip) { return JSZip.loadAsync(buf); }).then(function (z) {
      Object.keys(z.files).forEach(function (n) { if (z.files[n].dir) delete z.files[n]; });
      var names = Object.keys(z.files).filter(function (n) { return /^xl\/drawings\/drawing\d+\.xml$/.test(n); });
      return Promise.all(names.map(function (n, di) {
        return z.file(n).async('string').then(function (x) {
          var k = 0;
          x = x.replace(/(creationId[^>]*\sid=")\{[0-9A-Fa-f-]+\}"/g, function (m, pre) {
            k++; var h = ('000000000000' + (di * 4096 + k).toString(16).toUpperCase()).slice(-12);
            return pre + '{0DE40000-0008-0000-0000-' + h + '}"';
          });
          z.file(n, x, { createFolders: false });
        });
      })).then(function () { Object.keys(z.files).forEach(function (n) { if (z.files[n].dir) delete z.files[n]; }); return z.generateAsync({ type: 'arraybuffer', compression: 'DEFLATE', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }); });
    });
  }
  function build(ExcelJS, data, getImage) {
    var S = data.state, C = data.check || {}, R = data.result, pkg = data.pkg, meta = R.meta || {}, PR = data.price || {}, lab = data.labels || {};
    var wb = new ExcelJS.Workbook(); wb.creator = 'DEHO STYLE'; wb.created = new Date(); wb.calcProperties.fullCalcOnLoad = true;
    var ws = wb.addWorksheet('견적서', { views: [{ showGridLines: false }] });
    LET.split('').forEach(function (c) { ws.getColumn(c).width = COLS[c]; });
    function put(ref, value, font, al, nf, fl) { var c = ws.getCell(ref); c.value = value; if (font) c.font = font; if (al) c.alignment = al; if (nf) c.numFmt = nf; if (fl) c.fill = fl; return c; }
    function fx(ref, formula, result, font, al, nf) { return put(ref, { formula: formula, result: result }, font, al, nf); }
    function H(r, pt) { ws.getRow(r).height = pt; }
    function box(a, b, r1, r2, sides) {
      for (var r = r1; r <= r2; r++) for (var i = LET.indexOf(a); i <= LET.indexOf(b); i++) { var c = ws.getCell(LET[i] + r), bd = Object.assign({}, c.border || {}); for (var k in sides) bd[k] = sides[k]; c.border = bd; }
    }
    function merge(a, r1, b, r2) { ws.mergeCells(a + r1 + ':' + b + (r2 || r1)); }
    var colX = {}, acc = 0; LET.split('').forEach(function (c) { colX[c] = acc; acc += px(c); });
    function anchor(x, row0, y) { var i = 0; while (i < LET.length - 1 && colX[LET[i + 1]] <= x) i++; return { nativeCol: i, nativeColOff: Math.round((x - colX[LET[i]]) * EMU), nativeRow: row0, nativeRowOff: Math.round((y || 0) * EMU) }; }
    var images = [];   /* {sheet, name, x, row0, y, w, h, opt} */

    /* ---------- 머리 ---------- */
    function band(r, a, b) { for (var k = LET.indexOf(a || 'B'); k <= LET.indexOf(b || 'I'); k++) ws.getCell(LET[k] + r).fill = fillOf(CHAR); }
    H(1, 5); H(2, 20); H(3, 36); H(4, 18); H(5, 8); band(2); band(3); band(4);
    merge('B', 2, 'F'); put('B2', 'D E H O   S T Y L E', F(10.5, true, GOLDL, EN), AL('left', 'bottom', false, false, 1));
    merge('H', 2, 'I'); put('H2', 'QUOTATION', F(9, false, GOLDL, EN), AL('right', 'bottom', false, false, 1));
    merge('B', 3, 'F'); put('B3', '케이터링 견적서', F(24, false, CREAM), AL('left', 'middle', false, false, 1));
    merge('H', 3, 'I'); put('H3', '작성일  ' + dateKo(S.today), F(9.5, false, CREAM), AL('right', 'middle', false, false, 1));
    merge('B', 4, 'F'); put('B4', 'Enterprise Catering & Event Directing', F(9, false, 'FFA49C8F', EN, true), AL('left', 'top', false, false, 1));

    /* ---------- 수신 · 발신 ---------- */
    H(6, 19);
    merge('B', 6, 'F'); put('B6', '수  신', F(9, true, GOLD), AL('left', 'bottom')); box('B', 'F', 6, 6, { bottom: thin });
    merge('H', 6, 'I'); put('H6', '발  신', F(9, true, GOLD), AL('left', 'bottom')); box('H', 'I', 6, 6, { bottom: thin });
    var days = parseInt(S.days, 10) || 1, endLab = (S.end <= S.start ? '익일 ' : '') + hh(S.end);
    var sched = dateKo(S.date) + ' ' + hh(S.start) + ' ~ ' + endLab + (days > 1 ? ' · ' + days + '일간' : '');
    var hasArr = !(none(C.arrive) || C.arrive === '');
    var setupTxt = hasArr ? hh(parseInt(C.arrive, 10)) + '부터 세팅 가능 (고객 확인)' : hh(S.start - data.setupHours) + ' 세팅 시작 예정 (행사 ' + data.setupHours + '시간 전)';
    var place = meta.distKnown ? [S.address || '', '과천 본사에서 주행거리 ' + Number(meta.kmRaw).toFixed(1) + 'km'].filter(Boolean).join(' · ') : ([(data.region || {}).label || '', S.address || ''].filter(Boolean).join(' · ') || '미입력');
    var cp = data.centerpiece, mood = [lab.moodColor, lab.moodStyle].filter(Boolean).join(' · ');
    var concept = [mood ? '테이블 ' + mood : '', cp ? '센터피스 ' + cp.name + (cp.id !== 'reco' ? ' 컨셉' : ' (담당 팀장 기획)') : '', S.customConcept ? '요청 컨셉: ' + (S.customText || '') : ''].filter(Boolean).join(' / ');
    var left = [['수신', S.name ? (S.company || '') + ' ' + S.name + ' 님' : (S.company || '')], ['연락처', S.tel || ''], ['이메일', S.email || ''], ['행사 일정', sched], ['세팅 시간', setupTxt], ['행사 성격', data.category.ko + ' 케이터링 (' + S.people + '명)'], ['행사 장소', place]];
    var right = [['발신', '주식회사 드호'], ['담당자', ''], ['전화', '02-3416-0069'], ['휴대 전화', '010-3111-0069'], ['팩스', '02-546-4415'], ['홈페이지', 'http://www.dehostyle.com'], ['전자 메일', 'deho@dehostyle.co.kr'], ['결제', C.pay || ''], ['현장 담당', '']];
    var i, rr;
    for (i = 0; i < 9; i++) {
      rr = 7 + i; H(rr, 17);
      if (i < left.length) { put('B' + rr, left[i][0], F(9, false, MUTE), AL()); merge('C', rr, 'F'); put('C' + rr, left[i][1], F(10, left[i][0] === '수신'), AL('left', 'middle', false, true)); box('B', 'F', rr, rr, { bottom: hair }); }
      var rc = put('I' + rr, right[i][1], F(10, right[i][0] === '발신'), AL('left', 'middle', false, true)); put('H' + rr, right[i][0], F(9, false, MUTE), AL());
      if (right[i][0] === '담당자' || right[i][0] === '현장 담당' || (right[i][0] === '결제' && !right[i][1])) rc.fill = fillOf(TINT);
      box('H', 'I', rr, rr, { bottom: hair });
    }
    /* 특이사항(14~15행) · 연출 컨셉(16~17행): 두 줄씩 */
    [['특이사항', S.request || '', 14, false], ['연출 컨셉', concept, 16, true]].forEach(function (x) {
      var a = x[2]; merge('B', a, 'B', a + 1); put('B' + a, x[0], F(9, false, MUTE), AL('left', 'top')); merge('C', a, 'F', a + 1); put('C' + a, x[1], F(10), AL('left', 'top', true), null, x[3] ? fillOf(TINT) : null);
      box('B', 'F', a + 1, a + 1, { bottom: hair }); var nl = nlines(x[1], 62); H(a, 17); H(a + 1, nl > 2 ? 17 + (nl - 2) * 15.5 : 17);
    });
    H(18, 6);

    /* ---------- 견적 · 메뉴 ---------- */
    var intro = { coffee: 'COFFEE FOOD 패키지는 베이킹위주의 다과 스타일 패키지로 모든 메뉴는 추가 커스터마이징 가능합니다.', finger: 'FINGER FOOD 패키지는 핑거푸드 위주의 패키지로 모든 메뉴는 추가 커스터마이징 가능합니다.',
      party: 'PARTY FOOD 패키지는 핑거푸드와 간단한 식사가 가능한 활용도 높은 패키지로 모든 메뉴는 추가 커스터마이징 가능합니다.', dinner: 'DINNER FOOD 패키지는 식사위주의 패키지로 모든 메뉴는 추가 커스터마이징 가능합니다.' }[pkg.cat] + ' (메뉴는 계절 및 행사성격에 따라 일부 변경될 수 있습니다.)';
    merge('B', 19, 'I'); put('B19', intro, F(9, false, MUTE), AL('left', 'middle', true)); H(19, nlines(intro, 124) * 14.5 + 3); H(20, 5);
    merge('B', 21, 'F'); put('B21', 'QUOTATION', F(9, true, GOLD, EN), AL('left', 'bottom')); merge('H', 21, 'I'); put('H21', 'MENU', F(9, true, GOLD, EN), AL('left', 'bottom')); H(21, 16);
    var hr = 22; H(hr, 21);
    [['B', '구분'], ['C', '내용'], ['D', '수량'], ['E', '공급 단가'], ['F', '공급 금액'], ['H', '구분'], ['I', '메뉴']].forEach(function (x) { put(x[0] + hr, x[1], F(9.5, true, CREAM), AL('center'), null, fillOf(CHAR)); });
    /* 머리글 아래 경계선을 머리글과 같은 색 실선으로 긋는다. 선이 없으면 엑셀은 아래 칸에 바탕색(구분 칸)이 있는 곳만 경계 1픽셀을
       아래 칸 색으로 칠해, 검정 띠의 아래쪽 끝이 칸마다 1픽셀씩 어긋나 보인다. */
    var hb = side('thin', CHAR); box('B', 'F', hr, hr, { bottom: hb }); box('H', 'I', hr, hr, { bottom: hb });

    /* 행: {g 구분, t 내용, k 종류(calc|pct|svc|consult|blank), q 수량, ul 단위, u 단가(숫자 또는 글자)} — 기존 양식의 항목 순서를 따른다 */
    var L = R.lines, used = {}, rows = [];
    function take(test) { var out = []; L.forEach(function (l, idx) { if (!used[idx] && test(l)) { used[idx] = 1; out.push(l); } }); return out; }
    function fromLine(g, l) {
      var noQty = none(l.qty), label = l.label + (l.detail && (noQty || l.detail.indexOf('×') < 0) ? ' (' + l.detail + ')' : '');
      if (l.amount === null) return { g: g, t: label, k: 'consult' };
      if (!noQty) return { g: g, t: label, k: 'calc', q: l.qty, ul: l.ul, u: l.unit };
      return { g: g, t: label, k: 'calc', q: 1, ul: '식', u: l.amount };
    }
    function slot(g, test, blankLabel, u, ul) { var ls = take(test); if (ls.length) ls.forEach(function (l) { rows.push(fromLine(g, l)); }); else rows.push({ g: g, t: blankLabel, k: 'blank', u: u, ul: ul || '' }); }
    var byLabel = function (s) { return function (l) { return l.label.indexOf(s) === 0; }; }, byGroup = function (g) { return function (l) { return l.group === g; }; };
    var pk = take(function (l) { return l.group === '기본' && !none(l.qty); })[0], fxl = take(function (l) { return l.group === '기본' && none(l.qty); })[0], FX = data.fixed;
    rows.push({ g: '기본', t: '케이터링 서비스 (' + pkg.name + ')', k: 'calc', q: pk.qty, ul: '명', u: pk.unit });
    slot('기본', byGroup('식기'), '1인 식기 및 커틀러리 (접시 2배 제공)', PR.dishSet, '명');
    rows.push({ g: '테이블 연출', t: '조명 or 캔들 스타일링', k: 'svc' });
    rows.push({ g: '테이블 연출', t: '센터피스 스타일링 (조화' + (cp ? ' · ' + cp.name + (cp.id !== 'reco' ? ' 컨셉' : '') : ' or 조형물') + ')', k: 'svc' });
    var brand = [(S.logoSign && S.logoSign !== 'none') ? lab.sign : '', S.logoPick ? '디저트 로고 픽' : ''].filter(Boolean);
    rows.push({ g: '테이블 연출', t: '로고 브랜딩 (' + (brand.length ? brand.join(' · ') : '깃발, 액자 등') + ')', k: 'svc' });
    take(function (l) { return l.group === '브랜딩' || l.group === '무드'; }).forEach(function (l) { rows.push(fromLine('테이블 연출', l)); });
    slot('옵션', byLabel('포토그래퍼 촬영'), '포토그래퍼 촬영 (셀렉 컷 리터칭)', PR.photo, '식');
    slot('옵션', byLabel('영상 촬영'), '영상 촬영 + 영상 편집 및 제작', PR.video, '식');
    slot('옵션', byGroup('센터피스'), '플라워 연출 (생화)', '300,000~', '식');
    slot('옵션', function (l) { return l.group === '상담' && l.label.indexOf('벌룬') >= 0; }, '벌룬 연출', '500,000~', '식');
    take(byGroup('상담')).forEach(function (l) { rows.push(fromLine('옵션', l)); });
    take(byGroup('옵션')).forEach(function (l) { rows.push(fromLine('옵션', l)); });
    if (fxl.amount === FX.setup + FX.ret + FX.env) rows.push({ g: '기타', t: '출장료 및 세팅료', k: 'calc', q: 1, ul: '회', u: FX.setup }, { g: '기타', t: '철수 및 회수', k: 'calc', q: 1, ul: '회', u: FX.ret });
    else rows.push({ g: '기타', t: '출장 · 세팅 · 철수 · 회수 (음식비의 10%)', k: 'pct' });
    slot('기타', function (l) { return l.label.indexOf('지역 추가 출장비') === 0 || l.label.indexOf('지방 출장') === 0; }, '서울 지역 외 추가 출장료', '거리별', '회');
    slot('기타', byLabel('렌탈 운임료'), '렌탈 운임료 (1톤 왕복)', PR.rentalFreight, '회');
    rows.push({ g: '기타', t: '렌탈 인력비', k: 'blank', u: PR.rentalLabor, ul: '회' });
    slot('기타', byLabel('케이터링 테이블'), '케이터링 테이블 렌탈 (1800×750)', PR.cateringTable, '개');
    take(byLabel('테이블보만 대여')).forEach(function (l) { rows.push(fromLine('기타', l)); });
    slot('기타', byLabel('시간 초과'), 'Overtime charge (3시간 초과 시)', PR.overtime, '시간');
    slot('기타', byLabel('서버'), 'Server (상주 인원 or 와인 서버)', PR.server, '명');
    slot('기타', byLabel('추가 세팅료'), '추가 세팅료 (2곳 이상 세팅 시)', '별도책정', '세트');
    slot('기타', byLabel('계단 운임'), '계단 운임료 (이동 동선상 계단 시)', '별도책정', '식');
    if (fxl.amount === FX.setup + FX.ret + FX.env) rows.push({ g: '기타', t: '환경부담금', k: 'calc', q: 1, ul: '식', u: FX.env });
    slot('기타', byLabel('클리닝피'), 'Cleaning fee (원탁 등 정리 비용)', PR.cleaning, '회');
    slot('기타', byLabel('야간 작업'), 'Night work charge (PM 9 ~ AM 9)', '별도책정', '시간');
    take(byGroup('렌탈')).forEach(function (l) { rows.push(fromLine('렌탈', l)); });
    var GM = { '장소': '기타', '시간': '기타', '서비스': '기타' };
    take(function () { return true; }).forEach(function (l) { rows.push(fromLine(GM[l.group] || l.group, l)); });   /* 어디에도 안 들어간 항목이 없도록 */

    var menu = [], menuImgs = [];
    pkg.menu.forEach(function (g) { g[1].forEach(function (it) { var mi = (data.menuImg || {})[it]; if (mi) menuImgs.push({ ko: it.replace(/\s*\(2종 중 택 1\)/, ''), en: mi[1] || '', file: mi[0] }); if (it.indexOf('택 1') >= 0 && lab.sandwich) it = lab.sandwich + ' (선택)'; menu.push([g[0].toUpperCase(), it]); }); });
    var n = Math.max(rows.length, menu.length), first = hr + 1, last = hr + n, pkRow = first, sum1 = 0;
    var rowH = n <= 24 ? 19.5 : (n >= 32 ? 16.5 : 19.5 - (n - 24) * 0.375);
    var NF = { '명': '#,##0"명"', '개': '#,##0"개"', '시간': '#,##0"시간"', '회': '#,##0"회"', '식': '#,##0"식"', '세트': '#,##0"세트"', '': '#,##0' };
    var foodAmt = pk.qty * pk.unit;
    for (i = 0; i < n; i++) {
      rr = first + i; H(rr, rowH);
      if (i < rows.length) {
        var w = rows[i], two = String(w.t).indexOf('\n') >= 0; put('C' + rr, w.t, F(10), AL('left', 'middle', two, !two, 1));
        if (two) H(rr, 33);
        if (w.k === 'calc') { put('D' + rr, w.q, F(10), AL('center'), NF[w.ul] || '#,##0'); put('E' + rr, w.u, F(10), AL('right'), '#,##0'); fx('F' + rr, 'D' + rr + '*E' + rr, w.q * w.u, F(10), AL('right'), '#,##0'); sum1 += w.q * w.u; }
        else if (w.k === 'pct') { var pv = Math.round(foodAmt * 0.1); put('D' + rr, 1, F(10), AL('center'), NF['식']); fx('E' + rr, 'ROUND(F' + pkRow + '*0.1,0)', pv, F(10), AL('right'), '#,##0'); fx('F' + rr, 'D' + rr + '*E' + rr, pv, F(10), AL('right'), '#,##0'); sum1 += pv; }
        else if (w.k === 'svc') put('F' + rr, 'SVC', F(9, false, GOLD), AL('right'));
        else if (w.k === 'consult') put('F' + rr, '상담 후 확정', F(9, false, MUTE), AL('right', 'middle', false, true));
        else {   /* 해당 없음: 수량·금액은 빈칸. 수량을 적으면 금액이 계산된다(단가가 숫자인 항목) */
          put('D' + rr, null, F(10), AL('center'), NF[w.ul] || '#,##0');
          if (typeof w.u === 'number') { put('E' + rr, w.u, F(10, false, FAINT), AL('right'), '#,##0'); fx('F' + rr, 'IF(D' + rr + '="","",D' + rr + '*E' + rr + ')', '', F(10), AL('right'), '#,##0'); }
          else put('E' + rr, w.u || null, F(9, false, FAINT), AL('right'));
        }
      }
      box('C', 'F', rr, rr, { bottom: hair });
    }
    function groups(col, labels) {
      var a = 0;
      while (a < labels.length) {
        var b = a; while (b + 1 < labels.length && labels[b + 1] === labels[a]) b++;
        if (b > a) merge(col, first + a, col, first + b);
        put(col + (first + a), labels[a], col === 'B' ? F(9, true) : F(8.5, true, GOLD, EN), AL('center', 'middle', true));
        for (var z0 = first + a; z0 <= first + b; z0++) ws.getCell(col + z0).fill = fillOf(TINT);
        if (col === 'B') box('B', 'F', first + b, first + b, { bottom: thin }); else box('H', 'I', first + b, first + b, { bottom: thin });
        a = b + 1;
      }
    }
    groups('B', rows.map(function (x) { return x.g; }));
    var mStart = [], mEnd = [], pos = 0, mm = menu.length;
    var spans = [];
    for (i = 0; i < mm; i++) spans.push(mm >= n ? 1 : Math.floor((i + 1) * n / mm) - Math.floor(i * n / mm));
    menu.forEach(function (m0, k) {   /* 이름이 긴 메뉴가 한 행에 걸리면, 이름이 짧고 행이 넉넉한 메뉴에서 한 행을 가져온다 */
      if (spans[k] !== 1 || units(m0[1]) <= 24) return; var d = -1;
      for (var z = 0; z < mm; z++) if (spans[z] >= 2 && units(menu[z][1]) <= 24 && (d < 0 || spans[z] > spans[d])) d = z;
      if (d >= 0) { spans[d]--; spans[k]++; }
    });
    for (i = 0; i < mm; i++) { mStart.push(first + pos); pos += spans[i]; mEnd.push(first + pos - 1); }
    for (i = 0; i < mm; i++) {
      if (mEnd[i] > mStart[i]) merge('I', mStart[i], 'I', mEnd[i]);
      var one = mEnd[i] === mStart[i];   /* 한 행짜리 칸은 줄바꿈 대신 한 줄에 맞춘다(글자가 잘리지 않게) */
      put('I' + mStart[i], menu[i][1], F(10.5), AL('left', 'middle', !one, one, 1)); box('I', 'I', mEnd[i], mEnd[i], { bottom: hair });
    }
    for (i = 0; i < mm;) {
      var j2 = i; while (j2 + 1 < mm && menu[j2 + 1][0] === menu[i][0]) j2++;
      if (mEnd[j2] > mStart[i]) merge('H', mStart[i], 'H', mEnd[j2]);
      put('H' + mStart[i], menu[i][0], F(9, true, GOLD, EN), AL('center', 'middle', true));
      for (var z1 = mStart[i]; z1 <= mEnd[j2]; z1++) ws.getCell('H' + z1).fill = fillOf(TINT);
      box('H', 'I', mEnd[j2], mEnd[j2], { bottom: thin }); i = j2 + 1;
    }
    box('B', 'F', last, last, { bottom: dark }); box('H', 'I', last, last, { bottom: dark });

    /* ---------- 합계 ---------- */
    var t = last + 1; H(t, 6); t++;
    var supplyV = sum1, subRow, dCell;
    if (days > 1) {
      merge('B', t, 'E'); put('B' + t, '1일 소계', F(10, false, MUTE), AL('right', 'middle', false, false, 1)); fx('F' + t, 'SUM(F' + first + ':F' + last + ')', sum1, F(10), AL('right'), '#,##0'); H(t, 19.5); subRow = t; t++;
      merge('B', t, 'D'); put('B' + t, '행사 일수 (모든 항목을 일수만큼 계산, 상담 후 조정 가능)', F(9, false, MUTE), AL('right', 'middle', false, true, 1)); put('E' + t, days, F(10), AL('right'), '#,##0"일"'); dCell = 'E' + t; H(t, 19.5); t++;
      supplyV = sum1 * days;
    }
    var vatV = Math.round(supplyV * 0.1);
    merge('B', t, 'E'); put('B' + t, '공급금액', F(10, true), AL('right', 'middle', false, false, 1));
    fx('F' + t, days > 1 ? 'F' + subRow + '*' + dCell : 'SUM(F' + first + ':F' + last + ')', supplyV, F(10.5, true), AL('right'), '#,##0'); H(t, 20); var supply = t; t++;
    merge('B', t, 'E'); put('B' + t, '부가세 (10%)', F(10, false, MUTE), AL('right', 'middle', false, false, 1)); fx('F' + t, 'ROUND(F' + supply + '*0.1,0)', vatV, F(10, false, MUTE), AL('right'), '#,##0'); H(t, 20); var vat = t; t++;
    band(t, 'B', 'F'); merge('B', t, 'D'); put('B' + t, '합계 금액 (VAT 포함)', F(10.5, true, CREAM), AL('right', 'middle', false, false, 1), null, fillOf(CHAR));
    merge('E', t, 'F'); fx('E' + t, 'F' + supply + '+F' + vat, supplyV + vatV, F(15, true, GOLDL), AL('right', 'middle', false, false, 1), '#,##0"원"').fill = fillOf(CHAR); H(t, 29); var total = t;
    box('B', 'F', supply, supply, { bottom: hair });
    merge('H', supply, 'I'); put('H' + supply, '주식회사 드호', F(10.5, true), AL());
    merge('H', vat, 'I'); put('H' + vat, '대표이사 이희진  (인)', F(9.5), AL());
    merge('H', total, 'I'); put('H' + total, '사업자등록번호 674-81-03258\n경기도 과천시 양지마을1로 38, 1층', F(8.5, false, MUTE), AL('left', 'middle', true));
    var note = ['빈칸 항목은 해당 시 별도 비용이 발생합니다.']; if (rows.some(function (x) { return x.k === 'consult'; })) note.push('상담 후 확정 항목은 합계에 포함되지 않았습니다.'); note.push('SVC는 드호가 기본으로 제공하는 서비스 항목입니다.');
    t++; merge('B', t, 'I'); put('B' + t, note.join(' '), F(8.5, false, MUTE), AL('left', 'middle', false, true)); H(t, 16);
    var page1End = t, AVAIL = 922, sumH = 0, red = 0, r0;
    for (r0 = 1; r0 <= page1End; r0++) sumH += ws.getRow(r0).height || 15;
    if (sumH > AVAIL) {
      var single = function (h) { return h <= 20 ? Math.max(0, h - 15.5) : 0; };   /* 두 줄짜리 행은 줄이지 않는다 */
      for (r0 = first; r0 <= last; r0++) red += single(ws.getRow(r0).height);
      var kf = Math.min(1, (sumH - AVAIL) / Math.max(red, 1));
      for (r0 = first; r0 <= last; r0++) { var h0 = ws.getRow(r0).height; ws.getRow(r0).height = Math.round((h0 - single(h0) * kf) * 100) / 100; }
    }
    var sumAfter = 0; for (r0 = 1; r0 <= page1End; r0++) sumAfter += ws.getRow(r0).height || 15;
    ws.getRow(page1End).addPageBreak();
    function section(r, en, ko) { band(r); merge('B', r, 'I'); put('B' + r, { richText: [{ text: en, font: F(9.5, true, GOLDL, EN) }, { text: '    ' + ko, font: F(9.5, false, CREAM) }] }, null, AL('left', 'middle', false, false, 1), null, fillOf(CHAR)); H(r, 22); return r + 1; }

    /* ---------- 메뉴 이미지: 사진 아래에 메뉴명(한글 · 영문) ---------- */
    var ROW_PT = 16.5, ROW_PX = 22;
    if (menuImgs.length) {
      t++; H(t, 10); t++; t = section(t, 'MENU IMAGE', pkg.name + ' 메뉴 이미지'); H(t, 8); t++;
      var TW = 158, PH = 118, TH = 166, GX = 15, GY = 10, per = 5, nrow = Math.ceil(menuImgs.length / per), tot = nrow * (TH + GY), base0 = t - 1;
      for (i = 0; i < Math.ceil(tot / ROW_PX); i++) H(t + i, ROW_PT);
      menuImgs.forEach(function (mi, k) { var x = colX.B + (k % per) * (TW + GX), y = Math.floor(k / per) * (TH + GY); images.push({ ws: ws, name: mi.file + '.webp', x: x, row0: base0 + Math.floor(y / ROW_PX), y: y % ROW_PX, w: TW, h: TH, opt: { mode: 'tile', ko: mi.ko, en: mi.en, photoH: PH } }); });
      t += Math.ceil(tot / ROW_PX);
      merge('B', t, 'I'); put('B' + t, '사진은 메뉴 안내서의 예시 이미지이며, 메뉴는 계절 및 행사 성격에 따라 일부 변경될 수 있습니다.', F(8.5, false, MUTE), AL()); H(t, 18);
      ws.getRow(t).addPageBreak();
    }

    /* ---------- 참고 이미지 · 장소 사진 · 로고 · 사업자등록증 ---------- */
    t++; H(t, 10); t++; t = section(t, 'REFERENCE', '참고 이미지 · 장소 사진 · 로고 · 사업자등록증'); H(t, 8); t++;
    var FR = [['B', 'C'], ['D', 'F'], ['G', 'I']], IMG_ROWS = 12, fh = Math.floor(IMG_ROWS * ROW_PT * 96 / 72);
    function frameW(a, b) { var s = 0; for (var k = LET.indexOf(a); k <= LET.indexOf(b); k++) s += px(LET[k]); return s; }
    var base = function (p) { return p ? String(p).split('/').pop() : null; }, fm = data.flowerMain;
    var ref = cp && cp.img ? ['참고 이미지', '센터피스 · ' + cp.name + (cp.id !== 'reco' ? ' 컨셉' : ''), base(cp.img)] : (fm && fm.img ? ['참고 이미지', '플라워 · ' + fm.name, base(fm.img)] : ['참고 이미지', '센터피스 등 연출 참고 이미지를 넣습니다', null]);
    var bands = [[[ref[0], ref[1], ref[2], 'cover'], ['장소 사진 1', '', '@photo0', 'cover'], ['장소 사진 2', '', '@photo1', 'cover']], [['로고', '', '@logo', 'contain'], ['사업자등록증', '', '@biz', 'contain']]];
    bands.forEach(function (slots) {
      var top = t; for (var k2 = 0; k2 < IMG_ROWS; k2++) H(top + k2, ROW_PT);
      var cap = top + IMG_ROWS; H(cap, 31);
      slots.forEach(function (sl, fi) {
        var a = FR[fi][0], b = FR[fi][1];
        merge(a, top, b, top + IMG_ROWS - 1); put(a + top, '이미지 자리', F(9, false, FAINT), AL('center'));
        for (var r2 = top; r2 < top + IMG_ROWS; r2++) for (var c2 = LET.indexOf(a); c2 <= LET.indexOf(b); c2++) ws.getCell(LET[c2] + r2).fill = fillOf(TINT);
        box(a, a, top, cap, { left: thin }); box(b, b, top, cap, { right: thin }); box(a, b, top, top, { top: thin }); box(a, b, cap, cap, { bottom: thin });
        merge(a, cap, b, cap); put(a + cap, sl[0] + (sl[1] ? '\n' + sl[1] : ''), F(9), AL('center', 'middle', true));
        if (sl[2]) images.push({ ws: ws, name: sl[2], x: colX[a] + 6, row0: top - 1, y: 6, w: frameW(a, b) - 12, h: fh - 12, opt: { mode: sl[3] }, clear: a + top });
      });
      t = cap + 1; H(t, 8); t++;
    });

    /* ---------- 체크사항 ---------- */
    t = section(t, 'CHECK LIST', '체크사항');
    var files = C.files || {}, age = (C.age || []).join(', ');
    var table = C.table ? C.table + (C.cloth ? ' · ' + C.cloth : '') : '', cook = C.cook ? C.cook + (C.cookMemo ? ' · ' + C.cookMemo : '') : '';
    var chk = [['주차 위치', C.parking || ''], ['연령 및 성별', [age, C.gender || ''].filter(Boolean).join(' / ')], ['정수기 유무', C.water || ''], ['케이터링 테이블 유무', table]];
    if ((meta.rentColors || []).length) chk.push(['렌탈 품목 컬러', meta.rentColors.join(' / ')]);
    chk.push(['조리 장소 및 조리 테이블 유무', cook], ['화기 사용', C.fire || ''], ['전기 (최소 2,000W)', C.power || ''], ['도착 예상시간 (세팅 시간)', setupTxt], ['장소 사진 체크', files.photos ? files.photos + '장 접수' : ''], ['로고 파일', files.logo || ''], ['고객 요청 및 특이사항', [S.request || '', C.memo || ''].filter(Boolean).join(' / ')]);
    chk.forEach(function (x) {
      merge('B', t, 'C'); put('B' + t, x[0], F(9, false, MUTE), AL('left', 'middle', false, false, 1)); merge('D', t, 'I'); put('D' + t, x[1], F(10), AL('left', 'middle', true));
      box('B', 'I', t, t, { bottom: hair }); H(t, Math.max(19.5, nlines(x[1], 80) * 16.5 + 3)); t++;
    });
    H(t, 8); t++;

    /* ---------- 안내 (글자를 키워 읽기 쉽게) ---------- */
    function bullets(txt) {
      var out = [];
      String(txt).split('\n').forEach(function (ln) { var s = ln.trim(); if (!s) return; if (s.charAt(0) === '*') out.push(s.replace(/^\*+/, '').trim()); else if (out.length) out[out.length - 1] += ' ' + s; else out.push(s); });
      return out.map(function (b) { return '· ' + b; }).join('\n');
    }
    ws.getRow(t - 1).addPageBreak(); H(t, 10); t++;
    t = section(t, 'SERVICE & NOTICE', '반드시 확인하시어 착오 없으시기 바랍니다.');
    merge('B', t, 'I'); put('B' + t, NOTICE.lead, F(9.5), AL('left', 'middle', true, false, 1)); H(t, nlines(NOTICE.lead, 118) * 14.8 + 8); t++;
    NOTICE.items.forEach(function (it) {
      var txt = bullets(it[1]);
      merge('B', t, 'C'); put('B' + t, it[0], F(9.5, true, GOLD), AL('left', 'top', true, false, 1)); merge('D', t, 'I'); put('D' + t, txt, F(9.5), AL('left', 'top', true));
      box('B', 'I', t, t, { top: hair }); H(t, nlines(txt, 92) * 14.8 + 8); t++;
    });
    box('B', 'I', t - 1, t - 1, { bottom: dark });
    var lastRow = t - 1;
    ws.pageSetup = { paperSize: 9, orientation: 'portrait', fitToPage: true, fitToWidth: 1, fitToHeight: 0, horizontalCentered: true, printArea: 'A1:J' + lastRow, margins: { left: 0.35, right: 0.35, top: 0.45, bottom: 0.5, header: 0.3, footer: 0.3 } };
    ws.headerFooter.oddFooter = '&C&8DEHO STYLE  ·  02-3416-0069  ·  deho@dehostyle.co.kr  ·  &P / &N';

    /* ---------- 렌탈안내 · 주류안내 (기존 양식의 안내 시트) ---------- */
    function guide(name, title, lead, heads, widths, list, foot, mk) {
      var g = wb.addWorksheet(name, { views: [{ showGridLines: false }] }); g.getColumn(1).width = 2; widths.forEach(function (w0, k) { g.getColumn(k + 2).width = w0; });
      var endC = String.fromCharCode(65 + widths.length), r = 2, c;
      for (var k = 1; k <= widths.length; k++) { g.getCell(2, k + 1).fill = fillOf(CHAR); g.getCell(3, k + 1).fill = fillOf(CHAR); }
      g.mergeCells('B2:' + endC + '2'); c = g.getCell('B2'); c.value = 'D E H O   S T Y L E'; c.font = F(10, true, GOLDL, EN); c.alignment = AL('left', 'bottom', false, false, 1); g.getRow(2).height = 22; r = 3;
      g.mergeCells('B3:' + endC + '3'); c = g.getCell('B3'); c.value = title; c.font = F(18, false, CREAM); c.alignment = AL('left', 'middle', false, false, 1); g.getRow(3).height = 36;
      r = 5; g.mergeCells('B5:' + endC + '5'); c = g.getCell('B5'); c.value = lead; c.font = F(9.5, false, MUTE); c.alignment = AL('left', 'middle', true); g.getRow(5).height = nlines(lead, 110) * 15.3 + 6; r = 7;
      heads.forEach(function (h0, k) { var x = g.getCell(r, k + 2); x.value = h0; x.font = F(9.5, true, CREAM); x.alignment = AL('center'); x.fill = fillOf(CHAR); }); g.getRow(r).height = 21; r++;
      list.forEach(function (row0) { var cells = mk(row0), hmax = 19.5; cells.forEach(function (cv, k) { var x = g.getCell(r, k + 2); x.value = cv.v; x.font = cv.f || F(10); x.alignment = cv.a || AL('left', 'middle', true, false, 1); if (cv.nf) x.numFmt = cv.nf; x.border = { bottom: hair }; if (cv.cap) hmax = Math.max(hmax, nlines(cv.v, cv.cap) * 15.8 + 5); }); g.getRow(r).height = hmax; r++; });
      for (k = 1; k <= widths.length; k++) { var bb = Object.assign({}, g.getCell(r - 1, k + 1).border); bb.bottom = dark; g.getCell(r - 1, k + 1).border = bb; }
      r++; g.mergeCells('B' + r + ':' + endC + r); c = g.getCell('B' + r); c.value = foot; c.font = F(9.5, false, MUTE); c.alignment = AL('left', 'top', true); g.getRow(r).height = nlines(foot, 110) * 15.8 + 6;
      g.pageSetup = { paperSize: 9, orientation: 'portrait', fitToPage: true, fitToWidth: 1, fitToHeight: 0, horizontalCentered: true, margins: { left: 0.4, right: 0.4, top: 0.5, bottom: 0.5, header: 0.3, footer: 0.3 } };
      /* 같은 구분이 이어지면 첫 칸을 합친다 */
      if (name === '주류안내') { var a0 = 8; while (a0 < r - 1) { var b0 = a0; while (b0 + 1 < r - 1 && g.getCell(b0 + 1, 2).value === g.getCell(a0, 2).value) b0++; if (b0 > a0) { for (var z = a0 + 1; z <= b0; z++) g.getCell(z, 2).value = null; g.mergeCells(a0, 2, b0, 2); } a0 = b0 + 1; } }
    }
    var money = function (v) { return typeof v === 'number' ? { v: v, a: AL('right'), nf: '#,##0' } : { v: v, a: AL('right'), f: F(10, false, MUTE) }; };
    guide('렌탈안내', '렌탈 안내', '아래 물품 및 장비 이외의 행사에 필요한 모든 물품이 렌탈 가능합니다. (렌탈은 렌탈팀이 별도로 배송하기 때문에 별도의 운임비가 발생합니다.)', ['내용', '공급 단가', '비고'], [46, 16, 52], RENT,
      '운송료: 서울 지역 기준 왕복 200,000원 / 경기 및 지방의 경우 거리별로 상이. 용역료 별도 발생 가능. (Tax 10% will be add)', function (x) { return [{ v: x[0] }, money(x[1]), { v: x[2], f: F(9.5, false, MUTE), cap: 58 }]; });
    guide('주류안내', '주류 안내', '드호스타일의 와인 및 샴페인은 정기적인 테스트를 통해 검증받은 상품들로 추천드립니다.', ['항목', '제품명', '타입', '공급 단가', '상세설명'], [16, 38, 12, 13, 62], LIQ,
      '견적서 이외의 특정 브랜드 및 기타 주류는 상담 후 주문 가능합니다. (Tax 10% will be add)', function (x) { return [{ v: x[0], f: F(9, true, GOLD, EN), a: AL('center', 'middle', true) }, { v: x[1], cap: 42 }, { v: x[2], a: AL('center') }, money(x[3]), { v: x[4], f: F(9.5, false, MUTE), cap: 68 }]; });

    /* ---------- 담당자 확인 시트 (고객 발송 전 삭제) ---------- */
    var w2 = wb.addWorksheet('담당자 확인', { views: [{ showGridLines: false }] });
    w2.getColumn('A').width = 2; w2.getColumn('B').width = 16; w2.getColumn('C').width = 96;
    function p2(r, b, c, fb, fc) {
      var x = w2.getCell('B' + r); x.value = b; x.font = fb || F(10); x.alignment = AL('left', 'top', true);
      if (!none(c)) { var y = w2.getCell('C' + r); y.value = c; y.font = fc || F(10); y.alignment = AL('left', 'top', true); w2.getRow(r).height = Math.max(18, nlines(c, 104) * 16.5 + 3); }
    }
    function head2(r, title) { w2.mergeCells('B' + r + ':C' + r); var x = w2.getCell('B' + r); x.value = title; x.font = F(10, true, CREAM); x.alignment = AL('left', 'middle', false, false, 1); x.fill = fillOf(CHAR); w2.getCell('C' + r).fill = fillOf(CHAR); w2.getRow(r).height = 22; }
    var q = 2; p2(q, '담당자 확인', '고객에게 보내기 전에 확인할 내용입니다. 이 시트는 드호 내부용이므로 고객 발송 전에 삭제하세요.', F(14, true, CREAM), F(9.5, false, CREAM)); w2.getRow(q).height = 30;
    w2.getCell('B' + q).fill = fillOf(CHAR); w2.getCell('C' + q).fill = fillOf(CHAR); w2.getCell('B' + q).alignment = AL('left', 'middle'); w2.getCell('C' + q).alignment = AL('left', 'middle', true); q += 2;
    p2(q, '접수 요약', (S.company || '') + ' · ' + pkg.name + ' ' + S.people + '명 · ' + sched + ' · ' + place, F(9, true, GOLD)); q++;
    p2(q, '프로그램 계산값', '공급금액 ' + comma(R.supply) + '원 · 부가세 ' + comma(R.vat) + '원 · 합계 ' + comma(R.total) + '원 (견적서 시트의 수식 합계와 같아야 합니다)', F(9, true, GOLD)); q += 2;
    [['상담이 필요한 항목', R.consult, '금액을 따로 정해야 하는 항목이 없습니다.'], ['다시 확인할 항목', R.recheck, '추가로 확인할 항목이 없습니다.']].forEach(function (g) {
      head2(q, g[0] + ' (' + g[1].length + '건)'); q++; (g[1].length ? g[1] : [g[2]]).forEach(function (it) { p2(q, '', it); q++; }); q++;
    });
    head2(q, '작성 안내'); q++;
    ['견적 표에는 기존 양식의 항목이 모두 들어 있습니다. 해당하지 않는 항목은 수량과 금액이 빈칸이며, 수량(D열)을 적으면 금액(F열)과 합계가 자동으로 계산됩니다. 단가가 "별도책정"·"거리별"인 항목은 단가(E열)에 금액을 적고 F열에 =D*E 수식을 넣으세요.',
      '직접 고치는 칸: 수량(D열), 공급 단가(E열), 담당자·결제·현장 담당·연출 컨셉(연한 색 칸). 공급 금액(F열)과 합계는 수식입니다.',
      '행을 추가할 때는 견적 표 안쪽 행을 복사해 넣으면 합계 범위에 포함됩니다. "상담 후 확정" 항목은 금액이 정해지면 수량과 단가를 입력하고 F열에 =D*E 수식을 넣으세요.',
      '참고 이미지 · 장소 사진 · 로고 · 사업자등록증은 해당 칸에 넣습니다. 고객이 체크사항에서 이미지 파일을 올린 경우에는 자동으로 들어갑니다.',
      '세팅 시간은 고객이 체크사항에 적은 도착 가능 시간 기준입니다. 실제 세팅 시작 시간으로 고쳐 주세요.',
      '직인은 자동으로 들어가지 않습니다. 발송 전에 견적서의 "(인)" 자리에 직인 이미지를 넣어 주세요. 계약서는 결제 화면(Step 2)에서 고객이 양식을 내려받습니다.'].forEach(function (it) { p2(q, '', it); q++; });
    w2.pageSetup = { paperSize: 9, orientation: 'portrait', fitToPage: true, fitToWidth: 1, fitToHeight: 0 };

    var info = { sumH: Math.round(sumH), sumAfter: Math.round(sumAfter), first: first, last: last, rows: rows.length, supply: 'F' + supply, vat: 'F' + vat, total: 'E' + total, lastRow: lastRow, page1End: page1End, calc: { supply: supplyV, vat: vatV, total: supplyV + vatV }, expect: { supply: R.supply, vat: R.vat, total: R.total } };
    var rawWrite = wb.xlsx.writeBuffer.bind(wb.xlsx);
    wb.xlsx.writeBuffer = function (opt) { return rawWrite(opt).then(fixZip); };
    return Promise.all(images.map(function (im) {
      return Promise.resolve(getImage ? getImage(im.name, im.w * 2, im.h * 2, im.opt) : null).then(function (b64) {
        if (!b64) return; var id = wb.addImage({ base64: b64, extension: 'jpeg' });
        im.ws.addImage(id, { tl: im.nat || anchor(im.x, im.row0, im.y), ext: { width: im.w, height: im.h }, editAs: 'oneCell' });
        if (im.clear) im.ws.getCell(im.clear).value = null;
      }, function () {});
    })).then(function () { return { workbook: wb, info: info }; });
  }
  root.DEHO_XL = { build: build };
})(typeof window !== 'undefined' ? window : globalThis);
