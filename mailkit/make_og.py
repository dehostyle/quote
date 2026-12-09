# 카카오톡 등 링크 미리보기용 이미지(800x400) 3장: 견적 / 결제·계약 / 체크사항
from PIL import Image, ImageDraw, ImageFont, ImageFilter
B='/home/claude/quote/img/'
SANS='/usr/share/fonts/opentype/noto/NotoSansCJK-%s.ttc'; SERIF='/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
def ft(w, s): return ImageFont.truetype(SANS % w, s, index=1)   # index 1 = KR
def cover(im, W, H, fy=0.5):
    r = max(W / im.width, H / im.height); im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
    x = (im.width - W) // 2; y = round((im.height - H) * fy); return im.crop((x, y, x + W, y + H))
def card(src, step, title, sub, out, fy=0.5):
    W, H = 800, 400
    im = cover(Image.open(B + src).convert('RGB'), W, H, fy).filter(ImageFilter.GaussianBlur(0.6))
    ov = Image.new('L', (W, H), 0); px = ov.load()
    for x in range(W):
        a = 238 if x < 300 else max(70, round(238 - (x - 300) / 380 * 168))
        for y in range(H): px[x, y] = a
    im = Image.composite(Image.new('RGB', (W, H), (11, 11, 10)), im, ov)
    d = ImageDraw.Draw(im)
    x0 = 56
    d.text((x0, 76), 'D E H O   S T Y L E', font=ImageFont.truetype(SERIF, 17), fill=(201, 169, 106))
    d.text((x0, 122), step, font=ft('Medium', 19), fill=(201, 169, 106))
    y = 156
    for line in title.split('\n'):
        d.text((x0, y), line, font=ft('Bold', 50), fill=(243, 236, 223)); y += 66
    d.line((x0, y + 12, x0 + 56, y + 12), fill=(201, 169, 106), width=2)
    d.text((x0, y + 30), sub, font=ft('Regular', 20), fill=(214, 206, 192))
    im.save(B + out, quality=88, optimize=True, progressive=True); print(out, im.size)
card('cp06.jpg', 'STEP 1', '케이터링 견적', '몇 가지만 알려주시면 예상 견적을 바로 보여드립니다', 'og-quote.jpg', 0.45)
card('mood-black.jpg', 'STEP 2', '결제 · 계약 안내', '입금 계좌와 서류, 결제 방식을 확인해 주세요', 'og-pay.jpg', 0.5)
card('fl-round.jpg', 'STEP 3', '행사 준비 체크사항', '예약해 주셔서 감사합니다. 현장 정보를 알려 주세요', 'og-check.jpg', 0.5)
sheet = Image.new('RGB', (800, 1240), (30, 30, 30))
for i, n in enumerate(['og-quote.jpg', 'og-pay.jpg', 'og-check.jpg']): sheet.paste(Image.open(B + n), (0, i * 420))
sheet.save('/tmp/shot/og_sheet.jpg', quality=85)
