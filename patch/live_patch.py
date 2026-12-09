# -*- coding: utf-8 -*-
# 2026-12-09: 운영 연결 — 접수 서버로 실제 전송(메일 전용), 제안서·담당자 화면 링크, 결제·체크 고정 링크
# 접수 서버 주소(endpoint)가 없으면 지금까지처럼 시안(전송 없음)으로 동작한다.

CSS = r"""
<style id="live-css">
html:not(.live) .live-only{display:none!important}
html.live .demo-only{display:none!important}
html.live #result .tabs{display:none}
.idbox{margin:4px 0 16px;padding:18px 20px 20px;border:1px solid var(--line-2);background:var(--panel)}
.idbox>b{display:block;font-weight:500;font-size:14.5px;margin-bottom:14px}
.idbox>b small{font-weight:400;color:var(--mute);margin-left:8px;font-size:12.5px}
.sent{margin:0 0 20px;padding:14px 18px;border:1px solid var(--gold);background:var(--gold-soft);color:var(--cream);font-size:14.5px;line-height:1.6}
.lk{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:12px 0;border-bottom:1px solid var(--line)}
.lk small{display:block;color:var(--mute);font-size:12px;margin-bottom:2px}
.lk b{font-weight:400;font-size:13.5px;word-break:break-all}
html.doc #form>*:not(#result),html.doc .side,html.doc .bar,html.doc .views,html.doc #result .tabs{display:none!important}
html.doc .wrap{display:block;max-width:900px;min-height:0}
html.doc .wz{padding-top:30px}
html.doc .hero-in{padding-bottom:30px}
html.doc .hero h1{font-size:clamp(26px,4vw,40px)}
</style>
"""

HEAD_JS = """<script>window.DEHO_CFG={endpoint:"/*__ENDPOINT__*/"};(function(){var h=document.documentElement,c=window.DEHO_CFG;if(c.endpoint&&!(window.claude&&typeof window.claude.use==='function'))h.className+=' live';if(/^#[ps]\\.[A-Za-z0-9_-]{20,}$/.test(location.hash))h.className+=' doc';})();</script>
"""

JS_TOP = r"""
/* 운영 모드: 접수 서버 주소가 있으면 실제로 전송한다. 클로드 화면 안의 시안은 항상 전송 없이 동작한다. */
var CFGX = window.DEHO_CFG || {}, INFRAME = !!(window.claude && typeof window.claude.use === 'function'), LIVE = !!CFGX.endpoint && !INFRAME;
var SITE = location.href.split('#')[0].split('?')[0].replace(/[^\/]*$/, ''), SUB = null, DOC = null, DOCBAD = false, BUSY = false;
var ID = { company: '', name: '', tel: '', date: '' }, FILES = { photos: [], cook: [], biz: [], logo: [] }, MAXF = 10 * 1024 * 1024, MAXALL = 17 * 1024 * 1024;
document.documentElement.classList.toggle('live', LIVE);
"""

