/* 모의 접수 서버: 실제 서버 코드(Code.gs)를 그대로 불러와 구글 서비스만 가짜로 바꿔 돌린다.
   보낸 메일은 /tmp/mock 에 저장한다. Apps Script 웹 앱처럼 302 → 결과 주소 순서로 응답한다. */
const vm = require('vm'), fs = require('fs'), http = require('http'), path = require('path');
const OUT = '/tmp/mock'; fs.mkdirSync(OUT, { recursive: true });
const state = { sent: [], props: {}, quota: 100, failStaff: false, failCustomer: false, now: null };
function fmt(d, tz, f) {
  const p = {}; new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(d).forEach(x => p[x.type] = x.value);
  return f.replace(/yyyy/g, p.year).replace(/yy/g, p.year.slice(2)).replace(/MM/g, p.month).replace(/dd/g, p.day).replace(/HH/g, p.hour).replace(/mm/g, p.minute).replace(/ss/g, p.second);
}
const RealDate = Date;
function makeCtx() {
  class FakeDate extends RealDate { constructor(...a) { if (a.length === 0 && state.now) super(state.now); else super(...a); } static now() { return state.now ? new RealDate(state.now).getTime() : RealDate.now(); } }
  const ctx = {
    console, JSON, Math, Number, String, Object, Array, isFinite, Date: FakeDate,
    Utilities: {
      Charset: { UTF_8: 'UTF-8' },
      formatDate: (d, tz, f) => fmt(d, tz, f),
      base64EncodeWebSafe: (s) => Buffer.from(s, 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_'),
      base64Decode: (b) => { if (!/^[A-Za-z0-9+/=\s]*$/.test(b)) throw new Error('bad base64'); return Array.from(Buffer.from(b, 'base64')); },
      newBlob: (bytes, type, name) => ({ bytes, type, name })
    },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => (k in state.props ? state.props[k] : null), setProperty: (k, v) => { state.props[k] = String(v); }, deleteAllProperties: () => { state.props = {}; } }) },
    MailApp: {
      getRemainingDailyQuota: () => state.quota,
      sendEmail: (m) => {
        if (typeof m !== 'object' || !m.to || !m.subject || !m.body) throw new Error('bad mail');
        if (m.to === 'deho@dehostyle.co.kr' ? state.failStaff : state.failCustomer) throw new Error('mock send failure');
        state.quota--;
        const i = state.sent.length + 1, att = (m.attachments || []).map(b => ({ name: b.name, type: b.type, size: b.bytes.length }));
        fs.writeFileSync(path.join(OUT, 'mail_' + i + '.html'), '<!doctype html><meta charset="utf-8"><title>' + m.subject.replace(/</g, '&lt;') + '</title><body style="margin:0">' + m.htmlBody + '</body>');
        (m.attachments || []).forEach(b => fs.writeFileSync(path.join(OUT, 'att_' + i + '_' + b.name.replace(/[^\w.가-힣-]/g, '_')), Buffer.from(b.bytes)));
        state.sent.push({ i, to: m.to, subject: m.subject, name: m.name, replyTo: m.replyTo, text: m.body, html: m.htmlBody, att });
      }
    },
    ContentService: { MimeType: { JSON: 'application/json' }, createTextOutput: (s) => ({ s, setMimeType() { return this; } }) }
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'Code.gs'), 'utf8'), ctx, { filename: 'Code.gs' });
  if (process.env.MOCK_SITES) ctx.CFG.SITES = JSON.parse(process.env.MOCK_SITES);
  return ctx;
}
let ctx = makeCtx();
const echo = {}; let eid = 0;
const CORS = { 'Access-Control-Allow-Origin': '*' };
const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/__mails') { res.writeHead(200, { 'Content-Type': 'application/json', ...CORS }); return res.end(JSON.stringify(state.sent)); }
  if (u.pathname === '/__ctl') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const o = JSON.parse(b || '{}');
      if (o.reset) { state.sent = []; state.props = {}; state.quota = 100; state.failStaff = false; state.failCustomer = false; state.now = null; ctx = makeCtx(); }
      ['quota', 'failStaff', 'failCustomer', 'now'].forEach(k => { if (k in o) state[k] = o[k]; });
      res.writeHead(200, CORS); res.end('ok');
    }); return;
  }
  if (u.pathname === '/echo') { const s = echo[u.searchParams.get('id')]; res.writeHead(s ? 200 : 404, { 'Content-Type': 'application/json; charset=utf-8', ...CORS }); return res.end(s || '{}'); }
  if (u.pathname === '/exec') {
    const done = (out) => { const id = String(++eid); echo[id] = out.s; res.writeHead(302, { Location: '/echo?id=' + id, ...CORS }); res.end(); };
    if (req.method === 'POST') {
      const chunks = []; req.on('data', c => chunks.push(c)); req.on('end', () => {
        const body = Buffer.concat(chunks).toString('utf8');
        done(ctx.doPost({ postData: { contents: body, length: body.length, type: req.headers['content-type'] }, parameter: Object.fromEntries(u.searchParams) }));
      }); return;
    }
    if (req.method === 'GET') return done(ctx.doGet({ parameter: Object.fromEntries(u.searchParams) }));
    if (req.method === 'OPTIONS') { res.writeHead(405); return res.end(); }   /* 실제 웹 앱은 사전 요청(OPTIONS)을 받지 않는다 */
  }
  res.writeHead(404, CORS); res.end();
});
if (require.main === module) server.listen(8766, '127.0.0.1', () => console.log('mock on 8766'));
module.exports = { makeCtx, state };
