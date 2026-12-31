# python3 android/web.py N : compila juego/ en web/ con la version N y su lista.txt
import sys,subprocess,hashlib,os,re
v=int(sys.argv[1]); R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'; A=R+'web/'; S=R+'juego/'
for f in ['sim','art','sound','game']: subprocess.run(['npx','esbuild',S+f+'.js','--target=chrome74','--outfile='+A+f+'.js','--allow-overwrite','--log-level=error'],check=True,cwd='/home/claude/apk')
h=open(A+'index.html').read(); old=h; b=open(S+'index.html').read()
poly=re.search(r'<script>if\(!CanvasRendering.*?</script>',old,re.S).group(0); css=re.search(r'<style>@font-face.*?</style>',old,re.S).group(0)
b,n=re.subn(r'<link href="https://fonts[^>]*>',lambda m:css,b); assert n==1
b=re.sub(r'(?<![-\w])inset:0','top:0;right:0;bottom:0;left:0',b); assert b.count('<script src="sim.js">')==1
b=b.replace('<script src="sim.js">',f'<script>window.__VER={v}</script>'+poly+'<script src="sim.js">'); open(A+'index.html','w').write(b)
fs=sorted(os.path.relpath(os.path.join(d,f),A) for d,_,x in os.walk(A) for f in x if f!='lista.txt')
open(A+'lista.txt','w').write(f'{v}\n'+''.join(hashlib.sha256(open(A+f,'rb').read()).hexdigest()+' '+f+'\n' for f in fs)); print('version',v,fs)
