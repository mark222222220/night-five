# SPDX-License-Identifier: AGPL-3.0-only
from math import sin,cos,pi
def alloy(b,patch,R,W,count,style):
 # Axis of rotation is X. Lathe the beads, flanges, grooves and sidewall.
 h=R*({'monoblock':.682,'steel':.596,'classic':.553,'sport':.717}[style])
 def sector(kind,a,z,x,y,t=0,d=2*pi,n=64):
  patch(b,kind,lambda u,v:(x+v*(y-x),(a+v*(z-a))*sin(t+u*d),(a+v*(z-a))*cos(t+u*d)),n)
 def lathe(kind,prof):
  for (r,x),(r2,x2) in zip(prof,prof[1:]):sector(kind,r,r2,x,x2)
 for sign in (-1,1):
  lathe(16,[(h-.008,W*.86*sign),(h+.006,W*sign),(h+.016,W*sign),(h+.017,W*1.022*sign),(h+.019,W*sign),(R-.038,W*1.025*sign),(R-.011,W*.9*sign),(R,W*.79*sign)])
 prev=(-.79*W,R)
 for x,r in [(-.48,R),(-.46,R-.009),(-.41,R-.009),(-.395,R),(-.06,R),(-.045,R-.009),(.045,R-.009),(.06,R),(.395,R),(.41,R-.009),(.46,R-.009),(.48,R),(.79,R)]:
  sector(16,prev[1],r,prev[0],x*W);prev=x*W,r
 lathe(19,[(h,-W*.9),(h,W*.96),(h-.005,W*1.01),(h-.014,W*.99),(h-.019,W*.85)])
 lathe(0,[(h-.019,W*.85),(h-.019,-W*.8),(0,-W*.8)])
 sector(25,0,h*.78,.024,.024)
 sector(0,0,h*.98,.032,.032)
 if style=='classic':
  lathe(2,[(0,W*1.27),(.098,W*1.22),(h*.89,W*.92),(h*.9,W*.8)])
  sector(19,0,.065,W*1.29,W*1.27)
  return
 for j in range(count):
  step=2*pi/count
  def spoke(u,v):
   a=step*(j+(u-.5)*(.78-.28*v if style=='monoblock' else .96-.17*v if style=='steel' else .43-.21*v))
   r=h*(.293+v*.65)
   x=W*(.778+.154*sin(pi*v)+.08*v-.049*(2*u-1)**6)
   return x,r*cos(a),r*sin(a)
  patch(b,19,spoke,8,7)
  for q in (0,1):
   def edge(u,v):
    x,y,z=spoke(q,u)
    return (x-v*.042,y,z)
   patch(b,19,edge,7)
 lathe(19,[(0,W*.78),(h*.36,W*.79),(h*.42,W*.84)])
 sector(0,.01,.042,W*.8,W*.805)
 sector(2,0,.031,W*.825,W*.81)
 for i in range(5 if style!='steel' else 4):
  a=i*2*pi/(4 if style=='steel' else 5)
  for size,k,x in [(.012,0,.851),(.006,19,.86)]:
   patch(b,k,lambda u,v:(W*x,.052*cos(a)+size*v*cos(2*pi*u),.052*sin(a)+size*v*sin(2*pi*u)),10)
