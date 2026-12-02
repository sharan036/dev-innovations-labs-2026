"""Generate original, deterministic SVG scenery for the DIL landing page.
Run: python3 scripts/generate-scene-assets.py (from apps/web).
No network or third-party assets are used.
"""
from pathlib import Path
import math
import random

out = Path(__file__).resolve().parents[1] / 'public' / 'scene'
out.mkdir(parents=True, exist_ok=True)
rng = random.Random(36)
# An abstract silicon canyon: dark ridges converge on an illuminated horizon.
parts = ['''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 960" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0.7" y2="1"><stop stop-color="#060d15"/><stop offset=".5" stop-color="#102c40"/><stop offset="1" stop-color="#061019"/></linearGradient><radialGradient id="haze" cx="68%" cy="43%" r="55%"><stop stop-color="#1e677d" stop-opacity=".6"/><stop offset=".48" stop-color="#12374c" stop-opacity=".32"/><stop offset="1" stop-color="#06111c" stop-opacity="0"/></radialGradient><linearGradient id="rock" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#142d39"/><stop offset="1" stop-color="#03080c"/></linearGradient></defs>
<rect width="1600" height="960" fill="url(#sky)"/><rect width="1600" height="960" fill="url(#haze)"/>''']
for x, y in [(rng.uniform(0, 1600), rng.uniform(8, 640)) for _ in range(390)]:
    parts.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{rng.uniform(.35,1.35):.2f}" fill="#90e4ff" opacity="{rng.uniform(.07,.32):.2f}"/>')
# Layered faceted silhouettes create depth; all geometry is generated from scratch.
for k in range(5):
    ridge = []
    for x in range(-30, 1650, 24):
        edge = abs(x-1030)/1030
        elevation = (240+62*k)*edge**1.5 + 35*math.sin(x/82+k*2.4)+rng.uniform(-23,23)
        y = 590-24*k-elevation
        ridge.append((x,y))
    poly=' '.join(f'{x},{y:.1f}' for x,y in ridge)
    fill=['#19394a','#122c39','#0d2330','#0a1b27','#07131c'][k]
    opacity=[.5,.65,.8,.91,.96][k]
    parts.append(f'<path d="M -30 960 L {poly} L 1650 960Z" fill="{fill}" opacity="{opacity}"/>')
# Angular dark foreground rocks, ridge roofs and etched circuit paths.
for side in [-1,1]:
    for i in range(19):
        z=i/18; anchor=1030+side*(100+z*820)
        w=22+z*124; y=630+z*310
        h=(25+z*94)*(0.7+rng.random())
        pts=[(anchor-w,y),(anchor-w*.68,y-h*.65),(anchor-w*.08,y-h),(anchor+w*.55,y-h*.72),(anchor+w,y),(anchor+w*.4,y+24+z*20)]
        coords=' '.join(f'{x:.1f},{v:.1f}' for x,v in pts)
        parts.append(f'<polygon points="{coords}" fill="url(#rock)" stroke="#2a5764" stroke-opacity="{0.18+z*.12:.2f}" stroke-width=".8"/>')
        parts.append(f'<path d="M{anchor-w*.08:.1f} {y-h:.1f}L{anchor+w*.12:.1f} {y+11:.1f}L{anchor+w:.1f} {y:.1f}" fill="none" stroke="#32748a" stroke-opacity=".18"/>')
for i in range(22):
    t=i/21; y=620+340*t**1.8; width=48+660*t
    parts.append(f'<path d="M{1030-width:.1f} {y:.1f} Q1030 {y-35*t:.1f} {1030+width:.1f} {y:.1f}" fill="none" stroke="#47b7d9" stroke-opacity="{.12*(1-t)+.035:.3f}"/>')
for i in range(-10,11):
    parts.append(f'<path d="M{1030+i*5} 590 L{1030+i*110} 960" stroke="#368ea6" stroke-opacity=".075"/>')
