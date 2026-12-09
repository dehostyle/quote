# 접수 서버 코드 묶기: 단가표·계산 엔진(engine.js)과 서버 코드를 한 파일(Code.gs)로 만든다.
import io, hashlib, json, sys
eng = io.open('/home/claude/quote/src/engine.js', encoding='utf-8').read()
ver = hashlib.md5(eng.encode('utf-8')).hexdigest()[:10]
src = io.open('/home/claude/quote/server/server.src.js', encoding='utf-8').read()
sites = json.loads(sys.argv[1]) if len(sys.argv) > 1 else []
assert src.count('/*__SITES__*/') == 1
src = src.replace('/*__SITES__*/', ', '.join(json.dumps(x) for x in sites))
out = ("/* 드호 케이터링 통합 견적 — 접수 서버. 이 파일 전체를 Apps Script 편집기에 붙여 넣습니다. (자동 생성 파일: 직접 고치지 마세요) */\n"
       "var window = (typeof globalThis !== 'undefined') ? globalThis : this;\nvar ENGINE_VER = '%s';\n\n/* ===== 1. 단가표와 계산 엔진 (화면과 같은 코드) ===== */\n" % ver) + eng + "\n\n/* ===== 2. 접수 서버 ===== */\n" + src
io.open('/home/claude/quote/server/Code.gs', 'w', encoding='utf-8').write(out)
io.open('/home/claude/quote/server/engine.ver', 'w').write(ver)
print('Code.gs', len(out), 'engine', ver, 'sites', sites)
