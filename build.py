import pathlib,subprocess,sys
P=pathlib.Path
qa='qa' in sys.argv
subprocess.run(['esbuild','main.js','--define:QA='+('true' if qa else 'false'),'--bundle','--minify','--legal-comments=inline','--outfile=pack.js'],check=True)
target=P('qa.html' if qa else 'Ночная пятёрка.html')
tmp=target.with_suffix('.part')
tmp.write_text(P('page.html').read_text().replace('/*APP*/',P('pack.js').read_text().replace('</script','<\\/script')+'\n/*\n'+P('FONT-LICENSE.txt').read_text()+'\n'+P('THREE-LICENSE.txt').read_text()+'\n'+P('FFLATE-LICENSE.txt').read_text()+'\n'+P('VEHICLES.md').read_text()+'\n'+P('W140-NOTICE.md').read_text()+'\n'+P('W140-LICENSE.txt').read_text()+'\n*/\n'))
tmp.replace(target)
