// Run with node figures-test.mjs. No GPU or saved game required.
import assert from 'node:assert/strict'
import * as T from 'three'
import {driftFigures} from './driftFigures.js'
const wheels=[-1,1,-1,1].map((x,i)=>{
 const wheel=new T.Object3D()
 wheel.position.set(.77*x,.33,i<2?-1.4:1.4)
 wheel.updateMatrixWorld()
 return wheel
})
globalThis.innerWidth=1366
globalThis.innerHeight=768
const cam=new T.PerspectiveCamera(54,innerWidth/innerHeight,.05,110)
const renderer={clearDepth(){},render(stage,eye){assert.equal(stage.children.length,1);assert.equal(eye,cam)}}
const display=driftFigures(renderer,wheels)
const score={pot:562.9,time:2,result:0,last:0}
function frame(x,show=true){
 cam.position.set(x,2,6)
 cam.lookAt(0,.3,0)
 cam.updateMatrixWorld()
 display.draw(cam,score,1/60,show,false)
}
frame(-2)
assert.equal(display.hub,2)
assert.equal(display.text,'+562')
assert.equal(display.alpha,1)
const digits=()=>display.caption.children.filter(m=>m.visible&&m.geometry.type==='ExtrudeGeometry')
assert.equal(digits().length,4)
for(const obj of digits()){
 obj.geometry.computeBoundingBox()
 assert(obj.geometry.boundingBox.getSize(new T.Vector3()).z>.25)
}
for(let n=0;n<40;n++)frame(n%2?.02:-.02)
assert.equal(display.hub,2)
for(let n=0;n<18;n++)frame(2)
assert.equal(display.hub,3)
assert.equal(display.alpha,1)
assert.ok(display.anchor.position.equals(wheels[3].position))
score.last=562;score.pot=0;score.result=2.2;frame(2)
assert.equal(display.text,'+562')
assert.equal(display.alpha,1)
score.result=1.5;frame(2)
assert.ok(display.alpha>0&&display.alpha<1)
frame(2,false)
assert.equal(display.anchor.visible,false)
score.result=0;frame(2)
assert.equal(display.anchor.visible,false)
score.pot=3;frame(-2)
assert.equal(display.text,'+3')
assert.equal(digits().length,2)
console.log('PASS · nearest rear hub, stable centre, single 3D total, settlement, fade and cabin')
