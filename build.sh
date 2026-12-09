#!/bin/sh
# 시안(index.html, 전송 없음)과 운영본(site/, 접수 서버로 전송)을 함께 만든다.
set -e
cd /home/claude/quote
python3 patch/assemble.py
python3 server/build_server.py "$(cat server/sites.json 2>/dev/null || echo '[]')"
python3 - <<'PY'
import io, os, shutil
p=io.open('src/page.html',encoding='utf-8').read(); e=io.open('src/engine.js',encoding='utf-8').read()
ver=io.open('server/engine.ver').read().strip()
assert p.count('/*__ENGINE__*/')==1 and p.count('/*__ENDPOINT__*/')==1
page=p.replace('/*__ENGINE__*/', e + '\nwindow.DEHO.VER="%s";' % ver)
io.open('index.html','w',encoding='utf-8').write(page.replace('/*__ENDPOINT__*/',''))
ep=io.open('server/endpoint.txt').read().strip() if os.path.exists('server/endpoint.txt') else ''
assert '"' not in ep and '<' not in ep
# 운영본 머리말: 고객용 제목, 링크 미리보기(카카오톡 등), 시험 기간에는 검색 노출 막기
import json, re
sites=json.loads(io.open('server/sites.json').read()) if os.path.exists('server/sites.json') else []
base=sites[0] if sites else ''
live=page.replace('/*__ENDPOINT__*/', ep)
assert live.count('<title>드호 케이터링 통합 견적</title>')==1
m=re.search(r'<meta name="claude:search"[^>]*>\n', live); assert m
live=live.replace(m.group(0),'')
og=('<title>드호스타일 케이터링 견적</title>\n<meta name="description" content="행사에 꼭 맞는 케이터링을 제안해 드립니다. 몇 가지만 알려주시면 예상 견적을 바로 보여드립니다.">\n'
    '<meta name="robots" content="noindex">\n<meta name="theme-color" content="#0B0B0A">\n'
    '<meta property="og:type" content="website">\n<meta property="og:site_name" content="DEHO STYLE">\n<meta property="og:title" content="드호스타일 케이터링 견적">\n'
    '<meta property="og:description" content="몇 가지만 알려주시면 예상 견적을 바로 보여드립니다.">'
    + (('\n<meta property="og:url" content="%s">\n<meta property="og:image" content="%simg/og-quote.jpg">\n<meta property="og:image:width" content="800">\n<meta property="og:image:height" content="400">' % (base, base)) if base else ''))
live=live.replace('<title>드호 케이터링 통합 견적</title>', og)
os.makedirs('site', exist_ok=True)
io.open('site/index.html','w',encoding='utf-8').write(live)
for f in ('xlq.js','contract.js'): shutil.copy(f, 'site/'+f)
shutil.copy('vendor/jszip.min.js', 'site/jszip.min.js')   # 엑셀 후처리용(같은 주소에서 불러와 외부 장애 영향 없음)
stale=[f for f in os.listdir('img') if f.startswith('contract') or not f.endswith(('.jpg','.webp'))]
assert not stale and len(os.listdir('img'))==103 and len([f for f in os.listdir('img') if f.startswith('og-')])==3, ('img 폴더에 게시하면 안 되는 파일이 있습니다', stale, len(os.listdir('img')))
if os.path.isdir('site/img'): shutil.rmtree('site/img')
shutil.copytree('img','site/img')
# 단계별 짧은 주소(site/pay/, site/check/): 카카오톡 등은 # 뒤를 보지 않아 미리보기가 모두 같아지므로, 단계마다 제목·설명·사진이 다른 주소를 둔다
def hop(folder, title, desc, img, target, label):
    os.makedirs('site/' + folder, exist_ok=True)
    io.open('site/%s/index.html' % folder, 'w', encoding='utf-8').write(
        '<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">\n'
        '<title>%s</title>\n<meta name="description" content="%s">\n<meta name="robots" content="noindex">\n<meta name="theme-color" content="#0B0B0A">\n'
        '<meta property="og:type" content="website">\n<meta property="og:site_name" content="DEHO STYLE">\n<meta property="og:title" content="%s">\n<meta property="og:description" content="%s">\n'
        '<meta property="og:url" content="%s%s/">\n<meta property="og:image" content="%simg/%s">\n<meta property="og:image:width" content="800">\n<meta property="og:image:height" content="400">\n'
        '<script>location.replace("../%s");</script>\n</head>\n'
        '<body style="margin:0;background:#0B0B0A;color:#F3ECDF;font-family:sans-serif;padding:40px"><a href="../%s" style="color:#C9A96A">%s</a></body></html>\n'
        % (title, desc, title, desc, base, folder, base, img, target, target, label))
hop('pay', '드호스타일 결제 · 계약 안내', '입금 계좌와 서류를 확인하시고 결제 방식을 알려 주세요.', 'og-pay.jpg', '#step2', '결제 · 계약 안내로 이동')
hop('check', '드호스타일 행사 준비 체크사항', '예약해 주셔서 감사합니다. 행사 준비를 위한 현장 체크사항을 알려 주세요.', 'og-check.jpg', '#step3', '행사 준비 체크사항으로 이동')
# 직원용 안내 메일 서식 페이지 (site/mail/)
os.makedirs('site/mail', exist_ok=True); shutil.copy('mailkit/index.html','site/mail/index.html')
io.open('site/.nojekyll','w').write('')   # 깃허브 페이지가 파일을 가공하지 않게
# 올릴 묶음(pages/): 주소 맨 위에는 안내와 검색 차단 파일, 프로그램은 quote/ 폴더
if os.path.isdir('pages'): shutil.rmtree('pages')
os.makedirs('pages'); shutil.copytree('site','pages/quote')
io.open('pages/.nojekyll','w').write('')
io.open('pages/robots.txt','w').write('User-agent: *\nDisallow: /quote/img/deho-bank.jpg\nDisallow: /quote/img/deho-biz.jpg\nDisallow: /quote/contract.js\n')
io.open('pages/index.html','w',encoding='utf-8').write('<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=quote/"><title>드호스타일 케이터링 견적</title></head><body style="background:#0B0B0A;color:#F3ECDF;font-family:sans-serif;padding:40px"><a href="quote/" style="color:#C9A96A">드호스타일 케이터링 견적으로 이동</a></body></html>')
print('index.html (시안) + site/ (운영본) endpoint=%r engine=%s' % (ep, ver))
PY
node test_engine.js | tail -1
node server/test_server.js 2>/dev/null | tail -1
