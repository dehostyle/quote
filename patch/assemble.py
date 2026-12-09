# -*- coding: utf-8 -*-
import io, re, sys
SRC = 'src/page.v7-backup.html'
L = io.open(SRC, encoding='utf-8').read().split('\n')
def blk(a, b): return '\n'.join(L[a-1:b])
def rep(s, old, new, n=1):
    c = s.count(old)
    assert c == n, ('expected %d, found %d: %r' % (n, c, old[:90]))
    return s.replace(old, new)

head = blk(1, 69)
css_base = blk(70, 93)
css_pkg = blk(113, 145)
css_tiles = blk(152, 185)
css_qty = blk(197, 210)
css_cta = blk(270, 278)
css_result = blk(292, 321)
tail = blk(388, len(L))
assert L[69].strip() == '<style>' and L[92].strip() == '</style>' and L[94].startswith('<div class="wrap" id="view-quote">')
assert L[386].strip() == '</div>' and L[388].strip() == '<style>'

# ---------- head ----------
head = rep(head, '드호 스타일 케이터링 통합 견적 시안 페이지. 패키지, 인원, 일정, 무드, 센터피스, 브랜딩, 식기와 렌탈을 고르면 예상 견적이 바로 계산되고, 고객용 제안서와 담당자 확인 목록 미리보기가 나온다. 어두운 배경에 크림색 글자와 골드 포인트를 쓴 견적 계산기.',
           '드호 스타일 케이터링 통합 견적 시안 페이지. 일정, 인원, 장소, 패키지, 생화, 로고 브랜딩, 테이블과 옵션을 한 화면에 한 가지씩 답하면 예상 견적이 바로 계산되고, 고객용 제안서와 담당자 확인 목록 미리보기가 나온다. 예약 확정 후 체크사항에서는 현장 정보와 테이블 컬러, 스타일, 센터피스를 고른다. 어두운 배경에 크림색 글자와 골드 포인트.')
head = rep(head, '/* 설계: 좌측은 번호가 붙은 선택 단계, 우측은 따라오는 예상 견적 패널. 좁은 화면에서는 합계가 하단 바에 붙는다. 한 가지 어두운 세계로 고정. */',
           '/* 설계: 좌측은 한 화면에 질문 하나, 우측은 예상 합계와 지금까지 고른 내용. 좁은 화면에서는 합계와 이전·다음이 하단 바에 붙는다. 한 가지 어두운 세계로 고정. */')
head = rep(head, '.hero-in{position:relative;max-width:1180px;margin:0 auto;padding:28px 20px 56px}', '.hero-in{position:relative;max-width:1180px;margin:0 auto;padding:26px 20px 44px}')
head = rep(head, 'gap:16px;margin-bottom:64px}', 'gap:16px;margin-bottom:40px}')
head = rep(head, '시안 v0.1 · 예시 값이 채워져 있습니다', '시안 v0.2 · 예시 값이 채워져 있습니다')
head = rep(head, '패키지와 무드, 센터피스를 고르면 예상 견적이 바로 계산됩니다. 제출하시면 담당자가 확인한 뒤 확정 견적서를 보내드립니다.',
           '몇 가지만 알려주시면 예상 견적을 바로 보여드리고, 담당자가 확인한 뒤 확정 견적서를 보내드립니다.')
head = rep(head, '<h1>행사에 맞는 케이터링을<br><b>직접 구성해 보세요</b></h1>', '<h1 id="hero-h1">행사에 꼭 맞는 케이터링을<br><b>제안해 드립니다</b></h1>')
head = rep(head, '<p class="lead">', '<p class="lead" id="hero-lead">')

# ---------- base css: .step 규칙을 질문 흐름 규칙으로 교체 ----------
old_step = blk(72, 77)
assert old_step.startswith('.step{') and old_step.rstrip().endswith('max-width:46em}')
css_base = rep(css_base, old_step, io.open('patch/css_wizard.css', encoding='utf-8').read().rstrip('\n'))
css_base = rep(css_base, '.sub{font-size:12px;letter-spacing:.14em;color:var(--mute);text-transform:uppercase;margin:34px 0 14px;', '.sub{font-size:12px;letter-spacing:.14em;color:var(--mute);text-transform:uppercase;margin:30px 0 14px;')

css_pkg = rep(css_pkg, '.menu{border:1px solid var(--line);padding:22px 22px 8px;margin-top:20px}', '.menu{margin-top:6px}')
css_pkg = rep(css_pkg, 'gap:8px 28px;margin-top:14px}', 'gap:8px 28px}')
css_pkg = rep(css_pkg, '.menu ul{list-style:none;margin:0 0 16px;', '.menu ul{list-style:none;margin:0 0 12px;')
css_tiles = rep(css_tiles, '.tile.text .tx{padding:20px 18px}', '.tile .tx i{font-family:var(--display);font-style:italic;color:var(--gold);font-size:12.5px}\n.tile.text .tx{padding:20px 18px}')

step1 = io.open('patch/step1.html', encoding='utf-8').read().rstrip('\n')
css_side = io.open('patch/css_side.css', encoding='utf-8').read().rstrip('\n')
i_aside = step1.index('<aside class="side"')
mid = '\n\n'.join([css_base, css_pkg, css_tiles, css_qty, css_cta, css_result, step1[:i_aside].rstrip('\n'), css_side, step1[i_aside:]])

# ---------- Step 2 ----------
t = tail
t = rep(t, '.flag.warn{border-left-color:var(--coral)}', '.flag.warn{border-left-color:var(--coral)}\n.row.wide{grid-template-columns:minmax(0,1fr)}\n.acc .t2 .ph{aspect-ratio:16/8}\n.cnext{display:flex;justify-content:flex-end;padding-top:10px}')
t = rep(t, '<p>행사 준비를 위해 아래 다섯 가지를 확인해 주세요. 항목을 누르면 펼쳐집니다. 모르는 내용은 비워 두셔도 담당자가 다시 여쭤보겠습니다.</p>',
        '<p>행사 준비를 위해 아래 여섯 가지를 하나씩 확인해 주세요. 항목을 누르면 펼쳐집니다. 모르는 내용은 비워 두셔도 담당자가 다시 여쭤보겠습니다.</p>')
def nextbtn(target, label): return '      <div class="cnext"><button type="button" class="btn-ghost" data-cnext="%s">다음 · %s</button></div>\n' % (target, label)
a4 = t.index('  <details class="acc" id="c-4">'); a5 = t.index('  <details class="acc" id="c-5">'); a6 = t.index('  <button type="button" class="cta" id="c-submit">')
pay = t[a4:a5]; logo = t[a5:a6]
# 01~03: 다음 버튼
for cid, nx, label in [('c-1', 'c-2', '참석자'), ('c-2', 'c-3', '현장 설비'), ('c-3', 'c-4', '스타일')]:
    s0 = t.index('  <details class="acc" id="%s"' % cid); e0 = t.index('    </div>\n  </details>', s0)
    t = t[:e0] + nextbtn(nx, label) + t[e0:]
a4 = t.index('  <details class="acc" id="c-4">'); a6 = t.index('  <button type="button" class="cta" id="c-submit">')
style = '''  <details class="acc" id="c-4">
    <summary><span class="no">04</span><span class="ti"><b>스타일</b><small>테이블 컬러, 스타일, 센터피스</small></span><span class="st" id="st-4"></span><span class="chev"></span></summary>
    <div class="acc-b">
      <div class="row wide"><div class="lb"><b>테이블 컬러</b><small>테이블보 색입니다. 추가 금액이 없습니다.</small></div><div class="ct"><div class="tiles t2" id="mood-color"></div></div></div>
      <div class="row wide"><div class="lb"><b>스타일</b><small>추가 금액이 없습니다. 고르신 스타일에 어울리는 센터피스에 '추천'이 표시됩니다.</small></div><div class="ct"><div class="tiles t3" id="mood-style"></div></div></div>
      <div class="row wide"><div class="lb"><b>센터피스</b><small>조화 센터피스는 기본으로 제공됩니다. 원하는 컨셉이 없으면 '드호 추천'을 고르세요. 담당 팀장이 공간에 맞춰 기획합니다.</small></div><div class="ct"><div class="tiles t4" id="cp-list"></div></div></div>
      <p class="note" id="c-custom"></p>
''' + nextbtn('c-5', '로고와 전달 사항') + '''    </div>
  </details>

'''
# 05 로고와 전달 사항 (센터피스 행 제거)
logo = rep(logo, '<b>로고와 센터피스</b><small>로고 파일, 센터피스 확인, 전달 사항</small>', '<b>로고와 전달 사항</b><small>로고 파일, 출입과 반입 안내</small>')
c0 = logo.index('      <div class="row"><div class="lb"><b>센터피스</b>'); c1 = logo.index('      <div class="row"><div class="lb"><b>전달 사항</b>')
logo = logo[:c0] + logo[c1:]
e5 = logo.index('    </div>\n  </details>')
logo = logo[:e5] + nextbtn('c-6', '결제와 서류') + logo[e5:]
# 06 결제와 서류
pay = rep(pay, '<details class="acc" id="c-4">', '<details class="acc" id="c-6">')
pay = rep(pay, '<span class="no">04</span>', '<span class="no">06</span>')
pay = rep(pay, 'id="st-4"', 'id="st-6"')
t = t[:a4] + style + logo + pay + t[a6:]
t = rep(t, '<div class="bar" aria-hidden="true"><div><small>예상 합계 · 부가세 포함</small><b class="num" id="bar-total"></b></div><a href="#summary">견적 내역 보기</a></div>',
        '<div class="bar"><a class="bt" href="#summary" aria-label="예상 합계, 눌러서 내역 보기"><small>예상 합계 · 부가세 포함</small><b class="num" id="bar-total"></b></a><button type="button" class="pv" data-nav="prev">이전</button><button type="button" class="nx" data-nav="next">다음</button></div>')

# ---------- JS ----------
t = rep(t, "sandwich:'basil', moodColor:'black', moodStyle:'luxury', customConcept:false, customText:'',\n  centerpiece:'reco', flowerMain:'none',",
        "sandwich:'basil', moodColor:'', moodStyle:'', customConcept:false, customText:'',\n  centerpiece:'', flowerMain:'none',")
t = rep(t, "  $('#f-region').innerHTML = P.regions.map(function(r){ return '<option value=\"'+r.id+'\">'+esc(r.label)+(r.fee ? ' (+'+won(r.fee)+')' : r.fee === null ? ' (상담 후 확정)' : '')+'</option>'; }).join('');\n",
        "  $('#region-list').innerHTML = P.regions.map(function(r){ return '<label class=\"opt\"><input type=\"radio\" name=\"region\" value=\"'+r.id+'\"><span class=\"dot\"></span><span><b>'+esc(r.label)+'</b></span><span class=\"p num\">'+(r.fee ? '+'+won(r.fee) : r.fee === null ? '상담 후 확정' : '추가 없음')+'</span></label>'; }).join('');\n  $('#people-quick').innerHTML = QUICK.map(function(n){ return '<button type=\"button\" data-people=\"'+n+'\" aria-pressed=\"false\">'+n+'명</button>'; }).join('');\n")
