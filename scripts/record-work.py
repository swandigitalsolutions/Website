"""Records the project videos in public/work/video/.

Each live project site is scrolled smoothly, one screenshot per frame, in a
desktop (1280x800) and a phone (540x1080) format, then encoded as H.264 MP4
with its first frame saved as a .webp poster.

    pip install playwright imageio-ffmpeg pillow && playwright install chromium
    python scripts/record-work.py            # every project
    python scripts/record-work.py gb kmg     # some of them

Run it when a client site changes. The addresses must match
src/data/projects.js (GB Reality: GB_REALITY_URL).
"""
import os, shutil, subprocess, sys, tempfile
import imageio_ffmpeg
from PIL import Image
from playwright.sync_api import sync_playwright

FF = imageio_ffmpeg.get_ffmpeg_exe()
only = sys.argv[1:]
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'work', 'video')
TMP = tempfile.mkdtemp()
SITES={'gb':'https://gb-reality-website.swandigitalsolutions.workers.dev/','kmg':'https://www.kmgstones.com/','nextlevel':'https://www.nextlevelfamilyrestaurant.com/','vybora':'https://vybora-dance-club-website.vercel.app/','pranagni':'https://pranagni.myshopify.com/'}
FMT={'desk':dict(viewport={'width':1280,'height':800},device_scale_factor=1),'phone':dict(viewport={'width':390,'height':780},device_scale_factor=2,is_mobile=True,has_touch=True)}
FPS=30; HOLD=40; MOVE=300; END=30
ease=lambda t: t*t*(3-2*t)
os.makedirs(OUT, exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch()
    for k,u in SITES.items():
        if only and k not in only: continue
        for f,o in FMT.items():
            d=os.path.join(TMP, f'{k}-{f}'); shutil.rmtree(d,ignore_errors=True); os.makedirs(d)
            c=b.new_context(**o,reduced_motion='reduce'); pg=c.new_page()
            pg.goto(u,wait_until='load',timeout=60000); pg.wait_for_timeout(4000)
            # hide floating chat/whatsapp buttons and cookie bars that would sit on every frame
            pg.add_style_tag(content='html{scroll-behavior:auto!important}')
            H=pg.evaluate('document.documentElement.scrollHeight'); vh=o['viewport']['height']
            dist=min(H-vh, vh*(3.2 if f=='desk' else 4.5))
            # pre-scroll once so lazy images load
            for y in range(0,int(dist)+vh,vh//2): pg.evaluate(f'window.scrollTo(0,{y})'); pg.wait_for_timeout(250)
            pg.evaluate('window.scrollTo(0,0)'); pg.wait_for_timeout(1500)
            n=0
            def shot():
                global n
                pg.screenshot(path=f'{d}/{n:04d}.png'); n+=1
            shot()
            for i in range(HOLD-1): shutil.copy(f'{d}/0000.png',f'{d}/{n:04d}.png'); n+=1
            for i in range(1,MOVE+1):
                pg.evaluate(f'window.scrollTo(0,{dist*ease(i/MOVE):.1f})'); shot()
            last=n-1
            for i in range(END): shutil.copy(f'{d}/{last:04d}.png',f'{d}/{n:04d}.png'); n+=1
            c.close()
            scale='scale=1280:800' if f=='desk' else 'scale=540:1080'
            out=os.path.join(OUT, f'{k}-{f}.mp4')
            subprocess.run([FF,'-y','-loglevel','error','-framerate',str(FPS),'-i',f'{d}/%04d.png','-vf',scale+',format=yuv420p','-c:v','libx264','-preset','slow','-crf','27' if f=='desk' else '31','-movflags','+faststart','-an',out],check=True)
            subprocess.run([FF,'-y','-loglevel','error','-i',f'{d}/0000.png','-vf',scale,f'{d}/poster.png'],check=True)
            Image.open(f'{d}/poster.png').convert('RGB').save(out.replace('.mp4','.webp'),quality=72,method=6)
            shutil.rmtree(d,ignore_errors=True)
            print(k,f,'frames',n,'dist',dist,os.path.getsize(out)//1024,'KB',flush=True)
    b.close()
