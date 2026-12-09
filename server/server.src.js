/* ============================================================
   드호 케이터링 통합 견적 — 접수 서버 (메일 전용)
   Google Apps Script 웹 앱. 고객이 제출하면 고객과 드호에 메일을 보냅니다.
   저장소(시트)는 쓰지 않습니다. 드호 메일함에 들어온 메일이 접수 기록입니다.
   금액은 화면에서 받은 값을 쓰지 않고, 이 서버가 같은 단가표로 다시 계산합니다.
   ============================================================ */
var CFG = {
  SITES: [/*__SITES__*/],                 // 프로그램을 올린 주소(끝에 /). 첫 번째가 기본 주소
  STAFF_MAIL: 'deho@dehostyle.co.kr',     // 드호가 접수 메일을 받는 주소
  SENDER_NAME: '드호스타일 DEHO STYLE',   // 고객에게 보이는 보내는 사람 이름
  REPLY_TO: 'deho@dehostyle.co.kr',       // 고객이 답장하면 가는 주소
  TZ: 'Asia/Seoul',
  CUSTOMER_MAILS_PER_DAY: 40,             // 하루에 보내는 고객 메일 상한 (자동 프로그램 악용 방지)
  PER_ADDRESS_PER_DAY: 3,                 // 같은 주소로 하루에 보내는 상한
  MAX_BODY_MB: 34, MAX_FILES: 14, MAX_FILE_MB: 10, MAX_ATTACH_MB: 18
};
var SERVER_VER = '2026.12.09';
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
  var links = base ? { proposal: base + '#p.' + data, staff: base + '#s.' + data, pay: base + '#step2', check: base + '#step3' } : null;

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