p0 = t.index("  $('#pkg-list').innerHTML = P.categories.map(function(c){"); p1 = t.index("  $('#mood-color').innerHTML")
t = t[:p0] + '''  $('#pkg-cats').innerHTML = P.categories.map(function(c){
    var ps = P.packages.filter(function(p){ return p.cat === c.id; }), min = Math.min.apply(null, ps.map(function(p){ return p.price; }));
    return '<label class="tile"><input type="radio" name="pkgCat" value="'+c.id+'"><span class="ck">✓</span><span class="ph"><img src="'+c.img+'" alt="'+esc(c.ko)+' 케이터링 연출 사진" loading="lazy"></span><span class="tx"><i>'+esc(c.name)+'</i><b>'+esc(c.ko)+'</b><span class="num">1인 '+won(min)+(ps.length > 1 ? '부터' : '')+'</span></span></label>';
  }).join('');
  renderPkgList();

''' + t[p1:]
t = rep(t, "/* ---------- 상태 읽기/쓰기 ---------- */", '''function renderPkgList(){
  $('#pkg-list').innerHTML = '<div class="optbox"><div class="opts">' + P.packages.filter(function(p){ return p.cat === pkgCat; }).map(function(p){
    return '<label class="opt"><input type="radio" name="pkg" value="'+p.id+'"'+(S.pkg === p.id ? ' checked' : '')+'><span class="dot"></span><span><b>'+esc(p.name)+'</b><span class="d">'+esc(p.desc)+'</span></span><span class="p num">'+won(p.price)+'<small>1인 · '+p.kinds+'종</small></span></label>';
  }).join('') + '</div></div>';
}

/* ---------- 상태 읽기/쓰기 ---------- */''')
t = rep(t, "  ['pkg','moodColor','moodStyle','centerpiece','flowerMain','logoSign','sandwich'].forEach(function(n){\n    $$('input[name=\"'+n+'\"]').forEach(function(r){ r.checked = (r.value === String(S[n])); });\n  });",
        "  ['pkg','region','moodColor','moodStyle','centerpiece','flowerMain','logoSign','sandwich'].forEach(function(n){\n    $$('input[name=\"'+n+'\"]').forEach(function(r){ r.checked = (r.value === String(S[n])); });\n  });\n  $$('input[name=\"pkgCat\"]').forEach(function(r){ r.checked = (r.value === pkgCat); });")
m0 = t.index("  var cols = p.menu.map(function(g){ return '<div><h4>'"); m1 = t.index("function renderSummary(r){")
t = t[:m0] + '''  var was = $('details', box), open = was ? was.open : false;
  var cols = p.menu.map(function(g){ return '<div><h4>'+g[0]+'</h4><ul>'+g[1].map(function(i){ return '<li>'+esc(i)+'</li>'; }).join('')+'</ul></div>'; }).join('');
  var sw = p.sandwich ? '<div class="pick"><b>샌드위치를 골라주세요</b><span>2종 중 한 가지가 제공됩니다.</span><div class="choice">'+SANDWICH.map(function(o){ return '<label class="chip"><input type="radio" name="sandwich" value="'+o.id+'"'+(S.sandwich === o.id ? ' checked' : '')+'>'+esc(o.name)+'</label>'; }).join('')+'</div></div>' : '';
  var dn = p.dinner ? '<p class="note">식사류는 현장 조리를 위해 화기(가스 버너)와 전기 2,000W 이상이 필요합니다. 예약 확정 후 체크사항에서 다시 확인합니다.</p>' : '';
  box.innerHTML = sw + '<details class="more"'+(open ? ' open' : '')+'><summary><span><b>'+esc(p.name)+' 메뉴 보기</b><small>메뉴는 계절과 행사 성격에 따라 일부 달라질 수 있습니다</small></span><span></span><span class="chev"></span></summary><div class="more-b"><div class="cols">'+cols+'</div></div></details>' + dn;
}
''' + t[m1:]
# update(): 배지, 빠른 인원, 내 선택 목록
t = rep(t, "  renderSummary(r);\n  return r;\n}", '''  /* 접힌 항목의 현재 값 */
  var nc = Object.keys(S.consult || {}).filter(function(k){ return S.consult[k]; }).length + (S.customConcept ? 1 : 0);
  setV('xv-flguest', countOf(S.flowerGuest) ? countOf(S.flowerGuest) + '개' : '');
  setV('xv-dish', countOf(S.dishes) ? countOf(S.dishes) + '개' : '');
  setV('xv-rental', countOf(S.rental) ? countOf(S.rental) + '개' : '');
  /* 운임료 포함 안내는 실제로 고른 쪽에만 보인다 */
  syncRentColors();
  var nR = $('#n-rental'), nD = $('#n-dish');
  if (nR) nR.hidden = !countOf(S.rental);
  if (nD) nD.hidden = !countOf(S.dishes);
  setV('xv-shoot', [S.photo ? '사진' : '', S.video ? '영상' : ''].filter(Boolean).join(' · '));
  setV('xv-consult', nc ? nc + '건' : '');
  $$('#people-quick button').forEach(function(b){ b.setAttribute('aria-pressed', Number(b.getAttribute('data-people')) === S.people ? 'true' : 'false'); });
  var cc = $('#c-custom'); if (cc) cc.textContent = S.customConcept ? '견적 단계에서 브랜드 컬러 · 특정 테마 연출을 요청하셨습니다' + (S.customText ? ' (' + S.customText + ')' : '') + '. 담당자가 상담 후 진행합니다.' : '브랜드 컬러나 특정 테마에 맞춘 연출은 추가 비용이 발생할 수 있어 담당자와 상담 후 진행합니다. 원하시면 전달 사항에 적어 주세요.';
  R = r;
  renderSummary(r);
  renderSteps();
  return r;
}''')
# 제안서: 선택하신 구성
s0 = t.index("  rows.push(['무드', (mc ? mc.name : '')"); s1 = t.index("  var br = [];")
t = t[:s0] + '''  rows.push(['센터피스', '조화 센터피스 기본 제공' + (cp ? ' · ' + cp.name + (cp.id === 'reco' ? ' (담당 팀장 기획)' : ' 컨셉') : ' · 컨셉은 예약 확정 후 선택')]);
  rows.push(['테이블 컬러 · 스타일', ((mc || ms) ? [mc ? mc.name : '', ms ? ms.name : ''].filter(Boolean).join(' · ') : '예약 확정 후 선택') + (S.customConcept ? ' / 특정 컨셉 요청: ' + (S.customText || '내용 미입력') : '')]);
''' + t[s1:]
t = rep(t, "    (cp && cp.img ? '<img class=\"thumb\" src=\"'+cp.img+'\" alt=\"선택한 조화 센터피스 '+esc(cp.name)+'\">' : '')+\n", '')
t = rep(t, "  var p = D.find(P.packages, S.pkg), cp = D.find(P.centerpieces, S.centerpiece), region = D.find(P.regions, S.region);\n  var endLabel", "  var p = D.find(P.packages, S.pkg), region = D.find(P.regions, S.region);\n  var endLabel")
# 이벤트
t = rep(t, "  if (el.type === 'radio' && el.name && el.name.indexOf('c_') !== 0) {\n    S[el.name] = el.value;\n    if (el.name === 'pkg') renderMenu();\n    update();\n  }",
        '''  if (el.type === 'radio' && el.name && el.name.indexOf('c_') !== 0) {
    if (el.name === 'pkgCat') {
      pkgCat = el.value;
      var inCat = P.packages.filter(function(p){ return p.cat === pkgCat; }), curP = D.find(P.packages, S.pkg);
      if ((!curP || curP.cat !== pkgCat) && inCat.length) S.pkg = inCat[0].id;
      renderPkgList(); renderMenu(); update(); return;
    }
    S[el.name] = el.value;
    if (el.name === 'pkg') renderMenu();
    update(); checkStatus();
  }''')
t = rep(t, "  if (b.getAttribute('data-act') === 'adjust') { $('#s-event').scrollIntoView(); $('#f-people').focus(); return; }",
        '''  if (b.hasAttribute('data-nav')) {
    if (b.getAttribute('data-nav') === 'prev') { go(cur - 1); return; }
    var ve = validate(cur); if (ve) { $('#q-err').textContent = ve; return; }
    go(cur + 1); return;
  }
  if (b.hasAttribute('data-go')) { go(Number(b.getAttribute('data-go'))); return; }
  if (b.hasAttribute('data-people')) { S.people = Number(b.getAttribute('data-people')); update(); return; }
  if (b.getAttribute('data-act') === 'adjust') { go(qIndex('people')); $('#f-people').focus({ preventScroll: true }); return; }''')