parts.append('</svg>')
(out/'silicon-valley.svg').write_text(''.join(parts)+'\n')

# Original particle torus knot rendered with the same general silhouette as the live scene.
# This static vector remains visible when WebGL is unavailable or motion is reduced.
def knot(t):
    return ((1.55+.58*math.cos(3*t))*math.cos(2*t), (1.55+.58*math.cos(3*t))*math.sin(2*t), .58*math.sin(3*t))
def norm(a):
    n=math.sqrt(sum(v*v for v in a)); return tuple(v/n for v in a)
def cross(a,b): return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
pts=[]
for i in range(360):
    t=2*math.pi*i/360; p=knot(t); q=knot(t+.003); tangent=norm(tuple(q[j]-p[j] for j in range(3)))
    n=norm(cross(tangent,(0,0,1))); b=cross(tangent,n)
    for j in range(22):
        a=2*math.pi*j/22+.09*math.sin(i)
        x,y,z=[p[k]+.30*(n[k]*math.cos(a)+b[k]*math.sin(a)) for k in range(3)]
        # rotate about x and z to create an editorial three-quarter view.
        y,z=y*.66-z*.751,y*.751+z*.66
        x,y=x*.92-y*.392,x*.392+y*.92
        f=1+z*.105; pts.append((z,350+x*112*f,295+y*112*f))
paths=[[],[],[],[]]; pts.sort()
for z,x,y in pts:
    tone=max(0,min(3,int((z+2.5)*.8)))
    paths[tone].append(f'M{x:.1f} {y:.1f}h.01')
svg=['''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 650">
<defs><radialGradient id="glow"><stop stop-color="#14d3fd" stop-opacity=".34"/><stop offset=".4" stop-color="#0b7997" stop-opacity=".15"/><stop offset="1" stop-color="#0b7997" stop-opacity="0"/></radialGradient><linearGradient id="dock" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#244957"/><stop offset="1" stop-color="#091820"/></linearGradient></defs>
<ellipse cx="350" cy="290" rx="340" ry="300" fill="url(#glow)"/>
<g fill="none" stroke="#50d9ff"><ellipse cx="350" cy="555" rx="165" ry="35" stroke-opacity=".32"/><ellipse cx="350" cy="555" rx="128" ry="27" stroke-opacity=".57" stroke-dasharray="2 7"/><ellipse cx="350" cy="555" rx="185" ry="44" stroke-opacity=".16"/></g>
<path d="M222 549Q350 584 478 549L463 583Q350 607 237 583Z" fill="url(#dock)" stroke="#5bc2d2" stroke-opacity=".4"/><ellipse cx="350" cy="549" rx="128" ry="27" fill="#112c38" stroke="#57c9e6" stroke-opacity=".65"/>
<ellipse cx="350" cy="549" rx="99" ry="20" fill="none" stroke="#63e0ff" stroke-opacity=".5" stroke-dasharray="1 5"/><path d="M350 548V414" stroke="#6de7ff" stroke-opacity=".18" stroke-dasharray="2 6"/>
<g fill="none" stroke-linecap="round">''']
# Keep the dock stationary while the fallback sculpture rotates.
head = svg[0]
start = head.index('<g fill="none" stroke="#50d9ff">')
end = head.index('<g fill="none" stroke-linecap="round">')
(out/'innovation-dock.svg').write_text(head[:head.index('<ellipse cx="350" cy="290"')] + head[start:end] + '</svg>\n')
svg[0] = head[:start] + head[end:]
for i, commands in enumerate(paths): svg.append(f'<path d="{"".join(commands)}" stroke="{["#31819d","#59bcdc","#9be8ff","#e1faff"][i]}" stroke-width="{[1.05,1.15,1.35,1.65][i]}" opacity="{[.78,.88,.94,1][i]}"/>')
svg.append('</g></svg>'); (out/'innovation-core.svg').write_text(''.join(svg)+'\n')
