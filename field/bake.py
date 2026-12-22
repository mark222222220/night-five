"""Convert CC0 field recordings into an offline web audio bank.
The crank loops are resampled on a tracked order of the recording, then matched
at a zero phase. Pitch and level follow real-time drivetrain state in the sim."""
from pathlib import Path
import json,base64,math,sys,os
import soundfile as sf,numpy as np,scipy.signal as sp
from functools import lru_cache
from scipy.ndimage import gaussian_filter1d
folder=Path(__file__).resolve().parent
bank={}
credits={}
@lru_cache(maxsize=2)
def raw(id):
 path=folder/str(id)
 meta=json.loads(path.with_suffix('.json').read_text());assert meta['license']=='CC0'
 credits[id]=meta
 a,s=sf.read(path.with_suffix('.mp3'),always_2d=True,dtype='float32')
 return a.mean(1).astype(np.float64),s
def clip(id,a,b,sr,hp,lp):
 x,s=raw(id);x=x[round(a*s):round(b*s)]
 if hp:x=sp.sosfiltfilt(sp.butter(3,hp,fs=s,btype='high',output='sos'),x)
 if lp:x=sp.sosfiltfilt(sp.butter(3,lp,fs=s,output='sos'),x)
 g=math.gcd(sr,s);return sp.resample_poly(x,sr//g,s//g)
def even(x,sr,t=.075,amount=.65):
 env=np.sqrt(np.maximum(1e-10,sp.fftconvolve(x*x,np.hanning(int(t*sr*2))/(t*sr),mode='same')))
 return x/np.maximum(np.median(env)*.12,env)**amount
def pack(name,x,sr,freq=0,rms=.17):
 x=x-np.mean(x)
 x=x*(rms/np.sqrt(np.mean(x**2))) if rms else x*.87/np.max(np.abs(x))
 if np.max(np.abs(x))>.97:x=.97*np.tanh(x/.97)
 pcm=(np.clip(x,-1,1)*32767).round().astype('<i2')
 bank[name]=[sr,round(freq,8),base64.b64encode(pcm.tobytes()).decode()]
 print(f'{name:13s}{len(x)/sr:7.2f} s   {freq:7.2f} Hz  {np.std(x):.3f} rms')
def cross(x,N,exact=False):
 # Last N samples overlap the head on a raised cosine.
 k=np.arange(N)/N
 w=.5-.5*np.cos(np.pi*k)
 if not exact:g=np.sqrt(w);r=np.sqrt(1-w)
 else:g=w;r=1-w
 y=x[:-N].copy()
 y[:N]=x[-N:]*r+x[:N]*g
 return y
def field(name,id,a,b,hp=40,lp=8700,sr=24000,mix=0,compress=0,fade=.097):
 x=clip(id,a,b,sr,hp,lp)
 if compress:x=even(x,sr,.144,compress)
 if mix:
  x=cross(x,round(mix*sr));pack(name,x,sr)
 else:
  f=min(round(sr*fade),len(x)//2)
  at=min(round(sr*.0035),len(x)//4)
  x[:at]*=np.linspace(0,1,at)
  x[-f:]*=np.linspace(1,0,f)**1.6
  pack(name,x,sr,rms=0)
def motor(name,id,a,b,hz,hp=25,lp=3800,sr=24000):
 x=clip(id,a,b,sr,hp,lp)
 t=np.arange(len(x))/sr
 # Continuous phase of one prominent harmonic in the natural recording.
 z=x*np.exp(-2j*np.pi*t*hz)
 win=np.hanning(round(sr*(.22 if hz>34 else .35)))
 ph=np.unwrap(np.angle(sp.fftconvolve(z,win,mode='same')))/(np.pi*2)+t*hz
 start=int(np.ceil(ph[int(sr*.079)]))
 end=int(np.floor(ph[-int(sr*.079)]))
 count=end-start
 S=round(sr/hz)
 assert count>12 and np.min(np.diff(ph))>0,(name,count,np.min(np.diff(ph)))
 y=np.interp(start+np.arange(count*S)/S,ph,x)
 y=even(y,sr,.14,.72)
 N=min(count//4,round(hz*.28))*S
 y=cross(y,N,True)
 pack(name,y,sr,sr/S)
motor('idle',401550,.01,3.09,27.9,22)
motor('idleTail',478597,1.64,2.73,96.7,37)
motor('low',401548,.04,1.78,49.2,36)
motor('pull',345329,3.32,5.88,67.7,38)
motor('cruise',401547,.025,2.74,67,42)
motor('manifold',345329,8.38,11.83,83.9,42)
motor('head',345329,17.04,20.76,99.25,57)
motor('exhaust',478597,17.27,18.46,111.2,55,5460)
motor('runoff',401555,.04,2.77,67.05,38)
field('throat',499770,9.45,12.69,203,5600,24000,.46,.94)
field('intake',478597,17.29,18.71,445,7090,24000,.325,.83)
field('start',401554,.063,1.82,31,8530,32000,fade=.53)
field('turnover',478597,.185,1.57,43,7310,32000,fade=.39)
field('stop',401553,.82,2.006,23,8600,24000,fade=.05)
field('wind',670307,42.5,58,40,5900,16000,2.5,.13)
field('wet',380207,3.12,6.28,415,8900,24000,.59,.95)
field('road',795866,51.4,60.1,45,3300,16000,1.13,.41)
field('snow',450715,2.62,6.73,225,8800,24000,.61,.89)
field('scrub',348248,3.75,6.44,88,9500,24000,.26,.85)
field('granules',71099,4.21,8.38,305,9450,24000,.61,.49)
field('passing',380207,1.42,9.95,57,8450,22050,fade=1.57)
field('leverA',697835,.80,1.37,70,10200,32000)
field('leverB',697835,2.77,3.44,92,9900,32000)
field('signalOn',545322,1.073,1.285,125,11900,32000,fade=.036)
field('signalOff',545322,1.387,1.577,130,11900,32000,fade=.036)
field('switch',50899,3.028,3.33,131,12300,32000)
field('key',50899,.63,1.30,161,11800,32000)
field('down',439247,2.65,5.27,85,7280,22050,.45,.4)
field('up',439247,7.69,10.25,70,6910,22050,.39,.51)
field('latch',439247,10.62,11.08,39,7280,22050)
field('sweepOut',50768,3.06,3.60,50,9050,24000,fade=.049)
field('sweepIn',50768,3.60,4.02,50,9050,24000,fade=.049)
field('horn',371833,.01,1.12,147,8120,24000,fade=.12)
field('impact',675466,.008,1.72,38,11700,32000,fade=.22)
field('glass',592388,.016,2.4,270,13700,32000,fade=.24)
out=folder.parent
(out/'recordings.js').write_text('// Field recordings • CC0. See SOUND.md for authors and sources.\nexport const samples='+json.dumps(bank,separators=(',',':'))+'\n')
with open(out/'SOUND.md','w') as f:
 f.write('# Звук · Ночная пятёрка\n\nЗаписи с Freesound использованы по [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Отрывки нарезаны, отфильтрованы, выровнены по громкости и подготовлены к смешиванию в игре. Библиотека движка сочетает несколько автомобилей. Характер звука рядной шестёрки смоделирован с учётом её частоты вспышек. Точную запись двигателя именно этой 525i не использовали.\n\n')
 for id,meta in sorted(credits.items()):
  f.write(f"- [{meta['user']} · {meta['title'].split(' by ')[0].replace('Freesound - ','')}]({meta['url']})\n")
 f.write('\nИсходные записи лежат в папке field. Для пересборки банка выполните `python3 field/bake.py` из каталога проекта. Нужны NumPy, SciPy и SoundFile с поддержкой MP3. Готовый банк уже присутствует в recordings.js.\n')
(folder/'used.json').write_text(json.dumps(list(credits.keys())))