o0 = t.index("    var miss = [];\n    if (!S.pkg) miss.push('패키지');"); o1 = t.index("    if (!S.agree) { err.textContent")
t = t[:o0] + '''    for (var k = 0; k < QS.length - 1; k++) { var bad = validate(k); if (bad) { go(k); $('#q-err').textContent = bad; return; } }
    var err = $('#err'), noCo = !S.company.trim(), noTel = !S.tel.trim();
    if (noCo || noTel) { err.textContent = (noCo && noTel ? '기업명과 연락처를' : noCo ? '기업명을' : '연락처를') + ' 입력해 주세요.'; return; }
''' + t[o1:]
# 질문 흐름
t = rep(t, "/* ---------- 정적 목록 그리기 ---------- */", '''/* ---------- 한 화면에 질문 하나 ---------- */
var QS = $$('#form .q'), cur = 0, seen = [true], R = null;
var QUICK = [30, 50, 80, 100, 150, 200, 300];
/* 시안용 주소→주행거리 표: 과천 본사 출발, 카카오맵 자동차 길찾기 내비추천 경로 실측 (2026-12-09 정오 무렵). 운영 단계에서는 길찾기 API 결과로 대체한다. */
var ADDR = [[/부산/, '부산시청', 388.3], [/대구/, '대구시청', 282.0], [/울산/, '울산시청', 366.9], [/광주광역시|전남광주|광주\\s*(동구|서구|남구|북구|광산구)/, '광주광역시청', 291.3], [/전주/, '전주시청', 206.0], [/강릉/, '강릉시청', 209.7], [/대전/, '대전시청', 153.0], [/세종/, '세종시청', 137.1], [/청주/, '청주시청', 125.5], [/춘천/, '춘천시청', 100.4], [/원주/, '원주시청', 99.7], [/아산/, '아산시청', 86.9], [/천안/, '천안시청', 84.5], [/송도|연수구/, '송도컨벤시아', 40.6], [/동탄/, '동탄역', 38.1], [/킨텍스|일산|고양/, '킨텍스', 40.6], [/판교|분당|성남/, '판교역', 15.4], [/과천/, '과천시청', 2.9], [/안양/, '안양시청', 9.7], [/의왕/, '의왕시청', 14.8], [/군포/, '군포시청', 16.9], [/광명/, '광명시청', 18.2], [/수원/, '수원시청', 24.9], [/구리/, '구리시청', 26.4], [/시흥/, '시흥시청', 27.7], [/하남/, '하남시청', 29.1], [/안산/, '안산시청', 32.5], [/부천/, '부천시청', 34.4], [/인천/, '인천시청', 35.3], [/광주/, '경기 광주시청', 36.7], [/김포/, '김포시청', 36.9], [/화성/, '동탄역', 38.1], [/용인/, '용인시청', 39.5], [/의정부/, '의정부시청', 41.2], [/오산/, '오산시청', 43.4], [/파주/, '파주시청', 47.2], [/남양주/, '남양주시청', 55.4], [/이천/, '이천시청', 56.9], [/평택/, '평택시청', 69.2], [/노원|도봉|강북구|중랑구/, '노원구청', 30.7], [/강남|서초/, '강남역', 8.9], [/종로|용산|성동구|광진|동대문|성북|은평|서대문|마포|양천|구로|금천|영등포|동작|관악|송파|강동구/, '서울시청', 15.2]];
/* 도로명(예: 세종대로)에 걸리지 않도록 주소 앞부분(시·도, 시·군·구)만 본다 */
function lookupKm(addr){ addr = String(addr || '').trim(); if (!addr) return null; var head = addr.split(/\\s+/).slice(0, 2).join(' ');
  if (/서울/.test(head)) { if (/노원|도봉|강북구|중랑/.test(head)) return ['노원구청', 30.7]; if (/강남|서초/.test(head)) return ['강남역', 8.9]; return ['서울시청', 15.2]; }
  for (var i = 0; i < ADDR.length; i++) if (ADDR[i][0].test(head)) return [ADDR[i][1], ADDR[i][2]]; return null; }
function applyAddress(){ var h = lookupKm(S.address); S.km = h ? h[1] : ''; S.kmBasis = h ? h[0] : ''; }
function kmText(v){ return Number(v).toFixed(1) + 'km'; }
function placeText(r){ var k = (r && r.meta.distKnown) ? '과천 본사에서 주행거리 ' + kmText(r.meta.kmRaw) : ''; return [S.address, k].filter(Boolean).join(' · ') || '미입력'; }
var pkgCat = (D.find(P.packages, S.pkg) || {}).cat || P.categories[0].id;
function qIndex(id){ for (var i = 0; i < QS.length; i++) if (QS[i].getAttribute('data-q') === id) return i; return 0; }
function countOf(o){ var n = 0; Object.keys(o || {}).forEach(function(k){ n += Number(o[k]) || 0; }); return n; }
function setV(id, txt){ var el = $('#'+id); if (!el) return; el.textContent = txt || '선택 안 함'; el.className = 'v' + (txt ? ' on' : ''); }
function shortDate(str){ var a = str.split('-').map(Number); var d = new Date(a[0], a[1]-1, a[2]); return a[1]+'월 '+a[2]+'일 ('+WD[d.getDay()]+')'; }
function answerOf(id){
  var a, parts = [];
  switch (id) {
    case 'when': return S.date ? shortDate(S.date) + ' ' + hourKo(S.start) + (S.days > 1 ? ' · ' + S.days + '일' : '') : '';
    case 'people': return S.people > 0 ? S.people + '명' : '';
    case 'place': if (R && R.meta.distKnown) parts.push(kmText(R.meta.kmRaw)); else if (S.address.trim()) parts.push('거리 확인 필요'); if (S.stairs > 0) parts.push('계단 ' + S.stairs + '개 층'); return parts.join(' · ');
    case 'package': a = D.find(P.packages, S.pkg); return a ? a.name : '';
    case 'flower':
      a = D.find(P.flowerMain, S.flowerMain); if (a) parts.push(a.name);
      if (countOf(S.flowerGuest)) parts.push('게스트 ' + countOf(S.flowerGuest) + '개');
      return parts.length ? parts.join(' · ') : '생화 없음';
    case 'brand':
      if (S.logoPick) parts.push('로고 픽');
      if (S.logoSign && S.logoSign !== 'none') parts.push((D.find(SIGN, S.logoSign) || {}).name);
      if (S.macaron > 0) parts.push('마카롱 ' + S.macaron);
      if (S.sticker) parts.push('스티커');
      if (S.cup) parts.push('컵');
      return parts.length ? parts.join(', ') : '사용 안 함';
    case 'service':
      if (S.spots > 1) parts.push('세팅 ' + S.spots + '곳');
      if (S.cateringTables > 0) parts.push('테이블 ' + S.cateringTables);
      if (S.tablecloths > 0) parts.push('테이블보만 ' + S.tablecloths);
      if (S.servers > 0) parts.push('서버 ' + S.servers + '명');
      if (S.cleaning || (R && R.meta.cleaningForced)) parts.push('클리닝');
      return parts.length ? parts.join(', ') : '추가 없음';
    case 'extra':
      if (countOf(S.dishes)) parts.push('식기');
      if (countOf(S.rental)) parts.push('렌탈');
      if (S.photo) parts.push('사진');
      if (S.video) parts.push('영상');
      a = Object.keys(S.consult || {}).filter(function(k){ return S.consult[k]; }).length + (S.customConcept ? 1 : 0);
      if (a) parts.push('상담 ' + a + '건');
      return parts.length ? parts.join(', ') : '없음';
    case 'contact': return S.company || '';
  }
  return '';
}
function renderSteps(){
  $('#steps').innerHTML = QS.map(function(q, i){
    return '<li><button type="button" data-go="'+i+'"'+(i === cur ? ' aria-current="step"' : '')+'><i>'+pad(i+1)+'</i><span>'+esc(q.getAttribute('data-title'))+'</span><em>'+esc(seen[i] ? answerOf(q.getAttribute('data-q')) : '')+'</em></button></li>';
  }).join('');
}
function validate(i){
  var id = QS[i].getAttribute('data-q');
  if (id === 'when') { if (!S.date) return '행사일을 선택해 주세요.'; if (S.date < TODAY) return '행사일이 오늘보다 이전입니다. 날짜를 다시 확인해 주세요.'; }
  if (id === 'people' && !(S.people > 0)) return '참석 인원을 입력해 주세요.';
  if (id === 'package' && !D.find(P.packages, S.pkg)) return '패키지를 선택해 주세요.';
  return '';
}
function go(i, o){
  i = Math.max(0, Math.min(QS.length - 1, i));
  cur = i; seen[i] = true;
  QS.forEach(function(q, k){ q.hidden = k !== i; q.classList.toggle('on', k === i); });
  var q = QS[i], last = i === QS.length - 1;
  $('#pg-ch').textContent = q.getAttribute('data-ch');
  $('#pg-n').textContent = pad(i + 1) + ' / ' + pad(QS.length);
  $('#pg-fill').style.width = ((i + 1) / QS.length * 100) + '%';
  $('#pg-bar').setAttribute('aria-valuenow', i + 1); $('#pg-bar').setAttribute('aria-valuemax', QS.length);
  $$('[data-nav="prev"]').forEach(function(b){ b.disabled = i === 0; });
  $$('[data-nav="next"]').forEach(function(b){ b.hidden = last; });
  $('#q-err').textContent = ''; $('#result').hidden = true;
  renderSteps();
  if (!(o && o.silent)) { window.scrollTo({ top: $('.hero').offsetHeight, behavior: 'instant' }); var h = $('h2', q); if (h) h.focus({ preventScroll: true }); }
}
document.addEventListener('keydown', function(e){
  if (e.key !== 'Enter' || e.isComposing) return;
  var el = e.target; if (!el.matches || !el.matches('#form .q input[type=text], #form .q input[type=number], #form .q input[type=tel], #form .q input[type=email]')) return;
  e.preventDefault();
  var b = cur === QS.length - 1 ? $('#submit') : $('.qnav [data-nav="next"]'); if (b) b.click();
});

/* ---------- 정적 목록 그리기 ---------- */''')
# Step 2 JS
t = rep(t, "  $('#c-center').innerHTML = P.centerpieces.map(function(c){ return '<option value=\"'+c.id+'\">'+esc(c.name)+(c.id === 'reco' ? ' (담당 팀장 기획)' : '')+'</option>'; }).join('');\n", '')
t = rep(t, "    4: tax ? [C.pay, C.files.biz.length, C.taxEmail, C.taxDate] : [C.pay],\n    5: [C.files.logo.length]\n  };",
        "    4: [S.moodColor, S.moodStyle, S.centerpiece],\n    5: [C.files.logo.length],\n    6: tax ? [C.pay, C.files.biz.length, C.taxEmail, C.taxDate] : [C.pay]\n  };")
t = rep(t, "(n === m ? '입력 완료' : n+' / '+m+' 입력');", "(n === m ? (k === '4' ? '선택 완료' : '입력 완료') : n+' / '+m+(k === '4' ? ' 선택' : ' 입력'));")
t = rep(t, "  add('화기 사용', C.fire); add('전기 사용량', C.power); add('결제 방식', C.pay);",
        "  add('화기 사용', C.fire); add('전기 사용량', C.power);\n  var mc = D.find(MOOD_COLOR, S.moodColor), ms = D.find(MOOD_STYLE, S.moodStyle), cp = D.find(P.centerpieces, S.centerpiece);\n  add('테이블 컬러', mc ? mc.name : ''); add('스타일', ms ? ms.name : ''); add('센터피스', cp ? cp.name + (cp.id === 'reco' ? ' (담당 팀장 기획)' : ' 컨셉') : '');\n  if (S.customConcept) rows.push(['특정 컨셉 요청', S.customText || '내용 미입력']);\n  add('결제 방식', C.pay);")
t = rep(t, "  var cp = D.find(P.centerpieces, S.centerpiece); rows.push(['센터피스', cp ? cp.name : '']);\n", '')
t = rep(t, "/* 드호 서류 보기 · 계좌번호 복사 */", '''/* 한 번에 한 항목만 펼치기 · 다음 항목으로 */
var ACC = $$('#view-check details.acc');
ACC.forEach(function(d){ d.addEventListener('toggle', function(){ if (d.open) ACC.forEach(function(o){ if (o !== d) o.open = false; }); }); });
document.addEventListener('click', function(e){
  var cn = e.target.closest('[data-cnext]'); if (!cn) return;
  var tg = $('#' + cn.getAttribute('data-cnext')); if (!tg) return;
  ACC.forEach(function(o){ o.open = (o === tg); });
  tg.scrollIntoView({ block: 'start', behavior: 'instant' });
});
/* 드호 서류 보기 · 계좌번호 복사 */''')
# 사업자등록증 고해상도 교체 + 세금계산서 발급 이메일
t = rep(t, 'img/deho-biz.png', 'img/deho-biz.jpg', 2)
t = rep(t, '.acct span{color:var(--mute);font-size:13.5px}', '.acct span{color:var(--mute);font-size:13.5px}\n.acct.plain{border-color:var(--line-2);background:transparent;padding:14px 20px}\n.acct.plain b{font-family:var(--body);font-size:18px;letter-spacing:0;margin:3px 0 0}')
t = rep(t, '        <span class="note" id="acct-msg" style="margin:0" role="status"></span>',
        '        <div class="acct plain"><div><small>세금계산서 발급 이메일</small><b id="tax-mail">deho@dehostyle.co.kr</b></div><button type="button" class="btn-ghost" id="mail-copy">이메일 복사</button></div>\n        <span class="note" id="acct-msg" style="margin:0" role="status"></span>')