JS_STATE = r"""
/* 링크(# 뒤)에 담긴 접수 내용 읽기: 제안서 보기(#p.) · 담당자 화면(#s.) — 서버에는 저장하지 않는다 */
function unpack(d){
  try {
    var b = d.replace(/-/g, '+').replace(/_/g, '/'); while (b.length % 4) b += '=';
    var bin = atob(b), u8 = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    var o = JSON.parse(new TextDecoder('utf-8').decode(u8));
    return (o && typeof o === 'object' && !Array.isArray(o)) ? o : null;
  } catch (e) { return null; }
}
function flatObj(v){ var o = {}; Object.keys(v).slice(0, 40).forEach(function(k){ var x = v[k], t = typeof x; if (t === 'string' || t === 'boolean' || (t === 'number' && isFinite(x))) o[k] = t === 'string' ? x.slice(0, 60) : x; }); return o; }
function applyPacked(o){
  var Z = {};
  Object.keys(S).forEach(function(k){ var v = S[k]; Z[k] = (v && typeof v === 'object') ? {} : typeof v === 'number' ? 0 : typeof v === 'boolean' ? false : ''; });
  Object.keys(o).forEach(function(k){
    var v = o[k], t = typeof v;
    if (k === 'x' || k === 'today' || k === 'agree') return;
    if (k === 'rc' || k === 'rcx' || (k in Z && typeof Z[k] === 'object')) { if (v && t === 'object' && !Array.isArray(v)) Z[k] = flatObj(v); return; }
    if (k === 'km') { if (t === 'number' && isFinite(v) && v >= 0) Z.km = v; return; }
    if (k === 'region') { if (t === 'string') Z.region = v.slice(0, 20); return; }
    if (k in Z && t === typeof Z[k] && (t !== 'number' || isFinite(v))) Z[k] = t === 'string' ? v.slice(0, 700) : v;
  });
  Object.keys(S).forEach(function(k){ delete S[k]; });
  Object.keys(Z).forEach(function(k){ S[k] = Z[k]; });
  S.agree = true;
}
if (LIVE) { S.people = 0; S.date = ''; S.address = ''; }
(function(){
  var m = /^#([ps])\.([A-Za-z0-9_-]{20,8000})$/.exec(location.hash); if (!m) return;
  var o = unpack(m[2]);
  if (!o || !D.find(P.packages, o.pkg) || !(o.people > 0) || !/^\d{4}-\d{2}-\d{2}$/.test(o.date || '')) { DOCBAD = true; return; }
  applyPacked(o);
  var x = (o.x && typeof o.x === 'object') ? o.x : {};
  DOC = { kind: m[1], no: typeof x.n === 'string' ? x.n.slice(0, 24) : '', date: /^\d{4}-\d{2}-\d{2}$/.test(x.d || '') ? x.d : TODAY, total: (typeof x.t === 'number' && isFinite(x.t)) ? x.t : null };
  S.today = DOC.date; SUB = { no: DOC.no, date: DOC.date };
})();
document.documentElement.classList.toggle('doc', !!DOC);
"""

