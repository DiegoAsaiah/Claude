import json,sys,re,glob,os,urllib.request
names=dict(a.split('=') for a in sys.argv[1:])  # genid=name
files=sorted(glob.glob('/root/.claude/projects/-home-user/07fe8abb-7b6f-54db-9749-aee285b986e1/subagents/*.jsonl'),key=os.path.getmtime)[-6:]
files+=glob.glob('/root/.claude/projects/-home-user/07fe8abb-7b6f-54db-9749-aee285b986e1/tool-results/*')
urls={}
for f in files:
    try: t=open(f,errors='ignore').read()
    except: continue
    t=t.replace('\\"','"').replace('\\\\u0026','&').replace('\\u0026','&')
    for m in re.finditer(r'"generation_id":"(\w+)","kind":"audio","download_url":"[^"]*","fallback_download_url":"([^"]+)"',t):
        urls[m.group(1)]=m.group(2)
for g,n in names.items():
    if g not in urls: print('sem url',n);continue
    out=f'/tmp/claude-0/s/726547810303/scratchpad/raw3/{n}.mp3'
    open(out,'wb').write(urllib.request.urlopen(urls[g],timeout=60).read());print('ok',n,os.path.getsize(out))