t = rep(t, "  if (e.target.id === 'acct-copy') {", """  if (e.target.id === 'mail-copy') {
    var mm = $('#acct-msg'), addr = $('#tax-mail').textContent.trim();
    var mfail = function(){ mm.textContent = '복사가 막혀 있습니다. 이메일 주소를 길게 눌러 직접 복사해 주세요.'; };
    try { navigator.clipboard.writeText(addr).then(function(){ mm.textContent = '세금계산서 발급 이메일을 복사했습니다.'; }, mfail); } catch (err2) { mfail(); }
    return;
  }
  if (e.target.id === 'acct-copy') {""")
t = rep(t, "  .acct b{font-size:22px}\n}", "  .acct b{font-size:22px}\n  .acct.plain b{font-size:16px}\n  .acc .t2{grid-template-columns:repeat(2,minmax(0,1fr))}\n}")
# 클릭 핸들러 안의 지역 변수 cur 가 질문 번호 cur 를 가리는 문제 방지
t = rep(t, "    var cur = Number(getK(key)) || 0, next = Math.max(min, cur + Number(b.getAttribute('data-step')));", "    var was = Number(getK(key)) || 0, next = Math.max(min, was + Number(b.getAttribute('data-step')));")
t = rep(t, "build(); buildCheck(); renderMenu(); update(); showView();", "applyAddress(); build(); buildCheck(); renderMenu(); update(); go(0, { silent: true }); showView();")

# 일정 질문: 시간 초과·야간 작업비 금액을 바로 보여 준다 + 넓은 화면에서는 견적 내역을 펼쳐 둔다
t = rep(t, "  if (r.meta.overtimeH > 0) tn.push('기본 3시간을 ' + r.meta.overtimeH + '시간 넘어 초과 비용이 붙습니다');\n  if (r.meta.nightH > 0) tn.push('세팅·철수 시간 중 ' + r.meta.nightH + '시간이 야간(오후 9시~오전 9시)에 걸립니다');",
        """  var lo = r.lines.filter(function(l){ return l.label === '시간 초과'; })[0], ln = r.lines.filter(function(l){ return l.label === '야간 작업'; })[0];
  if (r.meta.overtimeH > 0) tn.push('기본 3시간을 ' + r.meta.overtimeH + '시간 넘어 시간 초과 비용 ' + (lo ? won(lo.amount) : '') + '이 포함됩니다');
  if (r.meta.nightH > 0) tn.push('세팅·철수 시간 중 ' + r.meta.nightH + '시간이 야간(오후 9시~오전 9시)이라 야간 작업비' + (ln && ln.amount !== null ? ' ' + won(ln.amount) + '이 포함됩니다' : '는 상담 후 확정됩니다'));""")
t = rep(t, "applyAddress(); build(); buildCheck(); renderMenu(); update(); go(0, { silent: true }); showView();", "applyAddress(); build(); buildCheck(); renderMenu(); update(); go(0, { silent: true }); showView();\nif (window.matchMedia && window.matchMedia('(min-width: 981px)').matches) $('.brk').open = true;")
# 세팅 장소 수
t = rep(t, "cateringTables:1, tablecloths:0, servers:0,", "spots:1, cateringTables:1, tablecloths:0, servers:0,")
t = rep(t, "  S.people = Math.max(0, Math.floor(Number(S.people) || 0));", "  S.people = Math.max(0, Math.floor(Number(S.people) || 0));\n  if (!(S.spots >= 1) && document.activeElement !== $('#q-spots')) S.spots = 1;")
# 지역: 주행거리 기준
r0 = t.index("  $('#region-list').innerHTML"); r1 = t.index("  $('#people-quick').innerHTML")
t = t[:r0] + t[r1:]
t = rep(t, "start:18, end:21, region:'seoul', address:'', stairs:0,", "start:18, end:21, km:'', kmBasis:'', address:'서울 강남구 테헤란로 000', stairs:0,")
t = rep(t, "  else if (type === 'int') { v = Math.floor(Number(el.value)); if (!isFinite(v) || v < 0) v = 0; }", "  else if (type === 'int') { v = Math.floor(Number(el.value)); if (!isFinite(v) || v < 0) v = 0; }\n  else if (type === 'num') { v = el.value === '' ? '' : Number(el.value); if (v !== '' && (!isFinite(v) || v < 0)) v = ''; }")
t = rep(t, "  if (key === 'start') { S.end = Math.min(24, v + 3); }", "  if (key === 'start') { S.end = Math.min(24, v + 3); }\n  if (key === 'address') applyAddress();")
t = rep(t, "  $$('#people-quick button').forEach(", """  var kn = $('#n-km');
  if (r.meta.distKnown) { kn.textContent = '과천 본사에서 주행거리 ' + kmText(r.meta.kmRaw) + (S.kmBasis ? ' (' + S.kmBasis + ' 기준)' : '') + ' · 지역 추가 출장비 ' + won(r.meta.distFee); kn.className = 'kmres ' + (r.meta.distFee === 0 ? 'ok' : 'fee'); }
  else { kn.textContent = S.address.trim() ? '이 주소는 담당자가 주행거리를 확인한 뒤 출장비를 안내해 드립니다.' : ''; kn.className = 'kmres'; }
  $$('#people-quick button').forEach(""")
t = rep(t, "['장소', (region ? region.label : '') + (S.address ? ' · ' + S.address : '')]", "['장소', placeText(r)]")
t = rep(t, "hourKo(S.start) + '~' + endLabel + ' · ' + (region ? region.label : '');", "hourKo(S.start) + '~' + endLabel + ' · ' + placeText(r);")
t = rep(t, "(p ? p.name : '패키지 미선택')+' '+S.people+'명', (region ? region.label : '')].join(' · ');", "(p ? p.name : '패키지 미선택')+' '+S.people+'명', placeText(R)].join(' · ');")
# 고객에게 따로 보내는 링크: #step1 은 견적 구성만, #step2 는 체크사항만 보인다(상단 탭 숨김). #quote / #check 는 두 탭이 모두 보이는 검토용.
t = rep(t, "  var v = (location.hash === '#check') ? 'check' : 'quote';", """  var hs = location.hash, v = (hs === '#check' || hs === '#step2') ? 'check' : 'quote', solo = (hs === '#step1' || hs === '#step2');
  $('.views').hidden = solo;
  $('#hero-h1').innerHTML = v === 'check' ? '예약해 주셔서 감사합니다<br><b>행사 준비를 시작합니다</b>' : '행사에 꼭 맞는 케이터링을<br><b>제안해 드립니다</b>';
  $('#hero-lead').textContent = v === 'check' ? '아래 항목을 알려주시면 드호가 행사에 맞춰 준비하겠습니다.' : '몇 가지만 알려주시면 예상 견적을 바로 보여드리고, 담당자가 확인한 뒤 확정 견적서를 보내드립니다.';""")
t = rep(t, "if (hs === '#check' || hs === '#quote') { showView();", "if (hs === '#check' || hs === '#quote' || hs === '#step1' || hs === '#step2') { showView();")
# 렌탈: 주요 품목 뒤에 '더 보기'로 나머지 품목
r0 = t.index("  $('#rental-list').innerHTML = P.rental.map(function(r){"); r1 = t.index("  $('#consult-list').innerHTML")
t = t[:r0] + """  /* 렌탈 품목 사진과 컬러(금액과 무관한 안내용). 사진이 없는 품목은 칸만 비워 둔다. */
  var CLR = { '화이트': '#F6F3EC', '블랙': '#1C1B1A', '골드': '#C8A24B', '실버': '#B9BCC0' };
  var WB = ['화이트', '블랙'];
  var RENT_VIEW = { round10: { img: 'rt-round', colors: WB }, round6: { img: 'rt-round', colors: WB }, rect: { img: 'rt-rect', colors: WB }, bar: { img: 'rt-bar', colors: WB },
    chairH: { img: 'rt-chairh', colors: WB, note: '의자 커버 포함' }, chairB: { img: 'rt-chairb', colors: ['골드', '화이트', '실버', '블랙'] }, stool1: { img: 'rt-stool1' }, stool3: { img: 'rt-stool3' } };
  var rentRow = function(r){
    var v = RENT_VIEW[r.id] || {};
    var th = v.img ? '<span class="rth"><img src="img/'+v.img+'.webp" alt="" loading="lazy" width="96" height="64"></span>' : '<span class="rth none" aria-hidden="true"></span>';
    var cl = (v.note || v.colors) ? '<span class="cl">' + (v.note ? '<em>'+esc(v.note)+'</em>' : '') + (v.colors || []).map(function(c){ return '<span><i style="background:'+CLR[c]+'"></i>'+c+'</span>'; }).join('') + '</span>' : '';
    return '<div class="qty rt">'+th+'<div class="nm"><b>'+esc(r.name)+'</b>'+cl+'</div><span class="u num">개당 '+won(r.price)+'</span>'+stepper('rental.'+r.id, r.name, 0, r.id.indexOf('chair') === 0 ? 10 : 1)+(r.colors ? '<div class="rcsel" data-rc="'+r.id+'" hidden></div>' : '')+'</div>';
  };
  var rentMain = P.rental.filter(function(r){ return !r.more; }), rentMore = P.rental.filter(function(r){ return r.more; });
  $('#rental-list').innerHTML = rentMain.map(rentRow).join('') + (rentMore.length ? '<details class="moreitems" id="rental-more"><summary><span>더 보기 · 몽골텐트, 스툴 의자, 바 의자</span><span class="chev"></span></summary>' + rentMore.map(rentRow).join('') + '</details>' : '');
""" + t[r1:]
# ---------- Step 2도 한 화면에 한 가지씩 + 마지막에 전체 확인 ----------
import re as _re
QT = {'1': ('행사장에는 어떻게 도착하면 될까요?', '주차와 세팅 시간, 장소 사진을 알려주시면 동선을 미리 준비합니다.'),
      '2': ('어떤 분들이 참석하시나요?', '연령대와 성별 비율에 맞춰 메뉴 구성을 조정합니다.'),
      '3': ('현장에는 무엇이 준비되어 있나요?', '정수기와 테이블, 조리 공간, 화기와 전기 사용 여부입니다.'),
      '4': ('어떤 분위기로 준비할까요?', '테이블 컬러와 스타일, 센터피스를 골라주시면 그대로 준비합니다. 모두 추가 금액이 없습니다.'),
      '5': ('로고 파일과 전달 사항이 있으신가요?', '로고를 보내주시면 전자액자와 로고 픽을 준비합니다.'),
      '6': ('결제는 어떻게 하시나요?', '입금 계좌와 드호 서류를 확인하실 수 있습니다.')}