JS_NET = r"""
/* ---------- 접수 서버로 보내기 ---------- */
function api(payload){
  var ctl = window.AbortController ? new AbortController() : null, timer = setTimeout(function(){ if (ctl) ctl.abort(); }, 120000);
  return fetch(CFGX.endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload), redirect: 'follow', signal: ctl ? ctl.signal : undefined })
    .then(function(res){ if (!res.ok) throw { code: 'network' }; return res.json(); })
    .then(function(j){ clearTimeout(timer); if (!j || j.ok !== true) throw { code: (j && j.error) || 'server' }; return j; },
          function(e){ clearTimeout(timer); throw { code: (e && e.code) || 'network' }; });
}
function apiMsg(e){
  var c = e && e.code, call = ' 계속 안 되면 02-3416-0069 또는 deho@dehostyle.co.kr로 연락해 주세요.';
  if (c === 'required' || c === 'agree') return '입력하신 내용을 다시 확인해 주세요. 기업명, 연락처, 행사일, 인원은 꼭 필요합니다.';
  if (c === 'too_large' || c === 'files') return '첨부 파일이 너무 큽니다. 사진 수를 줄여 다시 보내시거나 파일을 메일(deho@dehostyle.co.kr)로 보내 주세요.';
  if (c === 'quota') return '지금은 자동 접수가 어렵습니다. 02-3416-0069 또는 deho@dehostyle.co.kr로 연락해 주시면 바로 도와드리겠습니다.';
  if (c === 'network') return '전송되지 않았습니다. 인터넷 연결을 확인하고 다시 눌러 주세요.' + call;
  return '전송되지 않았습니다. 잠시 후 다시 눌러 주세요.' + call;
}
function skippedMsg(j){ return (j && j.skipped && j.skipped.length) ? ' 다만 일부 파일은 첨부되지 않았습니다(' + j.skipped.join(', ') + '). 메일(deho@dehostyle.co.kr)로 보내 주세요.' : ''; }
/* 사진은 긴 변 2,400px JPEG로 줄여 보낸다 (로고 파일은 원본 그대로) */
function shrinkImage(f){
  if (!/^image\/(jpeg|png|webp)$/.test(f.type) || f.size < 900 * 1024) return Promise.resolve(f);
  return new Promise(function(res){
    var url = URL.createObjectURL(f), im = new Image();
    im.onload = function(){
      try {
        var s = Math.min(1, 2400 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(im.naturalWidth * s)); c.height = Math.max(1, Math.round(im.naturalHeight * s));
        var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
        c.toBlob(function(b){ URL.revokeObjectURL(url); res((b && b.size < f.size) ? { blob: b, name: f.name.replace(/\.[A-Za-z0-9]+$/, '') + '.jpg', type: 'image/jpeg' } : f); }, 'image/jpeg', 0.85);
      } catch (e) { URL.revokeObjectURL(url); res(f); }
    };
    im.onerror = function(){ URL.revokeObjectURL(url); res(f); };
    im.src = url;
  });
}
function toB64(blob){ return new Promise(function(res, rej){ var fr = new FileReader(); fr.onload = function(){ res(String(fr.result).split(',')[1] || ''); }; fr.onerror = function(){ rej({ code: 'files' }); }; fr.readAsDataURL(blob); }); }
function readFiles(kinds){
  var jobs = [];
  kinds.forEach(function(k){ (FILES[k] || []).forEach(function(f){
    jobs.push((k === 'logo' ? Promise.resolve(f) : shrinkImage(f)).then(function(x){ var blob = x.blob || x; return toB64(blob).then(function(b64){ return { k: k, name: x.name, type: x.type || 'application/octet-stream', b64: b64, size: blob.size }; }); }));
  }); });
  return Promise.all(jobs).then(function(list){
    var total = list.reduce(function(a, x){ return a + x.size; }, 0);
    if (total > MAXALL || list.length > 14) throw { code: 'files' };
    return list.map(function(x){ return { k: x.k, name: x.name, type: x.type, b64: x.b64 }; });
  });
}
function idError(){ return !ID.company.trim() ? '기업명을 입력해 주세요.' : !ID.tel.trim() ? '연락처를 입력해 주세요.' : ''; }
function idFocus(){ var v = $('#view-pay').hidden ? $('#view-check') : $('#view-pay'), el = $('[data-id="' + (!ID.company.trim() ? 'company' : 'tel') + '"]', v); if (el) { el.scrollIntoView({ block: 'center' }); el.focus({ preventScroll: true }); } }
document.addEventListener('input', function(e){
  var el = e.target, k = el.getAttribute && el.getAttribute('data-id'); if (!k) return;
  ID[k] = el.value; $$('[data-id="' + k + '"]').forEach(function(x){ if (x !== el) x.value = el.value; });
});
/* 보낸 뒤 내용을 고치면 다시 보낼 수 있게 버튼을 되살린다 */
function rearm(e){
  if (!LIVE || BUSY) return;
  [['#view-pay', '#p-submit', '결제 정보 보내기', '#p-done'], ['#view-check', '#c-submit', '체크사항 보내기', '#c-done']].forEach(function(x){
    var b = $(x[1]); if (b && b.disabled && e.target.closest && e.target.closest(x[0])) { b.disabled = false; b.textContent = x[2]; $(x[3]).hidden = true; }
  });
}
document.addEventListener('input', rearm); document.addEventListener('change', rearm);
document.addEventListener('click', function(e){
  var b = e.target.closest && e.target.closest('[data-copy]'); if (!b) return;
  var m = $('#lk-msg'), t = $('#' + b.getAttribute('data-copy')).textContent.trim();
  var fail = function(){ m.textContent = '복사가 막혀 있습니다. 주소를 직접 드래그해 복사해 주세요.'; };
  try { navigator.clipboard.writeText(t).then(function(){ m.textContent = '주소를 복사했습니다. 고객에게 보내는 메일이나 카카오톡에 붙여 넣으세요.'; }, fail); } catch (err) { fail(); }
});
/* 메일의 버튼으로 연 화면: 고객 제안서(#p.) 또는 담당자 화면(#s.) */
function openDoc(){
  var r = update(), changed = (DOC.total !== null && DOC.total !== r.total) ? DOC.total : 0;
  buildResult(r, { staff: DOC.kind === 's', changed: changed });
  showTab(DOC.kind === 's' ? 's' : 'c');
  $('#result').hidden = false; window.scrollTo(0, 0);
  document.title = (DOC.kind === 's' ? '견적 접수 · ' : '예상 견적 제안서 · ') + (S.company || '드호스타일');
}
"""

