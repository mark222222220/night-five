// WebKit smoke test. The test window may be obscured, so supply the animation
// clock explicitly. Its step is 1/30 s. This is not a frame-rate benchmark.
import AppKit
import WebKit
let app=NSApplication.shared
app.setActivationPolicy(.prohibited)
let rect=NSRect(x:0,y:0,width:1280,height:800)
let win=NSWindow(contentRect:rect,styleMask:.borderless,backing:.buffered,defer:false)
win.alphaValue=0.01
win.ignoresMouseEvents=true
let config=WKWebViewConfiguration()
config.websiteDataStore = .nonPersistent()
let ctl=config.userContentController
ctl.addUserScript(WKUserScript(source:"window.errors=[];window.onerror=(x,u,n)=>errors.push(String(x)+n);console.error=(...a)=>errors.push(a.join(' ').slice(0,800));window.frameQueue=[];window.frameIdx=0;window.requestAnimationFrame=f=>window.frameQueue.push(f);window.tickFrame=()=>{const queued=window.frameQueue.splice(0),t=++window.frameIdx*1000/30;for(let f of queued)try{f(t)}catch(e){window.errors.push(e.message,String(e.stack).slice(0,900))}};window.addEventListener('unhandledrejection',e=>window.errors.push(String(e.reason)));",injectionTime:.atDocumentStart,forMainFrameOnly:true))
let web=WKWebView(frame:rect,configuration:config)
win.contentView=web
win.orderBack(nil)
let dir=URL(fileURLWithPath:FileManager.default.currentDirectoryPath)
let file = CommandLine.arguments.count > 1 ? CommandLine.arguments[1] : "qa.html"
let url=URL(fileURLWithPath:(file as NSString).isAbsolutePath ? file : (dir.path as NSString).appendingPathComponent(file)).standardizedFileURL
guard FileManager.default.fileExists(atPath:url.path) else {print("File not found",url.path);exit(2)}
print("Loading",url.lastPathComponent);fflush(stdout)
web.loadFileURL(url,allowingReadAccessTo:url)
DispatchQueue.main.asyncAfter(deadline:.now()+3.0){win.orderBack(nil)}
let probe = """
(()=>{
 const $=id=>document.getElementById(id)
 window.tickFrame?.()
 if(window.errors?.length || $('fail')&&!$('fail').hidden) return 'ERROR '+JSON.stringify([window.errors,$('fail')?.textContent])
 if(!$('game')||!$('boot')?.hidden)return 'loading '+JSON.stringify([document.readyState,document.title,!!$('game'),$('boot')?.hidden,document.hidden,typeof window.qa,document.scripts.length,Date.now()>>16,$('game')?.width,window.errors,Math.floor(performance.now()/3000)])
 if(!window.probing){
    window.probing={frames:0}
    requestAnimationFrame(function check(){if(++window.probing.frames<6)requestAnimationFrame(check)})
 }
 let p=window.probing
 if(p.frames<6)return 'loading frames '+p.frames
 const key=(code,event='keydown')=>window.dispatchEvent(new KeyboardEvent(event,{code}))
 if(!p.start){
    p.start=performance.now();p.index=window.frameIdx
    key('Digit3');key('Digit3','keyup');key('Digit0');key('Digit0','keyup');key('KeyH');key('KeyH','keyup');key('KeyW')
    return 'start '+JSON.stringify([document.title,Math.round(p.start),$('game').width,window.qa?.frame()])
 }
 const speed=$('read')?.innerText||''
 const n=window.frameIdx-p.index
 if(n<114)return 'moving '+Math.round(parseInt(speed)/10)*10
 if(n===114){
   if(!(parseInt(speed)>43))return 'ERROR approach '+speed
   p.enter=speed;p.peak=0;key('KeyA');key('Space')
 }
 const drift=Number((speed.split('Занос ')[1]||'0°').split('°')[0])
 p.peak=Math.max(p.peak,drift)
 if(n===129)key('Space','keyup')
 if(n===167){key('KeyW','keyup');key('KeyA','keyup')}
 if(n<179)return 'turning '+Math.floor(drift/5)*5
 if(!(p.peak>31))return 'ERROR no drift '+p.peak
 return 'pass '+JSON.stringify([p.enter,speed,p.peak,window.frameIdx-p.index,$('game').width,errors])
})()
"""
var lastLog=""
func test(){
 web.evaluateJavaScript(probe){value,err in
  let s=value as? String ?? err?.localizedDescription ?? "loading"
  if s != lastLog && !s.hasPrefix("start") && !s.hasPrefix("pass"){print(s);fflush(stdout);lastLog=s}
  if s.hasPrefix("ERROR"){print(s);exit(2)}
  if s.hasPrefix("start"){print(s);fflush(stdout)}
  if s.hasPrefix("pass"){
   print(s);fflush(stdout)
   web.takeSnapshot(with:nil){image,error in
    if let tiff=image?.tiffRepresentation,let rep=NSBitmapImageRep(data:tiff),let jpg=rep.representation(using:.jpeg,properties:[.compressionFactor:0.94]){try? jpg.write(to:dir.appendingPathComponent("webkit-chase.jpg"));exit(0)}
    exit(3)
   }
   return
  }
  DispatchQueue.main.asyncAfter(deadline:.now()+0.021){test()}
 }
}
DispatchQueue.main.asyncAfter(deadline:.now()+1.5){test()}
DispatchQueue.main.asyncAfter(deadline:.now()+105){print("timeout");exit(1)}
app.run()