def _sec(m):
    n = m.group(1); q = QT[n]
    return '<section class="q cq%s" id="c-%s" data-title="%s"%s>\n    <header><h2 tabindex="-1">%s</h2><p class="hint">%s</p></header>\n    <div class="acc-b">' % (' on' if n == '1' else '', n, m.group(2), '' if n == '1' else ' hidden', q[0], q[1])
t, n_sec = _re.subn(r'<details class="acc" id="c-(\d)"(?: open)?>\s*<summary><span class="no">\d+</span><span class="ti"><b>(.*?)</b><small>.*?</small></span><span class="st" id="st-\d"></span><span class="chev"></span></summary>\s*<div class="acc-b">', _sec, t)
assert n_sec == 6, n_sec
c0 = t.index('<div class="cwrap" id="view-check"'); c1 = t.index('<dialog class="dv" id="doc-view"')
blk = t[c0:c1]
assert blk.count('    </div>\n  </details>') == 6, blk.count('    </div>\n  </details>')
blk = blk.replace('    </div>\n  </details>', '    </div>\n  </section>')
blk, n_cn = _re.subn(r'[ \t]*<div class="cnext">.*?</div>\n', '', blk); assert n_cn == 5, n_cn
a = blk.index('  <div class="cintro">'); b = blk.index('  <section class="q cq on" id="c-1"')
blk = blk[:a] + """  <div class="cintro">
    <p class="ev" id="c-event"></p>
    <p>모르는 내용은 비워 두고 넘어가셔도 됩니다. 담당자가 다시 여쭤보겠습니다.</p>
  </div>
  <div class="prog"><b id="cpg-ch"></b><span class="num" id="cpg-n"></span></div>
  <div class="pbar"><i id="cpg-fill"></i></div>

""" + blk[b:]
blk = rep(blk, '  <button type="button" class="cta" id="c-submit">체크사항 보내기</button>', """  <section class="q cq" id="c-7" data-title="확인" hidden>
    <header><h2 tabindex="-1">입력하신 내용을 정리했습니다</h2><p class="hint">고치고 싶은 항목은 '수정'을 누르시면 그 화면으로 이동합니다. 비어 있는 항목은 담당자가 다시 여쭤보겠습니다.</p></header>
    <div id="c-review"></div>
  </section>

  <div class="qnav cnav"><button type="button" class="pv" data-cnav="prev">이전</button><span><button type="button" class="nx" data-cnav="next">다음</button><button type="button" class="nx" id="c-submit" hidden>체크사항 보내기</button></span></div>
  <p class="note ok" id="c-done" hidden>보내주셔서 감사합니다. 담당자가 확인한 뒤 연락드리겠습니다.</p>""")
t = t[:c0] + blk + t[c1:]
t = rep(t, '.row.wide{grid-template-columns:minmax(0,1fr)}', """.row.wide{grid-template-columns:minmax(0,1fr)}
.cwrap{min-height:100vh}
.cwrap .prog{margin-top:8px}
.cintro .ev{margin-top:0}
.cq .acc-b{border:1px solid var(--line);background:var(--panel);padding:4px 22px 12px}
.rv{border:1px solid var(--line);background:var(--panel);margin-top:10px}
.rv-h{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 20px;border-bottom:1px solid var(--line)}
.rv-h b{font-weight:500}
.rv-h i{font-family:var(--display);font-style:italic;color:var(--gold);margin-right:12px;font-size:14px}
.rv-h button{background:transparent;border:0;color:var(--gold);cursor:pointer;font-size:13.5px;padding:4px 0}
.rv-h button:hover{text-decoration:underline}
.rv dl{display:grid;grid-template-columns:170px minmax(0,1fr);gap:8px 16px;margin:0;padding:14px 20px 16px}
.rv dt{color:var(--mute);font-size:13.5px}
.rv dd{margin:0}
.rv dd.none{color:var(--dim)}
@media (max-width:980px){.qnav.cnav{display:flex}}
@media (max-width:720px){.rv dl{grid-template-columns:104px minmax(0,1fr)}.cq .acc-b{padding:4px 16px 10px}}""")
t = rep(t, "    var n = s[k].filter(Boolean).length, m = s[k].length, el = $('#st-'+k);", "    var n = s[k].filter(Boolean).length, m = s[k].length, el = $('#st-'+k);\n    if (!el) return;")
t = rep(t, "renderCheckEvent(); syncInputs(); checkStatus(); }", "renderCheckEvent(); syncInputs(); checkStatus(); cgo(ccur, { silent: true }); }")
t = rep(t, "/* 한 번에 한 항목만 펼치기 · 다음 항목으로 */", """/* Step 2: 한 화면에 한 가지씩, 마지막 화면에서 전체 내용 확인 */
var CQ = $$('#view-check .cq'), ccur = 0;
var RV = [['장소와 도착', ['주차 위치', '세팅 도착 가능 시간', '장소 사진']], ['참석자', ['연령대', '성별 비율']], ['현장 설비', ['정수기', '케이터링 테이블', '조리 장소·테이블', '조리 공간 사진', '화기 사용', '전기 사용량']],
  ['스타일', ['테이블 컬러', '스타일', '센터피스', '특정 컨셉 요청']], ['로고와 전달 사항', ['로고 파일', '전달 사항']], ['결제와 서류', ['결제 방식', '사업자등록증', '계산서 메일', '발행 희망일']]];
function renderReview(){
  var r = checkResult(), map = {}; r.rows.forEach(function(x){ map[x[0]] = x[1]; });
  $('#c-review').innerHTML = RV.map(function(g, i){
    return '<div class="rv"><div class="rv-h"><b><i>'+pad(i+1)+'</i>'+esc(g[0])+'</b><button type="button" data-cgo="'+i+'">수정</button></div><dl>' + g[1].filter(function(l){ return l in map; }).map(function(l){
      var v = map[l], none = (v === '미입력' || v === '미첨부' || v === '');
      return '<dt>'+esc(l)+'</dt><dd'+(none ? ' class="none"' : '')+'>'+esc(none ? '입력 전' : v)+'</dd>';
    }).join('') + '</dl></div>';
  }).join('');
}
function cgo(i, o){
  i = Math.max(0, Math.min(CQ.length - 1, i)); ccur = i;
  var last = i === CQ.length - 1;
  CQ.forEach(function(q, k){ q.hidden = k !== i; q.classList.toggle('on', k === i); });
  $('#cpg-ch').textContent = CQ[i].getAttribute('data-title');
  $('#cpg-n').textContent = pad(i + 1) + ' / ' + pad(CQ.length);
  $('#cpg-fill').style.width = ((i + 1) / CQ.length * 100) + '%';
  $('[data-cnav="prev"]').disabled = i === 0; $('[data-cnav="next"]').hidden = last; $('#c-submit').hidden = !last;
  $('#c-result').hidden = true; $('#c-done').hidden = true;
  if (last) renderReview();
  if (!(o && o.silent)) { window.scrollTo({ top: $('.hero').offsetHeight, behavior: 'instant' }); var h = $('h2', CQ[i]); if (h) h.focus({ preventScroll: true }); }
}
document.addEventListener('click', function(e){
  var b = e.target.closest('button'); if (!b) return;
  if (b.hasAttribute('data-cnav')) { cgo(ccur + (b.getAttribute('data-cnav') === 'prev' ? -1 : 1)); return; }
  if (b.hasAttribute('data-cgo')) { cgo(Number(b.getAttribute('data-cgo'))); return; }
});
/* (이전 아코디언 방식의 잔여 코드) */""")
t = rep(t, "  $('#c-pane').innerHTML = html; $('#c-result').hidden = false; $('#c-result').scrollIntoView();", "  $('#c-pane').innerHTML = html; $('#c-result').hidden = false; $('#c-done').hidden = false; $('#c-done').scrollIntoView({ block: 'center' });")
t = rep(t, "테이블보 대여(개당 '+won(P.tablecloth)+')를 추가 안내하세요.", "테이블보만 대여(개당 '+won(P.tablecloth)+')를 추가 안내하세요.")

# ================= 2026-12-09 오후: 렌탈 컬러 선택(스텝2) · 흰 바탕 제안서 =================
import json as _json
MENU_IMG = _json.load(io.open('patch/menu_img.json', encoding='utf-8'))
PAPER_CSS = io.open('patch/paper.css', encoding='utf-8').read()
# --- 렌탈 품목 컬러: 고객이 고르거나 드호 추천에 맡긴다 ---
t = rep(t, "  var rentRow = function(r){\n", "  D.RENT_VIEW = RENT_VIEW;\n  var rentRow = function(r){\n")
t = rep(t, '<div class="ct"><div class="tiles t2" id="mood-color"></div></div></div>\n',
        '<div class="ct"><div class="tiles t2" id="mood-color"></div></div></div>\n      <div class="row" id="c-rentcolor-row" hidden><div class="lb"><b>렌탈 품목 컬러</b><small>어떤 컬러든 추가 금액이 없습니다. 드호 추천으로 두시면 행사 분위기에 맞춰 정해 드립니다.</small></div><div class="ct" id="c-rentcolor"></div></div>\n')
