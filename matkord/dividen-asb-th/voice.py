import json,re,subprocess,sys
src='sep/htdemucs/orig/vocals.wav'
B=open('beats.js').read()
t0s=[float(x) for x in re.findall(r"\{t0:([\d.]+),t1:",B)]
tags=[float(x) for x in re.findall(r"\[([\d.]+), '",B)]
sil=[tuple(map(float,l.split())) for l in open('sil.txt') if len(l.split())==2]
cuts=[]
for t in t0s[1:]:
    best=min(sil,key=lambda s:abs((s[0]+s[1])/2-t))
    m=(best[0]+best[1])/2
    if abs(m-t)>0.7: m=t-0.03
    extra=0.45 if any(abs(t-g)<0.01 for g in tags) else 0.22
    cuts.append((m,extra))
# bina fail concat
segs=[];prev=0
for m,e in cuts:
    segs.append(('a',prev,m));segs.append(('s',e));prev=m
segs.append(('a',prev,None))
inp=[];fc=[];n=0
for s in segs:
    if s[0]=='a':
        fc.append(f"[0:a]atrim=start={s[1]}"+(f":end={s[2]}" if s[2] else "")+f",asetpts=PTS-STARTPTS[p{n}]")
    else:
        fc.append(f"anullsrc=r=44100:cl=mono,atrim=duration={s[1]}[p{n}]")
    n+=1
fc.append("".join(f"[p{i}]" for i in range(n))+f"concat=n={n}:v=0:a=1,highpass=f=70,afftdn=nr=6:nf=-45,acompressor=ratio=1.6,atempo=0.95,loudnorm=I=-16[out]")
subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-filter_complex',';'.join(fc),'-map','[out]','-ar','44100','-ac','1','voice.wav'],check=True)
# peta masa asal -> masa baru
def mp(t):
    add=sum(e for m,e in cuts if m<t)
    return (t+add)/0.95
json.dump({'cuts':cuts},open('cuts.json','w'))
print(len(cuts),'jeda ditambah; tempoh baru',round(mp(150.37),1))
