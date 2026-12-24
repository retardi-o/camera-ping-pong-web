(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={halfLength:1.37,halfWidth:.7625,floor:-.76,netHeight:.1525,netOverhang:.1525},t={radius:.03,gravity:9.81,bounce:.86,grip:.94,topspinPull:3.2,sidespinPull:1.5},n={base:.5,rallyStep:.012,rallyMax:.3},r={window:560,minWindow:200,cooldown:500,lateGrace:340,longestGrace:650,hitStop:60,follow:180,carry:470,carryStep:90,swingLead:40,ringLead:900,judgeDelay:220,wideShrink:.2,perfect:.3},i={early:120,power:.4,faint:.15,wait:240,longestWait:500,stronger:.1},a={speed:.65,time:250,memory:1500},o={help:.8,aim:1.25,slowest:.85,quicker:.6,fastest:1,smash:.95,contactDistance:.2,strikeZone:.9},s={forehand:{topspin:1.15,pace:1},backhand:{topspin:.7,pace:1.05}},c={scoop:.5,power:.3,height:1.35,depth:.6,pace:.35,bite:1.8,fastBall:.95,known:.7,lift:.36,counter:.2},l={reach:.9,doublesNearest:.15,beside:.06,follow:130,swingSpeed:2.6,swingRest:260},u={palm:.25,clearPalm:.7,settle:120,low:.9},d={limit:4.5,strong:17,carry:180,span:90,minMove:.28,release:.65,maxGap:650,highestLimit:8,highestStrong:50},f={limit:4.5,strong:22},p={width:1280,height:720,frameRate:30,dark:.22,slowFps:20,assumedDelay:60,lostWindow:1e4},m={points:11,lead:2,serveEvery:2,pointPause:1700,serveGuard:450},h={feedPause:900,firstFeed:1600},g={gentle:{pace:.85,miss:.1,missPerPower:.32,missPerHeat:.012,power:[.05,.3],spread:.35,spin:.1,snake:.03,fooled:.4},steady:{pace:1,miss:.05,missPerPower:.26,missPerHeat:.008,power:[.2,.6],spread:.6,spin:.35,snake:.07,fooled:.18},fierce:{pace:1.12,miss:.02,missPerPower:.2,missPerHeat:.005,power:[.4,.95],spread:.85,spin:.7,snake:.12,fooled:.12}},_={version:3,codeLength:5,codeLetters:`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`,peerPrefix:`camera-ping-pong-1-`,poseEvery:40,relayPoseEvery:90,pingEvery:1e3,silentAfter:6e3,answerWithin:1e4,connectTimeout:2e4,relayAfter:3500,relayAfterLoss:1500,reconnectFor:2e4},v=(e,t,n)=>Math.min(n,Math.max(t,e)),y=(e,t,n)=>e+(t-e)*n,b=e=>{let t=v(e,0,1);return t*t*(3-2*t)},x=(e,t,n)=>({x:y(e.x,t.x,n),y:y(e.y,t.y,n),z:y(e.z,t.z,n)}),S=(e,t,n=1)=>({x:e.x+t.x*n,y:e.y+t.y*n,z:e.z+t.z*n}),C=(e,t)=>e.x*t.x+e.y*t.y,w=e=>{let t=Math.hypot(e.x,e.y);return t>1e-6?{x:e.x/t,y:e.y/t}:{x:0,y:1}},T=e=>+(e===0),E=e=>e===0?1:-1,D=e=>e%2,O=(e,t,n=1)=>(e+n)%t,k=e=>(e+2)%4,A={stroke:`forehand`,lean:0,lefty:!1},j=9,M=1e-5,N=e=>({x:e.side*t.sidespinPull,y:-t.gravity-e.top*t.topspinPull,z:0}),P=(e,t,n,r)=>({x:e.x+t.x*r+.5*n.x*r*r,y:e.y+t.y*r+.5*n.y*r*r,z:e.z+t.z*r+.5*n.z*r*r}),ee=(e,t,n)=>({x:e.x+t.x*n,y:e.y+t.y*n,z:e.z+t.z*n}),te=(e,t,n,r)=>{let i=-n.y,a=t.y*t.y+2*i*(e.y-r);return a<0?1/0:(t.y+Math.sqrt(a))/i},ne=n=>Math.abs(n.x)<=e.halfWidth+t.radius*.5&&Math.abs(n.z)<=e.halfLength+t.radius*.5,re=(n,r,i)=>{if(Math.abs(n.z)<M||n.z*r.z>=0)return 1/0;let a=-n.z/r.z,o=P(n,r,i,a);return o.y<e.netHeight+t.radius*.4&&o.y>-t.radius&&Math.abs(o.x)<e.halfWidth+e.netOverhang?a:1/0},ie=(e,n,r)=>{let i=te(e,n,r,t.radius);return i>M&&ne(P(e,n,r,i))?i:1/0},ae=(e,n)=>({x:e.x*t.grip*(1-(n.bite??0)*.8)+n.side*.25,y:-e.y*t.bounce,z:e.z*t.grip*(1-(n.bite??0)*c.bite)+Math.sign(e.z)*n.top*.45}),F=e=>({x:e.x*.25,y:Math.min(e.y*.2,.2),z:-e.z*.07}),I=e=>({x:e.x*.7,y:-e.y*.62,z:e.z*.7}),L=e=>({top:e.top*.5,side:e.side*.5}),oe=(e,t)=>{let n=T(e.by),r=e.serve?[e.by,n]:[n];for(let e=0;e<r.length;e++){let n=t[e];if(!n)return{good:!1,reason:`out`,after:3};if(n.kind!==`table`||n.side!==r[e])return{good:!1,reason:n.kind===`floor`?`out`:`net`,after:n.after}}return{good:!0,reason:`missed`,after:t[r.length-1].after}},se=n=>{let r=[],i=[],a=n.p,o=n.v,s=n.spin,c=0;for(;r.length<j;){let n=N(s),l=re(a,o,n),u=ie(a,o,n),d=Math.max(te(a,o,n,e.floor+t.radius),M),f=Math.min(l,u,d),p=r.length===8;if(r.push({from:c,to:p?1/0:c+f,p:a,v:o,pull:n,spin:s}),p)break;let m=P(a,o,n,f),h=ee(o,n,f),g=f===l?`net`:f===u?`table`:`floor`;c+=f;let _=m.z>=0?0:1;i.push({after:c,kind:g,p:m,side:_,speed:Math.abs(g===`net`?h.z:h.y)}),g===`table`?(a={...m,y:t.radius},o=ae(h,s),s=L(s)):g===`net`?(a={...m,z:-Math.sign(h.z)*.002},o=F(h),s={top:0,side:0}):(a={...m,y:e.floor+t.radius},o=I(h),s={top:0,side:0})}return{launch:n,segments:r,contacts:i,verdict:oe(n,i)}},R=(e,t)=>(t-e.launch.at)/1e3*e.launch.pace,ce=(e,t)=>e.launch.at+t*1e3/e.launch.pace,le=e.floor+t.radius,ue=(e,t)=>{let n=Math.max(t,0),r=e.segments.find(e=>n<e.to)??e.segments.at(-1),i=n-r.from,a=P(r.p,r.v,r.pull,i);return r.to===1/0&&a.y<le?{p:{...a,y:le},v:{x:0,y:0,z:0},spin:r.spin}:{p:a,v:ee(r.v,r.pull,i),spin:r.spin}},de=(e,t)=>ue(e,R(e,t)),fe=-.12,pe=(t,n)=>{if(!t.verdict.good)return null;let{launch:i,contacts:a,verdict:s}=t,c=E(T(i.by)),l=a.find(e=>e.after===s.after),u=a.find(e=>e.after>s.after),d=t.segments.find(e=>e.from===s.after),f=u?u.after:s.after+1,p=((e.halfLength+o.contactDistance)*c-d.p.z)/d.v.z,m=te(d.p,d.v,d.pull,fe),h=d.v.z*c<0,g=h?-d.p.z/d.v.z:1/0,_=Math.min(f-s.after,m,g),y=s.after+Math.min(p>0?p:_,_*(h?.5:.72)),b=ue(t,y).p,x=v(Math.abs(b.x)/e.halfWidth,0,1),S=Math.max(r.window*n*(1-r.wideShrink*x),r.minWindow*Math.min(n,1)),C=ce(t,y),w=ce(t,l.after);return{open:Math.max(C-S/2,w),ideal:C,close:Math.min(C+S/2,ce(t,s.after+_)),p:b}},me=(e,t)=>n.base*e*(1+Math.min(n.rallyMax,n.rallyStep*t)),he=({dir:e,help:t})=>v(e.x*y(1,o.aim,t),-1,1),ge=(e,t)=>{let n=e*(o.slowest+o.quicker*t);return Math.min(n,Math.max(e,o.fastest))},_e=({dir:e,by:t,stroke:n=`forehand`},r)=>{let i=e.y*(.25+r*.6)*s[n].topspin;return{top:v(e.y>0?i:e.y*.7,-.8,1),side:v(e.x*.35*E(t),-.4,.4)}},ve=(e,t,n,r)=>({x:(t.x-e.x)/r-.5*n.x*r,y:(t.y-e.y)/r-.5*n.y*r,z:(t.z-e.z)/r-.5*n.z*r}),ye=(n,r,i)=>{let a=-n.z/r.z;return n.y+r.y*a+.5*i.y*a*a-e.netHeight-t.radius},z=n=>{let r=E(n.by),i=Math.abs(v(n.timing,-1,1)),a=y(1.18,.8,n.help)*(1+i*y(.35,.05,n.help)),o=Math.max(0,n.power-1),s=y(.56,.84,v(n.power,0,1))+n.dir.y*.05+o*y(.9,-.05,n.help)+i*y(.14,.02,n.help);return{x:he(n)*a*e.halfWidth*r,y:t.radius,z:-r*s*e.halfLength}},be=({spin:e})=>(e.bite??0)>0,xe=({power:e,timing:t,against:n,known:r=0})=>{let i=b((Math.abs(t)-.3)/.7),a=y(.5,1,v(e/.6,0,1)),o=b(((n?.power??0)-.5)/(c.fastBall-.5));return v((1-i*.8)*a*(1-o*.7)*c.known**r,.05,1)},Se=n=>{let{by:r,p:i,dir:a,seat:o=r}=n,s=E(r),l={top:-.6,side:v(a.x*.4*s,-.4,.4),bite:xe(n)},u=N(l),d={x:he(n)*.7*e.halfWidth*s,y:t.radius,z:-s*c.depth*e.halfLength},f=Math.sqrt(2*(c.height-i.y)/-u.y),p=Math.sqrt(2*(c.height-d.y)/-u.y);return{at:n.at,p:i,v:ve(i,d,u,f+p),spin:l,pace:ge(n.pace,c.pace),by:r,seat:o,serve:!1,power:Math.min(n.power,.5)}},B=({power:e,dir:t,against:n})=>{let r=n?.spin.bite??0;return e*.8+Math.max(0,t.y)*.5<c.lift*Math.min(1,r*1.5)},Ce=(e,t,n)=>{let r=-e.z/t.z;return{...t,y:t.y-(ye(e,t,n)+.06)/r}},V=e=>{if(e.snake)return Se(e);let t=Math.abs(v(e.timing,-1,1)),n=e.against&&be(e.against)&&e.power>.5?c.counter:0,r=v((e.power+n)*y(1.08,.88,t),0,1.25),i=_e(e,r),a=N(i),o=z(e),l=y(-.03,.06,e.help)+(e.dir.y<0?-.01:.02),u=y(.64,.33,v(r,0,1.1)/1.1),d=ve(e.p,o,a,u);for(;ye(e.p,d,a)<l&&u<1.1;)u+=.01,d=ve(e.p,o,a,u);return{at:e.at,p:e.p,v:B(e)?Ce(e.p,d,a):d,spin:i,pace:ge(e.pace,r)*s[e.stroke??`forehand`].pace,by:e.by,seat:e.seat??e.by,serve:!1,power:r}},we=(t,n)=>{let r=l.reach*e.halfWidth,i=v(t,-1,1);return n===4?y(l.doublesNearest,r,(i+1)/2):i*r},Te=(t,n)=>{let r=l.reach*e.halfWidth;return n===4?(t-l.doublesNearest)/(r-l.doublesNearest)*2-1:t/r},Ee=(t,n=.22)=>({x:n*E(t),y:.26,z:(e.halfLength+.14)*E(t)}),et=t=>{let n=he(t);if(t.players!==4)return n*.74*e.halfWidth;let r=(t.p.x*E(t.by)*.7-.02)/.3;return-v(y(.12,.86,(1-n)/2)*e.halfWidth,.05,Math.max(r,.05))},tt=n=>{let r=E(n.by),i=v(n.power,0,1),a={x:et(n)*r,y:t.radius,z:-r*y(.5,.82,i)*e.halfLength},o=n.p.y-t.radius,s=t.gravity,c=y(.58,.44,i),l={x:n.p.x*.6,y:t.radius,z:r*.6*e.halfLength},u={x:0,y:0,z:-r};for(let r=0;r<40;r++){let r=.5*s*c/t.bounce,i=r*r-2*s*o,d=Math.abs(l.z)/(Math.abs(l.z)+Math.abs(a.z)),f=.5*s*c*c*d*(1-d)+t.radius;if(i<0||f<e.netHeight+t.radius+.035){c+=.01;continue}let p=(r-Math.sqrt(i))/s,m={x:(a.x-l.x)/c/t.grip,z:(a.z-l.z)/c/t.grip};u={x:m.x,y:s*p-r,z:m.z},l={x:y(l.x,n.p.x+m.x*p,.6),y:t.radius,z:y(l.z,n.p.z+m.z*p,.6)}}return{at:n.at,p:n.p,v:u,spin:{top:0,side:0},pace:ge(n.pace,i*.7),by:n.by,seat:n.seat??n.by,serve:!0,power:i*.7}},nt=(t,n)=>{let r=E(n),i=e.halfLength+o.strikeZone;return{x:v(t.x,-e.halfWidth-.35,e.halfWidth+.35),y:v(t.y,-.1,.95),z:r*v(t.z*r,.15,i)}},rt=650,it=210,at=45,ot=230,st=280,ct=555,lt=500,ut=150,dt=.24,ft=t.radius,pt={right:0,back:.3},mt={right:1.05,back:.7},ht={natural:1,least:.55,most:1.5},gt={forehand:{across:.42,forward:.24,contact:1.2,finish:-.7},backhand:{across:.24,forward:.2,contact:1.12,finish:-.2}},_t={forehand:{right:.17,up:-.08,back:.25},backhand:{right:.09,up:-.05,back:.17}},vt={x:0,y:0,z:0},yt=(e,t)=>1-Math.exp(-e/t),bt=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),xt=(e,t)=>e===`forehand`===t?-1:1,St=(e,t,n=!1)=>e.x*E(t)*(n?-1:1)>-.08?`forehand`:`backhand`,Ct=class{seat;players;side;hand={x:0,y:0};slowHand={x:0,y:0};grip=A;lean=0;guided=!1;stand=null;pose;stroke=null;leftover=null;turned={from:0,to:0,since:-1/0};updated=-1/0;followed=null;followedAt=-1/0;constructor(e,t){this.seat=e,this.players=t,this.side=D(e),this.pose={...this.home(),turn:0}}moveHand(e,t){this.hand={x:v(e.x,-1,1),y:v(e.y,-1,1)},this.grip=t,this.guided=!0}swing(e,t,n,r,i,a){this.stroke={at:e,dir:t,power:n,p:r,stroke:i,snake:a},this.chooseStroke(i),this.carryOver(this.shapeOf(this.stroke,e),this.updated,!0)}turnStroke(e,t,n,r){this.stroke&&(this.stroke={...this.stroke,dir:e,power:t,stroke:n,snake:r},this.chooseStroke(n),this.carryOver(this.shapeOf(this.stroke,this.updated),this.updated,!1))}follow(e,t){this.followed=e,this.followedAt=t}current(){return this.pose}update(e,t){let n=this.updated===-1/0?1e4:v(e-this.updated,0,100);if(this.updated=e,this.settle(n,t),this.stroke&&e-this.stroke.at>=ct&&(this.stroke=null,this.leftover=null),this.stroke)return this.pose={...this.strokePose(this.stroke,e),turn:this.turn(e)},this.pose;let r=this.friendPose(e);if(r)return this.turned={from:r.turn,to:r.turn,since:-1/0},this.approach(r,yt(n,45),r.turn),this.pose;!this.guided&&t.window&&(this.grip={...this.grip,stroke:St(t.window.p,this.side,this.grip.lefty)}),this.chooseStroke(this.grip.stroke);let{goal:i,time:a}=this.waiting(e,t);return this.approach(i,yt(n,a),null),this.pose}approach(e,t,n){this.pose={p:x(this.pose.p,e.p,t),roll:y(this.pose.roll,e.roll,t),pitch:y(this.pose.pitch,e.pitch,t),turn:n===null?this.turn(this.updated):y(this.pose.turn,n,t)}}settle(e,t){let n=this.standAt(t.turn),r=yt(e,170),{right:i,back:a}=this.stand??n;this.stand={right:y(i,n.right,r),back:y(a,n.back,r)};let o=yt(e,420);this.slowHand={x:y(this.slowHand.x,this.hand.x,o),y:y(this.slowHand.y,this.hand.y,o)},this.lean=y(this.lean,this.grip.lean,yt(e,70))}standAt(e){return this.players===2||e?pt:{right:mt.right*(this.seat<2?1:-1),back:mt.back}}chooseStroke(e){let t=e===`forehand`?0:Math.PI;this.turned.to!==t&&(this.turned={from:this.pose.turn,to:t,since:this.updated})}turn(e){let{from:t,to:n,since:r}=this.turned;return y(t,n,b((e-r)/ut))}friendPose(e){return this.followed&&e-this.followedAt<lt?this.followed:null}carryOver(e,t,n){if(t===-1/0){this.leftover=null;return}let r=bt(this.pose.p,e.p),i=Math.hypot(r.x,r.y,r.z),a=n&&this.stroke.at>t+20,o=n&&!a?Math.max(0,1-dt/Math.max(i,1e-6)):1,s=this.pose.roll-e.roll,c=this.pose.pitch-e.pitch;this.leftover={since:t,lasts:n?Math.max(60,this.stroke.at-t):110,p:x(vt,r,o),turnsFor:60+40*Math.max(Math.abs(s),Math.abs(c)),roll:s,pitch:c}}moved(t,{right:n,up:r,back:i}){let a=E(this.side),o={x:t.x+n*a,y:t.y+r,z:t.z+i*a},s=Math.abs(o.x)<e.halfWidth+.12&&Math.abs(o.z)<e.halfLength+.12?Math.min(.1,t.y):-.3;return{...o,y:Math.max(o.y,s)}}home(){let t=E(this.side),{right:n,back:r}=this.stand??this.standAt(!0),i=xt(this.grip.stroke,this.grip.lefty),a=v(Math.abs(n)/mt.right,0,1),o=v(-this.hand.y-.35,0,.65);return{p:{x:(n+(i*.16+this.hand.x*.5)*y(1,.25,a))*t,y:.14+this.hand.y*y(.2,.08,a),z:(e.halfLength+r)*t},roll:this.waitingRoll(),pitch:-.05+o*.9}}waitingRoll(){let{stroke:e,lefty:t}=this.grip,n=xt(e,t),r=ht.natural+(this.lean*.6+this.hand.x*.15)*n;return-n*v(r,ht.least,ht.most)}waiting(e,t){let n=this.home();if(t.serveAt)return{goal:this.servePose(t.serveAt,n),time:45};let{flight:r,window:i}=t;if(!r||!i)return{goal:n,time:60};let a=b(1-(i.ideal-e)/rt)*(1-b((e-i.close)/260)),o=e>i.ideal?nt(de(r,e).p,this.side):i.p,s=this.drawnBack(o,i.ideal-e,n);return{goal:{p:x(n.p,s.p,a),roll:y(n.roll,s.roll,a),pitch:y(n.pitch,s.pitch,a)},time:y(60,22,a)}}servePose(e,t){let n=xt(this.grip.stroke,this.grip.lefty),{x:r,y:i}=this.liveliness();return{p:this.moved(e,{right:n*.06+r*.5,up:-.03+i*.5,back:.12}),roll:t.roll,pitch:t.pitch}}liveliness(){return{x:v((this.hand.x-this.slowHand.x)*.35,-.09,.09),y:v((this.hand.y-this.slowHand.y)*.3,-.09,.09)}}drawnBack(e,t,n){let{stroke:r,lefty:i}=this.grip,a=xt(r,i),o=_t[r],s=1-b(t/it),c=this.guided?y(1,.55,s):1-s,{x:l,y:u}=this.liveliness(),d=v(-this.hand.y-.35,0,.65);return{p:this.moved(e,{right:a*o.right*c+l,up:o.up*c+u-d*.12,back:ft+o.back*c}),roll:y(n.roll,-a*(gt[r].contact+.25*c),.6),pitch:n.pitch+.12*c}}strokePose(e,t){let n=this.shapeOf(e,t);if(!this.leftover)return n;let{since:r,lasts:i,turnsFor:a,p:o,roll:s,pitch:c}=this.leftover,l=1-b((t-r)/i),u=1-b((t-r)/a);return{p:{x:n.p.x+o.x*l,y:n.p.y+o.y*l,z:n.p.z+o.z*l},roll:n.roll+s*u,pitch:n.pitch+c*u}}shapeOf(e,t){let n=t-e.at,r=this.grip.lefty,i=xt(e.stroke,r),a=v(n/at,0,1)*.06,o=v((n-at)/ot,0,1),s=a+(1-a)*(1-(1-o)**2.4),c=e.snake?this.scoop(e,i,s):this.drive(e,i,s),l=b((n-at-ot)/st),u=this.friendPose(t)??this.home();return{p:x(this.moved(e.p,c.offset),u.p,l),roll:y(c.roll,u.roll,l),pitch:y(c.pitch,u.pitch,l)}}drive({dir:e,power:t,stroke:n},r,i){let a=.7+.4*v(t,0,1.2),{across:o,forward:s,contact:c,finish:l}=gt[n],u=v(-e.y,0,1),d=v(e.y,0,1),f=1-u*.55;return{offset:{right:(-r*o*f*i**1.5+e.x*.12*i)*a,up:(.07+d*.3-u*.34)*i*a,back:ft-s*(1+u*.3)*Math.sin(i*Math.PI*.68)*a},roll:-r*y(c,y(c,l,f),i**1.2),pitch:(u*.6-d*.5)*(1+i*.3)}}scoop({dir:e},n,r){return{offset:{right:(Math.abs(e.x)>.15?Math.sign(e.x):-n)*.42*r,up:-t.radius-.012-.05*Math.sin(r*Math.PI)+.12*r**3,back:.01-.12*r},roll:-n*y(1.35,.85,r),pitch:y(1.2,.95,r)}}},wt=class{random;style;constructor(e,t){this.random=t,this.style=g[e]}answer(e,t,n){let{launch:r}=e,i=r.spin.bite??0,a=Math.abs(t.p.x),o=this.style.fooled*i+this.style.miss+this.style.missPerPower*r.power**2*(.6+a)+this.style.missPerHeat*n,s=this.random()>=v(o,0,.9),l=v((this.random()+this.random()-1)*.6,-1,1),u=s&&i===0&&r.power<c.fastBall/2&&this.random()<this.style.snake,d=l<0?t.ideal-t.open:t.close-t.ideal;return{at:s?t.ideal+l*d*.6:t.close-40,hits:s,dir:u?this.scoop():this.direction(),power:u?y(.35,.8,this.random()):Math.max(this.power(),i*.6),timing:l,stroke:St(t.p,T(r.by)),snake:u}}serve(e){return{at:e+y(700,1300,this.random()),hits:!0,dir:this.direction(),power:this.power()*.8,timing:0,stroke:this.random()<.7?`forehand`:`backhand`,snake:!1}}servesFrom(){return this.random()*2-1}scoop(){return{x:this.random()<.5?-.9:.9,y:.3}}power(){return y(this.style.power[0],this.style.power[1],this.random())}direction(){let e=v((this.random()*2-1)*this.style.spread*1.15/o.aim,-.8,.8),t=this.random()<this.style.spin*.35;return{x:e,y:Math.sqrt(1-e*e)*(t?-1:1)}}},Tt=170,Et={x:0,y:0,z:0},en=class{flight;window;receiver;to;reported=0;jump=Et;jumpAt=-1/0;constructor(e,t,n,r=null,i=e.at){this.flight=se(e),this.window=pe(this.flight,t),this.receiver=T(e.by),this.to=O(e.seat,n),r&&(this.jump=S(r,de(this.flight,i).p,-1),this.jumpAt=i)}newContacts(e){let t=[];for(;this.reported<this.flight.contacts.length;){let n=this.flight.contacts[this.reported];if(ce(this.flight,n.after)>e)break;t.push(n),this.reported++}return t}replaces(e){this.reported=e.reported}skipContacts(){this.reported=this.flight.contacts.length}faultTime(){return ce(this.flight,this.flight.verdict.after)+r.judgeDelay}place(e){let t=(e-this.jumpAt)/Tt,n=de(this.flight,e).p;return t>=0&&t<1?S(n,this.jump,(1-t)**2):n}strikeAt(e){return nt(this.place(e),this.receiver)}get comesBack(){let e=this.flight.contacts[1];return this.isSnake&&e!==void 0&&e.p.z*E(this.flight.launch.by)>0}get isSnake(){return be(this.flight.launch)}look(e){let{launch:t}=this.flight,{v:n,spin:r}=de(this.flight,e);return{p:this.place(e),v:n,spin:{...r,bite:t.spin.bite},power:t.power}}ring(e){return!this.window||e>this.window.close||e<this.window.ideal-r.ringLead?null:{p:this.window.p,closeness:Math.min(1,1-(this.window.ideal-e)/r.ringLead),open:e>=this.window.open}}landing(e){let{verdict:t,contacts:n}=this.flight;return!t.good||e>ce(this.flight,t.after)?null:n.find(e=>e.after===t.after)?.p??null}},tn=class{used=-1;quietUntil=-1/0;nearest=null;newBall(){this.nearest=null}offer(e,t){if(e.id===this.used||e.start<this.quietUntil)return null;let n=nn(e,t);return(this.nearest===null||Math.abs(n)<Math.abs(this.nearest))&&(this.nearest=n),Math.max(e.start,t.open)>Math.min(e.end,t.close)?null:{pulse:e,offset:n,timing:an(n,t)}}spend(e,t){this.used=e.id,this.quietUntil=e.start+r.cooldown,this.nearest=t}isFree(e){return e.id!==this.used&&e.start>=this.quietUntil}nearestOffset(){return this.nearest}},nn=(e,t)=>e.start+r.swingLead-t.ideal,rn=({pulse:e,offset:t},n)=>!e.sure&&e.power<i.power&&(n||t<-i.early),an=(e,t)=>{let n=e<0?t.ideal-t.open:t.close-t.ideal;return v(e/Math.max(n,r.window*.25),-1,1)},on=class{spot=0;hand=0;movedAt=-1/0;busyUntil=-1/0;updated=-1/0;update(e,t){if(t!==this.hand){let n=Math.abs(t-this.hand)/Math.max(e-this.movedAt,8)*1e3;this.busyUntil=n>l.swingSpeed?e+l.swingRest:this.busyUntil,this.hand=t,this.movedAt=e}let n=Math.max(0,Math.min(e-this.updated,100));return this.updated=e,e>=this.busyUntil&&(this.spot=y(this.spot,t,1-Math.exp(-n/l.follow))),this.spot}},sn=e=>Math.abs(e)<=r.perfect?`perfect`:Math.abs(e)<=.72?`good`:e<0?`early`:`late`,cn=({v:e,spin:t,by:n})=>w({x:e.x*E(n)/3,y:t.top>=0?1:-.7}),ln=({scoop:e=0,power:t,dip:n},r)=>!r&&(n===`under`||e>=c.scoop&&t>=c.power),un=class{options;you;seat;players;stats={rallies:0,longestRally:0,perfect:0};bats;judge=new tn;ball=null;ballHiddenFrom=1/0;held=null;leaving=null;waiting=null;suspended=!1;snakes=[];handX=0;grip=A;spot=new on;spots=[0,0,0,0];constructor(e){this.options=e,this.seat=e.you,this.you=D(e.you),this.players=e.players??2;let t=this.players===4?[0,1,2,3]:[0,1];this.bats=t.map(e=>new Ct(e,this.players))}leaves(e){}update(e){this.suspended||(this.waiting&&e>=this.waiting.until&&this.take(this.waiting,e),this.held&&e>=this.held.settlesAt?this.release(e):this.held&&e>=this.held.leavesAt&&!this.held.announced&&(this.held.announced=!0,this.leaves(this.leaving.flight.launch)),this.spots[this.seat]=this.spot.update(e,this.handX),this.reportContacts(e),this.advance(e))}hand(e,t=this.grip){this.handX=e.x,this.grip=t,this.bats[this.seat].moveHand(e,t)}setLateGrace(e){this.options.lateGrace=e}retune(e){Object.assign(this.options,e)}suspend(){this.suspended=!0,this.dropStroke()}swing(e,t){if(!this.suspended){if(this.held)this.refine(e,t);else if(this.serving()===this.seat)this.judge.isFree(e)&&this.mayServe(e)&&this.consider({pulse:e,offset:0,timing:0},!0,t);else if(this.ball?.to===this.seat&&this.ball.window&&this.awaitsHit()){let n=this.judge.offer(e,this.ball.window);n&&this.consider(n,!1,t)}}}frame(e){let t=this.bats.map(t=>t.update(e,this.taskOf(t.seat))),n=this.held?null:this.incoming(this.seat);return{now:e,ball:this.ballLook(e),bats:t.map((e,t)=>this.showsBat(t)?e:null),ring:n?.ring(e)??null,landing:n?.landing(e)??null}}get swinging(){return this.held!==null||this.waiting!==null}dropStroke(){this.held=null,this.leaving=null,this.waiting=null}awaitsHit(){return!0}showsBat(e){return!0}upNext(){return this.ball?.to??this.seat}servesFrom(e,t){this.spots[e]=t}serveFrom(e){return Ee(D(e),we(this.spots[e],this.players))}strikeFrom(e,t,n,r){let{dir:i,power:a,stroke:o,snake:s}=t,c=n?this.serveFrom(e):this.ball.strikeAt(r);this.bats[e].swing(r,i,a,c,o,s),this.options.emit({type:`strike`,seat:e,p:c,power:a,word:null,offset:null,stroke:o,snake:s});let l=this.shotFrom({...t,seat:e,at:r,p:c},n);this.put(l,r),this.launched(l)}put(e,t,n=null){this.ball=new en(e,this.options.windowSize,this.players,n,t),this.ballHiddenFrom=1/0,this.waiting=null,be(e)&&this.snakes.push(e.seat),this.ball.to===this.seat&&this.judge.newBall()}showFriendStroke(e,t){let{seat:n,power:r,p:i}=e;this.bats[n].swing(t,cn(e),r,i,this.shownStroke(n),be(e))}shownStroke(e){return this.bats[e].current().turn>Math.PI/2?`backhand`:`forehand`}correct(e,t){let n=this.ball,{seat:r,p:i,power:a}=e,o=cn(e),s=this.shownStroke(r),c=be(e);n.isSnake&&this.snakes.pop(),this.put({...e,at:n.flight.launch.at},t,n.place(t)),this.ball.replaces(n),this.bats[r].turnStroke(o,a,s,c),this.options.emit({type:`refine`,seat:r,p:i,dir:o,power:a,stroke:s,snake:c})}incoming(e){return this.ball?.to===e&&this.awaitsHit()?this.ball:null}taskOf(e){let t=this.incoming(e),n=this.upNext();return{flight:t?.flight??null,window:t?.window??null,serveAt:this.serving()===e?this.serveFrom(e):null,turn:this.players===2||e===n||e===O(n,this.players)}}shotFrom(e,t){let n={...e,by:D(e.seat),help:this.options.help,pace:this.paceNow(),players:this.players,against:t?null:this.ball?.flight.launch,known:this.snakes.filter(t=>t===e.seat).length};return t?tt(n):V(n)}strokeWith(e){return e.stroke??this.grip.stroke}keep(e,t){e.pulse.dip!==`open`||t>=e.since+r.carry||(e.announced||(e.leavesAt=Math.max(e.leavesAt,t+r.carryStep)),e.settlesAt=Math.max(e.settlesAt,t+r.carryStep))}follow({pulse:e,p:t,serve:n,timing:r,leavesAt:i},a){let{dir:o,power:s}=e,c=this.strokeWith(e),l=ln(e,n),u=this.shotFrom({seat:this.seat,at:i,p:t,dir:o,power:s,timing:r,stroke:c,snake:l},n),d=this.leaving?.place(a)??null;this.leaving=new en(u,this.options.windowSize,this.players,d,a)}consider(e,t,n){let r=this.waiting?.strike.pulse,a=this.waiting?.since??n,o={strike:e,serve:t,since:a,until:Math.min(n+i.wait,a+i.longestWait)};(!r||r.id===e.pulse.id||this.turnsInto(r,e.pulse))&&(rn(e,t)?this.waiting=o:this.take(o,n))}turnsInto(e,t){return t.power>=e.power||C(e.dir,t.dir)<0}turnsBack(e,t){return!e.sure&&e.power<i.faint&&t.power>e.power&&C(e.dir,t.dir)<0}take({strike:e,serve:t},n){this.waiting=null,this.hold(e,t?this.serveFrom(this.seat):this.ball.strikeAt(n),n,t)}hold(e,t,n,i){let{pulse:a,timing:o}=e;this.judge.spend(a,e.offset);let s=i?null:sn(o);s===`perfect`&&this.stats.perfect++;let c=n+r.hitStop,l=a.sure?c:n+r.follow;this.held={...e,p:t,serve:i,since:n,leavesAt:c,settlesAt:l,announced:!1},this.keep(this.held,n),this.follow(this.held,n);let u=this.strokeWith(a),d=ln(a,i);this.bats[this.seat].swing(n,a.dir,a.power,t,u,d),this.options.emit({type:`strike`,seat:this.seat,p:t,power:a.power,word:s,offset:i?null:e.offset,stroke:u,snake:d})}refine(e,t){let n=this.held,a=this.turnsBack(n.pulse,e),o=rn(n,n.serve)&&e.power>=n.pulse.power+i.stronger;if(e.id!==n.pulse.id&&!o&&!a)return;a&&(n.settlesAt=Math.max(n.settlesAt,t+r.follow));let s=n.serve?null:this.ball?.window;this.judge.spend(e,s?nn(e,s):0),n.pulse=e,this.keep(n,t),this.follow(n,t),this.bats[this.seat].turnStroke(e.dir,e.power,this.strokeWith(e),ln(e,n.serve))}release(e){let{pulse:t,p:n}=this.held,{flight:r}=this.leaving,i=this.leaving.place(e);this.held=null,this.leaving=null,this.options.emit({type:`refine`,seat:this.seat,p:n,dir:t.dir,power:r.launch.power,stroke:this.strokeWith(t),snake:be(r.launch)}),this.put(r.launch,e,i),this.launched(r.launch)}reportContacts(e){if(!(!this.ball||this.held||e>this.ballHiddenFrom))for(let t of this.ball.newContacts(e))this.options.emit({type:`contact`,kind:t.kind,p:t.p,speed:t.speed})}ballLook(e){let t={v:{x:0,y:0,z:0},spin:{top:0,side:0}};if(this.held){let{p:n,pulse:r,leavesAt:i}=this.held;return e<i?{...t,p:n,power:r.power}:this.leaving.look(e)}let n=this.serving();if(n!==null){let r=this.serveFrom(n),i=this.suspended?0:Math.abs(Math.sin(e/420))*.07;return{...t,p:{...r,y:r.y+i},power:0}}return this.ball&&e<this.ballHiddenFrom?this.ball.look(e):null}},dn=(e,t)=>t===0?[e[0]+1,e[1]]:[e[0],e[1]+1],fn=e=>Math.min(...e)>=m.points-1,pn=e=>{let t=e[0]>e[1]?0:1;return e[t]>=m.points&&Math.abs(e[0]-e[1])>=m.lead?t:null},mn=e=>{let t=e[0]+e[1],n=2*(m.points-1);return fn(e)?n/m.serveEvery+t-n:Math.floor(t/m.serveEvery)},hn=(e,t,n=2)=>O(t,n,mn(e)),gn=e=>pn(e)===null?pn(dn(e,0))===0?0:pn(dn(e,1))===1?1:null:null,_n=400,vn=1200,yn=1500,bn=class extends un{match;score=[0,0];stage=`pause`;rally=0;shot=0;serveAfter=-1;serveOpens=1/0;bots=new Map;setup;plan=null;constructor(e){super({...e,players:e.setup.players,ballSpeed:e.setup.ballSpeed,windowSize:e.setup.windowSize,help:e.setup.help}),this.match=e,this.setup=e.setup,e.computers.forEach(e=>this.addBot(e))}get phase(){return this.stage}get server(){return hn(this.score,this.setup.server,this.players)}get receiver(){return O(this.server,this.players)}get names(){return this.setup.names}get isHost(){return this.seat===0}receive(e,t){e.type===`hit`?this.friendHit(e,t):e.type===`point`?this.friendCalled(e,t):e.type===`state`&&!this.isHost&&e.setup.match===this.setup.match&&(this.setup=e.setup,this.score=e.score,this.rally=e.rally-1,this.restart(t))}friendPoses(e,t){for(let{seat:n,pose:r}of e)n<this.players&&!this.plays(n)&&this.bats[n].follow(r,t)}poses(){return this.bats.filter(({seat:e})=>this.isHost||e===this.seat).map(e=>({seat:e.seat,pose:e.current()}))}takeOver(e,t){this.setup=t,this.addBot(e)}resume(e){this.match.online?this.isHost&&(this.rally+=2,this.sendState(),this.rally--,this.restart(e)):this.restart(e)}advance(e){this.stage===`pause`?(this.serveAfter<0&&(this.serveAfter=e+vn),e>=this.serveAfter&&this.beginServe(e)):(this.stage===`serve`&&!this.plays(this.server)&&this.servesFrom(this.server,this.shownSpot(this.server)),this.plan&&e>=this.plan.at&&this.playPlan(this.plan,e),this.stage===`rally`&&(this.callPoint(e),this.replayLostRally(e)))}launched(e){this.shot++,this.stage=`rally`,this.planAnswer(),this.showTurn(this.ball.to),this.match.online&&this.plays(e.seat)&&this.sendHit(e,this.shot)}leaves(e){this.match.online&&this.sendHit(e,this.shot+1)}paceNow(){let e=this.match.online?1:g[this.match.level].pace;return me(this.options.ballSpeed*e,this.shot)}upNext(){return this.stage===`rally`&&this.ball?this.ball.to:this.server}serving(){return this.stage===`serve`?this.server:null}mayServe(e){return e.start>=this.serveOpens&&e.fromRest!==!1}awaitsHit(){return this.stage===`rally`}plays(e){return e===this.seat||this.bots.has(e)}addBot(e){this.bots.set(e,new wt(this.match.level,this.match.random))}shownSpot(e){let{p:t,roll:n}=this.bats[e].current();return Te(t.x*E(D(e))+Math.sign(n)*l.beside,this.players)}planAnswer(){let{ball:e}=this,t=e?.window?this.bots.get(e.to):null;this.plan=t?t.answer(e.flight,e.window,this.shot):null}showTurn(e){this.players===4&&this.options.emit({type:`turn`,seat:e})}beginServe(e){let{server:t,receiver:n}=this,r=this.bots.get(t);this.rally++,this.shot=0,this.snakes=[],this.ball=null,this.dropStroke(),this.stage=`serve`,this.serveOpens=e+m.serveGuard,this.plan=r?.serve(e)??null,r&&this.servesFrom(t,r.servesFrom()),this.options.emit({type:`serve`,seat:t,receiver:n}),this.showTurn(t)}restart(e){this.suspended=!1,this.dropStroke(),this.plan=null,this.ball=null,pn(this.score)===null?(this.stage=`pause`,this.serveAfter=e+yn):this.stage!==`over`&&this.finish()}playPlan(e,t){if(this.plan=null,this.stage===`serve`){this.strikeFrom(this.server,e,!0,t);return}let n=this.ball.to;if(e.hits){this.strikeFrom(n,e,!1,t);return}let r=this.ball.strikeAt(t),i={...r,x:r.x-.24*E(D(n))};this.bats[n].swing(t,e.dir,e.power,i,e.stroke,!1)}callPoint(e){let{ball:t}=this;if(!t||this.swinging||!this.plays(t.to))return;let n=t.to===this.seat,{good:r,reason:i}=t.flight.verdict;if(!r){e>=t.faultTime()&&this.declare(t.receiver,i,e);return}let a=n?this.options.lateGrace:60;e>t.window.close+a&&(n&&this.options.emit({type:`miss`,offset:this.judge.nearestOffset()}),this.declare(t.flight.launch.by,`missed`,e))}replayLostRally(e){let{ball:t}=this;this.isHost&&this.stage===`rally`&&t&&!this.plays(t.to)&&e>(t.flight.verdict.good?t.window.close:t.faultTime())+_.answerWithin&&this.resume(e)}declare(e,t,n){let r=this.ball.to;if(this.award(e,t,dn(this.score,e),n),this.match.online){let{match:n}=this.setup;this.send({type:`point`,match:n,rally:this.rally,shot:this.shot,by:r,winner:e,reason:t,score:this.score})}}award(e,t,n,r){let i=t===`missed`&&this.ball?.comesBack===!0;this.score=n,this.stage=`pause`,this.plan=null,this.serveAfter=r+m.pointPause,this.ballHiddenFrom=r+m.pointPause*.8,this.stats.rallies++,this.stats.longestRally=Math.max(this.stats.longestRally,this.shot),this.showTurn(null),this.options.emit({type:`point`,winner:e,reason:t,score:n,snake:i}),pn(n)!==null&&this.finish()}finish(){this.stage=`over`,this.options.emit({type:`over`,winner:pn(this.score),score:this.score})}friendHit(e,t){let{launch:n}=e,r=this.stage===`pause`&&e.rally===this.rally+1&&e.shot===1;if(this.suspended||e.match!==this.setup.match||this.plays(n.seat))return;if(r&&this.beginServe(t),this.corrects(e)){this.correct(n,t),this.planAnswer();return}let i=this.stage===`serve`?this.server:this.ball?.to,a=e.rally===this.rally&&e.shot===this.shot+1;if(this.stage!==`serve`&&this.stage!==`rally`||i!==n.seat||!a||n.serve!==(e.shot===1))return;let o=this.stage===`rally`?this.ball.place(t):this.serveFrom(n.seat),s=Math.max(n.at,t-_n);this.put({...n,at:s},t,o),this.showFriendStroke(n,t),this.options.emit({type:`strike`,seat:n.seat,p:n.p,power:n.power,word:null,offset:null,stroke:this.shownStroke(n.seat),snake:be(n)}),this.launched(n)}corrects({rally:e,shot:t,launch:n}){let{ball:r}=this,i=this.stage===`rally`&&e===this.rally&&t===this.shot,a=r?.flight.launch.seat===n.seat&&n.serve===(t===1);return i&&a&&!this.swinging}sendHit(e,t){let{match:n}=this.setup;this.send({type:`hit`,match:n,rally:this.rally,shot:t,launch:e})}friendCalled(e,t){let n=e.match===this.setup.match&&e.rally===this.rally,r=this.ball?.to===e.by&&!this.plays(e.by);if(this.suspended||!n||this.stage!==`rally`||!r)return;if(this.isHost&&!this.isTrue(e)){this.resume(t);return}let i=dn(this.score,e.winner),a=i[0]===e.score[0]&&i[1]===e.score[1];this.award(e.winner,e.reason,this.isHost?i:e.score,t),!a&&this.isHost&&this.phase!==`over`&&this.resume(t)}isTrue({winner:e,reason:t}){let{receiver:n,flight:r}=this.ball,{good:i,reason:a}=r.verdict;return i?t===`missed`&&e===T(n):t===a&&e===n}sendState(){let{setup:e}=this;this.send({type:`state`,setup:e,score:this.score,rally:this.rally,server:this.server})}send(e){this.options.emit({type:`send`,message:e})}},xn=10,Sn=8,Cn=class extends un{count={balls:0,hits:0,streak:0,best:0};stage=`wait`;nextFeed=-1;offsets=[];get phase(){return this.stage}averageOffset(){if(this.offsets.length<4)return null;let e=[...this.offsets].sort((e,t)=>e-t).slice(1,-1);return e.reduce((e,t)=>e+t,0)/e.length}settledOffset(){let e=[...this.offsets].sort((e,t)=>e-t);return this.stage===`wait`&&e.length>=Sn?e[Math.floor(e.length/2)]:null}forgetOffsets(){this.offsets.length=0}resume(e){this.suspended=!1,this.dropStroke(),this.ball=null,this.stage=`wait`,this.nextFeed=e+h.feedPause}advance(e){if(this.stage===`wait`){this.nextFeed<0&&(this.nextFeed=e+h.firstFeed),e>=this.nextFeed&&this.feed(e);return}let{ball:t}=this;if(t&&!this.swinging){if(this.stage===`coming`&&e>t.window.close+this.options.lateGrace){let t=this.judge.nearestOffset();this.remember(t),this.count.streak=0,this.options.emit({type:`miss`,offset:t}),this.rest(e,0)}else this.stage===`returned`&&e>=ce(t.flight,t.flight.verdict.after)+120&&this.settle(t.flight.verdict.good,e)}}launched(e){e.by===this.you&&(this.stage=`returned`,this.remember(this.judge.nearestOffset()))}paceNow(){return n.base*this.options.ballSpeed}serving(){return null}mayServe(e){return!1}awaitsHit(){return this.stage===`coming`}showsBat(e){return e===this.seat}feed(e){let t=T(this.you),{random:n}=this.options;this.snakes=[];let r=y(-.6,.6,n()),i=V({by:t,at:e,p:{x:y(-.25,.25,n()),y:.28,z:E(t)*1.55},dir:{x:r,y:Math.sqrt(1-r*r)},power:y(.05,.3,n()),timing:0,help:1,pace:this.paceNow()});this.count.balls++,this.stage=`coming`,this.put(i,e),this.options.emit({type:`feed`})}settle(e,t){e?(this.count.hits++,this.count.streak++,this.count.best=Math.max(this.count.best,this.count.streak)):this.count.streak=0,this.rest(t,500)}rest(e,t){this.stage=`wait`,this.nextFeed=e+h.feedPause+t,this.ballHiddenFrom=this.nextFeed-60}remember(e){e===null||Math.abs(e)>700||(this.offsets.push(e),this.offsets.length>xn&&this.offsets.shift())}},wn={ballSpeed:{min:.5,max:1.8,step:.05},windowSize:{min:.5,max:2,step:.05},help:{min:0,max:1,step:.05},volume:{min:0,max:1,step:.05},cameraDelay:{min:-150,max:250,step:10}},Tn=`camera-ping-pong.settings`,En=[`hand`,`colour`,`mouse`],er=[`auto`,`right`,`left`],tr=()=>({name:``,control:`hand`,playingHand:`auto`,colour:null,cameraId:``,ballSpeed:1,windowSize:1,help:.8,ring:!0,volume:.8,cameraDelay:0,swing:null,debug:!1,turnUrl:``,turnUser:``,turnPassword:``}),nr=()=>{try{return JSON.parse(document.getElementById(`game-settings`)?.textContent||`{}`)}catch{return{}}},rr=(e,t)=>{let n=e;return n&&t.every(e=>Number.isFinite(n[e]))?n:null},ir=(e,t)=>{let n=t&&typeof t==`object`?t:{},r={...e};for(let[t,i]of Object.entries(e)){let e=n[t];if(typeof e==`number`&&Number.isFinite(e)&&t in wn){let{min:n,max:i}=wn[t];r[t]=v(e,n,i)}else typeof e==typeof i&&typeof e!=`number`&&i!==null&&(r[t]=e)}return{...r,control:En.find(e=>e===n.control)??e.control,playingHand:er.find(e=>e===n.playingHand)??e.playingHand,colour:rr(n.colour,[`h`,`s`,`v`])??e.colour,swing:rr(n.swing,[`limit`,`strong`])??e.swing}},ar=()=>{let e=ir(tr(),nr().settings);try{return ir(e,JSON.parse(localStorage.getItem(Tn)||`{}`))}catch{return e}},or=e=>{try{localStorage.setItem(Tn,JSON.stringify(e))}catch{}},sr=e=>/^(stuns?|turns):|\?transport=/i.test(e)?[e]:[e,`${e}?transport=tcp`],cr=(e,t,n)=>{let r=e.split(/[\s,]+/).filter(e=>e!==``);return r.length>0?{urls:r.flatMap(sr),username:t,credential:n}:null},lr=(e,t=null,n=location.search)=>{let r=new URLSearchParams(n),i={peerHost:`0.peerjs.com`,peerPort:443,peerPath:`/`,peerSecure:!0,iceServers:[{urls:`stun:stun.l.google.com:19302`},{urls:`stun:stun.cloudflare.com:3478`}],brokers:[`wss://broker.emqx.io:8084/mqtt`,`wss://broker.hivemq.com:8884/mqtt`,`wss://mqtt.eclipseprojects.io/mqtt`],...nr().network},a=r.get(`peerHost`);a&&(i.peerHost=a,i.peerPort=Number(r.get(`peerPort`)??443),i.peerPath=r.get(`peerPath`)??`/`,i.peerSecure=r.get(`peerSecure`)!==`0`,i.brokers=r.getAll(`broker`));let o=[t,cr(e.turnUrl,e.turnUser,e.turnPassword)].filter(e=>e!==null);return{...i,iceServers:[...i.iceServers,...o]}},ur=8,dr=1200,fr=.7,pr=5,mr=2e3,hr=.4,gr=15,_r=1.14,vr=.04,yr=.09,br=4.5,xr=2,Sr=20,Cr=400,wr=4,Tr=Math.cos(100*Math.PI/180),Er=130,ei=.2,ti=2,ni=.08,ri=4,ii=.2,ai=.5,oi=60,si=1.5,ci=.07,li=3,ui=.3,di=.5,fi=1.2,pi=1.5,mi=1e3,hi=360,gi=180,_i=1.5,vi=110,yi=(e,t,n,r,i)=>{let a=e.at(-1);if(!(a&&t-a.t<ur))for(e.push({t,value:n});e.length>i&&e[0].t<t-r;)e.shift()},bi=(e,t)=>{let n=e.map(e=>e.value).sort((e,t)=>e-t);return n[Math.floor((n.length-1)*t)]},xi=(e,t,n)=>Math.min(n,Math.max(t,e)),Si=(e,t)=>e.x*t.x+e.y*t.y,Ci=(e,t,n)=>{let r=Math.hypot(e,t);return r>1e-9?{x:e/r,y:t/r}:n},wi=class{tuning;marks=[];palms=[];palm=0;shakes=[];shake=vr;active=null;past=null;jump=null;lostFrom=null;lostTo=0;latest=null;dir={x:1,y:0};nextId=1;constructor(e){this.tuning={...e}}retune(e){this.tuning={...e}}reset(){this.marks=[],this.palms=[],this.palm=0,this.shakes=[],this.shake=vr,this.active=null,this.past=null,this.jump=null,this.lostFrom=null,this.latest=null,this.dir={x:1,y:0}}push(e){if(!Number.isFinite(e.t))return this.latest??this.report(0,0);if(this.latest&&e.t<=this.latest.t){if(this.latest.t-e.t<mi)return this.latest;this.reset()}return this.latest=this.usable(e)?this.track(e):this.miss(e.t),this.latest}usable(e){let t=Number.isFinite(e.size)&&e.size>0||this.palm>0;return e.seen&&Number.isFinite(e.x)&&Number.isFinite(e.y)&&t}track(e){let t=this.marks.at(-1),n=this.lostFrom;if(this.lostFrom=null,this.learnPalm(e),!t||e.t-t.t>(this.falls(t)?d.maxGap:hi))return this.active=null,this.past=null,this.jump=null,this.marks=[this.mark(e)],this.report(e.t,0);let r=this.settleJump(e);this.marks.push(this.mark(e)),this.forget(e.t),this.learnShake();let i=this.measure();return this.dir=i.dir,r?this.land(r,i,e.t):n===null?this.active&&this.follow(this.active,i):this.regain(n),this.active||this.begin(i),this.report(e.t,i.speed)}miss(e){let t=this.marks.at(-1);if(!t)return this.report(e,0);let n=this.lostFrom===null;this.lostFrom??=e,this.lostTo=e;let r=t.t+d.carry;if(this.jump){let e=this.jump;this.jump=null,e.speed<oi?this.open(e):this.marks.pop()}else n&&!this.active&&e<=r&&this.foresee(e);let i=this.active;return i&&i.end<r?(i.end=Math.max(i.end,Math.min(e,r)),i.carried=!0,this.report(e,i.speed)):(this.close(),this.report(e,0))}learnPalm(e){!Number.isFinite(e.size)||e.size<=0||(yi(this.palms,e.t,e.size,dr,pr),this.palm=bi(this.palms,fr))}learnShake(){let[e,t,n]=this.marks.slice(-3);if(!n)return;let r=(t.t-e.t)/(n.t-e.t),i=this.step(e,n),a=this.step(e,t),o=Math.hypot(a.x-i.x*r,a.y-i.y*r);yi(this.shakes,n.t,o*_r,mr,gr);let s=this.shakes.length<gr?vr:0;this.shake=xi(bi(this.shakes,hr),s,yr)}forget(e){for(;this.marks.length>wr&&this.marks[0].t<e-Cr;)this.marks.shift()}mark(e){let t=this.marks.length-1;for(;t>=0&&e.t-this.marks[t].t<Sr;)t--;let n=this.marks[t],r={t:e.t,x:e.x,y:e.y};if(!n)return{...r,mid:e.t,vx:0,vy:0,known:!1};let i=1e3/((e.t-n.t)*this.palm);return{...r,mid:(e.t+n.t)/2,vx:(e.x-n.x)*i,vy:(e.y-n.y)*i,known:!0}}step(e,t){return{x:(t.x-e.x)/this.palm,y:(t.y-e.y)/this.palm}}measure(){let e=this.marks[this.marks.length-1],t=0,n=this.dir,r=!1,i=0,a=Math.max(d.minMove,this.shake*br);for(let o=this.marks.length-2;o>=0&&!r;o--){let s=e.t-this.marks[o].t;if(s<Sr)continue;if(s>d.span&&t>0)break;let c=this.step(this.marks[o],e),l=Math.hypot(c.x,c.y);t=l/s*1e3,n=Ci(c.x,c.y,n),r=l>=a,i=xr*this.shake*1e3/s}let o=Math.max(0,e.vx*n.x+e.vy*n.y),s=Math.min(t,o);return{speed:s,dir:n,clear:r&&s>this.tuning.limit+i}}settleJump(e){let t=this.jump;return t?(this.jump=null,Si({x:e.x-t.origin.x,y:e.y-t.origin.y},t.dir)/this.palm<t.distance*ai?(this.marks.pop(),null):t):null}land(e,t,n){let r=t.speed>=this.tuning.limit*d.release&&Si(t.dir,e.dir)>Tr;e.speed>=oi&&!r?(this.marks=this.marks.slice(-2),this.marks[0].known=!1,this.marks[0].vx=0,this.marks[0].vy=0):(this.open(e),r&&this.active&&(this.extend(this.active,t.speed,t.dir,n-e.end),this.active.end=n))}regain(e){let t=this.marks[this.marks.length-1],n=this.marks[this.marks.length-2],r=this.step(n,t),i=Math.hypot(r.x,r.y),a=t.t-n.t,o=Ci(r.x,r.y,this.dir),s=i/a*1e3,c=(n.t+e)/2,l=(this.lostTo+t.t)/2,u=a-(l-c),f=(i-u*Math.max(0,n.vx*o.x+n.vy*o.y)/2e3)/(a-u/2)*1e3,p=this.wentUnder(n,t)?this.wayUnder(n,t):i,m=Math.max(s,f,p/a*1e3),h=a>hi&&this.falls(n)?d.release:1,g=s>this.tuning.limit*h&&s<oi,_=this.active;_&&g&&i>=d.minMove&&Si(o,_.dir)>Tr?(this.extend(_,m,o,a),_.end=Math.max(_.end,l),_.carried=!1):(this.close(),g&&i>=d.minMove*si&&this.open({start:c,end:l,speed:m,dir:o,lasted:a,carried:!1}))}falls(e){let t=this.marks.find(({t})=>t>=e.t-vi)??e,n=(e.t-t.t)/1e3;return n>0&&(t.y-e.y)/this.palm/n>=_i}wentUnder(e,t){return this.falls(e)&&t.y>=e.y&&t.t-e.t>=gi}wayUnder(e,t){let n=(t.x-e.x)/2;return(Math.hypot(n,e.y)+Math.hypot(n,t.y))/this.palm}follow(e,t){if(t.speed<this.tuning.limit*d.release||Si(t.dir,e.dir)<Tr){this.close();return}let n=this.marks[this.marks.length-1],r=this.marks[this.marks.length-2];this.extend(e,t.speed,t.dir,n.t-r.t),e.end=n.t,e.carried=!1}begin(e){if(!e.clear)return;let t=this.marks[this.marks.length-1],n=this.marks[this.marks.length-2],r={start:this.crossing(e.dir),end:t.t,speed:e.speed,dir:e.dir,lasted:t.t-n.t,carried:!1},i=Si(this.step(n,t),e.dir);this.continues(r)||this.hasRunUp(e.dir,i)?this.open(r):this.jump={...r,origin:n,distance:i}}hasRunUp(e,t){let n=this.marks[this.marks.length-2],r=Math.max(d.minMove*ii,Math.min(Math.max(t*ei,this.shake*ti),Math.max(t*ni,this.shake*ri)));for(let t=this.marks.length-3;t>=0;t--){if(t!==this.marks.length-3&&n.t-this.marks[t].t>d.span)return!1;if(Si(this.step(this.marks[t],n),e)>=r)return!0}return!1}crossing(e){let t=this.tuning.limit,n=t=>Math.max(0,t.vx*e.x+t.vy*e.y),r=this.marks.length-1;for(;r>1&&this.marks[r-1].known&&n(this.marks[r-1])>=t;)r--;let i=this.marks[r],a=this.marks[r-1];if(!a.known)return a.t;let o=n(i)-n(a),s=o>0?xi((t-n(a))/o,0,1):0;return Math.min(i.t,a.mid+s*(i.mid-a.mid))}foresee(e){let t=this.marks.at(-1),n=this.marks.at(-2);if(!t?.known||!n?.known)return;let r=this.tuning.limit,i=Ci(t.vx,t.vy,this.dir),a=Math.hypot(t.vx,t.vy),o=(a-li*this.shake*500/(t.t-t.mid)-(n.vx*i.x+n.vy*i.y))/Math.max(1,t.mid-n.mid)*1e3,s=a+o*(e-t.mid)/1e3,c=2*(t.t-t.mid)*a/1e3,l=Math.max(d.minMove*ui,this.shake*br);o>=r/ci&&a>=r*di&&c>=l&&s>=r*fi&&(this.open({start:xi(t.mid+(r-a)/o*1e3,t.mid,e),end:t.t,speed:xi(s,r,Math.max(r,(r+this.tuning.strong)/2)),dir:i,lasted:t.t-n.t,carried:!0}),this.dir=i)}continues(e){let t=this.past;return!!t&&e.start-t.end<=Er&&Si(t.dir,e.dir)>Tr}open(e){let t=this.past,n=Math.min(e.start,e.end);if(t&&this.continues(e))this.active={...t,end:Math.max(t.end,e.end),carried:e.carried};else{let r=t&&!t.carried?Math.min(e.end,Math.max(n,t.end)):n;this.active={id:this.nextId++,start:r,end:e.end,speed:0,sum:{x:0,y:0},dir:e.dir,carried:e.carried}}this.past=null,this.extend(this.active,e.speed,e.dir,e.lasted)}extend(e,t,n,r){let i=t*t*r;e.sum={x:e.sum.x+n.x*i,y:e.sum.y+n.y*i},e.dir=Ci(e.sum.x,e.sum.y,e.dir),e.speed=Math.max(e.speed,t)}close(){this.active&&=(this.past=this.active,null)}report(e,t){let n=this.active?this.snapshot(this.active):null;return{t:e,speed:t,dir:{...this.dir},fast:n!==null,pulse:n}}snapshot(e){let{limit:t,strong:n}=this.tuning,r=(e.speed-t)/Math.max(1e-6,n-t);return{id:e.id,start:e.start,end:e.end,speed:e.speed,dir:{...e.dir},power:xi(r,0,pi),carried:e.carried}}},Ti=3,Ei=500,ea=250,ta=1200,na=4e3,ra=1e3,ia={limit:4,strong:14},aa=7,oa=3,sa=.8,ca=6e3,la=1.5,ua=300,da=200,fa=.5,pa=1500,ma=.42,ha=3.5,ga=2.5,_a=.6,va=1.8,ya=7,ba=.7,xa=4,Sa=.5,Ca=1e3,wa=(e,t)=>{if(e.length===0)return 0;let n=[...e].sort((e,t)=>e-t);return n[Math.floor((n.length-1)*t)]},Ta=(e,t,n)=>Math.min(n,Math.max(t,e)),Ea=({limit:e,strong:t})=>({limit:Math.min(e,d.highestLimit),strong:Math.min(t,d.highestStrong)}),eo=class{detector=new wi(ia);step=`waiting`;probe=ia.limit;result=null;now=-1/0;lastSeen=-1/0;steadySince=0;stillSince=0;quietSince=0;quietSpeeds=[];allSpeeds=[];rest=0;stroke=null;peaks=[];waitingSince=0;lastSpeed=0;weakest=ya;weak=0;constructor(){this.restart()}get view(){return{step:this.step,swings:Math.min(Ti,this.peaks.length+ +!!this.counts(this.stroke)),needed:Ti,lastSpeed:this.lastSpeed,limit:this.result?.limit??Math.max(this.probe,this.weakest)}}get tuning(){return this.result?{...this.result}:null}restart(){this.detector=new wi(ia),this.step=`waiting`,this.probe=ia.limit,this.result=null,this.now=-1/0,this.lastSeen=-1/0,this.quietSpeeds=[],this.allSpeeds=[],this.rest=0,this.stroke=null,this.peaks=[],this.lastSpeed=0,this.weakest=ya,this.weak=0}push(e){if(this.step===`done`||!Number.isFinite(e.t))return;if(e.t<=this.now){if(this.now-e.t<Ca)return;this.restart()}this.now=e.t;let t=this.detector.push(e),n=e.seen&&Number.isFinite(e.x)&&Number.isFinite(e.y),r=e.t-this.lastSeen;n&&(this.lastSeen=e.t),this.step===`waiting`?this.wait(e.t,n,r):this.step===`still`?this.settle(e.t,n,r,t.speed,t.fast):this.watch(e.t,t.pulse)}wait(e,t,n){t&&(n>ea&&(this.steadySince=e),e-this.steadySince>=Ei&&(this.step=`still`,this.stillSince=e,this.quietSince=e,this.quietSpeeds=[],this.allSpeeds=[]))}settle(e,t,n,r,i){t?(n>ea&&(this.quietSince+=n,this.stillSince+=n),this.allSpeeds.push(r),i?(this.quietSince=e,this.quietSpeeds=[]):this.quietSpeeds.push(r),e-this.quietSince>=ta?this.expectSwings(wa(this.quietSpeeds,.9)):e-this.stillSince>=na&&this.expectSwings(Math.min(la,wa(this.allSpeeds,.5)))):n>ra&&(this.step=`waiting`)}expectSwings(e){this.step=`swing`,this.rest=e,this.waitingSince=this.now,this.probeAt(Ta(e*ga,ia.limit,aa))}probeAt(e){this.probe=e,this.detector.retune({limit:e,strong:ia.strong})}watch(e,t){if(t){if(this.stroke&&this.startsAnother(this.stroke,t)&&this.finishStroke(),this.result)return;this.waitingSince=e,this.stroke=this.followStroke(this.stroke,t),this.lastSpeed=this.stroke.peak}else this.stroke&&e-this.stroke.fastUntil>=ua?this.finishStroke():e-this.waitingSince>=ca&&(this.waitingSince=e,this.probeAt(Math.max(oa,this.probe*sa)))}startsAnother(e,t){if(t.id===e.lastId)return!1;let n=t.dir.x*e.dir.x+t.dir.y*e.dir.y>fa;return t.start-e.fastUntil>=ua||t.start-e.begun>=pa||n&&t.start-e.mainEnd>=da}followStroke(e,t){let n=!e||t.speed>=e.peak||t.id===e.mainId;return{begun:e?.begun??t.start,fastUntil:Math.max(e?.fastUntil??t.end,t.end),peak:Math.max(e?.peak??0,t.speed),dir:n?t.dir:e.dir,mainId:n?t.id:e.mainId,mainEnd:n?t.end:e.mainEnd,lastId:t.id}}counts(e){return e!==null&&e.peak>=this.weakest}finishStroke(){let{stroke:e}=this;if(this.stroke=null,e&&this.counts(e)?this.peaks=[...this.peaks.filter(t=>t>=e.peak*Sa),e.peak]:e&&++this.weak>=xa&&(this.weak=0,this.weakest*=ba),this.peaks.length<Ti)return;let t=wa(this.peaks,.5),n=Math.min(this.rest*ga,t*_a),r=Math.max(n,Ta(t*ma,ha,d.highestLimit));this.result=Ea({limit:r,strong:Math.max(2*t-r,r*va)}),this.step=`done`}},to=300,no=160,ro={least:.1,speed:1.5},io=1,ao={least:180,fastest:24,level:.8},oo=1.5,so=2.8,co={lean:120,step:10},lo={usual:.4,blind:.8,step:.3,most:3},uo={quick:30,early:60,late:100,last:150,plain:.3,sure:-1.8,down:-.6},fo={fall:.8,climb:.5,speed:5,share:.5},po=e=>Math.max(...e.map(({y:e})=>e)),mo=(e,t)=>{let n=e[e.length-1];if(!n)return!1;let r=e.filter(({t:e})=>e>=n.t-no).reduce((e,t)=>t.y>=e.y?t:e),i=(r.y-n.y)/t;return i>=ro.least&&i>=ro.speed*(n.t-r.t)/1e3},ho=(e,t,n)=>(po(t)-e.y)/n>so,go=(e,t)=>{let n=e.reduce((t,{y:n},r)=>n<e[t].y?r:t,0),r=(po(e.slice(n))-e[n].y)/t,i=e.flatMap(({lean:e})=>e===void 0?[]:[Math.abs(e)]);if(i.length===0)return(r-lo.blind)/lo.step;let a=i.reduce((e,t)=>e+t,0)/i.length*180/Math.PI;return(co.lean-a)/co.step+Math.min(lo.most,(r-lo.usual)/lo.step)},_o=(e,t)=>{let[n]=e,r=e.filter(({t:e})=>e<=n.t+uo.last),i=r[r.length-1].t-n.t,a=go(r,t);if(r.length<e.length)return a>=0?`under`:`down`;if(i>=uo.early&&a>=uo.plain)return`under`;let o=i>=uo.late?uo.down:uo.sure;return i>=uo.quick&&a<=o?`down`:`open`},vo=(e,t,n)=>{let r=e[e.length-1],[i]=t;if(!((r.y-i.y)/n>=io)&&!mo(e,n))return`none`;let a=t.filter(({t:e})=>e<=i.t+uo.last),o=Math.max(...a.map(({x:e})=>Math.abs(e-r.x)))/n;if(ho(r,a,n))return`down`;if(o<oo)return a.length===t.length?`open`:`down`;if(i.y<r.y)return _o(t,n);let s=i.t-r.t,c=Math.hypot(i.x-r.x,i.y-r.y)/n/s*1e3;return Math.abs(i.x-r.x)>=Math.abs(i.y-r.y)*ao.level&&s>=ao.least&&c<=ao.fastest?`under`:a.length===t.length?`open`:`down`},yo=(e,t)=>{let n=e.reduce((t,{y:n},r)=>n<=e[t].y?r:t,0),r=e[n],i=e.slice(0,n),a=e.slice(n+1);if(i.length===0||a.length===0||(po(i)-r.y)/t<fo.fall)return`none`;let o=i.reduce((e,t)=>t.y>e.y?t:e),s=i[i.length-1],c=a[a.length-1],l=(a[0].x-s.x)/t/(a[0].t-s.t)*1e3,u=(c.x-o.x)/t,d=Math.abs(u)>=(c.y-r.y)/t*fo.share+oo,f=(po(a)-r.y)/t>=fo.climb,p=d&&Math.abs(l)>=fo.speed&&l*u>0;return f&&p&&!ho(o,a,t)?`under`:`none`},bo=(e,t,n,r)=>{let i=e.filter(({t:e})=>e>=t-to),a=i.map((e,t)=>t).filter(e=>e>0&&i[e].t-i[e-1].t>110).map(e=>vo(i.slice(0,e),i.slice(e),n));return a.includes(`under`)||i.length>2&&yo(i,n)===`under`?`under`:a.includes(`open`)||r&&mo(i,n)?`open`:a.includes(`down`)?`down`:`none`},xo=1e3,So=100,Co=900,wo=12e3,To=80,Eo=1,es=4,ts=.5,ns=.5,rs=60,is=.35,as=.35,os=.8,ss=.6,cs=.25,ls=1.2,us=.35,ds=.08,fs=150,ps=160,ms=40,hs=100,gs=.3,_s=.55,vs=.07,ys={from:.7,to:.9},bs={least:.2,full:.8,back:-.2},xs={from:.6,to:.85},Ss={from:.75,to:.9,keeps:.4},Cs=100,ws=.35,Ts={full:1/3,none:.42},Es=(e,t,n)=>v((e-t)/(n-t),0,1),ec=e=>{let t=e.sort((e,t)=>e-t);return t[Math.floor(t.length/2)]},tc=e=>e>=0?`forehand`:`backhand`,nc=class{playing=`auto`;pointer=!1;votes=1;guessedLefty=!1;stroke=`forehand`;change=0;leaning={x:0,y:1};looks=[];heights=[];latched=null;heldUntil=-1/0;away=!1;clock=-1/0;undecided=null;decided=null;get grip(){return{stroke:this.stroke,lean:Math.atan2(this.leaning.x,this.leaning.y),lefty:this.lefty}}get diving(){let e=this.looks.at(-1)?.t??-1/0;return this.away&&!this.pointer&&this.clock<=e+d.maxGap&&mo(this.looks,this.size)}retune(e,t){this.playing=e,this.pointer=t}reset(){this.looks=[],this.heights=[],this.latched=null,this.heldUntil=-1/0,this.change=0,this.away=!1,this.clock=-1/0,this.undecided=null,this.decided=null}push(e,t){let{t:n,x:r,y:i,size:a}=e;if(this.away=!e.seen,this.clock=Number.isFinite(n)?n:this.clock,!e.seen||![n,r,i,a,t.x].every(Number.isFinite)||a<=0)return this.grip;let o=this.looks.at(-1);if(o&&n<=o.t){if(o.t-n<xo)return this.grip;this.reset()}let s=v(n-(this.looks.at(-1)?.t??n),0,So),c=(e.palm??0)*((e.right??1)>=.5?1:-1);return n>this.heldUntil&&(this.vote(e,s),this.settle(c,t.x,s)),this.follow(e.lean??t.x*is,s),this.looks.push({t:n,x:r,y:i,size:a,lean:e.lean,across:t.x,turned:c,stroke:this.stroke}),this.looks=this.looks.filter(e=>e.t>=n-Co),this.learnHeight({t:n,y:i,size:a}),this.grip}mark(e){let{decided:t}=this;if(t&&e.start<t.until){let{pulse:n}=t;return e.id===n.id&&e.power>n.power?{...e,stroke:n.stroke,scoop:1,dip:n.dip}:n}return this.read(this.joined(e))}review(){let e=this.undecided,t=this.looks.at(-1)?.t??-1/0;return!e||this.clock>t+d.maxGap?(this.undecided=null,null):this.read(this.away?{...e,end:Math.max(e.end,this.clock)}:e)}point(e){return this.stroke=this.strokeByPlace(e.x),this.follow(e.x*is,So),this.grip}get lefty(){return this.playing===`auto`?this.guessedLefty:this.playing===`left`}get size(){return ec(this.looks.map(({size:e})=>e))}get ownSide(){return this.lefty?-1:1}vote({palm:e=0,right:t},n){if(t===void 0)return;let r=y(ns,1,v(Math.abs(e)/ts,0,1)),i=(t-.5)*2*r*n/1e3;this.votes=v(this.votes+i,-4,es),Math.abs(this.votes)>=Eo&&(this.guessedLefty=this.votes<0)}follow(e,t){let n=this.looks.length===0?1:1-Math.exp(-t/rs);this.leaning={x:y(this.leaning.x,Math.sin(e),n),y:y(this.leaning.y,Math.cos(e),n)}}settle(e,t,n){if(this.pointer){this.stroke=this.strokeByPlace(t);return}let r=this.score(e,t),i=Math.abs(r)<us?this.stroke:tc(r);this.change=i===this.stroke?Math.max(0,this.change-n):this.change+n,this.change>=u.settle&&(this.stroke=i,this.change=0)}strokeByPlace(e){let t=e*this.ownSide;return Math.abs(t)<ds?this.stroke:tc(t)}score(e,t,n=0){let r=v(t*this.ownSide/as,-1,1)*os,i=-n*this.ownSide*ss,a=Math.abs(r+i)>=ls?u.clearPalm:u.palm,o=v(e*this.ownSide/a,-1,1);return o+(r+i)*(1-Math.abs(o))}strokeAtStart({start:e,dir:t}){let n=this.looks.filter(t=>t.t<=e).at(-1)??this.looks[0];if(!n)return this.stroke;if(this.pointer)return n.stroke;let r=this.looks.filter(({t})=>t>=e-ps&&t<=e+ms),i=r.length>0?r:[n],a=i.reduce((e,t)=>e+t.turned,0)/i.length,o=this.stroke===`forehand`?cs:-.25;return tc(this.score(a,n.across,t.x)+o)}learnHeight(e){let t=this.heights.at(-1);if(!(t&&e.t-t.t<To))for(this.heights.push(e);this.heights[0].t<e.t-wo;)this.heights.shift()}lowness(){if(this.pointer)return e=>1-Es(e,Ts.full,Ts.none);let e=ec(this.heights.map(({y:e})=>e)),t=ec(this.heights.map(e=>e.size)),n=v((e-vs)/t,_s,u.low);return r=>Es((e-r)/t/n,gs,1)}read(e){this.latched?.id!==e.id&&(this.latched={id:e.id,stroke:this.strokeAtStart(e)});let{stroke:t}=this.latched;this.stroke=t,this.change=0,this.heldUntil=Math.max(e.end,this.looks.at(-1)?.t??e.end)+fs;let n=this.dipOf(e),r={...e,stroke:t,scoop:this.scoopOf(e,n),dip:n};return this.undecided=n===`open`?e:null,this.decided=n===`under`?{pulse:r,until:this.clock+Cs}:null,r}joined(e){let t=this.undecided;return t?{...t.carried||e.power>=t.power?e:t,id:t.id,start:t.start,end:Math.max(t.end,e.end)}:e}dipOf({start:e,power:t}){let n=this.away&&t<ws;return this.pointer?`none`:bo(this.looks,e,this.size,n)}scoopOf({start:e,dir:t},n){if(n===`under`)return 1;let r=this.looks.filter(({t})=>t>=e-hs);if(r.length<2)return 0;let i=this.lowness(),{size:a}=this,o=0,s=0;return r.slice(1).forEach((e,c)=>{let l=r[c],u=(e.x-l.x)/a,d=(e.y-l.y)/a,f=Math.hypot(u,d);if(f<1e-6||u*t.x+d*t.y<bs.back*f||(o+=f,n!==`none`&&e.t-l.t>110))return;let p=Es(Math.abs(u)/f,ys.from,ys.to);s+=f*p*i(Math.max(l.y,e.y))}),v(s/v(o,bs.least,bs.full),0,1)*(1-Es(t.y,xs.from,xs.to))*y(1,Ss.keeps,Es(-t.y,Ss.from,Ss.to))}},rc=class{calmFrom=null;restedAt=-1/0;push(e,t,n,r){!t||n>r*a.speed?this.calmFrom=null:(this.calmFrom??=e,e-this.calmFrom>=a.time&&(this.restedAt=e))}before(e){return e-this.restedAt<=a.memory}forget(){this.calmFrom=null,this.restedAt=-1/0}},ic=.3,ac=220,oc=14,sc=24,cc=2,lc=.2,uc=.6,dc=class{handlers;last=null;aim={x:0,y:0};touch=null;listeners=new AbortController;enabled=!1;constructor(e,t){this.handlers=t;let{signal:n}=this.listeners;e.style.touchAction=`none`,window.addEventListener(`pointermove`,e=>this.move(e),{signal:n}),e.addEventListener(`pointerdown`,e=>this.down(e),{signal:n}),e.addEventListener(`contextmenu`,e=>this.enabled&&e.preventDefault(),{signal:n}),window.addEventListener(`pointerup`,e=>this.up(e),{signal:n}),window.addEventListener(`keydown`,e=>this.key(e),{signal:n})}tick(e){this.enabled&&this.last&&e-this.last.t>sc&&this.push({...this.last,t:e})}dispose(){this.listeners.abort()}move(e){if(!this.enabled)return;this.point(e);let t=e.getCoalescedEvents?.()??[];for(let n of t.length?t:[e])this.push({t:n.timeStamp||e.timeStamp,x:n.clientX/window.innerHeight,y:1-n.clientY/window.innerHeight,size:ic,seen:!0})}down(e){let t=e.button===cc;this.enabled&&(e.button===0||t)&&(this.point(e),e.pointerType===`touch`?(this.last=null,this.touch={x:e.clientX,y:e.clientY,at:e.timeStamp}):this.click(e.timeStamp,t||e.shiftKey))}up(e){let{touch:t}=this;this.touch=null,this.enabled&&t&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<oc&&e.timeStamp-t.at<ac&&this.click(t.at)}key(e){let t=e.target?.closest?.(`button, input, select, textarea, a, summary`);this.enabled&&e.code===`Space`&&!e.repeat&&!t&&(e.preventDefault(),this.click(e.timeStamp,e.shiftKey))}point(e){this.aim={x:v((e.clientX/window.innerWidth-.5)*2.2,-1,1),y:v((.5-e.clientY/window.innerHeight)*2,-1,1)},this.handlers.hand(this.aim)}click(e,t=!1){let n=this.aim.x*.92,r=y(.25,.85,(this.aim.y+1)/2);t?this.handlers.click({x:n,y:lc},Math.max(r,uc),e,1):this.handlers.click({x:n,y:Math.sqrt(1-n*n)},r,e,0)}push(e){this.last&&e.t<=this.last.t||(this.last=e,this.handlers.sample(e))}},fc=90,pc=100,mc=200,hc=3,gc=1.2,_c={stage:`off`,problem:null,loaded:0,fps:0,trackMs:0,delayMs:0,lost:0,brightness:0,seen:!1,engine:``},vc=class{handlers;createCamera;calibration=new eo;camera=null;cameras=[];reading=null;calibrating=!1;control=`mouse`;tuning=f;clicks=1e9;cameraDelay=0;pointer={x:0,y:0};grip=new nc;rest=new rc;detector=new wi(f);mouse;constructor(e,t,n){this.handlers=t,this.createCamera=n,this.mouse=new dc(e,{sample:e=>this.sample(e),hand:e=>this.point(e),click:(e,t,n,r)=>this.click(e,t,n,r)})}get stats(){return this.camera?.stats()??_c}get limit(){return this.tuning.limit}get ready(){return this.stats.stage===`running`}get lateGrace(){if(this.control===`mouse`)return pc;if(this.grip.diving)return r.longestGrace;let e=this.stats.delayMs+Math.max(0,this.cameraDelay)+mc;return Math.min(r.longestGrace,Math.max(r.lateGrace,e))}async use(e){if(this.control=e.control,this.retune(e),this.detector.reset(),this.grip.reset(),this.rest.forget(),this.mouse.enabled=e.control===`mouse`,e.control===`mouse`)this.camera?.stop(),this.handlers.changed();else if(this.createCamera){if(!this.camera){let t=await this.createCamera();if(this.camera||this.control!==e.control)return;this.camera=t,this.camera.onSample=e=>{this.handlers.sample?.(e),this.sample(e)},this.camera.onStats=()=>this.handlers.changed()}await this.camera.start({tracker:e.control,cameraId:e.cameraId,colour:e.colour,extraDelay:e.cameraDelay}),this.stats.stage===`running`&&(this.cameras=await this.camera.cameras()),this.handlers.changed()}}retune(e){this.tuning=e.control===`mouse`?f:e.swing?Ea(e.swing):d,this.detector.retune(this.tuning),this.grip.retune(e.playingHand,e.control===`mouse`),this.cameraDelay=e.cameraDelay,this.camera?.update({extraDelay:e.cameraDelay,colour:e.colour})}calibrate(){this.calibrating=!0,this.calibration.restart()}tick(e){this.mouse.tick(e)}stopCamera(){this.camera?.stop()}sample(e){this.calibrating&&this.calibration.push(e);let t=this.placeOf(e),n=this.detector.push(e);this.grip.push(e,t);let r=n.pulse?this.grip.mark(n.pulse):this.grip.review(),{speed:i}=n;if(this.reading={...n,pulse:r},e.seen&&this.handlers.hand(t,this.grip.grip),this.rest.push(e.t,e.seen,i,this.tuning.limit),r){let e=this.control===`mouse`||this.rest.before(r.start);this.handlers.swing({...r,fromRest:e})}this.calibrating&&this.handlers.changed()}placeOf(e){if(this.control===`mouse`||!this.camera)return this.pointer;let{width:t,height:n}=this.camera.preview;return{x:v((e.x*n/t-.5)*hc,-1.2,gc),y:(e.y-.5)*2}}point(e){this.pointer=e,this.handlers.hand(e,this.grip.grip)}click(e,t,n,r){let{strong:i}=this.tuning,a=this.grip.point(this.pointer);this.handlers.hand(this.pointer,a),this.handlers.swing({id:++this.clicks,start:n,end:n+fc,speed:i*t,dir:e,power:t,carried:!1,sure:!0,stroke:a.stroke,scoop:r})}},yc=`camera-ping-pong-hand`,bc=1,xc=18e4,Sc={samples:[`t`,`x`,`y`,`size`,`seen`,`lean`,`right`,`palm`],swings:[`id`,`start`,`end`,`speed`,`dirX`,`dirY`,`power`,`stroke`,`scoop`,`carried`,`dip`],windows:[`open`,`ideal`,`close`]},Cc=(e,t)=>typeof e==`number`&&Number.isFinite(e)?Number(e.toFixed(t)):null,wc=e=>Cc(e,0),Tc=e=>Cc(e,4),Ec=({t:e,x:t,y:n,size:r,seen:i,lean:a,right:o,palm:s,other:c})=>[wc(e),Tc(t),Tc(n),Tc(r),i?1:c?2:0,Tc(a),Tc(o),Tc(s)],el=e=>[e.id,wc(e.start),wc(e.end),Tc(e.speed),Tc(e.dir.x),Tc(e.dir.y),Tc(e.power),e.stroke??null,Tc(e.scoop),+!!e.carried,e.dip??null],tl=(e,t)=>{switch(e.type){case`strike`:{let{type:n,seat:r,word:i,offset:a,power:o,stroke:s,snake:c}=e;return r===t?{type:n,word:i,offset:wc(a),power:Tc(o),stroke:s,snake:c}:null}case`refine`:{let{type:n,seat:r,dir:i,power:a,stroke:o,snake:s}=e;return r===t?{type:n,dir:[Tc(i.x),Tc(i.y)],power:Tc(a),stroke:o,snake:s}:null}case`miss`:return{type:e.type,offset:wc(e.offset)};case`serve`:return{type:e.type,yours:e.seat===t};default:return null}},nl=e=>{let{control:t,playingHand:n,cameraDelay:r,windowSize:i,ballSpeed:a,help:o}=e,{limit:s,strong:c}=e.swing??d;return{control:t,playingHand:n,cameraDelay:r,windowSize:i,ballSpeed:a,help:o,swing:{limit:Tc(s),strong:Tc(c)}}},rl=({stats:e,aspect:t})=>({fps:Cc(e.fps,1),trackMs:Cc(e.trackMs,1),delayMs:Cc(e.delayMs,1),lost:Tc(e.lost),engine:e.engine,aspect:Tc(t)}),il=e=>`${yc}-${[e.getFullYear(),e.getMonth()+1,e.getDate(),e.getHours(),e.getMinutes()].map(e=>String(e).padStart(2,`0`)).join(`-`)}.json`,al=class{samples=[];swings=[];windows=[];events=[];latest=-1/0;swingId=null;lastWindow=null;sample(e){this.add(this.samples,e.t,Ec(e))}swing(e){e.id===this.swingId&&this.swings.pop(),this.swingId=e.id,this.add(this.swings,e.end,el(e))}window(e,t){e!==this.lastWindow&&(this.lastWindow=e,this.add(this.windows,t,[wc(e.open),wc(e.ideal),wc(e.close)]))}event(e,t,n){let r=tl(e,t);r&&this.add(this.events,n,{t:wc(n),...r})}text(e,t){let n=e=>e.map(({data:e})=>e);return JSON.stringify({format:yc,version:bc,settings:nl(e),camera:rl(t),columns:Sc,samples:n(this.samples),swings:n(this.swings),windows:n(this.windows),events:n(this.events)})}add(e,t,n){e.push({t,data:n}),this.latest=Math.max(this.latest,t),[this.samples,this.swings,this.windows,this.events].forEach(e=>this.dropOld(e))}dropOld(e){for(;e.length>0&&e[0].t<this.latest-xc;)e.shift()}},ol=1.5,sl=1e4,cl=1.5,ll=1.2,ul=.6,dl=1.2,fl=2.5,pl=20,ml=e.halfWidth+1,hl=-.5,gl=1.2,_l=e.halfLength+o.strikeZone+.5,vl=ge(n.base*wn.ballSpeed.min,0)/ol,yl=ge(n.base*wn.ballSpeed.max*(1+n.rallyMax),cl)*ol,bl=({p:e,by:t})=>{let n=e.z*E(t);return Math.abs(e.x)<=ml&&e.y>=hl&&e.y<=gl&&n>0&&n<=_l},xl=({v:e,by:t})=>e.z*E(t)<0&&Math.hypot(e.x,e.y,e.z)<=pl,Sl=e=>{let t=se(e),{good:n,after:r}=t.verdict,i=t.contacts.find(e=>e.after>r);return ce(t,n?i?.after??r+1:r)-e.at},Cl=({p:e,v:t,spin:n,serve:r})=>{let{bite:i=0}=n,a=e.y+Math.max(t.y,0)**2*.5/-N(n).y;return i===0||i<=dl&&!r&&a<=fl},wl=e=>e.power>=0&&e.power<=cl&&e.pace>=vl&&e.pace<=yl&&Math.abs(e.spin.top)<=ll&&Math.abs(e.spin.side)<=ul&&Cl(e)&&bl(e)&&xl(e)&&Sl(e)<=sl,Tl=4096,El=24,eu=90,tu=200,nu=4,ru=25,iu=4,au=2**53-1,ou=1e15,su=50,cu=200,lu=100,uu=20,du=1e3,fu=999,pu=e=>typeof e==`object`&&!!e&&!Array.isArray(e),mu=(e,t,n)=>typeof e==`number`&&Number.isFinite(e)&&e>=t&&e<=n,hu=(e,t=au)=>Number.isInteger(e)&&mu(e,0,t),gu=(e,t)=>mu(e,t.min/ol,t.max*ol),_u=e=>typeof e==`boolean`,vu=e=>e===0||e===1,yu=e=>e===2||e===4,bu=(e,t=4)=>hu(e,t-1),xu=e=>typeof e==`string`&&Object.hasOwn(g,e),Su=e=>e===`missed`||e===`net`||e===`out`,Cu=e=>typeof e==`string`&&/^[0-9a-f]{32}$/.test(e),wu=(e,t)=>{if(!pu(e))return null;let{x:n,y:r,z:i}=e;return!mu(n,-t,t)||!mu(r,-t,t)||!mu(i,-t,t)?null:{x:n,y:r,z:i}},Tu=e=>{if(!pu(e))return null;let{top:t,side:n,bite:r}=e;return!mu(t,-100,lu)||!mu(n,-100,lu)?null:r===void 0?{top:t,side:n}:mu(r,0,lu)?{top:t,side:n,bite:r}:null},Eu=e=>{if(!Array.isArray(e)||e.length!==2)return null;let[t,n]=e;return!hu(t,fu)||!hu(n,fu)?null:[t,n]},ed=e=>{if(!pu(e))return null;let{at:t,pace:n,by:r,seat:i,serve:a,power:o}=e,s=wu(e.p,su),c=wu(e.v,cu),l=Tu(e.spin);if(!s||!c||!l||!_u(a)||!vu(r)||!bu(i)||r!==D(i)||!mu(t,-1e15,ou)||!mu(o,0,uu)||!mu(n,0,uu))return null;let u={at:t,p:s,v:c,spin:l,pace:n,by:r,seat:i,serve:a,power:o};return wl(u)?u:null},td=(e,t=El)=>typeof e==`string`?cd(e,t):null,nd=(e,t,n)=>{if(!Array.isArray(e)||e.length!==t)return null;let r=e.map(e=>n(e));return r.every(e=>e!==null)?r:null},rd=e=>{if(!pu(e))return null;let{kind:t,ready:n}=e,r=td(e.name);return t!==`player`&&t!==`computer`||r===null||!_u(n)?null:{kind:t,name:r,ready:n}},id=e=>{if(!pu(e)||!yu(e.players)||!xu(e.level))return null;let{players:t,level:n}=e,r=nd(e.places,t,rd);return r&&{players:t,places:r,level:n}},ad=e=>{if(!pu(e))return null;let{match:t,server:n,players:r,ballSpeed:i,windowSize:a,help:o}=e;if(!yu(r)||!bu(n,r)||!hu(t)||!mu(o,wn.help.min,wn.help.max)||!gu(i,wn.ballSpeed)||!gu(a,wn.windowSize))return null;let s=nd(e.names,r,e=>td(e));return s&&{match:t,server:n,players:r,names:s,ballSpeed:i,windowSize:a,help:o}},od={ready:({ready:e})=>_u(e)?{type:`ready`,ready:e}:null,lobby:e=>{let{you:t}=e,n=id(e.lobby);return n&&bu(t,n.players)?{type:`lobby`,lobby:n,you:t}:null},away:e=>{let{away:t}=e,n=td(e.name,eu);return _u(t)&&n!==null?{type:`away`,away:t,name:n}:null},start:e=>{let{you:t}=e,n=ad(e.setup);return n&&bu(t,n.players)?{type:`start`,setup:n,you:t}:null},hit:e=>{let{match:t,rally:n,shot:r}=e,i=ed(e.launch);return!i||!hu(t)||!hu(n)||!hu(r)?null:{type:`hit`,match:t,rally:n,shot:r,launch:i}},point:e=>{let{match:t,rally:n,shot:r,by:i,winner:a,reason:o}=e,s=Eu(e.score);return!s||!hu(t)||!hu(n)||!hu(r)||!bu(i)||!vu(a)||!Su(o)?null:{type:`point`,match:t,rally:n,shot:r,by:i,winner:a,reason:o,score:s}},state:e=>{let{rally:t,server:n}=e,r=ad(e.setup),i=Eu(e.score);return!r||!i||!hu(t)||!bu(n,r.players)?null:{type:`state`,setup:r,score:i,rally:t,server:n}}},sd=e=>!pu(e)||typeof e.type!=`string`||!Object.hasOwn(od,e.type)?null:od[e.type](e),cd=(e,t=El)=>{if(typeof e!=`string`)return``;let n=e.slice(0,tu).replace(/\s+/g,` `).replace(/\p{C}/gu,``).trim();return Array.from(n).slice(0,t).join(``).trim()},ld=e=>{let{version:t,instance:n,heard:r}=e;return hu(t)?{version:t,name:cd(e.name),instance:Cu(n)?n:``,heard:hu(r)?r:0}:null},ud={hello:e=>{let t=ld(e);return t&&{type:`hello`,...t,returning:e.returning===!0}},welcome:e=>{let t=ld(e);return t&&{type:`welcome`,...t}},refuse:({problem:e})=>e===`full`||e===`version`?{type:`refuse`,problem:e}:null,game:({seq:e,message:t})=>hu(e)?{type:`game`,seq:e,message:sd(t)}:null,heard:({seq:e})=>hu(e)?{type:`heard`,seq:e}:null,ping:({id:e})=>hu(e)?{type:`ping`,id:e}:null,pong:({id:e,at:t})=>hu(e)&&mu(t,-1e15,ou)?{type:`pong`,id:e,at:t}:null,bye:()=>({type:`bye`})},dd=e=>JSON.stringify(e),fd=e=>{if(typeof e!=`string`||e.length>Tl)return null;let t;try{t=JSON.parse(e)}catch{return null}return!pu(t)||typeof t.type!=`string`||!Object.hasOwn(ud,t.type)?null:ud[t.type](t)},pd=(e,t)=>{let n=new ArrayBuffer(nu+t.length*ru),r=new DataView(n);return r.setUint32(0,e),t.forEach(({seat:e,pose:{p:t,roll:n,pitch:i,turn:a}},o)=>{let s=nu+o*ru;r.setUint8(s,e),[t.x,t.y,t.z,n,i,a].forEach((e,t)=>r.setFloat32(s+1+t*4,e))}),n},md=(e,t)=>{let n=e.getUint8(t),[r,i,a,...o]=[0,1,2,3,4,5].map(n=>e.getFloat32(t+1+n*4)),s=wu({x:r,y:i,z:a},su);if(!bu(n)||!s||!o.every(e=>mu(e,-1e3,du)))return null;let[c,l,u]=o;return{seat:n,pose:{p:s,roll:c,pitch:l,turn:u}}},hd=e=>{if(!(e instanceof ArrayBuffer))return null;let t=(e.byteLength-nu)/ru;if(!Number.isInteger(t)||t<1||t>iu)return null;let n=new DataView(e),r=[];for(let e=0;e<t;e++){let t=md(n,nu+e*ru);if(!t||r.some(e=>e.seat===t.seat))return null;r.push(t)}return{seq:n.getUint32(0),poses:r}},gd=[0,1,2,3],_d=[1,2,3],vd=24,yd=new Set,bd=e=>e.length<2?e.join(``):`${e.slice(0,-1).join(`, `)} and ${e.at(-1)}`,xd=(e,t)=>{let n=e;for(let r=2;t.includes(n);r++){let t=` ${r}`;n=Array.from(e).slice(0,vd-t.length).join(``).concat(t)}return n},Sd=e=>e%3+1,Cd=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]),wd=class{dialer;events;setup;session=null;step=`choose`;players=2;problem=null;trouble=``;playing=!1;met=!1;locked=!1;hostReady=!1;youAway=!1;guests=[];level=`steady`;current=null;shown=null;awayNames=``;matches=0;firstServer=0;holding=yd;holdNames=``;constructor(e,t,n){this.dialer=e,this.events=t,this.setup=n}get status(){return this.session?.status??`closed`}get isHost(){return this.session?.host??!1}get you(){return this.isHost?0:this.shown?.you??1}get connected(){return this.met&&this.session!==null}get holds(){return this.holding}get friendName(){return this.session?.members[0]?.name||`Friend`}get youReady(){return this.isHost?this.hostReady:this.shown?.lobby.places[this.you]?.ready??!1}get othersReady(){return this.otherPlayers().some(e=>e.ready)}get waitingFor(){return bd(this.otherPlayers().filter(e=>!e.ready).map(e=>e.name))}prepare(e,t=2){this.leave(),this.step=e,this.players=t,this.events.changed()}host(e,t){this.open(`hosting`,e,n=>this.dialer.hostSession({...t,guests:e-1},n))}join(e,t){this.open(`joining`,2,n=>this.dialer.joinSession(e,t,n))}leave(){let{session:e}=this;this.clear(),this.step=`choose`,this.players=2,this.problem=null,this.trouble=``,e?.close()}ready(e){this.isHost?(this.hostReady=e,this.shareLobby(),this.startWhenReady()):(this.showYourReady(e),this.send({type:`ready`,ready:e})),this.events.changed()}finished(){this.playing=!1,this.isHost?(this.hostReady=!1,this.shareLobby()):this.showYourReady(!1),this.events.changed()}away(e){this.session&&e!==this.youAway&&(this.youAway=e,this.isHost||this.sendAway(),this.updateHolds())}send(e){this.session?.send(e)}sendPoses(e){this.session?.sendPoses(e)}mixTeams(){this.isHost&&!this.playing&&this.players===4&&(this.guests.forEach(e=>e.seat=Sd(e.seat)),this.shareLobby(),this.events.changed())}setLevel(e){this.isHost&&!this.playing&&(this.level=e,this.shareLobby(),this.events.changed())}lobby(){return this.shown??{lobby:this.makeLobby(),you:this.you}}open(e,t,n){this.leave(),this.step=e,this.players=t,this.level=this.setup().level,this.firstServer=Math.random()<.5?0:1;let r=null,i=!1,a=()=>!i&&r!==null&&r===this.session;r=n({status:e=>a()&&this.statusChanged(e),joined:e=>a()&&this.memberJoined(e),changed:e=>a()&&this.memberChanged(e),gone:(e,t)=>a()&&this.memberGone(e,t),message:(e,t)=>a()&&this.receive(e,t),poses:(e,t)=>a()&&this.receivePoses(e,t),failed:e=>{(a()||r===null)&&(i=!0,this.failed(e))}}),i||(this.session=r,this.statusChanged(r.status))}statusChanged(e){e!==`closed`&&(this.isHost&&this.players===4&&e!==`opening`&&this.arrive(),this.updateHolds(),this.events.changed())}arrive(){this.met||(this.met=!0,this.events.joined())}memberJoined(e){this.isHost&&this.seatGuest(e),this.events.changed()}seatGuest(e){let t=(this.players===4?_d:_d.slice(0,1)).find(e=>!this.guests.some(t=>t.seat===e));t===void 0||this.guestOf(e)||(this.guests.push({member:e,seat:t,ready:!1,away:!1,playing:!1,told:``}),this.shareLobby(),this.arrive())}memberChanged(e){let t=this.guestOf(e);t&&(t.member=e,this.shareLobby()),this.updateHolds(),this.startWhenReady(),this.events.changed()}memberGone(e,t){let n=this.guestOf(e);if(this.isHost&&!n)return;this.guests=this.guests.filter(e=>e!==n);let{playing:r}=this,i=r?this.guests.filter(e=>e.playing):this.guests;if(!this.isHost||this.players===2||this.locked&&i.length===0){let{session:e}=this;this.failed(t),e?.close()}else this.tellGuests(),r&&n?.playing?this.replace(n.seat):this.shareLobby(),this.updateHolds(),this.startWhenReady(),this.events.changed()}replace(e){let{current:t}=this;if(!t)return;let n=xd(`Computer`,t.names.filter((t,n)=>n!==e)),r=t.names.map((t,r)=>r===e?n:t);this.current={...t,names:r},this.shareLobby(),this.events.replaced(e,n,this.current)}receive(e,t){if(!this.isHost){this.receiveFromHost(e);return}let n=this.guestOf(t);n&&this.receiveFromGuest(e,n)}receiveFromGuest(e,t){switch(e.type){case`ready`:t.ready=e.ready,this.shareLobby(),this.startWhenReady(),this.events.changed();break;case`away`:t.away=e.away,this.updateHolds(),this.events.changed();break;case`hit`:{let{seat:n,by:r}=e.launch;t.playing&&n===t.seat&&r===D(n)&&this.passOn(e,t);break}case`point`:t.playing&&e.by===t.seat&&this.passOn(e,t)}}passOn(e,t){for(let n of this.guests)n!==t&&this.session?.send(e,n.member);this.events.play(e)}receiveFromHost(e){switch(e.type){case`ready`:return;case`lobby`:this.shown={lobby:e.lobby,you:e.you},this.players=e.lobby.players,this.arrive();break;case`start`:this.shown={lobby:this.lobby().lobby,you:e.you},this.begin(e.setup,[]);break;case`away`:this.awayNames=e.away?e.name||`Friend`:``,this.updateHolds();break;case`state`:this.receiveState(e);return;default:this.events.play(e);return}this.events.changed()}receiveState(e){let{setup:t,score:n}=e;if(this.current?.match===t.match){let e=!Cd(this.current.names,t.names);this.playing=pn(n)===null,this.current=t,e&&this.events.renamed(t)}this.events.play(e)}receivePoses(e,t){let n=this.guestOf(t)?.seat,r=this.isHost?e.filter(e=>e.seat===n):e.filter(e=>e.seat!==this.you);r.length>0&&this.events.poses(r)}startWhenReady(){let e=this.guests.filter(e=>e.member.connected),t=this.locked?e:this.guests,n=e.length>0&&t.every(t=>t.ready&&e.includes(t));this.isHost&&this.hostReady&&n&&!this.playing&&this.startNew()}startNew(){let{ballSpeed:e,windowSize:t,help:n}=this.setup(),{players:r}=this;this.locked=!0,this.session?.lock(!0);let i={match:this.matches+1,server:O(this.firstServer,r,this.matches),players:r,names:this.names(),ballSpeed:e,windowSize:t,help:n};for(let e of this.guests)Object.assign(e,{ready:!1,away:!1,playing:!0,told:``}),this.session?.send({type:`start`,setup:i,you:e.seat},e.member);let a=this.guests.map(e=>e.seat),o=gd.filter(e=>e>0&&e<r&&!a.includes(e));this.hostReady=!1,this.begin(i,o),this.shareLobby()}begin(e,t){this.matches=e.match,this.current=e,this.playing=!0,this.youAway=!1,this.awayNames=``,this.holding=yd,this.holdNames=``,this.isHost||(this.send({type:`ready`,ready:!1}),this.sendAway()),this.events.start(e,this.you,t),this.updateHolds()}updateHolds(){this.tellGuests();let e=this.isHost?this.expected().some(e=>!e.member.connected):this.met&&(this.status===`reconnecting`||this.session?.members[0]?.connected===!1),t=this.isHost?this.expected().some(e=>e.away):this.awayNames!==``,n=[[`you`,this.youAway],[`friend`,t],[`link`,e]].filter(([,e])=>e).map(([e])=>e),r=this.isHost?this.missingNames():e?this.friendName:this.awayNames,i=this.holding.has(`link`)&&!e;r===this.holdNames&&Cd(n,[...this.holding])||(this.holding=new Set(n),this.holdNames=r,this.events.holds(this.holding,r)),i&&!this.isHost&&this.askForState()}askForState(){this.send({type:`away`,away:!0,name:``}),this.sendAway()}sendAway(){this.send({type:`away`,away:this.youAway,name:``})}expected(){return this.playing?this.guests.filter(e=>e.playing):this.guests}missingNames(e){let t=this.playing&&this.current?this.current.names:this.names(),n=this.expected().filter(t=>t!==e&&(t.away||!t.member.connected)).map(e=>t[e.seat]);return bd(e&&this.youAway?[t[0],...n]:n)}tellGuests(){for(let e of this.guests){let t=this.missingNames(e);t!==e.told&&(e.told=t,this.session?.send({type:`away`,away:t!==``,name:t},e.member))}}guestOf(e){return this.guests.find(t=>t.member.id===e.id)}otherPlayers(){return this.lobby().lobby.places.filter((e,t)=>e.kind===`player`&&t!==this.you)}names(){let e=[],t=(t,n)=>{e[t]=xd(n,Object.values(e))};return t(0,cd(this.setup().name)||`Friend`),this.guests.forEach(({seat:e,member:n})=>t(e,n.name||`Friend`)),gd.slice(0,this.players).filter(t=>e[t]===void 0).forEach(e=>t(e,`Computer`)),e}makeLobby(){let e=(this.playing&&this.current?this.current.names:this.names()).map((e,t)=>{if(t===0)return{kind:`player`,name:e,ready:this.hostReady};let n=this.guests.find(e=>e.seat===t),r=n!==void 0&&(n.playing||!this.playing);return{kind:r?`player`:`computer`,name:e,ready:r&&n.ready}});return{players:this.players,places:e,level:this.level}}shareLobby(){let e=this.makeLobby();for(let{member:t,seat:n}of this.guests)this.session?.send({type:`lobby`,lobby:e,you:n},t)}showYourReady(e){if(!this.shown)return;let{lobby:t,you:n}=this.shown,r=t.places.map((t,r)=>r===n?{...t,ready:e}:t);this.shown={lobby:{...t,places:r},you:n}}failed(e){let{step:t,players:n,met:r,isHost:i}=this,a=this.session?.trouble??``;this.clear(),this.problem=e,this.trouble=e===`blocked`?a:``,r?(this.step=`choose`,this.events.ended(e,n,i)):(this.step=t,this.players=n,this.events.changed())}clear(){this.session=null,this.met=!1,this.playing=!1,this.locked=!1,this.hostReady=!1,this.youAway=!1,this.guests=[],this.current=null,this.shown=null,this.awayNames=``,this.matches=0,this.holding=yd,this.holdNames=``}},Td=`Computer`,Ed=(e,{you:t,names:n})=>n[e]?.trim()||(e===t?`You`:`Friend`),ef=(e,t)=>{if(e===t.you)return`You`;let n=Ed(e,t);return t.players===4&&e===k(t.you)&&n===`Computer`?`Your partner`:n},tf=e=>{let t=(t,n)=>{let r=Ed(t,e);if(e.players===2)return r;let i=Ed(n,e);return r===`Computer`&&i===`Computer`?`Computers`:`${r} & ${i}`},{you:n}=e;return[n===2?t(2,0):t(0,2),n===3?t(3,1):t(1,3)]},nf=(e,t)=>e===null||t.players===2?null:{you:e===t.you,name:ef(e,t)},rf=e=>e.players===4?`the other team`:Ed(+(e.you===0),e),af=e=>e[0].toUpperCase()+e.slice(1),of=(e,t)=>e===D(t.you),sf=(e,t)=>{let n=gn(e);return n===null?fn(e)&&e[0]===e[1]?`Deuce`:null:of(n,t)?`Your game point`:`Game point for ${rf(t)}`},cf=({seat:e,receiver:t},n,r)=>{let i=e===r.you,a=r.players===4&&t===r.you,o=r.camera?`Move left or right, hold still, then swing`:`Move the mouse left or right, then click`,s=`${ef(e,r)} serves${a?` to you`:``}`,c=i?`Your serve`:s,l=sf(n,r),u=i?o:`Get ready`;return{text:l??c,detail:l?`${c}. ${u}`:u,tone:l?`big`:`plain`,hold:i?0:1300}},lf=(e,t,n)=>t?e?`The snake came back!`:`Next time smash the snake while it is high`:e?`${af(rf(n))} missed the ball`:`The ball got past ${n.players===4?`your team`:`you`}`,uf=(e,t)=>{let n=of(e.winner,t),r=t.players===4,i=n?af(rf(t)):r?`Your team`:`You`,a={missed:lf(n,e.snake,t),net:`${i} hit the net`,out:`${i} hit it off the table`};return{text:n?r?`Point for your team!`:`Your point!`:`Point for ${rf(t)}`,detail:a[e.reason],tone:n?`good`:`bad`,hold:1500}},df=(e,t,n)=>{let r=of(e,n),[i,a]=D(n.you)===0?t:[t[1],t[0]],o=n.players===4?`Your team wins!`:`You win!`;return{text:r?o:`${af(rf(n))} wins`,detail:`${i} to ${a}`,tone:r?`good`:`big`,hold:0}},ff=e=>({text:`${e} left`,detail:`The computer plays on`,tone:`plain`,hold:2200}),pf={id:`home`,label:`Main menu`,primary:!0},mf=(e=``)=>({title:`Connection lost`,text:`Trying to reach ${e||`your friend`} again. The score is safe, and the point will be played again.`,busy:!0,actions:[{id:`leave`,label:`Leave the match`,primary:!1}]}),hf=e=>({title:`${e} paused the match`,text:`The match goes on as soon as everybody is back. The point will be played again.`,busy:!0,actions:[{id:`leave`,label:`Leave the match`,primary:!1}]}),gf=(e,t,n=2)=>{if(e===`left`){let e=n===4?`${t} started this game, so it is over for all of you.`:`The match is over.`;return{title:`${t} left`,text:e,busy:!1,actions:[pf]}}return e===`version`?{title:`Your game is an older version`,text:`Reload this page, then create a new game and send the new link.`,busy:!1,actions:[pf]}:e===`server`?{title:`The meeting server does not answer`,text:`Nobody can join this game any more. Check your internet, then create a new one.`,busy:!1,actions:[pf]}:{title:`The connection is gone`,text:`${t} could not be reached again. Check the internet on both sides, then create a new game.`,busy:!1,actions:[pf]}},_f=()=>({title:`The 3D table can't be drawn`,text:`This browser has WebGL turned off. Turn on hardware acceleration in the browser settings, or try current Chrome or Edge.`,busy:!1,actions:[]}),vf=()=>({title:`The camera stopped`,text:`It was unplugged, or another app took it.`,busy:!1,actions:[{id:`camera`,label:`Set up the camera`,primary:!0},{id:`mouse`,label:`Use the mouse`,primary:!1}]}),yf=/^#join=([\w-]+)$/,bf=50,xf=2600,Sf=100,Cf=200,wf=3e4,Tf=3,Ef=e=>({now:e,ball:null,bats:[null,null],ring:null,landing:null}),ep=class{parts;settings;screen=`start`;drawEvery=0;game=null;ui;stage;sound;controls;room;recorder=new al;mode=`practice`;level=`gentle`;players=2;wanted=2;afterCamera=null;paused=!1;resultAt=1/0;poseAt=0;viewAt=0;drawFps=60;drawnAt=0;lastOffset=null;lastWord=null;lastSwing=null;specialAt=-1/0;siteRelay=null;dialTurn=0;viewStale=!1;cameraOffAt=1/0;constructor(e,t){this.parts=t,this.settings=ar(),t.edition===`preview`&&(this.settings.control=`mouse`);let n=t.dialer?location.hash.match(yf)?.[1]??``:``;this.ui=t.createUi({root:e,edition:t.edition,settings:this.settings,joinCode:n,events:this.uiEvents()}),this.sound=t.createSound(),this.sound.setVolume(this.settings.volume),this.stage=this.openStage(),this.controls=new vc(this.ui.stageCanvas,{sample:e=>this.recorder.sample(e),swing:e=>this.swing(e),hand:(e,t)=>this.moveHand(e,t),changed:()=>this.viewStale=!0},t.createCamera),this.room=t.dialer?new wd(t.dialer,this.roomEvents(),()=>({ballSpeed:this.settings.ballSpeed,windowSize:this.settings.windowSize,help:this.settings.help,name:this.settings.name.trim(),level:this.level})):null,this.goTo(`start`),n&&this.goTo(`friend`)}start(){window.addEventListener(`resize`,()=>this.stage?.resize()),window.addEventListener(`pointerdown`,()=>this.sound.unlock(),{capture:!0}),window.addEventListener(`keydown`,()=>this.sound.unlock(),{capture:!0}),window.addEventListener(`hashchange`,()=>this.linkOpened()),document.addEventListener(`visibilitychange`,()=>this.visibilityChanged()),setInterval(()=>document.hidden&&this.step(performance.now()),Cf);let e=()=>{requestAnimationFrame(e);let t=performance.now();this.step(t),this.draw(t)};requestAnimationFrame(e)}linkOpened(){let e=location.hash.match(yf)?.[1];e&&this.room&&!this.game&&!this.room.connected&&(this.room.leave(),this.ui.invite(e),this.goTo(`friend`))}openStage(){try{return this.parts.createStage(this.ui.stageCanvas)}catch(e){return console.error(e),this.ui.dialog(_f()),null}}step(e){this.controls.tick(e),this.game?.update(e),this.recordWindow(e),e>=this.resultAt&&this.screen===`play`&&this.showResult(),e>=this.cameraOffAt&&(this.cameraOffAt=1/0,this.controls.stopCamera()),this.game instanceof bn&&this.mode===`online`&&e>=this.poseAt&&(this.poseAt=e+_.poseEvery,this.room?.sendPoses(this.game.poses())),e>=this.viewAt&&(this.viewAt=e+Sf,this.refreshViews())}draw(e){if(this.screen===`camera`||e-this.drawnAt<this.drawEvery)return;let t=e-this.drawnAt;this.drawnAt=e,t>0&&t<1e3&&(this.drawFps+=(1e3/t-this.drawFps)*.05),this.stage?.draw(this.game?.frame(e)??Ef(e))}goTo(e){this.screen=e,this.stage?.setMood(e===`play`||e===`result`?`play`:`menu`),this.ui.show(e),this.showPreview(),this.viewStale=!0,this.refreshViews()}showPreview(){let e=this.settings.control!==`mouse`&&(this.screen===`camera`||this.screen===`play`);this.ui.preview(e?this.controls.camera?.preview??null:null)}refreshViews(){let{screen:e,controls:t}=this;if((e===`camera`||e===`play`&&this.settings.control!==`mouse`)&&this.viewStale){let{calibration:e,calibrating:n}=t;this.ui.camera(this.cameraView()),n&&e.tuning&&(t.calibrating=!1,this.change({swing:e.tuning}),this.sound.play(`ready`))}if(this.room&&e===`friend`){let{step:e,status:t,problem:n,trouble:r,players:i}=this.room,a=this.room.session?.code??``;this.ui.friend({step:e,status:t,code:a,link:this.joinLink(a),problem:n,trouble:r,players:i})}if(this.room&&e===`lobby`){let{lobby:e,you:t}=this.room.lobby(),n=this.room.session?.code??``;this.ui.lobby({...e,you:t,host:this.room.isHost,code:n,link:this.joinLink(n)})}if(e===`play`&&(this.watchCamera(),this.game?.setLateGrace(this.lateGrace()),this.game instanceof Cn)){let e=this.settings.control===`mouse`?null:this.game.averageOffset();this.ui.practice({...this.game.count,averageOffset:e}),this.fitWhenOff(this.game)}this.viewStale=tp(t),this.showDebug()}cameraView(){let{controls:e,settings:t}=this,n={step:t.swing?`done`:`waiting`,swings:0,needed:3,lastSpeed:0,limit:e.limit};return{stats:e.stats,control:t.control,cameras:e.cameras,cameraId:t.cameraId,colourPicked:t.colour!==null,calibration:e.calibrating?e.calibration.view:n}}showDebug(){!this.settings.debug||this.screen!==`play`&&this.screen!==`camera`?this.ui.debug(null):this.ui.debug({stats:this.settings.control===`mouse`?null:this.controls.stats,reading:this.controls.reading,limit:this.controls.limit,link:this.room?.connected?this.room.session.stats():null,drawFps:this.drawFps,phase:this.game?.phase??this.screen,lastOffset:this.lastOffset,lastSwing:this.lastSwing})}joinLink(e){return e&&location.protocol.startsWith(`http`)&&location.hostname!==`localhost`?`${location.origin}${location.pathname}${location.search}#join=${e}`:``}speaker(){let{game:e}=this,t=e?.seat??0,n=e instanceof bn?[...e.names]:[];return n[t]=this.settings.name.trim(),{you:t,names:n,players:this.players,camera:this.settings.control!==`mouse`}}names(){return tf(this.speaker())}showNames(){let e=this.speaker(),t=e.names.map((t,n)=>n===e.you?null:ef(n,e));this.stage?.setNames(this.players===4?t:[])}change(e){let t=this.settings;if(this.settings={...t,...e},or(this.settings),this.ui.settings(this.settings),this.sound.setVolume(this.settings.volume),this.controls.retune(this.settings),this.game&&this.mode!==`online`){let{ballSpeed:e,windowSize:t,help:n}=this.settings;this.game.retune({ballSpeed:e,windowSize:t,help:n})}e.cameraId!==void 0&&e.cameraId!==t.cameraId&&this.screen===`camera`&&this.startCamera(),this.viewStale=!0}withControls(e){this.cameraOffAt=1/0,this.settings.control===`mouse`?(this.controls.use(this.settings),e()):this.controls.ready&&this.settings.swing?e():this.openCamera(e)}openCamera(e){this.afterCamera=e,this.goTo(`camera`),this.startCamera()}startCamera(){this.controls.use(this.settings).catch(e=>console.error(e)).then(()=>{this.showPreview();let{control:e,colour:t,swing:n}=this.settings,r=e===`hand`||t!==null;this.screen===`camera`&&this.controls.ready&&r&&!n&&this.controls.calibrate(),this.viewStale=!0}),this.showPreview()}get cameraStopped(){return this.settings.control!==`mouse`&&this.controls.stats.stage===`failed`}watchCamera(){this.cameraStopped&&!this.paused&&(this.pause(!0),this.ui.paused(!1),this.ui.dialog(vf()))}startPractice(){this.mode=`practice`,this.play(new Cn({you:0,...this.courtTuning(),emit:e=>this.happened(e)}),2)}startComputer(){this.mode=`computer`;let{ballSpeed:e,windowSize:t,help:n}=this.settings,r=this.wanted,i=[1,2,3].slice(0,r-1),a=[``,...i.map(()=>Td)];this.play(new bn({you:0,...this.courtTuning(),setup:{match:1,server:0,players:r,names:a,ballSpeed:e,windowSize:t,help:n},computers:i,level:this.level,online:!1,emit:e=>this.happened(e)}),r)}startOnline(e,t,n){this.mode=`online`,this.play(new bn({you:t,...this.courtTuning(),setup:e,computers:n,level:this.room.lobby().lobby.level,online:!0,emit:e=>this.happened(e)}),e.players),document.hidden&&this.room?.away(!0)}lateGrace(){return v(1e3/Math.max(this.drawFps,1)*Tf,this.controls.lateGrace,r.longestGrace)}courtTuning(){let{ballSpeed:e,windowSize:t,help:n}=this.settings;return{ballSpeed:e,windowSize:t,help:n,lateGrace:this.lateGrace(),random:Math.random}}play(e,t){this.game=e,this.players=t,this.paused=!1,this.resultAt=1/0,this.lastOffset=null,this.lastWord=null,this.lastSwing=null,this.stage?.setSeat(e.seat),this.showNames(),this.ui.dialog(null),this.ui.paused(!1),this.ui.timing(null),this.ui.turn(null),this.ui.practice(null),this.goTo(`play`),this.showScore();let n=this.mode===`practice`?`Practice`:`Get ready`,r=this.mode===`practice`?`Swing when the ring closes`:`First to 11, win by 2`;this.ui.banner({text:n,detail:r,tone:`plain`,hold:1500})}showScore(){let{game:e}=this;e instanceof bn&&this.ui.score({names:this.names(),score:e.score,server:D(e.server),serverName:ef(e.server,this.speaker()),you:e.you,players:this.players,mode:this.mode,pointsToWin:m.points})}get recording(){return this.settings.control===`mouse`?null:this.recorder}recordWindow(e){let t=this.game?.ball;t?.window&&t.to===this.game?.seat&&this.recording?.window(t.window,e)}handFile(){let{width:e,height:t}=this.controls.camera?.preview??{width:0,height:0},n={stats:this.controls.stats,aspect:e/t};return{name:il(new Date),text:this.recorder.text(this.settings,n)}}swing(e){this.recording?.swing(e),this.screen===`play`&&this.game?.swing(e,performance.now())}moveHand(e,t){this.game?.hand(e,t)}panOf(e){return v(e.x*E(this.game?.you??0)/1.2,-.8,.8)}special(e,t,n){let i=performance.now(),a=n?`snake`:`smash`;(n||t>=o.smash)&&i-this.specialAt>r.cooldown&&(this.specialAt=i,this.sound.play(a,{pan:this.panOf(e)}),this.stage?.spark(a,e,t))}isYou(e){return e===this.game?.seat}happened(e){let{ui:t,sound:n,stage:r}=this;switch(this.recording?.event(e,this.game?.seat??0,performance.now()),e.type){case`strike`:{let{word:i,p:a,power:o,stroke:s,snake:c}=e,l=i===`perfect`;if(n.play(l?`perfect`:`hit`,{power:o,pan:this.panOf(a)}),r?.spark(l?`perfect`:`hit`,a,o),(c||!this.isYou(e.seat))&&this.special(a,o,c),!this.isYou(e.seat))break;if(t.banner(null),this.lastWord=i,i){let n=e.offset??0;this.lastOffset=e.offset,t.timing({word:i,offset:n,power:o,dir:null,stroke:s,snake:c})}break}case`refine`:{let{p:n,dir:r,power:i,stroke:a,snake:o}=e;if(this.special(n,i,o),!this.isYou(e.seat))break;let s=this.lastWord?this.lastOffset??0:0;this.lastSwing={dir:r,power:i},t.timing({word:this.lastWord,offset:s,power:i,dir:r,stroke:a,snake:o});break}case`contact`:n.play(e.kind,{power:v(e.speed/5,.1,1),pan:this.panOf(e.p)}),r?.spark(e.kind,e.p,v(e.speed/5,.1,1));break;case`miss`:if(this.lastOffset=e.offset,e.offset!==null){let n=e.offset<0?`early`:`late`;t.timing({word:n,offset:e.offset,power:0,dir:null,stroke:null,snake:!1})}break;case`serve`:this.showScore(),t.timing(null),this.game instanceof bn&&t.banner(cf(e,this.game.score,this.speaker()));break;case`turn`:t.turn(nf(e.seat,this.speaker())),e.seat!==null&&this.isYou(e.seat)&&n.play(`turn`);break;case`point`:this.showScore(),t.banner(uf(e,this.speaker())),n.play(e.winner===this.game?.you?`pointWon`:`pointLost`);break;case`over`:this.showScore(),t.banner(df(e.winner,e.score,this.speaker())),n.play(e.winner===this.game?.you?`gameWon`:`gameLost`),r?.cheer(e.winner),this.resultAt=performance.now()+xf;break;case`send`:this.room?.send(e.message)}}showResult(){this.resultAt=1/0;let{game:e}=this;e instanceof bn&&(this.mode===`online`&&(this.room?.finished(),this.room?.away(!1),this.ui.dialog(null)),this.ui.banner(null),this.ui.timing(null),this.ui.turn(null),this.ui.paused(!1),this.paused=!1,this.goTo(`result`),this.fillResult())}fillResult(){let{game:e}=this;if(!(e instanceof bn)||this.screen!==`result`)return;let t=e.score[0]>e.score[1]?0:1;this.ui.result({mode:this.mode,won:t===e.you,names:this.names(),score:e.score,you:e.you,longestRally:e.stats.longestRally,rallies:e.stats.rallies,perfect:e.stats.perfect,youWantRematch:this.room?.youReady??!1,friendWantsRematch:this.room?.othersReady??!1,waitingFor:this.room?.waitingFor??``})}pause(e){this.screen===`play`&&this.game&&e!==this.paused&&(this.paused=e,this.ui.paused(e),this.mode===`online`?this.room?.away(e||document.hidden):e?(this.game.suspend(),this.ui.banner(null)):this.game.resume(performance.now()))}visibilityChanged(){this.screen===`play`&&(this.mode===`online`?this.room?.away(this.paused||document.hidden):document.hidden&&this.pause(!0))}replaced(e,t,n){let{game:r}=this;if(!(r instanceof bn)||this.mode!==`online`)return;let i=r.names[e]||t;r.takeOver(e,n),this.showNames(),this.showScore(),this.room.holds.size===0&&r.resume(performance.now()),this.screen===`play`&&r.phase!==`over`&&this.ui.banner(ff(i))}renamed(e){let{game:t}=this,n=t instanceof bn?t.names.find((t,n)=>t!==e.names[n]):null;n&&this.screen===`play`&&this.ui.banner(ff(n))}holdsChanged(e,t){let{game:n}=this;n instanceof bn&&this.mode===`online`&&(e.size>0?(n.suspend(),this.ui.banner(null)):n.isHost&&n.resume(performance.now()),this.screen===`play`&&(e.has(`link`)?this.ui.dialog(mf(t)):e.has(`friend`)&&!this.paused?this.ui.dialog(hf(t)):this.ui.dialog(this.paused&&this.cameraStopped?vf():null)))}received(e){this.game instanceof bn&&this.mode===`online`&&(this.game.receive(e,performance.now()),e.type===`state`&&(this.showNames(),this.showScore(),this.room.holds.size>0&&this.game.suspend(),this.game.phase!==`over`&&(this.resultAt=1/0,this.screen===`result`&&this.goTo(`play`))))}leave(){this.game=null,this.paused=!1,this.resultAt=1/0,this.afterCamera=null,this.controls.calibrating=!1,this.room?.leave(),this.cameraOffAt=performance.now()+wf,this.stage?.setSeat(0),this.stage?.setNames([]),this.ui.banner(null),this.ui.timing(null),this.ui.turn(null),this.ui.practice(null),this.ui.paused(!1),this.ui.dialog(null),location.hash.startsWith(`#join=`)&&history.replaceState(null,``,location.pathname+location.search),this.goTo(`start`)}sessionOptions(){return{name:this.settings.name.trim(),network:lr(this.settings,this.siteRelay)}}connect(e,t,n){let r=this.room,{allowCamera:i,loadRelay:a}=this.parts,o=[];if(i&&this.settings.control!==`mouse`&&o.push(i()),a&&o.push(a().then(e=>void(this.siteRelay=e))),o.length===0){n(r);return}r.prepare(e,t);let s=++this.dialTurn;Promise.all(o).then(()=>{s===this.dialTurn&&this.screen===`friend`&&r.step===e&&n(r)})}whoLeft(e,t){return t&&e===4?`Everyone else`:this.game instanceof bn&&this.mode===`online`?ef(+!!t,this.speaker()):`Your friend`}roomEvents(){return{changed:()=>{this.viewStale=!0,this.fillResult()},joined:()=>{this.sound.play(`friend`),this.withControls(()=>this.goTo(`lobby`))},start:(e,t,n)=>this.startOnline(e,t,n),play:e=>this.received(e),holds:(e,t)=>this.holdsChanged(e,t),poses:e=>{this.game instanceof bn&&this.game.friendPoses(e,performance.now())},replaced:(e,t,n)=>this.replaced(e,t,n),renamed:e=>this.renamed(e),ended:(e,t,n)=>{let r=this.whoLeft(t,n);this.game?.suspend(),this.resultAt=1/0,this.ui.paused(!1),this.ui.dialog(gf(e,r,n?2:t))}}}uiEvents(){return{practice:()=>this.withControls(()=>this.startPractice()),computer:(e,t)=>{this.level=e,this.wanted=t,this.withControls(()=>this.startComputer())},friend:()=>this.goTo(`friend`),host:e=>this.connect(`hosting`,e,t=>t.host(e,this.sessionOptions())),join:e=>this.connect(`joining`,2,t=>t.join(e,this.sessionOptions())),mixTeams:()=>this.room?.mixTeams(),lobbyLevel:e=>this.room?.setLevel(e),ready:e=>this.room?.ready(e),rematch:()=>this.room?.ready(!0),again:()=>this.mode===`practice`?this.startPractice():this.startComputer(),home:()=>this.leave(),back:()=>this.back(),pause:e=>this.pause(e),cameraDone:()=>this.cameraDone(),cameraRetry:()=>this.startCamera(),cameraSetup:()=>this.cameraAgain(),calibrate:()=>this.controls.calibrate(),pickColour:e=>this.pickColour(e),useControl:e=>this.useControl(e),fitTiming:()=>this.fitTiming(),change:e=>this.change(e),dialog:e=>this.dialogAnswered(e),handFile:()=>this.handFile(),press:()=>this.sound.play(`click`)}}back(){this.screen===`friend`&&this.room&&this.room.step!==`choose`?(this.room.leave(),this.viewStale=!0):this.screen===`camera`&&this.game?this.cameraDone():this.leave()}cameraDone(){let e=this.afterCamera;this.afterCamera=null,this.controls.calibrating=!1,e?e():this.leave()}cameraAgain(){let{game:e,mode:t}=this;this.ui.paused(!1),this.openCamera(()=>{e&&this.game===e?(this.goTo(`play`),this.showScore(),this.paused=!0,this.pause(!1)):t===`online`&&this.room?.connected?this.goTo(`lobby`):this.leave()})}pickColour(e){let t=this.controls.camera?.pickColour(e)??null;t&&(this.change({colour:t}),this.controls.calibrate())}useControl(e){let t=e===this.settings.control?this.settings.swing:null;this.change({control:e,swing:t}),this.screen===`camera`&&(e===`mouse`?(this.controls.use(this.settings),this.cameraDone()):this.startCamera())}fitTiming(){let e=this.game instanceof Cn?this.game.averageOffset():null;e!==null&&this.shiftTiming(e)}fitWhenOff(e){let t=this.settings.control===`mouse`?null:e.settledOffset();if(t===null||Math.abs(t)<bf||!this.shiftTiming(t))return;let n=t>0?`You were often late`:`You were often early`;this.ui.banner({text:`Timing fitted`,detail:n,tone:`plain`,hold:1500})}shiftTiming(e){let{cameraDelay:t}=this.settings,{min:n,max:r,step:i}=wn.cameraDelay,a=v(Math.round((t+e)/i)*i,n,r);return this.game instanceof Cn&&this.game.forgetOffsets(),this.change({cameraDelay:a}),a!==t}dialogAnswered(e){this.ui.dialog(null),e===`camera`?this.cameraAgain():e===`mouse`?(this.change({control:`mouse`}),this.controls.use(this.settings),this.showPreview(),this.pause(!1)):this.leave()}},tp=e=>e.calibrating||e.stats.stage===`running`,np=2e4,rp=async()=>{try{let{state:e}=await navigator.permissions.query({name:`camera`});e===`prompt`&&(await navigator.mediaDevices.getUserMedia({video:!0})).getTracks().forEach(e=>e.stop())}catch(e){console.warn(`The camera is not allowed yet`,e)}},ip=()=>Promise.race([rp(),new Promise(e=>setTimeout(e,np))]),ap=4e3,op=e=>typeof e==`string`?e.trim():``,sp=async()=>{if(!location.protocol.startsWith(`http`))return null;try{let{address:e,username:t,password:n}=await(await fetch(`relay.json`,{cache:`no-cache`,signal:AbortSignal.timeout(ap)})).json();return cr(op(e),op(t),op(n))}catch(e){return console.warn(`This website has no relay`,e),null}},cp=1e3,lp=1001,up=1002,dp=1003,fp=1004,pp=1005,mp=1006,hp=1007,gp=1008,_p=1009,vp=1010,yp=1011,bp=1012,xp=1013,Sp=1014,Cp=1015,wp=1016,Tp=1017,Ep=1018,em=1020,tm=35902,nm=35899,rm=1021,im=1022,am=1023,om=1026,sm=1027,cm=1028,lm=1029,um=1030,dm=1031,fm=1033,pm=33776,mm=33777,hm=33778,gm=33779,_m=35840,vm=35841,ym=35842,bm=35843,xm=36196,Sm=37492,Cm=37496,wm=37488,Tm=37489,Em=37490,eh=37491,th=37808,nh=37809,rh=37810,ih=37811,ah=37812,oh=37813,sh=37814,ch=37815,lh=37816,uh=37817,dh=37818,fh=37819,ph=37820,mh=37821,hh=36492,gh=36494,_h=36495,vh=36283,yh=36284,bh=36285,xh=36286,Sh=2300,Ch=2301,wh=2302,Th=2303,Eh=2400,eg=2401,tg=2402,ng=3200,rg=`srgb`,ig=`srgb-linear`,ag=`linear`,og=`srgb`,sg=7680,cg=35044,lg=35048,ug=2e3;function dg(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function fg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function pg(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function mg(){let e=pg(`canvas`);return e.style.display=`block`,e}var hg={};function gg(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function _g(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=_g(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=_g(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function vg(...e){let t=e.join(` `);t in hg||(hg[t]=!0,H(...e))}function yg(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var bg={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},xg=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Sg=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Cg=Math.PI/180,wg=180/Math.PI;function Tg(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Sg[e&255]+Sg[e>>8&255]+Sg[e>>16&255]+Sg[e>>24&255]+`-`+Sg[t&255]+Sg[t>>8&255]+`-`+Sg[t>>16&15|64]+Sg[t>>24&255]+`-`+Sg[n&63|128]+Sg[n>>8&255]+`-`+Sg[n>>16&255]+Sg[n>>24&255]+Sg[r&255]+Sg[r>>8&255]+Sg[r>>16&255]+Sg[r>>24&255]).toLowerCase()}function Eg(e,t,n){return Math.max(t,Math.min(n,e))}function e_(e,t){return(e%t+t)%t}function t_(e,t,n){return(1-n)*e+n*t}function n_(e){return 2**Math.floor(Math.log2(e))}function r_(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function i_(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=r_(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function a_(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=r_(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Eg(this.x,e.x,t.x),this.y=Eg(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Eg(this.x,e,t),this.y=Eg(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Eg(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Eg(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},o_=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Eg(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(c_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(c_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Eg(this.x,e.x,t.x),this.y=Eg(this.y,e.y,t.y),this.z=Eg(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Eg(this.x,e,t),this.y=Eg(this.y,e,t),this.z=Eg(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Eg(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return s_.copy(this).projectOnVector(e),this.sub(s_)}reflect(e){return this.sub(s_.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Eg(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},s_=new G,c_=new o_,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return vg(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(l_.makeScale(e,t)),this}rotate(e){return vg(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(l_.makeRotation(-e)),this}translate(e,t){return vg(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(l_.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},l_=new K,u_=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),d_=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),f_=function(){let e={enabled:!0,workingColorSpace:ig,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=p_(e.r),e.g=p_(e.g),e.b=p_(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=m_(e.r),e.g=m_(e.g),e.b=m_(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ag:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ig]:{primaries:t,whitePoint:r,transfer:ag,toXYZ:u_,fromXYZ:d_,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:rg},outputColorSpaceConfig:{drawingBufferColorSpace:rg}},[rg]:{primaries:t,whitePoint:r,transfer:og,toXYZ:u_,fromXYZ:d_,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:rg}}}),e}();function p_(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function m_(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var h_,g_=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{h_===void 0&&(h_=pg(`canvas`)),h_.width=e.width,h_.height=e.height;let t=h_.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=h_}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=pg(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=p_(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(p_(t[e]/255)*255):t[e]=p_(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},__=0,v_=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=Tg(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(y_(r[t].image)):e.push(y_(r[t]))}else e=y_(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function y_(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?g_.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var b_=0,x_=new G,S_=class e extends xg{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=lp,i=lp,a=mp,o=gp,s=am,c=_p,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=Tg(),this.name=``,this.source=new v_(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(x_).x}get height(){return this.source.getSize(x_).y}get depth(){return this.source.getSize(x_).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cp:e.x-=Math.floor(e.x);break;case lp:e.x=e.x<0?0:1;break;case up:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case cp:e.y-=Math.floor(e.y);break;case lp:e.y=e.y<0?0:1;break;case up:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};S_.DEFAULT_IMAGE=null,S_.DEFAULT_MAPPING=300,S_.DEFAULT_ANISOTROPY=1;var C_=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Eg(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Eg(this.x,e.x,t.x),this.y=Eg(this.y,e.y,t.y),this.z=Eg(this.z,e.z,t.z),this.w=Eg(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Eg(this.x,e,t),this.y=Eg(this.y,e,t),this.z=Eg(this.z,e,t),this.w=Eg(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Eg(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},w_=class extends xg{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mp,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new C_(0,0,e,t),this.scissorTest=!1,this.viewport=new C_(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new S_({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mp,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new v_(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},T_=class extends w_{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},E_=class extends S_{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dp,this.minFilter=dp,this.wrapR=lp,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e1=class extends S_{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dp,this.minFilter=dp,this.wrapR=lp,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},t1=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/n1.setFromMatrixColumn(e,0).length(),i=1/n1.setFromMatrixColumn(e,1).length(),a=1/n1.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(i1,e,a1)}lookAt(e,t,n){let r=this.elements;return c1.subVectors(e,t),c1.lengthSq()===0&&(c1.z=1),c1.normalize(),o1.crossVectors(n,c1),o1.lengthSq()===0&&(Math.abs(n.z)===1?c1.x+=1e-4:c1.z+=1e-4,c1.normalize(),o1.crossVectors(n,c1)),o1.normalize(),s1.crossVectors(c1,o1),r[0]=o1.x,r[4]=s1.x,r[8]=c1.x,r[1]=o1.y,r[5]=s1.y,r[9]=c1.y,r[2]=o1.z,r[6]=s1.z,r[10]=c1.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=n1.set(r[0],r[1],r[2]).length(),o=n1.set(r[4],r[5],r[6]).length(),s=n1.set(r[8],r[9],r[10]).length();i<0&&(a=-a),r1.copy(this);let c=1/a,l=1/o,u=1/s;return r1.elements[0]*=c,r1.elements[1]*=c,r1.elements[2]*=c,r1.elements[4]*=l,r1.elements[5]*=l,r1.elements[6]*=l,r1.elements[8]*=u,r1.elements[9]*=u,r1.elements[10]*=u,t.setFromRotationMatrix(r1),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ug,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ug,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},n1=new G,r1=new t1,i1=new G(0,0,0),a1=new G(1,1,1),o1=new G,s1=new G,c1=new G,l1=new t1,u1=new o_,d1=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Eg(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Eg(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Eg(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Eg(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Eg(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Eg(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return l1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(l1,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return u1.setFromEuler(this),this.setFromQuaternion(u1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};d1.DEFAULT_ORDER=`XYZ`;var f1=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},p1=0,m1=new G,h1=new o_,g1=new t1,_1=new G,v1=new G,y1=new G,b1=new o_,x1=new G(1,0,0),S1=new G(0,1,0),C1=new G(0,0,1),w1={type:`added`},T1={type:`removed`},E1={type:`childadded`,child:null},e0={type:`childremoved`,child:null},t0=!0,n0=!0,r0=class e extends xg{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=Tg(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new d1,r=new o_,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new t1},normalMatrix:{value:new K}}),this.matrix=new t1,this.matrixWorld=new t1,this.matrixAutoUpdate=t0,this.matrixWorldAutoUpdate=n0,this.matrixWorldNeedsUpdate=!1,this.layers=new f1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return h1.setFromAxisAngle(e,t),this.quaternion.multiply(h1),this}rotateOnWorldAxis(e,t){return h1.setFromAxisAngle(e,t),this.quaternion.premultiply(h1),this}rotateX(e){return this.rotateOnAxis(x1,e)}rotateY(e){return this.rotateOnAxis(S1,e)}rotateZ(e){return this.rotateOnAxis(C1,e)}translateOnAxis(e,t){return m1.copy(e).applyQuaternion(this.quaternion),this.position.add(m1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(x1,e)}translateY(e){return this.translateOnAxis(S1,e)}translateZ(e){return this.translateOnAxis(C1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(g1.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_1.copy(e):_1.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),v1.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?g1.lookAt(v1,_1,this.up):g1.lookAt(_1,v1,this.up),this.quaternion.setFromRotationMatrix(g1),r&&(g1.extractRotation(r.matrixWorld),h1.setFromRotationMatrix(g1),this.quaternion.premultiply(h1.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(w1),E1.child=e,this.dispatchEvent(E1),E1.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(T1),e0.child=e,this.dispatchEvent(e0),e0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),g1.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),g1.multiply(e.parent.matrixWorld)),e.applyMatrix4(g1),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(w1),E1.child=e,this.dispatchEvent(E1),E1.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(v1,e,y1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(v1,b1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vg(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),t0}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vg(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),t0=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vg(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),n0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vg(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),n0=e}};r0.DEFAULT_UP=new G(0,1,0);var i0=class extends r0{constructor(){super(),this.isGroup=!0,this.type=`Group`}},a0={type:`move`},o0=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new i0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new i0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new i0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(a0)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new i0;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},s0={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},c0={h:0,s:0,l:0},l0={h:0,s:0,l:0};function u0(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rg){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,f_.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=f_.workingColorSpace){return this.r=e,this.g=t,this.b=n,f_.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=f_.workingColorSpace){if(e=e_(e,1),t=Eg(t,0,1),n=Eg(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=u0(i,r,e+1/3),this.g=u0(i,r,e),this.b=u0(i,r,e-1/3)}return f_.colorSpaceToWorking(this,r),this}setStyle(e,t=rg){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rg){let n=s0[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=p_(e.r),this.g=p_(e.g),this.b=p_(e.b),this}copyLinearToSRGB(e){return this.r=m_(e.r),this.g=m_(e.g),this.b=m_(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rg){return f_.workingToColorSpace(d0.copy(this),e),Math.round(Eg(d0.r*255,0,255))*65536+Math.round(Eg(d0.g*255,0,255))*256+Math.round(Eg(d0.b*255,0,255))}getHexString(e=rg){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=f_.workingColorSpace){f_.workingToColorSpace(d0.copy(this),t);let n=d0.r,r=d0.g,i=d0.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=f_.workingColorSpace){return f_.workingToColorSpace(d0.copy(this),t),e.r=d0.r,e.g=d0.g,e.b=d0.b,e}getStyle(e=rg){f_.workingToColorSpace(d0.copy(this),e);let t=d0.r,n=d0.g,r=d0.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(c0),this.setHSL(c0.h+e,c0.s+t,c0.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(c0),e.getHSL(l0),c0.s===0&&(c0.h=l0.h),l0.s===0&&(l0.h=c0.h);let n=t_(c0.h,l0.h,t),r=t_(c0.s,l0.s,t),i=t_(c0.l,l0.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},d0=new q;q.NAMES=s0;var f0=class extends r0{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new d1,this.environmentIntensity=1,this.environmentRotation=new d1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},p0=new G,m0=new G,h0=new G,g0=new G,_0=new G,v0=new G,y0=new G,b0=new G,x0=new G,S0=new G,C0=new C_,w0=new C_,T0=new C_,E0=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),p0.subVectors(e,t),r.cross(p0);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){p0.subVectors(r,t),m0.subVectors(n,t),h0.subVectors(e,t);let a=p0.dot(p0),o=p0.dot(m0),s=p0.dot(h0),c=m0.dot(m0),l=m0.dot(h0),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,g0)!==null&&g0.x>=0&&g0.y>=0&&g0.x+g0.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,g0)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,g0.x),s.addScaledVector(a,g0.y),s.addScaledVector(o,g0.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return C0.setScalar(0),w0.setScalar(0),T0.setScalar(0),C0.fromBufferAttribute(e,t),w0.fromBufferAttribute(e,n),T0.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(C0,i.x),a.addScaledVector(w0,i.y),a.addScaledVector(T0,i.z),a}static isFrontFacing(e,t,n,r){return p0.subVectors(n,t),m0.subVectors(e,t),p0.cross(m0).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return p0.subVectors(this.c,this.b),m0.subVectors(this.a,this.b),p0.cross(m0).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;_0.subVectors(r,n),v0.subVectors(i,n),b0.subVectors(e,n);let s=_0.dot(b0),c=v0.dot(b0);if(s<=0&&c<=0)return t.copy(n);x0.subVectors(e,r);let l=_0.dot(x0),u=v0.dot(x0);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(_0,a);S0.subVectors(e,i);let f=_0.dot(S0),p=v0.dot(S0);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(v0,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return y0.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(y0,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(_0,a).addScaledVector(v0,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ev=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nv.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nv.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nv.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,nv):nv.fromBufferAttribute(r,t),nv.applyMatrix4(e.matrixWorld),this.expandByPoint(nv);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),rv.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),rv.copy(e.boundingBox)),rv.applyMatrix4(e.matrixWorld),this.union(rv)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,nv),nv.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(uv),dv.subVectors(this.max,uv),iv.subVectors(e.a,uv),av.subVectors(e.b,uv),ov.subVectors(e.c,uv),!hv(mv,iv,av,ov,dv)))return!1;sv.subVectors(av,iv),cv.subVectors(ov,av),lv.subVectors(iv,ov);let t=[0,-sv.z,sv.y,0,-cv.z,cv.y,0,-lv.z,lv.y,sv.z,0,-sv.x,cv.z,0,-cv.x,lv.z,0,-lv.x,-sv.y,sv.x,0,-cv.y,cv.x,0,-lv.y,lv.x,0];return hv(t,iv,av,ov,dv)?(fv.crossVectors(sv,cv),t=[fv.x,fv.y,fv.z],hv(t,iv,av,ov,dv)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nv).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nv).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(tv[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tv[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tv[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tv[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tv[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tv[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tv[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tv[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tv)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tv=[new G,new G,new G,new G,new G,new G,new G,new G],nv=new G,rv=new ev,iv=new G,av=new G,ov=new G,sv=new G,cv=new G,lv=new G,uv=new G,dv=new G,fv=new G,pv=new G,mv=[1,0,0,0,1,0,0,0,1];function hv(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){pv.fromArray(e,a);let o=i.x*Math.abs(pv.x)+i.y*Math.abs(pv.y)+i.z*Math.abs(pv.z),s=t.dot(pv),c=n.dot(pv),l=r.dot(pv);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var gv=new G,_v=new W,vv=0,yv=class extends xg{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vv++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=cg,this.updateRanges=[],this.gpuType=Cp,this.version=0,this._normalizationScale=e===void 0?void 0:r_(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_v.fromBufferAttribute(this,t),_v.applyMatrix3(e),this.setXY(t,_v.x,_v.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gv.fromBufferAttribute(this,t),gv.applyMatrix3(e),this.setXYZ(t,gv.x,gv.y,gv.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gv.fromBufferAttribute(this,t),gv.applyMatrix4(e),this.setXYZ(t,gv.x,gv.y,gv.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gv.fromBufferAttribute(this,t),gv.applyNormalMatrix(e),this.setXYZ(t,gv.x,gv.y,gv.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gv.fromBufferAttribute(this,t),gv.transformDirection(e),this.setXYZ(t,gv.x,gv.y,gv.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?i_(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?a_(e,this.array):Math.round(e*t)}},bv=class extends yv{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xv=class extends yv{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Sv=class extends yv{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cv=new ev,wv=new G,Tv=new G,Ev=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Cv.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wv.subVectors(e,this.center);let t=wv.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wv,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tv.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wv.copy(e.center).add(Tv)),this.expandByPoint(wv.copy(e.center).sub(Tv))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ey=0,ty=new t1,ny=new r0,ry=new G,iy=new ev,ay=new ev,oy=new G,sy=new G,cy=new G,ly=class e extends xg{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=Tg(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(dg(e)?xv:bv)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ty.makeRotationFromQuaternion(e),this.applyMatrix4(ty),this}rotateX(e){return ty.makeRotationX(e),this.applyMatrix4(ty),this}rotateY(e){return ty.makeRotationY(e),this.applyMatrix4(ty),this}rotateZ(e){return ty.makeRotationZ(e),this.applyMatrix4(ty),this}translate(e,t,n){return ty.makeTranslation(e,t,n),this.applyMatrix4(ty),this}scale(e,t,n){return ty.makeScale(e,t,n),this.applyMatrix4(ty),this}lookAt(e){return ny.lookAt(e),ny.updateMatrix(),this.applyMatrix4(ny.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ry).negate(),this.translate(ry.x,ry.y,ry.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Sv(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ev);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];iy.setFromBufferAttribute(n),this.morphTargetsRelative?(sy.addVectors(this.boundingBox.min,iy.min),cy.addVectors(this.boundingBox.max,iy.max),this.boundingBox.expandByPoint(sy),this.boundingBox.expandByPoint(cy)):(this.boundingBox.expandByPoint(iy.min),this.boundingBox.expandByPoint(iy.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ev);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(iy.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ay.setFromBufferAttribute(n),this.morphTargetsRelative?(sy.addVectors(iy.min,ay.min),cy.addVectors(iy.max,ay.max),iy.expandByPoint(sy),iy.expandByPoint(cy)):(iy.expandByPoint(ay.min),iy.expandByPoint(ay.max))}iy.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)oy.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(oy));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)oy.fromBufferAttribute(a,t),o&&(ry.fromBufferAttribute(e,t),oy.add(ry)),r=Math.max(r,n.distanceToSquared(oy))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new yv(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new yv(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)oy.fromBufferAttribute(e,t),oy.normalize(),e.setXYZ(t,oy.x,oy.y,oy.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new yv(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},uy=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=cg,this.updateRanges=[],this.version=0,this.uuid=Tg()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dy(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dy(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function dy(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Tg()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var fy=new G,py=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:r_(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fy.fromBufferAttribute(this,t),fy.applyMatrix4(e),this.setXYZ(t,fy.x,fy.y,fy.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fy.fromBufferAttribute(this,t),fy.applyNormalMatrix(e),this.setXYZ(t,fy.x,fy.y,fy.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fy.fromBufferAttribute(this,t),fy.transformDirection(e),this.setXYZ(t,fy.x,fy.y,fy.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){gg(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new yv(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){gg(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?i_(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?a_(e,this.data.array):Math.round(e*t)}},my=new G,hy=new G,gy=new K,_y=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=my.subVectors(n,t).cross(hy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(my),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gy.getNormalMatrix(e),r=this.coplanarPoint(my).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vy=0,yy=class extends xg{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=Tg(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sg,this.stencilZFail=sg,this.stencilZPass=sg,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _y().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},by=class extends yy{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xy,Sy=new G,Cy=new G,wy=new G,Ty=new W,Ey=new W,e2=new t1,t2=new G,n2=new G,r2=new G,i2=new W,a2=new W,o2=new W,s2=class extends r0{constructor(e=new by){if(super(),this.isSprite=!0,this.type=`Sprite`,xy===void 0){xy=new ly;let e=new uy(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);xy.setIndex([0,1,2,0,2,3]),xy.setAttribute(`position`,new py(e,3,0,!1)),xy.setAttribute(`uv`,new py(e,2,3,!1))}this.geometry=xy,this.material=e,this.center=new W(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&U(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Cy.setFromMatrixScale(this.matrixWorld),e2.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wy.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cy.multiplyScalar(-wy.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;c2(t2.set(-.5,-.5,0),wy,a,Cy,r,i),c2(n2.set(.5,-.5,0),wy,a,Cy,r,i),c2(r2.set(.5,.5,0),wy,a,Cy,r,i),i2.set(0,0),a2.set(1,0),o2.set(1,1);let o=e.ray.intersectTriangle(t2,n2,r2,!1,Sy);if(o===null&&(c2(n2.set(-.5,.5,0),wy,a,Cy,r,i),a2.set(0,1),(o=e.ray.intersectTriangle(t2,r2,n2,!1,Sy))===null))return;let s=e.ray.origin.distanceTo(Sy);s<e.near||s>e.far||t.push({distance:s,point:Sy.clone(),uv:E0.getInterpolation(Sy,t2,n2,r2,i2,a2,o2,new W),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function c2(e,t,n,r,i,a){Ty.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Ey.copy(Ty):(Ey.x=a*Ty.x-i*Ty.y,Ey.y=i*Ty.x+a*Ty.y),e.copy(t),e.x+=Ey.x,e.y+=Ey.y,e.applyMatrix4(e2)}var l2=new G,u2=new G,d2=new G,f2=new G,p2=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,l2)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=l2.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(l2.copy(this.origin).addScaledVector(this.direction,t),l2.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){u2.copy(e).add(t).multiplyScalar(.5),d2.copy(t).sub(e).normalize(),f2.copy(this.origin).sub(u2);let i=e.distanceTo(t)*.5,a=-this.direction.dot(d2),o=f2.dot(this.direction),s=-f2.dot(d2),c=f2.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(u2).addScaledVector(d2,d),f}intersectSphere(e,t){if(e.radius<0)return null;l2.subVectors(e.center,this.origin);let n=l2.dot(this.direction),r=l2.dot(l2)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,l2)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,re=E-ee*D,ie=O-P*A,ae=k-ee*A,F=j-P*N,I=M-ee*N,L=F*ae-I*ie,oe=ne*I-re*F,se=ie*re-ae*ne;if(r){if(L<0||oe<0||se<0)return null}else if((L<0||oe<0||se<0)&&(L>0||oe>0||se>0))return null;let R=L+oe+se;if(R===0)return null;let ce=te*(L*D+oe*A+se*N);return(R>0?ce<0:ce>0)?null:this.at(ce/R,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},m2=class extends yy{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new d1,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},h2=new t1,g2=new p2,_2=new Ev,v2=new G,y2=new G,b2=new G,x2=new G,S2=new G,C2=new G,w2=new G,T2=new W,E2=new W,e4=new W,t4=new C_,n4=new C_,r4=new G,i4=new G,a4=class extends r0{constructor(e=new ly,t=new m2){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){n4.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(t4.fromBufferAttribute(a[e],t),o?n4.addScaledVector(t4,r):n4.addScaledVector(t4.sub(n),r))}n.add(n4)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_2.copy(n.boundingSphere),_2.applyMatrix4(i),g2.copy(e.ray).recast(e.near),_2.containsPoint(g2.origin)===!1&&(g2.intersectSphere(_2,v2)===null||g2.origin.distanceToSquared(v2)>(e.far-e.near)**2)||(h2.copy(i).invert(),g2.copy(e.ray).applyMatrix4(h2),(n.boundingBox===null||g2.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,g2)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=s4(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=s4(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=s4(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=s4(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function o4(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;i4.copy(s),i4.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(i4);return c<n.near||c>n.far?null:{distance:c,point:i4.clone(),object:e}}function s4(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,y2),e.getVertexAttribute(`position`,c,b2),e.getVertexAttribute(`position`,l,x2);let u=o4(e,t,n,r,y2,b2,x2,r4);if(u){let t=new G;E0.getBarycoord(r4,y2,b2,x2,t),i&&(e.getVertexAttribute(`uv`,s,T2),e.getVertexAttribute(`uv`,c,E2),e.getVertexAttribute(`uv`,l,e4),u.uv=new W().addScaledVector(T2,t.x).addScaledVector(E2,t.y).addScaledVector(e4,t.z)),a&&(e.getVertexAttribute(`uv1`,s,T2),e.getVertexAttribute(`uv1`,c,E2),e.getVertexAttribute(`uv1`,l,e4),u.uv1=new W().addScaledVector(T2,t.x).addScaledVector(E2,t.y).addScaledVector(e4,t.z)),o&&(e.getVertexAttribute(`normal`,s,S2),e.getVertexAttribute(`normal`,c,C2),e.getVertexAttribute(`normal`,l,w2),u.normal=new G().addScaledVector(S2,t.x).addScaledVector(C2,t.y).addScaledVector(w2,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};E0.getNormal(y2,b2,x2,n.normal),u.face=n,u.barycoord=t}return u}var c4=class extends S_{constructor(e=null,t=1,n=1,r,i,a,o,s,c=dp,l=dp,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},l4=class extends yv{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},u4=new Ev,d4=new W(.5,.5),f4=new G,p4=class{constructor(e=new _y,t=new _y,n=new _y,r=new _y,i=new _y,a=new _y){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ug,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),u4.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),u4.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(u4)}intersectsSprite(e){return u4.center.set(0,0,0),u4.radius=.7071067811865476+d4.distanceTo(e.center),u4.applyMatrix4(e.matrixWorld),this.intersectsSphere(u4)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(f4.x=r.normal.x>0?e.max.x:e.min.x,f4.y=r.normal.y>0?e.max.y:e.min.y,f4.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(f4)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},m4=new t1,h4=class e{constructor(){this.coordinateSystem=ug,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];m4.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new p4),n[e].setFromProjectionMatrix(m4,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new p4),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},g4=class extends yy{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_4=new t1,v4=new p2,y4=new Ev,b4=new G,x4=class extends r0{constructor(e=new ly,t=new g4){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),y4.copy(n.boundingSphere),y4.applyMatrix4(r),y4.radius+=i,e.ray.intersectsSphere(y4)===!1)return;_4.copy(r).invert(),v4.copy(e.ray).applyMatrix4(_4);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);b4.fromBufferAttribute(l,n),S4(b4,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)b4.fromBufferAttribute(l,a),S4(b4,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function S4(e,t,n,r,i,a,o){let s=v4.distanceSqToPoint(e);if(s<n){let n=new G;v4.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var C4=class extends S_{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},w4=class extends S_{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},T4=class extends S_{constructor(e,t,n=Sp,r,i,a,o=dp,s=dp,c,l=om,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new v_(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},E4=class extends T4{constructor(e,t=Sp,n=301,r,i,a=dp,o=dp,s,c=om){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},e3=class extends S_{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},t3=class e extends ly{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Sv(c,3)),this.setAttribute(`normal`,new Sv(l,3)),this.setAttribute(`uv`,new Sv(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},n3=class e extends ly{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Sv(a,3)),this.setAttribute(`normal`,new Sv(o,3)),this.setAttribute(`uv`,new Sv(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},r3=class e extends ly{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Sv(u,3)),this.setAttribute(`normal`,new Sv(d,3)),this.setAttribute(`uv`,new Sv(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},i3=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new W:new G);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new t1;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Eg(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Eg(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},a3=class extends i3{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},o3=class extends a3{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function s3(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var c3=new G,l3=new G,u3=new s3,d3=new s3,f3=new s3,p3=class extends i3{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(l3.subVectors(r[0],r[1]).add(r[0]),c=l3);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(c3.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=c3),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),u3.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),d3.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),f3.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(u3.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),d3.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),f3.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(u3.calc(s),d3.calc(s),f3.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function m3(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function h3(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function g3(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var _3=class extends i3{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(g3(e,r.x,i.x,a.x,o.x),g3(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},v3=class extends i3{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(g3(e,r.x,i.x,a.x,o.x),g3(e,r.y,i.y,a.y,o.y),g3(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},y3=class extends i3{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},b3=class extends i3{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},x3=class extends i3{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(h3(e,r.x,i.x,a.x),h3(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},S3=class extends i3{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(h3(e,r.x,i.x,a.x),h3(e,r.y,i.y,a.y),h3(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},C3=class extends i3{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(m3(o,s.x,c.x,l.x,u.x),m3(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},w3=Object.freeze({__proto__:null,ArcCurve:o3,CatmullRomCurve3:p3,CubicBezierCurve:_3,CubicBezierCurve3:v3,EllipseCurve:a3,LineCurve:y3,LineCurve3:b3,QuadraticBezierCurve:x3,QuadraticBezierCurve3:S3,SplineCurve:C3}),T3=class extends i3{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new w3[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new w3[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},E3=class extends T3{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new y3(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new x3(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new _3(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new C3([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new a3(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},e6=class extends E3{constructor(e){super(e),this.uuid=Tg(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new E3().fromJSON(n))}return this}};function t6(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=n6(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=l6(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return i6(a,o,n,s,c,l,0),o}function n6(e,t,n,r,i){let a;if(i===ob(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=rb(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=rb(i/r|0,e[i],e[i+1],a);return a&&S6(a,a.next)&&(ib(a),a=a.next),a}function r6(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(S6(n,n.next)||x6(n.prev,n,n.next)===0)){if(ib(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function i6(e,t,n,r,i,a,o){if(!e)return;!o&&a&&m6(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?o6(e,r,i,a):a6(e))t.push(c.i,e.i,l.i),ib(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=s6(r6(e),t),i6(e,t,n,r,i,a,2)):o===2&&c6(e,t,n,r,i,a):i6(r6(e),t,n,r,i,a,1);break}}}function a6(e){let t=e.prev,n=e,r=e.next;if(x6(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&y6(i,s,a,c,o,l,m.x,m.y)&&x6(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function o6(e,t,n,r){let i=e.prev,a=e,o=e.next;if(x6(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=g6(p,m,t,n,r),v=g6(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&y6(s,u,c,d,l,f,y.x,y.y)&&x6(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&y6(s,u,c,d,l,f,b.x,b.y)&&x6(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&y6(s,u,c,d,l,f,y.x,y.y)&&x6(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&y6(s,u,c,d,l,f,b.x,b.y)&&x6(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function s6(e,t){let n=e;do{let r=n.prev,i=n.next.next;!S6(r,i)&&C6(r,n,n.next,i)&&eb(r,i)&&eb(i,r)&&(t.push(r.i,n.i,i.i),ib(n),ib(n.next),n=e=i),n=n.next}while(n!==e);return r6(n)}function c6(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&b6(o,e)){let s=nb(o,e);o=r6(o,o.next),s=r6(s,s.next),i6(o,t,n,r,i,a,0),i6(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function l6(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=n6(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(_6(o))}i.sort(u6);for(let e=0;e<i.length;e++)n=d6(i[e],n);return n}function u6(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function d6(e,t){let n=f6(e,t);if(!n)return t;let r=nb(n,e);return r6(r,r.next),r6(n,n.next)}function f6(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(S6(e,n))return n;do{if(S6(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&v6(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);eb(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&p6(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function p6(e,t){return x6(e.prev,e,t.prev)<0&&x6(t.next,e,e.next)<0}function m6(e,t,n,r){let i=e;do i.z===0&&(i.z=g6(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,h6(i)}function h6(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function g6(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function _6(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function v6(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function y6(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&v6(e,t,n,r,i,a,o,s)}function b6(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!E6(e,t)&&(eb(e,t)&&eb(t,e)&&tb(e,t)&&(x6(e.prev,e,t.prev)||x6(e,t.prev,t))||S6(e,t)&&x6(e.prev,e,e.next)>0&&x6(t.prev,t,t.next)>0)}function x6(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function S6(e,t){return e.x===t.x&&e.y===t.y}function C6(e,t,n,r){let i=T6(x6(e,t,n)),a=T6(x6(e,t,r)),o=T6(x6(n,r,e)),s=T6(x6(n,r,t));return!!(i!==a&&o!==s||i===0&&w6(e,n,t)||a===0&&w6(e,r,t)||o===0&&w6(n,e,r)||s===0&&w6(n,t,r))}function w6(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function T6(e){return e>0?1:e<0?-1:0}function E6(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&C6(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function eb(e,t){return x6(e.prev,e,e.next)<0?x6(e,t,e.next)>=0&&x6(e,e.prev,t)>=0:x6(e,t,e.prev)<0||x6(e,e.next,t)<0}function tb(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function nb(e,t){let n=ab(e.i,e.x,e.y),r=ab(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function rb(e,t,n,r){let i=ab(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ib(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ab(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ob(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var sb=class{static triangulate(e,t,n=2){return t6(e,t,n)}},cb=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];lb(e),ub(n,e);let a=e.length;t.forEach(lb);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ub(n,t[e]);let o=sb.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function lb(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ub(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var db=class e extends ly{constructor(e=new e6([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Sv(r,3)),this.setAttribute(`uv`,new Sv(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?fb:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new G,b=new G,x=new G}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;cb.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];cb.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||U(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new W(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new W(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=cb.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=cb.triangulateShape(e,t)}let te=ee.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=ee[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=ee[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=ee[e];ae(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=ee[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;re(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);F(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){I(e),I(t),I(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);L(o[0]),L(o[1]),L(o[2])}function F(e,t,i,a){I(e),I(t),I(a),I(t),I(i),I(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);L(s[0]),L(s[1]),L(s[3]),L(s[1]),L(s[2]),L(s[3])}function I(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function L(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return pb(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new w3[i.type]().fromJSON(i)),new e(r,t.options)}},fb={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new W(a,o),new W(s,c),new W(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new W(o,1-c),new W(l,1-d),new W(f,1-m),new W(h,1-_)]:[new W(s,1-c),new W(u,1-d),new W(p,1-m),new W(g,1-_)]}};function pb(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var mb=class e extends ly{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Sv(p,3)),this.setAttribute(`normal`,new Sv(m,3)),this.setAttribute(`uv`,new Sv(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hb=class e extends ly{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Sv(p,3)),this.setAttribute(`normal`,new Sv(m,3)),this.setAttribute(`uv`,new Sv(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function gb(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(vb(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(vb(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function _b(e){let t={};for(let n=0;n<e.length;n++){let r=gb(e[n]);for(let e in r)t[e]=r[e]}return t}function vb(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function yb(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function bb(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:f_.workingColorSpace}var xb={clone:gb,merge:_b},Sb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wb=class extends yy{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sb,this.fragmentShader=Cb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gb(e.uniforms),this.uniformsGroups=yb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new C_().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new t1().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tb=class extends wb{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Eb=class extends yy{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new d1,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},e8=class extends yy{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},t8=class extends yy{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function n8(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function r8(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var i8=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},a8=class extends i8{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case eg:i=e,o=2*t-n;break;case tg:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case eg:a=e,s=2*n-t;break;case tg:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},o8=class extends i8{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},s8=class extends i8{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},c8=class extends i8{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=d8(n,t,g,y,r);i[p]=l8(x,o,_,b,m)}return i}};function l8(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function u8(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function d8(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=l8(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=u8(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var f8=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=n8(t,this.TimeBufferType),this.values=n8(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:n8(e.times,Array),values:n8(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),r8(e.settings)&&(n.settings={inTangents:n8(e.settings.inTangents,Array),outTangents:n8(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new s8(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new o8(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new a8(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new c8(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Sh:t=this.InterpolantFactoryMethodDiscrete;break;case Ch:t=this.InterpolantFactoryMethodLinear;break;case wh:t=this.InterpolantFactoryMethodSmooth;break;case Th:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sh;case this.InterpolantFactoryMethodLinear:return Ch;case this.InterpolantFactoryMethodSmooth:return wh;case this.InterpolantFactoryMethodBezier:return Th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;r8(this.settings)&&(p8(this.settings.inTangents,e),p8(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;r8(this.settings)&&(m8(this.settings.inTangents,e),m8(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&fg(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===wh,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,r8(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function p8(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function m8(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}f8.prototype.ValueTypeName=``,f8.prototype.TimeBufferType=Float32Array,f8.prototype.ValueBufferType=Float32Array,f8.prototype.DefaultInterpolation=Ch;var h8=class extends f8{constructor(e,t,n){super(e,t,n)}};h8.prototype.ValueTypeName=`bool`,h8.prototype.ValueBufferType=Array,h8.prototype.DefaultInterpolation=Sh,h8.prototype.InterpolantFactoryMethodLinear=void 0,h8.prototype.InterpolantFactoryMethodSmooth=void 0;var g8=class extends f8{constructor(e,t,n,r){super(e,t,n,r)}};g8.prototype.ValueTypeName=`color`;var _8=class extends f8{constructor(e,t,n,r){super(e,t,n,r)}};_8.prototype.ValueTypeName=`number`;var v8=class extends i8{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)o_.slerpFlat(i,0,a,c-o,a,c,s);return i}},y8=class extends f8{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new v8(this.times,this.values,this.getValueSize(),e)}};y8.prototype.ValueTypeName=`quaternion`,y8.prototype.InterpolantFactoryMethodSmooth=void 0;var b8=class extends f8{constructor(e,t,n){super(e,t,n)}};b8.prototype.ValueTypeName=`string`,b8.prototype.ValueBufferType=Array,b8.prototype.DefaultInterpolation=Sh,b8.prototype.InterpolantFactoryMethodLinear=void 0,b8.prototype.InterpolantFactoryMethodSmooth=void 0;var x8=class extends f8{constructor(e,t,n,r){super(e,t,n,r)}};x8.prototype.ValueTypeName=`vector`;var S8=class extends r0{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},C8=class extends S8{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(r0.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},w8=new t1,T8=new G,E8=new G,ex=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=_p,this.map=null,this.mapPass=null,this.matrix=new t1,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new p4,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new C_(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;T8.setFromMatrixPosition(e.matrixWorld),t.position.copy(T8),E8.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(E8),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){w8.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(w8,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(w8)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tx=new G,nx=new o_,rx=new G,ix=class extends r0{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new t1,this.projectionMatrix=new t1,this.projectionMatrixInverse=new t1,this.coordinateSystem=ug,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tx,nx,rx),rx.x===1&&rx.y===1&&rx.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tx,nx,rx.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(tx,nx,rx),rx.x===1&&rx.y===1&&rx.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tx,nx,rx.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ax=new G,ox=new W,sx=new W,cx=class extends ix{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wg*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cg*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wg*2*Math.atan(Math.tan(Cg*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ax.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ax.x,ax.y).multiplyScalar(-e/ax.z),ax.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ax.x,ax.y).multiplyScalar(-e/ax.z)}getViewSize(e,t){return this.getViewBounds(e,ox,sx),t.subVectors(sx,ox)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cg*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lx=class extends ix{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ux=class extends ex{constructor(){super(new lx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dx=class extends S8{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(r0.DEFAULT_UP),this.updateMatrix(),this.target=new r0,this.shadow=new ux}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},fx=class extends ly{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},px=-90,mx=1,hx=class extends r0{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cx(px,mx,e,t);r.layers=this.layers,this.add(r);let i=new cx(px,mx,e,t);i.layers=this.layers,this.add(i);let a=new cx(px,mx,e,t);a.layers=this.layers,this.add(a);let o=new cx(px,mx,e,t);o.layers=this.layers,this.add(o);let s=new cx(px,mx,e,t);s.layers=this.layers,this.add(s);let c=new cx(px,mx,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gx=class extends cx{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},_x=RegExp(`[\\[\\]\\.:\\/]`,`g`),vx=`[^\\[\\]\\.:\\/]`,yx=`((?:WC+[\\/:])*)`.replace(`WC`,vx),bx=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,vx),xx=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,vx),Sx=RegExp(`^`+yx+`([^\\[\\]:\\/]+)?`+bx+xx+`$`),Cx=[`material`,`materials`,`bones`,`map`],wx=[`__proto__`,`constructor`,`prototype`],Tx=class{constructor(e,t,n){let r=n||Ex.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ex=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(_x,``)}static parseTrackName(e){let t=Sx.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Cx.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(wx.includes(r)||wx.includes(n.objectIndex)||wx.includes(i)||wx.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ex.Composite=Tx,Ex.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ex.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ex.prototype.GetterByBindingType=[Ex.prototype._getValue_direct,Ex.prototype._getValue_array,Ex.prototype._getValue_arrayElement,Ex.prototype._getValue_toArray],Ex.prototype.SetterByBindingTypeAndVersioning=[[Ex.prototype._setValue_direct,Ex.prototype._setValue_direct_setNeedsUpdate,Ex.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ex.prototype._setValue_array,Ex.prototype._setValue_array_setNeedsUpdate,Ex.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ex.prototype._setValue_arrayElement,Ex.prototype._setValue_arrayElement_setNeedsUpdate,Ex.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ex.prototype._setValue_fromArray,Ex.prototype._setValue_fromArray_setNeedsUpdate,Ex.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function e5(e,t,n,r){let i=t5(r);switch(n){case rm:return e*t;case cm:case lm:return e*t/i.components*i.byteLength;case um:case dm:return e*t*2/i.components*i.byteLength;case im:return e*t*3/i.components*i.byteLength;case am:case fm:return e*t*4/i.components*i.byteLength;case pm:case mm:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case hm:case gm:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vm:case bm:return Math.max(e,16)*Math.max(t,8)/4;case _m:case ym:return Math.max(e,8)*Math.max(t,8)/2;case xm:case Sm:case wm:case Tm:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Cm:case Em:case eh:case th:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case rh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ih:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ah:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case oh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case sh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ch:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case lh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case uh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case dh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case fh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ph:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case mh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case hh:case gh:case _h:return Math.ceil(e/4)*Math.ceil(t/4)*16;case vh:case yh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case bh:case xh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function t5(e){switch(e){case _p:case vp:return{byteLength:1,components:1};case bp:case yp:case wp:return{byteLength:2,components:1};case Tp:case Ep:return{byteLength:2,components:4};case Sp:case xp:case Cp:return{byteLength:4,components:1};case tm:case nm:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function n5(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function r5(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},i5=class extends T_{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new C4(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new t3(5,5,5),i=new wb({name:`CubemapFromEquirect`,uniforms:gb(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new a4(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=mp),new hx(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},a5=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hx(1,10,null),this._boxMesh=new a4(new t3(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=l5(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=c5(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l5(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=c5(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function o5(e,t,n){return new i5(e,{minFilter:gp,generateMipmaps:t,type:wp,colorSpace:ig,depthBuffer:n})}function s5(e,t,n){return new wb({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function c5(e){return s5(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function l5(e){return s5(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var u5=256,d5=256,f5=512,p5=class{constructor(e){this._cubeMapGenerator=new a5(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(n_(6/i),16),u5),o=Math.min(2*a,d5),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=o5(a,!1,!1),n.texture.minFilter=mp);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=m5());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(n_(n),d5),f5);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=o5(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function m5(){return s5(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Y={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},h5={basic:{uniforms:_b([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:_b([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:_b([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:_b([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:_b([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:_b([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:_b([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:_b([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:_b([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:_b([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:_b([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:_b([Y.common,Y.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:_b([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};h5.physical={uniforms:_b([h5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var g5={r:0,b:0,g:0},_5=new t1,v5=new K;v5.set(-1,0,0,0,1,0,0,0,1);function y5(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new p5(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(g5,bb(e)),n.buffers.color.setClear(g5.r,g5.g,g5.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new a4(new t3(1,1,1),new wb({name:`BackgroundCubeMaterial`,uniforms:gb(h5.backgroundCube.uniforms),vertexShader:h5.backgroundCube.vertexShader,fragmentShader:h5.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_5.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(v5),l.material.toneMapped=f_.getTransfer(i.colorSpace)!==og,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new a4(new mb(2,2),new wb({name:`BackgroundMaterial`,uniforms:gb(h5.background.uniforms),vertexShader:h5.background.vertexShader,fragmentShader:h5.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=f_.getTransfer(i.colorSpace)!==og,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function b5(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function x5(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function S5(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function C5(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _y,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var w5=256,T5=3,E5=20,e7=256,t7=16,n7=3,r7=new G,i7=new q,a7=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new a5(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=r7}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(i7));let h=new hx(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(w5,n_(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?w5:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=o5(e,!1,!1),n=Math.log2(e)-T5;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=o5(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=o7(),this._integrationMaterial=s7());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/t7);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-n7)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(e7*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=c7());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function o7(){return s5(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${e7}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function s7(){return s5(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:t7}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function c7(){return s5(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E5}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function l7(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new i5(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new a7(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new a7(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function u7(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&vg(`WebGLRenderer: `+e+` extension not supported.`),t}}}function d7(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?xv:bv)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function f7(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function p7(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function m7(e,t,n){let r=new WeakMap,i=new C_;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new E_(h,p,m,u);g.type=Cp,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function h7(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var g7={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function _7(e,t,n,r,i,a){let o=new T_(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ly;u.setAttribute(`position`,new Sv([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Sv([0,2,0,0,2,0],2));let d=new Tb({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new a4(u,d),p=new lx(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new T_(t,n,{type:wp,depthBuffer:!1,stencilBuffer:!1}),c=new T_(t,n,{type:wp,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new T4(t,n),a===!0&&(l.format=sm,l.type=em)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},f_.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=g7[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var v7=new S_,y7=new T4(1,1),b7=new E4(1),x7=new E_,S7=new e1,C7=new C4,w7=[],T7=[],E7=new Float32Array(16),e9=new Float32Array(9),t9=new Float32Array(4);function n9(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=w7[i];if(a===void 0&&(a=new Float32Array(i),w7[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function r9(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function i9(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function a9(e,t){let n=T7[t];n===void 0&&(n=new Int32Array(t),T7[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function o9(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function s9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(r9(n,t))return;e.uniform2fv(this.addr,t),i9(n,t)}}function c9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(r9(n,t))return;e.uniform3fv(this.addr,t),i9(n,t)}}function l9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(r9(n,t))return;e.uniform4fv(this.addr,t),i9(n,t)}}function u9(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(r9(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),i9(n,t)}else{if(r9(n,r))return;t9.set(r),e.uniformMatrix2fv(this.addr,!1,t9),i9(n,r)}}function d9(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(r9(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),i9(n,t)}else{if(r9(n,r))return;e9.set(r),e.uniformMatrix3fv(this.addr,!1,e9),i9(n,r)}}function f9(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(r9(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),i9(n,t)}else{if(r9(n,r))return;E7.set(r),e.uniformMatrix4fv(this.addr,!1,E7),i9(n,r)}}function p9(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function m9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(r9(n,t))return;e.uniform2iv(this.addr,t),i9(n,t)}}function h9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(r9(n,t))return;e.uniform3iv(this.addr,t),i9(n,t)}}function g9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(r9(n,t))return;e.uniform4iv(this.addr,t),i9(n,t)}}function _9(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function v9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(r9(n,t))return;e.uniform2uiv(this.addr,t),i9(n,t)}}function y9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(r9(n,t))return;e.uniform3uiv(this.addr,t),i9(n,t)}}function b9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(r9(n,t))return;e.uniform4uiv(this.addr,t),i9(n,t)}}function x9(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function S9(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?x9(y7):v7,n.setTexture2D(t||a,i)}function C9(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||S7,i)}function w9(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?x9(b7):C7,n.setTextureCube(t||a,i)}function T9(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||x7,i)}function E9(e){switch(e){case 5126:return o9;case 35664:return s9;case 35665:return c9;case 35666:return l9;case 35674:return u9;case 35675:return d9;case 35676:return f9;case 5124:case 35670:return p9;case 35667:case 35671:return m9;case 35668:case 35672:return h9;case 35669:case 35673:return g9;case 5125:return _9;case 36294:return v9;case 36295:return y9;case 36296:return b9;case 35678:case 36198:case 36298:case 36306:case 35682:return S9;case 35679:case 36299:case 36307:return C9;case 35680:case 36300:case 36308:case 36293:return w9;case 36289:case 36303:case 36311:case 36292:return T9}}function eS(e,t){e.uniform1fv(this.addr,t)}function tS(e,t){let n=n9(t,this.size,2);e.uniform2fv(this.addr,n)}function nS(e,t){let n=n9(t,this.size,3);e.uniform3fv(this.addr,n)}function rS(e,t){let n=n9(t,this.size,4);e.uniform4fv(this.addr,n)}function iS(e,t){let n=n9(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function aS(e,t){let n=n9(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function oS(e,t){let n=n9(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function sS(e,t){e.uniform1iv(this.addr,t)}function cS(e,t){e.uniform2iv(this.addr,t)}function lS(e,t){e.uniform3iv(this.addr,t)}function uS(e,t){e.uniform4iv(this.addr,t)}function dS(e,t){e.uniform1uiv(this.addr,t)}function fS(e,t){e.uniform2uiv(this.addr,t)}function pS(e,t){e.uniform3uiv(this.addr,t)}function mS(e,t){e.uniform4uiv(this.addr,t)}function hS(e,t,n){let r=this.cache,i=t.length,a=a9(n,i),o;r9(r,a)||(e.uniform1iv(this.addr,a),i9(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?x9(y7):v7;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function gS(e,t,n){let r=this.cache,i=t.length,a=a9(n,i);r9(r,a)||(e.uniform1iv(this.addr,a),i9(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||S7,a[e])}function _S(e,t,n){let r=this.cache,i=t.length,a=a9(n,i),o;r9(r,a)||(e.uniform1iv(this.addr,a),i9(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?x9(b7):C7;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function vS(e,t,n){let r=this.cache,i=t.length,a=a9(n,i);r9(r,a)||(e.uniform1iv(this.addr,a),i9(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||x7,a[e])}function yS(e){switch(e){case 5126:return eS;case 35664:return tS;case 35665:return nS;case 35666:return rS;case 35674:return iS;case 35675:return aS;case 35676:return oS;case 5124:case 35670:return sS;case 35667:case 35671:return cS;case 35668:case 35672:return lS;case 35669:case 35673:return uS;case 5125:return dS;case 36294:return fS;case 36295:return pS;case 36296:return mS;case 35678:case 36198:case 36298:case 36306:case 35682:return hS;case 35679:case 36299:case 36307:return gS;case 35680:case 36300:case 36308:case 36293:return _S;case 36289:case 36303:case 36311:case 36292:return vS}}var bS=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=E9(t.type)}},xS=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yS(t.type)}},SS=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},CS=/(\w+)(\])?(\[|\.)?/g;function wS(e,t){e.seq.push(t),e.map[t.id]=t}function TS(e,t,n){let r=e.name,i=r.length;for(CS.lastIndex=0;;){let a=CS.exec(r),o=CS.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){wS(n,l===void 0?new bS(s,e,t):new xS(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new SS(s),wS(n,e)),n=e}}}var ES=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);TS(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function eC(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var tC=37297,nC=0;function rC(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var iC=new K;function aC(e){f_._getMatrix(iC,f_.workingColorSpace,e);let t=`mat3( ${iC.elements.map(e=>e.toFixed(4))} )`;switch(f_.getTransfer(e)){case ag:return[t,`LinearTransferOETF`];case og:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function oC(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+rC(e.getShaderSource(t),r)}return i}var sC={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},cC=new G;function lC(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function uC(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function dC(e){return e!==``}function fC(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pC(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mC=/^[ \t]*#include +<([\w\d./]+)>/gm;function hC(e){return e.replace(mC,gC)}function gC(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return hC(n)}var _C=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vC(e){return e.replace(_C,yC)}function yC(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function bC(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var xC={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},SC={302:`ENVMAP_MODE_REFRACTION`},CC={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function wC(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return xC[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:SC[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:CC[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(dC).join(`
`),p=lC(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(dC).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(dC).join(`
`)).length>0&&(g+=`
`)):(h=[bC(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(dC).join(`
`),g=[bC(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=sC[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,function(e,t){let n=aC(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(f_.getLuminanceCoefficients(cC),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${cC.x.toFixed(4)}, ${cC.y.toFixed(4)}, ${cC.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(dC).join(`
`)),o=hC(o),o=fC(o,n),o=pC(o,n),s=hC(s),s=fC(s,n),s=pC(s,n),o=vC(o),s=vC(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=eC(i,i.VERTEX_SHADER,v),x=eC(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=oC(i,b,`vertex`),n=oC(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ES(i,m),w=uC(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,tC)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=nC++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var TC=0,EC=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ew(e),t.set(e,n)),n}},ew=class{constructor(e){this.id=TC++,this.code=e,this.usedTimes=0}};function tw(e,t,n,r,i,a){let o=new f1,s=new EC,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=h5[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,L=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,R=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,z=ue&&!!i.diffuseRoughnessMap,be=pe&&!!i.iridescenceMap,xe=pe&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,B=me&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,V=!!i.specularColorMap,we=!!i.specularIntensityMap,Te=he&&!!i.transmissionMap,Ee=he&&!!i.thicknessMap,et=!!i.gradientMap,tt=!!i.alphaMap,nt=i.alphaTest>0,rt=!!i.alphaHash,it=!!i.extensions,at=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(at=e.toneMapping);let ot=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,st={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:f_.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?ot.length-1:null,envMapSize:re?ot[0].width:null,aoMap:ie,lightMap:ae,bumpMap:F,normalMap:I,displacementMap:L,emissiveMap:oe,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:R,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:z,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:B,specularMap:Ce,specularColorMap:V,specularIntensityMap:we,transmission:he,transmissionMap:Te,thicknessMap:Ee,gradientMap:et,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:tt,alphaTest:nt,alphaHash:rt,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:F&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:L&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:R&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:z&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:B&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:V&&p(i.specularColorMap.channel),specularIntensityMapUv:we&&p(i.specularIntensityMap.channel),transmissionMapUv:Te&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:tt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||tt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:at,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&f_.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&f_.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:it&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(it&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=h5[t];n=xb.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new wC(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function nw(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function rw(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function iw(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function aw(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||rw),r.length>1&&r.sort(t||iw),i.length>1&&i.sort(t||iw)}}}function ow(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new aw,e.set(t,[i])):n>=r.length?(i=new aw,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function sw(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new q};break;case`SpotLight`:n={position:new G,direction:new G,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function cw(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var lw=0;function uw(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function dw(e){let t=new sw,n=cw(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new t1,o=new t1;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(uw);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=lw++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function fw(e){let t=new dw(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function pw(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new fw(e),t.set(n,[a])):r>=i.length?(a=new fw(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var mw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gw=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],_w=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],vw=new t1,yw=new G,bw=new G;function xw(e,t,n){let r=new p4,i=new W,a=new W,o=new C_,s=new e8,c=new t8,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new wb({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:mw,fragmentShader:hw}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ly;m.setAttribute(`position`,new yv(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new a4(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new T_(i.x,i.y,{format:um,type:wp,minFilter:mp,magFilter:mp,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new T4(i.x,i.y,Cp),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=om,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=dp,d.map.depthTexture.magFilter=dp}else l.isPointLight?(d.map=new i5(i.x),d.map.depthTexture=new E4(i.x,Sp)):(d.map=new T_(i.x,i.y),d.map.depthTexture=new T4(i.x,i.y,Sp)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=om,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=mp,d.map.depthTexture.magFilter=mp):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=dp,d.map.depthTexture.magFilter=dp);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),yw.setFromMatrixPosition(l.matrixWorld),e.position.copy(yw),bw.copy(e.position),bw.add(gw[t]),e.up.copy(_w[t]),e.lookAt(bw),e.updateMatrixWorld(),n.makeTranslation(-yw.x,-yw.y,-yw.z),vw.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(vw,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new T_(i.x,i.y,{format:um,type:wp}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Sw(e,t){let n=new function(){let t=!1,n=new C_,r=null,i=new C_(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=bg[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new C_().fromArray(ee),re=new C_().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),R(!1),ce(1),F(e.CULL_FACE),se(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(L[n],L[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function R(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?I(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),R(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:R,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?F(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Cw(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):pg(`canvas`)}function v(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ag:f_.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ee(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function te(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?R(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[cp]:e.REPEAT,[lp]:e.CLAMP_TO_EDGE,[up]:e.MIRRORED_REPEAT},ie={[dp]:e.NEAREST,[fp]:e.NEAREST_MIPMAP_NEAREST,[pp]:e.NEAREST_MIPMAP_LINEAR,[mp]:e.LINEAR,[hp]:e.LINEAR_MIPMAP_NEAREST,[gp]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function F(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&vg(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=dp,s=s!==1003&&s!==1006&&a.mipmaps.length>0?fp:dp),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function I(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ee(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function L(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=L(n.start,r.width,4),c=L(t.start,r.width,4);n.start<=i+1&&a===c&&L(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=I(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=f_.getPrimaries(f_.workingColorSpace),r=o.colorSpace===``?null:f_.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=he(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);F(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===sm,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&oe(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=e5(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=e5(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ge(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function R(t,o,s){if(o.image.length!==6)return;let c=I(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=f_.getPrimaries(f_.workingColorSpace),r=o.colorSpace===``?null:f_.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=he(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(F(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===sm,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ne(i.depthTexture,0):te(i.depthTexture,0);let u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(f_.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=te,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ne,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),F(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),F(c,a),ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),F(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function ww(e,t){return{convert:function(n,r=``){let i,a=f_.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Tw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ew=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,eT=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new e3(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wb({vertexShader:Tw,fragmentShader:Ew,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new a4(new mb(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tT=class extends xg{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new eT,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new cx;T.viewport=new C_;let E=new cx;E.viewport=new C_;let D=[T,E],O=new gx,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new o0,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new o0,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new o0,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?sm:om,a=_.stencil?em:Sp);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new T_(d.textureWidth,d.textureHeight,{format:am,type:_p,depthTexture:new T4(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new T_(f.framebufferWidth,f.framebufferHeight,{format:am,type:_p,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,O,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=wg*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new n5;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new cx,o.layers.enable(n),o.viewport=new C_,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new e3,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},nT=new t1,rT=new K;rT.set(-1,0,0,0,1,0,0,0,1);function iT(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(nT.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(rT),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,bb(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function aT(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var oT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sT=null;function cT(){return sT===null&&(sT=new c4(oT,16,16,um,wp),sT.name=`DFG_LUT`,sT.minFilter=mp,sT.magFilter=mp,sT.wrapS=lp,sT.wrapT=lp,sT.generateMipmaps=!1,sT.needsUpdate=!0),sT}var lT=class{constructor(e={}){let{canvas:t=mg(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_p}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([fm,dm,lm]),g=new Set([_p,Sp,bp,em,Tp,Ep]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=rg;let j=0,M=0,N=null,P=-1,ee=null,te=new C_,ne=new C_,re=null,ie=new q(0),ae=0,F=t.width,I=t.height,L=1,oe=null,se=null,R=new C_(0,0,F,I),ce=new C_(0,0,F,I),le=!1,ue=new p4,de=new h4,fe=!1,pe=!1,me=new t1,he=new G,ge=new C_,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ye(){return N===null?L:1}let z=n;function be(e,n){return t.getContext(e,n)}let xe,Se,B,Ce,V,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,_t,!1),t.addEventListener(`webglcontextrestored`,vt,!1),t.addEventListener(`webglcontextcreationerror`,yt,!1),z===null){let t=`webgl2`;if((z=be(t,e))===null)throw be(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ht()}catch(e){throw t.removeEventListener(`webglcontextlost`,_t,!1),t.removeEventListener(`webglcontextrestored`,vt,!1),t.removeEventListener(`webglcontextcreationerror`,yt,!1),U(`WebGLRenderer: `+e.message),e}function ht(){xe=new u7(z),xe.init(),ft=new ww(z,xe),Se=new S5(z,xe,e,ft),B=new Sw(z,xe),Se.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),O=z.createFramebuffer(),k=z.createFramebuffer(),A=z.createFramebuffer(),Ce=new p7(z),V=new nw,we=new Cw(z,xe,B,V,Se,ft,Ce),Te=new l7(T),Ee=new r5(z),pt=new b5(z,Ee),et=new d7(z,Ee,Ce,pt),tt=new h7(z,et,Ee,pt,Ce),lt=new m7(z,Se,we),ot=new C5(V),nt=new tw(T,Te,xe,Se,pt,ot),rt=new iT(T,V),it=new ow,at=new pw(xe),ct=new y5(T,Te,B,tt,p,s),st=new xw(T,tt,Se),mt=new aT(z,Ce,Se,B),ut=new x5(z,xe,Ce),dt=new f7(z,xe,Ce),Ce.programs=nt.programs,T.capabilities=Se,T.extensions=xe,T.properties=V,T.renderLists=it,T.shadowMap=st,T.state=B,T.info=Ce}m!==1009&&(w=new _7(m,t.width,t.height,o,r,i));let gt=new tT(T,z);this.xr=gt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&e!==L&&(L=e,this.setSize(F,I,!1))},this.getSize=function(e){return e.set(F,I)},this.setSize=function(e,n,r=!0){gt.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(F=e,I=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(F*L,I*L).floor()},this.setDrawingBufferSize=function(e,n,r){F=e,I=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(R)},this.setViewport=function(e,t,n,r){e.isVector4?R.set(e.x,e.y,e.z,e.w):R.set(e,t,n,r),B.viewport(te.copy(R).multiplyScalar(ye()).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),B.scissor(ne.copy(ce).multiplyScalar(ye()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(e){B.setScissorTest(le=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ct.getClearColor(),r=ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,z.clearBufferuiv(z.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,z.clearBufferiv(z.COLOR,0,v))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,_t,!1),t.removeEventListener(`webglcontextrestored`,vt,!1),t.removeEventListener(`webglcontextcreationerror`,yt,!1),w!==null&&w.dispose(),ct.dispose(),it.dispose(),at.dispose(),we.dispose(),V.dispose(),Te.dispose(),tt.dispose(),et.dispose(),pt.dispose(),mt.dispose(),nt.dispose(),gt.dispose(),gt.removeEventListener(`sessionstart`,Ct),gt.removeEventListener(`sessionend`,wt),Tt.stop()};function _t(e){e.preventDefault(),gg(`WebGLRenderer: Context Lost.`),E=!0}function vt(){gg(`WebGLRenderer: Context Restored.`),E=!1;let e=Ce.autoReset,t=st.enabled,n=st.autoUpdate,r=st.needsUpdate,i=st.type;ht(),Ce.autoReset=e,st.enabled=t,st.autoUpdate=n,st.needsUpdate=r,st.type=i}function yt(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function bt(e){let t=e.target;t.removeEventListener(`dispose`,bt),function(e){(function(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){nt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&nt.releaseShaderCache(e)})(e),V.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=_e);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=un(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=et.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;pt.setup(i,r,s,n,c);let h,g=ut;if(c!==null&&(h=Ee.get(c),(g=dt).setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*ye()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*ye()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(xe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ee.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function xt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),fe===!0&&ot.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,on(e,t,r),e.side=0,e.needsUpdate=!0,on(e,t,r),e.side=2):on(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=at.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),pe=this.localClippingEnabled,(fe=ot.init(this.clippingPlanes,pe))===!0&&ot.setGlobalState(this.clippingPlanes,t),D!==null&&st.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];xt(o,n,t,e),r.add(o)}else xt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}xe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let St=null;function Ct(){Tt.stop()}function wt(){Tt.start()}let Tt=new n5;Tt.setAnimationLoop(function(e){St&&St(e)}),typeof self<`u`&&Tt.setContext(self),this.setAnimationLoop=function(e){St=e,gt.setAnimationLoop(e),e===null?Tt.stop():Tt.start()},gt.addEventListener(`sessionstart`,Ct),gt.addEventListener(`sessionend`,wt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=gt.enabled===!0&&gt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(t),t=gt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=at.get(e,C.length),x.init(t),x.state.textureUnits=we.getTextureUnits(),C.push(x),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?de.setFromArrayCamera(t):ue.setFromProjectionMatrix(me,ug,t.reversedDepth),pe=this.localClippingEnabled,fe=ot.init(this.clippingPlanes,pe),b=it.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Et(e,t,-1/0,T.sortObjects)}Et(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(oe,se),(ve=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1)&&ct.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),fe===!0&&ot.beginShadows();let i=x.state.shadowsArray;if(st.render(i,e,t),fe===!0&&ot.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)tn(n,r,e,i[t]);ve&&ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];en(b,e,n,n.viewport)}}else r.length>0&&tn(n,r,e,t),ve&&ct.render(e),en(b,e,t)}N!==null&&M===0&&(we.updateMultisampleRenderTarget(N),we.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),pt.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],we.setTextureUnits(x.state.textureUnits),fe===!0&&ot.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function Et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ge.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let i=tt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ge.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=tt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ge.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ge.copy(e.boundingSphere.center)),ge.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ge.z,s,t)}}else a.visible&&b.push(e,i,a,n,ge.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Et(i[e],t,n,r)}function en(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),fe===!0&&ot.setGlobalState(T.clippingPlanes,n),r&&B.viewport(te.copy(r)),i.length>0&&nn(i,t,n),a.length>0&&nn(a,t,n),o.length>0&&nn(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function tn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=xe.has(`EXT_color_buffer_half_float`)||xe.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new T_(1,1,{generateMipmaps:!0,type:e?wp:_p,minFilter:gp,samples:Math.max(4,Se.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:f_.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ve&&ct.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),fe===!0&&ot.setGlobalState(T.clippingPlanes,r),nn(e,n,r),we.updateMultisampleRenderTarget(a),we.updateRenderTargetMipmap(a),xe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,rn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(we.updateMultisampleRenderTarget(a),we.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function nn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&rn(o,t,n,s,l,c)}}function rn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function an(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function on(e,t,n){t.isScene!==!0&&(t=_e);let r=V.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=nt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=nt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Te.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,bt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ln(e,s),d}else s.uniforms=nt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=nt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ot.uniform),ln(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=an(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function sn(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=on(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ES.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ln(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function un(e,t,n,r,i){t.isScene!==!0&&(t=_e),we.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:f_.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Te.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),b=x.state.lights;if(fe===!0&&(pe===!0||e!==ee)){let t=e===ee&&r.id===P;ot.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ot.numPlanes||v.numIntersection!==ot.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===an(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?sn(r,t,i,s,h):on(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(B.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(z,`projectionMatrix`,e.projectionMatrix),A.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(z,he.setFromMatrixPosition(e.matrixWorld)),Se.logarithmicDepthBuffer&&A.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(z,`sunShadowMap`,b.state.sunShadowMap,we),b.state.directionalShadowMap.length>0&&A.setValue(z,`directionalShadowMap`,b.state.directionalShadowMap,we),b.state.spotShadowMap.length>0&&A.setValue(z,`spotShadowMap`,b.state.spotShadowMap,we),b.state.pointShadowMap.length>0&&A.setValue(z,`pointShadowMap`,b.state.pointShadowMap,we)),i.isSkinnedMesh){A.setOptional(z,i,`bindMatrix`),A.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(z,`boneTexture`,e.boneTexture,we))}i.isBatchedMesh&&(A.setOptional(z,i,`batchingTexture`),A.setValue(z,`batchingTexture`,i._matricesTexture,we),A.setOptional(z,i,`batchingIdTexture`),A.setValue(z,`batchingIdTexture`,i._indirectTexture,we),A.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(z,`batchingColorTexture`,i._colorsTexture,we));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&lt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=cT()),O){if(A.setValue(z,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&dn(j,k),a&&r.fog===!0&&rt.refreshFogUniforms(j,a),rt.refreshMaterialUniforms(j,r,L,I,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}ES.upload(z,cn(v),j,we)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ES.upload(z,cn(v),j,we),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(z,`center`,i.center),A.setValue(z,`modelViewMatrix`,i.modelViewMatrix),A.setValue(z,`normalMatrix`,i.normalMatrix),A.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];mt.update(n,w),mt.bind(n,w)}}return w}function dn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,B.viewport(te),B.scissor(ne),B.setScissorTest(re),P=-1;return}if(o.__webglFramebuffer===void 0)we.setupRenderTarget(e);else if(o.__hasExternalTextures)we.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);we.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&we.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(R).multiplyScalar(L).round(),ne.copy(ce).multiplyScalar(L).round(),re=le;if(n!==0&&(r=O),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(te),B.scissor(ne),B.setScissorTest(re),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}P=-1};function fn(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Se.textureFormatReadable(e.format),t.__typeReadable=Se.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=fn(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,ft.convert(c),ft.convert(l),a)}finally{B.bindFramebuffer(z.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let f=fn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,ft.convert(u),ft.convert(d),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(z.READ_FRAMEBUFFER,o);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await yg(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(p),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;we.setTexture2D(e,0),B.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ft.convert(t.format),_=ft.convert(t.type),v;t.isData3DTexture?(we.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(we.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(we.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,k),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&we.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?we.setTextureCube(e,0):e.isData3DTexture?we.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?we.setTexture2DArray(e,0):we.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,B.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ug}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=f_._getDrawingBufferColorSpace(e),t.unpackColorSpace=f_._getUnpackColorSpace()}};function uT(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ly;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=dT(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=dT(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function dT(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?Cp:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new yv(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var fT=(e,t=1)=>{let{r:n,g:r,b:i}=new q(e);return[n,r,i,t]},pT=(e,t)=>{let n=e.index?e.toNonIndexed():e;n!==e&&e.dispose();let r=n.getAttribute(`position`),i=new Float32Array(r.count*4);for(let e=0;e<r.count;e+=3){let n=0,a=0,o=0;for(let t=e;t<e+3;t++)n+=r.getX(t)/3,a+=r.getY(t)/3,o+=r.getZ(t)/3;let s=t(n,a,o);for(let t=e;t<e+3;t++)i.set(s,t*4)}return n.setAttribute(`color`,new yv(i,4)),n.deleteAttribute(`uv`),n},mT=(e,t,n,r=[0,0,0])=>{let i=new t3(...e);i.rotateX(r[0]).rotateY(r[1]).rotateZ(r[2]).translate(...t);let a=fT(n);return pT(i,()=>a)},hT=(e,t,n,r)=>{let i=e-r,a=t-r,o=new e6;o.moveTo(-i,-a),o.lineTo(i,-a),o.lineTo(i,a),o.lineTo(-i,a),o.closePath();let s=new db(o,{depth:n-r*2,bevelEnabled:!0,bevelSize:r,bevelThickness:r,bevelSegments:2,curveSegments:1});return s.rotateX(Math.PI/2).translate(0,-r,0),s},gT=(e,t=!1)=>{let n=uT(e,t);if(e.forEach(e=>e.dispose()),!n)throw Error(`geometry`);return n.computeBoundingSphere(),n},X={table:`#1b56ab`,tableDeep:`#123c7d`,line:`#f3f6fa`,floor:`#a92b2d`,floorLine:`#c9565a`,hallFloor:`#0a1226`,hall:`#060b18`,barrier:`#1b3464`,barrierDeep:`#12244a`,barrierRail:`#4c70ad`,steel:`#6b778a`,steelDark:`#2c3442`,netThread:`#0a1220`,rubber:`#ea2a31`,rubberBack:`#1d1f25`,edge:`#c4c9d4`,wood:`#dcb284`,woodDark:`#7d4b30`,ball:`#fffdf6`,ballMark:`#2b63b8`,warmLight:`#fff0da`,frontLight:`#eef2ff`,dust:`#dfeaff`,gold:`#ffcf3f`,ember:`#ff8a2a`,white:`#ffffff`,snake:`#5dff6a`,snakeDark:`#0c8f3c`,confetti:[`#e0373c`,`#2f73d8`,`#ffffff`,`#ffcf3f`]},_T=e=>{let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,t|1);return(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}},vT=(e,t,n)=>{let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);return i&&n(i,e,t),r},yT=(e,t,n,{anisotropy:r=1,repeat:i}={})=>{let a=new w4(vT(e,t,n));return a.colorSpace=rg,a.anisotropy=r,a.wrapS=i?cp:lp,a.wrapT=a.wrapS,i&&a.repeat.set(...i),a},bT=(e,t,n)=>vT(e,e,r=>{let i=_T(n),a=r.createImageData(e,e);for(let e=0;e<a.data.length;e+=4){let n=i()>.5?255:0;a.data[e]=n,a.data[e+1]=n,a.data[e+2]=n,a.data[e+3]=i()*t*255}r.putImageData(a,0,0)}),xT=(e,t,n,r,i)=>{let a=e.createPattern(bT(256,r,i),`repeat`);a&&(e.fillStyle=a,e.fillRect(0,0,t,n))},ST=t=>{let n=1e3,r=Math.round(e.halfWidth*2*n),i=Math.round(e.halfLength*2*n);return yT(r,i,e=>{e.fillStyle=X.table,e.fillRect(0,0,r,i);let t=e.createRadialGradient(r/2,i/2,0,r/2,i/2,i*.62);t.addColorStop(0,`rgba(70,140,230,0.22)`),t.addColorStop(.55,`rgba(40,100,190,0.05)`),t.addColorStop(1,`rgba(6,22,62,0.28)`),e.fillStyle=t,e.fillRect(0,0,r,i),xT(e,r,i,.05,11),e.fillStyle=X.line,e.fillRect(0,0,r,21),e.fillRect(0,i-21,r,21),e.fillRect(0,0,21,i),e.fillRect(r-21,0,21,i),e.fillRect((r-7)/2,0,7,i),e.fillStyle=`rgba(6,16,40,0.85)`,e.fillRect(0,i/2-2,r,4)},{anisotropy:t})},CT=(e,t)=>yT(128,128,(e,t,n)=>{e.clearRect(0,0,t,n),e.fillStyle=`rgba(10,18,32,0.16)`,e.fillRect(0,0,t,n),e.strokeStyle=X.netThread,e.globalAlpha=.86,e.lineWidth=7;let r=t/4;for(let i=0;i<4;i++){let a=(i+.5)*r;e.beginPath(),e.moveTo(a,0),e.lineTo(a,n),e.moveTo(0,a),e.lineTo(t,a),e.stroke()}},{anisotropy:e,repeat:t}),wT=(e,t,n,r,i,a,o)=>{let s=1e4;e.save(),e.shadowColor=o,e.shadowBlur=a,e.shadowOffsetX=s,e.fillStyle=`#000`,e.fillRect(t-s,n,r,i),e.restore()},TT=(t,n)=>{let r=t.halfWidth*2*128,i=t.halfLength*2*128;return yT(r,i,t=>{t.fillStyle=X.floor,t.fillRect(0,0,r,i);let n=_T(5);for(let e=0;e<90;e++){let e=n()*r,a=n()*i,o=(.4+n()*1.2)*128,s=t.createRadialGradient(e,a,0,e,a,o),c=n()>.5?`255,120,110`:`40,0,8`;s.addColorStop(0,`rgba(${c},0.05)`),s.addColorStop(1,`rgba(${c},0)`),t.fillStyle=s,t.fillRect(e-o,a-o,o*2,o*2)}let a=t.createRadialGradient(r/2,i/2,204.8,r/2,i/2,947.2);a.addColorStop(0,`rgba(60,4,14,0)`),a.addColorStop(1,`rgba(38,2,12,0.72)`),t.fillStyle=a,t.fillRect(0,0,r,i),xT(t,r,i,.032,23),t.strokeStyle=X.floorLine,t.globalAlpha=.55,t.lineWidth=6.4;let o=79.36;t.strokeRect(o,o,r-o*2,i-o*2),t.globalAlpha=1;let s=e.halfWidth*2*128,c=e.halfLength*2*128,l=(r-s)/2,u=(i-c)/2;wT(t,l,u,s,c,115.2,`rgba(20,0,8,0.6)`),wT(t,l+20,u+20,s-40,c-40,38.4,`rgba(14,0,6,0.42)`)},{anisotropy:n})},ET=(e,t,n,r,i,a)=>{let o=e.createRadialGradient(t,n,0,t,n,r);o.addColorStop(0,`rgba(${i},${a})`),o.addColorStop(.5,`rgba(${i},${a*.72})`),o.addColorStop(1,`rgba(${i},0)`),e.fillStyle=o,e.fillRect(t-r,n-r,r*2,r*2)},eE=()=>yT(2048,384,(e,t,n)=>{let r=_T(77),i=e=>e[Math.floor(r()*e.length)],a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,`#070d1c`),a.addColorStop(1,`#13213f`),e.fillStyle=a,e.fillRect(0,0,t,n);let o=[`74,94,140`,`120,128,150`,`52,74,122`,`98,84,104`,`138,132,128`,`44,60,102`,`84,104,118`],s=[`150,124,112`,`120,96,88`,`168,142,128`,`98,78,74`];for(let a=0;a<9;a++){let c=n*(.09+a/8*.85),l=n*.034;e.fillStyle=`rgba(5,9,20,0.55)`,e.fillRect(0,c-l*1.7,t,l*.9);for(let n=r()*l;n<t;n+=l*(1.7+r()*.8)){if(r()<.15)continue;let t=r()*l*.5,a=.34+r()*.26;ET(e,n,c+l*1.1-t,l*1.35,i(o),a),ET(e,n,c-l*.35-t,l*.8,i(s),a+.12)}}}),tE=()=>yT(128,128,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.12,`rgba(255,255,255,0.72)`),r.addColorStop(.35,`rgba(255,255,255,0.2)`),r.addColorStop(.7,`rgba(255,255,255,0.045)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}),nE=()=>yT(512,256,(e,t,n)=>{e.fillStyle=X.ball,e.fillRect(0,0,t,n),e.fillStyle=X.ballMark,e.fillRect(t*.215,0,t*.038,n),e.fillRect(t*.715,0,t*.038,n),e.fillStyle=X.ember,e.beginPath(),e.arc(t*.48,n/2,n*.07,0,Math.PI*2),e.arc(t*.98,n/2,n*.07,0,Math.PI*2),e.fill()},{anisotropy:4}),rE={halfWidth:3.8,halfLength:6.4},iE={height:.7,length:1.9,thickness:.05},aE=2.1,oE=4.4,sE=()=>{let t=[],{height:n,length:r,thickness:i}=iE,a=e.floor,o=(e,o,s,c)=>{let l=(t,n,r,i)=>{let l=mT(t,[0,r,n*c],i);return l.rotateY(s).translate(e,a,o),l},u=mT([r-.03,n,i],[0,n/2+.02,0],X.barrier);u.deleteAttribute(`color`);let d=u.getAttribute(`position`),f=new Float32Array(d.count*4),p=fT(X.barrierDeep),m=fT(X.barrier);for(let e=0;e<d.count;e++)f.set(d.getY(e)>n/2?m:p,e*4);u.setAttribute(`color`,new yv(f,4)),u.rotateY(s).translate(e,a,o),t.push(u,l([r-.01,.022,i+.012],0,n+.028,X.barrierRail),l([r-.03,.012,.004],i/2+.002,n-.075,X.barrierRail),l([.03,.02,.34],0,.01,X.steelDark))},s=Math.round(rE.halfLength*2/iE.length),c=rE.halfLength*2/s;for(let e=0;e<s;e++){let t=-rE.halfLength+(e+.5)*c;o(-rE.halfWidth,t,Math.PI/2,1),o(rE.halfWidth,t,Math.PI/2,-1)}let l=Math.round(rE.halfWidth*2/iE.length),u=rE.halfWidth*2/l;for(let e=0;e<l;e++){let t=-rE.halfWidth+(e+.5)*u;o(t,-rE.halfLength,0,1),o(t,rE.halfLength,0,-1)}return gT(t)},cE=(t,n,r,i,a)=>{let o=e.floor+.5,s=2.5,c=new ly;c.setAttribute(`position`,new yv(new Float32Array([-t,o,-n,t,o,-n,t,s,-r,-t,s,-r]),3)),c.setAttribute(`uv`,new yv(new Float32Array([0,0,a,0,a,1,0,1]),2));let l=[.62,.64,.72],u=[.26,.29,.38];return c.setAttribute(`color`,new yv(new Float32Array([...l,...l,...u,...u]),3)),c.setIndex([0,1,2,0,2,3]),c.rotateY(i),c},lE=()=>{let e=new r3(17,17,13,40,8,!0);e.translate(0,5,0);let t=e.getAttribute(`position`),n=new Float32Array(t.count*3),r=new q(X.hall),i=new q(`#152a55`),a=new q;for(let e=0;e<t.count;e++){let o=t.getY(e),s=Math.exp(-(((o-1.9)/1.15)**2));a.copy(r).lerp(i,s*.8),n.set([a.r,a.g,a.b],e*3)}return e.setAttribute(`color`,new yv(n,3)),e},uE=()=>{let e=[];for(let t of[-1,1]){e.push(mT([.06,.06,13],[2.5*t,4.5600000000000005,0],`#0a1020`),mT([.06,.06,13],[2.5*t,4.9,0],`#0a1020`));for(let n=0;n<5;n++){let r=mT([.5,.05,1.5],[2.5*t,oE,-5+n*2.5],`#ffffff`);e.push(pT(r,()=>[4.2,3.9,3.4,1]))}}return gT(e)},dE=()=>{let e=_T(9),t=new Float32Array(288),n=new Float32Array(288),r=new q(X.warmLight),i=new q(`#7fa6ff`),a=new q;for(let o=0;o<96;o++){let s=o<44,c=s?o/44*Math.PI*2+.12:e()*Math.PI*2,l=s?15.4:12.6+e()*2.6;t.set([Math.sin(c)*l,s?2.75+o%2*.32:.6+e()*1.8,Math.cos(c)*l],o*3),a.copy(e()>.45?r:i).multiplyScalar(s?.7:.05+e()*.14),n.set([a.r,a.g,a.b],o*3)}let o=new ly;return o.setAttribute(`position`,new yv(t,3)),o.setAttribute(`color`,new yv(n,3)),o},fE=(t,n)=>{let r=new i0,i=[],a=[],o=[],s=(e,t)=>{let n=new a4(e,t);return n.matrixAutoUpdate=!1,a.push(e),i.push(t),r.add(n),n},c=TT(rE,t),l=eE();l.wrapS=cp;let u=tE();o.push(c,l,u);let d=new mb(rE.halfWidth*2,rE.halfLength*2);d.rotateX(-Math.PI/2).translate(0,e.floor,0);let f=s(d,new Eb({map:c,roughness:.5,envMapIntensity:.36}));f.receiveShadow=!0;let p=new mb(40,40);p.rotateX(-Math.PI/2).translate(0,e.floor-.02,0),s(p,new m2({color:X.hallFloor,toneMapped:!1}));let m=s(sE(),new Eb({vertexColors:!0,roughness:.72}));m.receiveShadow=!0,s(gT([cE(11,8.2,13.4,0,1),cE(11,8.2,13.4,Math.PI,1),cE(13,5.8,11,Math.PI/2,1.2),cE(13,5.8,11,-Math.PI/2,1.2)]),new m2({map:l,vertexColors:!0,side:2,toneMapped:!1})),s(lE(),new m2({vertexColors:!0,side:1,toneMapped:!1})),s(uE(),new m2({vertexColors:!0,toneMapped:!1}));let h=new g4({map:u,size:1.5,vertexColors:!0,transparent:!0,depthWrite:!1,blending:2}),g=new x4(dE(),h);g.matrixAutoUpdate=!1,a.push(g.geometry),i.push(h),r.add(g);let _=new C8(`#c9dcff`,`#5d2226`,.5),v=new dx(X.warmLight,aE);v.position.set(1.5,5.6,1.1),v.castShadow=!0,v.shadow.mapSize.set(n,n),v.shadow.camera.left=-2.6,v.shadow.camera.right=2.6,v.shadow.camera.top=2.9,v.shadow.camera.bottom=-2.9,v.shadow.camera.near=2,v.shadow.camera.far=8.5,v.shadow.radius=5,v.shadow.bias=-6e-4,v.shadow.normalBias=.012,v.shadow.intensity=.72;let y=new dx(X.frontLight,.85);return r.add(_,v,v.target,y),{group:r,key:v,lightFrom:e=>{y.position.set(e.x,e.y*.55,e.z)},glow:e=>{v.intensity=aE*(1+e*.2)},dispose:()=>{a.forEach(e=>e.dispose()),i.forEach(e=>e.dispose()),o.forEach(e=>e.dispose()),v.dispose(),_.dispose(),y.dispose()}}},pE=()=>{let e=new f0,t=gT([pT(mT([9,.1,13],[0,-1.6,0],`#5a1a1f`),()=>fT(`#4a1519`)),pT(mT([14,9,18],[0,3,0],`#0b1530`),(e,t)=>fT(t>5?`#0a1024`:`#142550`))]),n=new m2({vertexColors:!0,side:2}),r=[];for(let e of[-1,1])for(let t=0;t<3;t++)r.push(pT(mT([.8,.06,2.6],[2.5*e,4.6,-4+t*4],`#fff`),()=>[15,13.6,11.6,1]));r.push(pT(mT([2.2,.06,4],[0,5.2,0],`#fff`),()=>[6,5.6,5,1]));for(let e of[-1,1])r.push(pT(mT([7,1.3,.1],[0,2.7,8.6*e],`#fff`),()=>[2.3,2.6,3.2,1]));let i=gT(r),a=new m2({vertexColors:!0});return e.add(new a4(t,n),new a4(i,a)),{scene:e,dispose:()=>{[t,i].forEach(e=>e.dispose()),[n,a].forEach(e=>e.dispose())}}},mE=.72,hE=()=>{let t=_T(42),n=[new Ct(0,2),new Ct(1,2)],r=0,i=null,a=null,o=0,s=(e,r,s)=>{let c={x:(t()*2-1)*.62,y:.55},l=.12+t()*.5;i=se(V({by:e,at:r,p:s,dir:c,power:l,timing:0,help:1,pace:mE})),a=pe(i,1),o=0,n[e].swing(r,c,l,s,St(s,e),!1)};return{reset:()=>{i=null,a=null},frame:(t,c)=>{r+=t*1e3,!i||!a?s(0,r,{x:.15,y:.24,z:e.halfLength+.2}):r>=a.ideal&&(c(`hit`,a.p,i.launch.power*.6),s(T(i.launch.by),a.ideal,a.p));let{launch:l,contacts:u}=i,d=u.filter(e=>e.after<=R(i,r));return d.length>o&&(c(`table`,d[o].p,l.power),o=d.length),{now:r,ball:{...de(i,r),power:l.power},bats:n.map(e=>{let t=e.side!==l.by;return e.update(r,{flight:t?i:null,window:t?a:null,serveAt:null,turn:!0})}),ring:null,landing:null}}}},gE=.035,_E=6.2,vE=60,yE=128,bE={memory:.62,wave:17,crawl:7,width:1.2,swing:1.9,fade:.3},xE=24,SE=3.2,CE=`
varying vec2 vAt;
void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,wE=`
uniform float uStrength;
uniform float uCore;
varying vec2 vAt;
void main() {
    float away = length(vAt);
    float alpha = uStrength * (1.0 - smoothstep(uCore, 1.0, away));
    gl_FragColor = vec4(0.004, 0.008, 0.03, alpha);
}`,TE=`
varying vec2 vAt;
void main() {
    float away = length(vAt);
    float alpha = 0.42 * (1.0 - smoothstep(0.55, 1.0, away));
    gl_FragColor = vec4(0.01, 0.02, 0.06, alpha);
}`,EE=`
attribute vec4 aLook;
varying vec4 vLook;
varying float vAcross;
void main() {
    vLook = aLook;
    vAcross = uv.x;
    gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}`,eD=`
varying vec4 vLook;
varying float vAcross;
void main() {
    float across = abs(vAcross * 2.0 - 1.0);
    float body = 1.0 - smoothstep(0.35, 1.0, across);
    float alpha = vLook.a * body;
    gl_FragColor = vec4(vLook.rgb, alpha * 0.55);
    #include <colorspace_fragment>
    gl_FragColor.rgb *= alpha;
}`,tD=(e,t,n=!1)=>new wb({vertexShader:e,fragmentShader:t,uniforms:{uStrength:{value:1},uCore:{value:.2}},transparent:!0,depthWrite:!1,blending:1,premultipliedAlpha:n,side:2}),nD=t=>{let n=new i0,r=nE(),i=new Eb({map:r,roughness:.38,emissive:X.white,emissiveMap:r,emissiveIntensity:.34,envMapIntensity:.8}),a=new a4(new hb(1,28,18),i),o=new n3(1,40),s=new a4(o,tD(CE,TE));s.renderOrder=2;let c=tD(CE,wE),l=new a4(o,c);l.rotation.x=-Math.PI/2,l.renderOrder=1;let u=new Float32Array(360),d=new Float32Array(480),f=new Float32Array(240),p=[];for(let e=0;e<vE;e++)if(f[e*4+2]=1,e>0){let t=e*2;p.push(t-2,t-1,t,t-1,t+1,t)}let m=new ly,h=new yv(u,3).setUsage(lg),g=new yv(d,4).setUsage(lg);m.setAttribute(`position`,h),m.setAttribute(`aLook`,g),m.setAttribute(`uv`,new yv(f,2)),m.setIndex(p);let _=new a4(m,tD(EE,eD,!0));_.frustumCulled=!1,n.add(l,s,_,a),n.visible=!1;let x=Array.from({length:yE},()=>({at:0,gone:0,p:new G})),S=0,C=0,w=0,T=0,E=new G,D=new G,O=new G,k=new G,A=new G,j=new G,M=new G,N=new o_,P=new q(X.white),ee=new q(X.gold),te=new q(X.ember),ne=new q,re=new q,ie=new q(X.snake),ae=new q(X.snakeDark),F=0,I=0,L=()=>{S=(S+1)%yE,x[S].at=w,x[S].p.copy(E),x[S].gone=I,C=Math.min(C+1,yE)},oe=(e,t)=>{let n=w-e;for(let e=0;e<C-1;e++){let r=x[(S-e+yE)%yE],i=x[(S-e-1+yE)%yE];if(i.at<=n){let e=(n-i.at)/Math.max(r.at-i.at,1e-6);return t.copy(i.p).lerp(r.p,e),y(i.gone,r.gone,e)}}let r=x[(S-C+1+yE)%yE];return t.copy(r.p),r.gone},se=(e,n,r)=>{let i=v(e,0,1.5),a=y(.13+i*.15,bE.memory,F),o=y(.34+Math.min(i,1)*.36,1,F);ne.copy(P).lerp(ee,b((i-.35)/.5)).lerp(te,b((i-.8)/.55)),O.copy(E);for(let e=0;e<vE;e++){let i=e/59,s=oe(i*a,D);e===0?(oe(a/vE,O),k.subVectors(D,O)):k.subVectors(O,D),A.subVectors(r.position,D),j.crossVectors(k,A);let c=j.length(),l=y(.94,.12,i),f=bE.width*y(.8,.35,i),p=c>1e-7?n*y(l,f,F)/c:0,m=s*bE.wave-(t?0:w*bE.crawl),h=t?.6:1,g=c>1e-7?Math.sin(m)*n*bE.swing*h*b(i*5)*F/c:0;re.copy(ie).lerp(ae,b(Math.sin(s*34)*1.5+.5)),re.lerpColors(ne,re,F);for(let t=0;t<2;t++){let n=g+(t===0?-p:p),r=(e*2+t)*3;u[r]=D.x+j.x*n,u[r+1]=D.y+j.y*n,u[r+2]=D.z+j.z*n;let a=(e*2+t)*4;d[a]=re.r,d[a+1]=re.g,d[a+2]=re.b,d[a+3]=o*(1-i)**y(1.5,.6,F)}O.copy(D)}h.needsUpdate=!0,g.needsUpdate=!0},R=t=>{let n=E.y>-.01&&Math.abs(E.x)<e.halfWidth&&Math.abs(E.z)<e.halfLength,r=n?0:e.floor,i=v((E.y-r)/(n?.7:1.3),0,1);l.position.set(E.x,r+.003,E.z),l.scale.setScalar(t*y(1.12,1.9,i)),c.uniforms.uStrength.value=y(.86,.42,i**.8),c.uniforms.uCore.value=y(.52,.12,i)},ce=(e,t)=>{let n=Math.hypot(e.v.x,e.v.z);n>1e-4?M.set(e.v.z/n,0,-e.v.x/n).multiplyScalar(e.spin.top*xE+SE):M.set(0,0,0),M.y+=e.spin.side*xE;let r=M.length();r>1e-4&&(N.setFromAxisAngle(M.divideScalar(r),r*t),a.quaternion.premultiply(N))};return{group:n,update:(e,t,r,i)=>{if(w+=t,n.visible=e!==null,!e){C=0,F=0;return}let o=(e.spin.bite??0)>0;F=v(F+(o?t/.12:-t/bE.fade),0,1);let c=C>0&&E.distanceToSquared(e.p)>.36;I+=Math.sqrt(E.distanceToSquared(e.p)),E.set(e.p.x,e.p.y,e.p.z);let l=Math.sign(e.v.z);(c||T!==0&&l!==0&&l!==T&&F===0)&&(C=0),T=l||T,L();let u=gE*v(_E/(gE*(i/(2*r.position.distanceTo(E)*Math.tan(r.fov*Math.PI/360)))),1,1.7);a.position.copy(E),a.scale.setScalar(u),ce(e,t),s.position.copy(E),s.quaternion.copy(r.quaternion),s.scale.setScalar(u*1.55),R(u),_.visible=C>1,_.visible&&(se(e.power,u,r),_.renderOrder=E.z*r.position.z>0?5:3)},dispose:()=>{[a.geometry,o,m].forEach(e=>e.dispose()),[i,s.material,c,_.material].forEach(e=>e.dispose()),r.dispose()}}},rD=1.28,iD={away:.74,near:.4},aD={away:.95,near:.72},oD=(e,t)=>{let n=.0765+e,r=.081+e,i=new e6,a=-.093;if(i.moveTo(.0135,a),i.bezierCurveTo(.03,-.083,n,-.056,n,-.004),i.bezierCurveTo(n,.05,.046,r,0,r),i.bezierCurveTo(-.046,r,-n,.05,-n,-.004),i.bezierCurveTo(-n,-.056,-.03,-.083,-.0135,a),i.closePath(),t===null)return i;let o=i.getPoints(20).filter(e=>e.y>t),s=o[0],c=o[o.length-1];return o.unshift(s.clone().setY(t)),o[0].x=s.x-(s.y-t)*.9,o.push(c.clone().setY(t)),o[o.length-1].x=-o[0].x,new e6(o)},sD=()=>new e6(oD(.0022,null).getPoints(24).filter(e=>e.y<=-.066)),cD=(e,t,n,r,i)=>{let a=new db(e,{depth:n-t-r*2,bevelEnabled:r>0,bevelSize:r,bevelOffset:-r,bevelThickness:r,bevelSegments:r>.002?3:1,curveSegments:20});return a.translate(0,0,t+r),pT(a,i)},lD=()=>{let e=new e6;return e.moveTo(-.0135,-.066),e.lineTo(.0135,-.066),e.bezierCurveTo(.0142,-.1,.0142,-.14,.0178,-.186),e.lineTo(-.0178,-.186),e.bezierCurveTo(-.0142,-.14,-.0142,-.1,-.0135,-.066),e},uD=()=>{let e=fT(X.rubber),t=fT(`#9c1a20`),n=fT(X.rubberBack),r=fT(X.edge),i=fT(X.wood),a=.0036,o=-.067,s=-.0042,c=e=>mT([.0065,.108,.0016],[0,-.128,e],X.woodDark),l=gT([cD(oD(.0016,null),-.0036,a,0,()=>r),cD(sD(),-.0036-5e-4,.0040999999999999995,0,()=>i),cD(lD(),-.0115,.0115,.0045,()=>i),c(.0113),c(-.0113)]),u=gT([cD(oD(s,o),a,.0072,.0014,(n,r,i)=>i>.007?e:t),cD(oD(s,o),-.0072,-.0036,.0014,()=>n)]),d=u.getAttribute(`position`),f=u.getAttribute(`color`);for(let e=0;e<d.count;e++){let t=y(.74,1.16,v((d.getY(e)+.075)/.15,0,1));f.setXYZ(e,f.getX(e)*t,f.getY(e)*t,f.getZ(e)*t)}let p=gT([l,u],!0);return p.scale(rD,rD,rD),p},dD=()=>{let e=uD(),t=new Eb({vertexColors:!0,roughness:.42,metalness:0}),n=new m2({colorWrite:!1}),r=[t,n],i=new G,a=new G;return{create:o=>{let s=new i0,c=new i0,[l,u]=[0,1].map(()=>{let e=t.clone();return e.transparent=!0,e.depthWrite=!1,r.push(e),e}),d=[l,u],f=new a4(e,t);f.castShadow=!0;let p=new a4(e,n);p.renderOrder=6,p.visible=!1,c.add(f,p),s.add(c),s.rotation.y=o===1?Math.PI:0,s.visible=!1;let m=(e,t)=>{s.updateMatrixWorld(),i.setFromMatrixColumn(c.matrixWorld,2),a.subVectors(t,s.position);let n=e+(i.dot(a)>=0?0:Math.PI);f.rotation.y=n,p.rotation.y=n};return{group:s,pose:(e,n,r)=>{s.visible=e!==null,e&&(s.position.set(e.p.x,e.p.y,e.p.z),c.rotation.set(e.pitch,0,e.roll),m(e.turn,r),p.visible!==n&&(p.visible=n,f.material=n?d:t,f.renderOrder=n?7:0))},clear:e=>{l.opacity=y(aD.near,aD.away,e),u.opacity=y(iD.near,iD.away,e)},castShadow:e=>{f.castShadow=e},dispose:()=>s.removeFromParent()}},dispose:()=>{e.dispose(),r.forEach(e=>e.dispose())}}},{halfWidth:fD,halfLength:pD}=e,mD=1.5,hD=1.1,gD=e=>e.flatMap(([e,t,n])=>[[e,t,n],[-e,t,n]]),_D=gD([[fD,0,pD],[fD+.06,.02,1.76],[fD+.08,.5,1.7],[fD,0,-pD],[fD+.1,.52,-1.7]]),vD=[..._D,...gD([[.4,1.5,-.9],[.4,1.5,.5]])],yD=gD([[1.2,.03,2.1]]),bD={from:.7,to:1.3,rise:.24,fall:.42},xD=gD([[fD,0,pD],[fD,-.5,pD-.2],[fD*.5,.3,pD+.36],[fD,0,-pD],[fD*.5,.3,-pD-.36]]),SD=(e,t)=>{let n=t.findIndex(([t])=>e<=t);if(n===0)return t[0][1];if(n<0)return t[t.length-1][1];let[r,i]=t[n-1],[a,o]=t[n];return y(i,o,(e-r)/(a-r))},CD=(e,t)=>({turn:0,rise:SD(e,[[.46,.86],[.75,.66],[1.3,.46],[1.78,.4],[2.4,.37]]),fov:SD(e,[[.46,58],[.75,50],[1.3,42],[1.78,38],[2.4,34]]),target:[0,.05,.2],safe:{left:-.95,right:.95,bottom:-.94,top:t?.86:.7},settleY:t?.2:.42}),wD=e=>{let t=e>1.05;return{turn:t?-.72:-.5,rise:t?.17:.24,fov:t?32:40,target:[0,0,0],safe:t?{left:-.12,right:1.02,bottom:-.78,top:.6}:{left:-1.02,right:1.02,bottom:-.36,top:.3},settleY:.4}},TD=(e,t,n)=>{let[r,i,a]=e.target,o=[Math.sin(e.turn)*Math.cos(e.rise),Math.sin(e.rise),Math.cos(e.turn)*Math.cos(e.rise)],s=[Math.cos(e.turn),0,-Math.sin(e.turn)],c=[-Math.sin(e.turn)*Math.sin(e.rise),Math.cos(e.rise),-Math.cos(e.turn)*Math.sin(e.rise)],l=Math.tan(e.fov*Math.PI/360),u=e=>{let u={left:1/0,right:-1/0,bottom:1/0,top:-1/0};for(let d of t){let t=[d[0]-r,d[1]-i,d[2]-a],f=e=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],p=e-f(o);if(p<.3)return null;let m=f(s)/(p*l*n),h=f(c)/(p*l);u.left=Math.min(u.left,m),u.right=Math.max(u.right,m),u.bottom=Math.min(u.bottom,h),u.top=Math.max(u.top,h)}return u},{safe:d}=e,f=.5,p=40;for(let e=0;e<40;e++){let e=(f+p)/2,t=u(e);t!==null&&t.right-t.left<=d.right-d.left&&t.top-t.bottom<=d.top-d.bottom?p=e:f=e}let m=u(p)??{left:0,right:0,bottom:0,top:0},h=d.top-d.bottom-(m.top-m.bottom);return{turn:e.turn,rise:e.rise,distance:p,x:r,y:i,z:a,fov:e.fov,shiftX:(d.left+d.right-m.left-m.right)/2,shiftY:d.bottom+h*e.settleY-m.bottom}},ED=(e,t,n)=>({turn:y(e.turn,t.turn,n),rise:y(e.rise,t.rise,n),distance:y(e.distance,t.distance,n),x:y(e.x,t.x,n),y:y(e.y,t.y,n),z:y(e.z,t.z,n),fov:y(e.fov,t.fov,n),shiftX:y(e.shiftX,t.shiftX,n),shiftY:y(e.shiftY,t.shiftY,n)}),eO=e=>{let n=new cx(40,1.6,.15,60),r=new G,i=1.6,a=`menu`,o=0,s=TD(wD(i),xD,i),c=s,l=0,u=0,d=!1,f=s,p=s,m=1,h=mD,g=!1,_=0,y=0,x=0,S=e=>e+Math.round((f.turn-e)/(Math.PI*2))*Math.PI*2,C=e=>{if(a===`menu`){let e=TD(wD(i),xD,i);return{...e,turn:S(e.turn)}}let t=e?vD:_D,n=d?[...t,...yD]:t,r=TD(CD(i,e),n,i);return o===0?{...r,turn:S(0)}:{...r,turn:S(Math.PI),z:-r.z}},w=()=>{s=C(!1),c=C(!0)},T=(e,n)=>{let r=e?Math.max(e.v.y,0):0,i=b(((e?e.p.y+r*r/(2*t.gravity):0)-bD.from)/(bD.to-bD.from)),a=1/(i>l?bD.rise:bD.fall),o=Math.ceil(n/.02);for(let e=0;e<o;e++){let e=n/o;u+=(a*a*(i-l)-2*a*u)*e,l+=u*e}},E=t=>{if(a!==`menu`||e)return t;let n=b(m);return{...t,turn:t.turn+Math.sin(_*.11)*.09*n,rise:t.rise+Math.sin(_*.083+1)*.022*n,distance:t.distance*(1+Math.sin(_*.067)*.02*n)}},D=e=>{let t=e.distance-y*.035,a=Math.cos(e.rise)*t;r.set(e.x,e.y,e.z),n.position.set(e.x+Math.sin(e.turn)*a,e.y+Math.sin(e.rise)*t,e.z+Math.cos(e.turn)*a),n.up.set(0,1,0),n.lookAt(r),n.rotateZ(x),n.fov=e.fov,n.setViewOffset(i,1,-e.shiftX/2*i,e.shiftY/2,i,1),n.updateMatrixWorld()},O=t=>{g?(f=p,w(),m=0,h=e?.001:t):(w(),m=1)};return{camera:n,resize:(e,t)=>{i=v(e/Math.max(t,1),.3,4),w()},aim:(e,t)=>{let n=e!==a,r=t!==o;a=e,o=t,(n||r&&a===`play`)&&O(n?mD:hD)},kick:t=>{e||a===`menu`||(y=Math.min(y+t*.6,1.1),x=(Math.random()>.5?1:-1)*.002*t)},update:(e,t,n)=>{_+=e,d!==n&&(d=n,O(hD)),T(t,e);let r=ED(s,c,l);m=Math.min(1,m+e/h),y*=Math.exp(-e/.08),x*=Math.exp(-e/.08),p=E(m>=1?r:ED(f,r,b(m))),D(p),g=!0}}},tO=16,nO=320,rO=180,iO=.088,aO=.36,oO=.46,sO=`
attribute vec3 aCentre;
attribute vec2 aTiming;
attribute vec2 aRadius;
attribute vec4 aColour;
attribute vec2 aShape;
uniform float uTime;
varying vec2 vAt;
varying float vAge;
varying vec4 vColour;
varying float vGlow;
void main() {
    float age = (uTime - aTiming.x) / aTiming.y;
    vAt = position.xy * 2.0;
    vAge = age;
    vColour = aColour;
    vGlow = aShape.y;
    if (age < 0.0 || age >= 1.0) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        return;
    }
    float opened = 1.0 - pow(1.0 - age, 3.0);
    float radius = mix(aRadius.x, aRadius.y, opened);
    vec4 seen;
    if (aShape.x > 0.5) {
        seen = viewMatrix * vec4(aCentre + vec3(vAt.x * radius, 0.0, vAt.y * radius), 1.0);
    } else {
        seen = viewMatrix * vec4(aCentre, 1.0);
        seen.xy += vAt * radius;
    }
    gl_Position = projectionMatrix * seen;
}`,cO=`
varying vec2 vAt;
varying float vAge;
varying vec4 vColour;
varying float vGlow;
void main() {
    float away = length(vAt);
    float left = 1.0 - vAge;
    float band = mix(0.2, 0.06, vAge);
    float ring = smoothstep(0.96, 0.96 - band * 0.5, away) * smoothstep(0.96 - band * 1.6, 0.96 - band * 0.6, away);
    float glow = exp(-away * away * 5.0) * smoothstep(1.0, 0.7, away);
    float alpha = mix(ring * left, glow * left * left, vGlow) * vColour.a;
    if (alpha < 0.002) {
        discard;
    }
    gl_FragColor = vec4(vColour.rgb, alpha * 0.6);
    #include <colorspace_fragment>
    gl_FragColor.rgb *= alpha;
}`,lO=`
attribute vec3 aVelocity;
attribute vec4 aLife;
attribute vec3 aTint;
uniform float uTime;
uniform float uPixels;
varying float vLeft;
varying vec3 vTint;
void main() {
    float age = uTime - aLife.x;
    float share = age / aLife.y;
    vLeft = 1.0 - share;
    vTint = aTint;
    if (age < 0.0 || share >= 1.0) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
    }
    float drag = (1.0 - exp(-3.0 * age)) / 3.0;
    vec3 at = position + aVelocity * drag;
    at.y -= 0.5 * aLife.w * age * age;
    vec4 seen = viewMatrix * vec4(at, 1.0);
    gl_Position = projectionMatrix * seen;
    gl_PointSize = max(aLife.z * uPixels * (0.35 + 0.65 * vLeft) / -seen.z, 1.5);
}`,uO=`
varying float vLeft;
varying vec3 vTint;
void main() {
    float away = length(gl_PointCoord - 0.5) * 2.0;
    float alpha = (1.0 - smoothstep(0.35, 1.0, away)) * min(vLeft * 2.2, 1.0);
    gl_FragColor = vec4(vTint, alpha);
    #include <colorspace_fragment>
}`,dO=`
attribute vec3 aFrom;
attribute vec3 aVelocity;
attribute vec4 aLife;
attribute vec3 aTint;
uniform float uTime;
varying float vLeft;
varying vec3 vTint;
void main() {
    float age = uTime - aLife.x;
    float share = age / aLife.y;
    vLeft = 1.0 - share;
    if (age < 0.0 || share >= 1.0) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        return;
    }
    float drag = (1.0 - exp(-2.6 * age)) / 2.6;
    vec3 at = aFrom + aVelocity * drag;
    at.y -= 0.42 * age * age * (1.0 - 0.18 * age);
    at.x += sin(age * 5.0 + aLife.w * 6.28) * 0.05 * min(age, 1.0);
    float spin = age * (5.0 + aLife.w * 7.0) + aLife.w * 20.0;
    float flip = cos(age * (7.0 + aLife.w * 5.0) + aLife.w * 11.0);
    vec2 corner = position.xy * aLife.z;
    corner.y *= 1.6;
    corner = mat2(cos(spin), sin(spin), -sin(spin), cos(spin)) * corner;
    vec4 seen = viewMatrix * vec4(at, 1.0);
    seen.xy += vec2(corner.x, corner.y * flip);
    vTint = aTint * (0.62 + 0.38 * abs(flip));
    gl_Position = projectionMatrix * seen;
}`,fO=`
varying float vLeft;
varying vec3 vTint;
void main() {
    gl_FragColor = vec4(vTint, min(vLeft * 3.0, 1.0) * 0.95);
    #include <colorspace_fragment>
}`,pO=`
varying vec2 vAt;
uniform float uHalf;
void main() {
    vAt = position.xy * 2.0 * uHalf;
    vec4 seen = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    seen.xy += vAt;
    gl_Position = projectionMatrix * seen;
}`,mO=`
uniform float uInner;
uniform float uOuter;
uniform float uOpen;
uniform float uNear;
uniform float uShow;
uniform vec3 uCalm;
uniform vec3 uHot;
varying vec2 vAt;
float line(float away, float radius, float width, float soft) {
    return 1.0 - smoothstep(width, width + soft, abs(away - radius));
}
void main() {
    float away = length(vAt);
    float soft = max(fwidth(away) * 1.2, 0.0008);
    float inner = line(away, uInner, mix(0.0028, 0.0068, uOpen), soft) * mix(0.62, 1.0, uOpen);
    float outer = line(away, uOuter, mix(0.0032, 0.0062, max(uNear, uOpen)), soft) * mix(0.18, 0.95, uNear);
    float shade = max(line(away, uInner, 0.013, 0.012), line(away, uOuter, 0.011, 0.012) * uNear) * 0.24;
    float fill = (1.0 - smoothstep(uInner - soft, uInner, away)) * 0.07 * uOpen;
    float bloom = exp(-abs(away - uInner) * 34.0) * 0.42 * uOpen;
    vec3 colour = mix(uCalm, uHot, uOpen);
    float bright = max(max(inner, outer), max(fill, bloom));
    float alpha = max(bright, shade * (1.0 - bright)) * uShow;
    if (alpha < 0.004) {
        discard;
    }
    gl_FragColor = vec4(mix(vec3(0.004, 0.012, 0.05), colour, clamp(bright / max(alpha, 0.001), 0.0, 1.0)), alpha);
    #include <colorspace_fragment>
}`,hO=`
varying vec2 vAt;
void main() {
    vAt = position.xy * 2.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,gO=`
uniform float uBeat;
uniform float uShow;
varying vec2 vAt;
float band(float away, float radius, float width, float soft) {
    return 1.0 - smoothstep(width, width + soft, abs(away - radius));
}
void main() {
    float away = length(vAt);
    float soft = fwidth(away) * 1.3;
    float angle = atan(vAt.y, vAt.x) * 4.0 / 6.2831853;
    float gap = smoothstep(0.1, 0.1 + soft * 0.7, abs(fract(angle) - 0.5));
    float rim = band(away, 0.8 + 0.08 * uBeat, 0.035, soft) * gap;
    float dot = 1.0 - smoothstep(0.12, 0.12 + soft, away);
    float fill = (1.0 - smoothstep(0.0, 0.8, away)) * 0.16;
    float alpha = max(max(rim * 0.62, dot * 0.6), fill) * uShow;
    gl_FragColor = vec4(1.0, 1.0, 1.0, alpha);
}`,_O=e=>new q(e),vO=t=>{let n=new i0,r=_T(2024),i=e=>(r()*2-1)*e,a={value:0},o={value:900},s=new mb(1,1),c=e=>{let t=new fx;return t.setAttribute(`position`,s.getAttribute(`position`)),t.setIndex(s.getIndex()),t.instanceCount=e,t},l=(e,t,n,r)=>{let i=new l4(new Float32Array(n*r),r);return i.setUsage(lg),e.setAttribute(t,i),i},u=c(tO),d=l(u,`aCentre`,tO,3),f=l(u,`aTiming`,tO,2),p=l(u,`aRadius`,tO,2),m=l(u,`aColour`,tO,4),h=l(u,`aShape`,tO,2),g=new wb({vertexShader:sO,fragmentShader:cO,uniforms:{uTime:a},transparent:!0,depthWrite:!1,side:2,premultipliedAlpha:!0}),_=new a4(u,g);_.renderOrder=9;let y=0,b=0,x=new ly,S=(e,t)=>{let n=new yv(new Float32Array(nO*t),t);return n.setUsage(lg),x.setAttribute(e,n),n},C=S(`position`,3),w=S(`aVelocity`,3),T=S(`aLife`,4),D=S(`aTint`,3),O=new wb({vertexShader:lO,fragmentShader:uO,uniforms:{uTime:a,uPixels:o},transparent:!0,depthWrite:!1,blending:2}),k=new x4(x,O);k.renderOrder=10;let A=0,j=0,M=c(rO),N=l(M,`aFrom`,rO,3),P=l(M,`aVelocity`,rO,3),ee=l(M,`aLife`,rO,4),te=l(M,`aTint`,rO,3),ne=new wb({vertexShader:dO,fragmentShader:fO,uniforms:{uTime:a},transparent:!0,depthWrite:!1,side:2}),re=new a4(M,ne);re.renderOrder=11;let ie=0,ae=0,F=new wb({vertexShader:pO,fragmentShader:mO,uniforms:{uHalf:{value:oO},uInner:{value:iO},uOuter:{value:aO},uOpen:{value:0},uNear:{value:0},uShow:{value:0},uCalm:{value:_O(`#dbe8ff`)},uHot:{value:_O(`#ffd640`)}},transparent:!0,depthWrite:!1,depthTest:!1}),I=new a4(s,F);I.renderOrder=8,I.frustumCulled=!1,I.visible=!1;let L=new wb({vertexShader:hO,fragmentShader:gO,uniforms:{uBeat:{value:0},uShow:{value:0}},transparent:!0,depthWrite:!1}),oe=new a4(s,L);oe.rotation.x=-Math.PI/2,oe.scale.setScalar(.17),oe.renderOrder=1,oe.visible=!1;let se=[_,k,re];se.forEach(e=>{e.frustumCulled=!1,e.visible=!1}),n.add(oe,I,...se);let R={white:_O(X.white),warm:_O(X.warmLight),gold:_O(X.gold),ember:_O(X.ember),dust:_O(X.dust),floor:_O(`#ffb0a4`),snake:_O(X.snake),snakeDark:_O(X.snakeDark)},ce=X.confetti.map(_O),le=(e,t,n,r,i,o,s,c)=>{let l=y;y=(y+1)%tO,d.setXYZ(l,e.x,e.y,e.z),f.setXY(l,a.value,o),p.setXY(l,r,i),m.setXYZW(l,s.r,s.g,s.b,c),h.setXY(l,+!!n,+(t===`glow`)),[d,f,p,m,h].forEach(e=>{e.needsUpdate=!0}),b=Math.max(b,a.value+o)},ue=(e,t,n,o,s,c,l,u)=>{for(let d=0;d<t;d++){let t=A;A=(A+1)%nO;let d=r()*Math.PI*2,f=i(1),p=Math.sqrt(1-f*f),m=n*(.45+r()*.75),h=u[Math.floor(r()*u.length)];C.setXYZ(t,e.x,e.y,e.z),w.setXYZ(t,Math.cos(d)*p*m,(o>0?Math.abs(f):f)*m+o,Math.sin(d)*p*m);let g=s*(.55+r()*.65);T.setXYZW(t,a.value,g,c*(.6+r()*.7),l),D.setXYZ(t,h.r,h.g,h.b)}[C,w,T,D].forEach(e=>{e.needsUpdate=!0}),j=Math.max(j,a.value+s*1.2)},de=(e,n)=>{for(let o=0;o<n;o++){let s=A;A=(A+1)%nO;let c=o/n,l=c*Math.PI*3+o%2*Math.PI,[u,d]=[Math.cos(l),Math.sin(l)],f=.05+c*.2,p=t?.2:1.1-c*.4,m=o%3==0?R.snakeDark:R.snake;C.setXYZ(s,e.x+u*f,e.y+d*f,e.z),w.setXYZ(s,(u*.5-d)*p,(d*.5+u)*p,i(.15)),T.setXYZW(s,a.value+c*.1,.5+r()*.3,.03-c*.012,0),D.setXYZ(s,m.r,m.g,m.b)}[C,w,T,D].forEach(e=>{e.needsUpdate=!0}),j=Math.max(j,a.value+.95)},fe=(n,r,i)=>{let a=v(i,0,1.5),o=a>.8?R.gold:R.warm;if(n===`hit`)le(r,`glow`,!1,.08,.2+a*.09,.2,o,.95),le(r,`ring`,!1,.04,.2+a*.12,.34,R.white,.8),ue(r,9+Math.round(a*9),1.5+a*1.3,0,.36,.017,1.6,[R.white,o]);else if(n===`perfect`)le(r,`glow`,!1,.12,.38+a*.08,.32,R.gold,1),le(r,`glow`,!1,.05,.17,.2,R.white,1),le(r,`ring`,!1,.05,.36+a*.1,.5,R.gold,1),le(r,`ring`,!1,.03,.22+a*.08,.36,R.white,.95),ue(r,34,2.1+a*1.2,0,.62,.02,1.8,[R.white,R.gold,R.gold,R.ember]);else if(n===`smash`)le(r,`glow`,!1,.16,.62,.36,R.ember,1),le(r,`ring`,!1,.08,.7,.42,R.gold,1),le(r,`ring`,!1,.05,.46,.3,R.white,1),ue(r,40,3+a,0,.6,.022,1.7,[R.white,R.gold,R.ember]);else if(n===`snake`)le(r,`glow`,!1,.1,.42,.5,R.snake,.9),le(r,`ring`,!1,.04,.4,.6,R.snake,1),de(r,t?24:72);else if(n===`table`){let e={x:r.x,y:.005,z:r.z};le(e,`ring`,!0,.035,.1+a*.05,.36,R.dust,.55),ue(e,5,.35,.12,.3,.011,1.2,[R.dust])}else if(n===`net`)le(r,`ring`,!1,.03,.12,.28,R.dust,.4);else{let t={x:r.x,y:e.floor+.006,z:r.z};le(t,`ring`,!0,.03,.12,.34,R.floor,.34)}},pe=10,me=n=>{let o=E(n);pe=0,le({x:0,y:e.floor+.012,z:o*2.1},`glow`,!0,.8,3.2,1.3,_O(n===0?`#ff6a55`:`#5b8dff`),.4);let s=t?24:88;for(let e=0;e<s;e++){let t=ie;ie=(ie+1)%rO;let n=e%2==0?1:-1,s=ce[Math.floor(r()*ce.length)];N.setXYZ(t,n*1.18,-.1+i(.06),o*(1.75+i(.12))),P.setXYZ(t,-n*(.5+r()*2.7),2.3+r()*2.3,-o*(r()*2.1-.5)),ee.setXYZW(t,a.value+r()*.12,1.5+r()*.9,.014+r()*.011,r()),te.setXYZ(t,s.r,s.g,s.b)}[N,P,ee,te].forEach(e=>{e.needsUpdate=!0}),ae=a.value+2.6},he=0,ge=0,_e=0;return{group:n,spark:fe,cheer:me,glow:()=>pe<1.1?Math.sin(pe/1.1*Math.PI)**2:0,update:(e,n,r,i)=>{a.value+=e,pe+=e,o.value=i,_.visible=a.value<b,k.visible=a.value<j,re.visible=a.value<ae;let s=1-Math.exp(-e/.035);if(ge+=(+!!n-ge)*(n?1-Math.exp(-e/.07):s),n){let e=v(n.closeness,0,1);he+=(+!!n.open-he)*s,I.position.set(n.p.x,n.p.y,n.p.z),F.uniforms.uNear.value=e,F.uniforms.uOuter.value=aO+-.272*e}F.uniforms.uOpen.value=he,F.uniforms.uShow.value=ge,I.visible=ge>.02,I.visible||(he=0),_e+=(+!!r-_e)*(1-Math.exp(-e/.08)),r&&oe.position.set(r.x,.0035,r.z),L.uniforms.uShow.value=_e,L.uniforms.uBeat.value=t?0:Math.sin(a.value*7),oe.visible=_e>.02},dispose:()=>{[s,u,x,M].forEach(e=>e.dispose()),[g,O,ne,F,L].forEach(e=>e.dispose())}}},yO={tall:64,padding:26,widest:460,font:38},bO=23,xO=.2,SO=.97,CO=.12,wO=e=>{let t=document.createElement(`canvas`),n=t.getContext(`2d`),r=`600 ${yO.font}px "Barlow", system-ui, sans-serif`;n.font=r;let i=yO.widest-yO.padding*2,a=e;for(;n.measureText(a).width>i&&a.length>1;)a=`${a.replace(/…$/,``).slice(0,-1)}…`;t.width=Math.ceil(n.measureText(a).width)+yO.padding*2,t.height=yO.tall,n.fillStyle=`rgba(6, 11, 24, 0.72)`,n.beginPath(),n.roundRect(0,0,t.width,t.height,yO.tall/2),n.fill(),n.font=r,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`#ffffff`,n.fillText(a,t.width/2,yO.tall/2+2);let o=new w4(t);return o.colorSpace=rg,o.minFilter=mp,o.generateMipmaps=!1,{texture:o,shape:t.width/t.height}},TO=()=>{let e=new i0,t=new G,n=new G,r=new G,i=new G,a=[],o=[],s=()=>{o.forEach(e=>{e?.sprite.material.map?.dispose(),e?.sprite.material.dispose()}),e.clear(),o=[]},c=t=>{if(!t)return null;let{texture:n,shape:r}=wO(t),i=new s2(new by({map:n,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));return i.renderOrder=4,i.visible=!1,e.add(i),{sprite:i,shape:r,shown:0}},l=(e,{p:i},a,o)=>{let{sprite:s}=e;s.position.set(i.x,i.y,i.z).addScaledVector(n,xO),r.copy(s.position).applyMatrix4(a.matrixWorldInverse);let c=-r.z*Math.tan(a.fov*Math.PI/360),l=c*a.aspect,u=bO/o*c*2;s.scale.set(u*e.shape,u,1),r.copy(s.position).project(a);let d=Math.max(0,SO-u*e.shape/2/l),f=SO-u/2/c;s.position.addScaledVector(t,(v(r.x,-d,d)-r.x)*l).addScaledVector(n,(v(r.y,-f,f)-r.y)*c)},u=(e,t,n)=>{r.copy(e.sprite.position).project(t);let a=Math.abs(r.x-i.x)*(n/2)*t.aspect,o=Math.abs(r.y-i.y)*(n/2);return a<bO*e.shape/2+14&&o<25.5};return{group:e,set:e=>{e.length===a.length&&e.every((e,t)=>e===a[t])||(a=[...e],s(),o=e.map(c))},update:(e,r,a,s,c,d)=>{t.setFromMatrixColumn(c.matrixWorld,0),n.setFromMatrixColumn(c.matrixWorld,1),a&&i.set(a.x,a.y,a.z).project(c),o.forEach((t,n)=>{let i=n===r?null:e[n];if(!t)return;if(t.sprite.visible=!!i,!i){t.shown=0;return}l(t,i,c,d);let o=a&&u(t,c,d)?CO:1;t.shown+=(o-t.shown)*(1-Math.exp(-s/.09)),t.sprite.material.opacity=t.shown})},dispose:s}},EO=[{pixels:2,movingShadows:!0},{pixels:1.5,movingShadows:!0},{pixels:1.25,movingShadows:!1},{pixels:1,movingShadows:!1},{pixels:.75,movingShadows:!1}],ek=80,tk=20.5,nk=250,rk=.9,ik=e=>EO.map(t=>({...t,pixels:Math.min(t.pixels,e)})).filter((e,t,n)=>t===0||e.pixels<n[t-1].pixels||e.movingShadows!==n[t-1].movingShadows),ak=(e,t)=>{let n=ik(e),r=0,i=!t,a=0,o=0,s=-40,c=()=>{o=0,s=-40};return{level:()=>n[r],measure:e=>{if(i||e<=0||e>nk||(s+=1)<=0||(o+=e,s<ek))return!1;let t=o/s;return c(),t<tk?!1:(r===0&&(a=t),r<n.length-1?(r+=1,!0):(i=!0,t>a*rk&&(r=Math.min(1,n.length-1),!0)))}}},ok=.03,sk=e.halfWidth+e.netOverhang-.012,ck=.017,lk=64,uk=1.1,dk=(e,t,n,r,i=!1)=>{let a=new r3(e,e,t,14);i&&a.rotateZ(Math.PI/2),a.translate(...n);let o=fT(r);return pT(a,()=>o)},fk=()=>{let t=[],{halfWidth:n,halfLength:r,floor:i}=e,a=fT(X.line),o=fT(X.tableDeep);t.push(pT(hT(n,r,ok,.004).translate(0,-6e-4,0),(e,t)=>t>-.004?a:o));let s=.052,c=-.03-s/2,l=n-.045,u=r-.05;for(let a of[-1,1]){t.push(mT([.028,s,u*2],[l*a,c,0],X.steelDark)),t.push(mT([l*2,s,.028],[0,c,u*a],X.steelDark)),t.push(mT([l*2,s,.028],[0,c,.05*a],X.steelDark));let o=-.08199999999999999;for(let e of[-1,1]){let n=(r-.2)*a,s=o-i-.03;t.push(mT([.052,s,.052],[.6*e,o-s/2,n],X.steel),dk(.036,.03,[.6*e,i+.015,n],X.steelDark),mT([.04,.04,1.02],[.6*e,i+.2,.66*a],X.steel),mT([.045,.6,.045],[.6*e,i+.38,.17*a],X.steel,[.12*a,0,0]),dk(.06,.035,[.6*e,i+.06,.2*a],X.steelDark,!0),dk(.022,.04,[.6*e,i+.06,.2*a],X.barrierRail,!0))}t.push(mT([1.2,.04,.04],[0,i+.2,(r-.2)*a],X.steel),mT([1.2,.05,.05],[0,i+.12,.2*a],X.steel));let d=(sk+.006)*a;t.push(dk(.0095,e.netHeight+.05,[d,e.netHeight/2-.02,0],X.steelDark),dk(.0125,.012,[d,e.netHeight+.007,0],X.barrierRail),mT([.19,.016,.034],[d-.085*a,-.042,0],X.steelDark),mT([.05,.02,.05],[(n-.01)*a,.0105,0],X.steelDark))}return gT(t)},pk=t=>{let n=new i0,r=ST(t),i=new Eb({map:r,roughness:.34,metalness:0,envMapIntensity:.9}),a=.004,o=new mb((e.halfWidth-a)*2,(e.halfLength-a)*2);o.rotateX(-Math.PI/2);let s=new a4(o,i);s.receiveShadow=!0;let c=new Eb({vertexColors:!0,roughness:.42,metalness:.25}),l=new a4(fk(),c);l.castShadow=!0,l.receiveShadow=!0;let u=e.netHeight-ck-.002,d=CT(t,[sk*2/.052,u/.052]),f=new Eb({map:d,transparent:!0,depthWrite:!1,side:2,roughness:.9}),p=new mb(sk*2,u,lk,3);p.translate(0,u/2+.002,0);let m=new a4(p,f);m.renderOrder=4;let h=new Eb({color:X.line,roughness:.75,emissive:X.line,emissiveIntensity:.12}),g=new t3(sk*2,ck,.007,lk,1,1);g.translate(0,e.netHeight-ck/2,0);let _=new a4(g,h);_.castShadow=!0,n.add(s,l,m,_);let v=[p,g].map(e=>{let t=e.getAttribute(`position`);return{position:t,rest:Float32Array.from(t.array)}}),y=0,b=0,x=uk,S=!0,C=t=>{for(let{position:n,rest:r}of v){for(let i=0;i<n.count;i++){let a=r[i*3],o=Math.max(r[i*3+1],0)/e.netHeight,s=Math.exp(-(((a-y)/.26)**2));n.setZ(i,r[i*3+2]+t*s*o*o)}n.needsUpdate=!0}};return{group:n,wobbleNet:(e,t)=>{y=e,b=.022+.03*Math.min(t,1.5),x=0,S=!1},update:e=>{S||((x+=e)>=uk?(S=!0,C(0)):C(b*Math.exp(-x*4.2)*Math.sin(x*34+.5)))},dispose:()=>{[o,l.geometry,p,g].forEach(e=>e.dispose()),[i,c,f,h].forEach(e=>e.dispose()),[r,d].forEach(e=>e.dispose())}}},mk=.98,hk=1024,gk=e=>{try{return new lT({canvas:e,antialias:!0,powerPreference:`high-performance`})}catch{throw Error(`webgl`)}},_k=(e,{adaptive:t=!0,pixelRatio:n=window.devicePixelRatio||1}={})=>{let r=gk(e),i=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=ak(n,t);r.outputColorSpace=rg,r.toneMapping=7,r.toneMappingExposure=mk,r.shadowMap.enabled=!0,r.shadowMap.type=1,r.setClearColor(X.hall);let o=Math.min(8,r.capabilities.getMaxAnisotropy()),s=new f0,c=eO(i),l=fE(o,hk),u=pk(o),d=dD(),f=[d.create(0),d.create(1),d.create(0),d.create(1)],p=TO(),m=nD(i),h=vO(i),g=hE();s.add(l.group,u.group,...f.map(({group:e})=>e)),s.add(m.group,h.group,p.group);let _=null,y=0,b=`menu`,x=null,S=0,C=!1,w=!1,T=1,O=()=>{_?.dispose();let e=new a7(r),t=pE();_=e.fromScene(t.scene,.035,.1,40),s.environment=_.texture,s.environmentIntensity=.5,t.dispose(),e.dispose(),r.shadowMap.needsUpdate=!0},k=()=>{let e=a.level();r.setPixelRatio(e.pixels),r.shadowMap.autoUpdate!==e.movingShadows&&(r.shadowMap.autoUpdate=e.movingShadows,f.forEach(t=>t.castShadow(e.movingShadows)),r.shadowMap.needsUpdate=!0)},A=()=>{let t=e.clientWidth||window.innerWidth;T=e.clientHeight||window.innerHeight,r.setSize(t,T,!1),c.resize(t,T)},j=e=>{e.preventDefault(),C=!0,_?.dispose(),_=null},M=()=>{C=!1,O(),A()},N=(e,t,n)=>{if(h.spark(e,t,n),e===`net`)u.wobbleNet(t.x,n);else if(e===`hit`||e===`perfect`||e===`smash`||e===`snake`){let r=t.z*E(D(y))>0?1:.2;c.kick((Math.min(n,1.5)+(e===`hit`||e===`snake`?.35:.6))*r)}},P=e=>{let t=e.bats[y];if(!t||!e.ball)return 1;let{x:n,y:r,z:i}=c.camera.position,a=(i-t.p.z)/(i-e.ball.p.z||1),o=n+(e.ball.p.x-n)*a,s=r+(e.ball.p.y-r)*a;return v((Math.hypot(o-t.p.x,s-t.p.y)-.09)/.2,0,1)};return e.addEventListener(`webglcontextlost`,j),e.addEventListener(`webglcontextrestored`,M),O(),k(),A(),r.compile(s,c.camera),{camera:c.camera,draw:e=>{if(C||w)return;let t=x===null?0:v((e.now-x)/1e3,0,.1);x=e.now;let n=performance.now();a.measure(n-S)&&k(),S=n;let i=!e.ball&&!e.bats.some(Boolean),o=b===`menu`&&i,d=o?g.frame(t,h.spark):e;c.update(t,b===`play`?d.ball:null,d.bats.length>2),f.forEach((e,t)=>{e.pose(d.bats[t]??null,b===`play`&&t===y,c.camera.position)}),b===`play`&&f[y].clear(P(d)),m.update(d.ball,t,c.camera,T);let _=o?[]:d.bats;p.update(_,y,d.ball?.p??null,t,c.camera,T),u.update(t);let E=T*r.getPixelRatio()/(2*Math.tan(c.camera.fov*Math.PI/360));h.update(t,d.ring,d.landing,E),l.lightFrom(c.camera.position),l.glow(h.glow()),r.render(s,c.camera)},spark:N,cheer:h.cheer,setSeat:e=>{y=e,c.aim(b,D(y))},setNames:p.set,setMood:e=>{e===`menu`&&b!==`menu`&&g.reset(),b=e,c.aim(b,D(y))},resize:A,stats:()=>({calls:r.info.render.calls,triangles:r.info.render.triangles,geometries:r.info.memory.geometries,textures:r.info.memory.textures,programs:r.info.programs?.length??0,pixelRatio:r.getPixelRatio()}),dispose:()=>{w||(w=!0,e.removeEventListener(`webglcontextlost`,j),e.removeEventListener(`webglcontextrestored`,M),f.forEach(e=>e.dispose()),[d,m,u,h,l,p].forEach(e=>e.dispose()),_?.dispose(),s.clear(),r.dispose())}}},vk=e=>_k(e),yk=Math.PI*2,bk=e=>{let t=e;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f|0)/0x80000000},xk=(e,t,n,r,i=1)=>{let a=Math.round(n*t);for(let n=a;n<e.length;n++){let o=(n-a)/t,s=Math.min(1,o/4e-4),c=0;for(let e of r)c+=e.level*Math.sin(yk*e.pitch*o)*Math.exp(-o/e.fade);e[n]+=c*s*i}},Sk=(e,t,n)=>{let r=bk(n.seed),i=Math.round(n.at*t),a=1-Math.exp(-yk*n.high/t),o=1-Math.exp(-yk*n.low/t),s=0,c=0;for(let l=i;l<e.length;l++){let u=(l-i)/t;s+=(r()-s)*a,c+=(s-c)*o,e[l]+=(s-c)*n.level*Math.min(1,u/3e-4)*Math.exp(-u/n.fade)}},Ck=(e,t,n)=>{for(let{at:r,pitch:i,level:a,fade:o}of n)xk(e,t,r,[{pitch:i,level:1,fade:o},{pitch:i*2,level:.22,fade:o*.5},{pitch:i*3.98,level:.3,fade:o*.16},{pitch:i*9.6,level:.1,fade:.008}],a)},wk=[{pitch:410,level:.5,fade:.022},{pitch:905,level:1,fade:.016},{pitch:1480,level:.6,fade:.009},{pitch:2650,level:.4,fade:.005},{pitch:5200,level:.28,fade:.0028}],Tk=[{pitch:236,level:.35,fade:.018},{pitch:1760,level:1,fade:.0085},{pitch:2930,level:.7,fade:.006},{pitch:4710,level:.45,fade:.0035},{pitch:7900,level:.25,fade:.002}],Ek=[{pitch:168,level:.45,fade:.024},{pitch:1180,level:1,fade:.0095},{pitch:2210,level:.5,fade:.006},{pitch:4100,level:.25,fade:.003}],eA=(e,t)=>{xk(e,t,0,wk),Sk(e,t,{at:0,level:2.2,fade:.0022,low:900,high:9e3,seed:11}),Sk(e,t,{at:0,level:.7,fade:.012,low:120,high:900,seed:12})},tA=(e,t,n,r)=>{let i=bk(51),a=0,o=0;for(let s=0;s<e.length;s++){let c=s/e.length,l=Math.sin(Math.PI*c**r)**2,u=2*Math.sin(Math.PI*(450+n*l)/t),d=i()-a-.55*o;o+=u*d,a+=u*o,e[s]=o*l}},nA=(e,t)=>{let n=bk(61),r=0,i=0;for(let a=0;a<e.length;a++){let o=a/e.length,s=Math.sin(yk*(4*o+3*o*o)),c=Math.sin(Math.PI*o**.6)**2,l=1500+2300*Math.sin(Math.PI*o)+650*s,u=2*Math.sin(Math.PI*l/t),d=n()-r-.3*i;i+=u*d,r+=u*i,e[a]=i*c*(.75+.25*s)}},rA=523.25,iA=659.25,aA=783.99,oA=880,sA=1046.5,cA=1318.5,lA=1567.98,uA={hit:{seconds:.16,peak:.85,paint:eA},perfect:{seconds:.6,peak:.85,paint(e,t){eA(e,t),xk(e,t,.012,[{pitch:2637,level:.5,fade:.13},{pitch:3951,level:.32,fade:.09},{pitch:6640,level:.12,fade:.035}])}},smash:{seconds:.42,peak:.6,paint:(e,t)=>tA(e,t,3200,.45)},table:{seconds:.12,peak:.6,paint(e,t){xk(e,t,0,Tk),Sk(e,t,{at:0,level:1.1,fade:.0012,low:2500,high:14e3,seed:21})}},net:{seconds:.34,peak:.55,paint(e,t){Sk(e,t,{at:0,level:3,fade:.035,low:90,high:620,seed:31}),xk(e,t,0,[{pitch:128,level:.5,fade:.05},{pitch:640,level:.2,fade:.012}]),[.018,.047,.081,.122,.171,.228].forEach((n,r)=>Sk(e,t,{at:n,level:1.5*.68**r,fade:.006,low:900,high:4200,seed:32+r}))}},floor:{seconds:.95,peak:.5,paint(e,t){let n=0,r=.27,i=1;for(;n<.86&&r>.03;)xk(e,t,n,Ek,i),Sk(e,t,{at:n,level:i*.8,fade:.0016,low:1500,high:9e3,seed:41}),n+=r,r*=.7,i*=.62}},swish:{seconds:.24,peak:.2,paint:(e,t)=>tA(e,t,1500,.8)},pointWon:{seconds:.62,peak:.42,paint:(e,t)=>Ck(e,t,[{at:0,pitch:aA,level:.8,fade:.11},{at:.1,pitch:sA,level:1,fade:.17}])},pointLost:{seconds:.56,peak:.34,paint:(e,t)=>Ck(e,t,[{at:0,pitch:iA/2,level:1,fade:.12},{at:.12,pitch:rA/2,level:1,fade:.16}])},gameWon:{seconds:1.5,peak:.5,paint:(e,t)=>Ck(e,t,[{at:0,pitch:rA,level:.7,fade:.14},{at:.12,pitch:iA,level:.7,fade:.14},{at:.24,pitch:aA,level:.8,fade:.16},{at:.36,pitch:sA,level:1,fade:.34},{at:.58,pitch:aA,level:.6,fade:.2},{at:.7,pitch:sA,level:.9,fade:.36},{at:.7,pitch:cA,level:.6,fade:.3}])},gameLost:{seconds:1.2,peak:.4,paint:(e,t)=>Ck(e,t,[{at:0,pitch:aA/2,level:.8,fade:.18},{at:.2,pitch:iA/2,level:.8,fade:.18},{at:.4,pitch:rA/2,level:1,fade:.32}])},ready:{seconds:.5,peak:.42,paint:(e,t)=>Ck(e,t,[{at:0,pitch:oA,level:.6,fade:.07},{at:.09,pitch:cA,level:1,fade:.13}])},friend:{seconds:.95,peak:.46,paint:(e,t)=>Ck(e,t,[{at:0,pitch:iA,level:.8,fade:.14},{at:.13,pitch:aA,level:.8,fade:.14},{at:.26,pitch:cA,level:.7,fade:.2},{at:.26,pitch:lA,level:.35,fade:.14}])},click:{seconds:.05,peak:.26,paint(e,t){xk(e,t,0,[{pitch:1250,level:1,fade:.005},{pitch:2900,level:.5,fade:.0025}])}},snake:{seconds:.55,peak:.42,paint:nA},turn:{seconds:.07,peak:.16,paint:(e,t)=>xk(e,t,0,[{pitch:990,level:1,fade:.011},{pitch:1980,level:.25,fade:.005}])}},dA=Object.keys(uA),fA=.006,pA=(e,t)=>{let{seconds:n,peak:r,paint:i}=uA[e],a=new Float32Array(Math.ceil(n*t));i(a,t);let o=a.reduce((e,t)=>Math.max(e,Math.abs(t)),0),s=Math.round(fA*t);for(let e=0;e<a.length;e++){let t=a.length-1-e;a[e]*=r/o*Math.min(1,t/s)}return a},mA=Math.SQRT2,hA=4,gA=.6,_A=4097,vA=new Set([`hit`,`perfect`,`table`,`net`,`floor`,`swish`]),yA=e=>{let t=Math.abs(e);if(t<=gA)return e;let n=.33999999999999997;return Math.sign(e)*(gA+n*Math.tanh((t-gA)/n))},bA=()=>{let e=new Float32Array(_A);for(let t=0;t<_A;t++){let n=(t/4096*2-1)*hA;e[t]=yA(n)}return e},xA=e=>mA*e**1.5,SA=(e,t)=>{let n=new Map;for(let t of dA){let r=pA(t,e.sampleRate),i=e.createBuffer(1,r.length,e.sampleRate);i.copyToChannel(r,0),n.set(t,i)}let r=e.createGain();r.gain.value=xA(t);let i=e.createGain();i.gain.value=1/hA;let a=e.createWaveShaper();return a.curve=bA(),r.connect(i).connect(a).connect(e.destination),{setVolume(t){r.gain.setTargetAtTime(xA(t),e.currentTime,.01)},play(t,i=.6,a=0,o=0){let s=e.createBufferSource();s.buffer=n.get(t)??null;let c=e.createGain(),l=e.createStereoPanner();if(l.pan.value=a,vA.has(t)){s.playbackRate.value=.95+i*.1+(Math.random()-.5)*.03,c.gain.value=.4+i*.6;let t=e.createBiquadFilter();t.type=`lowpass`,t.Q.value=.5,t.frequency.value=1800*9**i,s.connect(t).connect(c)}else s.connect(c);c.connect(l).connect(r),s.start(o)}}},CA=500,wA=(e,t,n)=>Number.isFinite(e)?Math.min(n,Math.max(t,e)):t,TA=()=>{try{return new AudioContext({latencyHint:`interactive`})}catch{return null}},EA=()=>{let e=null,t=null,n=!1,r=.8,i=0,a=()=>{e&&e.state!==`running`&&e.state!==`closed`&&(i=performance.now(),e.resume().catch(()=>void 0))};return{unlock(){if(!n){if(e)a();else if(!(e=TA()))n=!0;else{try{t=SA(e,r)}catch{n=!0,t=null}i=performance.now(),a()}}},setVolume(e){r=wA(e,0,1),t?.setVolume(r)},play(n,{power:a=.6,pan:o=0}={}){if(e&&t&&r!==0&&!(e.state!==`running`&&performance.now()-i>CA))try{t.play(n,wA(a,0,1),wA(o,-1,1))}catch{}}}},Z=(e,t={},...n)=>{let r=document.createElement(e);for(let[e,n]of Object.entries(t))r.setAttribute(e,n);return r.append(...n),r},ej=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild},Q=(e,t)=>{e.textContent!==t&&(e.textContent=t)},$=(e,t)=>{e.hidden!==t&&(e.hidden=t)},tj=(e,t,n)=>{e.dataset[t]!==n&&(e.dataset[t]=n)},nj=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches,rj=(e,t)=>{Q(e.querySelector(`.button-label`),t)},ij=(e,t)=>{for(let n of[`primary`,`line`,`quiet`])e.classList.toggle(`button-${n}`,n===t)},aj=e=>({button({id:t,label:n,kind:r=`line`,icon:i,onPress:a}){let o=Z(`button`,{type:`button`,class:`button button-${r}`});return t&&(o.id=t),i&&o.append(ej(i)),o.append(Z(`span`,{class:`button-label`},n)),o.addEventListener(`click`,()=>{e.press(),a()}),o},slider({id:e,label:t,limits:n,low:r,high:i,hint:a,show:o,onChange:s}){let c=Z(`input`,{id:e,type:`range`,min:String(n.min),max:String(n.max),step:String(n.step)}),l=Z(`output`,{for:e,class:`slider-value`}),u=()=>{let e=(Number(c.value)-n.min)/(n.max-n.min);c.style.setProperty(`--filled`,String(e));let t=o(Number(c.value));c.setAttribute(`aria-valuetext`,t),Q(l,t)};c.addEventListener(`input`,()=>{u(),s(Number(c.value))});let d=Z(`div`,{class:`slider`},Z(`div`,{class:`slider-head`},Z(`label`,{for:e},t),l),c,Z(`div`,{class:`slider-ends`,"aria-hidden":`true`},Z(`span`,{},r),Z(`span`,{},i)));return a&&(c.setAttribute(`aria-describedby`,`${e}-hint`),d.append(Z(`p`,{class:`hint`,id:`${e}-hint`},a))),{node:d,set(e){c.value=String(e),u()},lock(e){c.disabled=e,d.classList.toggle(`is-locked`,e)}}},choice({name:t,label:n,options:r,onChange:i}){let a=r.map(n=>{let r=Z(`input`,{type:`radio`,name:t,id:n.id,value:n.value});return r.addEventListener(`change`,()=>{e.press(),i(n.value)}),r}),o=r.map((e,t)=>{let n=Z(`span`,{class:`segment-face`});return e.icon&&n.append(ej(e.icon)),n.append(Z(`span`,{class:`segment-label`},e.label)),e.note&&n.append(Z(`span`,{class:`segment-note`},e.note)),Z(`label`,{class:`segment`},a[t],n)});return{node:Z(`fieldset`,{class:`choice choice-${t}`},Z(`legend`,{},n),Z(`div`,{class:`segments`},...o)),set(e){for(let t of a)t.checked=t.value===e},lock(e){for(let t of a)t.disabled=e.includes(t.value)}}},toggle({id:t,label:n,hint:r,onChange:i}){let a=Z(`input`,{type:`checkbox`,role:`switch`,id:t});a.addEventListener(`change`,()=>{e.press(),i(a.checked)});let o=Z(`span`,{class:`switch-text`},Z(`span`,{class:`switch-label`},n));return r&&o.append(Z(`span`,{class:`hint`},r)),{node:Z(`label`,{class:`switch`},o,a),set(e){a.checked=e}}},field({id:e,label:t,type:n=`text`,placeholder:r=``,maxLength:i=200,onChange:a}){let o=Z(`input`,{id:e,type:n,placeholder:r,maxlength:String(i),autocomplete:`off`,spellcheck:`false`});return o.addEventListener(`change`,()=>a(o.value.trim())),{node:Z(`div`,{class:`field`},Z(`label`,{for:e},t),o),input:o,set(e){document.activeElement!==o&&o.value!==e&&(o.value=e)}}}}),oj=160,sj=236,cj=52,lj=`Save hand data`,uj=1500,dj=6e4,fj=(e,t,n=0)=>e===void 0||!Number.isFinite(e)?`-`:`${e.toFixed(n)}${t}`,pj=({dir:e,power:t})=>{let n=Math.round(Math.atan2(e.x,e.y)*180/Math.PI);return`${Math.abs(n)}° ${n<0?`left`:`right`}, ${fj(t,``,2)}`},mj=({name:e,text:t})=>{let n=URL.createObjectURL(new Blob([t],{type:`application/json`}));Z(`a`,{href:n,download:e}).click(),setTimeout(()=>URL.revokeObjectURL(n),dj)},hj=e=>{let t=Z(`button`,{type:`button`,id:`save-hand`,class:`debug-save`},lj),n;return t.addEventListener(`click`,()=>{e.press(),mj(e.handFile()),Q(t,`Saved`),clearTimeout(n),n=setTimeout(()=>Q(t,lj),uj)}),t},gj=e=>{let t=[],n=new Map,r=Z(`dl`,{class:`debug-list`}),i=(e,t)=>{let i=n.get(e);i||(i=Z(`dd`,{}),n.set(e,i),r.append(Z(`dt`,{},e),i)),Q(i,t)},a=Z(`canvas`,{width:`472`,height:`104`,"aria-hidden":`true`}),o=hj(e),s=Z(`aside`,{id:`debug`,class:`debug`,"aria-label":`Camera and speed numbers`},r,a,o),c=NaN,l=e=>{let n=a.getContext(`2d`);if(!n)return;let r=Math.max(e*2.5,...t),i=e=>(1-e/r)*48+2;n.setTransform(2,0,0,2,0,0),n.clearRect(0,0,sj,cj),n.strokeStyle=`#ffd23f`,n.lineWidth=1,n.beginPath(),n.moveTo(0,i(e)),n.lineTo(sj,i(e)),n.stroke(),n.strokeStyle=`#ffffff`,n.lineWidth=1.5,n.beginPath(),t.forEach((e,t)=>{let r=t/159*sj;t===0?n.moveTo(r,i(e)):n.lineTo(r,i(e))}),n.stroke()};return{node:s,render(e){if($(s,e===null),!e)return;let{stats:n,reading:r,link:a}=e;$(o,n===null),i(`camera`,n?`${fj(n.fps,``)} fps, ${n.stage}`:`off`),i(`tracking`,n?`${fj(n.trackMs,` ms`,1)}, ${n.engine||`-`}`:`-`),i(`delay`,n?fj(n.delayMs,` ms`):`-`),i(`hand lost`,n?fj(n.lost*100,` %`):`-`),i(`brightness`,n?fj(n.brightness,``,2):`-`),i(`speed`,`${fj(r?.speed,``,1)} of ${fj(e.limit,``,1)}`),i(`last hit`,e.lastOffset===null?`-`:`${fj(e.lastOffset,` ms`)}`),i(`last swing`,e.lastSwing?pj(e.lastSwing):`-`),i(`draw`,fj(e.drawFps,` fps`)),i(`phase`,e.phase),i(`link`,a?`${fj(a.rtt,` ms`)}, ${a.route}`:`-`),i(`clock`,a?fj(a.clockOffset,` ms`):`-`),i(`poses lost`,a?fj(a.posesLost,``):`-`),r&&r.t!==c&&(c=r.t,t.push(Number.isFinite(r.speed)?r.speed:0),t.length>oj&&t.shift()),l(e.limit)}}},_j=e=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${e}</svg>`,vj={settings:_j(`<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/>`),help:_j(`<circle cx="12" cy="12" r="9.5"/><path d="M9.3 9.6a2.7 2.7 0 1 1 4 2.4c-.9.5-1.3 1-1.3 1.9M12 16.9v.1"/>`),pause:_j(`<path stroke-width="4" d="M7.5 6v12M16.5 6v12"/>`),camera:_j(`<rect x="3" y="6" width="12" height="12" rx="2"/><path d="M15 11l6-4v10l-6-4z"/>`),hand:_j(`<path d="M7.5 12.5V6.5a1.5 1.5 0 0 1 3 0v4.5M10.5 11V4.5a1.5 1.5 0 0 1 3 0V11M13.5 11V6a1.5 1.5 0 0 1 3 0v6M16.5 12V9a1.5 1.5 0 0 1 3 0v5.5a6.5 6.5 0 0 1-6.5 6.5c-3 0-4.6-1.3-6-3.6l-2.7-4.3a1.5 1.5 0 0 1 2.5-1.7l.7 1.1"/>`),colour:_j(`<circle cx="12" cy="12" r="5"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>`),mouse:_j(`<rect x="6.5" y="3" width="11" height="18" rx="5.5"/><path d="M12 7v3.5"/>`),copy:_j(`<rect x="8.5" y="8.5" width="11" height="12" rx="2"/><path d="M15.5 5.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>`),link:_j(`<path d="M10 14a4 4 0 0 0 5.7 0l3.1-3.1a4 4 0 0 0-5.7-5.7L12 6.3M14 10a4 4 0 0 0-5.7 0l-3.1 3.1a4 4 0 0 0 5.7 5.7L12 17.7"/>`),tick:_j(`<path d="M5 12.5l4.5 4.5L19 7.5"/>`),warning:_j(`<path d="M12 5.5v8M12 18.3v.1"/>`),close:_j(`<path d="M6 6l12 12M18 6L6 18"/>`),back:_j(`<path d="M20 12H5M11 5.5L4.5 12l6.5 6.5"/>`),swing:_j(`<path stroke-width="3.4" d="M12 20.5V4M5 11l7-7 7 7"/>`),swap:_j(`<path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/>`),down:_j(`<path d="M6 9.5l6 6 6-6"/>`)},yj=({id:e,title:t,kit:n,onClose:r})=>{let i=Z(`h2`,{id:`${e}-title`,tabindex:`-1`},t),a=Z(`header`,{class:`modal-head`},i),o=Z(`div`,{class:`modal-body`}),s=Z(`dialog`,{id:e,class:`modal`,"aria-labelledby":`${e}-title`,closedby:`none`},a,o);if(r){let e=n.button({label:`Close`,kind:`quiet`,icon:vj.close,onPress:r});e.classList.add(`modal-close`),a.append(e)}let c=!1,l=null,u=()=>{c=!0,s.open||(l=document.activeElement,s.showModal(),o.scrollTop=0,((r?null:s.querySelector(`.button-primary`))??i).focus())};return s.addEventListener(`cancel`,e=>e.preventDefault()),s.addEventListener(`close`,()=>{c&&u()}),{node:s,body:o,get open(){return s.open},show:u,hide(){c=!1,s.open&&(s.close(),l instanceof HTMLElement&&l.isConnected&&l.focus())}}},bj=(e,t)=>{let n=yj({id:`dialog`,title:``,kit:e,onClose:null});n.node.classList.add(`modal-small`);let r=n.node.querySelector(`h2`),i=Z(`p`,{class:`dialog-text`}),a=Z(`div`,{class:`bouncer bouncer-ink`,role:`progressbar`,"aria-label":`Please wait`},Z(`i`)),o=Z(`div`,{class:`row`});n.body.append(i,a,o);let s=``;return{node:n.node,get open(){return n.open},render(c){if(!c){n.hide(),Q(r,``),Q(i,``);return}Q(r,c.title),Q(i,c.text),$(a,!c.busy);let l=JSON.stringify(c.actions);l!==s&&(s=l,o.replaceChildren(...c.actions.map(n=>{let r=e.button({label:n.label,kind:n.primary?`primary`:`line`,onPress:()=>t.dialog(n.id)});return r.dataset.action=n.id,r}))),$(o,c.actions.length===0),n.show()}}},xj=(e,t)=>`<svg class="scene" viewBox="0 0 240 136" role="img" aria-label="${t}">${e}</svg>`,Sj=(e,t,n,r,i=`scene-white`)=>`
    <g class="${i}" transform="translate(${e} ${t}) rotate(${r}) scale(${n})">
        <rect x="-15" y="-6" width="30" height="32" rx="11"/>
        <rect x="-9" y="16" width="18" height="26" rx="5"/>
        <g class="scene-finger">
            <path d="M-11 2L-14.5-22M-3.8-2L-5-31M3.8-2L5-30M11 2L14-21"/>
            <path d="M-11 16L-26 3"/>
        </g>
    </g>`,Cj=(e,t=`scene-arrow`)=>`<path class="${t}" d="${e}"/>`,wj=`
    <rect class="scene-table" x="66" y="8" width="108" height="120"/>
    <path class="scene-line" d="M66 8h108v120H66zM120 8v120"/>
    <path class="scene-net" d="M56 68h128"/>`,Tj=`
    <path class="scene-side" d="M22 100h196v8H22z"/>
    <path class="scene-line" d="M22 101h196"/>
    <path class="scene-line" d="M120 100V78"/>
    <path class="scene-leg" d="M52 108v24M188 108v24"/>`,Ej=(e,t,n,r=`rubber`)=>`
    <g transform="translate(${e} ${t}) rotate(${n})">
        <rect class="wood" x="-3.5" y="11" width="7" height="16" rx="2.5"/>
        <path class="${r}" d="M0-15C9-15 14.5-9 14.5-1 14.5 7 9 11 5 14h-10C-9 11-14.5 7-14.5-1-14.5-9-9-15 0-15z"/>
    </g>`,eM=e=>`<svg class="way-picture" viewBox="0 0 60 52" aria-hidden="true" focusable="false">${e}</svg>`,tM={practice:eM(`${Ej(20,22,-24)}<circle class="way-ball" cx="48" cy="40" r="5.5"/>`),computer:eM(`<path class="screen-line" d="M22 6h34v25H22zM39 31v8M31 39h16"/>
        <circle class="way-ball" cx="46" cy="24" r="4.5"/>${Ej(15,26,-20)}`),friend:eM(`${Ej(41,24,28,`rubber rubber-black`)}${Ej(18,24,-28)}
        <circle class="way-ball" cx="29.5" cy="45" r="5"/>`)},nM={timing:xj(`<g>
            <circle class="scene-ring" cx="46" cy="68" r="34"/><circle class="scene-white" cx="46" cy="68" r="8"/>
            <circle class="scene-ring" cx="122" cy="68" r="22"/><circle class="scene-white" cx="122" cy="68" r="10"/>
            <circle class="scene-ring-now" cx="194" cy="68" r="15"/><circle class="scene-white" cx="194" cy="68" r="12"/>
        </g>
        ${Cj(`M84 68h8M88 63l5 5-5 5M150 68h14M159 63l5 5-5 5`)}`,`A ring gets smaller until it touches the ball`),strokes:xj(`<path class="scene-line scene-thin" d="M120 14v108"/>
        ${Ej(34,60,-14,`rubber rubber-black`)}
        ${Sj(82,74,.95,0,`scene-white scene-back`)}
        <path class="scene-detail" d="M72 78l1 8M79 75l0 8M86 75l0 8M93 78l-1 8"/>
        ${Sj(158,74,.95,0)}
        <path class="scene-detail" d="M146 80C155 76 164 78 171 84M147 88C155 86 162 90 166 98"/>
        ${Ej(208,60,14)}`,`The back of the hand is the black side of the bat, the palm is the red side`),serve:xj(`${wj}
        ${Cj(`M92 116H72M79 108l-8 8 8 8M148 116h20M161 108l8 8-8 8`)}
        ${Cj(`M120 98V34M111 43l9-11 9 11`,`scene-arrow scene-arrow-dim`)}
        <circle class="scene-white" cx="120" cy="116" r="8"/>`,`The table from above. The ball moves left and right with your hand before the serve`),smash:xj(`${Tj}
        ${Cj(`M44 28L196 94M179 95l18 0-9-16`)}
        <circle class="scene-white" cx="44" cy="28" r="8"/>
        ${Ej(22,28,62)}`,`A fast swing sends the ball flat and hard over the net`),snake:xj(`${Tj}
        ${Cj(`M34 92C52 -14 142 -14 164 94`,`scene-arrow scene-arrow-green`)}
        ${Cj(`M164 94C150 56 112 54 88 84M89 68l-2 17 17-4`,`scene-arrow scene-arrow-green`)}
        <circle class="scene-white" cx="34" cy="92" r="7"/>
        ${Ej(18,116,96)}`,`The ball flies very high, lands on the other half and jumps back over the net`),counter:xj(`${Tj}
        ${Cj(`M34 92C52 -14 142 -14 164 94`,`scene-arrow scene-arrow-green scene-arrow-faint`)}
        ${Cj(`M132 26L44 92M50 76l-7 17 18-2`)}
        <circle class="scene-white" cx="138" cy="22" r="8"/>
        ${Ej(162,24,-58,`rubber rubber-black`)}`,`The other player smashes the high ball`),pairs:xj(`${wj}
        ${Cj(`M148 108L92 30M94 45l-3-16 15 7`)}
        ${[[148,116,`1`],[92,20,`2`],[92,116,`3`],[148,20,`4`]].map(([e,t,n])=>`<circle class="${Number(t)>68?`scene-you`:`scene-them`}" cx="${e}" cy="${t}" r="12"/>
                    <text class="scene-number" x="${e}" y="${Number(t)+6}">${n}</text>`).join(``)}`,`The table from above with four players who hit in turn, one to four. The serve goes diagonally`),score:xj(`<rect class="scene-white" x="58" y="26" width="54" height="66" rx="4"/>
        <rect class="scene-white" x="128" y="26" width="54" height="66" rx="4"/>
        <path class="scene-plate" d="M58 92h54v14H58z"/><path class="scene-side" d="M128 92h54v14h-54z"/>
        <text class="scene-points" x="85" y="80">11</text><text class="scene-points" x="155" y="80">9</text>`,`A scoreboard, eleven to nine`)},rM=[{scene:nM.timing,title:`The hit`,text:{hand:`Swing your open hand when the ring touches the ball. The ball goes where you swing. A faster swing is a harder shot.`,colour:`Swing your bright object when the ring touches the ball. The ball goes where you swing. A faster swing is a harder shot.`,mouse:`Flick the mouse or click when the ring touches the ball. The ball goes where you flick. A click near the top is a harder shot.`}},{scene:nM.strokes,title:`Forehand and backhand`,text:{hand:`Show your palm to the camera: forehand, the red side. Show the back of your hand: backhand, the black side. The bat turns with your hand.`,colour:`The game picks the side for you. Red is forehand, black is backhand. To choose it yourself, play with your hand.`,mouse:`The game picks the side for you. Red is forehand, black is backhand. To choose it yourself, play with your hand.`}},{scene:nM.serve,title:`The serve`,text:{hand:`First move your hand left or right. The ball goes with it. Hold still for a moment, then swing.`,colour:`First move your object left or right. The ball goes with it. Hold still for a moment, then swing.`,mouse:`First move the mouse left or right. The ball goes with it. Then click.`}},{scene:nM.smash,title:`Smash`,text:{hand:`Swing very fast. It is the hardest shot, and it works best on a high ball.`,colour:`Swing very fast. It is the hardest shot, and it works best on a high ball.`,mouse:`Flick the mouse very fast. It is the hardest shot, and it works best on a high ball.`}},{scene:nM.snake,title:`Snake shot`,text:{hand:`Draw a big U under the ball and end with your fingers pointing sideways or up. If they point down, it is a backhand. The ball flies very high and jumps back over the net.`,colour:`Draw a big U: drop your object, sweep sideways under the ball, and come up on the other side. The ball flies very high, lands, and jumps back over the net.`,mouse:`Hold Shift and click, or right-click. The ball flies very high, lands, and jumps back over the net.`}},{scene:nM.counter,title:`Beat a snake`,text:`It is slow, so you have time. Smash it while it is high. Do not just tap it: the spin pulls a soft hit into the net.`},{scene:nM.pairs,title:`2 v 2`,text:`The two players of a team hit in turn. The serve goes diagonally. A sign at the top shows who hits next.`}],iM=`The serve changes every ${m.serveEvery} points. ${m.points} points win, with a lead of ${m.lead}.`,aM=[[`Space`,`Hit, same as a click`,!0],[`Shift + click`,`Snake shot`,!0],[`Esc`,`Pause`,!1],[`D`,`Camera and speed numbers`,!1]],oM=(e,t)=>{let n=yj({id:`how-to`,title:`How to play`,kit:e,onClose:()=>n.hide()});n.node.classList.add(`modal-wide`);let r=rM.map(({scene:e,title:t,text:n})=>{let r=Z(`p`,{});return{node:Z(`li`,{class:`lesson`},ej(e),Z(`h3`,{},t),r),render(e){Q(r,typeof n==`string`?n:n[e])}}}),i=aM.map(([e,t,n])=>({node:Z(`li`,{class:`key-use`},Z(`kbd`,{},e),` ${t}`),mouseOnly:n})),a=Z(`li`,{class:`lesson`},ej(nM.score),Z(`h3`,{},`Score and keys`),Z(`p`,{},iM),Z(`ul`,{class:`keys`},...i.map(e=>e.node)));n.body.append(Z(`ol`,{class:`lessons`},...r.map(e=>e.node),a));let o=e=>{for(let t of r)t.render(e);for(let t of i)$(t.node,t.mouseOnly&&e!==`mouse`)};return o(t===`preview`?`mouse`:`hand`),{node:n.node,body:n.body,get open(){return n.open},show:n.show,hide:n.hide,control:o}},sM=(e,t,n)=>{let r=yj({id:`pause-panel`,title:`Paused`,kit:e,onClose:null});r.node.classList.add(`modal-small`);let i=e.button({id:`pause-camera`,label:`Set up camera again`,icon:vj.camera,onPress:()=>t.cameraSetup()});return r.body.append(Z(`div`,{class:`stack`},e.button({id:`resume`,label:`Resume`,kind:`primary`,onPress:()=>t.pause(!1)}),e.button({id:`pause-settings`,label:`Settings`,icon:vj.settings,onPress:n}),i,e.button({id:`leave`,label:`Leave the game`,onPress:()=>t.home()}))),{node:r.node,get open(){return r.open},show(e){$(i,!e),r.show()},hide:r.hide}},cM=e=>`${Math.round(e*100)} %`,lM=e=>`${e>0?`+`:``}${Math.round(e)} ms`,uM=e=>{if(e===null)return`No hits yet`;let t=Math.round(e);return Math.abs(t)<10?`Right on time`:`${Math.abs(t)} ms ${t<0?`early`:`late`}`},dM=e=>{let t=e.trim().toUpperCase();return[.../#JOIN=([A-Z0-9]+)/.exec(t)?.[1]??t].filter(e=>_.codeLetters.includes(e)).join(``).slice(0,_.codeLength)},fM=` & `,pM=e=>{let t=e.indexOf(fM);return t<0?[e]:[e.slice(0,t+3),e.slice(t+3)]},mM=e=>e.includes(fM)||e===`Computers`?`win`:`wins`,hM=e=>e.length<2?e[0]??``:`${e.slice(0,-1).join(`, `)} and ${e[e.length-1]}`,gM=(e,t,n)=>{let r=yj({id:`settings-panel`,title:`Settings`,kit:e,onClose:()=>r.hide()}),i=e.slider({id:`settings-ball-speed`,label:`Ball speed`,limits:wn.ballSpeed,low:`Slow`,high:`Fast`,show:cM,onChange:e=>t.change({ballSpeed:e})}),a=e.slider({id:`settings-window-size`,label:`Hit window`,limits:wn.windowSize,low:`Strict`,high:`Easy`,hint:`How much too early or too late you can swing and still hit.`,show:cM,onChange:e=>t.change({windowSize:e})}),o=e.slider({id:`settings-help`,label:`Aiming help`,limits:wn.help,low:`None`,high:`Full`,hint:`The game steers your shots onto the table.`,show:cM,onChange:e=>t.change({help:e})}),s=e.slider({id:`settings-volume`,label:`Volume`,limits:wn.volume,low:`Off`,high:`Loud`,show:cM,onChange:e=>t.change({volume:e})}),c=e.slider({id:`settings-camera-delay`,label:`Camera delay`,limits:wn.cameraDelay,low:`Less`,high:`More`,hint:`Good swings are often called late? Move it to More. Often called early? Move it to Less.`,show:lM,onChange:e=>t.change({cameraDelay:e})}),l=e.choice({name:`playing-hand`,label:`Playing hand`,options:[{value:`auto`,id:`hand-auto`,label:`Automatic`},{value:`right`,id:`hand-right`,label:`Right`},{value:`left`,id:`hand-left`,label:`Left`}],onChange:e=>t.change({playingHand:e})}),u=Z(`p`,{class:`hint`},`Forehand and backhand mixed up? Choose the hand that you play with.`),d=Z(`div`,{class:`hand-choice`},l.node,u),f=e.toggle({id:`settings-ring`,label:`Timing ring`,hint:`The ring that closes around the ball.`,onChange:e=>t.change({ring:e})}),p=e.toggle({id:`settings-debug`,label:`Camera and speed numbers`,hint:`A small panel for finding problems. Key: D`,onChange:e=>t.change({debug:e})}),m=e.field({id:`settings-turn-url`,label:`Server address`,placeholder:`turn:relay.example.com:3478`,onChange:e=>t.change({turnUrl:e})}),h=e.field({id:`settings-turn-user`,label:`User name`,onChange:e=>t.change({turnUser:e})}),g=e.field({id:`settings-turn-password`,label:`Password`,type:`password`,onChange:e=>t.change({turnPassword:e})}),_=e.button({id:`settings-reset`,label:`Reset to defaults`,onPress:()=>{let{ballSpeed:e,windowSize:n,help:r,volume:i,cameraDelay:a,ring:o,debug:s,playingHand:c}=tr(),l={ballSpeed:e,windowSize:n,help:r,volume:i,cameraDelay:a,ring:o,debug:s,playingHand:c};v(l),t.change(l)}}),v=e=>{e.ballSpeed!==void 0&&i.set(e.ballSpeed),e.windowSize!==void 0&&a.set(e.windowSize),e.help!==void 0&&o.set(e.help),e.volume!==void 0&&s.set(e.volume),e.cameraDelay!==void 0&&c.set(e.cameraDelay),e.playingHand!==void 0&&l.set(e.playingHand),e.control!==void 0&&$(d,n===`preview`||e.control===`mouse`),e.ring!==void 0&&f.set(e.ring),e.debug!==void 0&&p.set(e.debug),e.turnUrl!==void 0&&m.set(e.turnUrl),e.turnUser!==void 0&&h.set(e.turnUser),e.turnPassword!==void 0&&g.set(e.turnPassword)},y=Z(`p`,{class:`note`,id:`settings-match-note`},`During an online match the host's ball speed, hit window and aiming help count for everybody. You can change yours after the match.`);$(y,!0);let b=Z(`details`,{class:`advanced`},Z(`summary`,{},`Advanced: relay server for online play`),Z(`p`,{class:`hint`},`Only needed if you and your friend cannot connect directly. Enter a TURN server that you may use.`),Z(`div`,{class:`settings-grid`},m.node,h.node,g.node));return $(c.node,n===`preview`),$(b,n===`preview`),r.body.append(y,Z(`div`,{class:`settings-grid`},i.node,a.node,o.node,s.node,c.node,d,Z(`div`,{class:`switches`},f.node,p.node)),b,Z(`div`,{class:`row settings-foot`},_)),{node:r.node,get open(){return r.open},show:r.show,hide:r.hide,settings:v,lockMatch(e){$(y,!e);for(let t of[i,a,o])t.lock(e)}}},_M=.25,vM=e=>`${Math.round(e*100)} %`,yM=(e,t)=>{let n=t===`colour`?`object`:`hand`,r=e.brightness<p.dark,i=e.fps>0&&e.fps<p.slowFps,a=e.lost>_M;return[{id:`light`,label:`Light`,value:r?`Too dark`:`Good`,ok:!r,tip:`Put a lamp in front of you, not behind you.`},{id:`speed`,label:`Camera speed`,value:e.fps>0?`${Math.round(e.fps)} pictures a second`:`Measuring`,ok:!i,tip:`More light makes most cameras faster. Close other heavy apps too.`},{id:`seen`,label:t===`colour`?`Your object`:`Your hand`,value:e.seen?`In the picture`:`Not in the picture`,ok:e.seen,tip:t===`colour`?`Hold it up to the camera. If it is not found, click it again.`:`Show your open palm to the camera.`},{id:`steady`,label:`Tracking`,value:a?`Lost ${vM(e.lost)} of the time`:`Steady`,ok:!a,tip:`Keep your ${n} and forearm in the picture and swing more calmly.`}]},bM=(e,t)=>{let n=new Map;return{settle(r,i,a){let o=n.get(r)??{shown:!1,since:null};return n.set(r,o),i===o.shown?(o.since=null,o.shown):(o.since??=a,a-o.since>=(i?e:t)&&(o.shown=i,o.since=null),o.shown)}}},xM=(e,t,n)=>Math.min(n,Math.max(t,e)),SM=(e,t,n)=>{let r=Math.min(e.width/t.width,e.height/t.height),i=t.width*r,a=t.height*r;return{x:xM((n.x-e.left-(e.width-i)/2)/i,0,1),y:xM((n.y-e.top-(e.height-a)/2)/a,0,1)}},CM={unsupported:{title:`This browser cannot use the camera here`,text:`The camera works only on a safe page: an https address, or the game file opened from your own disk.`,steps:[`Open the game in a current Chrome or Edge.`,`Check that the address starts with https or file.`],on:{Mac:`Chrome is a free download from google.com/chrome.`,Windows:`Edge is already on your computer. Chrome works too.`}},denied:{title:`The camera is blocked`,text:`The browser or the computer does not let this page use the camera.`,steps:[`Click the icon at the left end of the address bar and set Camera to Allow.`,`Then press Try again.`],on:{Mac:`Open System Settings, Privacy & Security, Camera. Switch on your browser and restart it.`,Windows:`Open Settings, Privacy & security, Camera. Switch on Camera access and Let desktop apps access your camera.`}},missing:{title:`No camera found`,text:`The browser cannot find a camera on this computer.`,steps:[`Plug the camera in again, if it has a cable.`,`Then press Try again.`],on:{Mac:`The built-in camera is off while the lid is closed. Open the lid.`,Windows:`Some laptops have a camera switch, a camera key or a small cover. Check that it is open.`}},busy:{title:`Another app is using the camera`,text:`The camera is there, but the game does not get a picture.`,steps:[`Are you in a call? Switch off your video in the call. The sound can stay on.`,`Close other pages and apps that show your camera.`,`Then press Try again.`],on:{Mac:`If this does not help, close the browser and open it again.`,Windows:`Often only one app can use the camera. In a call, let the game have it.`}},tracker:{title:`The hand finder did not start`,text:`The camera works, but the part that finds your hand could not be loaded.`,steps:[`Reload the page and try again.`,`In the browser settings, under System, switch on graphics acceleration.`,`Or go back and play with a bright object. It does not need the hand finder.`],on:{Mac:`Close other heavy apps and restart the browser.`,Windows:`Update the graphics driver, for example with Windows Update.`}},stopped:{title:`The camera stopped`,text:`The picture ended in the middle. Maybe the camera was unplugged, or another app took it.`,steps:[`Check the cable, if your camera has one.`,`Are you in a call? Switch off your video in the call. The sound can stay on.`,`Then press Try again.`],on:{Mac:`The camera also stops when you close the lid.`,Windows:`The camera also stops when the computer goes to sleep.`}}},wM={unsupported:{title:`This browser cannot play online`,text:`The game needs a direct link between two browsers, and this one does not offer it.`,steps:[`Open the game in a current Chrome or Edge.`]},server:{title:`The meeting server does not answer`,text:`This server only introduces your two browsers to each other. Without it they cannot find each other.`,steps:[`Check your internet connection.`,`Wait a minute, then try again.`]},"no-room":{title:`There is no game with this code`,text:`The code is wrong, or the game was closed.`,steps:[`Compare the code with your friend, letter by letter.`,`Your friend must keep the game open while you join.`]},full:{title:`You cannot join this game now`,text:`All places are taken, or the match is already running.`,steps:[`Ask your friend to create a new game and send you the new link.`]},version:{title:`You have two different versions of the game`,text:`Both players need the same version.`,steps:[`Both of you: reload the page, or use the same game file.`,`Then try again.`]},blocked:{title:`You could not be connected`,text:`You found each other, but neither the direct way nor the relay servers worked.`,steps:[`Load the page again on both devices, then start a new game.`,`Is a VPN on? Switch it off on both devices.`,`Try another network: the same Wi-Fi for both, or a phone hotspot for one of you.`]},lost:{title:`The connection was lost`,text:`Your friend's computer does not answer any more.`,steps:[`Check your internet connection.`,`Then create a new game, or join again.`]},left:{title:`Your friend left the game`,text:`The game is over on the other side.`,steps:[`Create a new game and send the new code.`]}},TM={hand:`The camera sees your open hand. You hold nothing.`,colour:`Hold something bright, like a red cup. Good for a slow computer.`,mouse:`Flick the mouse to swing, or click. No camera needed.`},EM=(e=navigator.userAgent)=>e.includes(`Windows`)?`Windows`:`Mac`,eN=(e,t)=>{let n=Z(`div`,{class:`slot`,id:e});return{node:n,hold(e){e&&e.parentElement===n||(n.querySelector(`canvas`)?.remove(),e&&(e.classList.add(`slot-picture`),e.setAttribute(`role`,`img`),e.setAttribute(`aria-label`,t),n.prepend(e)))}}},tN=[`Show your open palm to the camera.`,`Put a lamp in front of you, not behind you.`,`Sit or stand so that your hand and forearm fit in the picture.`,`Keep your other hand out of the picture.`,`Swing across the picture, not towards the screen.`,`Short, calm swings work best.`],nN=({cameras:e,cameraId:t,stats:n})=>[n.cameraInUse,t].find(t=>e.some(e=>e.id===t))??``,rN=[`light`,`speed`,`seen`,`steady`],iN=()=>{let e=bM(700,1200),t=rN.map(e=>{let t=Z(`span`,{class:`check-label`}),n=Z(`span`,{class:`check-value`}),r=Z(`span`,{class:`check-tip`}),i=Z(`span`,{class:`check-mark`,"aria-hidden":`true`},ej(vj.tick),ej(vj.warning));return{id:e,node:Z(`li`,{class:`check`,id:`check-${e}`,"data-ok":`true`},i,t,n,r),label:t,value:n,tip:r,shownValue:``}});return{node:Z(`ul`,{class:`checks`,"aria-label":`Camera check`},...t.map(e=>e.node)),render(n){let r=performance.now(),i=yM(n.stats,n.control);t.forEach((t,a)=>{let o=i[a],s=e.settle(o.id,!o.ok,r);s===!o.ok&&(t.shownValue=o.value),tj(t.node,`ok`,String(!s)),Q(t.label,o.label),Q(t.value,t.shownValue),Q(t.tip,s?o.tip:``),$(t.tip,!s);let c=n.control===`colour`&&!n.colourPicked;$(t.node,c&&(o.id===`seen`||o.id===`steady`))})}}},aN=3,oN=(e,t)=>{let n=!1,r=Z(`h3`,{class:`calibration-title`,role:`status`}),i=Z(`p`,{class:`calibration-text`}),a=Z(`div`,{class:`calibration-balls`,"aria-hidden":`true`}),o=Z(`div`,{class:`meter-fill`}),s=Z(`div`,{class:`meter`},Z(`div`,{class:`meter-track`},o,Z(`div`,{class:`meter-limit`},Z(`span`,{},`Fast enough`)))),c=e.button({id:`camera-skip`,label:`Skip this`,kind:`quiet`,onPress:()=>n?t.calibrate():t.cameraDone()});return s.style.setProperty(`--limit`,String(1/aN)),{node:Z(`div`,{class:`calibration`},r,a,i,s,c),render(e,t){n=e.step===`done`;let l={waiting:`Set your swing`,still:`Hold your ${t} still`,swing:`Make ${e.needed} easy swings`,done:`Your swing is set`},u={waiting:`Show your ${t} to the camera to begin.`,still:`One moment. The game measures your still ${t}.`,swing:`${Math.min(e.swings,e.needed)} of ${e.needed} done. Swing across the picture, as in the game.`,done:`Everything is ready. Press Continue.`};Q(r,l[e.step]),Q(i,u[e.step]),a.childElementCount!==e.needed&&a.replaceChildren(...Array.from({length:e.needed},()=>Z(`i`))),[...a.children].forEach((t,r)=>t.classList.toggle(`is-in`,n||r<e.swings));let d=e.limit>0?e.lastSpeed/(e.limit*aN):0;o.style.transform=`scaleX(${Math.min(1,Math.max(0,d)).toFixed(3)})`,o.classList.toggle(`is-fast`,e.lastSpeed>=e.limit),s.classList.toggle(`is-idle`,e.step!==`swing`),rj(c,n?`Do it again`:`Skip this`)}}},sN=()=>{let e=Z(`p`,{class:`problem-text`}),t=Z(`ol`,{class:`steps`}),n=Z(`dl`,{class:`systems`}),r=``;return{node:Z(`div`,{class:`problem`,role:`alert`},e,t,n),render(i){let a=i.problem??`stopped`;if(a===r)return;r=a;let o=CM[a],s=EM()===`Mac`?[`Mac`,`Windows`]:[`Windows`,`Mac`];Q(e,o.text),t.replaceChildren(...o.steps.map(e=>Z(`li`,{},e))),n.replaceChildren(...s.flatMap(e=>[Z(`dt`,{},`On ${e}`),Z(`dd`,{},o.on[e])]))}}},cN=({kit:e,events:t})=>{let n=!1,r=null,i={x:.5,y:.5},a=eN(`camera-slot`,`Your camera picture, like a mirror`),o=Z(`div`,{class:`slot-cover`}),s=Z(`p`,{class:`slot-title`}),c=Z(`p`,{class:`slot-text`}),l=Z(`div`,{class:`loading-fill`}),u=Z(`div`,{class:`loading`,role:`progressbar`,"aria-label":`Loading`},l);o.append(ej(vj.camera),s,c,u);let d=Z(`p`,{class:`slot-note`}),f=Z(`div`,{class:`slot-cross`,"aria-hidden":`true`});a.node.append(o,f,d);let m=e=>{i=e,t.press(),t.pickColour(e)};a.node.addEventListener(`click`,e=>{n&&r&&e.detail!==0&&m(SM(r.getBoundingClientRect(),r,{x:e.clientX,y:e.clientY}))});let h=()=>{f.style.left=`${i.x*100}%`,f.style.top=`${i.y*100}%`};h(),a.node.addEventListener(`keydown`,e=>{if(!n)return;let t={ArrowLeft:{x:-.02,y:0},ArrowRight:{x:.02,y:0},ArrowUp:{x:0,y:-.02},ArrowDown:{x:0,y:.02}}[e.key];t&&(i={x:Math.min(1,Math.max(0,i.x+t.x)),y:Math.min(1,Math.max(0,i.y+t.y))},h(),e.preventDefault()),(e.key===`Enter`||e.key===` `)&&(m(i),e.preventDefault())});let g=Z(`h2`,{tabindex:`-1`},`Set up your camera`),_=Z(`select`,{id:`camera-choice`});_.addEventListener(`change`,()=>t.change({cameraId:_.value}));let v=Z(`div`,{class:`field camera-choice`},Z(`label`,{for:`camera-choice`},`Camera`),_),y=``,b=``,x=iN(),S=oN(e,t),C=sN(),w=Z(`div`,{class:`tips`},Z(`h3`,{},`For a good picture`),Z(`ul`,{},...tN.map(e=>Z(`li`,{},e)))),T=e.button({id:`camera-continue`,label:`Continue`,kind:`primary`,onPress:()=>t.cameraDone()}),E=e.button({id:`camera-retry`,label:`Try again`,kind:`primary`,onPress:()=>t.cameraRetry()}),D=e.button({id:`camera-mouse`,label:`Use the mouse`,kind:`line`,icon:vj.mouse,onPress:()=>t.useControl(`mouse`)}),O=e.button({id:`camera-back`,label:`Back`,kind:`quiet`,icon:vj.back,onPress:()=>t.back()}),k=Z(`div`,{class:`camera-picture`},a.node),A=Z(`section`,{class:`screen camera`,"aria-label":`Camera`,"data-stage":`off`},k,Z(`div`,{class:`camera-side`},g,v,C.node,w,x.node,S.node,Z(`div`,{class:`actions`},T,E,D,O))),j=e=>{let t={off:`The camera is off`,asking:`May the game use your camera?`,loading:`Getting ready to find your hand`,running:``,failed:e.problem?CM[e.problem].title:`The camera stopped`},n={off:``,asking:`Your browser asks you now. Choose Allow. The picture never leaves this computer.`,loading:`${Math.round(e.loaded*100)} % loaded. The first time can take a minute.`,running:``,failed:``};$(o,e.stage===`running`),Q(s,t[e.stage]),Q(c,n[e.stage]),$(u,e.stage!==`loading`),l.style.transform=`scaleX(${Math.min(1,Math.max(0,e.loaded))})`,u.setAttribute(`aria-valuenow`,String(Math.round(e.loaded*100)))},M=e=>{if(n=e.control===`colour`&&e.stats.stage===`running`,Q(d,e.colourPicked?`Not right? Click your object again.`:`Click your object in the picture`),$(d,!n),tj(a.node,`picking`,String(n)),tj(a.node,`picked`,String(e.colourPicked)),n&&!a.node.hasAttribute(`tabindex`)&&(a.node.tabIndex=0,a.node.setAttribute(`role`,`button`),a.node.setAttribute(`aria-label`,`Choose your object. Click it, or move with the arrow keys and press Enter.`)),!n&&a.node.hasAttribute(`tabindex`))for(let e of[`tabindex`,`role`,`aria-label`])a.node.removeAttribute(e)},N=e=>{let t=nN(e),n=e.cameras.map((e,t)=>({id:e.id,label:e.label||`Camera ${t+1}`}));t||n.unshift({id:``,label:`Choose a camera`});let r=n.map(({id:e,label:t})=>e+t).join(`|`),i=r!==y;i&&_.replaceChildren(...n.map(({id:e,label:t})=>Z(`option`,{value:e},t))),(i||t!==b||document.activeElement!==_)&&(_.value=t),y=r,b=t,$(v,e.cameras.length<2)};return{node:A,hold(e){r=e,a.hold(e)},render(e){let{stats:t}=e,n=t.stage===`running`,i=t.stage===`failed`,a=e.control===`colour`&&!e.colourPicked;tj(A,`stage`,t.stage),j(t),M(e),N(e),i&&C.render(t),$(C.node,!i),$(x.node,!n),n&&x.render(e),$(S.node,!n||a),n&&S.render(e.calibration,e.control===`colour`?`object`:`hand`),$(T,i),$(E,!i),T.disabled=!n||a,$(w,i),n&&w.parentElement!==k&&k.append(w),!n&&w.parentElement===k&&C.node.after(w),k.style.setProperty(`--shape`,r&&r.width&&r.height?`${r.width} / ${r.height}`:`${p.width} / ${p.height}`)}}},lN=1800,uN=async(e,t)=>{try{return await navigator.clipboard.writeText(e),!0}catch{let e=document.createRange();e.selectNodeContents(t);let n=getSelection();return n?.removeAllRanges(),n?.addRange(e),!1}},dN=e=>{let t=Z(`div`,{id:e,class:`room-code`,role:`img`});return{node:t,show(e){t.textContent!==e&&(t.replaceChildren(...[...e].map(e=>Z(`span`,{},e))),t.setAttribute(`aria-label`,`Code: ${[...e].join(` `)}`))}}},fN=(e,{id:t,primary:n,icon:r,fallback:i})=>{let a=``,o=``,s=0,c=e.button({id:t,label:``,kind:n?`primary`:`line`,icon:r,onPress:()=>void l()}),l=async()=>{let e=await uN(o,i);clearTimeout(s),rj(c,e?`Copied`:`Copy it by hand`),s=window.setTimeout(()=>{s=0,rj(c,a)},lN)};return{node:c,offer(e,t){a=e,o=t,s===0&&rj(c,a)}}},pN=({kit:e,events:t,joinCode:n})=>{let r={step:`choose`,status:`closed`,code:``,link:``,problem:null,players:2},i=!1,a=e.field({id:`player-name`,label:`Your name`,placeholder:`Your friends see this name`,maxLength:24,onChange:e=>t.change({name:e})}),o=e.button({id:`join-game`,label:`Join`,kind:`primary`,onPress:()=>l()}),s=Z(`input`,{id:`join-code`,type:`text`,class:`code-input`,autocomplete:`off`,autocapitalize:`characters`,spellcheck:`false`,"aria-label":`The ${_.codeLength} letters from your friend`,placeholder:`ABC23`}),c=()=>{s.value=dM(s.value),o.disabled=s.value.length!==_.codeLength},l=()=>{s.value.length===_.codeLength&&(t.join(s.value),y())};c(),s.addEventListener(`input`,c);let u=(n,r,i,a)=>{let o=e.button({id:n,label:r,kind:`primary`,onPress:()=>t.host(a)});return o.append(Z(`span`,{class:`button-note`},i)),o},d=Z(`div`,{class:`host-buttons`},u(`host-game`,`Create 1 v 1`,`2 players`,2),u(`host-doubles`,`Create 2 v 2`,`up to 4 players`,4)),f=Z(`form`,{class:`join-form`},s,o);f.addEventListener(`submit`,e=>{e.preventDefault(),l()});let p=Z(`div`,{class:`friend-way`},Z(`h3`,{},`You start`),Z(`p`,{},`Create a game. You get a link for your friends.`),d),m=Z(`div`,{class:`friend-way`},Z(`h3`,{},`A friend started`),Z(`p`,{},`Open the link from your friend, or type the ${_.codeLength} letters.`),f),h=e.button({id:`accept-invite`,label:`Join the game`,kind:`primary`,onPress:()=>l()}),g=Z(`div`,{class:`friend-choose`},a.node,h,p,m),v=()=>{$(h,!i),$(p,i),$(m,i)},y=()=>{i=!1,v()},b=e=>{s.value=e,c(),i=s.value.length===_.codeLength,v()};b(n);let x=dN(`room-code`),S=fN(e,{id:`copy-code`,primary:!1,icon:vj.copy,fallback:x.node}),C=fN(e,{id:`friend-copy-link`,primary:!0,icon:vj.link,fallback:x.node}),w=Z(`p`,{class:`lead`}),T=Z(`div`,{class:`friend-code`},w,x.node,Z(`div`,{class:`row`},C.node,S.node)),E=Z(`p`,{class:`progress-text`,role:`status`,id:`friend-status`}),D=Z(`div`,{class:`progress`},Z(`span`,{class:`bouncer`,"aria-hidden":`true`},Z(`i`)),E),O=Z(`h3`,{}),k=Z(`p`,{}),A=Z(`ol`,{class:`steps`}),j=Z(`p`,{class:`trouble`}),M=e.button({id:`friend-retry`,label:`Try again`,kind:`primary`,onPress:()=>{r.problem===`no-room`?N():r.step===`joining`?t.join(r.code||s.value):t.host(r.players)}}),N=()=>{y(),t.back(),$(g,!1),s.focus(),s.select()},P=M.querySelector(`.button-label`),ee=Z(`div`,{class:`problem net-problem`,role:`alert`,id:`net-problem`},O,k,A,j,Z(`div`,{class:`row`},M)),te=Z(`h2`,{tabindex:`-1`},`Play with friends`),ne=Z(`section`,{class:`screen friend`,"aria-label":`Play with friends`},Z(`div`,{class:`column`},te,ee,g,T,D,Z(`div`,{class:`actions`},e.button({id:`friend-back`,label:`Back`,kind:`quiet`,icon:vj.back,onPress:()=>{y(),t.back()}})))),re=({step:e,status:t,code:n,players:r})=>{let i=t===`opening`||t===`closed`;if(e===`joining`)return`${i?`Looking for`:`Connecting to`} game ${n||s.value}…`;if(i)return`Getting a code for you…`;let a=r===4;return t===`waiting`?`Waiting for your ${a?`friends`:`friend`}. Keep this page open.`:`${a?`A`:`Your`} friend is here. Connecting…`},ie=({step:e,players:t})=>e===`hosting`?t===4?`Your 2 v 2 game`:`Your 1 v 1 game`:e===`joining`?`Join a game`:i?`Your friend is waiting`:`Play with friends`;return{node:ne,invite:b,settings(e){a.set(e.name)},render(e){r=e;let{step:t,status:n,problem:i}=r,a=r.players===4?`friends`:`friend`,o=t!==`choose`&&!i;if($(g,t!==`choose`),$(D,!o),$(T,t!==`hosting`||r.code===``||i!==null),Q(w,r.link?`Send your ${a} the link, or tell them this code:`:`Give this code to your ${a}:`),x.show(r.code),S.offer(`Copy code`,r.code),C.offer(`Copy link`,r.link),$(C.node,r.link===``),Q(E,re(r)),Q(te,ie(r)),D.classList.toggle(`is-waiting`,n===`waiting`),$(ee,i===null),!i)return;let s=wM[i];Q(O,s.title),Q(k,s.text),A.replaceChildren(...s.steps.map(e=>Z(`li`,{},e))),Q(j,r.trouble??``),$(j,!r.trouble),$(M,t===`choose`||i===`unsupported`),Q(P,i===`no-room`?`Type the code again`:`Try again`)}}},mN=[0,1,2,3],hN=0,gN=[``,`One more friend`,`Two more friends`,`Three more friends`],_N=[[`gentle`,`Gentle`],[`steady`,`Steady`],[`fierce`,`Fierce`]],vN=({kind:e,ready:t},n)=>e===`computer`?`Open place`:n?t?`You: ready`:`You: not ready`:t?`Ready`:`Not ready`,yN=e=>{let t=Z(`span`,{class:`place-name`}),n=Z(`span`,{class:`place-state`}),r=Z(`div`,{class:`place`,id:`place-${e}`,"data-ready":`false`,"data-kind":`player`},Z(`span`,{class:`place-ball`,"aria-hidden":`true`}),t,n);return{node:r,render(e,i){let a=e.kind===`computer`;Q(t,a?`Computer`:e.name||(i?`You`:`Friend`)),Q(n,vN(e,i)),tj(r,`ready`,String(e.ready&&!a)),tj(r,`kind`,e.kind),tj(r,`you`,String(i))}}},bN=({places:e,you:t})=>{let n=e.filter((e,n)=>n!==t&&e.kind===`player`),r=e=>e.name||`your friend`;return{you:e[t],others:n.map(r),waiting:n.filter(e=>!e.ready).map(r),open:e.filter(e=>e.kind===`computer`).length}},xN=({you:e,waiting:t,others:n},r)=>{if(e.ready)return t.length>0?`Waiting for ${hM(t)}.`:`Here we go.`;if(n.length>0&&t.length===0){let[e,t]=n.length>1?[`are`,`wait`]:[`is`,`waits`];return`${hM(n)} ${e} ready and ${t} for you.`}return r===2?`The match starts when you are both ready.`:n.length>0?`The match starts when everybody who joined is ready.`:`Nobody has joined yet. The match can start as soon as one friend is here.`},SN=({you:e,waiting:t,others:n,open:r},i)=>e.ready?`Wait, not ready`:i===2||t.length>0||n.length===0?`I'm ready`:r>0?`Start now`:`Start the match`,CN=({kit:e,events:t,openSettings:n})=>{let r=!1,i=null,a=null,o=``,s=mN.map(yN),c=Z(`div`,{class:`half`,role:`group`,"aria-label":`Your team`}),l=Z(`div`,{class:`half`,role:`group`,"aria-label":`The other team`}),u=Z(`h2`,{tabindex:`-1`},`You are connected`),d=Z(`p`,{class:`lead`,role:`status`}),f=Z(`p`,{class:`lobby-rules`}),p=e.button({id:`lobby-settings`,label:`Change settings`,kind:`quiet`,icon:vj.settings,onPress:n}),m=e.button({id:`ready`,label:`I'm ready`,kind:`primary`,onPress:()=>t.ready(!r)}),h=dN(`lobby-code`),g=fN(e,{id:`copy-link`,primary:!0,icon:vj.link,fallback:h.node}),_=Z(`p`,{class:`invite-text`,role:`status`}),v=Z(`div`,{class:`lobby-invite`},_,Z(`div`,{class:`invite-row`},g.node,h.node)),y=e.button({id:`mix-teams`,label:`Change teams`,kind:`line`,icon:vj.swap,onPress:()=>t.mixTeams()}),b=e.choice({name:`lobby-level`,label:`How strong is the computer?`,options:_N.map(([e,t])=>({value:e,label:t,id:`lobby-level-${e}`})),onChange:e=>t.lobbyLevel(e)}),x=Z(`div`,{class:`court`},c,Z(`div`,{class:`court-net`,"aria-hidden":`true`}),l),S=({players:e,you:t})=>{let n=`${e} ${t}`;if(n===o)return;o=n;let r=n=>s[O(t,e,n)].node,i=e===4;c.replaceChildren(r(0),...i?[r(2)]:[]),l.replaceChildren(r(1),...i?[r(3)]:[]),tj(x,`players`,String(e))},C=()=>{let e=i?.players===4,t=a?`Ball speed ${cM(a.ballSpeed)}, hit window ${cM(a.windowSize)}. `:``,n=e?`everybody`:`both`,r=e&&i?.places[hN]?.name||`Your friend`,o=e?`Your ball speed and hit window count for everybody.`:`${t}You are the host, so your ball speed and hit window count for both.`;Q(f,i?.host?o:`${r} is the host. The host's ball speed and hit window count for ${n}.`),$(p,!i?.host)},w=(e,t)=>{let n=e.host&&e.players===4&&t.open>0&&e.code!==``;$(v,!n);let r=t.open>1?`Computers play the open places.`:`A computer plays the open place.`;Q(_,`${gN[t.open]} can join. ${r}`),h.show(e.code),g.offer(e.link?`Copy link`:`Copy code`,e.link||e.code),ij(m,n?`line`:`primary`)},T=Z(`div`,{class:`column`},u,x,v,b.node,Z(`div`,{class:`lobby-start`},d,Z(`div`,{class:`row`},m,y)),f,Z(`div`,{class:`actions`},e.button({id:`lobby-back`,label:`Leave`,kind:`quiet`,icon:vj.back,onPress:()=>t.back()}),p));return{node:Z(`section`,{class:`screen lobby`,"aria-label":`The players`},T),settings(e){a=e,C()},render(e){i=e;let t=e.players===4,n=bN(e);r=n.you.ready,S(e),e.places.forEach((t,n)=>s[n].render(t,n===e.you)),Q(u,t&&e.host?`Your 2 v 2 game`:`You are connected`),tj(T,`players`,String(e.players)),rj(m,SN(n,e.players)),m.disabled=t&&n.others.length===0,m.setAttribute(`aria-pressed`,String(r)),tj(m,`on`,String(r)),Q(d,xN(n,e.players));let a=t&&e.host;b.set(e.level),$(b.node,!a||n.open===0),$(y,!a||n.others.length===0),w(e,n),C()}}},wN=(e,t)=>{let n=e.slider({id:`ball-speed`,label:`Ball speed`,limits:wn.ballSpeed,low:`Slow`,high:`Fast`,show:cM,onChange:e=>t.change({ballSpeed:e})}),r=e.slider({id:`window-size`,label:`Hit window`,limits:wn.windowSize,low:`Strict`,high:`Easy`,show:cM,onChange:e=>t.change({windowSize:e})}),i=Z(`strong`,{id:`practice-hits`}),a=Z(`strong`,{id:`practice-timing`}),o=e.button({id:`fit-timing`,label:`Fit to my timing`,onPress:()=>t.fitTiming()}),s=Z(`div`,{class:`practice-timing`},Z(`p`,{},`Average timing `,a),o),c=Z(`div`,{class:`practice-inside`,id:`practice-inside`},n.node,r.node,s),l=Z(`button`,{type:`button`,class:`practice-fold`,id:`practice-fold`,"aria-controls":`practice-inside`},Z(`span`,{},`Hits `,i),Z(`span`,{class:`sr`},`Practice settings`),ej(vj.down)),u=e=>{l.setAttribute(`aria-expanded`,String(e)),$(c,!e)};return l.addEventListener(`click`,()=>{t.press(),u(l.getAttribute(`aria-expanded`)!==`true`)}),u(matchMedia(`(min-width: 900px) and (min-height: 560px)`).matches),{node:Z(`aside`,{class:`practice`,"aria-label":`Practice settings`},l,c),settings(e){n.set(e.ballSpeed),r.set(e.windowSize),$(s,e.control===`mouse`)},render(e){Q(i,`${e.hits} of ${e.balls}`),Q(a,uM(e.averageOffset)),o.disabled=e.averageOffset===null}}},TN=460,EN=e=>{let t=Z(`span`,{class:`flip-number`,id:e,"data-value":`0`},`0`),n=Z(`div`,{class:`flip`},Z(`div`,{class:`flip-card flip-next`,"aria-hidden":`true`}),Z(`div`,{class:`flip-card`},t),Z(`div`,{class:`flip-rings`,"aria-hidden":`true`},Z(`i`),Z(`i`)));return{node:n,set(e){let r=t.dataset.value??``,i=String(e);if(r===i||(tj(t,`value`,i),Q(t,i),nj()))return;let a=Z(`div`,{class:`flip-card flip-leaving`,"aria-hidden":`true`},Z(`span`,{class:`flip-number`},r));n.append(a),setTimeout(()=>a.remove(),TN)}}},eP=(e,t)=>{let n=e.map((e,t)=>{let n=EN(e),r=Z(`span`,{class:`board-label`}),i=Z(`span`,{class:`board-ball`,title:`Serves`},Z(`span`,{class:`sr`},`Serves: `));return{node:Z(`div`,{class:`board-side board-${t===0?`left`:`right`}`},n.node,Z(`div`,{class:`board-plate`},i,r)),card:n,label:r,ball:i}}),r=Z(`div`,{class:`board board-${t}`,role:`group`,"aria-label":t===`practice`?`Practice`:`Score`},...n.map(e=>e.node));return{node:r,render(e,t){r.classList.toggle(`has-pairs`,[e,t].some(e=>pM(e.label).length>1)),[e,t].forEach((e,t)=>{let r=n[t];r.card.set(e.value);let i=pM(e.label);r.label.textContent!==e.label&&r.label.replaceChildren(...i.map(e=>Z(`span`,{},e))),r.label.classList.toggle(`is-long`,Math.max(...i.map(e=>e.length))>11),r.label.title=e.label,$(r.ball,!e.serving)})}}},tP=1200,nP=17,rP={perfect:`Perfect`,good:`Good`,early:`Early`,late:`Late`},iP=1.25,aP=({word:e,power:t,dir:n,snake:r})=>r?`snake`:e!==`early`&&e!==`late`&&n&&t>=o.smash?`smash`:e??``,oP=e=>{let t=aP(e);return t===`snake`?`Snake!`:t===`smash`?`Smash!`:e.word?rP[e.word]:``},sP={forehand:`Forehand`,backhand:`Backhand`},cP=e=>e===`You`?`You serve`:`${e} serves`,lP=(e,t,n)=>{nj()||e.animate(t,{duration:n,easing:`cubic-bezier(0.2, 1.2, 0.4, 1)`})},uP=()=>{let e=Z(`p`,{class:`banner-text`,id:`banner`}),t=Z(`p`,{class:`banner-detail`,id:`banner-detail`}),n=Z(`div`,{class:`banner-plate`},e,t),r=Z(`div`,{class:`banner`,role:`status`},n),i=0,a=``,o=()=>{a=``,n.classList.remove(`is-shown`),Q(e,``),Q(t,``)};return{node:r,render(r){if(clearTimeout(i),!r){o();return}Q(e,r.text),Q(t,r.detail),e.style.setProperty(`--shrink`,String(Math.min(1,nP/r.text.length))),$(t,r.detail===``),tj(n,`tone`,r.tone),n.classList.add(`is-shown`);let s=`${r.tone} ${r.text} ${r.detail}`;s!==a&&lP(n,[{transform:`scale(0.7)`,opacity:0},{transform:`scale(1)`,opacity:1}],260),a=s,r.hold>0&&(i=window.setTimeout(o,r.hold))}}},dP=()=>{let e=Z(`p`,{class:`timing-word`,id:`timing`}),t=Z(`p`,{class:`timing-stroke`,id:`stroke`}),n=Z(`i`,{class:`timing-ball`}),i=Z(`div`,{class:`timing-scale`,"aria-hidden":`true`},Z(`span`,{},`Early`),Z(`div`,{class:`timing-line`},n),Z(`span`,{},`Late`)),a=Z(`span`,{class:`timing-arrow`,id:`swing-arrow`},ej(vj.swing)),o=Z(`i`,{class:`timing-force`,id:`swing-force`}),s=Z(`div`,{class:`timing-swing`,"aria-hidden":`true`},a,Z(`div`,{class:`timing-power`},o)),c=Z(`div`,{class:`timing`,role:`status`},t,e,s,i),l=0,u=r.window/2,d=()=>{c.classList.remove(`is-shown`),Q(e,``)};return{node:c,reach(e){u=e},render(r){if(clearTimeout(l),!r){d();return}let f=oP(r),p=e.textContent!==f||!c.classList.contains(`is-shown`);Q(e,f),tj(c,`word`,aP(r)),Q(t,r.stroke?sP[r.stroke]:``),$(t,r.stroke===null),$(i,r.word===null),s.style.visibility=r.dir?``:`hidden`,r.dir&&(a.style.rotate=`${Math.atan2(r.dir.x,r.dir.y)}rad`,o.style.width=`${Math.min(1,r.power/iP)*100}%`);let m=Math.min(1,Math.max(-1,r.offset/u));n.style.left=`${50+m*50}%`,c.classList.add(`is-shown`),p&&lP(e,[{transform:`scale(0.6)`},{transform:`scale(1)`}],220),l=window.setTimeout(d,tP)}}},fP=(e,t)=>{let n=eP([`score-0`,`score-1`],`match`),i=eP([`practice-streak`,`practice-best`],`practice`),a=Z(`p`,{class:`server-name`,id:`server-name`}),o=Z(`span`,{class:`turn-name`}),s=Z(`span`,{class:`turn-word`}),c=Z(`p`,{class:`turn`,id:`turn`},o,s),l=uP(),u=dP(),d=wN(e,t),f=eN(`play-camera`,`Your camera picture, like a mirror`),p=Z(`p`,{class:`unseen`,role:`status`}),m=Z(`div`,{class:`corner`},p,f.node),h=bM(600,250),g=e.button({id:`pause`,label:`Pause`,icon:vj.pause,onPress:()=>t.pause(!0)}),_=Z(`section`,{class:`screen play`,"aria-label":`Game`},Z(`div`,{class:`play-top`},c,n.node,i.node,a),g,l.node,u.node,d.node,m);return $(c,!0),$(a,!0),$(i.node,!0),$(d.node,!0),$(m,!0),$(p,!0),{node:_,settings(e){d.settings(e),u.reach(Math.max(r.minWindow,r.window*e.windowSize)/2)},hold(e){f.hold(e),$(m,e===null)},camera(e){let{stats:t}=e,n=t.stage!==`running`,r=h.settle(`seen`,n||!t.seen,performance.now()),i=e.control===`colour`?`object`:`hand`;Q(p,n?`The camera is off`:`Your ${i} is not in the picture`),$(p,!r),tj(m,`seen`,String(!r))},score(e){$(n.node,e.mode===`practice`),Q(a,cP(e.serverName)),$(a,e.mode===`practice`||e.players===2);let t=T(e.you);n.render({label:e.names[e.you],value:e.score[e.you],serving:e.server===e.you},{label:e.names[t],value:e.score[t],serving:e.server===t})},practice(e){$(d.node,e===null),$(i.node,e===null),e&&($(n.node,!0),$(a,!0),d.render(e),i.render({label:`In a row`,value:e.streak,serving:!1},{label:`Best`,value:e.best,serving:!1}))},banner:l.render,timing:u.render,turn(e){$(c,e===null),e&&(Q(o,e.you?`You`:e.name),Q(s,e.you?`hit next`:`hits next`),tj(c,`you`,String(e.you)))}}},pP=(e,t)=>{let n=null,r=Z(`h2`,{tabindex:`-1`,id:`result-title`}),i=eP([`result-score-0`,`result-score-1`],`result`),a=e=>{let t=Z(`dd`,{});return{value:t,node:Z(`div`,{class:`fact`},t,Z(`dt`,{},e))}},o=a(`Longest rally`),s=a(`Your perfect hits`),c=a(`Rallies`),l=Z(`p`,{class:`lead`,role:`status`,id:`rematch-note`}),u=e.button({id:`rematch`,label:`Play again`,kind:`primary`,onPress:()=>n?.mode===`online`?t.rematch():t.again()}),d=e.button({id:`home`,label:`Main menu`,kind:`line`,onPress:()=>t.home()}),f=Z(`section`,{class:`screen result`,"aria-label":`Result`},Z(`div`,{class:`result-column`},r,i.node,Z(`dl`,{class:`facts`},o.node,s.node,c.node),l,Z(`div`,{class:`row`},u,d)));return{node:f,render(e){n=e;let t=T(n.you),a=n.names[t];tj(f,`won`,String(n.won)),Q(r,n.won?`You win!`:`${a} ${mM(a)}`);let d=(r.textContent??``).split(/[\s-]+/);r.style.setProperty(`--longest`,String(Math.max(...d.map(e=>e.length)))),i.render({label:n.names[n.you],value:n.score[n.you],serving:!1},{label:a,value:n.score[t],serving:!1}),Q(o.value,String(n.longestRally)),Q(s.value,String(n.perfect)),Q(c.value,String(n.rallies));let p=n.mode===`online`,m=n.waitingFor||(n.friendWantsRematch?``:a),h=p&&n.youWantRematch&&m!==``,g=p&&n.friendWantsRematch&&!n.youWantRematch;rj(u,p?`Rematch`:`Play again`),u.disabled=p&&n.youWantRematch;let _=mM(a)===`win`?`A friend`:a;Q(l,h?`Waiting for ${m}…`:g?`${_} wants a rematch`:``),$(l,!h&&!g)}}},mP=[[`gentle`,`Gentle`],[`steady`,`Steady`],[`fierce`,`Fierce`]],hP=`A match to ${m.points} points, 1 v 1 or 2 v 2`,gP=`You and a computer partner against two computers.`,_P=(e,t,n,r,i,a)=>{let o=Z(`button`,{type:`button`,id:t,class:`way-button`},ej(e),Z(`span`,{class:`way-title`},n),Z(`span`,{class:`way-text`},r));return o.addEventListener(`click`,()=>{i.press(),a()}),o},vP=({kit:e,edition:t,events:n,openSettings:r,openHowTo:i})=>{let a=t===`preview`,o=2,s=Z(`p`,{class:`levels-text`,id:`computer-2v2-text`,role:`status`},gP),c=e=>{o=e===`4`?4:2,$(s,o===2)},l=e.choice({name:`computer-players`,label:`How many players?`,options:[{value:`2`,id:`computer-1v1`,label:`1 v 1`},{value:`4`,id:`computer-2v2`,label:`2 v 2`}],onChange:c});l.set(`2`),c(`2`);let u=Z(`div`,{class:`levels-row`,role:`group`,"aria-label":`How strong?`});for(let[t,r]of mP)u.append(e.button({id:`level-${t}`,label:r,kind:`line`,onPress:()=>n.computer(t,o)}));let d=Z(`div`,{class:`levels`,id:`levels`},l.node,s,u),f=_P(tM.practice,`play-practice`,`Practice`,`Ball after ball, at your own speed`,n,()=>n.practice()),p=_P(tM.computer,`play-computer`,`Play the computer`,hP,n,()=>{h(d.hidden===!0),d.hidden||d.querySelector(`input:checked`)?.focus()}),m=p.querySelector(`.way-text`),h=e=>{d.hidden=!e,p.setAttribute(`aria-expanded`,String(e)),$(m,e)};p.setAttribute(`aria-controls`,`levels`),h(!1);let g=_P(tM.friend,`play-friend`,`Play with friends`,`1 v 1 or 2 v 2, each at home`,n,()=>n.friend());g.disabled=a;let _=Z(`p`,{class:`control-help`,id:`control-help`}),v=e=>Q(_,TM[e]),y=e.choice({name:`control`,label:`Play with`,options:[{value:`hand`,id:`control-hand`,label:`Hand`,note:`camera`,icon:vj.hand},{value:`colour`,id:`control-colour`,label:`Bright object`,note:`camera`,icon:vj.colour},{value:`mouse`,id:`control-mouse`,label:`Mouse`,icon:vj.mouse}],onChange:e=>{v(e),n.useControl(e)}});a&&y.lock([`hand`,`colour`]);let b=Z(`section`,{class:`screen start`,"aria-label":`Start`},Z(`div`,{class:`start-column`},Z(`header`,{class:`start-head`},Z(`h1`,{tabindex:`-1`},Z(`span`,{},`Camera `),Z(`span`,{},`ping pong`)),Z(`p`,{class:`pitch`},`Online table tennis. Your bare hand is the bat.`)),Z(`div`,{class:`ways`},Z(`div`,{class:`way`},f),Z(`div`,{class:`way way-levels`},p,d),Z(`div`,{class:`way`},g)),Z(`div`,{class:`start-control`},y.node,_),Z(`nav`,{class:`start-more`,"aria-label":`More`},e.button({id:`open-how-to`,label:`How to play`,kind:`quiet`,icon:vj.help,onPress:i}),e.button({id:`open-settings`,label:`Settings`,kind:`quiet`,icon:vj.settings,onPress:r}))));return a&&(b.querySelector(`.start-control`)?.append(Z(`p`,{class:`notice`,id:`preview-note`},ej(vj.camera),Z(`span`,{},`Camera and online play need the full version. This preview uses the mouse.`))),g.setAttribute(`aria-describedby`,`preview-note`),_.hidden=!0),{node:b,settings(e){let t=a?`mouse`:e.control;y.set(t),v(t)},fold(){h(!1)}}},yP=e=>e instanceof HTMLElement&&e.matches(`input:not([type=range], [type=radio], [type=checkbox]), select, textarea`),bP=({root:e,edition:t,settings:n,joinCode:r,events:i})=>{let a=`start`,o=`practice`,s=n,c=null,l=!1,u=null,d=aj(i),f=Z(`canvas`,{id:`stage`,"aria-label":`The table tennis table`,role:`img`}),p=gM(d,i,t),m=oM(d,t),h=()=>{p.lockMatch(a===`play`&&o===`online`),p.show()},g=sM(d,i,h),_=bj(d,i),v=gj(i),y=vP({kit:d,edition:t,events:i,openSettings:h,openHowTo:()=>m.show()}),b=cN({kit:d,events:i}),x=pN({kit:d,events:i,joinCode:r}),S=CN({kit:d,events:i,openSettings:h}),C=fP(d,i),w=pP(d,i),T={start:y.node,camera:b.node,friend:x.node,lobby:S.node,play:C.node,result:w.node},E=()=>{b.hold(a===`camera`?c:null),C.hold(a===`play`?c:null)},D=()=>{u&&(a===`camera`&&b.render(u),a===`play`&&C.camera(u))},O=()=>{l&&a===`play`?g.show(e.dataset.control!==`mouse`):g.hide()},k=t=>{let n=e.dataset.screen!==t;a=t,e.dataset.screen=t;for(let[e,n]of Object.entries(T))$(n,e!==t);if(E(),D(),!n)return;O(),y.fold(),p.hide(),m.hide(),t!==`play`&&(C.banner(null),C.timing(null),C.turn(null));let r=T[t].querySelector(`[tabindex='-1']`);r?r.focus({preventScroll:!0}):document.activeElement instanceof HTMLElement&&document.activeElement.blur(),T[t].scrollTop=0},A=n=>{s=n,y.settings(n),x.settings(n),S.settings(n),C.settings(n),p.settings(n);let r=t===`preview`?`mouse`:n.control;e.dataset.control=r,m.control(r),n.debug||v.render(null)},j=()=>{_.open||(p.open?p.hide():m.open?m.hide():a===`play`&&i.pause(!l))};return document.addEventListener(`keydown`,e=>{if(e.key===`Escape`){e.preventDefault(),e.repeat||j();return}if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||yP(e.target))return;let t=e.key.toLowerCase();t===`d`&&i.change({debug:!s.debug}),t===`p`&&a===`play`&&!_.open&&!p.open&&i.pause(!l)}),window.addEventListener(`pointerup`,()=>{let{activeElement:e}=document,t=document.querySelector(`dialog[open]`)||yP(e);a===`play`&&!t&&e instanceof HTMLElement&&e.blur()}),e.classList.add(`ui`),e.dataset.edition=t,e.replaceChildren(f,...Object.values(T),v.node,g.node,m.node,p.node,_.node),v.render(null),A(n),k(`start`),{stageCanvas:f,show:k,settings:A,preview(e){c=e,E()},camera(e){u=e,D()},friend:x.render,invite:x.invite,lobby:S.render,score(e){o=e.mode,C.score(e)},banner:C.banner,timing:C.timing,turn:C.turn,practice(e){e&&(o=`practice`),C.practice(e)},result:w.render,dialog:_.render,debug(e){v.render(s.debug?e:null)},paused(e){l=e,O()}}},xP=`modulepreload`,SP=function(e,t){return new URL(e,t).href},CP={},wP={},TP=function(e){return e.pathname.endsWith(`.css`)},EP=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},eF=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=SP(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=TP(i);return EP(CP,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?wP[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:xP,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete wP[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(wP[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},tF=async()=>(await eF(async()=>{let{createCameraInput:e}=await import(`./camera-C-9euR4w.js`);return{createCameraInput:e}},[],import.meta.url)).createCameraInput(),nF=async()=>eF(()=>import(`./net-DTMg1bLN.js`),[],import.meta.url);(async()=>{let e=new ep(document.getElementById(`app`),{edition:`full`,createUi:bP,createStage:vk,createSound:EA,createCamera:tF,allowCamera:ip,loadRelay:sp,dialer:await nF()});new URLSearchParams(location.search).has(`test`)&&Object.assign(window,{pingPong:e}),e.start()})();export{fd as a,v as c,hd as i,p as l,cd as n,pd as o,sd as r,dd as s,eF as t,_ as u};