t = rep(t, "add('테이블 컬러', mc ? mc.name : ''); add('스타일', ms ? ms.name : '');", "add('테이블 컬러', mc ? mc.name : ''); var rct = rentColorText(); if (rct) rows.push(['렌탈 품목 컬러', rct]); var rco = rentColorItems().filter(function(r){ return rcState().rc[r.id] === '기타 컬러'; }); if (rco.length) warn.push('렌탈 품목에 기타 컬러 요청이 있습니다. 렌탈협력사에 준비 가능 여부를 확인하세요: ' + rco.map(function(r){ return r.name + ' ' + (S.rcx[r.id] || '(컬러 미입력)'); }).join(', ')); add('스타일', ms ? ms.name : '');")
t = rep(t, "['스타일', ['테이블 컬러', '스타일', '센터피스', '특정 컨셉 요청']]", "['스타일', ['테이블 컬러', '렌탈 품목 컬러', '스타일', '센터피스', '특정 컨셉 요청']]")
t = rep(t, "  if (last) renderReview();\n", "  if (i === 3) renderRentColors();\n  if (last) renderReview();\n")
t = rep(t, "function renderReview(){\n", """function rcState(){ S.rc = S.rc || {}; S.rcx = S.rcx || {}; return S; }
function rentColorItems(){ return P.rental.filter(function(r){ return S.rental && S.rental[r.id] > 0 && r.colors; }); }
function rcChips(r, prefix){
  var cur = rcState().rc[r.id] || '드호 추천';
  return '<div class="choice">'+['드호 추천'].concat(r.colors, ['기타 컬러']).map(function(c){ return '<label class="chip"><input type="radio" name="'+prefix+r.id+'" value="'+c+'"'+(c === cur ? ' checked' : '')+'>'+c+'</label>'; }).join('')+'</div>'+
    (cur === '기타 컬러' ? '<input type="text" class="rc-o" data-rc="'+r.id+'" maxlength="30" placeholder="원하는 컬러 (예: 네이비)" aria-label="'+esc(r.name)+' 원하는 컬러" value="'+esc(S.rcx[r.id] || '')+'">' : '');
}
/* 스텝1 렌탈 목록: 수량이 1개 이상인 품목 아래에만 컬러 선택이 보인다 */
function syncRentColors(force){
  rcState();
  Array.prototype.forEach.call(document.querySelectorAll('.rcsel'), function(el){
    var id = el.getAttribute('data-rc'), r = D.find(P.rental, id), on = !!(S.rental && S.rental[id] > 0), sig = (S.rc[id] || '') + '|' + on;
    el.hidden = !on;
    if (on && (force || el.getAttribute('data-sig') !== sig)) { el.innerHTML = '<span class="rcl">컬러</span>' + rcChips(r, 'c_rcA_'); el.setAttribute('data-sig', sig); }
  });
}
function renderRentColors(){
  var its = rentColorItems(), row = $('#c-rentcolor-row'); if (!row) return; row.hidden = !its.length;
  $('#c-rentcolor').innerHTML = its.map(function(r){
    return '<div class="rc"><span class="rc-n">'+esc(r.name)+'</span>'+rcChips(r, 'c_rc_')+'</div>';
  }).join('') + (its.some(function(r){ return rcState().rc[r.id] === '기타 컬러'; }) ? '<p class="note" style="margin-top:4px">기타 컬러는 준비 가능 여부를 담당자가 확인한 뒤 안내해 드립니다.</p>' : '');
}
function rentColorValue(r){ var v = rcState().rc[r.id] || '드호 추천'; return v === '기타 컬러' ? '기타 컬러(' + (S.rcx[r.id] || '컬러 미입력') + ')' : v; }
function rentColorText(){ return rentColorItems().map(function(r){ return r.name + ' → ' + rentColorValue(r); }).join(' / '); }
document.addEventListener('change', function(e){
  var el = e.target, m = el && el.name && /^c_rc(A?)_(.+)$/.exec(el.name); if (!m) return;
  rcState().rc[m[2]] = el.value; var box = el.closest('.rcsel, #c-rentcolor'), f;
  syncRentColors(true); renderRentColors();
  f = box && box.querySelector('.rc-o[data-rc="'+m[2]+'"]'); if (!f && box && box.id === 'c-rentcolor') f = document.querySelector('#c-rentcolor .rc-o[data-rc="'+m[2]+'"]'); if (f) f.focus();
});
document.addEventListener('input', function(e){ var el = e.target; if (el && el.classList && el.classList.contains('rc-o')) rcState().rcx[el.getAttribute('data-rc')] = el.value.trim(); });
function renderReview(){
""")
# --- 고객이 받는 제안서: 흰 바탕 + 메뉴 사진 ---
a = t.index("  var c = '<article class=\"doc\"><div class=\"dh\"><div><span class=\"mark\">DEHO STYLE</span><h3>케이터링 예상 견적 제안서</h3>"); b = t.index("  $('#pane-c').innerHTML = c;\n") + len("  $('#pane-c').innerHTML = c;\n")
t = t[:a] + """  var cat = p ? D.find(P.categories, p.cat) : null;
  var menuHtml = p ? p.menu.map(function(g){
    return '<div class="mgrp"><h5>'+esc(g[0])+'</h5><ul class="mg">'+g[1].map(function(n){ var f = (MENU_IMG[n] || [])[0]; return '<li><span class="mi">'+(f ? '<img src="img/'+f+'.webp" alt="">' : '')+'</span><b>'+esc(n)+'</b></li>'; }).join('')+'</ul></div>';
  }).join('') : '';
  var c = '<div class="pact"><span class="note" id="paper-msg" style="margin:0"></span><button type="button" class="btn-ghost" id="paper-save" hidden>제안서 파일로 저장</button><button type="button" class="btn-ghost" id="paper-print" hidden>인쇄 · PDF로 저장</button></div>'+
    '<article class="paper" id="paper"><header class="ph"><div><span class="pm">DEHO STYLE</span><h3>케이터링 예상 견적 제안서</h3><p class="ps">Enterprise Catering &amp; Event Directing</p></div><div class="pr2">작성일 '+dateKo(TODAY)+'<br>제안 번호 DH-'+TODAY.slice(2).replace(/-/g,'')+'-시안</div></header>'+
    '<section class="pg2"><div><h4>행사 개요</h4><dl class="kv">'+kv.map(function(x){ return '<dt>'+x[0]+'</dt><dd>'+esc(x[1])+'</dd>'; }).join('')+'</dl></div>'+(cat && cat.img ? '<figure class="pf"><img src="'+cat.img+'" alt="'+esc(cat.name)+' 연출 예시"></figure>' : '')+'</section>'+
    '<h4>선택하신 구성</h4><dl class="kv">'+sel.map(function(x){ return '<dt>'+x[0]+'</dt><dd>'+esc(x[1])+'</dd>'; }).join('')+'</dl>'+
    (menuHtml ? '<h4>메뉴 · '+esc(p.name)+'</h4>'+menuHtml+'<p class="pn">사진은 드호 메뉴 안내서의 예시 이미지입니다. 메뉴는 계절과 행사 성격에 따라 일부 변경될 수 있습니다.</p>' : '')+
    '<h4>예상 견적</h4><table class="tbl"><tbody>'+rowsHtml+
    '<tr class="sum"><td>공급가액</td><td class="num">'+won(r.supply)+'</td></tr><tr class="sum"><td>부가세 10%</td><td class="num">'+won(r.vat)+'</td></tr>'+
    '<tr class="tot"><td>합계 (부가세 포함)</td><td class="num">'+won(r.total)+'</td></tr></tbody></table>'+
    '<h4>안내</h4><ul class="plain">'+
    (r.days > 1 ? '<li>2일 이상 행사는 모든 항목을 일수만큼 계산했으며, 상담 후 조정될 수 있습니다.</li>' : '')+
    (r.meta.hasConsult ? '<li>상담 후 확정 항목은 합계에 포함되지 않았습니다. 담당자가 확인해 따로 안내해 드립니다.</li>' : '')+
    '<li>자동으로 계산한 예상 금액이며, 담당자 확인 후 확정 견적서를 보내드립니다.</li>'+
    '<li>기본 서비스 시간은 3시간이며, 행사 2~3시간 전에 도착해 세팅합니다.</li>'+
    '<li>예약은 행사 최소 1주일 전까지 부탁드립니다.</li>'+
    (S.request ? '<li>요청 사항: '+esc(S.request)+'</li>' : '')+
    '</ul><footer class="pfoot"><b>주식회사 드호</b> · 02-3416-0069 · deho@dehostyle.co.kr · www.dehostyle.com</footer></article>';
  $('#pane-c').innerHTML = c;
  paperActions((S.company || '예상견적') + '_' + S.date.replace(/-/g, ''));
""" + t[b:]
t = rep(t, "function selectionRows(){\n", "var MENU_IMG = " + _json.dumps(MENU_IMG, ensure_ascii=False) + """;
/* 제안서 저장 · 인쇄: 미리보기 화면에서는 파일 저장, 그 밖의 환경(홈페이지)에서는 브라우저 인쇄 */
function paperFile(){
  var root = $('#paper'), clone = root.cloneNode(true), live = root.querySelectorAll('img');
  Array.prototype.forEach.call(clone.querySelectorAll('img'), function(im, i){
    try { var s = live[i], cv = document.createElement('canvas'); cv.width = s.naturalWidth; cv.height = s.naturalHeight; cv.getContext('2d').drawImage(s, 0, 0); im.setAttribute('src', cv.toDataURL('image/jpeg', .86)); } catch (e) {}
  });
  return '<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>드호 케이터링 예상 견적 제안서</title><link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"><style>body{margin:0;padding:28px 12px;background:#ECE9E3;font-family:Pretendard,-apple-system,"Malgun Gothic","Apple SD Gothic Neo",sans-serif}.pbtn{max-width:860px;margin:0 auto 14px;text-align:right}.pbtn button{font:inherit;font-size:14px;padding:9px 18px;border:1px solid #1B1A18;background:#1B1A18;color:#fff;cursor:pointer}@media print{body{padding:0;background:#fff}.pbtn{display:none}}' + $('#paper-css').textContent + '</style></head><body><p class="pbtn"><button onclick="window.print()">인쇄 · PDF로 저장</button></p>' + clone.outerHTML + '</body></html>';
}
function paperActions(base){
  var msg = function(x){ var m = $('#paper-msg'); if (m) m.textContent = x; };
  if (window.claude && typeof window.claude.use === 'function') {
    window.claude.use('downloads').then(function(dl){
      var b = $('#paper-save'); if (!dl || !b) return; b.hidden = false;
      b.onclick = function(){ dl.save({ filename: '드호_예상견적제안서_' + base + '.html', data: paperFile() }).then(function(){ msg('저장했습니다. 파일을 열면 인쇄하거나 PDF로 저장할 수 있습니다.'); }, function(e){ msg(e && e.code === 'declined' ? '' : '이 화면에서는 저장할 수 없습니다.'); }); };
    }, function(){});
  } else {
    var pb = $('#paper-print'); if (pb) { pb.hidden = false; pb.onclick = function(){ window.print(); }; }
  }
}
function selectionRows(){
""")
t = rep(t, "  rows.push(['기본 브랜딩', br.length ? br.join(', ') : '사용 안 함']);\n", "  rows.push(['기본 브랜딩', br.length ? br.join(', ') : '사용 안 함']);\n  var rct0 = rentColorText(); if (rct0) rows.push(['렌탈 컬러', rct0]);\n")
# --- 담당자 확인 목록: 아래에 고객이 받은 제안서 + 맨 아래 '견적서 바로 만들기' ---
t = rep(t, "  $('#pane-s').innerHTML = s;\n", """  $('#pane-s').innerHTML = s +
    '<div class="ps-sec"><div class="flag-h"><b>고객이 받은 제안서</b><span>고객 화면과 같은 내용</span></div>' + $('#paper').outerHTML.replace(' id="paper"', '') + '</div>' +
    '<div class="xl-act"><button type="button" class="btn-xl" id="mk-xlsx">견적서 바로 만들기</button><p class="note" id="xlsx-msg" role="status">드호 양식의 엑셀 견적서가 만들어집니다(견적 · 메뉴 이미지 · 참고 칸 · 안내 · 계약서 · 렌탈 · 주류). 수량과 단가를 고치면 합계가 다시 계산됩니다.</p></div>';
  $('#mk-xlsx').addEventListener('click', function(){ makeXlsx(r); });
""")
t = rep(t, "function selectionRows(){\n", """/* 견적서(엑셀) 바로 만들기: 버튼을 누를 때 생성기를 불러와 브라우저에서 파일을 만든다 */
var xlReady = null;
function loadScript(src){ return new Promise(function(res, rej){ var s = document.createElement('script'); s.src = src; s.onload = function(){ res(); }; s.onerror = function(){ rej(new Error('load')); }; document.head.appendChild(s); }); }
function xlLoad(){
  return xlReady || (xlReady = Promise.all([window.ExcelJS ? null : loadScript('https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js'), window.DEHO_XL ? null : loadScript('xlq.js')]).catch(function(e){ xlReady = null; throw e; }));
}
function xlImage(name, w, h, opt){
  opt = opt || {}; w = Math.round(w); h = Math.round(h);
  var src = 'img/' + name, tmp = null;
  if (name.charAt(0) === '@') {   /* 고객이 체크사항에서 올린 파일(이미지일 때만) */
    var f = name === '@logo' ? C.files.logo[0] : name === '@biz' ? C.files.biz[0] : C.files.photos[Number(name.slice(6))];
    if (!f || !/^image\//.test(f.type || '')) return Promise.resolve(null);
    src = tmp = URL.createObjectURL(f);
  }
  return new Promise(function(res){
    var im = new Image();
    im.onload = function(){
      try {
        var cv = document.createElement('canvas'), g, k, dw, dh, iw = im.naturalWidth, ih = im.naturalHeight;
        if (opt.mode === 'raw') { cv.width = iw; cv.height = ih; cv.getContext('2d').drawImage(im, 0, 0); }
        else {
          cv.width = w; cv.height = h; g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
          if (opt.mode === 'tile') {   /* 메뉴 사진 + 아래에 메뉴명(한글 · 영문) */
            var ph = Math.round(opt.photoH * 2); k = Math.max(w / iw, ph / ih); dw = iw * k; dh = ih * k;
            g.save(); g.beginPath(); g.rect(0, 0, w, ph); g.clip(); g.drawImage(im, (w - dw) / 2, (ph - dh) / 2, dw, dh); g.restore();
            var fit = function(txt, font, size, min){ do { g.font = font.replace('#', size); if (g.measureText(txt).width <= w - 6) break; size -= 1; } while (size > min); };
            g.textBaseline = 'alphabetic'; g.fillStyle = '#1B1A18'; fit(opt.ko, '500 #px Pretendard, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif', 25, 16); g.fillText(opt.ko, 2, ph + 36);
            g.fillStyle = '#8E877C'; fit(opt.en || '', '#px Georgia, serif', 20, 13); g.fillText(opt.en || '', 2, ph + 68);
          } else { k = opt.mode === 'contain' ? Math.min(w / iw, h / ih) : Math.max(w / iw, h / ih); dw = iw * k; dh = ih * k; g.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh); }
        }
        res(cv.toDataURL('image/jpeg', .88).split(',')[1]);
      } catch (e) { res(null); }
      if (tmp) URL.revokeObjectURL(tmp);
    };
    im.onerror = function(){ if (tmp) URL.revokeObjectURL(tmp); res(null); }; im.src = src;
  });
}
function xlData(r){
  var p = D.find(P.packages, S.pkg), ages = Object.keys(C.age || {}).filter(function(k){ return C.age[k]; }), st = JSON.parse(JSON.stringify(S)), dp = {}; st.today = TODAY; P.dishes.forEach(function(d){ dp[d.id] = d.price; });
  var chk = { parking: C.parking, arrive: C.arrive, age: ages, gender: C.gender, water: C.water, table: C.table, cloth: C.cloth, cook: C.cook, cookMemo: C.cookMemo, fire: C.fire, power: C.power, pay: C.pay, memo: C.memo,
    files: { photos: C.files.photos.length, logo: C.files.logo.length ? (C.files.logo[0].name || C.files.logo.length + '개 첨부') : '' } };
  return { state: st, check: chk, result: r, pkg: p, category: D.find(P.categories, p.cat), region: D.find(P.regions, S.region), centerpiece: D.find(P.centerpieces, S.centerpiece) || null, flowerMain: D.find(P.flowerMain, S.flowerMain) || null,
    labels: { moodColor: (D.find(MOOD_COLOR, S.moodColor) || {}).name || '', moodStyle: (D.find(MOOD_STYLE, S.moodStyle) || {}).name || '', sandwich: p.sandwich ? ((D.find(SANDWICH, S.sandwich) || {}).name || '') : '', sign: (D.find(SIGN, S.logoSign) || {}).name || '' },
    fixed: P.fixed, setupHours: p.dinner ? P.setupHoursDinner : P.setupHours, menuImg: MENU_IMG,
    price: { dishSet: dp.dinner * 2 + dp.cutlery + dp.glass * (p.id === 'dinnerS' ? 2 : 1), photo: P.photo, video: P.video, server: P.server, cateringTable: P.cateringTable, cleaning: P.cleaning, rentalFreight: P.rentalFreightFrom, rentalLabor: P.rentalLabor, overtime: P.overtimePerHour } };
}
function makeXlsx(r){
  var btn = $('#mk-xlsx'), msg = function(x){ var m = $('#xlsx-msg'); if (m) m.textContent = x; };
  var inFrame = !!(window.claude && typeof window.claude.use === 'function'), dlP = inFrame ? window.claude.use('downloads') : Promise.resolve(null);
  var fname = '케이터링견적서_' + String(S.company || '고객사').replace(/[\\\\/:*?"<>|]/g, '').trim() + '_' + S.date.replace(/-/g, '') + '.xlsx';
  btn.disabled = true; msg('견적서를 만들고 있습니다…');
  xlLoad().then(function(){ return window.DEHO_XL.build(window.ExcelJS, xlData(r), xlImage); })
    .then(function(o){ if (o.info.calc.supply !== r.supply || o.info.calc.vat !== r.vat || o.info.calc.total !== r.total) throw { code: 'mismatch' }; return o.workbook.xlsx.writeBuffer(); })
    .then(function(buf){
      var blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      return dlP.then(function(dl){
        if (dl) return dl.save({ filename: fname, data: blob });
        if (inFrame) throw { code: 'unavailable' };
        var a = document.createElement('a'), u = URL.createObjectURL(blob); a.href = u; a.download = fname; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(u); }, 5000);
      });
    })
    .then(function(){ msg('견적서를 만들었습니다: ' + fname + ' (합계 ' + won(r.total) + ')'); },
          function(e){ var c = e && e.code; msg(c === 'declined' ? '저장을 취소했습니다. 다시 누르면 새로 만듭니다.' : c === 'mismatch' ? '합계가 프로그램 계산과 달라 파일을 만들지 않았습니다. 관리자에게 알려 주세요.' : '지금은 견적서를 만들 수 없습니다. 인터넷 연결을 확인한 뒤 다시 눌러 주세요.'); })
    .then(function(){ btn.disabled = false; });
}
function selectionRows(){
""")
t = '<style id="paper-css">\n' + PAPER_CSS + '</style>\n' + t
out = head + '\n' + mid + '\n' + t

