from PIL import Image, ImageDraw, ImageFont
W,H=1080,1920
BRIC='/mnt/project-files/brand-icons/playground/BricolageGrotesque-800.ttf'
INTER='/usr/share/fonts/opentype/inter/Inter-Bold.otf'
INTERM='/usr/share/fonts/opentype/inter/Inter-Medium.otf'
ORANGE=(196,86,24); CREAM=(242,242,239); INK=(24,24,26)
F=lambda p,s: ImageFont.truetype(p,s)
def center(d,y,t,f,fill):
    w=d.textlength(t,font=f); d.text(((W-w)/2,y),t,font=f,fill=fill)
def pill(d,x,y,t,f,bg,fg):
    w=d.textlength(t,font=f); d.rounded_rectangle((x,y,x+w+64,y+f.size+44),radius=(f.size+44)//2,fill=bg); d.text((x+32,y+18),t,font=f,fill=fg)
# A: hook over course cover
cov=Image.open('/mnt/project-files/bike-shop/cover.png').convert('RGB')
s=H/cov.height; cov=cov.resize((round(cov.width*s),H),Image.LANCZOS); x0=(cov.width-W)//2; cov=cov.crop((x0,0,x0+W,H))
ov=Image.new('RGBA',(W,H)); g=ImageDraw.Draw(ov)
for y in range(1000,H): g.line((0,y,W,y),fill=(150,60,15,min(235,int((y-1000)/920*300))))
a=Image.alpha_composite(cov.convert('RGBA'),ov); a.convert('RGB').save('A_bg.png'); a=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(a)
pill(d,48,110,'BIKE SHOP · WEEK 5',F(BRIC,44),(255,255,255),ORANGE)
for i,l in enumerate(['Why does the','back wheel spin','faster?']): d.text((48,1360+i*118),l,font=F(BRIC,104),fill='white')
a.save('A_txt.png')
# B: overlay layer for the gear animation
b=Image.new('RGB',(W,H),CREAM); d=ImageDraw.Draw(b)
center(d,190,'Count the teeth.',F(BRIC,96),INK)
center(d,320,'54 in front, 27 in back',F(INTERM,50),(87,87,90))
center(d,1400,'1 pedal turn =',F(BRIC,84),INK)
center(d,1505,'2 back-gear turns',F(BRIC,84),ORANGE)
center(d,1700,'Example: Exploratorium, Science of Cycling',F(INTERM,30),(140,140,144))
b.save('B.png')
# C: end card
c=Image.new('RGB',(W,H),ORANGE); d=ImageDraw.Draw(c)
center(d,560,'Bike Shop',F(BRIC,150),'white')
center(d,745,'Grades 3 to 5',F(INTER,64),'white')
center(d,960,'A free science course',F(INTERM,54),'white')
center(d,1040,'about gears, chains and bikes',F(INTERM,54),'white')
center(d,1330,'learn.lanternlearn.com',F(BRIC,66),'white')
logo=Image.open('/mnt/project-files/brand-icons/playground/out/lanternlearn/horizontal-dark-400.png'); logo=logo.resize((620,round(620*logo.height/logo.width)))
c.paste(logo,((W-620)//2,1560),logo); c.save('C.png')
