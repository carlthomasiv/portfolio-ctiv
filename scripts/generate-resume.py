#!/usr/bin/env python3
"""Render the canonical profile as a two-page, text-first US Letter résumé.
Requires ReportLab and installed Lato and Open Sans fonts. No bundled fonts.
Optional env vars LATO_BOLD_PATH, LATO_REGULAR_PATH, OPEN_SANS_PATH override paths.
"""
import json, os
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph
ROOT=Path(__file__).resolve().parents[1]
profile=json.loads((ROOT/'data/profile.json').read_text())
out=ROOT/'public/images/CarlThomasResume.pdf'; out.parent.mkdir(parents=True,exist_ok=True)
for name, env, default in [('Lato','LATO_REGULAR_PATH','/usr/share/fonts/truetype/lato/Lato-Regular.ttf'),('LatoBold','LATO_BOLD_PATH','/usr/share/fonts/truetype/lato/Lato-Bold.ttf'),('OpenSans','OPEN_SANS_PATH','/usr/share/fonts/truetype/open-sans/OpenSans-Regular.ttf')]:
    pdfmetrics.registerFont(TTFont(name,os.environ.get(env,default)))
W,H=letter; M=45; WIDTH=W-2*M; bottom=40
INK=HexColor('#202329'); MUTED=HexColor('#526070'); RULE=HexColor('#23262b')
c=Canvas(str(out),pagesize=letter,pageCompression=1)
c.setCreator('Portfolio résumé generator'); c.setTitle('Carl Thomas | Résumé'); c.setAuthor(profile['name']); c.setSubject('Design leadership, AI-native software development, and developer experience')
body=ParagraphStyle('body',fontName='OpenSans',fontSize=9.0,leading=12.3,textColor=INK)
small=ParagraphStyle('small',parent=body,fontSize=8.4,leading=11.5,textColor=MUTED)
summary=ParagraphStyle('summary',parent=body,fontSize=9.6,leading=13.1)
y=H-46

def line(t,style=body,x=M,w=WIDTH,gap=0):
    global y
    p=Paragraph(t,style); _,height=p.wrap(w,1000)
    if y-height<bottom: raise RuntimeError(f'Content overflow at {t[:55]} (y={y-height:.1f})')
    p.drawOn(c,x,y-height); y-=height+gap

def heading(t):
    global y
    y-=12; c.setFont('LatoBold',10.5); c.setFillColor(INK); c.drawString(M,y,t.upper()); y-=5
    c.setStrokeColor(RULE); c.setLineWidth(.8); c.line(M,y,W-M,y); y-=11

def footer(page):
    c.setFillColor(MUTED); c.setFont('Lato',8); c.drawString(M,25,'CARL THOMAS'); c.drawRightString(W-M,25,f'{page} / 2')

def header(full):
    global y
    y=H-43
    c.setFillColor(INK); c.setFont('LatoBold',27 if full else 17); c.drawString(M,y,profile['name']); y-=18 if full else 16
    c.setFillColor(MUTED); c.setFont('LatoBold',12 if full else 10); c.drawString(M,y,f"{profile['title']} at {profile['employer']}"); y-=17
    if full:
        links=f'<link href="{escape(profile["contacts"]["mailto"])}">{escape(profile["contacts"]["email"])}</link>  ·  {escape(profile["location"])}  ·  <link href="https://www.carlthomasiv.com">carlthomasiv.com</link>'
        line(links,small,gap=10); line(escape(profile['summary']),summary,gap=7)

def job(e):
    global y
    c.setFillColor(INK); c.setFont('LatoBold',11.2); c.drawString(M,y-10, f"{e['company']}  |  {e['role']}"); y-=14
    line(escape(e['period']+'  ·  '+e['location']),small,gap=4)
    for b in e['bullets']:
        c.setFillColor(MUTED); c.circle(M+2.5,y-6.2,1.3,fill=1,stroke=0)
        line(escape(b),body,x=M+11,w=WIDTH-11,gap=2.4)
    y-=7

header(True); heading('Experience')
for e in profile['experience'][:4]: job(e)
footer(1); c.showPage(); header(False); heading('Experience, continued')
for e in profile['experience'][4:]: job(e)
heading('Selected writing')
for p in profile['publications']:
    line(f'<link href="{escape(p["href"])}">{escape(p["title"])}</link> <font color="#526070"> · {escape(p["publisher"])} · {escape(p["year"])}</font>',small,gap=3)
heading('Expertise'); line(escape('  ·  '.join(profile['skills'])),small)
footer(2); c.save(); print(out)