# ================= 2026-12-09: Step 2 결제 · 계약 / Step 3 예약 확정 후 체크사항 (각각 다른 링크) =================
out = rep(out, '<a href="#check" id="nav-check"><i>Step 2</i>예약 확정 후 체크사항</a>', '<a href="#pay" id="nav-pay"><i>Step 2</i>결제 · 계약</a>\n  <a href="#check" id="nav-check"><i>Step 3</i>예약 확정 후 체크사항</a>')
_a = out.index('<section class="q cq" id="c-6"'); _b = out.index('<section class="q cq" id="c-7"')
pay = out[_a:_b]; out = out[:_a] + out[_b:]
pay = rep(pay, '<section class="q cq" id="c-6" data-title="결제와 서류" hidden>', '<section class="q pq on" id="c-6" data-title="결제와 계약">')
pay = rep(pay, '<header><h2 tabindex="-1">결제는 어떻게 하시나요?</h2><p class="hint">입금 계좌와 드호 서류를 확인하실 수 있습니다.</p></header>',
          '<header><h2 tabindex="-1">결제는 어떻게 하시나요?</h2><p class="hint">입금 계좌와 드호 서류를 확인하시고, 결제 방식을 알려주세요.</p></header>\n    <p class="policy">결제는 <b>100% 선입금</b>을 원칙으로 합니다. 100% 선입금이 어려우신 경우에는 상담 후 <b>50% 계약금 + 계약서 대체</b> 등으로 진행하실 수 있습니다.</p>')
pay = rep(pay, '<label class="chip"><input type="radio" name="c_pay" value="카드 결제">카드 결제</label></div></div></div>',
          '<label class="chip"><input type="radio" name="c_pay" value="카드 결제">카드 결제</label><label class="chip"><input type="radio" name="c_pay" value="계약서 작성">계약서 작성</label></div></div></div>\n      <div class="row" id="c-contractbox" hidden><div class="lb"><b>계약서 양식</b><small>드호 계약서 양식(워드 파일)을 내려받아 작성하고 날인하신 뒤 보내주세요.</small></div><div class="ct"><button type="button" class="btn-ghost" id="contract-dl">계약서 양식 내려받기</button> <span class="note" id="contract-msg" style="margin-left:8px" role="status"></span><p class="note">작성한 계약서는 deho@dehostyle.co.kr 또는 팩스 02-546-4415로 보내주시면 됩니다.</p></div></div>')
pay = rep(pay, '<small>세금계산서를 받으실 때만 서류가 필요합니다.</small>', '<small>세금계산서를 받으실 때는 사업자등록증이, 계약서로 진행하실 때는 계약서 양식이 필요합니다.</small>')
view_pay = ('<div class="cwrap" id="view-pay" hidden>\n  <div class="cintro">\n    <p class="ev" id="p-event"></p>\n    <p>결제 방식과 필요한 서류를 알려주시면 담당자가 확인한 뒤 안내해 드립니다.</p>\n  </div>\n  ' + pay +
            '  <div class="qnav cnav pnav"><span></span><span><button type="button" class="nx" id="p-submit">결제 정보 보내기</button></span></div>\n  <p class="note ok" id="p-done" hidden></p>\n  <section class="result" id="p-result" hidden><div id="p-pane"></div></section>\n</div>\n')