def apply(out, rep):
    # ---- head: 설정 + 표시 모드 ----
    i = out.index('</head>'); out = out[:i] + CSS.strip('\n') + '\n' + out[i:]   # 첫 번째 </head> (두 번째는 저장용 제안서 문자열 안에 있다)
    out = rep(out, '<script>\n/*__ENGINE__*/', HEAD_JS + '<script>\n/*__ENGINE__*/')

    # ---- 시안 전용 문구 ----
    out = rep(out, '<span class="tag">시안 v0.2 · 예시 값이 채워져 있습니다</span>', '<span class="tag demo-only">시안 v0.2 · 예시 값이 채워져 있습니다</span>')
    out = rep(out, '<p class="note" style="color:var(--dim)">시안에서는 시·군 이름을', '<p class="note demo-only" style="color:var(--dim)">시안에서는 시·군 이름을')
    out = rep(out, '<p class="note" style="margin-top:18px">시안에서는 실제로 전송되지 않습니다. 운영 단계에서는 고객에게', '<p class="note demo-only" style="margin-top:18px">시안에서는 실제로 전송되지 않습니다. 운영 단계에서는 고객에게')
    out = rep(out, '<p class="note" style="margin-top:18px">시안에서는 실제로 전송되지 않으며', '<p class="note demo-only" style="margin-top:18px">시안에서는 실제로 전송되지 않으며')

    # ---- Step 1: 접수 완료 안내, 자동 프로그램 차단용 숨은 칸, 메일 안내 ----
    out = rep(out, '  <section class="result" id="result" hidden>\n    <div class="tabs" role="tablist">',
              '  <section class="result" id="result" hidden>\n    <p class="sent" id="sent-msg" role="status" hidden></p>\n    <div class="tabs" role="tablist">')
    out = rep(out, '    <label class="agree"><input type="checkbox" id="f-agree" data-bind="agree" data-type="bool">',
              '    <p class="note live-only" style="margin-top:12px">이메일을 적어 주시면 예상 견적 제안서를 메일로도 보내드립니다.</p>\n'
              '    <input type="text" id="f-hp" name="deho_hp" class="sr" tabindex="-1" autocomplete="off" aria-hidden="true">\n'
              '    <label class="agree"><input type="checkbox" id="f-agree" data-bind="agree" data-type="bool">')

    # ---- Step 2 · 3: 고정 링크로 들어온 고객이 누구인지 적는 칸 ----
    idbox = ('<div class="idbox live-only"><b>신청하신 분<small>견적을 받으신 기업명과 연락처를 적어 주세요.</small></b><div class="grid g2">'
             '<label class="field"><span>기업명</span><input type="text" data-id="company" autocomplete="organization"></label>'
             '<label class="field"><span>담당자 성함</span><input type="text" data-id="name" autocomplete="name"></label>'
             '<label class="field"><span>연락처</span><input type="tel" data-id="tel" autocomplete="tel" placeholder="010-0000-0000"></label>'
             '<label class="field"><span>행사일</span><input type="date" data-id="date"></label></div></div>')
    out = rep(out, '<p class="ev" id="p-event"></p>', '<p class="ev demo-only" id="p-event"></p>\n    ' + idbox)
    out = rep(out, '<p class="ev" id="c-event"></p>', '<p class="ev demo-only" id="c-event"></p>\n    ' + idbox)

    # ---- 스크립트 ----
    out = rep(out, "var D = window.DEHO, P = D.PRICE, won = D.won;\n", "var D = window.DEHO, P = D.PRICE, won = D.won;\n" + JS_TOP.lstrip('\n'))
    out = rep(out, "  company:'', name:'', tel:'', email:'', agree:false, boxRequest:false };\n", "  company:'', name:'', tel:'', email:'', agree:false, boxRequest:false };\n" + JS_STATE)
    out = rep(out, "    else if (document.activeElement !== el) el.value = (v == null ? (el.getAttribute('data-type') === 'int' ? 0 : '') : v);",
              "    else if (document.activeElement !== el) el.value = (v == null ? (el.getAttribute('data-type') === 'int' ? 0 : '') : (el.id === 'f-people' && !v) ? '' : v);")

    # 결과 화면
    out = rep(out, "function buildResult(r){\n", "function buildResult(r, o){\n  o = o || {};\n")
    out = rep(out, "작성일 '+dateKo(TODAY)+'<br>제안 번호 DH-'+TODAY.slice(2).replace(/-/g,'')+'-시안</div></header>'+",
              "작성일 '+dateKo((SUB && SUB.date) || TODAY)+'<br>제안 번호 '+esc((SUB && SUB.no) || ('DH-'+TODAY.slice(2).replace(/-/g,'')+'-시안'))+'</div></header>'+")
    out = rep(out, "    '<h4>안내</h4><ul class=\"plain\">'+\n", "    '<h4>안내</h4><ul class=\"plain\">'+\n    (o.changed ? '<li>접수하신 뒤 단가 기준이 바뀌어 현재 기준으로 다시 계산했습니다. 접수 당시 예상 합계는 '+won(o.changed)+'이었습니다.</li>' : '')+\n")
    out = rep(out, "<h3>담당자 확인 목록</h3></div><div class=\"r\">접수 '+dateKo(TODAY)+'<br>예상 합계 '+won(r.total)+' (부가세 포함)</div></div>'+",
              "<h3>담당자 확인 목록</h3></div><div class=\"r\">접수 '+dateKo((SUB && SUB.date) || TODAY)+((SUB && SUB.no) ? ' · '+esc(SUB.no) : '')+'<br>예상 합계 '+won(r.total)+' (부가세 포함)</div></div>'+\n"
              "    (o.changed ? '<p class=\"flag warn\" style=\"margin:0 0 14px\">접수 당시 예상 합계('+won(o.changed)+')와 지금 단가표로 계산한 합계('+won(r.total)+')가 다릅니다. 접수 뒤에 단가표가 바뀌었는지 확인하고, 고객에게 보낸 금액과 맞춰 주세요.</p>' : '')+")
    out = rep(out, "  $('#pane-s').innerHTML = s +\n",
              "  if (LIVE && !o.staff) { $('#pane-s').innerHTML = ''; return; }\n"
              "  var lk = o.staff ? '<div class=\"ps-sec\"><div class=\"flag-h\"><b>고객에게 보낼 링크</b><span>모든 고객에게 같은 주소</span></div>'+\n"
              "    '<div class=\"lk\"><div><small>결제 · 계약 (Step 2)</small><b id=\"lk-pay\">'+esc(SITE+'#step2')+'</b></div><button type=\"button\" class=\"btn-ghost\" data-copy=\"lk-pay\">주소 복사</button></div>'+\n"
              "    '<div class=\"lk\"><div><small>예약 확정 후 체크사항 (Step 3)</small><b id=\"lk-check\">'+esc(SITE+'#step3')+'</b></div><button type=\"button\" class=\"btn-ghost\" data-copy=\"lk-check\">주소 복사</button></div>'+\n"
              "    '<p class=\"note\" id=\"lk-msg\" role=\"status\" style=\"margin:10px 0 0\"></p></div>' : '';\n"
              "  $('#pane-s').innerHTML = s +\n")
    out = rep(out, "$('#paper').outerHTML.replace(' id=\"paper\"', '') + '</div>' +\n", "$('#paper').outerHTML.replace(' id=\"paper\"', '') + '</div>' + lk +\n")

    # Step 1 제출
    out = rep(out, "    err.textContent = '';\n    var r = update(); buildResult(r); showTab('c');\n    $('#result').hidden = false; $('#result').scrollIntoView();\n",
              "    err.textContent = '';\n    var r = update();\n"
              "    if (!LIVE) { buildResult(r); showTab('c'); $('#result').hidden = false; $('#result').scrollIntoView(); return; }\n"
              "    if (BUSY) return;\n"
              "    BUSY = true; b.disabled = true; b.textContent = '보내는 중입니다…';\n"
              "    api({ a: 'quote', S: S, ev: D.VER || '', ct: r.total, site: SITE, hp: ($('#f-hp') || {}).value || '' }).then(function(j){\n"
              "      SUB = { no: j.no || '', date: j.date || TODAY };\n"
              "      if (j.S) { S.cup = !!j.S.cup; S.sticker = !!j.S.sticker; }\n"
              "      var rr = j.R || r; R = rr; buildResult(rr); showTab('c');\n"
              "      var sm = $('#sent-msg'); sm.hidden = false;\n"
              "      sm.textContent = (j.mailed ? S.email.trim() + ' 주소로 제안서를 보내드렸습니다. ' : '접수되었습니다. ') + '담당자가 내용을 확인한 뒤 연락드리겠습니다.' + (j.no ? ' (접수 번호 ' + j.no + ')' : '');\n"
              "      $('#result').hidden = false; $('#result').scrollIntoView();\n"
              "    }, function(e){ err.textContent = apiMsg(e); }).then(function(){ BUSY = false; b.disabled = false; b.textContent = '예상 견적 제안서 받기'; });\n")
    out = rep(out, "/* ---------- 이벤트 ---------- */\n", JS_NET.lstrip('\n') + "\n/* ---------- 이벤트 ---------- */\n")

    # Step 2 제출
    out = rep(out, "    if (!C.pay) { d.hidden = false; d.className = 'note warn'; d.textContent = '결제 방식을 골라 주세요.'; return; }\n",
              "    if (!C.pay) { d.hidden = false; d.className = 'note warn'; d.textContent = '결제 방식을 골라 주세요.'; return; }\n"
              "    if (LIVE) {\n"
              "      var ide = idError(); if (ide) { d.hidden = false; d.className = 'note warn'; d.textContent = ide; idFocus(); return; }\n"
              "      if (BUSY) return;\n"
              "      BUSY = true; b.disabled = true; b.textContent = '보내는 중입니다…'; d.hidden = true;\n"
              "      readFiles(C.pay === '세금계산서 발행' ? ['biz'] : []).then(function(fl){ return api({ a: 'pay', id: ID, C: { pay: C.pay, taxEmail: C.taxEmail, taxDate: C.taxDate }, files: fl }); })\n"
              "        .then(function(j){ d.className = 'note ok'; d.textContent = '결제 정보가 접수되었습니다. 담당자가 확인한 뒤 안내해 드립니다.' + skippedMsg(j); b.textContent = '접수되었습니다'; },\n"
              "              function(e){ d.className = 'note warn'; d.textContent = apiMsg(e); b.disabled = false; b.textContent = '결제 정보 보내기'; })\n"
              "        .then(function(){ BUSY = false; d.hidden = false; d.scrollIntoView({ block: 'center' }); });\n"
              "      return;\n"
              "    }\n")
    # Step 3 제출
    out = rep(out, "  var r = checkResult(), p = D.find(P.packages, S.pkg);\n  var head = (S.company || '기업명 미입력')+' · '+dateKo(S.date)+' '+hourKo(S.start)+' · '",
              "  var r = checkResult(), p = D.find(P.packages, S.pkg);\n"
              "  if (LIVE) {\n"
              "    var d = $('#c-done'), ide = idError();\n"
              "    if (ide) { d.hidden = false; d.className = 'note warn'; d.textContent = ide; idFocus(); return; }\n"
              "    if (BUSY) return;\n"
              "    BUSY = true; b.disabled = true; b.textContent = '보내는 중입니다…'; d.hidden = false; d.className = 'note'; d.textContent = '보내는 중입니다. 사진이 많으면 1분 정도 걸릴 수 있습니다.';\n"
              "    readFiles(['photos', 'cook', 'logo']).then(function(fl){ return api({ a: 'check', id: ID, rows: r.rows, warn: r.warn, miss: r.miss, files: fl }); })\n"
              "      .then(function(j){ d.className = 'note ok'; d.textContent = '보내주셔서 감사합니다. 담당자가 확인한 뒤 연락드리겠습니다.' + skippedMsg(j); b.textContent = '접수되었습니다'; },\n"
              "            function(e){ d.className = 'note warn'; d.textContent = apiMsg(e); b.disabled = false; b.textContent = '체크사항 보내기'; })\n"
              "      .then(function(){ BUSY = false; d.scrollIntoView({ block: 'center' }); });\n"
              "    return;\n"
              "  }\n"
              "  var head = (S.company || '기업명 미입력')+' · '+dateKo(S.date)+' '+hourKo(S.start)+' · '")
    # 파일 선택: 실제 파일을 보관하고, 10MB가 넘는 파일은 메일로 안내
    out = rep(out, "var k = el.getAttribute('data-cfile'), fn = $('#fn-'+k); C.files[k] = Array.prototype.map.call(el.files || [], function(f){ return f.name; });\n"
                   "    fn.textContent = C.files[k].length ? C.files[k].join(', ') : FILE_HINT[k]; fn.className = 'fn' + (C.files[k].length ? ' on' : ''); checkStatus(); return;",
              "var k = el.getAttribute('data-cfile'), fn = $('#fn-'+k), all = Array.prototype.slice.call(el.files || []), big = LIVE ? all.filter(function(f){ return f.size > MAXF; }) : [];\n"
              "    FILES[k] = all.filter(function(f){ return big.indexOf(f) < 0; }); C.files[k] = FILES[k].map(function(f){ return f.name; });\n"
              "    fn.textContent = (C.files[k].length ? C.files[k].join(', ') : FILE_HINT[k]) + (big.length ? ' · 10MB가 넘는 파일은 메일(deho@dehostyle.co.kr)로 보내 주세요: ' + big.map(function(f){ return f.name; }).join(', ') : ''); fn.className = 'fn' + (C.files[k].length ? ' on' : ''); checkStatus(); return;")

    # Step 3 주의 항목: 고정 링크에서는 견적 내용을 모르므로 견적과 대조가 필요한 항목은 대조 안내로 바꾼다
    out = rep(out, "  var p = D.find(P.packages, S.pkg), dinner = !!(p && p.dinner), warn = [], miss = [], rows = [];\n  var ages =",
              "  var QC = !LIVE, p = QC ? D.find(P.packages, S.pkg) : null, dinner = !!(p && p.dinner), warn = [], miss = [], rows = [];\n  var ages =")
    out = rep(out, "  if (C.arrive !== '') {\n    var need = dinner", "  if (QC && C.arrive !== '') {\n    var need = dinner")
    out = rep(out, "  if (C.table === '없음' && !(S.cateringTables > 0)) warn.push(", "  if (!QC && C.table === '없음') warn.push('현장에 케이터링 테이블이 없습니다. 견적에 케이터링 테이블이 들어 있는지 확인하세요.');\n  if (!QC && C.table === '있음' && C.cloth === '테이블보 필요') warn.push('테이블보가 필요합니다. 견적에 테이블보만 대여가 들어 있는지 확인하세요.');\n  if (QC && C.table === '없음' && !(S.cateringTables > 0)) warn.push(")
    out = rep(out, "  if (C.table === '있음' && C.cloth === '테이블보 필요' && !(S.tablecloths > 0)) warn.push(", "  if (QC && C.table === '있음' && C.cloth === '테이블보 필요' && !(S.tablecloths > 0)) warn.push(")
    out = rep(out, "  if (brand && !C.files.logo.length) warn.push(", "  if (QC && brand && !C.files.logo.length) warn.push(")

    # 화면 전환
    out = rep(out, "solo = /^#step[123]$/.test(hs);\n", "solo = /^#step[123]$/.test(hs) || !!DOC || (LIVE && !/^#(quote|pay|check)$/.test(hs));\n")
    out = rep(out, "  $('#view-quote').hidden = v !== 'quote'; $('#view-pay').hidden = v !== 'pay'; $('#view-check').hidden = v !== 'check';\n",
              "  if (DOC) { $('#hero-h1').innerHTML = DOC.kind === 's' ? '견적 접수<br><b>담당자 화면</b>' : '케이터링<br><b>예상 견적 제안서</b>'; $('#hero-lead').textContent = DOC.kind === 's' ? '드호 내부용 화면입니다. 접수 내용을 확인하고 견적서를 바로 만들 수 있습니다.' : '요청하신 내용으로 계산한 예상 견적입니다. 인쇄하거나 PDF로 저장하실 수 있습니다.'; }\n"
              "  if (LIVE && v !== 'quote' && !ID.company && S.company) { ID.company = S.company; ID.name = S.name; ID.tel = S.tel; ID.date = S.date; Object.keys(ID).forEach(function(k){ $$('[data-id=\"'+k+'\"]').forEach(function(x){ x.value = ID[k]; }); }); }\n"
              "  $('#view-quote').hidden = v !== 'quote'; $('#view-pay').hidden = v !== 'pay'; $('#view-check').hidden = v !== 'check';\n")
    out = rep(out, "window.addEventListener('hashchange', function(){ if (/^#(quote|pay|check|step[123])$/.test(location.hash)) {",
              "window.addEventListener('hashchange', function(){ if (DOC || /^#[ps]\\./.test(location.hash)) { location.reload(); return; } if (/^#(quote|pay|check|step[123])$/.test(location.hash)) {")
    out = rep(out, "applyAddress(); build(); buildCheck(); renderMenu(); update(); go(0, { silent: true }); showView();\n",
              "if (!DOC) applyAddress(); build(); buildCheck(); renderMenu(); update(); go(0, { silent: true }); showView();\n"
              "if (DOCBAD) $('#q-err').textContent = '링크가 올바르지 않습니다. 메일에 있는 버튼을 다시 눌러 주세요.';\n"
              "if (DOC) openDoc();\n")
    return out