out = rep(out, '<div class="cwrap" id="view-check" hidden>', view_pay + '<div class="cwrap" id="view-check" hidden>')
# 화면 전환: #quote/#pay/#check(탭 보임) · #step1/#step2/#step3(해당 단계만)
_a = out.index("function showView(){"); _b = out.index("function setC(key, v){")
out = out[:_a] + """function showView(){
  var hs = location.hash, v = (hs === '#check' || hs === '#step3') ? 'check' : (hs === '#pay' || hs === '#step2') ? 'pay' : 'quote', solo = /^#step[123]$/.test(hs);
  $('.views').hidden = solo;
  $('#hero-h1').innerHTML = v === 'check' ? '예약해 주셔서 감사합니다<br><b>행사 준비를 시작합니다</b>' : v === 'pay' ? '결제와 계약을<br><b>안내해 드립니다</b>' : '행사에 꼭 맞는 케이터링을<br><b>제안해 드립니다</b>';
  $('#hero-lead').textContent = v === 'check' ? '아래 항목을 알려주시면 드호가 행사에 맞춰 준비하겠습니다.' : v === 'pay' ? '입금 계좌와 서류를 확인하시고 결제 방식을 알려주세요.' : '몇 가지만 알려주시면 예상 견적을 바로 보여드리고, 담당자가 확인한 뒤 확정 견적서를 보내드립니다.';
  $('#view-quote').hidden = v !== 'quote'; $('#view-pay').hidden = v !== 'pay'; $('#view-check').hidden = v !== 'check';
  var bar = $('.bar'); if (bar) bar.style.display = v === 'quote' ? '' : 'none';
  ['quote', 'pay', 'check'].forEach(function(k){ var n = $('#nav-' + k); if (k === v) n.setAttribute('aria-current', 'page'); else n.removeAttribute('aria-current'); });
  if (v !== 'quote') { renderCheckEvent(); syncInputs(); checkStatus(); }
  if (v === 'check') cgo(ccur, { silent: true });
}
window.addEventListener('hashchange', function(){ if (/^#(quote|pay|check|step[123])$/.test(location.hash)) { showView(); window.scrollTo({ top: $('.hero').offsetHeight, behavior: 'instant' }); } });
/* Step 2 결제 · 계약 */
function payRows(){
  var rows = [['결제 방식', C.pay || '미입력']];
  if (C.pay === '세금계산서 발행') rows.push(['사업자등록증', C.files.biz.length ? '첨부됨' : '미첨부'], ['계산서 메일', C.taxEmail || '미입력'], ['발행 희망일', C.taxDate ? dateKo(C.taxDate) : '미입력']);
  if (C.pay === '계약서 작성') rows.push(['계약서', '고객이 양식을 내려받아 작성 후 회신 (50% 계약금 + 계약서 대체는 상담 후 확정)']);
  return rows;
}
document.addEventListener('change', function(e){ var el = e.target; if (el && el.name === 'c_pay') { $('#c-contractbox').hidden = el.value !== '계약서 작성'; $('#p-done').hidden = true; $('#p-result').hidden = true; } });
document.addEventListener('click', function(e){
  var b = e.target.closest('button'); if (!b) return;
  if (b.id === 'p-submit') {
    var d = $('#p-done'), rows = payRows();
    if (!C.pay) { d.hidden = false; d.className = 'note warn'; d.textContent = '결제 방식을 골라 주세요.'; return; }
    d.className = 'note ok'; d.hidden = false; d.textContent = '결제 정보를 보냈습니다. 담당자가 확인한 뒤 안내해 드립니다. (시안에서는 실제로 전송되지 않습니다.)';
    $('#p-pane').innerHTML = '<article class="doc"><div class="dh"><div><span class="mark">DEHO STYLE</span><h3>결제 · 계약 접수 내용</h3></div><div class="r">담당자용 · 드호 내부<br>접수 '+dateKo(TODAY)+'</div></div><p style="margin:0 0 16px">'+esc($('#p-event').textContent)+'</p><dl class="kv">'+rows.map(function(x){ return '<dt>'+x[0]+'</dt><dd>'+esc(x[1])+'</dd>'; }).join('')+'</dl>'+
      (C.pay === '계약서 작성' ? '<p class="flag re" style="margin-top:18px">계약서로 진행을 원합니다. 100% 선입금이 원칙이므로 50% 계약금 + 계약서 대체 조건을 상담해 확정하세요.</p>' : '')+'</article>';
    $('#p-result').hidden = false; d.scrollIntoView({ block: 'center' });
  }
  if (b.id === 'contract-dl') {
    var m = $('#contract-msg'), inFrame = !!(window.claude && typeof window.claude.use === 'function'), dlP = inFrame ? window.claude.use('downloads') : Promise.resolve(null);
    b.disabled = true; m.textContent = '계약서 양식을 준비하고 있습니다…';
    (window.DEHO_CONTRACT ? Promise.resolve() : loadScript('contract.js')).then(function(){
      var bin = atob(window.DEHO_CONTRACT.b64), u8 = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      var blob = new Blob([u8], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }), name = window.DEHO_CONTRACT.name;
      return dlP.then(function(dl){
        if (dl) return dl.save({ filename: name, data: blob });
        if (inFrame) throw { code: 'unavailable' };
        var a = document.createElement('a'), u = URL.createObjectURL(blob); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(u); }, 5000);
      });
    }).then(function(){ m.textContent = '계약서 양식을 내려받았습니다.'; }, function(e){ m.textContent = (e && e.code === 'declined') ? '내려받기를 취소했습니다.' : '지금은 내려받을 수 없습니다. 담당자에게 요청해 주세요 (02-3416-0069).'; }).then(function(){ b.disabled = false; });
  }
});
""" + out[_b:]
out = rep(out, "  $('#c-event').textContent = [dateKo(S.date)", "  $('#p-event').textContent = $('#c-event').textContent = [dateKo(S.date)")
# Step 3(체크사항)에서는 결제 항목을 뺀다
out = rep(out, ", ['로고와 전달 사항', ['로고 파일', '전달 사항']], ['결제와 서류', ['결제 방식', '사업자등록증', '계산서 메일', '발행 희망일']]];", ", ['로고와 전달 사항', ['로고 파일', '전달 사항']]];")
out = rep(out, "  add('결제 방식', C.pay);\n  if (C.pay === '세금계산서 발행') { add('사업자등록증', C.files.biz.length ? '첨부됨' : ''); add('계산서 메일', C.taxEmail); add('발행 희망일', C.taxDate ? dateKo(C.taxDate) : ''); }\n", "")
out = rep(out, "견적 · 메뉴 이미지 · 참고 칸 · 안내 · 계약서 · 렌탈 · 주류", "견적 · 메뉴 이미지 · 참고 칸 · 안내 · 렌탈 · 주류")

# ================= 2026-12-09: 상단(히어로 하단 · 스텝 메뉴) 정리 — 사진과 메뉴의 경계를 분명하게 =================
out = rep(out, ".hero{position:relative;border-bottom:1px solid var(--line);background:#0B0B0A url('img/cp06.jpg') center 38%/cover no-repeat}",
          ".hero{position:relative;background:#0B0B0A url('img/cp06.jpg') center 38%/cover no-repeat}")
out = rep(out, ".hero::before{content:\"\";position:absolute;inset:0;background:linear-gradient(90deg,rgba(11,11,10,.96) 0%,rgba(11,11,10,.86) 46%,rgba(11,11,10,.55) 100%)}",
          ".hero::before{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,11,10,0) 0%,rgba(11,11,10,0) 45%,rgba(11,11,10,.9) 88%,#0B0B0A 100%),linear-gradient(90deg,rgba(11,11,10,.97) 0%,rgba(11,11,10,.9) 50%,rgba(11,11,10,.5) 100%)}\n"
          "@media (max-width:640px){.hero::before{background:linear-gradient(180deg,rgba(11,11,10,.8) 0%,rgba(11,11,10,.86) 55%,#0B0B0A 100%)}}")
out = rep(out, ".mark{font-family:var(--display);font-weight:700;letter-spacing:.22em;font-size:15px;color:var(--gold)}",
          ".mark{font-family:var(--display);font-weight:700;letter-spacing:.22em;font-size:15px;color:var(--gold);white-space:nowrap}")
out = rep(out, ".hero p.lead{max-width:34em;color:var(--mute);margin:0;font-size:16px}",
          ".hero p.lead{max-width:34em;color:rgba(243,236,223,.84);margin:0;font-size:16px}")
_v0 = out.index('.views{border-bottom:1px solid var(--line)'); _v1 = out.index('</div></nav>', _v0) + len('</div></nav>')
out = out[:_v0] + """.views{border-bottom:1px solid var(--line-2);background:var(--ink);position:sticky;top:0;z-index:6}
.views-in{max-width:1180px;margin:0 auto;padding:0 20px;display:flex;align-items:stretch}
.views a{position:relative;display:flex;align-items:center;gap:10px;padding:16px 0 15px;color:var(--mute);text-decoration:none;white-space:nowrap;font-size:15px;letter-spacing:-.01em;transition:color .15s}
.views a i{flex:none;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;border:1px solid var(--line-2);font:600 12px/1 var(--body);font-style:normal;color:var(--mute);font-variant-numeric:tabular-nums;transition:background .15s,border-color .15s,color .15s}
.views a em{font-style:normal}
.views a:hover{color:var(--cream)}
.views a:hover i{border-color:var(--gold);color:var(--gold)}
.views a[aria-current=page]{color:var(--cream);font-weight:600}
.views a[aria-current=page] i{background:var(--gold);border-color:var(--gold);color:#14120F}
.views a[aria-current=page]::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:2px;background:var(--gold)}
.views .vs{flex:none;align-self:center;width:36px;height:1px;background:var(--line-2);margin:0 16px}
@media (max-width:640px){
  .views-in{padding:0 16px;justify-content:space-between}
  .views a{font-size:13.5px;gap:7px;padding:14px 0 13px}
  .views a i{width:22px;height:22px;font-size:11.5px}
  .views a em{display:none}
  .views .vs{flex:1 1 0;width:auto;min-width:6px;margin:0 8px}
}
@media (max-width:350px){.views a{font-size:13px;gap:6px}.views .vs{min-width:4px;margin:0 5px}}
</style>
<nav class="views" aria-label="진행 단계"><div class="views-in">
  <a href="#quote" id="nav-quote" aria-current="page"><i><span class="sr">Step </span>1</i><span>견적 구성</span></a>
  <b class="vs" aria-hidden="true"></b>
  <a href="#pay" id="nav-pay"><i><span class="sr">Step </span>2</i><span>결제 · 계약</span></a>
  <b class="vs" aria-hidden="true"></b>
  <a href="#check" id="nav-check"><i><span class="sr">Step </span>3</i><span><em>예약 확정 후 </em>체크사항</span></a>
</div></nav>""" + out[_v1:]
# ================= 2026-12-09: 운영 연결 (patch/live_patch.py) =================
sys.path.insert(0, 'patch')
import live_patch
out = live_patch.apply(out, rep)
io.open('src/page.html', 'w', encoding='utf-8').write(out)
print('page.html', len(out))
