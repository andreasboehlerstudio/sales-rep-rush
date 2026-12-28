(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var T=3.75,j=[960,1240,1050,1390,840],hi=216,fc=84,i=54,a={car:[1.86,4.6],truck:[2.55,16.4],sport:[2,4.7],formula:[2,5.4]};function o(e){return e.rng=Math.imul(e.rng,1664525)+0x3c6ef35f>>>0,e.rng/4294967296}function s(e,t,n,r,i=`car`){let[s,c]=a[i],l={id:e.nextId++,lane:t,z:n,speed:r,kind:i,width:s,length:c,x:t*T,cruise:r,blink:!1,reaction:11+Math.floor(o(e)*13),merge:0,direction:0,pending:!1,change:0,flashLane:-1,flashed:!1,tight:!1,passed:!1};return e.cars.push(l),l}function c(e,t=!0,n=!0){let r=t===`early`?210:1460+(e>>>0)%521,i={highSpeed:n,rng:e>>>0,tick:0,speed:204,bestSpeed:204,lane:0,x:0,steerFrom:0,steerStart:0,steerTicks:1,radar:t?{next:r,photos:0,replies:0,points:0,armed:!1,last:null,best:null}:null,distance:0,score:0n,fraction:0,combo:1,offTicks:0,overtakeCount:0,crashed:!1,onLeft:!0,slow:!1,slowTicks:0,flash:0,flashTarget:null,flashReady:!1,lastGain:0,gainTick:-600,indicator:!1,indicatorPhase:-1,indicatorTarget:null,indicatorTicks:0,previousSignals:0,cars:[],nextId:1,nextExotic:0,lastExotic:null,blocked:!1,waiting:!1,nextPair:0};return s(i,1,17,119),s(i,2,40,90,`truck`),s(i,0,125,127.2),s(i,2,154,104),s(i,1,225,125),s(i,2,270,93,`truck`),s(i,0,319,153),s(i,2,407,105),s(i,1,423,129),m(i),i}function l(e){return e*e*(3-2*e)}var u=e=>Math.round(e.x/T);function d(e){let t=u(e),n=null;for(let r of e.cars)r.z>0&&u(r)===t&&(!n||r.z<n.z)&&(n=r);if(!n||n.blink)return null;let r=(e.speed-n.speed)/3.6,i=n.boxed?3.3:3;return n.z<=Math.max(140,r*i+8)?n:null}function f(e,t){return e.lane===t||e.blink&&!e.pending&&e.lane-e.direction===t}function p(e,t,n,r=t.reaction){let a=(r+i)/60,o=t.length/2;if(u(e)===n&&Math.abs(t.z)<o+6)return!1;for(let r of e.cars){if(t===r||!f(r,n))continue;let e=r.z-t.z,i=Math.abs(e)-o-r.length/2,s=Math.sign(e)*(t.speed-r.speed)/3.6;if(i<6+Math.max(0,s*a))return!1}return!0}function m(e){let t=d(e);e.flashReady=!!t,e.flashTarget=t?.id??null;let n=u(e);e.waiting=e.cars.some(t=>{if(!t.blink||t.z<=0||u(t)!==n)return!1;let r=(Math.max(0,t.reaction-t.merge)+i/2-t.change)/60,a=(e.speed-t.speed+5*r)*r/3.6;return t.z<a+(t.pending?28:10)||t.pending&&!t.boxed&&t.z<Math.max(50,(e.speed-t.speed)/2)});let r=t&&e.speed>465&&e.highSpeed&&t.z<6+(e.speed-t.speed)/3.6*((t.reaction+i/2)/60+.55);e.blocked=e.waiting||!!t&&(t.boxed||r||!p(e,t,n===1?2:1))}function h(e,t){let n=t.lane+t.direction;p(e,t,n,Math.max(0,t.reaction-t.merge))&&(t.lane=n,t.pending=!1)}function g(e,t,n){let r=t.lane;t.direction=r===2?-1:1,r===1&&o(e)<.05&&p(e,t,0)&&(t.direction=-1),t.blink=!0,t.pending=!0,t.merge=n?0:t.reaction,t.change=0,t.flashed=n,t.flashLane=n?r:-1,t.tight=n&&r===0&&t.z<(e.speed-t.speed)/3.6*1.45+5,h(e,t)}function _(e,t){return e.z-t.z||e.id-t.id}function v(e,t){if(e.crashed)return e;e.tick++;let n=d(e);e.radar&&e.onLeft&&t&16&&!(e.previousSignals&16)&&e.radar.next-e.distance<=60&&(e.radar.armed=!0),function(e,t){let n=e.highSpeed?500:438;e.speed=t&8?Math.max(105,e.speed-56/60):t&4?Math.min(e.highSpeed?550:465,e.speed+10/60):e.speed<n?Math.min(n,e.speed+(e.tick<1800?4:6)/60):Math.max(n,e.speed-2/60),e.bestSpeed=Math.max(e.bestSpeed,e.speed),e.distance+=e.speed/hi;let r=Number(!!(t&2))-Number(!!(t&1)),i=Math.max(0,Math.min(2,e.lane+r));i!==e.lane&&(e.lane=i,e.steerFrom=e.x,e.steerStart=e.tick-1,e.steerTicks=Math.max(5,Math.round(24*Math.abs(i-e.x/T))));let a=Math.min(1,(e.tick-e.steerStart)/e.steerTicks);e.x=e.steerFrom+(e.lane*T-e.steerFrom)*l(a),e.onLeft=e.lane===0&&e.x<.7}(e,t),function(e,t,n){let r=t&~e.previousSignals;e.previousSignals=t&48,e.flash=Math.max(0,e.flash-1/15),r&16&&(e.flash=1,n&&g(e,n,!0)),e.onLeft?r&32&&(e.indicator=!e.indicator):e.indicator=!1,e.indicatorPhase=e.indicator?(e.indicatorPhase+1)%40:-1,!e.indicator||!n||n.blink||n.lane!==0?(e.indicatorTarget=null,e.indicatorTicks=0):(e.indicatorTarget!==n.id&&(e.indicatorTarget=n.id,e.indicatorTicks=0),++e.indicatorTicks>=fc&&p(e,n,1,0)&&g(e,n,!1))}(e,t,n),e.cars.sort(_),function(e){for(let t of e.cars){if(!t.blink||(t.merge++,t.pending&&h(e,t),t.pending||t.merge<=t.reaction))continue;let n=++t.change/i;t.x=T*(t.lane-t.direction*(1-l(n))),n>=1&&(t.blink=!1,t.direction=0,t.boxed=!1)}let t=[null,null,null];for(let n=e.cars.length-1;n>=0;n--){let r=e.cars[n];if(r.speed=r.cruise+(r.pending?18:0),r.pending&&!r.boxed){let e=t[r.lane+r.direction];e&&e.z-r.z<35&&e.z-r.z>=(r.length+e.length)/2+6&&(r.speed=Math.min(r.speed,e.speed))}r.passed&&(r.speed=Math.min(r.speed,e.speed));for(let e=0;e<3;e++){if(!f(r,e))continue;let n=t[e];if(n){let e=n.z-r.z-(r.length+n.length)/2;r.speed=Math.min(r.speed,n.speed+Math.max(0,e-12)*2.4)}t[e]=r}}for(let t of e.cars)t.z+=(t.speed-e.speed)/hi}(e);let r=[],a=null,c=null;for(let t of e.cars){f(t,2)&&(!c||t.z>c.z)&&(c=t),(f(t,0)||f(t,1))&&(!a||t.z>a.z)&&(a=t);let n=(4.92+t.length)*.48;if(Math.abs(t.z)<n&&Math.abs(t.x-e.x)<(1.85+t.width)*.46)return e.crashed=!0,e;!t.passed&&t.z<=-n&&(t.passed=!0,e.overtakeCount++,r.push(t))}return function(e,t){if(e.slowTicks=e.speed<180?e.slowTicks+1:0,e.slow=e.slowTicks>120,e.offTicks=e.onLeft?0:e.offTicks+1,(e.offTicks>60||e.slow)&&(e.combo=1),e.slow){e.score=e.score>10n?e.score-10n:0n;return}if(!e.onLeft||e.slowTicks)return;e.fraction+=e.speed/hi*10*e.combo;let n=Math.floor(e.fraction);e.fraction-=n,e.score+=BigInt(n);for(let n of t)n.flashed&&n.flashLane===0&&(e.combo=Math.min(8,e.combo+1)),e.lastGain=((n.kind===`formula`?1e4:n.kind===`sport`?5e3:500)+(n.tight?2e3:0))*e.combo,e.gainTick=e.tick,e.score+=BigInt(e.lastGain)}(e,r),function(e){let t=e.radar;if(!t||e.distance<t.next)return;let n=e.onLeft&&e.speed>=180,r=n&&t.armed,i=Math.round(e.speed),a=n?i*(r?20:10):0;t.last={tick:e.tick,at:t.next,speed:i,points:a,reply:r,offLane:!e.onLeft},(!t.best||a>t.best.points||a===t.best.points&&i>t.best.speed)&&(t.best=t.last),t.next+=j[t.photos%j.length],t.photos++,r&&t.replies++,t.armed=!1,t.points+=a,e.score+=BigInt(a)}(e),e.cars=e.cars.filter(e=>e.z>=-45&&e.z<=600),function(e,t,n){if(e.cars.length>=18)return;let r=function(e){let t=e/60;return t<=10?0:t<=30?(t-10)*.008:t<=60?.16+(t-30)*(.34/30):t<=90?.5+(t-60)/120:t<=120?.75+(t-90)/200:t<=180?.9+(t-120)/600:1}(e.tick);if(!n||n.z<360){let t=o(e)<.36+.2*r;s(e,2,(n?.z??350)+(82-42*r)+o(e)*(65-35*r),t?88:95+o(e)*26,t?`truck`:`car`)}if(t&&t.z>=370)return;if(e.speed>=300&&e.distance>=e.nextExotic){if(t&&t.z>205)return;let n=e.speed>=350&&e.lastExotic!==`formula`;e.lastExotic=n?`formula`:`sport`,e.nextExotic=e.distance+1300+o(e)*500,s(e,0,435,(n?253:210)+o(e)*30,e.lastExotic);return}if(e.tick>=1800&&e.distance>=e.nextPair&&t?.lane!==0){if(e.cars.some(e=>f(e,0)&&e.kind!==`car`&&e.z>130))return;let n=(t?.z??350)+190,i=s(e,0,n,139+o(e)*18);i.boxed=!0,i.reaction=Math.round(131+98*r),s(e,1,n+2,i.speed),e.nextPair=e.distance+1700-850*r+o(e)*(860-380*r);return}let i=(t?.kind===`sport`||t?.kind===`formula`)&&e.tick<3600,a=t?.lane===0&&(i||o(e)<.68-.12*r)?1:0,c=t?.z??350,l=e.cars.some(e=>e.boxed&&e.z>c-25);s(e,a,c+(93-42*r)+o(e)*(52-26*r)+(l?95:i?114:0),(a===0?136:112)+o(e)*31)}(e,a,c),m(e),e}var y=[151,196,252,319,393,475,560];function b(e,t=0){let n=e.createGain();return n.gain.value=t,n}function x(e,t,n,r=.7){let i=e.createBiquadFilter();return i.type=t,i.frequency.value=n,i.Q.value=r,i}function S(e,t,n,r=.04){e.setTargetAtTime(t,n,r)}function C(e,t=0){if(!e.createStereoPanner)return b(e,1);let n=e.createStereoPanner();return n.pan.value=t,n}function w(e,t,n){let r=e.createOscillator();r.setPeriodicWave(t);let i=b(e);return r.connect(i).connect(n),r.start(),{source:r,level:i}}var e=class{enabled=!1;running=!1;transients=new Set;enable(e){this.enabled=e,e?this.unlock():this.ctx&&(this.silence(),this.stopEffects(),S(this.master.gain,0,this.ctx.currentTime,.008))}unlock(){if(!this.enabled)return;let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(e)try{this.ctx&&this.ctx.state!==`closed`||(this.ctx=new e,this.setup()),this.ctx.state!==`running`&&this.ctx.resume().catch(()=>{}),S(this.master.gain,.84,this.ctx.currentTime,.008)}catch{this.ctx?.close().catch(()=>{}),this.ctx=null,this.enabled=!1}}setup(){let e=this.ctx;this.master=b(e);let t=e.createDynamicsCompressor();t.threshold.value=-9,t.knee.value=6,t.ratio.value=8,t.attack.value=.002,t.release.value=.14,this.master.connect(x(e,`highpass`,34)).connect(t).connect(e.destination),this.drive=b(e),this.engineMix=b(e,1),this.drive.connect(this.engineMix).connect(this.master),this.noise=e.createBuffer(2,4*e.sampleRate,e.sampleRate);for(let e=0;e<2;e++){let t=this.noise.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}let n=e.createBufferSource();n.buffer=this.noise,n.loop=!0,n.start(),this.wind=this.noiseLayer(n,`lowpass`,550,.68),this.tires=this.noiseLayer(n,`bandpass`,1060,.88),this.shower=this.noiseLayer(n,`bandpass`,4800,.54),this.turbo=this.noiseLayer(n,`bandpass`,1350,9);let r=new Float32Array([0,.18,.54,.22,1,.17,.32,.09,.47,.11,.13,.08,.3,.05,.09,.04,.18,.03,.065,.03,.12,.02,.04,.02,.065]),i=e.createPeriodicWave(new Float32Array(r.length),r);this.exhaust=x(e,`lowpass`,620,.85),this.exhaust.connect(this.drive),this.engine=w(e,i,this.exhaust),n.connect(x(e,`lowpass`,28)).connect(b(e,16)).connect(this.engine.source.frequency);let a=b(e,1);this.engine.source.connect(b(e,.85)).connect(a.gain),n.connect(a),this.intake=this.noiseLayer(a,`bandpass`,370,1.05),this.traffic=Array.from({length:4},(t,n)=>{let r=C(e);r.connect(this.drive);let a=e.createBufferSource();return a.buffer=this.noise,a.loop=!0,a.start(0,n*.83+.17),{stereo:r,motor:w(e,i,r),wake:this.noiseLayer(a,`bandpass`,750,.75,r)}})}noiseLayer(e,t,n,r,i=this.drive){let a=x(this.ctx,t,n,r),o=b(this.ctx);return e.connect(a).connect(o).connect(i),{band:a,level:o}}update(e,t,n,r){if(!this.enabled||!this.ctx||e.crashed)return;let i=this.ctx.currentTime,a=Math.min(1,e.speed/550),o=!this.running||e.tick<this.tick;if(o){this.stopEffects(),this.running=!0,this.gear=y.findIndex(t=>t>e.speed),this.gear<0&&(this.gear=y.length-1),this.shiftTick=-100,this.braking=t,this.previousSpeed=e.speed,this.tick=e.tick,S(this.drive.gain,1,i,.055);for(let e of this.traffic)e.id=null}let s=this.gear<y.length-1&&e.speed>=y[this.gear],c=this.gear>0&&e.speed<y[this.gear-1]-12;(s||c)&&(this.gear+=s?1:-1,this.shiftTick=e.tick,this.burst(210,78,.8,.128,.003)),(s||t&&!this.braking)&&this.burst(2460,520,.22,.31,.012,.15);let l=(e.speed-this.previousSpeed)*60/Math.max(1,e.tick-this.tick),u=n??l>7;this.braking=t,this.previousSpeed=e.speed,this.tick=e.tick;let d=e.tick-this.shiftTick,f=d<8?.12:t?.23:u?1:.66,p=e.speed/y[this.gear],m=39*p;o?this.engine.source.frequency.setValueAtTime(m,i):S(this.engine.source.frequency,m,i,d<10?.047:.08),S(this.engine.level.gain,.064+.17*f,i,.025),S(this.exhaust.frequency,300+630*f,i),S(this.intake.band.frequency,160+280*p,i),S(this.intake.level.gain,.08+.52*f,i),S(this.turbo.band.frequency,650+920*f*p,i,.19),S(this.turbo.level.gain,.14*f*f,i,.13),S(this.wind.band.frequency,360+610*a,i,.1),S(this.wind.level.gain,.14+.46*a*a,i,.1);let h=r?.wet||0;S(this.shower.level.gain,(r?.rain||0)*(.105+.12*a),i,.2),S(this.tires.band.frequency,680+660*a+h*1830,i),S(this.tires.level.gain,.085+.092*a+h*.15+(t?.11:0),i),this.passBy(e,i)}passBy(e,t){let n=e.cars.filter(e=>Math.abs(e.z)<48);for(let e of this.traffic)n.some(t=>t.id===e.id)||(e.id=null);for(let r of n){let n=this.traffic.find(e=>e.id===r.id)??this.traffic.find(e=>!e.id);if(!n)continue;let i=r.x-e.x,a=Math.hypot(i,r.z,3),o=343/(343-(e.speed-r.speed)*r.z/(3.6*a)),s=r.kind===`truck`,c={truck:15,car:24,sport:48,formula:77}[r.kind],l=Math.min(1,(s?8:5)/a)**1.5,u=Math.max(-.88,Math.min(.88,1.3*i/a));n.stereo.pan&&S(n.stereo.pan,u,t,.026),S(n.motor.source.frequency,c*o,t,.023),S(n.motor.level.gain,l*(c>30?.25:.15),t,.027),S(n.wake.band.frequency,(s?510:930)*o,t,.031),S(n.wake.level.gain,l*(s?1.25:.87),t,.034),n.id=r.id}for(let e of this.traffic)e.id||(S(e.motor.level.gain,0,t),S(e.wake.level.gain,0,t))}burst(e,t,n,r,i,a=0,o=0,s=this.drive,c=!1){let l=this.ctx,u=l.currentTime+o,d=c?l.createOscillator():l.createBufferSource(),f=c?d:x(l,`bandpass`,e,.87);c||(d.buffer=this.noise,d.connect(f)),f.frequency.setValueAtTime(e,u),f.frequency.exponentialRampToValueAtTime(t,u+r);let p=b(l);p.gain.setValueAtTime(0,u),p.gain.linearRampToValueAtTime(n,u+i),p.gain.exponentialRampToValueAtTime(1e-4,u+r),f.connect(p).connect(C(l,a)).connect(s),this.transients.add(d),d.onended=()=>{this.transients.delete(d),d.disconnect()},c?d.start(u):d.start(u,Math.random()*2),d.stop(u+r)}stopEffects(){for(let e of this.transients)e.stop();this.transients.clear()}click(){this.enabled&&this.ctx&&(this.unlock(),this.burst(3700,870,1.04,.044,.001,-.24),this.burst(810,360,1.45,.065,.002,-.24,.006),this.burst(2680,980,.68,.046,.001,-.21,.106))}shutter(){this.enabled&&this.ctx&&(this.burst(5400,1700,1.28,.056,.001,-.47),this.burst(1570,310,1.56,.123,.003,-.39,.012),this.burst(4100,680,.91,.073,.002,-.51,.157))}duck(e){this.engineMix&&S(this.engineMix.gain,e?.36:1,this.ctx.currentTime,e?.045:.23)}setIndicator(e){!!e!=!!this.indicatorLit&&(this.indicatorLit=!!e,this.enabled&&this.ctx&&(this.burst(e?2950:1920,e?910:580,.94,.064,.001,-.26),this.burst(e?1030:710,e?465:339,.68,.054,.001,-.26,.008)))}menuClick(){this.enabled&&this.ctx&&this.burst(1950,430,.68,.067,.002,0,0,this.master)}silence(){this.indicatorLit=!1,this.running=!1,this.ctx&&S(this.drive.gain,0,this.ctx.currentTime,.012)}crash(){if(this.silence(),this.enabled&&this.ctx){this.stopEffects(),this.burst(102,32,.64,.54,.005,0,0,this.master,!0),this.burst(510,66,3.5,.71,.004,0,0,this.master),this.burst(2500,340,1.12,.43,.002,-.28,.016,this.master),this.burst(1300,190,1.47,.52,.009,.33,.083,this.master);for(let e=0;e<7;e++)this.burst(5600+300*e,1300,.39/(1+e*.35),.29,.002,Math.random()-.5,.047+e*e*.014,this.master)}}},E=matchMedia(`(any-pointer: coarse)`),D=matchMedia(`(pointer: fine)`),O=matchMedia(`(prefers-reduced-motion: reduce)`);function k(){return E.matches||navigator.maxTouchPoints>0&&!D.matches}function A(e=`auto`){let t=k()&&Math.min(innerWidth,innerHeight)<=1024,n=navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4,r=e===`ultra`,i=e===`eco`||e===`auto`&&n;return{mode:e,handheld:t,compact:i,maxPixels:r?t?33e5:83e5:i?115e4:t?24e5:52e5,pixelRatio:Math.min(r?Math.max(devicePixelRatio,1.25):devicePixelRatio,i?1.5:t?3:2),samples:r?4:i?0:2,motion:O}}var t=[[`Basel`,92,`roche`,`DE:A5`,[[28,`Freiburg`],[56,`Müllheim`],[82,`Weil am Rhein`]]],[`Bern`,102,`clock`,`CH:A2 46:CH:A1`,[[20,`Liestal`],[66,`Solothurn`]]],[`Zürich`,125,`minster`,`CH:A1`,[[40,`Solothurn`],[84,`Aarau`]]],[`München`,315,`munich`,`CH:A1 112:AT:A14 135:DE:A96`,[[86,`St. Gallen`],[140,`Lindau`],[202,`Memmingen`]]],[`Salzburg`,144,`fort`,`DE:A8 134:AT:A1`,[[60,`Rosenheim`],[113,`Traunstein`]]],[`Wien`,297,`spire`,`AT:A1`,[[108,`Linz`],[236,`St. Pölten`]]],[`Bratislava`,80,`fort`,`AT:A4 41:AT:A6 68:SK:D4 72:SK:D2`,[[22,`Flughafen`],[60,`Kittsee`]]],[`Budapest`,201,`parliament`,`SK:D2 16:HU:M15 31:HU:M1`,[[40,`Mosonmagyaróvár`],[79,`Győr`],[147,`Tatabánya`]]],[`Zagreb`,345,`cathedral`,`HU:M7 244:HR:A4`,[[65,`Székesfehérvár`],[211,`Nagykanizsa`],[267,`Varaždin`]]],[`Ljubljana`,142,`fort`,`HR:A3 29:SI:A2`,[[39,`Brežice`],[74,`Novo mesto`]]],[`Venedig`,240,`campanile`,`SI:A1 60:SI:H4 110:IT:A34 128:IT:A4`,[[57,`Razdrto`],[111,`Gorizia`],[198,`San Donà`]]],[`Rom`,525,`basilica`,`IT:A13 154:IT:A1`,[[39,`Padua`],[154,`Bologna`],[263,`Florenz`],[371,`Arezzo`]]],[`Mailand`,573,`cathedral`,`IT:A1`,[[273,`Florenz`],[379,`Bologna`],[450,`Parma`]]],[`Lyon`,450,`spire`,`IT:A4 136:IT:A32 231:FR:A43`,[[136,`Turin`],[354,`Chambéry`]]],[`Barcelona`,642,`sagrada`,`FR:A7 199:FR:A9 480:ES:AP7`,[[104,`Valence`],[300,`Montpellier`],[451,`Perpignan`],[545,`Girona`]]],[`Madrid`,622,`gates`,`ES:A2 96:ES:AP2 310:ES:A2`,[[158,`Lleida`],[310,`Zaragoza`],[565,`Guadalajara`]]],[`Lissabon`,625,`bridge`,`ES:A5 411:PT:A6 561:PT:A2`,[[119,`Talavera`],[342,`Mérida`],[405,`Badajoz`],[502,`Évora`]]],[`Bordeaux`,1050,`cathedral`,`PT:A1 109:PT:A23 274:PT:A25 350:ES:A62 717:ES:A1 818:ES:AP1 921:ES:AP8 950:FR:A63`,[[109,`Torres Novas`],[465,`Salamanca`],[715,`Burgos`],[936,`San Sebastián`]]],[`Paris`,585,`eiffel`,`FR:A10`,[[123,`Saintes`],[247,`Poitiers`],[346,`Tours`],[460,`Orléans`]]],[`Luxemburg`,374,`viaduct`,`FR:A4 304:FR:A31 359:LU:A3`,[[145,`Reims`],[308,`Metz`],[341,`Thionville`]]],[`Saarbrücken`,102,`viaduct`,`LU:A13 32:DE:A8 75:DE:A620`,[[30,`Schengen`],[52,`Merzig`],[77,`Saarlouis`]]],[`Mainz`,154,`minster`,`DE:A6 68:DE:A63`,[[33,`Homburg`],[68,`Kaiserslautern`],[119,`Alzey`]]],[`Wiesbaden`,15,`spire`,`DE:A643`,[[7,`Schierstein`]]],[`Frankfurt`,41,`bank`,`DE:A66`,[[17,`Hofheim`],[31,`Eschborn`]]],[`Erfurt`,257,`cathedral`,`DE:A5 115:DE:A7 141:DE:A4`,[[89,`Alsfeld`],[141,`Bad Hersfeld`],[194,`Eisenach`]]],[`Dresden`,219,`basilica`,`DE:A4`,[[24,`Weimar`],[52,`Jena`],[144,`Chemnitz`]]],[`Prag`,148,`castle`,`DE:A17 45:CZ:D8`,[[22,`Pirna`],[69,`Ústí nad Labem`]]],[`Warschau`,680,`palace`,`CZ:D11 111:CZ:I33 173:PL:DK8 316:PL:S8`,[[111,`Hradec Králové`],[319,`Breslau`],[539,`Łódź`]]],[`Berlin`,574,`tv`,`PL:A2 477:DE:A12 538:DE:A10 549:DE:A113`,[[123,`Łódź`],[310,`Posen`],[489,`Frankfurt (Oder)`]]],[`Potsdam`,38,`basilica`,`DE:A115`,[[24,`Wannsee`]]],[`Magdeburg`,128,`minster`,`DE:A10 22:DE:A2`,[[35,`Brandenburg`],[81,`Ziesar`]]],[`Schwerin`,227,`castle`,`DE:A14 104:DE:B189 160:DE:A14`,[[58,`Stendal`],[124,`Wittenberge`],[189,`Ludwigslust`]]],[`Hamburg`,112,`elbe`,`DE:A24`,[[39,`Hagenow`],[78,`Schwarzenbek`]]],[`Kiel`,97,`port`,`DE:A7 79:DE:A215`,[[44,`Bad Bramstedt`],[68,`Neumünster`]]],[`Kopenhagen`,366,`bridge`,`DE:A7 90:DK:E45 184:DK:E20`,[[86,`Flensburg`],[184,`Kolding`],[245,`Odense`]]],[`Bremen`,572,`minster`,`DK:E20 220:DK:E45 313:DE:A7 455:DE:A1`,[[165,`Odense`],[318,`Flensburg`],[450,`Hamburg`]]],[`Hannover`,127,`basilica`,`DE:A27 68:DE:A7`,[[36,`Verden`],[68,`Walsrode`]]],[`Düsseldorf`,280,`rhein`,`DE:A2 204:DE:A1 218:DE:A46`,[[117,`Bielefeld`],[200,`Dortmund`],[250,`Wuppertal`]]],[`Amsterdam`,225,`port`,`DE:A3 109:NL:A12 191:NL:A2`,[[58,`Wesel`],[136,`Arnhem`],[191,`Utrecht`]]],[`Brüssel`,207,`atom`,`NL:A2 38:NL:A27 98:NL:A16 119:BE:E19`,[[38,`Utrecht`],[100,`Breda`],[161,`Antwerpen`]]],[`Köln`,215,`cathedral`,`BE:E40 138:DE:A4`,[[31,`Leuven`],[98,`Lüttich`],[149,`Aachen`]]],[`Stuttgart`,363,`tv`,`DE:A3 170:DE:A67 194:DE:A5 230:DE:A6 301:DE:A81`,[[91,`Limburg`],[187,`Darmstadt`],[261,`Sinsheim`],[300,`Heilbronn`]]],[`Karlsruhe`,80,`palace`,`DE:A8`,[[20,`Leonberg`],[54,`Pforzheim`]]],[`Breisgau`,113,`spire`,`DE:A5`,[[39,`Baden-Baden`],[70,`Offenburg`],[98,`Lahr`]]]],M=0,N=t.map(([e,t,n,r,i],a)=>{let o=Math.max(1300,Math.min(4500,t*25)),s=M;return M+=o,{city:e,km:t,landmark:n,sections:r.split(` `).map(e=>{let t=e.split(`:`),[n,r]=t.slice(-2),i=r.replace(/(\D+)(\d+)/,`$1 $2`);return{start:t.length===3?Number(t[0]):0,country:n,road:i}}),index:a,length:o,start:s,end:M,via:i}}),P=M,F=N.map(({index:e,city:t,start:n,sections:r,km:i,length:a})=>{let o=N.at(e-1).city,{road:s,country:c}=r[0];return{index:e,from:o,city:t,start:n,road:s,country:c,km:i,length:a}});function I(e){let t=0,n=N.length-1;for(;t<n;){let r=t+n>>1;e<N[r].end?n=r:t=r+1}return N[t]}function L(e){let t=e%M,n=I(t),r=(t-n.start)/n.length,i=r*n.km,a=n.sections[0];for(let e of n.sections)i>=e.start&&(a=e);return{city:n.city,km:Math.ceil(n.km-i),country:a.country,road:a.road,next:N[(n.index+1)%N.length].city,index:n.index,lap:1+Math.floor(e/M),remaining:n.end-t,progress:r,landmark:n.landmark,passed:i}}function R(e){let t=97+Math.floor((e+530)/615)*615,n=t%M;return I(n).end-n<435?-1e3:t-e}var ee=1e3,te=1001,z=1002,B=1003,ne=1004,re=1005,ie=1006,V=1007,ae=1008,oe=1009,se=1010,ce=1011,le=1012,ue=1013,de=1014,fe=1015,pe=1016,me=1017,he=1018,ge=1020,_e=35902,ve=35899,ye=1021,be=1022,xe=1023,Se=1026,Ce=1027,we=1028,Te=1029,Ee=1030,et=1031,tt=1033,nt=33776,rt=33777,H=33778,it=33779,at=35840,ot=35841,U=35842,st=35843,ct=36196,lt=37492,ut=37496,dt=37488,ft=37489,pt=37490,mt=37491,ht=37808,gt=37809,_t=37810,vt=37811,yt=37812,bt=37813,xt=37814,St=37815,Ct=37816,wt=37817,Tt=37818,Et=37819,en=37820,tn=37821,nn=36492,rn=36494,an=36495,on=36283,sn=36284,cn=36285,ln=36286,un=2300,dn=2301,fn=2302,pn=2303,mn=2400,hn=2401,gn=2402,_n=3200,vn=`srgb`,yn=`srgb-linear`,bn=`linear`,xn=`srgb`,Sn=7680,Cn=35044,wn=35048,Tn=2e3;function En(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var er={};function tr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function rr(...e){e=nr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function ir(...e){e=nr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ar(...e){let t=e.join(` `);t in er||(er[t]=!0,rr(...e))}var or={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},sr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},cr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),lr=1234567,ur=Math.PI/180,dr=180/Math.PI;function fr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(cr[e&255]+cr[e>>8&255]+cr[e>>16&255]+cr[e>>24&255]+`-`+cr[t&255]+cr[t>>8&255]+`-`+cr[t>>16&15|64]+cr[t>>24&255]+`-`+cr[n&63|128]+cr[n>>8&255]+`-`+cr[n>>16&255]+cr[n>>24&255]+cr[r&255]+cr[r>>8&255]+cr[r>>16&255]+cr[r>>24&255]).toLowerCase()}function pr(e,t,n){return Math.max(t,Math.min(n,e))}function mr(e,t){return(e%t+t)%t}function hr(e,t,n){return(1-n)*e+n*t}function gr(e){return 2**Math.floor(Math.log2(e))}function _r(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function vr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_r(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function yr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_r(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var W={DEG2RAD:ur,RAD2DEG:dr,generateUUID:fr,clamp:pr,euclideanModulo:mr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:hr,damp:function(e,t,n,r){return hr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(mr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(lr=e);let t=lr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ur},radToDeg:function(e){return e*dr},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:gr,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:rr(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:yr,denormalize:vr},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pr(this.x,e.x,t.x),this.y=pr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pr(this.x,e,t),this.y=pr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},br=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:rr(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pr(this.x,e.x,t.x),this.y=pr(this.y,e.y,t.y),this.z=pr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pr(this.x,e,t),this.y=pr(this.y,e,t),this.z=pr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xr.copy(this).projectOnVector(e),this.sub(xr)}reflect(e){return this.sub(xr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xr=new K,Sr=new br,Cr=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ar(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wr.makeScale(e,t)),this}rotate(e){return ar(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wr.makeRotation(-e)),this}translate(e,t){return ar(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wr=new Cr,Tr=new Cr().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Er=new Cr().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ei=function(){let e={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ti(e.r),e.g=ti(e.g),e.b=ti(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ni(e.r),e.g=ni(e.g),e.b=ni(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?bn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[yn]:{primaries:t,whitePoint:r,transfer:bn,toXYZ:Tr,fromXYZ:Er,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:r,transfer:xn,toXYZ:Tr,fromXYZ:Er,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),e}();function ti(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ni(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ri,ii=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ri===void 0&&(ri=En(`canvas`)),ri.width=e.width,ri.height=e.height;let t=ri.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ri}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=En(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ti(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ti(t[e]/255)*255):t[e]=ti(t[e]);return{data:t,width:e.width,height:e.height}}return rr(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ai=0,oi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ai++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(si(r[t].image)):e.push(si(r[t]))}else e=si(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function si(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ii.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(rr(`Texture: Unable to serialize Texture.`),{})}var ci=0,li=new K,ui=class e extends sr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=te,i=te,a=ie,o=ae,s=xe,c=oe,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ci++}),this.uuid=fr(),this.name=``,this.source=new oi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Cr,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(li).x}get height(){return this.source.getSize(li).y}get depth(){return this.source.getSize(li).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rr(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?rr(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ee:e.x-=Math.floor(e.x);break;case te:e.x=e.x<0?0:1;break;case z:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ee:e.y-=Math.floor(e.y);break;case te:e.y=e.y<0?0:1;break;case z:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null,ui.DEFAULT_MAPPING=300,ui.DEFAULT_ANISOTROPY=1;var di=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pr(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pr(this.x,e.x,t.x),this.y=pr(this.y,e.y,t.y),this.z=pr(this.z,e.z,t.z),this.w=pr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pr(this.x,e,t),this.y=pr(this.y,e,t),this.z=pr(this.z,e,t),this.w=pr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fi=class extends sr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ie,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new di(0,0,e,t),this.scissorTest=!1,this.viewport=new di(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ui({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ie,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new oi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pi=class extends fi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mi=class extends ui{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=B,this.minFilter=B,this.wrapR=te,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},n=class extends ui{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=B,this.minFilter=B,this.wrapR=te,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gi=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_i.setFromMatrixColumn(e,0).length(),i=1/_i.setFromMatrixColumn(e,1).length(),a=1/_i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yi,e,bi)}lookAt(e,t,n){let r=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),xi.crossVectors(n,Ci),xi.lengthSq()===0&&(Math.abs(n.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),xi.crossVectors(n,Ci)),xi.normalize(),Si.crossVectors(Ci,xi),r[0]=xi.x,r[4]=Si.x,r[8]=Ci.x,r[1]=xi.y,r[5]=Si.y,r[9]=Ci.y,r[2]=xi.z,r[6]=Si.z,r[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_i.set(r[0],r[1],r[2]).length(),o=_i.set(r[4],r[5],r[6]).length(),s=_i.set(r[8],r[9],r[10]).length();i<0&&(a=-a),vi.copy(this);let c=1/a,l=1/o,u=1/s;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=l,vi.elements[5]*=l,vi.elements[6]*=l,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,t.setFromRotationMatrix(vi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Tn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Tn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_i=new K,vi=new gi,yi=new K(0,0,0),bi=new K(1,1,1),xi=new K,Si=new K,Ci=new K,wi=new gi,Ti=new br,Ei=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(pr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-pr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(pr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-pr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(pr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-pr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:rr(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ti.setFromEuler(this),this.setFromQuaternion(Ti,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER=`XYZ`;var ea=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ta=0,na=new K,ra=new br,ia=new gi,aa=new K,oa=new K,sa=new K,ca=new br,la=new K(1,0,0),ua=new K(0,1,0),da=new K(0,0,1),fa={type:`added`},pa={type:`removed`},ma={type:`childadded`,child:null},ha={type:`childremoved`,child:null},ga=!0,_a=!0,va=class e extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ta++}),this.uuid=fr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new Ei,r=new br,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gi},normalMatrix:{value:new Cr}}),this.matrix=new gi,this.matrixWorld=new gi,this.matrixAutoUpdate=ga,this.matrixWorldAutoUpdate=_a,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ra.setFromAxisAngle(e,t),this.quaternion.multiply(ra),this}rotateOnWorldAxis(e,t){return ra.setFromAxisAngle(e,t),this.quaternion.premultiply(ra),this}rotateX(e){return this.rotateOnAxis(la,e)}rotateY(e){return this.rotateOnAxis(ua,e)}rotateZ(e){return this.rotateOnAxis(da,e)}translateOnAxis(e,t){return na.copy(e).applyQuaternion(this.quaternion),this.position.add(na.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(la,e)}translateY(e){return this.translateOnAxis(ua,e)}translateZ(e){return this.translateOnAxis(da,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ia.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ia.lookAt(oa,aa,this.up):ia.lookAt(aa,oa,this.up),this.quaternion.setFromRotationMatrix(ia),r&&(ia.extractRotation(r.matrixWorld),ra.setFromRotationMatrix(ia),this.quaternion.premultiply(ra.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?ir(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fa),ma.child=e,this.dispatchEvent(ma),ma.child=null):ir(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pa),ha.child=e,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ia.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ia.multiply(e.parent.matrixWorld)),e.applyMatrix4(ia),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fa),ma.child=e,this.dispatchEvent(ma),ma.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,sa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,ca,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ar(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ga}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ar(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ga=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ar(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_a}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ar(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_a=e}};va.DEFAULT_UP=new K(0,1,0);var ya=class extends va{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ba={type:`move`},xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ya,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ya,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ya,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ba)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ya;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sa={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ca={h:0,s:0,l:0},wa={h:0,s:0,l:0};function Ta(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ei.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ei.workingColorSpace){return this.r=e,this.g=t,this.b=n,ei.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ei.workingColorSpace){if(e=mr(e,1),t=pr(t,0,1),n=pr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ta(i,r,e+1/3),this.g=Ta(i,r,e),this.b=Ta(i,r,e-1/3)}return ei.colorSpaceToWorking(this,r),this}setStyle(e,t=vn){function n(t){t!==void 0&&parseFloat(t)<1&&rr(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:rr(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);rr(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let n=Sa[e.toLowerCase()];return n===void 0?rr(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return ei.workingToColorSpace(Ea.copy(this),e),Math.round(pr(Ea.r*255,0,255))*65536+Math.round(pr(Ea.g*255,0,255))*256+Math.round(pr(Ea.b*255,0,255))}getHexString(e=vn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ei.workingColorSpace){ei.workingToColorSpace(Ea.copy(this),t);let n=Ea.r,r=Ea.g,i=Ea.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ei.workingColorSpace){return ei.workingToColorSpace(Ea.copy(this),t),e.r=Ea.r,e.g=Ea.g,e.b=Ea.b,e}getStyle(e=vn){ei.workingToColorSpace(Ea.copy(this),e);let t=Ea.r,n=Ea.g,r=Ea.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ca),this.setHSL(Ca.h+e,Ca.s+t,Ca.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ca),e.getHSL(wa),Ca.s===0&&(Ca.h=wa.h),wa.s===0&&(wa.h=Ca.h);let n=hr(Ca.h,wa.h,t),r=hr(Ca.s,wa.s,t),i=hr(Ca.l,wa.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ea=new q;q.NAMES=Sa;var eo=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new q(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},to=class extends va{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},no=new K,ro=new K,io=new K,ao=new K,oo=new K,so=new K,co=new K,lo=new K,uo=new K,fo=new K,po=new di,mo=new di,ho=new di,go=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),no.subVectors(e,t),r.cross(no);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){no.subVectors(r,t),ro.subVectors(n,t),io.subVectors(e,t);let a=no.dot(no),o=no.dot(ro),s=no.dot(io),c=ro.dot(ro),l=ro.dot(io),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ao)!==null&&ao.x>=0&&ao.y>=0&&ao.x+ao.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ao)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ao.x),s.addScaledVector(a,ao.y),s.addScaledVector(o,ao.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return po.setScalar(0),mo.setScalar(0),ho.setScalar(0),po.fromBufferAttribute(e,t),mo.fromBufferAttribute(e,n),ho.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(po,i.x),a.addScaledVector(mo,i.y),a.addScaledVector(ho,i.z),a}static isFrontFacing(e,t,n,r){return no.subVectors(n,t),ro.subVectors(e,t),no.cross(ro).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return no.subVectors(this.c,this.b),ro.subVectors(this.a,this.b),no.cross(ro).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;oo.subVectors(r,n),so.subVectors(i,n),lo.subVectors(e,n);let s=oo.dot(lo),c=so.dot(lo);if(s<=0&&c<=0)return t.copy(n);uo.subVectors(e,r);let l=oo.dot(uo),u=so.dot(uo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(oo,a);fo.subVectors(e,i);let f=oo.dot(fo),p=so.dot(fo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(so,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return co.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(co,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(oo,a).addScaledVector(so,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_o=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,yo):yo.fromBufferAttribute(r,t),yo.applyMatrix4(e.matrixWorld),this.expandByPoint(yo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,yo),yo.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(es),ts.subVectors(this.max,es),xo.subVectors(e.a,es),So.subVectors(e.b,es),Co.subVectors(e.c,es),!as(is,xo,So,Co,ts)))return!1;wo.subVectors(So,xo),To.subVectors(Co,So),Eo.subVectors(xo,Co);let t=[0,-wo.z,wo.y,0,-To.z,To.y,0,-Eo.z,Eo.y,wo.z,0,-wo.x,To.z,0,-To.x,Eo.z,0,-Eo.x,-wo.y,wo.x,0,-To.y,To.x,0,-Eo.y,Eo.x,0];return as(t,xo,So,Co,ts)?(ns.crossVectors(wo,To),t=[ns.x,ns.y,ns.z],as(t,xo,So,Co,ts)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(vo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vo)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vo=[new K,new K,new K,new K,new K,new K,new K,new K],yo=new K,bo=new _o,xo=new K,So=new K,Co=new K,wo=new K,To=new K,Eo=new K,es=new K,ts=new K,ns=new K,rs=new K,is=[1,0,0,0,1,0,0,0,1];function as(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){rs.fromArray(e,a);let o=i.x*Math.abs(rs.x)+i.y*Math.abs(rs.y)+i.z*Math.abs(rs.z),s=t.dot(rs),c=n.dot(rs),l=r.dot(rs);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var os=new K,ss=new G,cs=0,ls=class extends sr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cs++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Cn,this.updateRanges=[],this.gpuType=fe,this.version=0,this._normalizationScale=e===void 0?void 0:_r(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ss.fromBufferAttribute(this,t),ss.applyMatrix3(e),this.setXY(t,ss.x,ss.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)os.fromBufferAttribute(this,t),os.applyMatrix3(e),this.setXYZ(t,os.x,os.y,os.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)os.fromBufferAttribute(this,t),os.applyMatrix4(e),this.setXYZ(t,os.x,os.y,os.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)os.fromBufferAttribute(this,t),os.applyNormalMatrix(e),this.setXYZ(t,os.x,os.y,os.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)os.fromBufferAttribute(this,t),os.transformDirection(e),this.setXYZ(t,os.x,os.y,os.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?vr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yr(e,this.array):Math.round(e*t)}},us=class extends ls{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ds=class extends ls{constructor(e,t,n){super(new Uint32Array(e),t,n)}},J=class extends ls{constructor(e,t,n){super(new Float32Array(e),t,n)}},fs=new _o,ps=new K,ms=new K,hs=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?fs.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ps,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ms.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(ms)),this.expandByPoint(ps.copy(e.center).sub(ms)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gs=0,_s=new gi,vs=new va,ys=new K,bs=new _o,xs=new _o,Ss=new K,Cs=new K,ws=new K,Ts=class e extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gs++}),this.uuid=fr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ds:us)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Cr().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _s.makeRotationFromQuaternion(e),this.applyMatrix4(_s),this}rotateX(e){return _s.makeRotationX(e),this.applyMatrix4(_s),this}rotateY(e){return _s.makeRotationY(e),this.applyMatrix4(_s),this}rotateZ(e){return _s.makeRotationZ(e),this.applyMatrix4(_s),this}translate(e,t,n){return _s.makeTranslation(e,t,n),this.applyMatrix4(_s),this}scale(e,t,n){return _s.makeScale(e,t,n),this.applyMatrix4(_s),this}lookAt(e){return vs.lookAt(e),vs.updateMatrix(),this.applyMatrix4(vs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new J(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&rr(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _o);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)ir(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bs.setFromBufferAttribute(n),this.morphTargetsRelative?(Cs.addVectors(this.boundingBox.min,bs.min),ws.addVectors(this.boundingBox.max,bs.max),this.boundingBox.expandByPoint(Cs),this.boundingBox.expandByPoint(ws)):(this.boundingBox.expandByPoint(bs.min),this.boundingBox.expandByPoint(bs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ir(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)ir(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(bs.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xs.setFromBufferAttribute(n),this.morphTargetsRelative?(Cs.addVectors(bs.min,xs.min),ws.addVectors(bs.max,xs.max),bs.expandByPoint(Cs),bs.expandByPoint(ws)):(bs.expandByPoint(xs.min),bs.expandByPoint(xs.max))}bs.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ss.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ss));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ss.fromBufferAttribute(a,t),o&&(ys.fromBufferAttribute(e,t),Ss.add(ys)),r=Math.max(r,n.distanceToSquared(Ss))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ir(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ir(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ls(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ls(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ss.fromBufferAttribute(e,t),Ss.normalize(),e.setXYZ(t,Ss.x,Ss.y,Ss.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ls(a,r,i)}if(this.index===null)return rr(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Es=new K,ec=new K,tc=new Cr,nc=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Es.subVectors(n,t).cross(ec.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Es),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tc.getNormalMatrix(e),r=this.coplanarPoint(Es).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rc=0,ic=class extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rc++}),this.uuid=fr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sn,this.stencilZFail=Sn,this.stencilZPass=Sn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rr(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?rr(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new nc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ac=new K,oc=new K,sc=class extends va{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type=`LOD`,Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let e=0,n=t.length;e<n;e++){let n=t[e];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,i=0;for(;i<r.length&&!(t<r[i].distance);i++);return r.splice(i,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let e=t.splice(n,1);return this.remove(e[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){ac.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(ac);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){ac.setFromMatrixPosition(e.matrixWorld),oc.setFromMatrixPosition(this.matrixWorld);let n=ac.distanceTo(oc)/e.zoom,r,i;for(t[0].object.visible=!0,r=1,i=t.length;r<i;r++){let e=t[r].distance;if(t[r].object.visible&&this.transition===!1&&(e-=e*t[r].hysteresis),n>=e)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}if(this._currentLevel=r-1,this._transitionProgress=0,this.transition===!0&&r<i&&t[r].hysteresis>0){let e=t[r].distance,i=e*(1-Math.min(t[r].hysteresis,1));n>i&&(t[r].object.visible=!0,this._transitionProgress=(n-i)/(e-i),r++)}for(;r<i;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let e=0,r=n.length;e<r;e++){let r=n[e];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},cc=new K,lc=new K,uc=new K,dc=new K,r=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cc.copy(this.origin).addScaledVector(this.direction,t),cc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){lc.copy(e).add(t).multiplyScalar(.5),uc.copy(t).sub(e).normalize(),dc.copy(this.origin).sub(lc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(uc),o=dc.dot(this.direction),s=-dc.dot(uc),c=dc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(lc).addScaledVector(uc,d),f}intersectSphere(e,t){if(e.radius<0)return null;cc.subVectors(e.center,this.origin);let n=cc.dot(this.direction),r=cc.dot(cc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,cc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,te=k-F*A,z=j-P*N,B=M-F*N,ne=z*te-B*ee,re=L*B-R*z,ie=ee*R-te*L;if(r){if(ne<0||re<0||ie<0)return null}else if((ne<0||re<0||ie<0)&&(ne>0||re>0||ie>0))return null;let V=ne+re+ie;if(V===0)return null;let ae=I*(ne*D+re*A+ie*N);return(V>0?ae<0:ae>0)?null:this.at(ae/V,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pc=class extends ic{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mc=new gi,hc=new r,gc=new hs,_c=new K,vc=new K,yc=new K,bc=new K,xc=new K,Sc=new K,Cc=new K,wc=new G,Tc=new G,Ec=new G,el=new di,tl=new di,nl=new K,rl=new K,il=class extends va{constructor(e=new Ts,t=new pc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){tl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(el.fromBufferAttribute(a[e],t),o?tl.addScaledVector(el,r):tl.addScaledVector(el.sub(n),r))}n.add(tl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(i),hc.copy(e.ray).recast(e.near),gc.containsPoint(hc.origin)===!1&&(hc.intersectSphere(gc,_c)===null||hc.origin.distanceToSquared(_c)>(e.far-e.near)**2)||(mc.copy(i).invert(),hc.copy(e.ray).applyMatrix4(mc),(n.boundingBox===null||hc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,hc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=al(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=al(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=al(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=al(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function al(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,vc),e.getVertexAttribute(`position`,c,yc),e.getVertexAttribute(`position`,l,bc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;rl.copy(s),rl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(rl);return c<n.near||c>n.far?null:{distance:c,point:rl.clone(),object:e}}(e,t,n,r,vc,yc,bc,nl);if(u){let t=new K;go.getBarycoord(nl,vc,yc,bc,t),i&&(e.getVertexAttribute(`uv`,s,wc),e.getVertexAttribute(`uv`,c,Tc),e.getVertexAttribute(`uv`,l,Ec),u.uv=new G().addScaledVector(wc,t.x).addScaledVector(Tc,t.y).addScaledVector(Ec,t.z)),a&&(e.getVertexAttribute(`uv1`,s,wc),e.getVertexAttribute(`uv1`,c,Tc),e.getVertexAttribute(`uv1`,l,Ec),u.uv1=new G().addScaledVector(wc,t.x).addScaledVector(Tc,t.y).addScaledVector(Ec,t.z)),o&&(e.getVertexAttribute(`normal`,s,xc),e.getVertexAttribute(`normal`,c,Sc),e.getVertexAttribute(`normal`,l,Cc),u.normal=new K().addScaledVector(xc,t.x).addScaledVector(Sc,t.y).addScaledVector(Cc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};go.getNormal(vc,yc,bc,n.normal),u.face=n,u.barycoord=t}return u}var ol=class extends ui{constructor(e=null,t=1,n=1,r,i,a,o,s,c=B,l=B,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sl=class extends ls{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cl=new gi,ll=new gi,ul=[],dl=new _o,fl=new gi,pl=new il,ml=new hs,hl=class extends il{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,fl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _o),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cl),dl.copy(e.boundingBox).applyMatrix4(cl),this.boundingBox.union(dl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cl),ml.copy(e.boundingSphere).applyMatrix4(cl),this.boundingSphere.union(ml)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(pl.geometry=this.geometry,pl.material=this.material,pl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(n),e.ray.intersectsSphere(ml)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,cl),ll.multiplyMatrices(n,cl),pl.matrixWorld=ll,pl.raycast(e,ul);for(let e=0,n=ul.length;e<n;e++){let n=ul[e];n.instanceId=i,n.object=this,t.push(n)}ul.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ol(new Float32Array(r*this.count),r,this.count,we,fe));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gl=new hs,_l=new G(.5,.5),vl=new K,yl=class{constructor(e=new nc,t=new nc,n=new nc,r=new nc,i=new nc,a=new nc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gl)}intersectsSprite(e){return gl.center.set(0,0,0),gl.radius=.7071067811865476+_l.distanceTo(e.center),gl.applyMatrix4(e.matrixWorld),this.intersectsSphere(gl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vl.x=r.normal.x>0?e.max.x:e.min.x,vl.y=r.normal.y>0?e.max.y:e.min.y,vl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bl=new gi,xl=class e{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];bl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new yl),n[e].setFromProjectionMatrix(bl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Sl=class extends ic{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cl=new gi,wl=new r,Tl=new hs,El=new K,eu=class extends va{constructor(e=new Ts,t=new Sl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(r),Tl.radius+=i,e.ray.intersectsSphere(Tl)===!1)return;Cl.copy(r).invert(),wl.copy(e.ray).applyMatrix4(Cl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);El.fromBufferAttribute(l,n),tu(El,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)El.fromBufferAttribute(l,a),tu(El,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function tu(e,t,n,r,i,a,o){let s=wl.distanceSqToPoint(e);if(s<n){let n=new K;wl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var nu=class extends ui{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ru=class extends ui{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},iu=class extends ui{constructor(e,t,n=de,r,i,a,o=B,s=B,c,l=Se,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},au=class extends iu{constructor(e,t=de,n=301,r,i,a=B,o=B,s,c=Se){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ou=class extends ui{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},su=class e extends Ts{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cu=class e extends Ts{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`normal`,new J(o,3)),this.setAttribute(`uv`,new J(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},lu=class e extends Ts{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uu=class e extends lu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},du=class e extends Ts{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new J(i,3)),this.setAttribute(`normal`,new J(i.slice(),3)),this.setAttribute(`uv`,new J(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},fu=class e extends du{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},pu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rr(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new G:new K);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new gi;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(pr(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(pr(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mu=class extends pu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hu=class extends mu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function gu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var _u=new K,vu=new K,yu=new gu,bu=new gu,xu=new gu,Su=class extends pu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(vu.subVectors(n[0],n[1]).add(n[0]),s=vu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(_u.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=_u),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),yu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),bu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),xu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(yu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),bu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),xu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(yu.calc(o),bu.calc(o),xu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function wu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Tu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var Eu=class extends pu{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Tu(e,n.x,r.x,i.x,a.x),Tu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ed=class extends pu{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Tu(e,n.x,r.x,i.x,a.x),Tu(e,n.y,r.y,i.y,a.y),Tu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},td=class extends pu{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=class extends pu{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rd=class extends pu{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(wu(e,n.x,r.x,i.x),wu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},id=class extends pu{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2;return t.set(wu(e,n.x,r.x,i.x),wu(e,n.y,r.y,i.y),wu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=Object.freeze({__proto__:null,ArcCurve:hu,CatmullRomCurve3:Su,CubicBezierCurve:Eu,CubicBezierCurve3:ed,EllipseCurve:mu,LineCurve:td,LineCurve3:nd,QuadraticBezierCurve:rd,QuadraticBezierCurve3:id,SplineCurve:class extends pu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Cu(a,o.x,s.x,c.x,l.x),Cu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}}});function od(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=sd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=sd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(vd(o))}i.sort(md);for(let e=0;e<i.length;e++)n=hd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ld(a,o,n,s,c,l,0),o}function sd(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=nf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=nf(i/r|0,e[i],e[i+1],a);return a&&Cd(a,a.next)&&(rf(a),a=a.next),a}function cd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Cd(n,n.next)||Sd(n.prev,n,n.next)===0)){if(rf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ld(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=_d(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?dd(e,r,i,a):ud(e))t.push(c.i,e.i,l.i),rf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=fd(cd(e),t),ld(e,t,n,r,i,a,2)):o===2&&pd(e,t,n,r,i,a):ld(cd(e),t,n,r,i,a,1);break}}}function ud(e){let t=e.prev,n=e.next;if(Sd(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&bd(r,o,i,s,a,c,p.x,p.y)&&Sd(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function dd(e,t,n,r){let i=e.prev,a=e.next;if(Sd(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=_d(f,p,t,n,r),_=_d(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&bd(o,l,s,u,c,d,v.x,v.y)&&Sd(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&bd(o,l,s,u,c,d,y.x,y.y)&&Sd(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&bd(o,l,s,u,c,d,v.x,v.y)&&Sd(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&bd(o,l,s,u,c,d,y.x,y.y)&&Sd(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function fd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Cd(r,i)&&wd(r,n,n.next,i)&&ef(r,i)&&ef(i,r)&&(t.push(r.i,n.i,i.i),rf(n),rf(n.next),n=e=i),n=n.next}while(n!==e);return cd(n)}function pd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&xd(o,e)){let s=tf(o,e);o=cd(o,o.next),s=cd(s,s.next),ld(o,t,n,r,i,a,0),ld(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function md(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function hd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Cd(e,n))return n;do{if(Cd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&yd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);ef(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&gd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=tf(n,e);return cd(r,r.next),cd(n,n.next)}function gd(e,t){return Sd(e.prev,e,t.prev)<0&&Sd(t.next,e,e.next)<0}function _d(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function vd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function yd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function bd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&yd(e,t,n,r,i,a,o,s)}function xd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&wd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(ef(e,t)&&ef(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(Sd(e.prev,e,t.prev)||Sd(e,t.prev,t))||Cd(e,t)&&Sd(e.prev,e,e.next)>0&&Sd(t.prev,t,t.next)>0)}function Sd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Cd(e,t){return e.x===t.x&&e.y===t.y}function wd(e,t,n,r){let i=Ed(Sd(e,t,n)),a=Ed(Sd(e,t,r)),o=Ed(Sd(n,r,e)),s=Ed(Sd(n,r,t));return!!(i!==a&&o!==s||i===0&&Td(e,n,t)||a===0&&Td(e,r,t)||o===0&&Td(n,e,r)||s===0&&Td(n,t,r))}function Td(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ed(e){return e>0?1:e<0?-1:0}function ef(e,t){return Sd(e.prev,e,e.next)<0?Sd(e,t,e.next)>=0&&Sd(e,e.prev,t)>=0:Sd(e,t,e.prev)<0||Sd(e,e.next,t)<0}function tf(e,t){let n=af(e.i,e.x,e.y),r=af(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function nf(e,t,n,r){let i=af(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function rf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function af(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var of=class{static triangulate(e,t,n=2){return od(e,t,n)}},sf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];cf(e),lf(n,e);let a=e.length;t.forEach(cf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,lf(n,t[e]);let o=of.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function cf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function lf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var uf=class e extends Ts{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},df=class e extends Ts{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new K,p=new G;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new J(s,3)),this.setAttribute(`normal`,new J(c,3)),this.setAttribute(`uv`,new J(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ff=class e extends Ts{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},pf=class e extends Ts{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},mf=class e extends Ts{constructor(e=new id(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new K,s=new K,c=new G,l=new K,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ad[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function hf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_f(i))i.isRenderTargetTexture?(rr(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_f(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function gf(e){let t={};for(let n=0;n<e.length;n++){let r=hf(e[n]);for(let e in r)t[e]=r[e]}return t}function _f(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ei.workingColorSpace}var yf={clone:hf,merge:gf},bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sf=class extends ic{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bf,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new di().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Cr().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new gi().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Cf=class extends Sf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},wf=class extends ic{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tf=class extends wf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return pr(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ar(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ar(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ef=class extends ic{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ep=class extends ic{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=_n,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tp=class extends ic{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function np(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ip=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ap=class extends ip{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mn,endingEnd:mn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case hn:i=e,o=2*t-n;break;case gn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case hn:a=e,s=2*n-t;break;case gn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},op=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},sp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cp=class extends ip{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=dp(n,t,g,y,r);i[p]=lp(x,o,_,b,m)}return i}};function lp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function up(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function dp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=lp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=up(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var fp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=np(t,this.TimeBufferType),this.values=np(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:np(e.times,Array),values:np(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),rp(e.settings)&&(n.settings={inTangents:np(e.settings.inTangents,Array),outTangents:np(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new op(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case un:t=this.InterpolantFactoryMethodDiscrete;break;case dn:t=this.InterpolantFactoryMethodLinear;break;case fn:t=this.InterpolantFactoryMethodSmooth;break;case pn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return rr(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return un;case this.InterpolantFactoryMethodLinear:return dn;case this.InterpolantFactoryMethodSmooth:return fn;case this.InterpolantFactoryMethodBezier:return pn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;rp(this.settings)&&(pp(this.settings.inTangents,e),pp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;rp(this.settings)&&(mp(this.settings.inTangents,e),mp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ir(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(ir(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){ir(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){ir(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){ir(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===fn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,rp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function pp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function mp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}fp.prototype.ValueTypeName=``,fp.prototype.TimeBufferType=Float32Array,fp.prototype.ValueBufferType=Float32Array,fp.prototype.DefaultInterpolation=dn;var hp=class extends fp{constructor(e,t,n){super(e,t,n)}};hp.prototype.ValueTypeName=`bool`,hp.prototype.ValueBufferType=Array,hp.prototype.DefaultInterpolation=un,hp.prototype.InterpolantFactoryMethodLinear=void 0,hp.prototype.InterpolantFactoryMethodSmooth=void 0;var gp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};gp.prototype.ValueTypeName=`color`;var _p=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};_p.prototype.ValueTypeName=`number`;var vp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)br.slerpFlat(i,0,a,c-o,a,c,s);return i}},yp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vp(this.times,this.values,this.getValueSize(),e)}};yp.prototype.ValueTypeName=`quaternion`,yp.prototype.InterpolantFactoryMethodSmooth=void 0;var bp=class extends fp{constructor(e,t,n){super(e,t,n)}};bp.prototype.ValueTypeName=`string`,bp.prototype.ValueBufferType=Array,bp.prototype.DefaultInterpolation=un,bp.prototype.InterpolantFactoryMethodLinear=void 0,bp.prototype.InterpolantFactoryMethodSmooth=void 0;var xp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};xp.prototype.ValueTypeName=`vector`;var Sp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Cp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Cp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Cp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var wp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Tp=class{constructor(e){this.manager=e===void 0?wp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Tp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ep=new WeakMap,em=class extends Tp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Sp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Ep.get(a);e===void 0&&(e=[],Ep.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=En(`img`);function s(){l(),t&&t(this);let n=Ep.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Ep.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Sp.remove(`image:${e}`);let n=Ep.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Ep.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},tm=class extends Tp{constructor(e){super(e)}load(e,t,n,r){let i=new ui,a=new em(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},nm=class extends va{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rm=class extends nm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(va.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},im=new gi,am=new K,om=new K,sm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=oe,this.map=null,this.mapPass=null,this.matrix=new gi,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yl,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new di(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;am.setFromMatrixPosition(e.matrixWorld),t.position.copy(am),om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(om),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){im.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(im,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(im)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cm=new K,lm=new br,um=new K,dm=class extends va{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new gi,this.projectionMatrix=new gi,this.projectionMatrixInverse=new gi,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cm,lm,um),um.x===1&&um.y===1&&um.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cm,lm,um.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(cm,lm,um),um.x===1&&um.y===1&&um.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cm,lm,um.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},fm=new K,pm=new G,mm=new G,hm=class extends dm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fm.x,fm.y).multiplyScalar(-e/fm.z),fm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fm.x,fm.y).multiplyScalar(-e/fm.z)}getViewSize(e,t){return this.getViewBounds(e,pm,mm),t.subVectors(mm,pm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ur*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gm=class extends sm{constructor(){super(new hm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=dr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},_m=class extends nm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(va.DEFAULT_UP),this.updateMatrix(),this.target=new va,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new gm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},vm=class extends dm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ym=class extends sm{constructor(){super(new vm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bm=class extends nm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(va.DEFAULT_UP),this.updateMatrix(),this.target=new va,this.shadow=new ym}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},xm=class extends Ts{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Sm=-90,Cm=1,wm=class extends va{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hm(Sm,Cm,e,t);r.layers=this.layers,this.add(r);let i=new hm(Sm,Cm,e,t);i.layers=this.layers,this.add(i);let a=new hm(Sm,Cm,e,t);a.layers=this.layers,this.add(a);let o=new hm(Sm,Cm,e,t);o.layers=this.layers,this.add(o);let s=new hm(Sm,Cm,e,t);s.layers=this.layers,this.add(s);let c=new hm(Sm,Cm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Tm=class extends hm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Em=RegExp(`[\\[\\]\\.:\\/]`,`g`),eh=`[^\\[\\]\\.:\\/]`,th=`((?:WC+[\\/:])*)`.replace(`WC`,eh),nh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,eh),rh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,eh),ih=RegExp(`^`+th+`([^\\[\\]:\\/]+)?`+nh+rh+`$`),ah=[`material`,`materials`,`bones`,`map`],oh=[`__proto__`,`constructor`,`prototype`],sh=class{constructor(e,t,n){let r=n||ch.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ch=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Em,``)}static parseTrackName(e){let t=ih.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ah.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){rr(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(oh.includes(r)||oh.includes(n.objectIndex)||oh.includes(i)||oh.includes(a)){ir(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){ir(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){ir(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){ir(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){ir(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){ir(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){ir(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){ir(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){ir(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){ir(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){ir(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){ir(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function lh(e,t,n,r){let i=function(e){switch(e){case oe:case se:return{byteLength:1,components:1};case le:case ce:case pe:return{byteLength:2,components:1};case me:case he:return{byteLength:2,components:4};case de:case ue:case fe:return{byteLength:4,components:1};case _e:case ve:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case ye:return e*t;case we:case Te:return e*t/i.components*i.byteLength;case Ee:case et:return e*t*2/i.components*i.byteLength;case be:return e*t*3/i.components*i.byteLength;case xe:case tt:return e*t*4/i.components*i.byteLength;case nt:case rt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case H:case it:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ot:case st:return Math.max(e,16)*Math.max(t,8)/4;case at:case U:return Math.max(e,8)*Math.max(t,8)/2;case ct:case lt:case dt:case ft:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ut:case pt:case mt:case ht:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case gt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _t:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case vt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case yt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case bt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case St:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ct:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case wt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Tt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Et:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case en:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case nn:case rn:case an:return Math.ceil(e/4)*Math.ceil(t/4)*16;case on:case sn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case cn:case ln:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}ch.Composite=sh,ch.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ch.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ch.prototype.GetterByBindingType=[ch.prototype._getValue_direct,ch.prototype._getValue_array,ch.prototype._getValue_arrayElement,ch.prototype._getValue_toArray],ch.prototype.SetterByBindingTypeAndVersioning=[[ch.prototype._setValue_direct,ch.prototype._setValue_direct_setNeedsUpdate,ch.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ch.prototype._setValue_array,ch.prototype._setValue_array_setNeedsUpdate,ch.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ch.prototype._setValue_arrayElement,ch.prototype._setValue_arrayElement_setNeedsUpdate,ch.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ch.prototype._setValue_fromArray,ch.prototype._setValue_fromArray_setNeedsUpdate,ch.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?rr(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function uh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function dh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var fh={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ph=class extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new su(5,5,5),i=new Sf({name:`CubemapFromEquirect`,uniforms:hf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new il(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ie),new wm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},mh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wm(1,10,null),this._boxMesh=new il(new su(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hh(e,t,n){return new ph(e,{minFilter:ae,generateMipmaps:t,type:pe,colorSpace:yn,depthBuffer:n})}function gh(e,t,n){return new Sf({name:e,uniforms:t,vertexShader:fh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _h(e){return gh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function vh(e){return gh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yh=256,bh=256,xh=512,Sh=class{constructor(e){this._cubeMapGenerator=new mh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(gr(6/i),16),yh),o=Math.min(2*a,bh),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hh(a,!1,!1),n.texture.minFilter=ie);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(gr(n),bh),xh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Cr},alphaMap:{value:null},alphaMapTransform:{value:new Cr},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Cr}},envmap:{envMap:{value:null},envMapRotation:{value:new Cr},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Cr}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Cr}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Cr},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Cr},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Cr},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Cr}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Cr}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Cr}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Cr},alphaTest:{value:0},uvTransform:{value:new Cr}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Cr},alphaMap:{value:null},alphaMapTransform:{value:new Cr},alphaTest:{value:0}}},Ch={basic:{uniforms:gf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:fh.meshbasic_vert,fragmentShader:fh.meshbasic_frag},lambert:{uniforms:gf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:fh.meshlambert_vert,fragmentShader:fh.meshlambert_frag},phong:{uniforms:gf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fh.meshphong_vert,fragmentShader:fh.meshphong_frag},standard:{uniforms:gf([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fh.meshphysical_vert,fragmentShader:fh.meshphysical_frag},toon:{uniforms:gf([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:fh.meshtoon_vert,fragmentShader:fh.meshtoon_frag},matcap:{uniforms:gf([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:fh.meshmatcap_vert,fragmentShader:fh.meshmatcap_frag},points:{uniforms:gf([Y.points,Y.fog]),vertexShader:fh.points_vert,fragmentShader:fh.points_frag},dashed:{uniforms:gf([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fh.linedashed_vert,fragmentShader:fh.linedashed_frag},depth:{uniforms:gf([Y.common,Y.displacementmap]),vertexShader:fh.depth_vert,fragmentShader:fh.depth_frag},normal:{uniforms:gf([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:fh.meshnormal_vert,fragmentShader:fh.meshnormal_frag},sprite:{uniforms:gf([Y.sprite,Y.fog]),vertexShader:fh.sprite_vert,fragmentShader:fh.sprite_frag},background:{uniforms:{uvTransform:{value:new Cr},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fh.background_vert,fragmentShader:fh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Cr}},vertexShader:fh.backgroundCube_vert,fragmentShader:fh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fh.cube_vert,fragmentShader:fh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fh.equirect_vert,fragmentShader:fh.equirect_frag},distance:{uniforms:gf([Y.common,Y.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fh.distance_vert,fragmentShader:fh.distance_frag},shadow:{uniforms:gf([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:fh.shadow_vert,fragmentShader:fh.shadow_frag}};Ch.physical={uniforms:gf([Ch.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Cr},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Cr},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Cr},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Cr},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Cr},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Cr},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Cr},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Cr},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Cr},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Cr},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Cr},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Cr},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Cr}}]),vertexShader:fh.meshphysical_vert,fragmentShader:fh.meshphysical_frag};var wh={r:0,b:0,g:0},Th=new gi,Eh=new Cr;Eh.set(-1,0,0,0,1,0,0,0,1);function eg(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Sh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(wh,vf(e)),n.buffers.color.setClear(wh.r,wh.g,wh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new il(new su(1,1,1),new Sf({name:`BackgroundCubeMaterial`,uniforms:hf(Ch.backgroundCube.uniforms),vertexShader:Ch.backgroundCube.vertexShader,fragmentShader:Ch.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Th.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Eh),l.material.toneMapped=ei.getTransfer(i.colorSpace)!==xn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new il(new uf(2,2),new Sf({name:`BackgroundMaterial`,uniforms:hf(Ch.background.uniforms),vertexShader:Ch.background.vertexShader,fragmentShader:Ch.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ei.getTransfer(i.colorSpace)!==xn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function tg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ng(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function rg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(rr(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&rr(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&rr(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ig(e){let t=this,n=null,r=0,i=!1,a=!1,o=new nc,s=new Cr,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ag=256,og=3,sg=20,cg=256,lg=16,ug=3,dg=new K,fg=new q,pg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=dg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fg));let h=new wm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ag,gr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ag:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hh(e,!1,!1),n=Math.log2(e)-og;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cg}u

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
	`),this._integrationMaterial=gh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lg}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/lg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ug)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(cg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sg}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function mg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new pg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new pg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ph(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function hg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ar(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ds:us)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function _g(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function vg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ir(`WebGLInfo: Unknown draw mode:`,r)}}}}function yg(e,t,n){let r=new WeakMap,i=new di;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new mi(h,p,m,u);g.type=fe,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new G(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function bg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var xg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Sg(e,t,n,r,i,a){let o=new pi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ts;u.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new J([0,2,0,0,2,0],2));let d=new Cf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new il(u,d),p=new vm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new pi(t,n,{type:pe,depthBuffer:!1,stencilBuffer:!1}),c=new pi(t,n,{type:pe,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new iu(t,n),a===!0&&(l.format=Ce,l.type=ge)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ei.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=xg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Cg=new ui,wg=new iu(1,1),Tg=new au(1),Eg=new mi,e_=new n,t_=new nu,n_=[],r_=[],i_=new Float32Array(16),a_=new Float32Array(9),o_=new Float32Array(4);function s_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=n_[i];if(a===void 0&&(a=new Float32Array(i),n_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function c_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function l_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function u_(e,t){let n=r_[t];n===void 0&&(n=new Int32Array(t),r_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function d_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2fv(this.addr,t),l_(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(c_(n,t))return;e.uniform3fv(this.addr,t),l_(n,t)}}function m_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4fv(this.addr,t),l_(n,t)}}function h_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;o_.set(r),e.uniformMatrix2fv(this.addr,!1,o_),l_(n,r)}}function g_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;a_.set(r),e.uniformMatrix3fv(this.addr,!1,a_),l_(n,r)}}function __(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;i_.set(r),e.uniformMatrix4fv(this.addr,!1,i_),l_(n,r)}}function v_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2iv(this.addr,t),l_(n,t)}}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c_(n,t))return;e.uniform3iv(this.addr,t),l_(n,t)}}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4iv(this.addr,t),l_(n,t)}}function S_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2uiv(this.addr,t),l_(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c_(n,t))return;e.uniform3uiv(this.addr,t),l_(n,t)}}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4uiv(this.addr,t),l_(n,t)}}function E_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function e1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?E_(wg):Cg,n.setTexture2D(t||a,i)}function t1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||e_,i)}function n1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?E_(Tg):t_,n.setTextureCube(t||a,i)}function r1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Eg,i)}function i1(e,t){e.uniform1fv(this.addr,t)}function a1(e,t){let n=s_(t,this.size,2);e.uniform2fv(this.addr,n)}function o1(e,t){let n=s_(t,this.size,3);e.uniform3fv(this.addr,n)}function s1(e,t){let n=s_(t,this.size,4);e.uniform4fv(this.addr,n)}function c1(e,t){let n=s_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function l1(e,t){let n=s_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function u1(e,t){let n=s_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function d1(e,t){e.uniform1iv(this.addr,t)}function f1(e,t){e.uniform2iv(this.addr,t)}function p1(e,t){e.uniform3iv(this.addr,t)}function m1(e,t){e.uniform4iv(this.addr,t)}function h1(e,t){e.uniform1uiv(this.addr,t)}function g1(e,t){e.uniform2uiv(this.addr,t)}function _1(e,t){e.uniform3uiv(this.addr,t)}function v1(e,t){e.uniform4uiv(this.addr,t)}function y1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i),o;c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?E_(wg):Cg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function b1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i);c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||e_,a[e])}function x1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i),o;c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?E_(Tg):t_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function S1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i);c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Eg,a[e])}var C1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return h_;case 35675:return g_;case 35676:return __;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return b_;case 35669:case 35673:return x_;case 5125:return S_;case 36294:return C_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return r1}}(t.type)}},w1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return i1;case 35664:return a1;case 35665:return o1;case 35666:return s1;case 35674:return c1;case 35675:return l1;case 35676:return u1;case 5124:case 35670:return d1;case 35667:case 35671:return f1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return h1;case 36294:return g1;case 36295:return _1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return S1}}(t.type)}},T1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},E1=/(\w+)(\])?(\[|\.)?/g;function e0(e,t){e.seq.push(t),e.map[t.id]=t}function t0(e,t,n){let r=e.name,i=r.length;for(E1.lastIndex=0;;){let a=E1.exec(r),o=E1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){e0(n,l===void 0?new C1(s,e,t):new w1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new T1(s),e0(n,e)),n=e}}}var n0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);t0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function r0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var i0=37297,a0=0,o0=new Cr;function s0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var c0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},l0=new K;function u0(e){return e!==``}function d0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function f0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p0=/^[ \t]*#include +<([\w\d./]+)>/gm;function m0(e){return e.replace(p0,h0)}function h0(e,t){let n=fh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return m0(n)}var g0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _0(e){return e.replace(g0,v0)}function v0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function y0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var b0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},x0={302:`ENVMAP_MODE_REFRACTION`},S0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function C0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return b0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:x0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:S0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(u0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(u0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(u0).join(`
`)).length>0&&(g+=`
`)):(h=[y0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(u0).join(`
`),g=[y0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:fh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=c0[t];return n===void 0?(rr(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,fh.colorspace_pars_fragment,function(e,t){let n=function(e){ei._getMatrix(o0,ei.workingColorSpace,e);let t=`mat3( ${o0.elements.map(e=>e.toFixed(4))} )`;switch(ei.getTransfer(e)){case bn:return[t,`LinearTransferOETF`];case xn:return[t,`sRGBTransferOETF`];default:return rr(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ei.getLuminanceCoefficients(l0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${l0.x.toFixed(4)}, ${l0.y.toFixed(4)}, ${l0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(u0).join(`
`)),o=m0(o),o=d0(o,n),o=f0(o,n),s=m0(s),s=d0(s,n),s=f0(s,n),o=_0(o),s=_0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=r0(i,i.VERTEX_SHADER,v),x=r0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=s0(i,b,`vertex`),n=s0(i,x,`fragment`);ir(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):rr(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new n0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,i0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=a0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var w0=0,T0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new E0(e),t.set(e,n)),n}},E0=class{constructor(e){this.id=w0++,this.code=e,this.usedTimes=0}};function ev(e,t,n,r,i,a){let o=new ea,s=new T0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&rr(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Ch[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,R=L&&x.isPMREMTexture===!0,ee=!!i.aoMap,te=!!i.lightMap,z=!!i.bumpMap&&i.wireframe===!1,B=!!i.normalMap,ne=!!i.displacementMap,re=!!i.emissiveMap,ie=!!i.metalnessMap,V=!!i.roughnessMap,ae=i.anisotropy>0,oe=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,le=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,pe=ae&&!!i.anisotropyMap,me=oe&&!!i.clearcoatMap,he=oe&&!!i.clearcoatNormalMap,ge=oe&&!!i.clearcoatRoughnessMap,_e=se&&!!i.diffuseRoughnessMap,ve=ue&&!!i.iridescenceMap,ye=ue&&!!i.iridescenceThicknessMap,be=de&&!!i.sheenColorMap,xe=de&&!!i.sheenRoughnessMap,Se=!!i.specularMap,Ce=!!i.specularColorMap,we=!!i.specularIntensityMap,Te=fe&&!!i.transmissionMap,Ee=fe&&!!i.thicknessMap,et=!!i.gradientMap,tt=!!i.alphaMap,nt=i.alphaTest>0,rt=!!i.alphaHash,H=!!i.extensions,it=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(it=e.toneMapping);let at=R?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ot={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ei.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:R,envMapMaxLod:R?at.length-1:null,envMapSize:R?at[0].width:null,aoMap:ee,lightMap:te,bumpMap:z,normalMap:B,displacementMap:ne,emissiveMap:re,normalMapObjectSpace:B&&i.normalMapType===1,normalMapTangentSpace:B&&i.normalMapType===0,packedNormalMap:B&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ie,roughnessMap:V,anisotropy:ae,anisotropyMap:pe,clearcoat:oe,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,diffuseRoughness:se,diffuseRoughnessMap:_e,dispersion:ce,retroreflection:le,iridescence:ue,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:de,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:fe,transmissionMap:Te,thicknessMap:Ee,gradientMap:et,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:tt,alphaTest:nt,alphaHash:rt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ee&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:z&&p(i.bumpMap.channel),normalMapUv:B&&p(i.normalMap.channel),displacementMapUv:ne&&p(i.displacementMap.channel),emissiveMapUv:re&&p(i.emissiveMap.channel),metalnessMapUv:ie&&p(i.metalnessMap.channel),roughnessMapUv:V&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:me&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(i.sheenRoughnessMap.channel),specularMapUv:Se&&p(i.specularMap.channel),specularColorMapUv:Ce&&p(i.specularColorMap.channel),specularIntensityMapUv:we&&p(i.specularIntensityMap.channel),transmissionMapUv:Te&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:tt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(B||ae),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||tt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&B===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:it,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&ei.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:re&&i.emissiveMap.isVideoTexture===!0&&ei.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:H&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(H&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Ch[t];n=yf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new C0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function tv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function nv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function rv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function iv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||nv),r.length>1&&r.sort(t||rv),i.length>1&&i.sort(t||rv)}}}function av(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new iv,e.set(t,[i])):n>=r.length?(i=new iv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ov(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new q};break;case`SpotLight`:n={position:new K,direction:new K,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var sv=0;function cv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function lv(e){let t=new ov,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new gi,o=new gi;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(cv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=sv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function uv(e){let t=new lv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function dv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new uv(e),t.set(n,[a])):r>=i.length?(a=new uv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pv=`uniform sampler2D shadow_pass;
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
}`,mv=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],hv=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],gv=new gi,_v=new K,vv=new K;function yv(e,t,n){let r=new yl,i=new G,a=new G,o=new di,s=new ep,c=new tp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Sf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:fv,fragmentShader:pv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ts;m.setAttribute(`position`,new ls(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new il(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(rr(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){rr(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){rr(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new pi(i.x,i.y,{format:Ee,type:pe,minFilter:ie,magFilter:ie,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new iu(i.x,i.y,fe),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Se,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=B,d.map.depthTexture.magFilter=B}else l.isPointLight?(d.map=new ph(i.x),d.map.depthTexture=new au(i.x,de)):(d.map=new pi(i.x,i.y),d.map.depthTexture=new iu(i.x,i.y,de)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Se,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ie,d.map.depthTexture.magFilter=ie):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=B,d.map.depthTexture.magFilter=B);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),_v.setFromMatrixPosition(l.matrixWorld),e.position.copy(_v),vv.copy(e.position),vv.add(mv[t]),e.up.copy(hv[t]),e.lookAt(vv),e.updateMatrixWorld(),n.makeTranslation(-_v.x,-_v.y,-_v.z),gv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(gv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new pi(i.x,i.y,{format:Ee,type:pe}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function bv(e,t){let n=new function(){let t=!1,n=new di,r=null,i=new di(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=or[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new di().fromArray(F),R=new di().fromArray(I);function ee(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let te={};te[e.TEXTURE_2D]=ee(e.TEXTURE_2D,e.TEXTURE_2D,1),te[e.TEXTURE_CUBE_MAP]=ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[e.TEXTURE_2D_ARRAY]=ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),te[e.TEXTURE_3D]=ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),z(e.DEPTH_TEST),r.setFunc(3),V(!1),ae(1),z(e.CULL_FACE),ie(0);function z(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function B(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ne={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ne[103]=e.MIN,ne[104]=e.MAX;let re={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ie(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(B(e.BLEND),p=!1);else if(p===!1&&(z(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ir(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ir(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ir(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ir(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ne[n],ne[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(re[r],re[i],re[o],re[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function V(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ae(t){t===0?B(e.CULL_FACE):(z(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function oe(t,n,i){t?(z(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):B(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:z,disable:B,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ie,setMaterial:function(t,a){t.side===2?B(e.CULL_FACE):z(e.CULL_FACE);let o=t.side===1;a&&(o=!o),V(o),t.blending===1&&t.transparent===!1?ie(0):ie(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),oe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:V,setCullFace:ae,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:oe,setScissorTest:function(t){t?z(e.SCISSOR_TEST):B(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||te[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){ir(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){ir(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){ir(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){ir(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){ir(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){ir(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){ir(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){ir(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ir(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ir(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function xv(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):En(`canvas`)}function v(e,t,n){let r=1,i=_e(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),rr(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&rr(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];rr(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||rr(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?bn:ei.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,rr(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)rr(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)rr(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ei.getPrimaries(ei.workingColorSpace),r=o.colorSpace===``?null:ei.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ge(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(R(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===Ce,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?rr(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=_e(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let F={[ee]:e.REPEAT,[te]:e.CLAMP_TO_EDGE,[z]:e.MIRRORED_REPEAT},I={[B]:e.NEAREST,[ne]:e.NEAREST_MIPMAP_NEAREST,[re]:e.NEAREST_MIPMAP_LINEAR,[ie]:e.LINEAR,[V]:e.LINEAR_MIPMAP_NEAREST,[ae]:e.LINEAR_MIPMAP_LINEAR},L={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function R(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ar(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=B,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ne:B),e.texParameteri(n,e.TEXTURE_WRAP_S,F[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,I[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,I[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,L[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ei.getPrimaries(ei.workingColorSpace),r=o.colorSpace===``?null:ei.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ge(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);R(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===Ce,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=lh(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else rr(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?rr(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=lh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=_e(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=_e(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,me(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function de(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=me(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function fe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)de(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?de(i.__webglFramebuffer[0],t,0):de(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ue(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ue(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let pe=[];function me(e){return Math.min(i.maxSamples,e.samples)}function he(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ge(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ei.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&rr(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ir(`WebGLTextures: Unsupported texture color space:`,n)),t}function _e(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&rr(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&le(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&fe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&he(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=me(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ue(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),R(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)le(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),R(c,a),le(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),R(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else le(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&fe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(he(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(pe.length=0,pe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&pe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,pe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=he,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Sv(e,t){return{convert:function(n,r=``){let i,a=ei.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`,Tv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ou(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Sf({vertexShader:Cv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new il(new uf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ev=class extends sr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Tv,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new G,C=null,w=null,T=new hm;T.viewport=new di;let E=new hm;E.viewport=new di;let D=[T,E],O=new Tm,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new xa,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new xa,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new xa,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&rr(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&rr(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Ce:Se,a=_.stencil?ge:de);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new pi(d.textureWidth,d.textureHeight,{format:xe,type:oe,depthTexture:new iu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new pi(f.framebufferWidth,f.framebufferHeight,{format:xe,type:oe,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=dr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null,I=new uh;I.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new hm,o.layers.enable(n),o.viewport=new di,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ou,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},ey=new gi,ty=new Cr;ty.set(-1,0,0,0,1,0,0,0,1);function ny(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ey.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ty),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,vf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function ry(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?rr(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):rr(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ay=null,oy=class{constructor(e={}){let{canvas:t=function(){let e=En(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=oe}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([tt,et,Te]),g=new Set([oe,de,le,ge,me,he]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=vn;let j=0,M=0,N=null,P=-1,F=null,I=new di,L=new di,R=null,ee=new q(0),z=0,B=t.width,ne=t.height,re=1,V=null,se=null,ce=new di(0,0,B,ne),ue=new di(0,0,B,ne),fe=!1,_e=new yl,ve=new xl,ye=!1,be=!1,xe=new gi,Se=new K,Ce=new di,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function rt(){return N===null?re:1}let H=n;function it(e,n){return t.getContext(e,n)}let at,ot,U,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,nn,!1),t.addEventListener(`webglcontextrestored`,rn,!1),t.addEventListener(`webglcontextcreationerror`,an,!1),H===null){let t=`webgl2`;if((H=it(t,e))===null)throw it(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}en()}catch(e){throw t.removeEventListener(`webglcontextlost`,nn,!1),t.removeEventListener(`webglcontextrestored`,rn,!1),t.removeEventListener(`webglcontextcreationerror`,an,!1),ir(`WebGLRenderer: `+e.message),e}function en(){at=new hg(H),at.init(),wt=new Sv(H,at),ot=new rg(H,at,e,wt),U=new bv(H,at),ot.reversedDepthBuffer&&d&&U.buffers.depth.setReversed(!0),O=H.createFramebuffer(),k=H.createFramebuffer(),A=H.createFramebuffer(),st=new vg(H),ct=new tv,lt=new xv(H,at,U,ct,ot,wt,st),ut=new mg(T),dt=new dh(H),Tt=new tg(H,dt),ft=new gg(H,dt,st,Tt),pt=new bg(H,ft,dt,Tt,st),xt=new yg(H,ot,lt),vt=new ig(ct),mt=new ev(T,ut,at,ot,Tt,vt),ht=new ny(T,ct),gt=new av,_t=new dv(at),bt=new eg(T,ut,U,pt,p,s),yt=new yv(T,pt,ot),Et=new ry(H,st,ot,U),St=new ng(H,at,st),Ct=new _g(H,at,st),st.programs=mt.programs,T.capabilities=ot,T.extensions=at,T.properties=ct,T.renderLists=gt,T.shadowMap=yt,T.state=U,T.info=st}m!==1009&&(w=new Sg(m,t.width,t.height,o,r,i));let tn=new Ev(T,H);function nn(e){e.preventDefault(),tr(`WebGLRenderer: Context Lost.`),E=!0}function rn(){tr(`WebGLRenderer: Context Restored.`),E=!1;let e=st.autoReset,t=yt.enabled,n=yt.autoUpdate,r=yt.needsUpdate,i=yt.type;en(),st.autoReset=e,yt.enabled=t,yt.autoUpdate=n,yt.needsUpdate=r,yt.type=i}function an(e){ir(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function on(e){let t=e.target;t.removeEventListener(`dispose`,on),function(e){(function(e){let t=ct.get(e).programs;t!==void 0&&(t.forEach(function(e){mt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&mt.releaseShaderCache(e)})(e),ct.remove(e)}(t)}function sn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ye===!0&&vt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yn(e,t,r),e.side=0,e.needsUpdate=!0,yn(e,t,r),e.side=2):yn(e,t,r)}this.xr=tn,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=at.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=at.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(e){e!==void 0&&e!==re&&(re=e,this.setSize(B,ne,!1))},this.getSize=function(e){return e.set(B,ne)},this.setSize=function(e,n,r=!0){tn.isPresenting?rr(`WebGLRenderer: Can't change size while VR device is presenting.`):(B=e,ne=n,t.width=Math.floor(e*re),t.height=Math.floor(n*re),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(B*re,ne*re).floor()},this.setDrawingBufferSize=function(e,n,r){B=e,ne=n,re=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)ir(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){rr(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),U.viewport(I.copy(ce).multiplyScalar(rt()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),U.scissor(L.copy(ue).multiplyScalar(rt()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){U.setScissorTest(fe=e)},this.setOpaqueSort=function(e){V=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=bt.getClearColor(),r=bt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,H.clearBufferuiv(H.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,H.clearBufferiv(H.COLOR,0,v))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,nn,!1),t.removeEventListener(`webglcontextrestored`,rn,!1),t.removeEventListener(`webglcontextcreationerror`,an,!1),w!==null&&w.dispose(),bt.dispose(),gt.dispose(),_t.dispose(),lt.dispose(),ct.dispose(),ut.dispose(),pt.dispose(),ft.dispose(),Tt.dispose(),Et.dispose(),mt.dispose(),tn.dispose(),tn.removeEventListener(`sessionstart`,ln),tn.removeEventListener(`sessionend`,un),dn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=we);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=we),lt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ei.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ut.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ct.get(r),b=x.state.lights;if(ye===!0&&(be===!0||e!==F)){let t=e===F&&r.id===P;vt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==vt.numPlanes||v.numIntersection!==vt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===_n(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=ct.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):yn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(U.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(H,`projectionMatrix`,e.projectionMatrix),A.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(H,Se.setFromMatrixPosition(e.matrixWorld)),ot.logarithmicDepthBuffer&&A.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(H,`sunShadowMap`,b.state.sunShadowMap,lt),b.state.directionalShadowMap.length>0&&A.setValue(H,`directionalShadowMap`,b.state.directionalShadowMap,lt),b.state.spotShadowMap.length>0&&A.setValue(H,`spotShadowMap`,b.state.spotShadowMap,lt),b.state.pointShadowMap.length>0&&A.setValue(H,`pointShadowMap`,b.state.pointShadowMap,lt)),i.isSkinnedMesh){A.setOptional(H,i,`bindMatrix`),A.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(H,`boneTexture`,e.boneTexture,lt))}i.isBatchedMesh&&(A.setOptional(H,i,`batchingTexture`),A.setValue(H,`batchingTexture`,i._matricesTexture,lt),A.setOptional(H,i,`batchingIdTexture`),A.setValue(H,`batchingIdTexture`,i._indirectTexture,lt),A.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(H,`batchingColorTexture`,i._colorsTexture,lt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&xt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(ay===null&&(ay=new ol(iy,16,16,Ee,pe),ay.name=`DFG_LUT`,ay.minFilter=ie,ay.magFilter=ie,ay.wrapS=te,ay.wrapT=te,ay.generateMipmaps=!1,ay.needsUpdate=!0),ay)),O){if(A.setValue(H,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&ht.refreshFogUniforms(j,a),ht.refreshMaterialUniforms(j,r,re,ne,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}n0.upload(H,bn(v),j,lt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(n0.upload(H,bn(v),j,lt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(H,`center`,i.center),A.setValue(H,`modelViewMatrix`,i.modelViewMatrix),A.setValue(H,`normalMatrix`,i.normalMatrix),A.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Et.update(n,w),Et.bind(n,w)}}return w}(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ft.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Tt.setup(i,r,s,n,c);let h,g=St;if(c!==null&&(h=dt.get(c),(g=Ct).setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*rt()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*rt()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(at.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?dt.get(c).bytesPerElement:1,o=ct.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=_t.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),be=this.localClippingEnabled,(ye=vt.init(this.clippingPlanes,be))===!0&&vt.setGlobalState(this.clippingPlanes,t),D!==null&&yt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];sn(o,n,t,e),r.add(o)}else sn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ct.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}at.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let cn=null;function ln(){dn.stop()}function un(){dn.start()}let dn=new uh;function fn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ce.setFromMatrixPosition(e.matrixWorld).applyMatrix4(xe);let i=pt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Ce.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=pt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ce.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ce.copy(e.boundingSphere.center)),Ce.applyMatrix4(e.matrixWorld).applyMatrix4(xe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Ce.z,s,t)}}else a.visible&&b.push(e,i,a,n,Ce.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)fn(i[e],t,n,r)}function pn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ye===!0&&vt.setGlobalState(T.clippingPlanes,n),r&&U.viewport(I.copy(r)),i.length>0&&hn(i,t,n),a.length>0&&hn(a,t,n),o.length>0&&hn(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function mn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=at.has(`EXT_color_buffer_half_float`)||at.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new pi(1,1,{generateMipmaps:!0,type:e?pe:oe,minFilter:ae,samples:Math.max(4,ot.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ei.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ee),(z=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),nt&&bt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ye===!0&&vt.setGlobalState(T.clippingPlanes,r),hn(e,n,r),lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a),at.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,gn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ee,z),d!==void 0&&(r.viewport=d),T.toneMapping=u}function hn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&gn(o,t,n,s,l,c)}}function gn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function _n(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yn(e,t,n){t.isScene!==!0&&(t=we);let r=ct.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=mt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=mt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ut.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,on),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return xn(e,s),d}else s.uniforms=mt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=mt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=vt.uniform),xn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=_n(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=n0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function xn(e,t){let n=ct.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Sn(e){let t=ct.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ot.textureFormatReadable(e.format),t.__typeReadable=ot.textureTypeReadable(e.type)),t}dn.setAnimationLoop(function(e){cn&&cn(e)}),typeof self<`u`&&dn.setContext(self),this.setAnimationLoop=function(e){cn=e,tn.setAnimationLoop(e),e===null?dn.stop():dn.start()},tn.addEventListener(`sessionstart`,ln),tn.addEventListener(`sessionend`,un),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ir(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=tn.enabled===!0&&tn.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),tn.enabled===!0&&tn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(tn.cameraAutoUpdate===!0&&tn.updateCamera(t),t=tn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=_t.get(e,C.length),x.init(t),x.state.textureUnits=lt.getTextureUnits(),C.push(x),xe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ve.setFromArrayCamera(t):_e.setFromProjectionMatrix(xe,Tn,t.reversedDepth),be=this.localClippingEnabled,ye=vt.init(this.clippingPlanes,be),b=gt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,tn.enabled===!0&&tn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&fn(e,t,-1/0,T.sortObjects)}fn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(V,se),(nt=tn.enabled===!1||tn.isPresenting===!1||tn.hasDepthSensing()===!1)&&bt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ye===!0&&vt.beginShadows();let i=x.state.shadowsArray;if(yt.render(i,e,t),ye===!0&&vt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mn(n,r,e,i[t]);nt&&bt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pn(b,e,n,n.viewport)}}else r.length>0&&mn(n,r,e,t),nt&&bt.render(e),pn(b,e,t)}N!==null&&M===0&&(lt.updateMultisampleRenderTarget(N),lt.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Tt.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],lt.setTextureUnits(x.state.textureUnits),ye===!0&&vt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=ct.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ct.get(e.texture).__webglTexture=t,ct.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ct.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=ct.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest,U.viewport(I),U.scissor(L),U.setScissorTest(R),P=-1;return}if(o.__webglFramebuffer===void 0)lt.setupRenderTarget(e);else if(o.__hasExternalTextures)lt.rebindTextures(e,ct.get(e.texture).__webglTexture,ct.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ct.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);lt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ct.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&lt.useMultisampledRTT(e)===!1?ct.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest}else I.copy(ce).multiplyScalar(re).round(),L.copy(ue).multiplyScalar(re).round(),R=fe;if(n!==0&&(r=O),U.bindFramebuffer(H.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(I),U.scissor(L),U.setScissorTest(R),i){let r=ct.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=ct.get(e.textures[r]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=ct.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}P=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ir(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ct.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=Sn(o);if(u.__formatReadable===!1){ir(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ir(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,wt.convert(c),wt.convert(l),a)}finally{U.bindFramebuffer(H.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ct.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let f=Sn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,wt.convert(u),wt.convert(d),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),U.bindFramebuffer(H.READ_FRAMEBUFFER,o);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(p),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;lt.setTexture2D(e,0),U.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=wt.convert(t.format),_=wt.convert(t.type),v;t.isData3DTexture?(lt.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(lt.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(lt.setTexture2D(t,0),v=H.TEXTURE_2D),U.activeTexture(H.TEXTURE0),U.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(H.UNPACK_ROW_LENGTH),b=U.getParameter(H.UNPACK_IMAGE_HEIGHT),x=U.getParameter(H.UNPACK_SKIP_PIXELS),S=U.getParameter(H.UNPACK_SKIP_ROWS),C=U.getParameter(H.UNPACK_SKIP_IMAGES);U.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(H.UNPACK_SKIP_PIXELS,l),U.pixelStorei(H.UNPACK_SKIP_ROWS,u),U.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ct.get(e),r=ct.get(t),h=ct.get(n.__renderTarget),g=ct.get(r.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ct.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ct.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ct.has(e)){let n=ct.get(e),r=ct.get(t);U.bindFramebuffer(H.READ_FRAMEBUFFER,k),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(H.UNPACK_ROW_LENGTH,y),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(H.UNPACK_SKIP_PIXELS,x),U.pixelStorei(H.UNPACK_SKIP_ROWS,S),U.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){ct.get(e).__webglFramebuffer===void 0&&lt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?lt.setTextureCube(e,0):e.isData3DTexture?lt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?lt.setTexture2DArray(e,0):lt.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,U.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ei._getDrawingBufferColorSpace(e),t.unpackColorSpace=ei._getUnpackColorSpace()}},sy=[[`Basel`,`forest`,`gold`,`Schwarzwald`,.93,-.26,.085,0xeee7c1],[`Bern`,`alps`,`ice`,`Berner Alpen`,.35,.21,.265,0xb6d5dc],[`Zürich`,`coast`,`lake`,`Seeufer`,.18,-.21,.167,8766120,3180192],[`München`,`alps`,`day`,`Alpenvorland`,.55,.37,.143,0xb7d894],[`Salzburg`,`alps`,`rose`,`Schneegipfel`,.2,-.26,.286,0x9ca7ab],[`Wien`,`river`,`rose`,`Donauufer`,.26,.18,.062,0xf5a559,5536153],[`Bratislava`,`plain`,`lake`,`Windpark`,.18,-.32,.036,0xe5cc79],[`Budapest`,`river`,`after`,`Donaubrücken`,.15,-.12,.071,0xe3ab80,3555943],[`Zagreb`,`forest`,`noon`,`Herbstwald`,.86,.24,.125,0xff8a30],[`Ljubljana`,`alps`,`lake`,`Karawanken`,.31,-.23,.215,8895370],[`Venedig`,`coast`,`rose`,`Lagune`,0,.23,.024,0xefaf6a,4425626],[`Rom`,`south`,`gold`,`Zypressenhügel`,.22,.31,.11,0xc0ad67],[`Mailand`,`city`,`ice`,`Alpenblick`,.13,-.25,.182,0xa7bab1],[`Lyon`,`alps`,`gold`,`Alpenpass`,.3,.15,.25,0xe7a461],[`Barcelona`,`coast`,`noon`,`Mittelmeer`,.16,.33,.069,0xc9a94c,494756],[`Madrid`,`south`,`noon`,`Kastilisches Hochland`,.07,-.38,.09,0xd78f32],[`Lissabon`,`coast`,`gold`,`Tejo-Brücke`,0,-.16,.04,0xd0a345,4224136],[`Bordeaux`,`vine`,`rose`,`Weingüter`,.24,.15,.089,0xef903f],[`Paris`,`city`,`gold`,`Stadtautobahn`,.1,-.27,.048,0xcab170],[`Luxemburg`,`forest`,`lake`,`Waldviadukt`,.73,.26,.155,0x9ed778],[`Saarbrücken`,`forest`,`after`,`Industriewald`,.64,-.28,.074,0xd9a05f],[`Mainz`,`vine`,`day`,`Rheinhessen`,.13,-.3,.081,0xcee170],[`Wiesbaden`,`river`,`gold`,`Rheinbrücke`,.28,.24,.074,0xe8c468,3963015],[`Frankfurt`,`city`,`after`,`Bankenviertel`,.05,.14,.032,9085079],[`Erfurt`,`forest`,`gold`,`Thüringer Wald`,.96,.28,.117,0xff8030],[`Dresden`,`river`,`lake`,`Elbtal`,.24,-.12,.078,9555849,6065311],[`Prag`,`river`,`rose`,`Moldau`,.26,-.33,.105,0xe99144,7890800],[`Warschau`,`city`,`day`,`Skyline`,.13,-.32,.021,0xbccaa1],[`Berlin`,`city`,`after`,`Stadtring`,.16,.17,.025,8295798],[`Potsdam`,`river`,`ice`,`Havelseen`,.46,-.28,.046,0xbee0e5,6718101],[`Magdeburg`,`plain`,`gold`,`Börde`,.14,.28,.023,0xd2c350],[`Schwerin`,`river`,`gold`,`Seenlandschaft`,.37,-.2,.05,0xf3a64a,5148061],[`Hamburg`,`port`,`after`,`Containerhafen`,0,-.24,.018,0xa3b899,3230050],[`Kiel`,`port`,`day`,`Förde`,0,.3,.028,9227414,3636119],[`Kopenhagen`,`coast`,`ice`,`Meeresbrücke`,0,-.15,.011,9217191,4811912],[`Bremen`,`plain`,`rose`,`Marschland`,.2,-.29,.02,0x99b98c],[`Hannover`,`plain`,`day`,`Windräder`,.32,.37,.049,0xbfe178],[`Düsseldorf`,`city`,`rose`,`Rheinturm`,.12,-.18,.026,0xe6a558],[`Amsterdam`,`port`,`gold`,`Nordseekanal`,0,.22,.014,0x9fbd70,5732745],[`Brüssel`,`city`,`lake`,`Atomium`,.16,.21,.03,0xafd9a6],[`Köln`,`city`,`noon`,`Domtürme`,.18,-.25,.041,0xc6ce9a],[`Stuttgart`,`vine`,`gold`,`Weinberge`,.31,.27,.11,0xe7ac42],[`Karlsruhe`,`forest`,`day`,`Hardtwald`,.8,-.3,.076,0xaedc94],[`Breisgau`,`vine`,`lake`,`Kaiserstuhl`,.31,.21,.123,0xd4e979]],cy={gold:[0xffb873,4546695,0xc29979,0xffd49c,.133,1,.07],day:[0xbfe2f5,3570372,0xbad2de,0xfff3d9,.318,1.08,.05],noon:[0xffefd0,4361682,0xdac6a0,0xffebc3,.365,1.14,.08],ice:[0xe7efff,6655939,0xc0cfeb,0xe4efff,.212,.87,.1],lake:[0xffe6c6,4432079,0xb1cad0,0xffe8c0,.185,1,.05],rose:[0xff946b,5523833,0xc78984,0xffbc8a,.095,.8,.21],after:[0xea7560,1255769,6446720,0xe7b3e3,.021,.49,.86]},ly=new Map;for(let[e,t,n,r,i,a,o,s,c=5275792]of sy){let[l,u,d,f,p,m,h]=cy[n],g=t===`coast`||t===`port`,_=+(g||t===`river`),v=+(g&&e!==`Barcelona`&&e!==`Zürich`),y=t===`south`?1:t===`vine`?.38:n===`noon`?.6:0,b=+(t===`alps`||e===`Zürich`||e===`Mailand`),x=e===`Bern`?.76:e===`Salzburg`?.58:e===`Potsdam`?.82:0,S=+(t===`plain`);ly.set(e,{city:e,type:t,time:n,title:r,density:i,bearing:a,ridge:o,height:p,brightness:m,dusk:h,waterLeft:v,waterRight:_,dry:y,alpine:b,wintry:x,paddock:S,horizon:new q(l),zenith:new q(u),haze:new q(d),light:new q(f),leaves:new q(s),sea:new q(c).convertLinearToSRGB()})}var uy=e=>ly.get(e),dy=F.map(e=>({...e,style:uy(e.city)}));function fy(e){let t=e<0?0:e%P,n=0,r=dy.length-1;for(;n<r;){let e=n+r+1>>1;dy[e].start>t?r=e-1:n=e}return dy[n]}var py=e=>fy(e).style,my=(e,t)=>t<0?e.waterLeft:e.waterRight;function hy(e){let t=(1420-e%1035)%1035-27,n=Math.round(e+t),r=fy(n),i=n%P-r.start;return!(r.length-i>750&&i>15)||r.style.waterRight?-1e3:t}var gy=[`height`,`brightness`,`dusk`,`waterLeft`,`waterRight`,`bearing`,`ridge`,`dry`,`alpine`,`wintry`,`density`,`paddock`],_y=[`horizon`,`zenith`,`haze`,`light`,`leaves`,`sea`];function vy(e,t={}){let n=fy(e),r=n.style,i=dy[(n.index+1)%dy.length].style,a=n.start+n.length-e%P,o=1-W.smoothstep(a,0,245);for(let e of gy)t[e]=W.lerp(r[e],i[e],o);for(let e of _y)(t[e]??=new q).copy(r[e]).lerp(i[e],o);return t}function yy(e){let t=e/281-.6,n=e/123+1.24,r=e/196-1.18,i=.12*Math.cos(t)+.051*Math.cos(n),a=.018*Math.cos(r),o=33.72*Math.sin(t)+6.273*Math.sin(n),s=3.528*Math.sin(r);return{distance:e,heading:i,elevation:a,x:e=>33.72*Math.sin(t+e/281)+6.273*Math.sin(n+e/123)-o-i*e,y:e=>3.528*Math.sin(r+e/196)-s-a*e,yaw:e=>.12*Math.cos(t+e/281)+.051*Math.cos(n+e/123)-i}}var by=Array.from({length:165},(e,t)=>-14+t*1.4+.011*t*t);function xy(e,t,n){let r=new Ts,i=165*t.length,a=new ls(new Float32Array(i*3),3).setUsage(wn),o=[],s=[],c=[],l=n.isShaderMaterial?new ls(new Float32Array(i),1).setUsage(wn):null;l&&r.setAttribute(`shore`,l);for(let e=0;e<=164;e++)for(let n=0;n<t.length;n++){let[r,i,a]=t[n];o.push(l?r:(i-.38)/.38,by[e]),a&&s.push(...new q(a).toArray());let u=e*t.length+n,d=u+t.length;e<164&&n<t.length-1&&!t[n][3]&&c.push(u,u+1,d,d,u+1,d+1)}r.setIndex(c),r.setAttribute(`position`,a),r.setAttribute(`uv`,new J(o,2)),s.length&&r.setAttribute(`color`,new J(s,3));let u=new il(r,n);return u.frustumCulled=!1,e.add(u),(e,n,r)=>{let i=0;for(let o=0;o<=164;o++)for(let[s,c]of t){let t=c;if(l){let e=s>=16?r[o].waterRight:s<=-22?r[o].waterLeft:0;l.setX(i,e),t=W.lerp(c,-.72,e)}a.setXYZ(i++,e[o]+s,n[o]+t,-by[o])}l&&(l.needsUpdate=!0),a.needsUpdate=!0}}function Sy(e,t,n,r){let i=new hl(t,n,r);return i.instanceMatrix.setUsage(wn),i.frustumCulled=!1,e.add(i),i}function Cy(e,t,n,r=Array.from({length:3},()=>new K(0,-100,0))){let i=new Sf({uniforms:{tide:{value:0},coastShift:{value:0},coast:{value:new q},sunAngle:{value:0},hot:{value:0},dusk:{value:0},lightLevel:{value:1},shade:{value:1},pasture:{value:0},haze:{value:new q},headlamps:{value:r},radar:{value:new G},wet:{value:0},cloud:{value:0},snow:{value:0},rear:{value:Array.from({length:4},()=>new G)},aggregate:{value:t},bridge:{value:0},gantry:{value:0},grain:{value:function(){let e=new Uint8Array(262144),t=124;for(let n=0;n<e.length;n++)t=1664525*t+0x3c6ef35f>>>0,e[n]=t>>>24;let n=new ol(e,512,512,we);return n.wrapS=n.wrapT=ee,n.magFilter=ie,n.minFilter=1008,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}()},travel:{value:0},playerX:{value:0},flash:{value:0}},vertexShader:`
      varying vec2 road;
      varying float water;
      attribute float shore;
      void main(){
        water=shore;
        road = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D grain, aggregate;
      uniform float bridge, gantry, wet, cloud, snow;
      uniform float tide,coastShift,sunAngle,hot,dusk,lightLevel,shade,pasture;
      varying float water;
      uniform vec3 coast,haze;
      uniform vec2 rear[4];
      uniform vec3 headlamps[3];
      uniform vec2 radar;
      uniform float travel, playerX, flash;
      varying vec2 road;
      float noiseAt(vec2 p) { return texture2D(grain, p).r - .5; }
      float line(float d,float w) {
        float aa = max(.001, .6*fwidth(d));
        return 1. - smoothstep(w-aa,w+aa,abs(d));
      }
      void main() {
        float x = road.x;
        float z = road.y;
        float s = z + travel;
        vec2 p = vec2(x,s);
        float grit = noiseAt(p * vec2(.159,.066)) + .44*noiseAt(p*.031);
        float fine = noiseAt(p*vec2(.023,.002)) + noiseAt(p*.004)*.54;
        float shadowField = sin(s*.055-x*.077)+.32*sin(s*.421-x*.68)+.17*noiseAt(p*.001);
        // Uneven penumbra under high crowns. The larger patches fade out
        // where the left bank dips and the open fields start.
        float source = s+2.55*(x+24.);
        float cover = .52+.36*sin(source*.013-1.)+.17*sin(source*.033);
        float grove = smoothstep(.19,.62,cover);
        float speckle = noiseAt(vec2(source*.0021, x*.0011));
        float canopy = shadowField+(speckle+.32*noiseAt(vec2(source*.0054,x*.003)))*.79*grove;
        float light = mix(1.,smoothstep(-1.1,-.38,canopy),(.24+.76*grove)*shade);
        float laneX = x < -3.25 ? -x - 6.50 : x;
        float stripe = mod(laneX + 1.875,3.75)-1.875;
        float distanceFromEdge = min(laneX+1.875,9.375-laneX);
        float asphalt = min(laneX+2.64,11.94-laneX);
        // Wheel polish follows the lane. Offset the tracks by a few cm
        // using the same filtered road noise, not the current camera.
        float tread=abs(stripe+.085*fine)-.81;
        float tire=exp(-11.*tread*tread);
        float shimmer = pow(max(0.,dot(normalize(vec3(x-playerX,2.5,z)),normalize(vec3(sunAngle*1.35,.27,1.)))),15.);
        float dust = noiseAt(p*vec2(.006,.00032));
        float rock = texture2D(aggregate,p*vec2(.26,.061)).g-.295;
        float wear = texture2D(aggregate,p*vec2(.09,.004)).g-.295;
        vec3 base = vec3(.310,.308,.310) + .063*grit + .042*fine + .037*dust+.63*rock+.27*wear;
        // The narrow binder joint and repaired sections run beside the
        // white lines. Fade away subpixel repairs to prevent flicker.
        float closeUp=1.-smoothstep(8.,58.,z);
        float seam = abs(stripe)-1.60+.026*fine;
        float joint=line(seam,.023);
        float tar=1.-smoothstep(-.16,.33,dust+.44*fine);
        base -= closeUp*(.059*joint+(.014+.048*tar)*line(seam+.077,.041));
        base += .022*cos(stripe*1.67)-(.039+.031*wear)*tire;
        base += vec3(.031,.035,.041)*tire*smoothstep(3.,39.,z)*(1.-cloud);
        base -= .029*smoothstep(.04,.31,wear+.30*dust)*smoothstep(.19,.62,abs(stripe));
        base += (.054+.028*fine)*smoothstep(8.,210.,z);
        // A narrow warm reflection follows polished aggregate and the
        // lit wheel tracks. Preserve the cooler sky fill in shadow.
        float glancing=shimmer*shimmer;
        base+=vec3(.132,.106,.084)*shimmer*(.8+grit*.44)*(1.-cloud)*(1.-dusk);
        base+=vec3(.205,.12,.046)*glancing*glancing*(.62+.48*tire+rock+.48*dust)*light*(1.-cloud)*(1.-dusk);
        base -= .07 * (1.-smoothstep(-.4,.4,distanceFromEdge));
        base -= .053*tar*line(stripe+.19+.048*fine,.017)*closeUp;
        float atDash = abs(mod(s+3.,18.)-9.);
        float dashes = line(atDash,3.);
        float chip=closeUp*max(0.,-.19-grit-.65*rock);
        float paint=max(line(distanceFromEdge,.097-.031*chip),
          line(abs(stripe)-1.875,.086-.033*chip)*dashes*step(.5,distanceFromEdge));
        float coverage=clamp(.918+.076*fine+.335*rock-.49*chip,0.,1.);
        base=mix(base,vec3(.99,.979,.948)+.105*grit,paint*coverage);
        // Rolled gravel and a dark band of road dirt along the hard shoulder.
        float divider=1.-smoothstep(-2.05,-1.98,laneX);
        vec3 shoulder=mix(vec3(.244,.242,.226),vec3(.384,.356,.303),hot);
        base=mix(base,shoulder*(.81+.45*fine)+.46*rock+.17*grit,divider*.68);
        if(asphalt < 0.) {
          float meadow=texture2D(grain,p*.000046).r;
          float furrow=sin(.71*x+.172*s+1.5*meadow);
          float grass=noiseAt(p*vec2(.0022,.00093));
          vec3 green=mix(vec3(.216,.289,.136),vec3(.524,.536,.229),meadow);
          green=mix(green,vec3(.70,.518,.305),hot*(.75+.47*meadow));
          float plot=smoothstep(.45,.51,meadow+.18*sin(x*.049+s*.019));
          green=mix(green,vec3(.70,.56,.236),plot*pasture);
          green*=.91+.084*pasture*furrow+.39*grass+.22*fine;
          base = mix(vec3(.29,.284,.205),green,smoothstep(.0,.8,-asphalt+.21*grit));
          base += grit*.15 + fine*.08 + dust*.086 + .12*noiseAt(p*.00057);
          base *= .75+.27*smoothstep(-.8,1.0,cos(x*1.23+s*.079)+.8*dust);
          base=mix(base,shoulder*(.81+.38*fine)+.33*rock+.12*grit,divider*.68);
        }
        if(wet>.001){
          // Broad sky reflection at grazing angles. Wheel tracks break up the
          // puddles. Reflected lights project towards the trailing camera.
          float pool=smoothstep(-.23,.29,dust+.68*wear+.22*fine+.42*rock);
          float angle=1.-clamp(3./(abs(z+6.)+2.7),0.,1.);
          float fresnel=angle*angle*angle;
          vec3 roadSky=vec3(.36,.456,.55)+vec3(.2,.19,.16)*exp(-.10*abs(x-playerX+z*.24));
          vec3 wetBase=base*vec3(.52,.61,.71);
          float glossy=.325+.325*pool+.1*grit-.12*tire;
          wetBase=mix(wetBase,roadSky,clamp((.16+fresnel)*glossy,0.,.86));
          wetBase+=vec3(.13,.14,.15)*(.72*rock+.30*dust+grit);
          if(asphalt>0.){
            base=mix(base,wetBase,wet*(1.-.77*paint));
            if(x< -3.25 && z<82.){
              // Stretch the two lamp streaks toward the camera. Broken
              // patches of wet aggregate carry most of the reflection.
              for(int i=0;i<3;i++){
                vec3 lamp=headlamps[i];
                float dz=lamp.y-z;
                if(dz<0. || dz>16.)continue;
                float along=clamp(dz/max(5.,lamp.y+7.),0.,.6);
                float dx=abs(x-mix(lamp.x,playerX,along)+fine*.14);
                float spread=abs(dx-lamp.z*(1.-along));
                float core=1.-smoothstep(.05,.24+.049*dz,spread);
                float shape=(1.-smoothstep(0.,16.,dz))*(1.-smoothstep(56.,82.,lamp.y));
                float lightPool=core*(.56+.25*pool+.24*grit)+.14*(1.-smoothstep(.1,1.9,dx));
                base+=vec3(.75,.68,.49)*lightPool*shape*wet*smoothstep(0.,5.,lamp.y);
              }
            }else if(x>=-3.25)for(int i=0;i<4;i++){
              float dz=rear[i].y-z;
              float dx=abs(x-rear[i].x+(rear[i].x-playerX)*dz/max(4.,rear[i].y+7.));
              float glint=1.-smoothstep(.028,.21+.034*max(0.,dz),abs(dx-.71+.062*fine));
              float reflection=1.-smoothstep(42.,58.,rear[i].y);
              base+=vec3(.7,.058,.022)*wet*glint*reflection*step(0.,dz)*(1.-smoothstep(0.,11.,dz))*(.45+.32*grit+.18*pool);
            }
          }
        }
        if(snow>.001){
          float shoulder=1.-smoothstep(-.30,.09,distanceFromEdge+.15*dust+.09*fine);
          float drift=clamp(.05+.22*dust+.16*fine+.15*rock+.06*abs(stripe)-.24*tire,0.,.28);
          float frost=max(shoulder,drift*(1.-paint));
          vec3 powder=vec3(.81,.875,.94)+.075*grit+.05*fine+.09*rock+.034*dust;
          float offRoad=smoothstep(12.,18.,laneX);
          float driftField=.065*sin(s*.142+.23*x+fine)+.046*shadowField+.24*dust;
          powder+=offRoad*(.078+driftField);
          base=mix(base,powder,snow*frost);
        }
        // Long, intermittent shadows across the surface from roadside vegetation.
        base *= mix(vec3(.52,.647,.806),vec3(1.04,1.,.989),mix(light,.61,cloud));
        float pier = abs(z-bridge+3.7);
        float steel = abs(z-gantry+11.);
        float shadeMask = (1.-smoothstep(4.5,5.4,pier)) + (1.-smoothstep(1.3,1.8,steel)) * smoothstep(1.,3.,x);
        base *= mix(vec3(1.),vec3(.54,.65,.76),clamp(shadeMask,0.,1.));
        float rail = smoothstep(-2.01,-1.92,x)*(1.-smoothstep(-1.58,-1.47,x));
        float postDist = abs(mod(s+5.+(x+2.7)*2.5+2.,4.)-2.);
        float post = line(postDist,.078)*smoothstep(-2.72,-2.61,x)*(1.-smoothstep(-1.55,-1.47,x));
        float nearestRail=min(abs(laneX+2.69),abs(laneX-12.41));
        float footing=1.-smoothstep(.0,.54,nearestRail);
        float railRoot=1.-smoothstep(.06,.32,abs(mod(s+7.,4.)-2.));
        float median=1.-smoothstep(-2.74,-2.16,laneX);
        base *= (1.-.39*footing*(.56+.44*railRoot))*(1.-.16*median);
        base *= 1.-light*(1.-cloud*.7)*(.28*rail+.23*post*(1.-rail));
        // Grazing flash from the median, stretched on wet asphalt.
        if(radar.x>0. && asphalt>0. && z<26.){
          float dz=radar.y-z;
          float lateral=x-mix(-3.25,playerX,clamp(dz/max(6.,radar.y+7.),0.,1.));
          float pool=exp(-.029*dz*dz-.23*lateral*lateral);
          float streak=exp(-.009*dz*dz-1.6*lateral*lateral)*smoothstep(-2.,2.,dz);
          base+=vec3(1.,.092,.036)*radar.x*(.36*pool+.62*wet*streak)*(.83+grit*.31+.43*rock);
        }
        float beam = exp(-pow(abs((x-playerX)/(.65+.16*max(z,0.))),2.));
        base += vec3(.42,.52,.62)*flash*beam*smoothstep(2.,6.,z)*(1.-smoothstep(8.,60.,z));
        base*=mix(vec3(1.),vec3(.63,.72,.93),dusk)*(.77+.23*lightLevel);
        // Snow receives diffuse skylight outside the dark tyre lanes.
        base=mix(base,base*vec3(1.16,1.10,1.01)+.052,snow*smoothstep(12.,19.,laneX));
        base+=vec3(.10,.096,.076)*beam*dusk*smoothstep(1.,8.,z)*(1.-smoothstep(20.,90.,z));
        // Pack a signed ripple into the otherwise unused alpha of visible
        // water. The lens can reuse the rendered skyline without another pass.
        float mask=1.;
        if(water>.001){
          vec2 pos=vec2(x+coastShift,s);
          float swell=texture2D(grain,pos*vec2(.00016,.00053)+vec2(.17,.13)*tide,-.9).r-.5;
          float chop=texture2D(grain,pos*vec2(.00086,.0043)-vec2(.1,.67)*tide,-1.7).r-.5;
          float crest=texture2D(grain,pos*vec2(.0017,.008)+swell*.004,-2.).r-.5;
          float wave=swell*.48+.74*chop+.39*crest;
          float grazing=smoothstep(8.,158.,z);
          vec3 sea=mix(coast,haze,.15+.42*grazing);
          sea*=.78+.22*smoothstep(12.,44.,abs(x))+.38*wave;
          sea+=vec3(.11,.134,.15)*smoothstep(.17,.41,wave);
          float angle=abs(atan(x-playerX,max(z+7.,1.))-sunAngle+.29*wave);
          sea+=vec3(.93,.65,.39)*(1.-cloud)*exp(-9.*angle)*(.34+.68*smoothstep(-.1,.38,wave));
          sea*=.65+.35*smoothstep(.35,1.,water);
          base=mix(base,sea,smoothstep(.1,.98,water));
          if(water>.92)mask=.25+.42*wave;
        }
        vec3 mist=mix(haze,mix(vec3(.53,.60,.68),vec3(.82,.87,.92),snow),cloud);
        base = mix(base,mist,smoothstep(55.-cloud*18.,554.-cloud*263.,z));
        gl_FragColor = sRGBTransferEOTF(vec4(max(base,vec3(0.)),mask));
      }`}),a=[-1,1].map(t=>function(e,t,n,r){let i=new Ts,a=new ls(new Float32Array(by.length*12),3).setUsage(wn),o=new ls(new Float32Array(by.length*8),2).setUsage(wn),s=[];for(let e=0;e<164;e++)for(let t=0;t<3;t++){let n=e*4+t;s.push(n,n+4,n+1,n+1,n+4,n+5)}i.setAttribute(`position`,a),i.setAttribute(`uv`,o),i.setIndex(s);let c=new il(i,new pc({map:n,side:2,color:0xdfdbcb})),l={value:0};c.material.onBeforeCompile=e=>{e.uniforms.coat=l,e.uniforms.dry=r.hot,e.uniforms.underbrush=r.grain,e.fragmentShader=`uniform float coat,dry; uniform sampler2D underbrush;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      vec3 hills=diffuseColor.rgb;
      // Anchor patchy turf to the same repeating 56 m bank UVs. Avoid
      // the stretched green bands at the foot of the roadside cutting.
      vec2 bank=vMapUv*vec2(.5,.18);
      float turf=texture2D(underbrush,bank).r;
      float weeds=texture2D(underbrush,bank*3.).r;
      float cover=smoothstep(.03,.46,vMapUv.y+.14*turf);
      vec3 earth=mix(vec3(.077,.061,.037),vec3(.21,.146,.077),dry);
      hills=mix(earth,hills,.36+.64*cover);
      hills*=vec3(.91,.97,.94)*(.56+.58*turf+.31*weeds)*(.72+.28*cover);
      float fine=dot(hills,vec3(.25,.68,.07));
      float layer=smoothstep(.005,.14,fine+.09*(1.-vMapUv.y));
      vec3 snowfield=vec3(.53,.65,.77)*(.51+.51*layer+.36*fine);
      diffuseColor.rgb=mix(hills,snowfield,coat*(.69+.31*layer));
    `)},c.frustumCulled=!1,e.add(c);let u=t>0?12.85:19.38,d=[0,3,7,10],f=[0,.23,.69,1];return(n,r)=>{let i=e.userData.region;c.material.color.setRGB(.75+i.dry*.32,.72-i.dry*.15,.62-i.dry*.15).multiplyScalar(i.brightness),l.value=e.userData.weather.snow;for(let e=0;e<by.length;e++){let i=by[e],s=n.distance+i,c=.52+.36*Math.sin(s*.013+t)+.17*Math.sin(s*.033),l=r[e],p=my(l,t),m=.48+Math.max(0,c)*(3.45+1.65*Math.sin(s*.102)+.36*Math.cos(s*.46))*Math.min(1,l.density*1.45),h=n.x(i),g=n.y(i);for(let r=0;r<4;r++){let c=u+d[r]+(r===0?0:1.55*Math.cos(s*.053));a.setXYZ(e*4+r,h+t*c,g+(p?-1.27:-.12+f[r]*m),-i),o.setXY(e*4+r,(n.distance%56+i)/28,f[r]*.94)}}a.needsUpdate=o.needsUpdate=!0}}(e,t,n,i.uniforms)),o=xy(e,[[-400,3.1],[-86,1.8],[-22,-.12],[-19.1,0],[-18,0],[12,0],[12.68,0],[16,.12],[18,.28],[65,3.3],[400,4.2]],i),s=function(e){let t=new Uint8Array(131072),n=547,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<512;e++){let n=((e+.5)/512-.5)*4,i=(r()-.5)*.11+.045*Math.sin(n*12.7);for(let a=0;a<64;a++){let o=(a+.5)/64,s=.84+.165*(r()-.5)+i*(1-o);Math.abs(n)<.13&&(s*=.93),Math.abs(n+.13)<.011&&(s*=.49),Math.abs(n+.113)<.006&&(s*=1.33);let c=(Math.abs(n)-.072)*128,l=(Math.abs(o-.5)-.271)*49,u=c*c+l*l;u<10&&(s*=.36),u<5&&(s=.85+.22*l-.12*c);let d=4*(a*512+e);t.fill(Math.min(255,s*255),d,d+3),t[d+3]=255}}let i=new ol(t,512,64);i.wrapS=ee,i.magFilter=ie,i.minFilter=ae,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0;let a=new pc({map:i,vertexColors:!0,side:2});return a.onBeforeCompile=t=>{t.uniforms.station=e.travel,t.uniforms.overpass=e.bridge,t.uniforms.clouds=e.cloud,t.uniforms.snowfall=e.snow,t.uniforms.duskLevel=e.dusk,t.uniforms.canopyDensity=e.shade,t.vertexShader=`
      uniform float station,overpass,clouds,snowfall,duskLevel,canopyDensity;
    `+t.vertexShader.replace(`#include <color_vertex>`,`
      #include <color_vertex>
      float s=station+uv.y;
      float sun=1.-clouds;
      vMapUv=vec2((s+7.)*.25,uv.x);
      float shade=smoothstep(3.9,6.1,abs(uv.y-overpass+3.7));
      float forest=sin(s*.055-position.x*.077)+.26*sin(s*.421-position.x*.68);
      shade*=1.-.52*canopyDensity*(1.-smoothstep(-1.1,-.38,forest));
      float top=smoothstep(.78,.97,uv.x);
      float upper=smoothstep(.52,.86,uv.x);
      vec3 sunset=mix(vec3(1.,.77,.55),vec3(1.,.41,.25),duskLevel);
      vec3 sky=mix(vec3(.71,.81,1.04),vec3(.39,.54,.91),duskLevel);
      vec3 key=mix(sky,sunset,(.38+.62*top)*sun*shade);
      vColor.rgb*=key*(.56+.44*shade)*(.79+.21*upper);
      vColor.rgb=mix(vColor.rgb,vec3(.80,.86,.92),snowfall*top*.75);
    `)},a}(i.uniforms),c=[-2.69,-3.81,12.41,-18.91],l=xy(e,c.flatMap(e=>{let t=e===-2.69||e===-18.91?1:-1;return[[e,.38,3488066],[e+t*.09,.44,9410206],[e+t*.09,.49,0xb7c2ce],[e,.566,5002588],[e+t*.09,.64,0xbac2c5],[e+t*.09,.7,7962501],[e,.76,0xe7ebeb],[e-t*.092,.76,0xbfc4c6,!0]]}),s),u=new wf({color:7698820,roughness:.65,metalness:.31}),d=Sy(e,new su(.115,.82,.127),u,508),f=new pc({vertexColors:!0,side:2}),p=[!0,!1].map(t=>Sy(e,function(e){let t=[],n=[];function r(e,r,i,a){t.push(...e,...r,...i);let o=new q(a).toArray();n.push(...o,...o,...o)}function i(e,t,n,i,a){r(e,t,n,a),r(e,n,i,a)}let a=e?-1:1,o=(e,t)=>[e,t+a*.25*e,.053],s=[9736070,0xdedbd2,0xe9e9e2];for(let[e,t,n]of[[-.12,.78,!1],[.78,1.045,!0],[1.045,1.098,!1]]){let a=o(-.07,e),c=o(.07,e),l=o(-.07,t),u=o(.07,t),d=[0,e,-.094],f=[0,t,-.094];i(a,c,u,l,n?1317151:s[2]),i(a,l,f,d,n?593172:s[0]),i(c,d,f,u,n?1053721:s[1]),t>1.09&&r(l,u,f,0xeeeeea)}if(e)for(let e of[.859,.966])for(let t=0;t<8;t++){let n=t=>[.034*Math.cos(t*Math.PI/4),e+.034*Math.sin(t*Math.PI/4),.058];r([0,e,.058],n(t),n(t+1),0xfff8dc)}else i([-.029,.831,.058],[.029,.831,.058],[.029,.99,.058],[-.029,.99,.058],0xfff8dc);let c=new Ts;return c.setAttribute(`position`,new J(t,3)),c.setAttribute(`color`,new J(n,3)),c}(t),f,10)),m=[d,...p],h=new va,g=[],_=[],v=[];return(t,n,r=0,u=0)=>{i.uniforms.radar.value.set(r,r?u:0);let{wet:y,cloud:b,snow:x}=e.userData.weather,S=i.uniforms,C=e.userData.region;if(S.coast.value.copy(C.sea),S.tide.value=n.tick/60*.0016,S.coastShift.value=33.72*Math.sin(t.distance/281-.6)+6.273*Math.sin(t.distance/123+1.24),S.sunAngle.value=t.sunX-t.heading,S.hot.value=C.dry,S.lightLevel.value=C.brightness,S.haze.value.copy(e.fog.color).convertLinearToSRGB(),S.shade.value=C.density,S.pasture.value=C.paddock,S.dusk.value=C.dusk,S.wet.value=y,S.cloud.value=b,S.snow.value=x,s.color.setRGB(1-.21*b-.37*C.dusk,1-.08*b-.23*C.dusk,1-.12*C.dusk),s.color.multiplyScalar(.81+.19*C.brightness),f.color.setRGB(.96-.42*C.dusk,.94-.35*C.dusk,.91-.22*C.dusk),y>.001){let e=S.rear.value;e[0].set(n.x,-2.36);let t=1;for(let r of n.cars)if(!(r.z<0||r.z>67)&&(e[t++].set(r.x,r.z-r.length*.5),t===4))break;for(;t<4;)e[t++].set(-100,-100)}i.uniforms.travel.value=t.distance%18e3,i.uniforms.bridge.value=hy(t.distance),i.uniforms.gantry.value=R(t.distance),i.uniforms.flash.value=n.flash,i.uniforms.playerX.value=n.x;for(let e=0;e<=164;e++)v[e]=py(t.distance+by[e]),g[e]=t.x(by[e]),_[e]=t.y(by[e]);for(let e of a)e(t,v);o(g,_,v),l(g,_);let w=0;for(let e=0;e<127;e++){let n=4*e-5-t.distance%4,r=t.x(n),i=t.y(n);h.rotation.y=-t.yaw(n);for(let e of c){let t=e===-2.69||e===-18.91?-.064:.064;h.position.set(r+e+t,i+.313,-n),h.updateMatrix(),d.setMatrixAt(w++,h.matrix)}}for(let e=0;e<20;e++){let n=50*Math.floor(e/2)+16-t.distance%50,r=e%2==0?-2.84:12.56;h.position.set(t.x(n)+r,t.y(n),-n),h.rotation.y=-t.yaw(n)+(e%2==0?.12:-.12),h.updateMatrix(),p[e%2].setMatrixAt(e>>1,h.matrix)}for(let e of m)e.instanceMatrix.needsUpdate=!0}}var wy=5849394,Ty=4540756,Ey=6909555,e2=0xd4d3c9,t2=3423044,n2=0x9d4534;function r2(e){let t=new lu(.24,.5,1,e?13:19,e?6:9),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getZ(e),i=n.getY(e)+.5,a=Math.atan2(r,t),o=(1+(.13*Math.sin(5*a+.83*i)+.06*Math.sin(11*a-3*i))+.067*Math.sin(i*23+4*a)+.034*Math.cos(a*17+i*31))*(1-.66*i**4),s=i-.5+i*(.046*Math.sin(3*a)+.035*Math.cos(8*a+3*i));n.setXYZ(e,t*o+.085*i*i,s,r*o+.043*i)}return t.computeVertexNormals(),t}var i2=new K(0,1,0);function a2(e,t){let n=e*224+158,r=L(n),{type:i}=uy(r.city),a=(Math.imul(e+3,13013)^Math.imul(r.index+17,0x9e3779b1))>>>0,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296,s=e=>e[Math.floor(o()*e.length)],c=[],l=[],u=new va,d=c,f=new gi;function p(e,t,n,r=0){f=new gi().makeRotationY(r).setPosition(e,t,n)}function m(e,t,n=0){u.updateMatrix(),d.push({shape:e,color:new q(t),finish:n,matrix:new gi().multiplyMatrices(f,u.matrix)})}function h(e,t,n,r,i,a,o,s=0,c=0,l=0){u.position.set(e,t+i*.5,n),u.scale.set(r,i,a),u.rotation.set(0,0,c),m(s,o,l)}function g(e,t,n,r,i,a,o,s,c=o){let l=new K(r-e,i-t,a-n);u.position.set((e+r)/2,(t+i)/2,(n+a)/2),u.scale.set(o,l.length(),c),u.quaternion.setFromUnitVectors(i2,l.normalize()),m(0,s)}function _(e,t,n){p(e,0,t,(e<0?.29:-.29)+.22*o()),h(0,-6,0,5.6,8,5.6,Ey,1),h(0,0,0,3.8,n,3.8,e2,1),h(0,n*.78,0,3.89,1.3,3.89,n2,1),h(0,n-2,-.8,4,4,8,e2),h(0,n+2,-2,.6,.62,.6,n2,0,0,4),h(0,n-2.45,3.98,4.9,4.9,4.9,e2,2);let r={hub:f.clone().multiply(new gi().makeTranslation(0,n,4.4)),phase:o()*6.28,rate:.76+o()*.32,parts:[]};l.push(r),d=r.parts;let i=n*.46;for(let e=0;e<3;e++)f=new gi().makeRotationZ(e*2*Math.PI/3),g(0,0,0,0,i*.24,0,1.32,e2,.91),g(0,i*.21,0,.84,i*.6,0,2.1,e2,.51),g(.84,i*.59,0,1.2,i*.91,0,1.33,e2,.4),g(1.2,i*.9,0,1.3,i,0,.91,n2,.36);d=c}function v(e){_(e*(61+o()*17),32,48+o()*12),_(e*(108+o()*21),-39,52+o()*16),t||_(e*174,18,57)}function y(e,n,r=!1){p(e,3,n,Math.sign(e)*(-.35-o()*.39));let i=r?s([0xe3bd89,0xe8cda2,0xdfb683]):0xead7b4,a=r?9718066:s([4929845,6964534,4341310]);h(0,-7,0,16,8,12,9799799,0,0,10),h(0,1,0,16,8,12,i,0,0,6),h(0,8.94,0,16,.75,12.12,wy),h(0,9.16,0,15.2,3.54,11.98,r?i:wy,0,0,9),h(0,12.6,0,.49,.35,15.36,a),h(0,.82,0,16.35,.28,12.35,6838605);for(let e of[-1,1])h(e*4.75,10,0,10.82,.52,15.1,a,0,-e*.472,3),h(e*9.47,7.53,0,.25,.35,15.18,wy),h(e*8.01,1,0,.18,7.96,12.18,wy),g(0,12.48,7.51,e*9.67,7.53,7.51,.27,wy,.28),h(e*8.25,.25,5.75,.16,7.56,.16,Ey,1);h(4,8,-2,1.1,5,1.1,i),h(4,13,-2,1.28,.34,1.28,a),h(0,10,6.03,1.7,1.8,.12,t2);for(let n of[0,1]){let i=1.65+n*3.86;for(let e of[-6,-3,0,3,6])if(h(e,i,6.08,1.46,2.15,.19,2307136,0,0,7),t||h(e,i-.12,6.18,1.83,.18,.38,0xcac1ab),h(e,i,6.22,.11,2.11,.12,0xead7b4),r)for(let t of[-1,1])h(e+t*.99,i,6.1,.48,2.17,.19,4282188);for(let t of[-4,0,4])h(-Math.sign(e)*8.12,i,t,.14,2.2,1.68,t2,0,0,7)}if(!r){for(let e of[-7.8,-4.52,-1.5,1.5,4.52,7.8])h(e,1,6.08,.24,7.88,.18,wy);h(0,4.53,6.47,16.9,.45,2.75,wy);for(let e=0;e<=21;e++)h(e*.77-8.1,4.96,7.65,.5,1.04,.22,wy);h(0,5.95,7.65,16.88,.21,.31,wy);for(let e of[-5,0,5])h(e,5.9,7.87,2.8,.44,.49,9645607)}}function b(e){let n=t?5:7;p(e*70,0,-8);for(let t=0;t<n;t++){let r=t/(n-1),i=6+Math.sin(r*Math.PI)*(8+o()*9)+o()*4,a=e*(o()*17-4),c=r*130-65+o()*8,l=s([6577749,5328712,6052178,6184536]);h(a,-10,c,45+o()*16,i+10,47+o()*17,l,4,0,5),h(a-e*17,-7,c+5,35,10+i*.36,42,5264200,4,0,5)}}function x(e,n){p(e*54,0,8,e*.13),h(0,-7,0,45,11,101,n?7763522:9798743,0,0,12);let r=t?5:8;for(let e=0;e<r;e++){let t=e*5-17;if(n)for(let e of[-27,13,39]){h(t,4.45,e,2.65,2.8,e===-27?42:19,s([4741676,6056239,7041326]),0,0,8);for(let n of[-1,1])h(t,4,e+n*(e===-27?21:10),.28,3.68,.29,wy)}else for(let e=0;e<7;e++){let n=e*13-42+o()*3,r=t+o();h(r,3,n,.64,4,.78,wy,1,o()*.26),h(r,5.6,n,5.36,3.5+o()*1.7,5.84,s([6450252,5792584,7962196]),2,0,8)}}for(let t=0;t<7;t++){let n=12+o()*6,r=-e*18.6,i=37-t*12.7;h(r,3,i,.53,4,.5,wy,1),h(r,5,i,3.25,n,3.25,s([2506284,3492146,2504487]),3,(o()-.5)*.097,8)}}function S(e){p(e*64,0,0),h(0,-10,0,50,12,152,6579043,0,0,10);for(let t=-65;t<=65;t+=13)h(-e*24.94,-1.7,t,1.5,3.8,1.25,t2),h(-e*23.35,2,t,.86,.61,.86,0xd18d35,1);h(-e*24.9,1,0,1.3,1.6,151,9602937);let t=s([0x9d4731,4613483,0xb47334,3235433]);for(let n of[-38,33]){for(let r of[-1,1]){for(let e of[-1,1])g(e*12,2,n+r*6,e*7,23,n+r*6,1.86,t),h(e*12,2,n+r*6,3,2,4,Ey);g(-7,23,n+r*6,7,23,n+r*6,2.4,t),g(4*e,22,n+r*6,-4*e,45,n+r*6,1.49,t),g(-7*e,23,n+r*6,-4*e,45,n+r*6,1.38,t),g(24*e,25,n+r*6,-4*e,45,n+r*6,.39,t2),g(-4*e,45,n+r*6,-37*e,27,n+r*6,.34,t2),g(-4*e,45,n+r*6,-23*e,26,n+r*6,.27,t2),g(-7*e,24,n+r*6,-37*e,27,n+r*6,1.39,t)}h(7*e,23,n,35,2.41,13,t),h(15*e,25,n,12,4.8,11,e2,0,0,2),h(-4*e,44,n,2,1.8,14,t),h(-10*e,19,n,4,4,8,4546673);for(let t of[-1,1])g(-20*e,25,n+t*4,-20*e,12,n+t*4,.19,t2);h(-20*e,11,n,3,1,12,0xc17e34)}let n=[9452842,7820616,2639961,5138278,0xb78a53,5464133,0xaca89b];for(let t=0;t<4;t++)for(let r=0;r<4;r++){let i=1+Math.floor(o()*3);for(let a=0;a<i;a++)h(11*e,2.04+2.84*a,t*13+r*3-24,12,2.78,2.87,s(n),0,0,2)}}function C(e){p(e*(66+o()*36),0,-20,.18*e);for(let[e,t,n,r]of[[-6,15,7,7682350],[1,15.2,5,2637381],[6,15.5,.4,e2]])h(0,e,-4.75,t,n,76.5,r),h(0,e,38.375,t,n,9.25,r,0,0,11);for(let e=0;e<3;e++)h(0,6.4+e*3.1,-2,14-e,3.2,71-e*6,e2),h(0,7.44+e*3.1,-2,14.2-e,.97,71.25-e*6,2442582,0,0,7),h(0,8.91+e*3.1,-2,14.68-e,.25,71.68-e*6,0x9eaead);h(0,15,18,11,3,14,e2),h(0,16.3,18,11.3,1.3,14.2,t2,0,0,7);for(let e of[-1,1]){h(e*7.45,7.47,-4,.12,.17,74,Ey);for(let t=0;t<=6;t++)h(e*7.45,6.4,-41+74/6*t,.14,1.1,.14,Ey);g(e*7.45,7.54,33,e*1.17,7.54,42.84,.17,Ey),h(e*1.17,6.4,42.84,.32,1.29,.32,e===1?2987099:0xaf3723,1,0,4)}h(0,15,-18,5,7,8,n2),h(0,21,-18,5.25,2,8.2,t2),h(0,18,16,.47,8,.49,Ey),h(0,24,16,5.9,.4,.45,e2)}function w(e){p(e*66,0,-13);for(let e=0;e<20;e++)h(o()*44-22,-7,o()*41-20,14+o()*9,10+o()*4,21,s([7630435,6577236,4999495]),2);h(0,2,0,9,28,9,e2,1),h(0,16,0,9.12,6,9.12,n2,1),h(0,30,0,12,1.3,12,t2,1),h(0,31,0,7.5,4,7.5,0xe3c68a,1,0,4),h(0,35,0,9,1.8,9,n2,1),h(0,36,0,7,4,7,n2,3),h(0,39,0,.24,4,.26,Ey);for(let e of[-3,0,3])h(e,31,3,.32,4,.4,t2);h(10,3,-3,14,7,11,e2),h(10,10,-3,15,1.5,12,n2)}function T(){p(-3.25,0,0);let e=s([0xb4b3ad,0xbfc4c1,0xc3b39f]),n=s([0xb7b9b8,0xc3a777,0xa4a8a9]),r=57+o()*13;for(let i of[-1,1]){let a=i*28.5;h(a,-11,0,9.6,15,13,7565165,0,0,10),h(a,3.78,0,10.22,.62,13.55,e),h(i*11.54,r+.43,0,.57,.45,.57,0xea5126,1,0,4),g(a,2,0,i*11.5,r,0,3.8,e,5.3),h(i*11.55,r-.43,0,4,.86,5.3,t2);for(let e of[-1,1]){let o=t?8:12;for(let t=0;t<o;t++){let s=t/(o-1),c=r-3-26*s,l=i*(28.5-17*(c-2)/(r-2)),u=e*(94-69*s);g(l,c,0,a,1,u,.23,n),h(a,.55,u,.9,1.15,1.42,Ey)}}h(a,-.78,0,2.2,1.89,192,e);for(let e of[-90,-47,47,90])h(a,-8,e,1.9,8,3.8,Ey)}h(0,42,0,35,2.58,4.3,e),h(0,41.68,0,34,.4,4.1,Ey)}function E(e){p(e*68,0,0,-e*.08),h(0,-8,0,70,10,101,7630434,0,0,10),h(7,2,0,38,19,53,8947838,0,0,2),h(7,20.8,0,39,1.2,54,Ty);for(let e=0;e<4;e++){let t=-27+13*e;h(t,2,34,11,15,11,e2,1),h(t,15,34,11.4,1.18,11.4,Ey,1),h(t,16,34,11,4,11,0xa89984,2)}for(let e of[-19,0]){let t=45+o()*18;h(e,2,-33,6,t,6,9533541,1);for(let n=0;n<4;n++)h(e,t-19+n*5,-33,6.15,5,6.15,n%2?e2:n2,1);h(e,t+1,-33,6.67,1,6.67,Ty,1)}for(let e=0;e<4;e++)h(-20+e*9,2,30,1,6,.86,Ey),h(-20+e*9,8,20,.96,1.37,21,6976106)}function D(){let e=yy(n),r=Math.atan(e.heading),i=new gi().makeRotationY(r),a=hy(n-120)-120;for(let n of[-84,-28,28,84])if(!(Math.abs(n-a)<9))for(let a of[-1,1]){let o=a<0?-21.65:15.15,s=new K(e.x(n)+e.heading*n+o,e.y(n)+e.elevation*n,-n);s.applyMatrix4(i),p(s.x,s.y,s.z,r-Math.atan(e.yaw(n)+e.heading)),h(0,-.55,0,.24,10.36,.24,Ey),t||(h(0,-.5,0,.53,1.77,.53,t2),h(0,1.03,0,.37,.31,.37,Ey)),g(0,9.69,0,-a*1.31,10.31,0,.15,Ey),h(-a*1.86,10.2,0,1.27,.23,.49,t2),h(-a*1.89,10.13,0,1.16,.104,.465,0xffdca2,0,0,4)}}function O(e){let n=t?2:3;for(let r=0;r<n;r++){let n=22+o()*42+(r===0?13:0),i=s([9867655,0xadb3af,9536894,6777195,0xbeb39b]),a=Math.floor(n*13)%3;if(p(e*(53+r*23+o()*12),0,(r-1)*46,-e*(.06+.23*a)),h(0,-5,0,27,n+5,23,i,0,0,1),h(0,n,0,27.7,.93,23.7,Ty),a===0)h(4,n,4,11,4,8,Ey,0,0,2),h(-6,n,-6,.43,11,.43,Ey);else if(a===1)h(1,n,0,21,6.8,18,i,0,0,1),h(1,n+6.8,0,22,.55,19,t2);else{h(0,n+.93,1,27.54,.56,22,t2);for(let e of[-7,7])h(e,n,-2,7,2.1,13,Ty,0,0,2)}h(0,-8,0,41,11.44,38,7499624,0,0,10),h(0,3.44,0,41.42,.24,38.44,Ty);for(let t of[-1,1])h(-e*18.56,3.5,t*9.15,2.4,1.52,16.9,3953195,0,0,8);h(0,-6,0,34,14,30,9340284,0,0,1),h(0,8,0,35,1,31,t2),h(0,n-.84,0,27.28,.84,23.28,t2);let c=(a===2?e:-e)*11.38;h(c,9,10.9,3.38,n-5,4.32,6453128,0,0,1),h(c,n+4,10.9,3.71,.56,4.65,t2),h(0,5.02,16,15,.53,3.48,Ey);for(let e of[-6.75,6.75])h(e,-1,16.9,.45,6.13,.45,Ey,1);for(let e of[-12.87,12.87])h(e,8,11.66,.86,n-6,.89,i);if(!t){for(let e=18;e<n-6;e+=13.4)h(0,e,0,27.56,.39,23.56,Ty);for(let t of[-11,11])h(-e*13.4,8,t,.8,n-7,.96,i);for(let t of[-5,1,7])h(e*7,n,t,4.2,2.35,4,0xa0a5a9,0,0,2)}}}let k=r.progress*F[r.index].length,A=(e+r.index)%2==0?1:-1,j=Math.abs(517.5-(n+164)%1035)>119,M=k<364,N=(e+r.index)%5;if(r.remaining>875&&k>140)switch(i){case`coast`:j&&(M||N===1||N===2)?T():r.city===`Zürich`?(y(-43,7),N%2&&C(1)):N===3?C(1):r.city===`Barcelona`?x(-1,!1):N===0&&r.city===`Kopenhagen`?v(-1):w(1);break;case`port`:!M&&N===4&&j?T():!M&&N===2?w(-A):(S(A),(M||N===3)&&C(-A));break;case`river`:j&&(M||N===0||N===4)?T():N===2?C(1):r.city===`Potsdam`||r.city===`Schwerin`?y(-46,-7):N===1?O(-1):y(-49,-7,!0);break;case`plain`:M||N===1||N===4?v(A):N===2?E(-A):y(A*46,7);break;case`alps`:(M||N!==1)&&b(-A),(M||N%2)&&y(A*44,10);break;case`south`:case`vine`:x(A,i===`vine`),M||N!==4?y(-A*42,-5,!0):v(-A);break;case`city`:D(),!M&&N===3?E(A):(O(A),(M||N===1)&&O(-A));break;default:r.city===`Saarbrücken`||N===3?E(A):N===1||N===4?b(-A):y(A*42,0)}return{number:e,s:n,objects:c,rotors:l}}function o2(e,t){return e.set(1,0,t.heading,0,0,1,t.elevation,0,0,0,1,0,0,0,0,1)}function s2(e,t,n){let r=Math.atan(t.yaw(n)+t.heading);return e.makeRotationY(-r).setPosition(t.x(n)+t.heading*n,t.y(n)+t.elevation*n,-n)}function c2(e,t=`auto`,n={}){let r=e%28100,i=(e,t,n,i)=>W.smoothstep(r,e,t)*(1-W.smoothstep(r,n,i)),a=i(770,1140,1550,2020)+i(7420,8030,9250,9740)+i(17800,18250,19100,19750)+i(23500,24100,25200,26200),o=i(2990,3670,4600,5500)+i(11200,11900,13600,14500)+i(20900,21600,21800,22500);return n.rain=t===`auto`?a:Number(t===`rain`),n.snow=t===`auto`?o:Number(t===`snow`),n.cloud=t===`auto`?Math.max(.92*o,i(440,1070,1610,2330),i(6940,7910,9330,10170),i(17450,18150,19200,20200),i(23100,23980,25300,26600)):n.rain+.92*n.snow,n.wet=t===`auto`?Math.max(.52*o,i(850,1200,1680,2810),i(7500,8100,9550,10810),i(17860,18340,19500,20500),i(23600,24200,25600,27600)):n.rain+.52*n.snow,n}function l2({mode:e,handheld:t}){let n=e===`ultra`,r=1,i=0,a=0,o=0,s=0,c=0;return{get scale(){return r},sample:function(e){if(n&&!t||!(e>0&&e<.2)||(i+=e,a++,Math.abs(e-1/30)<.003&&o++,i<1.15||a<14))return!1;let l=i/a,u=t&&o>=a*.85&&l<.036;i=a=o=0,s=!u&&l>(n?.036:.026)?s+1:0,c=u||l<(n?.028:.018)?c+1:0;let d=r;return s>=(t?2:1)?d=n?Math.max(.75,r*.9):Math.max(.58,r*.83):c>=(u?5:3)&&(d=Math.min(1,r+.08)),d!==r&&(r=d,s=c=0,!0)},restart:function(){i=a=o=s=c=0}}}var{lerp:u2,smoothstep:d2}=W,f2=[[.8,0],[.844,.34],[.88,.56],[.918,.73],[.969,.85],[1.022,.92],[1.08,.966],[1.154,1]];function p2(e){let t=d2(e,.31,.695),n=d2(e,.862,1.335);return{pipe:.878+.016*d2(e,.22,.93)+.013*n,upper:.028+.008*t-.029*n,lower:.033+.084*t-.111*n}}function m2(e,t,n,{surface:r,tail:i,sectionAt:a,profileWidth:o,rearJoint:s,wire:c}){let{black:l,trim:u,chrome:d,lens:f}=t;{let e=f;e.color.setHex(2689300),e.roughness=.188,e.metalness=.26,e.envMapIntensity=.52;let t=e.userData.brake={value:0};e.customProgramCacheKey=()=>`sr550-lightbar-v1`,e.onBeforeCompile=e=>{e.uniforms.srBrake=t,e.vertexShader=`attribute vec4 lampCoord; varying vec4 srLamp;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
srLamp=lampCoord;`),e.fragmentShader=`varying vec4 srLamp; uniform float srBrake;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      float s=srLamp.x;
      float y=srLamp.y;
      float wing=smoothstep(.35,.68,s);
      float border=min(srLamp.z,srLamp.w);
      float aa=clamp(fwidth(y)*.54,.00028,.009);
      float ax=clamp(fwidth(s)*.58,.0005,.016);
      float endFade=1.0-smoothstep(1.145,1.315,s);
      float width=(.0085+.0045*wing)*endFade;
      float pipe=1.0-smoothstep(width-aa,width+aa,abs(y));
      float core=1.0-smoothstep(.19*width-aa,.54*width+aa,abs(y));
      float rib=1.0-(.11+.085*cos(s*470.))*(1.-smoothstep(.002,.006,ax));
      float arcStart=.355;
      float arcEnd=.984;
      float u=clamp((s-arcStart)/(arcEnd-arcStart),0.,1.);
      float shape=smoothstep(0.,.42,u)*(1.-smoothstep(.74,1.,u));
      float arcY=.016+.061*shape+.012*u;
      float arcD=abs(y-arcY);
      float arcAA=clamp(fwidth(y-arcY)*.56,.0004,.012);
      float arcMask=smoothstep(.01,.17,u)*(1.-smoothstep(.89,.998,u));
      float arc=(1.-smoothstep(.008*arcMask-arcAA,.008*arcMask+arcAA,arcD))*arcMask;
      float well=smoothstep(.40,.58,s)*(1.-smoothstep(.885,.941,s));
      float facet=fract(10.5*(s+y*.72)+.16);
      float flute=1.-smoothstep(.41-ax*9.,.48+ax*9.,abs(facet-.5));
      float insert=well*smoothstep(.022-aa,.029+aa,y)*(1.-smoothstep(arcY-.024-aa,arcY-.016+aa,y));
      float brakeBank=insert*flute;
      vec3 light=vec3(1.,.006,.012);
      vec3 back=outgoingLight*.61+vec3(.009,.001,.003);
      back+=vec3(.052,.026,.032)*(1.-smoothstep(.001,.006,srLamp.z));
      back+=vec3(.079,.001,.003)*insert*(.25+.75*flute)*rib;
      back+=light*(.024+.15*srBrake)*well*exp(-abs(y-.044)*31.);
      back+=light*(.32+.25*wing)*endFade*exp(-abs(y)*82.);
      back+=light*.26*arcMask*exp(-arcD*93.);
      back+=vec3(.96,.005,.009)*pipe*endFade;
      back+=vec3(.18,.115,.066)*core*endFade*(.74+.4*wing+srBrake);
      back+=vec3(1.,.024,.018)*arc*1.12*mix(.58,1.,rib);
      back+=vec3(1.35,.038,.023)*brakeBank*srBrake;
      float joint=1.-smoothstep(.0018-ax,.003+ax,abs(s-.745));
      outgoingLight=back*(1.-.84*joint)*(.18+.82*smoothstep(0.,.004,border));
      #include <opaque_fragment>`)}}function p(e,t,n,r){if(t<=.8)return i(e*t,n,r);let c=a(n)[1];if(t<1.154){let a=1;for(;f2[a][0]<t;)a++;let[o,s]=f2[a-1],[l,u]=f2[a],d=u2(.8,c,u2(s,u,(t-o)/(l-o))),f=Math.PI*.5*d2(t,.802,.996),p=i(e*d,n,r*Math.cos(f));return p[0]+=e*r*Math.sin(f),p}let l=(t-1.154)/.181;return[e*(u2(c,o(s,n),l)+.004*Math.sin(l*Math.PI)+r),n,u2(i(c,n)[2],s,l)]}let m=n?16:26,h=Array.from({length:m+1},(e,t)=>.8*t/m);h.push(...f2.slice(1).map(e=>e[0]),1.2,1.245,1.281,1.313,1.335);let g=n?4:6;for(let n of[-1,1]){let a=e=>h[n<0?h.length-1-e:e],o=[],s=r(h.length-1,g,(e,t,r)=>{let i=a(r),{pipe:s,upper:c,lower:l}=p2(i),u=u2(l,-c,t);return o.push(i,u,c+u,l-u),p(n,i,s-u,.009+.0065*Math.sin(Math.PI*t))});s.setAttribute(`lampCoord`,new J(o,4)),e(f,s);for(let t of[1,-1])e(l,r(h.length-1,1,(e,r,i)=>{let o=a(i),{pipe:s,upper:c,lower:l}=p2(o),u=s+(t===1?c:-l);return p(n,o,u+t*(.004-.004*r),.001+.008*r)}));if(e(t.halo,r(m+3,1,(e,t,r)=>{let i=h[n<0?m+3-r:r],{pipe:a}=p2(i);return p(n,i,a+(t-.5)*.122,.023)})),n<0)for(let i=0;i<10;i++)e(t.indicator,r(1,1,(e,t)=>{let r=.486+i*.039+.037*e+.012*t,{pipe:a}=p2(r),o=.012+.021*d2(r,.486,.62)-.009*d2(r,.81,.89);return p(n,r,a-.024-(1-t)*o,.018)}));e(l,c([[0,.483],[.26,.483],[.5,.483],[.59,.483],[.637,.485],[.68,.493],[.706,.506],[.725,.527],[.734,.555],[.737,.593],[.739,.614],[.74,.631],[.74,.649],[.741,.656],[.742,.682],[.743,.744],[.745,.81],[.745,.925],[.744,.94],[.741,.957],[.74,.985]].map(([e,t])=>i(n*e,t,.004)),.0022,!0,4));for(let t of[.455,.816]){let[r,a,o]=i(n*t,.438,.003);e(l,new pf(.011,.0019,3,12).translate(r,a,o))}for(let[a,o,s]of[[l,.016,.007],[t.reflector,.0105,.011]])e(a,r(12,2,(e,t)=>{let r=u2(.532,.858,e)+.012*t;return i(n*r,.394+.013*e*e+o*(2*t-1)*(.35+.65*Math.sin(e*2.15)),s)}))}for(let t=-1;t<=1;t++)for(let[n,a]of[[l,.004],[d,.007]])e(n,r(2,3,(e,r)=>i(.032*t+.021*(e-.5)+.016*(r-.5),.739+.052*r+(n===l?-.003:0),a+.002*Math.sin(Math.PI*r))));let _=e=>.327+.04*d2(Math.abs(e),.37,.74)-.057*d2(Math.abs(e),.76,.895),v=(e,t,n)=>{let r=Math.sign(e),o=d2(Math.abs(e),.74,.897),s=i(e+r*(a(t)[1]-.9)*o,t,n*(1-.82*o));return s[0]+=r*o*n*.67,s},y=n?38:62;e(u,r(y,8,(e,t)=>{let n=Math.sin((e-.5)*Math.PI)*.899;return v(n,u2(.206,_(n),t),.012)})),e(l,r(y,3,(e,t)=>{let n=Math.sin((e-.5)*Math.PI)*.899;return v(n,_(n)-.038+.038*t,.017+.005*Math.sin(Math.PI*t))})),e(d,r(y,1,(e,t)=>{let n=(e-.5)*1.715;return v(n,_(n)-.009+.004*t,.024)}));for(let t of[-.462,-.244,0,.244,.462]){let n=i(t,.26)[2];e(l,new su(.014,.064,.148).rotateX(-.43).translate(t,.244,n-.035))}}function h2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Ts;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=g2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=g2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function g2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?fe:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ls(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var _2=[[.205,.825,2.227],[.23,.876,2.3],[.268,.893,2.35],[.327,.906,2.397],[.352,.91,2.415],[.368,.914,2.428],[.418,.922,2.444],[.438,.924,2.443],[.454,.925,2.434],[.48,.927,2.387],[.493,.928,2.377],[.525,.929,2.374],[.608,.93,2.385],[.633,.931,2.398],[.649,.931,2.402],[.656,.93,2.399],[.682,.927,2.384],[.746,.923,2.369],[.817,.922,2.368],[.865,.923,2.372],[.91,.926,2.371],[.925,.923,2.368],[.939,.916,2.36],[.955,.896,2.337],[.976,.868,2.308],[.99,.846,2.287]],v2=[-1.511,1.33],{cos:y2,sin:b2,PI:x2,abs:S2}=Math,{lerp:C2,smoothstep:w2}=W;function T2(e){let t=_2.findIndex(t=>t[0]>=e);if(t<0)return _2.at(-1);if(t===0)return _2[0];let n=_2[t-1],r=_2[t],i=(e-n[0])/(r[0]-n[0]);return n.map((e,t)=>C2(e,r[t],i))}function E2(e){let t=S2(e);return .039*t**2+.068*t**8+.218*t**38}function e4(e,t,n=0){let[,r,i]=T2(t),a=w2(t,.48,.522)*(1-w2(t,.604,.65)),o=.37+(t-.56)*.22,s=.012*(w2(S2(e),.44,.75)*(1-w2(S2(e),.75,.91)))*w2(t,.45,.74)*(1-w2(t,.85,.97));return[e,t,i-E2(e/r)+s+n-.036*a*(1-w2(S2(e),o-.1,o+.16))]}function t4(e,t,n){let r=[],i=[],a=[];for(let o=0;o<=t;o++)for(let s=0;s<=e;s++){let c=s/e,l=o/t;if(r.push(...n(c,l,s,o)),i.push(c,l),s===e||o===t)continue;let u=s+o*(e+1),d=u+e+1;a.push(u,u+1,d,d,u+1,d+1)}let o=new Ts;return o.setAttribute(`position`,new J(r,3)),o.setAttribute(`uv`,new J(i,2)),o.setIndex(a),o.computeVertexNormals(),o}function n4(e,t,n=!0,r=5){let i=e.map(e=>new K(...e));return new mf(n?new Su(i):new nd(...i),n?Math.ceil(e.length*1.65):1,t,r)}function r4(e,t,n,r,i,a){return new ff(1,12,6).scale(r,i,a).translate(e,t,n)}function i4(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new ru(r);return i.colorSpace=vn,i.anisotropy=4,i}function a4(){return i4(1024,224,e=>{e.fillStyle=`#11151c`,e.fillRect(0,0,1024,224),e.fillStyle=`#faf9ed`,e.beginPath(),e.roundRect(13,13,998,198,16),e.fill(),e.fillStyle=`#171d25`,e.font=`900 174px Arial`,e.textAlign=`center`,e.fillText(`SR 550`,512,174,850);for(let t of[49,975])e.fillStyle=`#6d747d`,e.beginPath(),e.arc(t,112,11,0,2*x2),e.fill()})}var o4=.377,s4=.421,c4=-1.965,l4=1.868,u4=e=>.866+e*.055-.028*w2(e,.81,1.79),d4=e=>.352+.047*e,f4=e=>.99-.135*Math.max(0,(-.985-e)/1.106)**1.65,p4=(e,t)=>{let n=u4(e),r=f4(e),i=d4(e),a=w2(e,-1.69,-1.03)*(1-w2(e,.69,1.53)),o=.854+.041*w2(t,.185,.241),s=.888+.012*w2(t,.25,i)-.017*w2(t,i,i+.139),c=.022*w2(t,i+.048,n-.084),l=.013*w2(t,n-.036,n-.002)*(1-w2(t,n+.003,n+.029)),u=C2(o,C2(.91+.004*b2((t-.45)*5),s+c+.008*b2((e+1.23)*1.48),a)+l,w2(t,.228,.296)),d=Math.min(n+.017,r-.037),f=.846+.054*Math.max(0,(-.985-e)/1.07);u=C2(u,f,w2(t,d,r));let p=Math.min(S2(e-v2[0]),S2(e-v2[1])),m=Math.hypot(p,Math.max(0,t-.343)),h=.916+.015*w2(t,.186,.33)-.005*w2(m,.414,.498);return C2(u,h,1-w2(m,.414,.606))},m4=(e,t,n,r=0)=>[e*(p4(t,n)+r),n,t],h4=e=>.765+.09*e*e;function g4(e,t,n=0){let r=S2(e)/.9,i=.052*r*r+.061*r**6+.156*r**18;return[e,t,-(2.464-.055*w2(t,.405,.68)-.049*w2(t,.68,.8)-.058*(1-w2(t,.192,.27))-.038*w2(t,.318,.477)*(1-w2(t,.5,.602)))+i-n]}function _4(e,t,n,r,i,a){e.onBeforeCompile=e=>{e.uniforms.treeRow={value:t},e.uniforms.horizon={value:n},e.uniforms.travel=r,e.uniforms.radarLight=a,e.uniforms.glazing={value:i},e.vertexShader=`varying vec3 carPoint;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
carPoint = position;`),e.fragmentShader=`
      varying vec3 carPoint;
      uniform sampler2D treeRow, horizon;
      uniform float travel, radarLight;
      uniform bool glazing;
    `+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      float roof = smoothstep(1.40, 1.47, carPoint.y);
      float sill = smoothstep(.921, .975, carPoint.y) * (1. - smoothstep(1.03, 1.09, carPoint.y));
      float shoulder = smoothstep(.47, .83, abs(carPoint.x)) * smoothstep(1.88, 2.2, carPoint.z);
      bool rearWindow = glazing && carPoint.z > 1.75;
      float door = smoothstep(.83,.895,abs(carPoint.x)) * (1.-smoothstep(1.63,2.05,abs(carPoint.z))) *
        smoothstep(.27,.53,carPoint.y)*(1.-smoothstep(.88,.98,carPoint.y));
      if (glazing || roof > 0.0 || sill > 0.0 || shoulder > 0. || door > 0.) {
        vec3 ray = reflect(-normalize(vViewPosition), normal);
        float side = abs(carPoint.x);
        float lateral = side + abs(ray.x) * .22;
        float sunlight = 1.;
        #if NUM_DIR_LIGHTS > 0
          sunlight = clamp(directionalLights[0].color.r * .3, .12, 1.);
        #endif
        float longitudinal = rearWindow ? (carPoint.y - 1.) * 2.2 : (2.1 - carPoint.z) * .36;
        float treeU = fract(travel + lateral * .37 + longitudinal * .016 + ray.z * .071
          + (carPoint.x > 0. ? .465 : .135));
        float height = clamp(.79 - lateral * .56 + longitudinal * .375, .03, .965);
        vec3 foliage = texture2D(treeRow, vec2(treeU, height), .55).rgb;
        float leaves = (1. - smoothstep(.08, .68, foliage.b)) * smoothstep(.19, .81, lateral);
        vec2 skyUV = vec2(.44 + ray.x * .33 + carPoint.x * .2, .4 + .24 * longitudinal + .18 * ray.y);
        vec3 sky = texture2D(horizon, skyUV, 1.).rgb;
        float sunward = smoothstep(.06, .69, -carPoint.x);
        vec3 reflection = mix(sky, foliage * .35 + vec3(.015,.021,.029), leaves) * (.2 + .8 * sunlight);
        if (glazing) {
          float shade = 1. - smoothstep(.58, .95, longitudinal);
          vec3 tint = mix(vec3(.053, .069, .086), vec3(.37, .255, .16), sunward);
          if (rearWindow) {
            outgoingLight = outgoingLight * .72 + shade * reflection * tint;
            // Keep copper heater lines readable inside the moving reflection.
            outgoingLight += max(diffuseColor.rgb - vec3(.018), vec3(.0)) * .34;
          } else {
            float band = smoothstep(.12, .94, longitudinal + ray.x * .38);
            float flank = smoothstep(.62, .7, abs(carPoint.x));
            outgoingLight = outgoingLight * mix(.16, .43, flank) +
              reflection * vec3(.13,.16,.22) * mix(band, .61, flank);
          }
        } else {
          float facing = smoothstep(.28, .9, ray.y + .24 * longitudinal);
          vec3 varnish = outgoingLight * vec3(.69,.17,.18) + reflection * vec3(.31,.22,.29) * (.3 + facing);
          float rim = .35 + .65 * smoothstep(.2, .75, side);
          float horizonLine = smoothstep(-.36,.18,ray.y);
          vec3 bodyReflection = reflection * (.032+.077*horizonLine);
          outgoingLight += door * bodyReflection * (1.-.7*leaves);
          float panel = max(max(roof, sill * rim), shoulder * .7);
          outgoingLight = mix(outgoingLight, varnish * (1. - .57 * leaves), panel);
          // Warm sunset glint along the clear coat where the panel curves.
          vec2 offset = (ray.xy - vec2(-.55, .23)) * vec2(5., 2.);
          float glint = 1. - smoothstep(.0, 1.65, dot(offset, offset));
          outgoingLight += vec3(.44,.27,.12) * sunlight * sunward * glint * (1. - leaves);
        }
      }
      // The median lamp catches the left shoulder, glass and roof edge.
      if (radarLight > 0.) {
        float left = 1. - smoothstep(-1., .42, carPoint.x);
        float contour = .18 + .82 * pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
        float exposed = (.22+.78*left) * smoothstep(.16,1.31,carPoint.y);
        outgoingLight += vec3(.84,.018,.005) * radarLight * contour * exposed;
      }
      #include <opaque_fragment>
      // In the driving scene this is a material tag in the lens buffer,
      // between the water and sky masks. Glass still gets the scene grade.
      if (!glazing) gl_FragColor.a = .52;
    `)}}function v4(e){let t=e.attributes.position,n=e.index.array,r=[];for(let e=0;e<n.length;e+=3){let i=n[e],a=n[e+1],o=n[e+2],s=t.getX(a)-t.getX(i),c=t.getY(a)-t.getY(i),l=t.getZ(a)-t.getZ(i),u=t.getX(o)-t.getX(i),d=t.getY(o)-t.getY(i),f=t.getZ(o)-t.getZ(i);(c*f-l*d)**2+(l*u-s*f)**2+(s*d-c*u)**2>1e-18&&r.push(i,a,o)}r.length<n.length&&e.setIndex(r)}function y4(e,t){let n=e.attributes.position,r=new Uint8Array(n.count*3);for(let e=0;e<n.count;e++){let t=S2(n.getX(e)),i=n.getY(e),a=n.getZ(e),o=w2(t,.73,.886)*(1-w2(S2(a),1.83,2.18)),s=w2(a,-1.34,-1.03)*(1-w2(a,.79,1.22)),c=i-u4(a),l=(.19*w2(c,-.158,-.047)-.21*w2(c,-.046,-.009))*(1-w2(c,.004,.03)),u=.26*(1-w2(i,d4(a)-.016,d4(a)+.014)),d=.18*Math.exp(-((i-.565)**2)*59),f=(.68+.32*w2(i,.21,.61))*(1+o*(l-(u+d)*s));r.fill(Math.min(255,Math.round(f*255)),e*3,e*3+3)}e.setAttribute(`color`,new ls(r,3,!0)),t||e.computeVertexNormals()}function b4(e,t,n,r=Math.min(globalThis.innerWidth,globalThis.innerHeight)<560){let i=new ya;i.name=`Sport Wagon`;let a=(e,t,n,r=1)=>new wf({color:e,roughness:t,metalness:n,envMapIntensity:r,side:2}),o=e=>new pc({color:e,side:2,toneMapped:!1}),s={paint:r?a(0xa40f20,.235,.35,.63):new Tf({color:0xb60d20,metalness:.46,roughness:.245,clearcoat:.84,clearcoatRoughness:.145,envMapIntensity:.72,side:2}),black:a(526862,.46,.22,.45),trim:a(1513498,.82,.05,.31),lens:a(4850960,.23,.42,.45),chrome:a(0xd0d5da,.22,.87),glass:a(1055783,.115,.34,.47),doorGlass:new wf({map:i4(768,144,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#1b2736`),r.addColorStop(.38,`#435567`),r.addColorStop(.86,`#4e6171`),r.addColorStop(1,`#202a33`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#21313e`,e.globalAlpha=.52;for(let t of[210,439])e.beginPath(),e.roundRect(t-4,56,35,33,12),e.roundRect(t-9,94,58,79,20),e.fill(),e.fillRect(t+11,79,4,22);e.lineWidth=7,e.strokeStyle=`#243341`,e.beginPath(),e.moveTo(74,132),e.lineTo(99,95),e.lineTo(109,97),e.stroke(),e.globalAlpha=1,e.fillStyle=`#162433`,e.fillRect(0,128,768,16),e.fillStyle=`#0a1422a8`,e.fillRect(304,0,464,n),e.fillStyle=`#0a1321ab`,e.fillRect(0,0,768,17)}),roughness:.125,metalness:.16,envMapIntensity:.35,side:2}),windshield:new wf({map:i4(512,256,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#0c141c`),r.addColorStop(.58,`#273946`),r.addColorStop(1,`#111921`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#111f29`,e.globalAlpha=.72;for(let t of[70,340])e.beginPath(),e.roundRect(t,108,102,128,26),e.fill(),e.beginPath(),e.roundRect(t-21,181,144,122,25),e.fill();e.fillStyle=`#0d151e`,e.globalAlpha=.86,e.fillRect(0,221,t,35),e.fillStyle=`#070b11`,e.fillRect(0,0,t,10),e.beginPath(),e.roundRect(224,-27,64,78,20),e.roundRect(209,37,94,25,8),e.fill(),e.strokeStyle=`#090f18`,e.lineWidth=8,e.beginPath(),e.arc(391,232,52,0,Math.PI*2),e.stroke()}),roughness:.145,metalness:.24,envMapIntensity:.29}),backlight:new wf({map:i4(768,256,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#080d16`),r.addColorStop(.42,`#121e28`),r.addColorStop(1,`#0f1521`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#060b11`;for(let t of[126,330,536])e.beginPath(),e.roundRect(t,t===330?168:146,106,180,20),e.fill();e.fillRect(0,208,t,48),e.fillStyle=`#ad7a55`,e.globalAlpha=.45;for(let n=50;n<228;n+=15)e.fillRect(0,n,t,1.4);for(let n of[24,t-25])e.fillRect(n,50,2,166);e.globalAlpha=1,e.fillStyle=`#06080d`,e.beginPath(),e.moveTo(0,0),e.lineTo(t,0),e.lineTo(t,36),e.quadraticCurveTo(t/2,60,0,36),e.fill(),e.strokeStyle=`#070810`,e.lineWidth=22,e.beginPath(),e.roundRect(0,0,t,n,48),e.stroke()}),roughness:.12,metalness:.24,envMapIntensity:.22}),logo:new pc({map:e,alphaTest:.35,color:0xe7e7e7,toneMapped:!1}),indicator:new pc({color:0xffae0a,toneMapped:!1,side:2}),reflector:o(0x9b1321),rear:o(0xff1025),led:o(0xffada6),stop:o(6490386),front:o(0xddefff),halo:new pc({color:0xff0818,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,map:i4(8,128,e=>{let t=e.createLinearGradient(0,0,0,128);for(let[e,n]of[[0,0],[.32,.12],[.5,1],[.68,.12],[1,0]])t.addColorStop(e,`rgba(255,255,255,`+n+`)`);e.fillStyle=t,e.fillRect(0,0,8,128)})})};s.paint.vertexColors=!0;let c=new Map,l={value:0},u={value:0};function d(e,t){c.has(e)||c.set(e,[]),c.get(e).push(t)}t&&n&&(_4(s.paint,t,n,l,!1,u),_4(s.backlight,t,n,l,!0,u),_4(s.windshield,t,n,l,!0,u),_4(s.glass,t,n,l,!0,u),_4(s.doorGlass,t,n,l,!0,u)),function(e,t,n){let{paint:r,trim:i,chrome:a,black:o}=t;e(r,t4(n?30:48,_2.length-1,(e,t,n,r)=>{let[i,a]=_2[r];return e4(b2((e-.5)*x2)*a,i)}));let s=[.192,.214,.237,.263,.305,.366,.422,.473,.515,.566,.594,.628,.67,.705,.744,.765],c=(e,t)=>s[e]+w2(s[e],.5,.765)*(h4(t)-.765);function l(e,t){let n=2*e-1,r=S2(n),i=g4(.9*n,h4(n)),a=-1.31+.325*n*n,o=C2(i[2],a,t),s=C2(.9,.846,t),c=.55+.17*t,l=C2(h4(n),.99,t)+b2(x2*t)*(.043+.026*w2(r,c-.068,c+.045)-.019*w2(r,.76,1));return[n*s,C2(l,f4(o),w2(r,.86,1)),o]}e(r,t4(n?32:60,s.length-1,(e,t,n,r)=>{let i=y2(x2*e);return g4(.9*i,c(r,i))})),e(r,t4(n?36:72,n?9:16,l));let u=(t,n,r,i,a,o,s)=>e(t,new su(a,o,s).translate(n,r,i));u(i,0,.243,-.08,1.34,.1,4.32),u(o,0,.207,-.09,1.712,.035,1.991),u(i,0,.196,-.07,.36,.046,2.117);for(let e of v2)u(o,0,.201,e,1.424,.049,.204),u(i,0,.202,e+.173,1.142,.049,.115);for(let t of[-1,1])if(u(i,.515*t,.197,-.09,.575,.041,1.903),u(o,.613*t,.22,1.87,.113,.061,.551),!n){for(let e=0;e<4;e++)u(i,t*(.29+e*.142),.177,-.117,.033,.019,1.678);for(let e=0;e<5;e++)u(o,t*.351,.192,-1.827+e*.128,.498,.017,.041);for(let n of v2)for(let r of[-1,1])e(o,n4([[t*.289,.191,n+r*.177],[t*.713,.221,n+r*.063]],.031,!1))}e(i,t4(28,1,(e,t)=>{let n=(e-.5)*1.8;return[n,.192-.007*b2(e*x2),C2(g4(n,.192)[2],c4,t)]})),e(i,t4(28,1,(e,t)=>{let n=(e-.5)*1.65;return[n,.205,C2(l4,e4(n,.205)[2],t)]}));let d=(e,t)=>Array.from({length:e+1},(n,r)=>t(r/e));for(let u of[-1,1]){let f=(e,t,n=0)=>m4(u,e,t,n),p=[];function m(e,t){let n=u4(e),r=f4(e),i=d4(e),a=[.19,.207,.232,.245,.267,i-.018,i-.004,i+.004,i+.031,i+.139,.601,n-.094,n-.042,n-.016,n-.003,n+.007,n+.026,C2(n,r,.54),r-.011,r],o=p.at(-1);if(o&&o.z===e&&o.bottom===t)return;let s=t,c=a.map((n,i)=>(s=Math.min(r,Math.max(i===0?t:n,s)),f(e,s)));p.push({z:e,bottom:t,points:c})}m(c4,.19);for(let t of v2){let a=n?16:32;m(t-s4,.19);for(let e=0;e<=a;e++){let n=e/a*x2;m(t-s4*y2(n),.343+s4*b2(n))}if(m(t+s4,.19),t===v2[0])for(let e=1;e<20;e++)m(C2(v2[0]+s4,v2[1]-s4,e/20),.19);function s(e,n){if(!e)return[t-n,.19];if(e===a+2)return[t+n,.19];let r=x2*(e-1)/a;return[t-n*y2(r),.343+n*b2(r)]}e(r,t4(a+2,3,(e,t,n,r)=>{let[i,a]=s(n,[o4,.384,.413,s4][r]);return f(i,a,[-.008,.003,.0015,0][r])})),e(i,t4(a+2,2,(e,t,n,r)=>{let[i,a]=s(n,o4-.004*t);return[u*[p4(i,a)-.008,.893,.636][r],a,i]})),e(o,t4(a+2,1,(e,t,n)=>{let[r,i]=s(n,o4);return[u*.639,C2(i,.218,t),r]}))}m(l4,.19);let h=p.length-1;e(r,t4(h,p[0].points.length-1,(e,t,n,r)=>p[u>0?h-n:n].points[r])),e(r,t4(5,s.length-1,(e,t,n,r)=>{let i=g4(u*.9,c(r,1)),a=f(c4,C2(.19,f4(c4),(i[1]-.192)/.663));return[C2(i[0],a[0],e)+.007*u*b2(x2*e),C2(i[1],a[1],e),C2(i[2],a[2],e)]})),e(r,t4(7,_2.length-1,(e,t,n,r)=>{let[i,a]=_2[r],o=e4(u*a,i),s=f(l4,r===0?.19:i);return[C2(s[0],o[0],e)+u*.004*b2(x2*e),C2(s[1],o[1],e),C2(s[2],o[2],e)]})),e(r,t4(14,2,(e,t)=>{let n=l(+(u>0),e),r=C2(c4,-.985,e),i=f(r,f4(r));return n.map((e,n)=>C2(e,i[n],t))}));let g=[c4,v2[0]-o4,v2[0]+o4,v2[1]-o4,v2[1]+o4,l4];for(let t=0;t<6;t+=2)e(i,t4(3,2,(e,n)=>{let r=C2(g[t],g[t+1],e);return[u*C2(.637,p4(r,.19),n),.188+.002*n,r]}));let _=v2[0]+o4,v=v2[1]-o4;function y(t,r=n?27:52,i=.005){let a=new Su(t.map(([e,t])=>new K(e,t,0))).getPoints(r);e(o,t4(r,1,(e,t,n)=>{let o=a[Math.max(n-1,0)],s=a[Math.min(n+1,r)],c=(t-.5)*i/Math.hypot(s.x-o.x,s.y-o.y);return f(a[n].x-c*(s.y-o.y),a[n].y+c*(s.x-o.x),.0042)}))}e(i,t4(42,4,(e,t)=>f(C2(_,v,e),.188+t*.041,.01))),e(a,t4(24,1,(e,t)=>f(C2(_,v,e),.232+.01*t+.01*e,.01))),y([[-1.038,.255],[-1.061,.308],[-1.077,.515],[-1.074,.744],[-1.054,.9],[-.985,.99]]),y([[.09,.269],[.081,.383],[.068,.616],[.077,.79],[.107,.911],[.132,.99]]),y([[.612,.281],[.766,.316],[.859,.414],[.97,.608],[1.113,.814],[1.167,.932],[1.166,.99]]),y([[-1.04,.255],[-.574,.261],[.09,.269],[.613,.281]],24),u===1&&y(d(24,e=>{let t=y2(2*x2*e),n=b2(2*x2*e);return[1.51+.093*Math.sign(t)*S2(t)**.47,.875+.068*Math.sign(n)*S2(n)**.47+.005*t]}),32,.0037);for(let t of[-.076,.956]){let n=u4(t);e(o,t4(14,3,(e,r)=>{let i=(e-.5)*.242,a=(r-.5)*.075*b2(e*x2)**.44;return f(t+i,n-.004+a+.055*i,.005)})),e(r,t4(14,5,(e,r)=>{let i=2*e-1,a=i*.121,o=Math.max(0,1-i**4)**.55,s=(r-.5)*x2;return f(t+a,n+.005+.053*a+.019*o*b2(s),.006+o*(.013+.018*y2(s)))})),e(a,t4(10,1,(e,r)=>{let i=(e-.5)*1.57;return f(t+.121*i,n+.007+.006*i+.004*r,.007+.031*(1-i**4)**.55)}))}let b=u>0?328.5:425.5;e(t.logo,t4(n?22:34,4,(e,t)=>{let n=.07+u*(b+6-672*e)*.00245;return f(n,.603+.028*n+(t-.5)*.25,.0055)})),e(i,n4(d(14,e=>{let t=l(.5+u*(.409+.049*e),e);return t[1]+=.001,t}),.0028))}e(r,t4(22,2,(e,t)=>{let n=2*e-1;return[.846*n,.99,C2(2.287-E2(n),-1.31+.325*n*n,t)]})),function(e,t,n){let{black:r,trim:i,chrome:a,front:o,glass:s}=t,c=(t,n,r,i,a,o,s,c,l,u=8)=>e(t,t4(u,3,(e,t)=>g4(n*(C2(r,i,e)+s*t),a+o*t+c*e,l))),l=(t,r,i)=>e(t,t4(n?18:32,12,(e,t)=>{let n=.381+(t-.5)*.303*r,a=.641-.094*t-.086*Math.max(0,1-t*5);return g4((e*2-1)*a*r,n,i)}));l(i,1,.008),l(r,.944,.016);for(let e=-9;e<=9;e++){let t=e*.058;c(i,1,t-.006,t+.006,.254,.247,-t*.103,0,.025,1)}for(let e of[-1,1]){c(r,e,.651,.802,.265,.255,-.051,.071,.011),c(i,e,.674,.786,.293,.197,-.037,.067,.018);for(let t=0;t<3;t++)c(r,e,.658-t*.009,.787-t*.009,.313+.051*t,.022,-.005,.059,.03);c(r,e,.01,.816,.179,.046,0,.031,.023,16),c(a,e,.402,.799,.212,.009,.012,.014,.028),c(r,e,.329,.838,.598,.132,.066,.094,.013,16),c(s,e,.348,.827,.608,.112,.057,.091,.019,16),c(o,e,.391,.876,.701,.018,.009,.093,.027,16),c(o,e,.342,.365,.603,.109,.054,0,.028,2);for(let t=0;t<3;t++){let n=.438+.126*t,i=.636+.023*t;c(a,e,n-.014,n+.082,i-.014,.071,.018,.013,.024,3),c(r,e,n-.008,n+.076,i-.007,.058,.015,.011,.029,3),c(o,e,n+.004,n+.058,i+.004,.036,.009,.009,.034,3)}c(i,e,.837,.862,.552,.1,-.027,.007,.023),c(o,e,.845,.853,.577,.069,-.017,.003,.027),c(i,e,.069,.294,.666,.026,.014,.028,.011)}e(r,new su(.534,.123,.048).translate(0,.428,-2.474)),e(new pc({map:a4(),toneMapped:!1,color:0xdfdfdf}),new uf(.516,.107).rotateY(x2).translate(0,.428,-2.501))}(e,t,n)}(d,s,r),function(e,t,n){let{paint:r,black:i,chrome:a,glass:o,stop:s}=t;function c(e,t){let n=2*e-1;return[n*(C2(.846,.681,t)+.013*b2(x2*t)),.99+.462*t+.017*t*(1-n*n),2.287-.404*t+.033*b2(t*x2)-E2(n)*C2(1,.77,t)]}function l(e,t,n){let r=c(1,n);return f(e,C2(r[2],-.985+.654*n,t),n)}let u=n?20:32;e(r,t4(u,7,c)),e(t.backlight,t4(u,7,(e,t)=>{let n=c(.04+e*.92,.061+t*.905);return n[2]+=.005,n})),e(t.logo,t4(12,3,(e,t)=>{let n=.285+.321*t,r=c(1,n)[0],i=c(.5+(e-.5)*.57/r,n);return i[2]+=.018,i}));let d=(e,t,n=0)=>{let r=1-e*2,[i,a]=c(1,t);return[r*i,a+.017*t*(1-r*r),-.985+.654*t-.325*(1-r*r)-n]};e(i,t4(u,7,(e,t)=>d(e,t))),e(t.windshield,t4(u,7,(e,t)=>{let n=.027+.92*t,r=.027+.02*n**9+.014*(1-n)**10;return d(C2(r,1-r,e),n,.005)}));let f=(e,t,n,r=0)=>{let[i,a,o]=c(1,n),s=W.clamp((o-t)/(o+.985-.654*n),0,1);return[e*(i+r+.018*b2(x2*s)*b2(x2*n)),a,t]},p=[[-.93,.021,-.93,.026],[-.888,.022,-.851,.146],[-.747,.024,-.735,.306],[-.58,.027,-.591,.489],[-.402,.034,-.445,.658],[-.249,.045,-.292,.797],[-.081,.059,-.119,.875],[.067,.071,.103,.911],[.164,.082,.249,.92],[.39,.099,.439,.921],[.665,.124,.687,.911],[.905,.15,.887,.889],[.926,.152,.909,.887],[1.14,.179,1.104,.87],[1.328,.198,1.301,.839],[1.465,.215,1.44,.797],[1.557,.24,1.545,.714],[1.635,.273,1.633,.615],[1.702,.322,1.699,.518],[1.733,.362,1.734,.461],[1.748,.399,1.748,.415]],m=(e,t)=>Array.from({length:e+1},(n,r)=>t(r/e));for(let s of[-1,1]){let u=n?7:10;e(r,t4(7,u,(e,t)=>l(s,s>0?e:1-e,t))),e(i,n4(m(10,e=>d(s===1?0:1,.015+.965*e)),.011)),e(r,n4(m(10,e=>f(s,-.958+.654*(.026+.944*e),.026+.944*e,.001)),.018));let h=(e,t,n,r,i)=>{let a=t4(t-e,n,(t,n,a)=>{let[o,c,l,u]=p[e+a],d=C2(r,1-r,n);return f(s,C2(o,l,d),C2(c,u,d),i)}),{uv:o,position:c}=a.attributes;for(let e=0;e<c.count;e++)o.setXY(e,(c.getZ(e)+1)/2.8,(c.getY(e)-.99)/.462);return a},g=p.length-1;e(i,h(0,g,u,0,.005));for(let[n,r]of[[0,7],[8,11],[12,g]])e(t.doorGlass,h(n,r,u,.026,.011));for(let t of[0,2])for(let[n,r,a]of[[i,.012,.013],[i,.006,.015]])e(n,t4(g,1,(e,n,i)=>{let o=p[i][t],c=p[i][t+1],l=w2(o,1.38,1.72),u=l*(n-.5)*(r+.009*l)*2.1;return f(s,o+u,c+(t===2?1:-1)*((2*n-1)*(r+.004*l)/.462*(1-.92*l)+(i===g?-.008:0)),a)}));e(i,t4(1,10,(e,t)=>f(s,.132+.074*t+(e-.5)*.006,t,.015))),e(i,t4(1,10,(e,t)=>f(s,1.164-.132*t+.009*b2(x2*t)+(e-.5)*.005,t,.015)));let _=m(9,e=>c(s===1?.961:.039,e*.937+.017));e(i,n4(_,.009)),e(i,n4(_.map(([e,t,n])=>[e+s*.013,t,n-.012]),.015)),e(i,n4([[s*.831,1.001,-.764],[s*.893,1.014,-.727],[s*.984,1.067,-.716]],.029)),e(i,r4(s*1.004,1.059,-.71,.133,.071,.089)),e(r,r4(s*1.004,1.077,-.729,.131,.058,.082)),e(o,r4(s*1.008,1.06,-.655,.113,.053,.04)),e(a,n4(m(8,e=>[s*(1.015+.121*b2(e*1.5)),1.066+.003*e,-.73-.082*y2(e*1.5)]),.005))}let h=(e,t)=>{let n=2*e-1,[r,i,a]=c(e,1),o=.049*b2(t*x2)**.74*(1-n**6),s=.008*Math.exp(-((S2(n)-.78)**2)*460);return[r,i+o-s*b2(t*x2),C2(a,-.331-.325*(1-n**2),t)]};e(i,t4(n?18:34,10,h)),e(o,t4(22,10,(e,t)=>{let n=h(.133+.734*e,.378+.562*t);return n[1]+=.008,n}));for(let t of[.378,.655])e(i,n4(Array.from({length:9},(e,n)=>{let r=h(.133+.734*n/8,t);return r[1]+=.01,r}),.004));e(i,r4(0,1.496,1.387,.043,.025,.098)),e(i,new uu(.049,.103,10).scale(.57,.81,1.31).rotateX(.35).translate(0,1.531,1.395));for(let[t,r]of[[i,-.021],[i,.007]])e(t,t4(n?16:26,3,(e,t)=>{let n=2*e-1;return[n*.676,1.481+r-.054*n**4+.011*b2(t*x2),2.089-.332*t-.227*n**8]}));e(r,n4(Array.from({length:13},(e,t)=>{let n=(t-6)/6;return[n*.671,1.475-.054*n**4,2.087-.227*n**8]}),.017)),e(i,n4([[-.294,1.453,2.09],[.294,1.453,2.09]],.017,!1)),e(s,n4([[-.268,1.453,2.101],[.268,1.453,2.101]],.011,!1)),e(i,r4(.01,1.058,2.263,.035,.031,.026)),e(i,n4([[.012,1.057,2.275],[.194,1.076,2.26],[.34,1.079,2.25]],.014)),e(i,n4([[.05,1.062,2.266],[.355,1.068,2.25],[.51,1.057,2.24]],.01)),e(i,n4(Array.from({length:17},(e,t)=>{let n=c(.04+t*.92/16,.061);return n[2]+=.005,n}),.005))}(d,s,r),function(e,t,n){let{black:r,trim:i,chrome:a,lens:o,led:s,rear:c}=t;e(r,new su(.544,.125,.024).translate(0,.565,2.364)),e(((e,t=1)=>new pc({map:e,alphaTest:.33,color:new q().setScalar(t),toneMapped:!1}))(a4(),.82),new uf(.526,.114).translate(0,.568,2.377)),e(r,new su(.224,.014,.02).translate(0,.645,2.396)),e(r,r4(0,.64,2.393,.016,.006,.008));for(let t of[-.156,.156])e(i,new su(.068,.013,.018).translate(t,.639,2.388)),e(a,new su(.051,.007,.01).translate(t,.637,2.394));m2(e,t,n,{surface:t4,tail:e4,sectionAt:T2,profileWidth:p4,rearJoint:l4,wire:n4})}(d,s,r);for(let e of c.values())for(let t of e){let e=t.getAttribute(`position`);for(let t=0;t<e.count;t++){let n=e.getZ(t),r=e.getY(t),i=w2(n,1.88,2.24),a=w2(r,.98,1.52),o=w2(S2(e.getX(t)),.48,.91);e.setX(t,e.getX(t)*(1+o*(.029-.086*a))),e.setY(t,r-.181*Math.max(0,r-.99)+i*.083*(1-w2(r,.23,1.15))-(.034*w2(-n,.035,.43)+.029*w2(n,.84,1.79))*w2(r,1.31,1.47)),e.setZ(t,n-.174*a*w2(n,.035,1.68)+i*.012*(1-w2(r,.218,.362)))}}let f=function(e,t,n){let r=[],i=[],a=[],o=[],{cos:s,sin:c,PI:l}=Math,u=t?28:44,d=[.83,.025],f=[.24,.81],p=[.34,.58],m=[.53,.58],h=(e,t,n,o,s)=>{r.push(e+Math.sign(e)*.013,t,n),i.push(o,o,o*1.035),a.push(...s)};for(let e of[-1,1]){function n(t,n,i,a=!1){let s=r.length/3,c=a?t:t+1;for(let r=0;r<=n;++r)for(let a=0;a<c;++a){if(i(a,r),a===t||r===n)continue;let l=s+a+r*c,u=l+(a+1===c?1-c:1),d=l+c,f=u+c;e>0?o.push(l,u,d,d,u,f):o.push(l,d,u,d,f,u)}}function i(t,r,i=u,a=0,o=0){n(i,t.length-1,(n,u)=>{let[d,f,p]=t[u],m=2*l*n/i;h(d*e,a+f*s(m),o+f*c(m),p,r)},!0)}if(i([[.693,.24,.006],[.685,.307,.014],[.71,.339,.017],...t?[]:[[.747,.343,.013],[.752,.337,.003],[.757,.343,.013],[.795,.343,.014],[.8,.337,.004],[.805,.343,.014],[.843,.343,.013],[.848,.337,.003],[.853,.343,.013]],[.879,.343,.014],[.9,.337,.019],[.913,.32,.021],[.918,.294,.014],[.916,.273,.018],[.91,.254,.006],[.902,.241,.006]],d),t||i([[.916,.282,.008],[.919,.28,.022],[.917,.278,.008]],d),i([[.692,.245,.01],[.902,.253,.023],[.912,.253,.09],[.913,.249,.7],[.913,.246,.64],[.91,.242,.02],[.897,.234,.011],[.735,.228,.007],[.735,0,.005]],p),i([[.821,.193,.036],[.855,.193,.074],[.859,.186,.235],[.859,.12,.15],[.86,.112,.028],[.863,0,.022]],m,t?20:36),!t)for(let t=0;t<30;t++)n(1,1,(n,r)=>{let i=t*l/15+n*.023-.102*r,a=.179-.049*r;h(e*.8605,a*s(i),a*c(i),.017,p)});let a=t?[[.245,.91,.298,.092],[.21,.917,.256,.087],[.111,.913,.177,.177],[.057,.899,.256,.256]]:[[.245,.91,.298,.092],[.228,.915,.279,.086],[.192,.917,.239,.093],[.137,.916,.194,.128],[.111,.913,.177,.177],[.057,.899,.256,.256]],g=t?[[-1,-.027,.01],[-1,-.004,.047],[-.16,-.003,.033],[.03,0,.79],[.86,0,.61],[1,-.024,.012]]:[[-1,-.029,.009],[-1,-.006,.025],[-.82,-.003,.12],[-.16,-.003,.033],[-.03,-5e-4,.81],[.14,0,.67],[.78,0,.59],[.98,-.002,.33],[1,-.005,.047],[1,-.024,.012]];for(let t=0;t<5;t++)for(let r of[-1,1])n(g.length-1,a.length-1,(n,i)=>{let[o,u,d,m]=a[i],[_,v,y]=g[r>0?n:g.length-1-n],b=t*2*l/5+r*(d+_*m);h(e*(u+v),o*s(b),o*c(b),y,y>.2?f:p)});i([[.867,.067,.018],[.899,.066,.028],[.905,.06,.04],[.906,.034,.025],[.914,.032,.011],[.916,0,.014]],p,t?16:28);for(let e=0;e<5;e++){let t=(e+.5)*2*l/5;i([[.906,.011,.1],[.908,.009,.006],[.909,0,.005]],p,6,.048*s(t),.048*c(t))}i([[.916,.032,.21],[.918,.03,.87],[.919,.028,.72],[.917,.027,.02]],f,t?16:28);for(let t of[-.011,0,.011])n(1,1,(n,r)=>h(e*.919,(r-.5)*.023,t+(n-.5)*.006+(r-.5)*.01,.91,f))}let g=new Ts;g.setAttribute(`position`,new J(r,3)),g.setAttribute(`color`,new J(i,3)),g.setAttribute(`uv`,new J(a,2)),g.setIndex(o),g.computeVertexNormals();let _=new wf({vertexColors:!0,envMapIntensity:.85,side:2});return _.onBeforeCompile=e=>{e.vertexShader=`varying vec2 finish;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
finish=uv;`),e.fragmentShader=`varying vec2 finish;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=finish.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=finish.y;`)},n.map(t=>{let n=new il(g,_);return n.position.set(0,.343,t),e.add(n),n})}(i,r,v2);for(let[e,t]of c){let n=new il(t.length===1?t[0]:h2(t),e);e===s.paint&&(v4(n.geometry),y4(n.geometry,!1)),n.name=Object.keys(s).find(t=>s[t]===e)||`decal`,n.receiveShadow=!e.isMeshBasicMaterial,i.add(n)}return i.userData.tourer={imported:!1,mat:s,hubs:f,travel:l,radarLight:u,indicator:i.getObjectByName(`indicator`)},x4(i,!1,0,0),i}function x4(e,t,n,r,i=-1){let{mat:a,hubs:o,travel:s,indicator:c}=e.userData.tourer;c.visible=i>=0&&i<20,c.visible&&c.geometry.setDrawRange(0,Math.min(10,i+1)*6),s.value=n%116/116;let l=-(n/.343)%(2*x2);for(let e of o)e.rotation.x=l;a.stop.color.setHex(t?0xff1e12:6555667),a.led.color.setHex(t?0xffefe1:0xff8375),a.rear.color.setHex(t?0xff1025:0xd71023),a.halo.opacity=t?.51:.19,a.lens.userData.brake.value=+!!t,a.front.color.setScalar(.68+r*2)}var S4=[`hatch`,`coupe`,`mini`],C4=[`pickup`,`offroad`,`bus`],w4=[`van`,`courier`,`service`],T4=[`car`,`wagon`,`suv`,...S4,...C4,...w4],E4=[`truck`,`tanker`,`container`,`reefer`,`curtain`,`cargo`],e3=[`streamCab`,`tallCab`,`roadCab`];function t3(e,t){let n=E4.indexOf(e);return n<0?null:e3.includes(t)?t:e3[n%e3.length]}var n3={car:[3166070,.69,.97,`Limousine`],wagon:[9018022,.706,.97,`Kombi`],suv:[0x993630,.793,.97,`SUV`],van:[0xf2eee7,1.046,.97,`Transporter`],courier:[0xffbd0a,1.046,.97,`Paketdienst`],service:[0xf6f6f2,1.046,.97,`Handwerker`],hatch:[2128816,.71,.89,`Kompaktsportler`],coupe:[9188388,.64,.97,`Fastback`],mini:[2392699,.76,.85,`Stadtflitzer`],pickup:[4220556,.88,1.012,`Pickup`],offroad:[6713925,.984,.96,`Geländewagen`],bus:[0xe47a26,1.04,.985,`Campingbus`],sport:[0xfda90b,.57,1,`Sportwagen`],formula:[1211269,.45,1.09,`Formelwagen`],truck:[2381448,1.91,3.36,`Sattelzug`],tanker:[0xbd3619,1.91,3.36,`Tankzug`],container:[2508394,1.91,3.36,`Containerzug`],reefer:[1537925,1.91,3.36,`Kühlzug`],curtain:[8199467,1.91,3.36,`Planenauflieger`],cargo:[5466425,1.91,3.36,`Holztransporter`]},r3=[4279387,0xb7bdc1,2503498,0xeee9da,2433830,4678772,7365721,8725028,9935264,3433303,2387104,0xcc6c23,7346219,0xc0ad98,2786697],i3=[2316163,9907499,0xd4d8da,1401961,3423825,0xe5dfcf,3887204,0xbe4d22,6583367,0xf5bd36,9911136],a3=[0xff990d,0xc41b13,2259636,0xe5d61c,1147274,7876284,0xe0e2e8];function o3(e){function t(e){return t=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,Math.floor(e*t/4294967296))}let n=t(e);function r(e,t=n){let r=e.slice(),i=[],a=Math.min(4,Math.floor(e.length/2)),o=r.length;return()=>{if(o===r.length){for(let e=0;e<r.length;e++){let n=e,o=0;for(let s=e;s<r.length;s++)e<a&&i.slice(e).includes(r[s])||t(++o)===0&&(n=s);[r[n],r[e]]=[r[e],r[n]]}o=0}let e=r[o++];return i.length===a&&i.shift(),i.push(e),e}}let i=r(e3,t(e^967644295)),a=r(T4.filter(e=>!w4.includes(e))),o=r(w4),s=r(E4),c=0,l=0,u=r(r3),d=r(i3),f=r(a3);return e=>{if(e===`truck`)return{style:s(),color:d(),cab:i()};if(e===`car`){c%4==0&&(l=n(3));let e=c++%4===l?o():a();return{style:e,color:e===`courier`||e===`service`?n3[e][0]:u()}}return{style:e,color:f()}}}var s3={small:[14,30,62,88],large:[28,50,82,117],full:[29,50,97,135],fullLarge:[44,71,128,175],opposite:[8,21,50,73],oppositeLarge:[17,33,66,95]};function c3(e,t,n=!1){return e&&n?t?s3.oppositeLarge:s3.opposite:e?t?s3.large:s3.small:t?s3.fullLarge:s3.full}var l3=`
  float trafficNoise(){
    vec2 p=floor(gl_FragCoord.xy);
    return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));
  }
`,u3=18432,d3=1053721,f3=527120,p3=5332585,m3=0xb3c0c9,h3=0xeef5fa,g3=[-1,1],_3=460811,v3=1777186,y3=3553856,b3=7634566,x3=0xb3bac0,S3=0xffffff,C3=[-1,1],w3=(e,t,n)=>e+(t-e)*n,T3=725012,E3=2304044,e6=3752263,t6=6976380,n6=0xb3bdc6,r6=0xffffff,i6=1189431,a6=[-1,1],o6={streamCab:function(e,{nose:t,face:n,band:r,panel:i,headlightGlow:a,plate:o,mid:s}){let{paint:c,matte:l,shiny:u,lights:d,compact:f}=e,p=s?4:f?7:12,m=(e,t,r,i,a,o,s,c=p)=>n(e,t,-r,r,i,a,-o,o,s,1,c);r(l,d3,1.135,1.876,.052,1.147,.017),m(l,d3,1.046,1.104,.017,1.06,.023);for(let e of g3){let r=(n,r,i,a,o,s,c,l,u,d)=>{n.grid(r,d,1,(n,r)=>t(e*(i+(a-i)*n),o+(s-o)*n+r*(c+(l-c)*n),u),e>0)};r(u,d3,.19,1.083,1.416,1.483,.104,.019,.016,p),r(u,h3,.201,1.043,1.454,1.491,.035,.01,.025,p),s||(n(l,3487804,e*1.039,e*1.051,1.113,.76,e*1.108,e*1.119,.018,1,1),n(c,0xc0c7ca,e*1.073,e*1.102,1.137,.704,e*1.135,e*1.139,.016,1,2),n(l,f3,e*.941,e*1.008,1.716,.046,e*.928,e*.995,.026,1,1),n(u,p3,e*.953,e*.994,1.733,.012,e*.949,e*.99,.032,1,1))}m(l,f3,.19,1.365,.218,.268,.038,4),m(u,h3,.188,1.365,.018,.194,.051,4),m(u,h3,.262,1.565,.018,.268,.051,4);for(let e of[-.105,0,.105])n(u,m3,e-.052,e+.008,1.409,.132,e,e+.06,.055,1,1);if(m(l,f3,.624,.35,.685,.875,.026),m(l,d3,.889,1.012,.051,.906,.027),s||m(u,p3,.873,1.047,.015,.887,.031),!s){let e=f?11:21;for(let t=-e;t<=e;t++){let r=.704*t/e,i=.42+Math.max(0,Math.abs(r)-.597)*2.65;n(l,2633785,r-.006,r+.006,i,1.003-i,r-.006,r+.006,.031,1,1)}if(!f)for(let e=0;e<6;e++){let t=.416+e*.103,r=9+Math.floor(e/2);for(let e=-r;e<r;e++){let r=(e+.5)*.064;n(u,4871002,r-.017,r+.017,t,.022,r-.01,r+.009,.035,1,1)}}}for(let e=0;e<5;e++){let t=.405+e*.128,n=.6+e*.049;m(l,2830646,n,t,.038,n+.015,.041),s||m(u,p3,n,t+.027,.012,n+.01,.046)}m(l,d3,1.039,.306,.042,1.126,.029),m(c,0xf5f7f8,1.064,.349,.036,1.116,.043),s||m(u,m3,.658,.376,.014,.664,.054);for(let e of g3){let r=(t,r,i,a,o,c,l,u,d,p=s?2:f?3:6)=>n(t,r,e<0?-a:i,e<0?-i:a,o,c,e<0?-u:l,e<0?-l:u,d,1,p);if(r(l,d3,.685,1.126,.407,.407,.819,1.193,.046),r(u,1516850,.753,1.142,.519,.271,.824,1.168,.059),r(l,f3,.717,1.088,.421,.081,.743,1.124,.053),!s){i(e,u,p3,.786,1.131,.559,.169,.851,1.153,.069),r(u,m3,.748,.998,.445,.023,.752,1.005,.065),r(c,0xc4c9d0,.863,1.178,.848,.134,.909,1.16,.019),r(l,f3,.858,1.148,.817,.021,.871,1.16,.023);for(let e=0;e<3;e++){let t=.839+e*.091;r(u,2699834,t-.008,t+.084,.576,.117,t+.012,t+.095,.076,1),r(d,e===1?0xfff6df:0xf0faff,t,t+.072,.609,.056,t+.008,t+.079,.084,1)}r(d,0xf4faff,.828,1.168,.727,.041,.846,1.173,.083),r(d,0xf4faff,1.111,1.139,.548,.181,1.135,1.168,.086),r(d,0xf4faff,1.039,1.134,.535,.026,1.052,1.142,.085),r(d,0xffac31,1.128,1.172,.489,.028,1.138,1.177,.066),f||r(d,0xe5edfc,.805,.931,.462,.021,.815,.937,.069),a(d,e*.965,.645,t(0,.645,.144)[2],.93)}}s?m(l,0xe8eae8,.263,.5920000000000001,.12,.263,.073,1):o(e,.652,t(0,.652,.067)[2])},tallCab:function(e,{nose:t,face:n,band:r,panel:i,headlightGlow:a,plate:o,mid:s}){let{paint:c,matte:l,shiny:u,lights:d,compact:f}=e,p=(e,t,n)=>s?n:f?t:e,m=p(12,6,4),h=(e,r,i,a,o,s,c,l=m)=>{Math.max(o,s)<=1.086?n(e,r,-o,o,i,a,-s,s,c,1,l):e.grid(r,Math.max(8,l),1,(e,n)=>t(Math.sin((e-.5)*Math.PI)*w3(o,s,n),i+a*n,c),!0)},g=(e,t,r,i,a,o,s,c,l,u,d=p(5,3,1))=>n(t,r,e<0?-a:i,e<0?-i:a,o,s,e<0?-l:c,e<0?-c:l,u,1,d);h(l,_3,1.874,.064,1.151,1.171,.039),h(l,v3,1.562,.316,1.013,1.086,.034),h(l,_3,1.002,.569,.783,1.015,.031),h(l,_3,.385,.555,.585,.754,.034),h(l,v3,.321,.072,1.123,1.17,.057),h(c,S3,.938,.058,1.181,1.193,.048),h(l,_3,1.619,.174,.893,.943,.052),h(u,x3,1.784,.016,.944,.948,.064);for(let e=-6;e<=6;e++){let t=e*.132;n(u,e===0?0xe6e9e9:b3,t-.022,t+.022,1.634,.128,t-.022,t+.022,.068,1,1)}if(!s&&(h(u,b3,1.861,.016,1.075,1.082,.053),h(u,y3,1.571,.036,1.012,1.022,.052),h(l,_3,.295,.042,1.09,1.129,.042),h(u,b3,.349,.017,1.117,1.126,.068),!f)){for(let e=-15;e<=15;e++){let t=e*.052;n(l,2632496,t-.013,t,1.014,.535,t+.022,t+.022+.013,.041,1,1)}for(let e=-9;e<=9;e++){let t=e*.063;n(l,2106152,t,t+.014,.42,.49,t+.048,t+.062,.045,1,1)}}function _(e,n,r,i,a){let o=p(12,7,4);function c(a,s,c,l,u,d){a.grid(s,o,1,(a,o)=>{let s=a*2-1,f=w3(c,l,o);return t(s*(r+.025*f),e+f*n+i*s**4,w3(u,d,o))},!0)}s?c(l,a?b3:y3,0,1,.063,.064):(f||c(l,v3,0,.261,.033,.062),c(l,a?4738644:y3,f?0:.261,.812,.062,.07),c(u,a?x3:b3,.812,1,.07,.051))}_(1.421,.074,.943,.055,!0),_(1.217,.073,.865,.057,!1),_(1.018,.084,.783,.059,!0),_(.752,.066,.692,.038,!1),_(.561,.066,.619,.047,!0),s||(_(.411,.047,.573,.028,!1),h(l,_3,.843,.085,.718,.743,.058));for(let e of C3){if(g(e,l,v3,.838,1.012,1.027,.738,1.037,1.144,.016),g(e,c,S3,.828,.976,1.019,.764,1.054,1.126,.03),g(e,l,_3,1.047,1.122,1.061,.722,1.137,1.178,.028),!s&&(g(e,c,0xcdced3,.813,.867,1.014,.823,1.035,1.086,.041),g(e,u,y3,1.067,1.091,1.082,.681,1.148,1.161,.04),g(e,l,_3,.983,1.174,1.301,.014,1.001,1.178,.046),!f)){for(let t=0;t<3;t++){let n=1.123+t*.18,r=.852+t*.061;g(e,l,_3,r,r+.116,n,.038,r+.027,r+.138,.049,3),g(e,u,b3,r+.011,r+.114,n+.032,.008,r+.022,r+.12,.057,3)}g(e,l,y3,1.142,1.155,1.057,.68,1.181,1.199,.045)}if(g(e,l,_3,.716,1.174,.563,.339,.819,1.201,.036,p(8,5,3)),g(e,u,4475732,.748,1.159,.591,.275,.838,1.181,.05,p(7,4,3)),g(e,l,_3,.754,1.126,.402,.137,.723,1.158,.039,p(6,4,3)),!s){if(i(e,u,7503238,.793,1.143,.661,.123,.817,1.154,.061),g(e,u,_3,.771,1.132,.593,.05,.79,1.141,.061),g(e,u,b3,.781,1.062,.428,.079,.773,1.103,.054),f)for(let t of[.89,1.042])g(e,d,0xfffaeb,t-.051,t+.049,.679,.084,t-.043,t+.056,.08,1);else for(let n of[.89,1.042]){let r=(r,i,a,o,s)=>{r.grid(i,10,1,(r,i)=>{let c=r*Math.PI*2,l=w3(a,o,i);return t(e*(n+l*Math.cos(c)),.719+l*.895*Math.sin(c),s)},e<0)};r(l,_3,0,.074,.067),r(u,x3,.055,.07,.07),r(d,0xfffcf4,0,.05,.082)}g(e,d,S3,.817,1.176,.814,.042,.831,1.181,.078,p(7,4,2)),g(e,d,S3,.788,.818,.661,.175,.835,.865,.081,2),g(e,d,S3,1.136,1.167,.743,.099,1.15,1.18,.081,2),g(e,d,0xfde5bf,.809,1.036,.442,.043,.82,1.057,.069,3),g(e,d,0xffad39,1.043,1.134,.605,.037,1.044,1.135,.079,2),f||(g(e,u,x3,.846,1.162,.867,.008,.85,1.166,.066),g(e,l,_3,.643,.672,.418,.091,.665,.698,.047,2));let[n,r,o]=t(e*.967,.72,.095);a(d,n,r,o,1.15)}}h(l,_3,.593,.181,.34,.363,.075,p(6,4,2));let v=t(0,.68,.09)[2];s?l.quad(0xf5f2e7,[.26,.624,v],[-.26,.624,v],[-.26,.7360000000000001,v],[.26,.7360000000000001,v]):o(e,.68,v)},roadCab:function(e,{nose:t,face:n,band:r,panel:i,headlightGlow:a,plate:o,mid:s}){let{paint:c,matte:l,shiny:u,lights:d,compact:f}=e,p=461582,m=1382686,h=2699575,g=4673366,_=0xcad3db,v=0x9ca8af,y=[-1,1],b=!s&&!f;function x(e,t,i,a,o,c,l){let u=Math.max(c,i);if(u>1.02&&!s)r(e,t,i,a,o,c,l);else{let r=s?u>1?7:3:u<.5?2:f?4:8;n(e,t,-i,i,a,o,-c,c,l,1,r)}}x(l,p,1.121,1.859,.079,1.13,.027),x(u,m,.851,1.449,.412,1.067,.032),x(l,p,.717,1.006,.451,.851,.028),x(u,_,.855,1.448,.028,.879,.052),x(l,p,.509,.384,.552,.676,.028),x(l,m,1.082,.316,.072,1.163,.041),x(c,0xffffff,1.177,.955,.052,1.183,.041),x(l,p,1.174,1.007,.013,1.171,.043),s||(x(l,h,.881,1.475,.018,.899,.043),x(u,g,1.047,1.84,.013,1.049,.057),x(u,v,1.075,.368,.012,1.112,.055),x(l,h,.527,.418,.051,.542,.042),x(u,g,.551,.471,.009,.556,.051),x(l,m,.592,.743,.037,.611,.041),x(u,g,.612,.781,.012,.616,.052),x(u,h,.623,.858,.038,.637,.042),x(l,p,.147,.798,.095,.147,.057),x(u,2504263,.114,.813,.067,.114,.064));for(let[e,t]of[1.052,1.192,1.332].entries()){let n=.714+e*.044;x(l,h,n,t,.066,n+.021,.047),s||x(u,g,n+.005,t+.055,.014,n+.023,.058),b&&x(l,m,n,t,.013,n+.003,.061)}if(b)for(let e=-13;e<=13;e++){let t=e*.051;n(l,2238510,t-.006,t+.006,1.027,.417,t-.006,t+.006,.036,1,1)}x(l,p,.778,1.513,.286,.944,.051);for(let[e,t]of[1.533,1.628,1.723].entries()){let n=.768+e*.052;x(u,h,n,t,.064,n+.034,.066),x(u,e===2?_:v,n+.028,t+.052,.012,n+.034,.072)}for(let e of y){let t=(t,r,a,o,c,l,u,d,f)=>{if(s){let i=Math.max(o,d)>1.12&&o-a>.24?3:1;e>0?n(t,r,a,o,c,l,u,d,f,1,i):n(t,r,-o,-a,c,l,-d,-u,f,1,i)}else i(e,t,r,a,o,c,l,u,d,f)};if(t(u,_,.177,1.021,1.782,.029,.2,1.038,.057),t(l,m,.718,.804,1.024,.419,.852,.918,.042),t(l,p,1.026,1.152,1.132,.704,1.107,1.163,.028),!s&&(t(u,g,.749,.775,1.055,.389,.874,.902,.052),t(c,0xc0c6ce,.813,.849,1.046,.39,.922,.972,.031),t(c,0xe5e8ec,1.048,1.128,1.155,.648,1.122,1.153,.047),t(u,h,1.137,1.155,1.137,.687,1.151,1.168,.059),t(l,m,.985,1.133,1.087,.038,1.028,1.15,.036),b))for(let e=0;e<5;e++){let n=1.032+e*.016;t(l,h,n,n+.045,1.22+e*.099,.018,n+.002,n+.048,.035)}if(t(l,p,.676,1.18,.419,.518,.789,1.189,.048),t(u,3490383,.726,1.17,.588,.321,.822,1.183,.067),t(l,p,.701,1.161,.45,.116,.72,1.16,.062),t(u,g,.722,1.131,.452,.093,.751,1.117,.076),t(l,h,.524,.614,.405,.513,.693,.742,.04),!s){t(u,p,.769,1.142,.651,.194,.823,1.161,.078),t(u,v,.741,1.143,.587,.022,.752,1.151,.081),t(u,h,.609,.652,.412,.493,.736,.778,.053),t(u,_,.813,1.143,.864,.033,.818,1.155,.081),t(d,0xf5fcff,.816,1.157,.857,.031,.825,1.161,.092),t(d,0xf5fcff,.773,.802,.715,.156,.819,.852,.094),t(d,0xf5fcff,1.133,1.165,.637,.225,1.146,1.172,.092),t(d,0xffac37,.992,1.111,.604,.019,1.002,1.116,.091),t(d,0xffefd7,.797,.951,.478,.026,.81,.949,.084);for(let e of[.847,.995])t(u,0x9badbf,e-.015,e+.116,.68,.137,e+.003,e+.124,.085),t(d,0xfff4dd,e,e+.099,.704,.082,e+.015,e+.106,.097),b&&(t(d,0xffffff,e+.016,e+.094,.733,.033,e+.026,e+.093,.103),t(u,_,e-.009,e+.106,.665,.013,e-.003,e+.111,.088));a(d,.959*e,.747,-8.244,1.05)}}x(l,h,.438,.502,.207,.457,.042),s?(x(u,g,.598,.783,.022,.607,.044),x(u,g,.558,.462,.02,.566,.044),n(l,0xf2f4f3,-.258,.258,.543,.115,-.258,.258,.067,1,1),n(l,h,-.181,.213,.579,.043,-.181,.213,.07,1,1)):o(e,.605,-8.208)}},s6={streamCab:[[2.95,1.203,-7.927],[3.109,1.187,-7.884],[3.38,1.151,-7.776],[3.63,1.126,-7.563],[3.813,1.102,-7.258],[3.91,1.066,-6.938],[3.938,1.019,-6.611]],tallCab:[[2.94,1.221,-8.038],[3.102,1.215,-8.028],[3.402,1.192,-7.98],[3.682,1.172,-7.941],[3.856,1.164,-7.876],[3.963,1.124,-7.745],[3.999,1.044,-7.461]],roadCab:[[2.942,1.204,-7.965],[3.147,1.199,-7.936],[3.213,1.186,-7.907],[3.277,1.159,-7.781],[3.442,1.11,-7.413],[3.747,1.079,-6.927],[3.88,1.021,-6.488]]};function c6(e,{plate:t,headlightGlow:n},r=!1){let{paint:i,matte:a,shiny:o,lights:s,compact:c,cab:l}=e,u=l===`streamCab`,d=l===`tallCab`,f=[[.273,1.106,-8.007],[.337,1.185,-8.109],[.447,1.224,-8.131],[.909,1.234,-8.132],[1.121,1.233,-8.131],[1.815,1.232,-8.13],[1.96,1.23,-8.128],...s6[l]],[p,m,h]=f.at(-1),g=-5.677;function _(e){let t=1;for(;t<f.length-1&&f[t][0]<e;)t++;let[n,r,i]=f[t-1],[a,o,s]=f[t],c=(e-n)/(a-n);return[r+(o-r)*c,i+(s-i)*c]}function v(e,t,n=0){let[r,i]=_(t),a=e/r;return[e,t,i+.055*a*a+.247*a**18-n]}i.grid(r6,r?10:c?18:36,f.length-1,(e,t,n,r)=>{let[i,a]=f[r];return v((e*2-1)*a,i)},!0);let y=e=>g-Math.max(0,e-3.85)*.35;i.grid(0xc9cdcf,1,f.length-1,(e,t,n,r)=>{let[i,a]=f[r];return[(e*2-1)*a,i,y(i)]}),i.quad(r6,[-m,p,h],[m,p,h],[m,p,y(p)],[-m,p,y(p)],!0),r||a.box(T3,0,.706,-6.87,1.52,.766,2.37);function b(e,t,n,i,a,o,s,l,u,d=1,f=r?4:c?8:16){e.grid(t,f,d,(e,t)=>v((n+(i-n)*e)*(1-t)+(s+(l-s)*e)*t,a+o*t,u),!0)}let x=(e,t,n,r,i,a,o)=>b(e,t,-n,n,r,i,-a,a,o),S=(e,t,n,i,a,o,s,l,u,d)=>b(t,n,Math.min(e*i,e*a),Math.max(e*i,e*a),o,s,Math.min(e*l,e*u),Math.max(e*l,e*u),d,1,r?2:c?3:6),C=r?8:c?12:26;b(a,T3,-1.167,1.167,1.94,1.059,-1.128,1.128,.032,1,C),b(o,i6,-1.121,1.121,1.991,.925,-1.084,1.084,.058,1,C);let w=u?.091:d?.129:.19;b(a,u?T3:E3,-1.175,1.175,2.897-w*.22,w,-1.163,1.163,.098,1,C),d?x(o,n6,1.155,3.008,.047,1.15,.095):u||x(o,e6,1.169,2.857,.031,1.166,.114),o6[l](e,{nose:v,face:b,band:x,panel:S,headlightGlow:n,plate:t,mid:r});for(let e of a6){let t=e*1.153,n=f.slice(4);if(i.grid(r6,1,n.length-1,(t,r,i,a)=>{let[o,s,c]=n[a];return[e*s,o,i?y(o):c+.302]},e>0),r){let t=(t,n,r,i,o,s=0)=>{let c=t=>e*(_(t)[0]+.019);a.quad(o,[c(r),r,t],[c(r),r,n],[c(r+i),r+i,n+s],[c(r+i),r+i,t+s],e>0)};t(-7.747,-6.385,1.95,1.003,i6,d?.053:.145),u||t(-6.191,-5.84,2.136,.821,i6),t(-6.364,-5.795,.436,.625,t6),t(-6.632,-6.372,1.71,.075,T3),i.quad(r6,[e*1.222,.352,-7.813],[e*1.222,.352,g],[e*1.232,1.121,g],[e*1.232,1.121,-7.813],e>0),a.add(new df(.505,.582,8,1,0,Math.PI).rotateY(e*Math.PI/2).translate(e*1.253,.498,-6.963),e6),a.box(t6,e*1.031,.662,-5.153,.402,.607,1.828),u?a.box(T3,e*1.339,2.855,-7.72,.38,.106,.23):(a.box(E3,e*1.409,2.41,-7.836,.202,.719,.177),a.box(T3,e*1.284,2.676,-7.802,.291,.066,.135));continue}for(let[t,n]of[[-7.833,-7.52],[-6.406,g]])i.box(0xcfd3d6,e*1.006,.764,(t+n)*.5,.436,.714,n-t);a.box(T3,e*1.225,.711,-6.1,.015,.648,.49);for(let t=0;t<3;t++)a.box(t6,e*1.217,.407+.217*t,-6.101,.092,.057,.509),o.box(n6,e*1.257,.419+.217*t,-6.101,.018,.023,.47);let l=(t,n,r,i,o,s)=>a.box(t,e*(_(n)[0]+s),n,r,.011,o,i);l(e6,1.316,-6.966,1.393,.017,.007),l(t6,1.337,-6.966,1.393,.012,.008),l(e6,1.844,-7.109,1.036,.016,.009),l(0xe98e20,1.152,-7.676,.17,.063,.008),l(E3,1.204,-5.941,.357,.067,.009);let p=(t,n,r)=>{let i=1.145+.116*n,a=-7.583+1.178*t-.09*n;return[e*(_(i)[0]+r),i,a]};a.grid(e6,1,1,(e,t)=>p(e,t,.011),e>0),a.grid(T3,1,1,(e,t)=>p(.027+.945*e,.14+.72*t,.016),e>0),o.grid(t6,1,1,(e,t)=>p(e,.118*t,.02),e>0);for(let t=0;t<(c?5:9);t++){let n=(t+.45)/(c?5:9);a.grid(t6,1,1,(e,t)=>p(n+.015*e,.19+.56*t,.022),e>0)}if(a.path(E3,[[e*1.229,1.439,-7.761],[e*1.234,1.939,-7.762],[e*1.21,2.996,-7.617]],.011),i.grid(r6,c?9:18,1,(t,n)=>{let r=(t*2-1)*.557;return[e*(1.243-.01*n),n?1.122:.486+Math.sqrt(.587**2-r*r),-6.963+r]},e>0),!c){a.path(E3,[[e*1.193,3.021,-7.617],[e*1.194,3.021,-6.144],[e*1.192,3.021,-5.765]],.009),a.path(e6,[[e*1.179,3.303,-7.179],[e*1.183,3.303,-5.869]],.011);for(let t of[-6.19,-6.083,-5.976])a.box(T3,e*1.218,.773,t,.097,.012,.045),a.box(T3,e*1.218,.556,t,.097,.012,.045)}let m=(t,n,r,i,a,o,s)=>{t.grid(n,1,1,(t,n)=>[e*(_(i+o*n)[0]+s),i+n*o,r+t*a+n*(d?.057:.148)],e>0)};if(m(a,T3,-7.73,1.94,1.378,1.046,.008),m(o,i6,-7.683,1.991,1.258,.939,.016),m(a,T3,-6.801,1.968,.046,.999,.025),m(a,e6,-7.667,1.958,1.241,.023,.024),m(o,t6,-7.642,1.954,1.187,.009,.027),!c){m(a,e6,-6.343,1.24,.058,.643,.009);for(let e of[1.356,1.766])m(o,n6,-6.339,e,.041,.046,.013)}if(u||(m(a,T3,-6.26,2.12,.407,.846,.012),m(o,i6,-6.21,2.167,.318,.747,.018)),a.path(E3,[[e*1.238,1.123,-6.291],[e*1.237,1.93,-6.291],[e*1.203,2.986,-6.147]],.008,4),a.box(T3,e*1.24,1.808,-6.501,.027,.063,.242),o.box(t6,e*1.257,1.823,-6.49,.018,.021,.206),u)a.path(T3,[[t,2.913,-7.729],[e*1.289,2.927,-7.742],[e*1.471,2.892,-7.756]],.047,c?4:7),a.box(E3,e*1.476,2.876,-7.733,.164,.112,.286,.07),o.box(t6,e*1.477,2.867,-7.588,.084,.057,.013),a.box(T3,e*1.477,2.87,-7.575,.043,.046,.023),S(e,s,r6,.878,1.047,3.138,.039,.885,1.051,.026),S(e,o,e6,.866,1.065,3.108,.084,.867,1.068,.016);else{for(let n of[2.148,2.77])a.path(E3,[[t,n,-7.699],[e*1.381,n,-7.855],[e*1.419,n-.058,-7.803]],.032);let n=[[2.008,.052],[2.043,.091],[2.136,.104],[2.653,.104],[2.77,.091],[2.8,.048]];a.grid(E3,c?8:14,n.length-1,(t,r,i,a)=>{let[o,s]=n[a],c=Math.PI*2*t;return[e*1.421+Math.cos(c)*s,o,-7.812+Math.sin(c)*s]},!0);for(let[t,r]of[n[0],n.at(-1)])a.add(new cu(r,c?8:14).rotateX(t>2.5?-Math.PI/2:Math.PI/2).translate(e*1.421,t,-7.812),E3);for(let[t,n]of[[.186,2.146],[.451,2.499]])o.box(5531510,e*1.424,n,-7.718,.152,t,.031);(d?i:a).grid(d?r6:e6,c?4:8,2,(t,n)=>{let r=(t-.5)*2.46;return[e*1.421+.112*Math.sin(r),2.203+.541*n,-7.812-.111*Math.cos(r)]},!0),d?(S(e,a,E3,.68,1.109,3.618,.17,.698,1.09,.043),S(e,s,r6,.747,1.053,3.678,.048,.76,1.053,.066),S(e,o,t6,.735,1.076,3.751,.023,.738,1.077,.058),m(a,E3,-7.495,3.374,.983,.098,.013),m(o,e6,-7.394,3.422,.794,.025,.02)):(S(e,a,T3,.681,1.109,3.055,.122,.704,1.101,.039),S(e,s,r6,.748,1.078,3.109,.035,.758,1.082,.054),i.path(0xcfd4d9,[[e*1.14,3.307,-7.401],[e*1.112,3.536,-6.616],[e*1.077,3.71,-5.9]],.031))}if(a.path(T3,[v(e*.117,1.986,.06),v(e*.524,2.039,.063),v(e*1.026,2.05,.061)],.013),a.path(E3,[v(e*.313,1.936,.041),v(e*.593,2.036,.068)],.012),!c){i.path(0xdce1df,[[e*1.201,3.045,-7.34],[e*1.202,3.046,-5.785]],.016);for(let e=0;e<4;e++)m(a,E3,-6.038,1.363+e*.102,.252,.047,.015)}}}var l6=1514273,u6=5529707,d6=0xadb9c2,f6=0xf5f6ef,p6=375005,m6=862037,h6=0xffbc08,g6=673081,_6=2367809,v6=0xd4f529,y6=0xf68022,b6=[-1,1],x6=[0xe6e8e7,0xb7c4c9,0xad3021,f6,_6,g6],S6=[m6,l6,f6,m6,v6,f6];function C6(e,t,n,r=0){let i=t+1;for(let a of[-1,1])for(let o=0;o<i;o++){let s=.23+1.97*o/i,c=1.48/i,l=a*(.14+r),u=a*s-(a<0?c:0);e.quad(S6[t],n(u,-.45),n(u+c,-.45),n(u+c+l,.45),n(u+l,.45))}}function w6(e,t,n,r,i,a,o,s,c=0){let l=t*n,u=i-a*.5,d=i+a*.5;e.quad(s,[l,r,u],[l,r,d],[l,r+o,d+c],[l,r+o,u+c],t>0)}function T6({variant:e,matte:t}){if(!e)return;let n=[0,h6,f6,p6,v6,y6][e],r=e===1?h6:x6[e];for(let i of b6)w6(t,i,1.243,1.674,-6.979,1.271,.21,r),C6(t,e,(e,t)=>[i*1.251,1.674+t*.147,-6.979-i*e*.192]),w6(t,i,1.245,1.515,-6.979,1.283,.062,n,-.048),w6(t,i,1.245,1.452,-6.934,1.281,.023,n,-.016)}function E6(e,t,n,r,i,a,o){e.quad(t,[n-a/2,r-o/2,i],[n+a/2,r-o/2,i],[n+a/2,r+o/2,i],[n-a/2,r+o/2,i])}function eb(e,t,n,r,i,a,o){e.add(new cu(a,o).translate(n,r,i),t)}function tb(e,t,n,r){if(e)for(let i of b6)E6(e,0xff252b,i*t,n,r,.114,.048)}function nb({matte:e,shiny:t,lights:n,compact:r},i,a,o,s){let c=i===2,l=i===4,u=c?3.79:l?3.855:3.942,d=c?7414809:l?_6:d6;e.box(d,0,u-.051,(8.096+s)*.5,2.528,.102,8.096-s),e.box(u6,0,(u+1.12)*.5,8.059,2.495,u-1.12,.096);let f=(t,n,r,i,a,o=8.135)=>E6(e,t,n,r,o,i,a);for(let n of b6){let o=n*.614;if(f(x6[i],o,(u+1.105)*.5,1.175,u-1.326,8.117),c)for(let e of[1.587,1.945,2.333,3.396])f(8463899,o,e,1.092,.154,8.122),f(0xbf4633,o,e+.033,1.05,.084,8.126);let s=c?h6:0xc71d25;f(s,n*1.155,(u+1.096)*.5,.047,u-1.449);for(let e of[1.225,u-.196])f(s,o,e,1.077,.042);f(0xcd1220,o,1.781,.583,.186),f(0xffb521,o,1.781,.487,.111,8.14),c||(f(i===4?v6:m6,o,2.386,1.071,.127),f(i===4?f6:p6,o,2.491,1.071,.033));for(let i of[.139,.987]){let o=i*n;f(u6,o,(1.154+u)*.5,.056,u-1.203,8.154),a?f(d6,o+.008,(1.154+u)*.5,.023,u-1.204,8.177):t.path(d6,[[o,1.147,8.171],[o,u-.067,8.171]],.022,r?5:9);let s=n*(i>.5?-1:1);if(f(l6,o+s*.093,1.422,.235,.093,8.186),f(d6,o+s*.115,1.435,.193,.038,8.198),!a)for(let n of[1.21,2.086,3.171,u-.165])e.box(u6,o,n,8.162,.097,.083,.061),r||t.box(d6,o,n,8.191,.046,.09,.024)}for(let e of[1.429,2.102,2.924,u-.334])if(f(u6,n*1.15,e,.198,.077,8.154),!a&&(t.box(d6,n*1.22,e,8.166,.066,.103,.071),f(d6,n*1.128,e,.161,.044,8.171),!r))for(let t of[1.08,1.151])f(l6,n*t,e,.014,.015,8.173);if(!a||c)for(let e of[1.201,u-.055])f(d,n*1.162,e,.137,.107,8.158),f(l6,n*1.159,e,.072,.052,8.165)}i===0?o(e,(e,t)=>[(e-3.92)*.355+Math.sign(e-3.92)*.143,2.785+t*.355,8.138],!0):C6(e,i,(e,t)=>[.296*e+Math.sign(e)*.166,2.897+.464*t,8.143]),tb(n,1.158,u-.054,8.192)}function rb({matte:e,shiny:t,compact:n},r){e.box(f6,0,2.51,-5.144,1.935,2.33,.492),e.box(m6,0,2.92,-5.344,1.763,.816,.108);for(let i of b6){w6(e,i,.996,1.42,-5.14,.383,2.261,m6);for(let t=0;t<6;t++)w6(e,i,1.006,2.702+t*.114,-5.142,.268,.035,d6);if(!r){let r=n?8:16;eb(e,l6,.441*i,2.924,-5.401,.337,r),eb(t,d6,.441*i,2.924,-5.408,.088,r);for(let t=0;t<7;t++){let n=t*2*Math.PI/7,r=(e,t)=>[i*.441+e*Math.sin(n+t),2.924+e*Math.cos(n+t),-5.406];e.quad(u6,r(.076,0),r(.316,.24),r(.31,.58),r(.072,.41))}}}}function ib({matte:e,shiny:t,compact:n,lights:r},i){let a=i?14:n?20:36,o=i?e:t,s=[[-5.252,.931],[-5.123,1.091],[-4.905,1.176],[7.512,1.176],[7.806,1.091],[7.944,.931]],c=(e,t,n)=>[t*Math.cos(e*2*Math.PI),2.453+t*Math.sin(e*2*Math.PI),n];o.grid(x6[1],a,s.length-1,(e,t,n,r)=>c(e,s[r][1],s[r][0]));for(let t of[-5.252,7.944])eb(e,x6[1],0,2.453,t,.931,a);for(let t of[-4.732,-2.841,5.441,7.369])e.grid(u6,Math.max(28,a),1,(e,n)=>c(e,1.211,t+.082*n)),e.box(u6,0,1.352,t,1.935,.404,.17);for(let t of b6){if(e.grid(h6,1,i?6:12,(e,n)=>{let r=1.193*(n-.5);return[t*Math.sqrt(1.195**2-r*r),2.453+r,-4.607+11.928*e]},t>0),C6({quad:(n,r,i,a,o)=>{let s=Math.abs(o[1]-r[1])>.35?4:1;e.grid(n,1,s,(e,n)=>{let s=W.lerp(r[1],o[1],n)*.888,c=e?W.lerp(i[0],a[0],n):W.lerp(r[0],o[0],n);return[t*Math.sqrt(1.213**2-s*s),2.453+s,1.365-t*c*1.52]})}},1,(e,t)=>[e,t],.104),e.box(u6,t*.292,3.813,1.141,.036,.043,11.749),!i)for(let n=0;n<6;n++)e.box(u6,t*.292,3.705,-4.541+n*2.293,.035,.238,.035);e.box(u6,t*1.062,1.295,7.997,.288,.221,.115)}e.box(d6,0,3.616,1.14,.656,.077,11.853);for(let t of[-3.634,-.277,3.152,6.12])e.box(u6,0,3.717,t,.44,.129,.505);E6(e,h6,0,2.509,7.97,1.699,.672),C6(e,1,(e,t)=>[e*.308-.075,2.503+t*.423,7.994]),e.quad(0xd71914,[-.195,1.897,7.953],[0,1.694,7.953],[.195,1.897,7.953],[0,2.096,7.953]);for(let t of[.808,1.111])e.box(u6,t,2.417,8.086,.034,2.547,.044);for(let t=0;t<10;t++)e.box(d6,.959,1.274+.257*t,8.09,.341,.033,.036);e.box(d6,.814,2.26,7.846,.045,.045,.469);for(let t of[.808,1.111])e.path(d6,[[t,3.674,8.092],[t,3.783,7.799],[.291,3.803,7.064]],.022,4);if(!i){for(let r of b6){for(let t of[-3.61,6.192])e.quad(0xd71914,[r*1.214,2.442,t-.246],[r*1.214,2.212,t],[r*1.214,2.442,t+.246],[r*1.214,2.672,t],r<0),e.box(u6,r*1.026,1.331,t,.173,.398,.129);t.path(d6,[[r*1.056,1.349,-4.211],[r*1.056,1.349,6.577]],.088,n?6:9);for(let t of[-4.33,6.493])e.box(l6,r*1.054,1.349,t,.204,.212,.133)}E6(e,l6,-.509,1.961,7.96,.367,.247),E6(e,y6,-.509,1.961,7.978,.335,.207),E6(e,l6,-.509,1.961,7.986,.335,.014)}tb(r,1.084,1.303,8.064)}function ab({matte:e,lights:t,compact:n},r){let i=r?6:n?8:13;for(let t=0;t<5;t++){let n=[4,3,4,3,2][t];for(let a=0;a<n;a++){let o=(a-(n-1)*.5)*.542,s=1.41+t*.451,c=12.593+.372*Math.sin(a*3+t*7),l=.264+.005*Math.sin(a+t),u=1.311+c*.5;e.add(new lu(l,l,c,i,1,!0).rotateX(Math.PI/2).translate(o,s,1.311),[6960924,8670247,9721903,5845275][(a+t)%4]),eb(e,0xd0985d,o,s,u,l,i),eb(e,0xc0874d,o,s,2.622-u,l,i),r||(eb(e,0xb47c41,o,s,u+.01,l*.72,i),eb(e,0xd8a166,o,s,u+.021,l*.61,i))}}for(let t of b6){for(let n of[-4.675,-1.426,1.84,4.817,7.432])e.box(y6,t*1.139,2.337,n,.131,2.475,.147),w6(e,t,1.212,1.163,n,.078,2.294,9977880);e.box(g6,t*1.216,1.763,1.325,.055,1.035,9.164),C6(e,5,(e,n)=>[t*1.262,1.766+.717*n,1.322-t*e*1.426]),w6(e,t,1.259,1.289,1.325,9.074,.039,y6);for(let n of[-3.47,2.381,6.431])e.grid(h6,1,3,(e,r,i,a)=>[t*[1.112,1.112,.537,0][a],[1.207,2.67,3.494,3.503][a],n+.114*e],t>0)}e.box(g6,0,1.684,8.01,2.421,1.036,.123),C6(e,5,(e,t)=>[e*.449,1.692+t*.585,8.098]);for(let t of[1.254,2.084])E6(e,y6,0,t,8.102,2.388,.057);tb(t,1.111,2.086,8.118)}function ob(e,t,n,r=!1,i=!1){if(i)return function(e,t){if(e.box(l6,0,.91,1.336,2.476,.492,13.414),t===1){e.add(new lu(1.165,1.165,12.888,10).rotateX(Math.PI/2).translate(0,2.43,1.33),x6[1]);for(let t of b6)w6(e,t,1.168,2.12,1.33,12.48,.634,h6);E6(e,h6,0,2.43,7.799,1.97,.62),e.box(u6,0,3.664,1.26,.625,.166,11.38)}else if(t===5){e.box(7684900,0,2.183,1.29,2.279,2.03,12.844),e.box(9194533,0,3.425,1.29,1.523,.548,12.819);for(let t of b6){for(let n of[-4.7,-1.34,2,5.25,7.38])w6(e,t,1.17,1.124,n,.137,2.38,y6);w6(e,t,1.213,1.279,1.29,9.45,.788,g6)}for(let t=0;t<8;t++)eb(e,0xd39853,(t%4-1.5)*.51,t>3?2.978:2.477,7.731,.236,5);E6(e,g6,0,1.693,8.094,2.449,.893)}else{let n=t===2?-4.105:-5.344,r=(8.081+n)*.5,i=t===2?3.79:t===4?3.855:3.942;e.box(x6[t],0,(i+1.141)*.5,r,2.476,i-1.141,8.081-n),e.box(u6,0,i-.051,r,2.53,.102,8.081-n);let a=[m6,h6,f6,p6,v6][t];for(let t of b6)w6(e,t,1.252,1.413,r,8.034-n,.257,a),E6(e,u6,t*.968,(i+1.146)*.5,8.104,.071,i-1.146),E6(e,a,t*.579,2.935,8.124,.714,.299);E6(e,l6,0,(i+1.146)*.5,8.1,.059,i-1.146)}E6(e,l6,0,.821,8.104,2.412,.228),E6(e,d6,0,.422,8.081,2.405,.137)}(e.matte,t);r&&function(e){e.box(3752263,0,1.055,1.362,2.531,.191,13.484),e.box(l6,0,.828,7.978,2.456,.312,.202),e.box(d6,0,.409,8.014,2.423,.159,.138),E6(e,f6,0,.816,8.104,.518,.117);for(let t of b6){for(let n of[.51,.776])e.box(d6,t*1.163,n,.661,.073,.116,5.571);for(let n of[-1.905,.379,3.126])w6(e,t,1.108,.464,n,.084,.543,l6);e.box(l6,t*1.019,.471,7.217,.46,.66,.077),E6(e,l6,t*.928,.825,8.12,.611,.241),E6(e,7342101,t*.928,.829,8.136,.563,.176),E6(e,0xd91b24,t*.789,.411,8.094,.45,.041),e.box(l6,t*.797,.599,8.007,.122,.457,.142),e.quad(0xd71123,[t*.47-.11,.905,8.107],[t*.47,.731,8.107],[t*.47+.11,.905,8.107],[t*.47,.916,8.107])}}(e.matte),t===1?ib(e,r):t===5?ab(e,r):function(e,t,n,r){let{matte:i,compact:a}=e,o=t===2,s=t===3,c=t===4,l=o?-4.105:s?-4.89:-5.344,u=o?3.786:c?3.851:3.936,d=(l+8.064)*.5,f=8.064-l;i.box(x6[t],0,(u+1.141)*.5,d,o||c?2.36:2.469,u-1.141,f),s&&rb(e,n);for(let e of b6){let p=(t,n,r,a=1.248)=>w6(i,e,a,n,d,f,r,t);p(o?8202271:u6,1.147,.099,1.249),p(o?h6:0xffbd36,1.208,.037,1.256),p(o?7349529:d6,u-.155,.113,1.248);for(let t of[l,8.029]){i.box(o?7741977:d6,e*1.216,(u+1.14)*.5,t,.093,u-1.13,.098);for(let n of[1.199,u-.067])w6(i,e,1.266,n-.05,t,.1,.091,o?h6:u6)}if(o){let r=n?24:a?35:47;i.grid(0xad3021,4*r,1,(t,n,r)=>[e*([0,3].includes(r%4)?1.211:1.248),1.243+(u-1.388)*n,l+f*t],e>0),C6(i,t,(t,n)=>[e*1.263,2.483+1.164*n,d-e*t*1.586]);for(let t of[l+.272,7.764])if(w6(i,e,1.264,1.396,t,.107,2.071,7742490),!n)for(let n=0;n<8;n++)w6(i,e,1.269,2.151+n*.135,t,.073,.086,f6);if(w6(i,e,1.264,3.368,d,2.757,.087,h6),!n){for(let t=0;t<9;t++)w6(i,e,1.267,1.492,d+e*(3.46+.102*t),.065,.149,f6);for(let t=0;t<4;t++)w6(i,e,1.269,3.373,d-e*(4.56+.115*t),.051,.193,l6,.097)}}else if(c){let r=n?18:a?24:36;i.grid(_6,r*3,n?1:a?2:4,(t,n,r)=>{let i=.026*Math.sin(Math.PI*n),a=.023*Math.sin(r*2.08+n*1.22);return[e*(1.203+i+a),1.25+(u-1.375)*n,l+f*t]},e>0);for(let t=0;t<21;t++){let r=l+.209+t*(f-.418)/20;w6(i,e,1.266,1.17,r,.066,.497,l6),w6(i,e,1.271,1.373,r,.092,.088,d6),!n&&!a&&(i.box(u6,e*1.255,1.621,r,.052,.054,.106),w6(i,e,1.278,1.393,r,.05,.037,l6))}C6(i,t,(t,n)=>[e*1.269,2.744+1.153*n,d-e*1.698*t],.217);for(let t=0;t<3;t++)for(let n of b6)w6(i,e,1.261,2.139,d+n*(4.658+t*.458),.277,1.179,t===0?f6:v6,-e*.568);p(v6,1.764,.082,1.261)}else if(s){p(m6,1.259,.284),p(p6,1.564,.092);for(let t=0;t<14;t++){let n=l+t*f/14,r=f/14,a=1.761+.358*(.5+.5*Math.sin(t*2.7));i.quad(t%2?7593468:0x9de6fb,[e*1.242,1.615,n],[e*1.242,1.615,n+r],[e*1.242,a-.097,n+r*.632],[e*1.242,a,n+r*.426],e>0)}C6(i,t,(t,n)=>[e*1.256,2.819+1.139*n,d-e*(1.317*t+1.033)],.083);for(let t=0;t<6;t++){let n=Math.PI*t/3,r=(t,r)=>[e*1.258,2.752+t*Math.sin(n)+r*Math.cos(n),d+e*(4.069+t*Math.cos(n)-r*Math.sin(n))];i.quad(p6,r(0,-.076),r(.932,-.076),r(.932,.076),r(0,.076));for(let e of b6)i.quad(p6,r(.418,0),r(.598,0),r(.813,e*.272),r(.694,e*.32))}for(let t=0;t<8;t++)w6(i,e,1.249,2.438+.131*t,l+.384,.404,.048,u6)}else i.quad(m6,[e*1.247,1.319,-5.329],[e*1.247,1.319,7.964],[e*1.247,1.512,7.964],[e*1.247,1.784,-5.329],e>0),p(363946,1.816,.062),r(i,(t,n)=>[e*1.251,2.472+n*.916,1.329-e*(t-3.065)*.916])}nb(e,t,n,r,l)}(e,t,r,n)}var sb=725012,cb=2304044,lb=3752263,ub=6976380,db=0xb3bdc6,fb=0xe6e8e7,pb=1192010,mb=363946,hb=0xff2427,gb=[-1,1],_b=[-6.963,-3.584,4.197,5.406,6.615];function vb(e,t,n=!1){let r=(n,r,i,a,o,s=0)=>e.quad(n,t(r,i),t(r+a,i),t(r+a+s,i+o),t(r+s,i+o),o<0);if(!n)for(let[e,t]of[[0,pb],[.53,mb]])r(t,e,0,.39,.5,.46),r(t,e+.46,.5,.39,.5,-.46);for(let e of[1.72,4.11])r(pb,e,.53,1.78,.41,.224),r(mb,e+.22,.06,1.78,.354,-.22);n||r(pb,0,-.17,6.13,.052)}function yb(e,{plate:t,rearSignal:n}){let{compact:r,matte:i,shiny:a,lights:o}=e;i.box(cb,0,.833,7.971,2.445,.332,.192),i.box(db,0,.412,8.014,2.422,.144,.139),a.box(ub,0,.363,8.087,2.41,.03,.017);let s=(e,t,n,r,i,a,o)=>e.quad(t,[n-a/2,r-o/2,i],[n+a/2,r-o/2,i],[n+a/2,r+o/2,i],[n-a/2,r+o/2,i]);for(let e of gb){for(let t of[.367,.469])s(a,ub,e*1.117,t,8.091,.074,.014);if(!r){for(let t of[.772,.82])s(i,cb,t*e,.585,8.085,.034,.039),s(a,db,t*e,.585,8.088,.015,.017);for(let t=0;t<13;t++)s(a,ub,e*(.205+.063*t),1.13,8.127,.019,.016)}i.box(lb,e*.797,.599,8.007,.122,.457,.142),i.box(sb,e*1.137,1.052,8.132,.203,.162,.148),s(i,0xe63929,e*.786,.42,8.091,.452,.042),s(i,lb,e*1.174,.417,8.094,.063,.133);for(let t=0;t<4;t++)s(a,fb,e*(.26+.066*t),.422,8.092,.043,.021);if(!r){i.box(sb,e*.662,.643,8.076,.121,.064,.125),s(i,fb,e*.662,.647,8.142,.092,.032);for(let t=0;t<3;t++)s(i,1382428,e*(.738+t*.081),.424,8.093,.009,.05)}i.box(sb,e*.928,.825,8.093,.611,.241,.077),a.box(7342101,e*.928,.829,8.135,.569,.176,.032);for(let t=0;t<5;t++){let n=e*(.775+t*.089);s(o,hb,n,.813,8.157,.068,.071),s(o,0xff6d45,n,.856,8.159,.062,.016)}s(o,0xfff0cc,e*.693,.816,8.158,.048,.095),s(o,hb,e*.939,.893,8.157,.495,.019);let t=e*.47;for(let[e,n,r]of[[.119,8.113,db],[.108,8.117,0xca111f],[.081,8.121,0xec2223]])i.quad(r,[t-e,.837+e*.65,n],[t,.837-e,n],[t+e,.837+e*.65,n],[t,.837+e*.675,n])}if(e.variant!==1&&e.variant!==5){for(let[e,t]of[127,111].entries()){let n=-.717+e*.255,a=r?12:24;i.add(new cu(.107,a).translate(n,2.16,8.132),0xb41720),i.add(new cu(.087,a).translate(n,2.16,8.136),0xfafaf5);for(let e of[-1,1]){let r=e<0?t:63;for(let t=0;t<7;t++)if(r&1<<t){let r=[0,1,1,0,-1,-1,0][t],a=[2,1,-1,-2,-1,1,0][t];s(i,sb,n+e*.031+.021*r,2.16+.022*a,8.14,r?.012:.049,r?.046:.012)}}}s(i,pb,.598,2.16,8.132,.393,.197),s(i,fb,.598,2.16,8.135,.362,.165);for(let e=0;e<5;e++)s(i,lb,.577,2.111+e*.022,8.138,.284,.009);s(i,mb,.598,2.219,8.138,.328,.016)}t(e,.816,8.108),n(e,.989,.819,8.183)}function bb(e,t=0,n=!1){ob({matte:e,shiny:e,compact:!0},t,vb,!0,n)}var{lerp:xb}=W,Sb=Math.PI*2,Cb=[-1,1],wb=526862,Tb=1645857,Eb=3423042,e8=0xc8d1d8,t8=9344671,n8=1320243,r8=0xf5f2e7,i8=5375768,a8={hatch:{w:.92,l:2.14,h:1.445,axles:[-1.301,1.304],r:.329,sill:.162,nose:.832,belt:.963,deck:1.012,lamp:.704,tail:.819,wind:-1.169,pillar:-.397,aft:1.406,back:1.989,rw:.671},coupe:{w:.955,l:2.345,h:1.318,axles:[-1.376,1.296],r:.342,sill:.171,nose:.854,belt:.903,deck:.936,lamp:.666,tail:.774,wind:-.87,pillar:-.138,aft:.566,back:1.931,rw:.614},mini:{w:.88,l:2.05,h:1.547,axles:[-1.288,1.286],r:.307,sill:.187,nose:.936,belt:1.007,deck:1.018,lamp:.75,tail:.791,wind:-1.096,pillar:-.545,aft:1.531,back:1.91,rw:.692}};function o8(e,t,n,r){let{style:i,compact:a,paint:o,matte:s,shiny:c,lights:l}=e,{w:u,l:d,h:f,axles:p,r:m,sill:h,nose:g,belt:_,deck:v,lamp:y,tail:b,wind:x,pillar:S,aft:C,back:w,rw:T}=a8[i],E=i===`coupe`,D=i===`mini`,O=i===`hatch`,k=n?3:a?6:12,A=D?wb:E?e8:Eb,j=D?c:o,M=D?r8:r,N=D?.224:E?.163:.176;function P(e,t,n){let r=n-h,i=h+(E?.227:D?.194:.158),a=e===1?v:g,o=.075*Math.max(0,1-r/.137)**2,s=(E?.042:.066)*Math.max(0,1-(a-n)/.118)**2,c=.024*Math.max(0,1-Math.abs(n-i)/.117);return N*(Math.abs(t)/u)**5+.028*(t/u)**2+o+s-c}let F=(e,t,n,r=0)=>[t,n,e*(d-P(e,t,n)+r)],I=e=>e<x?xb(g,_,((e+d)/(d+x))**.7):e>w?xb(v+.024,v,(e-w)/(d-w)):xb(_,v+.024,(e-x)/(w-x)),L=m+.03,R=e=>{let t=Math.min(1,Math.abs(e-(e<0?p[0]:p[1]))/.741);return u*(1-(E?.055:.032)*t*t-.038*Math.max(0,1-(d-Math.abs(e))/.233))},ee=[-d,.208-d];for(let e of p){ee.push(e-L-.022);let t=n?4:a?10:16;for(let n=0;n<=t;n++)ee.push(e+L*Math.sin(Math.PI*(n/t-.5)));ee.push(e+L+.022)}ee.push(0,x,w,d-.21,d);let te=[...new Set(ee)].sort((e,t)=>e-t),z=n?[[.92,0],[1,.74],[.867,.969],[0,1]]:[[.906,0],[.967,.067],[.983,.162],[.965,.298],[.992,.68],[1,.746],[.994,.787],[.957,.897],[.878,.975],[.572,.996],[0,1]];function B(e,t,n){let r=R(e),i=I(e),[a,o]=z[t],s=Math.abs(e-(e<0?p[0]:p[1])),c=s<=L+1e-5,l=c?m+Math.sqrt(Math.max(0,L*L-s*s)):h,u=n*(c?xb(r+.004,r*a,o**1.3):r*a),f=Math.max(xb(h,i,o),xb(l,i,o*o*o)),g=Math.max(0,1-(d-Math.abs(e))/.521);return[u,f,e-Math.sign(e)*P(Math.sign(e),u,f)*g*g]}let ne=z.length-1;for(let e of Cb){let t=o.colors.length;o.grid(r,te.length-1,ne,(t,n,r,i)=>B(te[r],i,e),e>0);let i=n?[.36,1.07,1,1]:[.22,.41,.69,.66,.98,1.15,.98,.91,.98,1,1];for(let e=0;e<=ne;e++)for(let n=0;n<te.length*3;n++)o.colors[t+e*te.length*3+n]*=i[e]}for(let e of Cb)o.grid(r,k*2,ne,(t,n,r,i)=>{let[a,o]=B(d*e,i,1);return F(e,(2*t-1)*a,o)},e<0);n||s.box(wb,0,h+.019,0,u*1.678,.047,2*d-.726);for(let e of Cb){for(let t of p){let i=n?5:a?9:18,c=(n,r)=>{let i=(n-.5)*Math.PI,a=L+(O?.019:D?.036:.014)*r;return[e*(R(t+a*Math.sin(i))+.012),m+a*Math.cos(i),t+a*Math.sin(i)]};n||(D?s:o).grid(D?Eb:r,i,1,c,e<0),s.grid(wb,i,1,(t,n)=>{let[r,i,a]=c(t,0);return[r-e*.013,xb(i,h,n),a]},e>0)}let t=p[0]+L,i=p[1]-L,l=(n,r,a)=>{let o=xb(t,i,n);return[e*(R(o)*.992+a),r,o]};s.grid(O?Eb:Tb,n?3:8,1,(e,t)=>l(e,h-.003+.092*t,.001),e>0),n||c.grid(E?e8:O?0x9b1920:t8,8,1,(e,t)=>l(e,h+.062+.017*t,.009),e>0)}let re=[[x,.83*u,_-.035],[xb(x,S,.44),.798*u,xb(_,f,.435)],[S,T,f-.084],[S+.149,T-.012,f-.047],[xb(S,C,.47),T-.009,f-.032],[C-.134,T-.007,f-.047],[C,T,f-.075],[xb(C,w,.46),xb(T,.789*u,.46),xb(f-.071,v+.023,.415)],[w-.04,.803*u,v-.012]];function ie(e){let t=Math.min(7,Math.floor(e));return re[t].map((n,r)=>xb(n,re[t+1][r],e-t))}function V(e,t,n=0){let[r,i,a]=ie(t),o=1-e*e;return[e*i,a+.032*o+n,r+.047*o*(t<2?-1:+(t>6))]}function ae(e,t,n,r=0){let[i,a,o]=ie(t);return[e*(xb(R(i)*.926,a,n*(.69+.31*n))+r),xb(I(i)-.037,o,n),i]}let oe=n?4:a?8:14;for(let[e,t]of[[0,2],[6,8]])if(c.grid(n8,oe,2,(n,r)=>V(2*n-1,xb(e,t,r)),!0),!n){let t=e===0?1.94:6.035;s.grid(wb,oe,1,(e,n)=>V(2*e-1,t+.041*n,.003),!0)}j.grid(M,oe,4,(e,t)=>V(e*2-1,2+4*t),!0);for(let e of Cb){let t=(t,n,r)=>ae(e,t,n,r),i=(r,i,a,o,s,c,l,u)=>{r.grid(i,u,n?1:3,(e,n)=>t(xb(a,o,e),xb(s,c,n),l),e>0)};i(c,n8,0,7,0,.931,0,7),i(j,M,0,7,.931,1,0,7),i(D?c:o,D?wb:r,7,8,0,1,0,1);let l=D?[3.87,5.55]:E?[5.06]:[3.77,5.63];for(let e of l){let t=e<4?.092:.059;i(s,wb,e-t,e+t,0,.94,.009,1)}let d=(e,n)=>Array.from({length:8},(r,i)=>t(i,e,n));if(!n){c.path(A,d(.918,.008),E?.015:.011,a?3:5),c.path(D?e8:A,d(.047,.01),D?.017:.011,a?3:5);let t=[.028,.476,1,1.56,2].map(t=>V(e,t,.003));(D?s:o).path(D?wb:r,t,.024,a?4:6),a||s.path(wb,[6,7,8].map(t=>V(e*.982,t,.002)),.012,4);let n=E?[-.777,.694]:[x+.267,.136,.871];for(let t of n){let n=[1,2,3,4,5,6,7,8].map(n=>{let[r,i]=B(t,n,e);return[r+e*.008,i,t-.033*(1-z[n][1])]});s.path(2632496,n,.0042,3)}for(let t of E?[.503]:[-.011,.699]){let n=e*R(t),r=I(t)-.142;s.box(Tb,n*.994,r,t,.022,.038,.184),c.box(O?Eb:e8,n*1.009,r+.002,t,.017,.024,.169)}}let f=x+.284,p=D?c:o,m=D?r8:r;if(n){let t=[e*(u-.065),_+.048,f],n=[e*(u+.144),_+.041,f],r=[e*(u+.143),_+.137,f-.04],i=[e*(u-.062),_+.15,f-.04];p.quad(m,t,n,r,i),s.quad(wb,n,[e*(u+.116),_+.047,f+.12],[e*(u+.136),_+.129,f+.077],r)}else s.rod(wb,ae(e,.725,.262),[e*(u+.034),_+.065,f],.024,4),s.oval(wb,e*(u+.046),_+.079,f,.123,.068,.094),p.oval(m,e*(u+.046),_+.097,f-.014,.126,.062,.086),c.oval(t8,e*(u+.046),_+.079,f+.059,.102,.049,.037)}if(D){let e=(e,t,n)=>{let[r,i,a]=V(e,t);return[r*1.052,i+n,a+.028*(t-4)]};j.grid(r8,oe,4,(t,n)=>e(2*t-1,2+4*n,.02),!0);for(let t of Cb)s.grid(Tb,4,1,(n,r)=>e(t,2+4*n,-.025+.045*r),t>0),c.grid(r8,oe,1,(n,r)=>e(n*2-1,4+t*2,-.019+.039*r),t<0)}else if(O){c.box(wb,0,f-.039,C+.132,1.41,.054,.284,-.056);for(let e of Cb)s.box(wb,e*.608,f-.094,C+.063,.078,.115,.234,.13);n||l.box(0xff2034,0,f-.048,C+.277,.47,.018,.012)}if(!n){if(!a)for(let e=1;e<10;e++){let t=6+e*.189;s.grid(6117457,oe,1,(e,n)=>V(1.86*e-.93,t+.012*n,.005),!0)}E||(s.path(wb,[V(-.042,7.98,.024),V(.59,7.75,.026)],.014,4),s.path(wb,[.206,.541,.876].map(e=>V(e,7.75,.027)),.011,4))}if(!n){for(let e of Cb){let t=e*(E?.414:.543),n=te.filter(e=>e<=x).map(n=>{let r=z.length-2,i=B(n,r,e),a=B(n,r-1,e),o=(t-i[0])/(a[0]-i[0]);return[t,xb(i[1],a[1],o)+.002,xb(i[2],a[2],o)]});if(a||s.path(Eb,n,.0039,3),!E){let t=D?.489:.582,n=[[t+.011,v-.032],[t,b+.025],[t-.025,b-.117],[t-.056,D?.403:.469],[t-.116,D?.381:.448],[0,D?.381:.448]];s.path(Tb,n.map(([t,n])=>F(1,e*t,n,.009)),.005,3)}}E&&o.grid(r,a?8:16,5,(e,t)=>{let n=e*2-1,r=xb(-d+.262,x-.059,t),i=.063*Math.sin(Math.PI*t)*(1-n*n)**2;return[.398*n,I(r)-.011+i,r]},!0)}function se(e,t,r,i,a,o,s,c,l=0){let u=Math.max(1,Math.ceil(Math.abs(a-i)*k*.89)),d=n?1:Math.max(1,Math.ceil(s/.068));e.grid(t,u,d,(e,t)=>F(r,xb(i,a,e),o+l*e+s*t,c),r*(a-i)<0)}let ce=(e,t,n,r,i,a,o)=>se(e,t,n,-r,r,i,a,o);function le(e,t,r,i,o,s,c,u,d,f=0){let p=n?6:e===l?a?9:12:a?12:24,m=(e,t)=>{let n=xb(u,1,t);return F(r,i+s*n*Math.cos(e*Sb),o+c*n*Math.sin(e*Sb),d+f*(1-t))};if(u>0)e.grid(t,p,1,m,r>0);else{let n=e.positions.length/3,i=new q(t);e.positions.push(...m(0,0)),e.colors.push(i.r,i.g,i.b);for(let t=0;t<p;t++){e.positions.push(...m(t/p,1)),e.colors.push(i.r,i.g,i.b);let a=n+t+1,o=n+(t+1)%p+1;r>0?e.indices.push(n,a,o):e.indices.push(n,o,a)}}}let ue=D?.489:E?.512:.587,de=D?.463:E?.411:.43;if(ce(s,wb,1,.789*u,h+.022,.159,.022),ce(c,E?e8:Eb,1,.796*u,h+.181,E?.048:.022,.03),E){if(ce(c,e8,-1,.888*u,.51,.057,.032),ce(s,Tb,-1,.877*u,.518,.019,.037),ce(s,wb,-1,.806*u,.571,.214,.015),ce(c,e8,-1,.813*u,.785,.016,.023),ce(c,wb,1,.832*u,b-.122,.252,.017),ce(c,e8,1,.832*u,b+.127,.02,.021),!n)for(let e=0;e<5;e++)ce(s,5462368,-1,.392,.588+e*.037,.009,.021)}else if(D){if(ce(s,Tb,-1,.771*u,.271,.102,.018),ce(c,e8,-1,.517,.389,.325,.013),ce(c,wb,-1,.496,.408,.285,.019),!n)for(let e=0;e<4;e++)ce(c,t8,-1,.479,.532+e*.042,.012,.024);ce(c,e8,1,.349,ue+.077,.021,.026)}else if(ce(s,Tb,-1,.759,.255,.279,.016),ce(c,wb,-1,.796,y-.069,.147,.014),ce(c,0xb2192a,-1,.785,y-.054,.019,.023),ce(c,wb,1,.788,b-.066,.133,.012),ce(c,Eb,1,.329,ue+.073,.023,.023),!n){l.box(0xfb162a,0,b+.024,d+.029,.651,.014,.011);for(let e=0;e<4;e++)ce(s,Eb,-1,.728,.289+.061*e,.012,.022);for(let e=-2;e<=2;e++)s.box(wb,e*.167,.244,d-.024,.019,.13,.194,-.19)}for(let r of Cb){let i=(e,t,n,i,a,o,s,c,l=0)=>se(e,t,n,r*i,r*a,o,s,c,l);if(E){for(let e of[.481,.688])le(c,e8,-1,r*e,y,.102,.102,0,.03,.004),le(c,t8,-1,r*e,y,.085,.085,0,.039,.011),le(c,e8,1,r*e,b,.101,.101,0,.025,.004),le(c,i8,1,r*e,b,.088,.088,0,.032,.002),n||(le(l,0xffefd4,-1,r*e,y,.074,.074,0,.052),le(l,0xff3d26,1,r*e,b,.077,.077,.649,.041),le(l,0xc81118,1,r*e,b,.042,.042,0,.041));if(!n){i(c,0xd58427,-1,.557,.719,.412,.052,.019);for(let e=0;e<3;e++){let t=-.925+e*.046;s.box(Tb,r*R(t)*.993,.713,t,.016,.099,.022,-.221)}}}else if(D){let e=r*.631;if(le(c,e8,-1,e,y,.133,.149,0,.022,.005),le(c,n8,-1,e,y,.116,.131,0,.031,.012),le(c,wb,1,r*.642,b,.113,.171,0,.02,.003),le(c,i8,1,r*.642,b,.096,.156,0,.029,.003),!n){le(l,0xfffaeb,-1,e,y,.101,.114,.844,.046),le(l,0xffefd5,-1,e,y,.061,.053,0,.053),le(l,0xff263a,1,r*.642,b,.084,.144,.802,.041);for(let e=-1;e<=1;e++)i(l,e?0xf12d2e:0xd89073,1,.591,.693,b-.01+e*.04,.019,.045)}}else if(i(c,2636106,-1,.372,.789,y-.072,.137,.025,.038),i(c,i8,1,.322,.806,b-.081,.138,.022,.044),i(c,wb,-1,.503,.787,.29,.238,.024,.021),!n){i(l,0xe7fbff,-1,.38,.771,y+.018,.025,.04,.031),i(l,0xf2faff,-1,.467,.622,y-.028,.045,.041,.013),i(l,0xff2944,1,.319,.791,b+.012,.023,.037,.036),i(l,0xff303c,1,.428,.792,b-.046,.015,.037,.026);for(let e=0;e<4;e++){let t=.534+.055*e;i(l,0xf01b22,1,t,t+.033,b-.02+.008*e,.033,.036,.006)}for(let e of Cb)i(c,0xbc1327,e,.493,.702,h+.261,.026,.043,.012)}let o=D?.539:.587;if(!n&&(!D||r<0)){let e=r*o,t=a?9:16,n=(t,n,r)=>[e+.086*n*Math.cos(t*Sb),h+.111+.054*n*Math.sin(t*Sb),d+r];c.grid(t8,t,1,(e,t)=>n(e,1,xb(-.118,.028,t))),c.grid(e8,t,1,(e,t)=>n(e,1-.184*t,.028)),s.grid(wb,t,1,(e,t)=>n(e,.817*(1-t),.027-.011*t))}let u=r>0?ue:de;if(n)for(let[e,t,n,i]of[[wb,.286,.068,.04],[r8,.264,.051,.047],[Eb,.163,.017,.05]]){let a=r*(d+i);s.quad(e,[-t,u-n,a],[t,u-n,a],[t,u+n,a],[-t,u+n,a],r<0)}else{t.plate(e,u,r*(d+.04)),t.headlightGlow(l,.606*r,y,-d-.061,D?.685:.805);let n=r>0?D?.732:E?b:b-.008:D?.818:y;le(c,e8,r,0,n,.051,.041,0,.036),le(c,wb,r,0,n,.038,.03,0,.041),ce(c,e8,r,.028,n-.006,.012,.044)}}if(n)for(let e of p)for(let t of Cb){let n=(n,r,i)=>[t*(u+i),m*(1+r*Math.cos(Sb*n)),e+m*r*Math.sin(Sb*n)];s.grid(Tb,9,1,(e,t)=>n(e,1,.013-.201*t)),s.grid(wb,9,1,(e,t)=>n(e,t,.013)),c.grid(t8,8,1,(e,t)=>n(e,t*.652,.017));for(let e=0;e<5;e++){let t=e/5;c.quad(Eb,n(t-.044,.132,.02),n(t-.049,.566,.02),n(t+.049,.566,.02),n(t+.044,.132,.02))}}else{t.rearSignal(e,D?.604:.579,b,d+.034);for(let n of p)t.wheelPair(e,n,u+.014,m,D?.187:.223)}}var{lerp:s8,smoothstep:c8}=W,l8=[-1,1],u8=Math.PI*2,d8=724240,f8=2171687,p8=3158839,m8=9607068,h8=0xd6d9d4,g8=0xffffff,_8=0xfff0d7,v8=6360603,y8=0xff1a29,b8=0xffedc4,x8={pickup:{w:.968,radius:.399,axle:1.54,nose:2.46,tail:2.46,corner:.161,belt:1.17,hood:1.061,roof:1.84,inset:.116,front:-1.13,back:.89,a:-.532,d:.686},offroad:{w:.95,radius:.403,axle:1.39,nose:2.22,tail:2.17,corner:.112,belt:1.194,hood:1.102,roof:1.96,inset:.073,front:-1.13,back:2.058,a:-.819,d:1.984},bus:{w:.931,radius:.335,axle:1.53,nose:2.37,tail:2.37,corner:.201,belt:1.061,hood:1.061,roof:2,inset:.077,front:-2.169,back:2.169,a:-1.939,d:2.039}};function S8(e,t,n,r){let{style:i,paint:a,matte:o,shiny:s,lights:c,compact:l}=e,{w:u,radius:d,axle:f,nose:p,tail:m,corner:h,belt:g,hood:_,roof:v,inset:y,front:b,back:x,a:S,d:C}=x8[i],w=i===`bus`,T=i===`pickup`,E=i===`offroad`,D=(e,t,n)=>r?n:l?t:e,O=e=>new q(n).multiplyScalar(e),k=w?o:a,A=w?_8:n,j=-p+h,M=m-h,N=E?10:w?3:6,P=w?.204:.253,F=u-(E?.056:.048),I=e=>s8(_,g,c8(e,j,b)),L=(e,t)=>u-.02-.069*(1-c8(e,P,P+.154))-(u-F-.02)*c8(e,t-.13,t)+.008*Math.exp(-((e/t-.835)**2)*330),R=D(16,10,6),ee=d+(w?.029:.045),te=(e,t,n,r,i=5)=>e.path(t,n,r,l?Math.min(i,4):i),z=(e,t,n,r,i,a)=>te(e,t,Array.from({length:n+1},(e,t)=>r(t/n)),i,a),B=(e,t,n,r=0)=>{let i=e<0?_:g,a=(e<0?p:m)-h*Math.abs(t)**N;return[L(n,i)*t,n,e*(a+r)]},ne=(e,t,n,r=0)=>[e*(L(n,I(t))+r),n,t],re=(e,t,n,r=0)=>[e*(F-y*n*(.82+.18*n)+r),s8(g,v,n),t],ie=(e,t,n,r=0)=>{let i=e<0?s8(b,S,n):s8(x,C,n),a=w?.134:E?.038:T&&e>0?.033:.096;return[t*(F-y*n*(.82+.18*n)),s8(g,v,n)+.024*(1-t*t),i+e*(a*(1-t*t)+r)]},V=(e,t,n,r,i,a,o,s=.014,c=D(8,5,2))=>{let l=(e,t)=>typeof e==`function`?e(t):e;e.grid(t,c,1,(e,t)=>B(n,s8(r,i,e),s8(l(a,e),l(o,e),t),s),r>i!=n<0)};function ae(e,t,n,i,a,o,s,l,u,d,f){let p=n<0?j:M;e.grid(t,r?1:e===c?2:3,r||e===c?1:3,(e,t)=>{let r=B(n,i*a,s8(o,s,t),d),c=ne(i,p,s8(l,u,t),f),m=.012*Math.sin(e*Math.PI);return[s8(r[0],c[0],e)+i*m,s8(r[1],c[1],e),s8(r[2],c[2],e)+n*m]},n!==i)}let oe=(e,t,n,r,i,a,o,s=.013,c=1)=>e.grid(t,c,1,(e,t)=>ne(n,s8(r,i,e),s8(a,o,t),s),n>0),se=(e,t,n,r,i,a,o)=>e.quad(t,[n-a*.5,r-o*.5,i],[n+a*.5,r-o*.5,i],[n+a*.5,r+o*.5,i],[n-a*.5,r+o*.5,i],i<0),ce=(e,t,n,r,i,a,o,s=D(24,14,9),c=0)=>{e.grid(t,s,1,(e,t)=>{let s=s8(a,o,t),l=u8*e;return[n+s*Math.cos(l),r+s*Math.sin(l),i+c*t]},i>0)},le=(e,t,n,r,i,a,o=D(24,14,9))=>{let s=new cu(a,o);i<0&&s.rotateY(Math.PI),e.add(s.translate(n,r,i),t)};function ue(n,i,a=0){let s=Math.sign(i);if(r){se(o,d8,a,n,i,.56,.14),se(o,0xf5f2e7,a,n,i+s*.008,.518,.104),se(o,1131155,a-.226*s,n,i+s*.012,.047,.104);for(let e=0;e<5;e++)se(o,d8,a+(.082*e-.138)*s,n,i+s*.013,.034,.057)}else{let r=o.positions.length;if(t.plate(e,n,i),a)for(let e=r;e<o.positions.length;e+=3)o.positions[e]+=a}}let de=D(18,10,6),fe=[[j,P]],pe=(e,t,n=0)=>{let r=Math.PI*(t-.5),i=ee+n,a=Math.sin(r),o=Math.max(0,Math.cos(r)),s=E?.66:1;return[e+i*Math.sign(a)*Math.abs(a)**s,d+i*o**s]};for(let e of[-f,f]){fe.push([e-ee-.02,P]);for(let t=0;t<=de;t++)fe.push(pe(e,t/de));fe.push([e+ee+.02,P])}fe.push([M,P]);let me=r?[0,.68,1]:l?[0,.199,.68,.827,1]:[0,.13,.245,.44,.69,.79,.849,.935,1];for(let e of l8){a.grid(n,fe.length-1,me.length-1,(t,n,r,i)=>{let[a,o]=fe[r];return ne(e,a,s8(o,I(a),me[i]))},e>0);for(let t of[-f,f]){let i=(n,i)=>{let[a,o]=pe(t,n,(r?-.027:0)+(w?.034:E?.075:.05)*i);return ne(e,a,o,(E?.04:.029)-.007*i)},c=w?a:o;if(c.grid(w?n:f8,de,1,i,e>0),!r){o.grid(d8,de,1,(t,n)=>{let[r,a,o]=i(t,0);return[r-e*.237*n,a-.003*n,o]},e<0),l||z(s,E?4738126:8948360,de,e=>i(e,1),.006);for(let r of l8)c.grid(w?n:f8,2,2,(n,i)=>{let a=t+r*(ee+n*(w?.034:E?.075:.05));return ne(e,a,s8(P,d+.013,i),E?.044:.032)},e*r>0)}oe(o,d8,e,t-ee-.01,t+ee+.01,.149,2*d+.022,-.186)}let t=f-ee;if(oe(o,E?d8:f8,e,-t,t,P,P+.108,.041),!r){if(o.box(f8,e*(u-.038),P+.007,0,.148,.074,2*t),s.box(w?_8:m8,e*(u+.036),P+.012,0,.018,.018,2*t),w)s.box(m8,e*(u+.052),P-.027,.066,.094,.035,1.146),o.box(f8,e*(u+.064),P-.007,.066,.084,.013,1.068);else{o.box(d8,e*(u+.011),P-.027,0,.122,.034,1.744);for(let t of[-.526,.454]){o.box(p8,e*(u+.046),P-.004,t,.064,.017,.644);for(let n=0;n<(l?4:10);n++){let r=(n+.5)/(l?4:10)-.5;o.box(5002073,e*(u+.052),P+.008,t+.606*r,.053,.009,.017)}}}}k.grid(A,D(15,8,2),D(7,3,1),(t,n)=>re(e,s8(s8(b,S,n),s8(x,C,n),t),n),e>0)}o.box(d8,0,P+.005,0,u*1.72,.126,M-j);for(let e of l8){let t=e<0?_:g;if(a.grid(n,R,me.length-1,(n,r,i,a)=>B(e,n*2-1,s8(P,t,me[a])),e<0),k.grid(A,R,D(6,3,1),(t,n)=>ie(e,2*t-1,n),e<0),e<0||!T){let r=e<0?j:M,i=e<0?b:x;(w?o:a).grid(w?_8:n,R,D(7,3,1),(n,a)=>{let o=2*n-1,s=B(e,o,t),c=ie(e,o,0),l=s8(I(s8(r,i,a)),g+.024*(1-o*o),a);return[F*o,l,s8(s[2],c[2],a)]},e<0)}if(!r){let t=D(12,7,3);if(z(o,d8,t,t=>ie(e,1.75*t-.875,.081,.026),.009),!w&&e<0)for(let e of l8){let r=(t,n)=>{let r=B(-1,n,_),i=ie(-1,n,0),a=s8(I(s8(j,b,t)),g+.024*(1-n*n),t);return[e*n*F,a,s8(r[2],i[2],t)]};z(o,p8,8,e=>r(.04+.943*e,E?.791:.804-.078*e),.005),a.grid(n,4,t,(e,t)=>{let n=r(t,.427+.237*e+.113*t);return n[1]+=.019*Math.sin(Math.PI*t)*Math.sin(Math.PI*e),n},e<0)}}}k.grid(A,D(14,8,4),D(11,5,2),(e,t)=>{let n=2*e-1,r=ie(-1,n,1),i=ie(1,n,1);return[r[0],r[1]+(w?.081:.051)*Math.sin(Math.PI*t)*(1-n*n),s8(r[2],i[2],t)]},!0);function he(e,t,n=!1,i=!1){let a=i?D(14,9,4):D(7,4,1),c=D(6,3,1);r||o.grid(d8,a,c,(t,n)=>e(t,n,.014),n),s.grid(t,a,c,(t,n)=>{let i=r?0:.023+.017*Math.abs(2*n-1)**6,a=r?0:.034+.042*Math.abs(2*t-1)**7;return e(s8(i,1-i,t),s8(a,1-a,n),.025)},n)}let ge=(e,t,n,r,i)=>(a,o,s)=>ie(e,s8(t,n,a),s8(r,i,o),s),_e=ge(-1,-.923,.923,.044,.928);he(_e,1518395,!0,!0);let ve=ge(1,-.892,.892,.043,.903);if(he(ve,1056811,!1,!0),!r){for(let e of[.032,.506])z(o,f8,5,t=>_e(e+.405*t,.088-.027*t,.04),.011),z(o,d8,4,t=>_e(e+.38*t,.036+.051*t,.044),.008);if(!l)for(let e=0;e<7;e++)s.grid(3746856,10,1,(t,n)=>ve(.046+.906*t,.17+.112*e+.004*n,.033));if(T||z(o,d8,6,e=>ve(.438+.428*e,.121-.037*e,.043),.013),T)for(let e of[.357,.643])z(o,d8,4,t=>ve(e,t,.034),.013);w&&z(o,_8,5,e=>_e(.5,e,.036),.023)}for(let e of l8){let t=w?[[-2.081,-.897,-1.899,-.899],[-.826,.689,-.826,.689],[.76,1.937,.76,1.859]]:E?[[-1.058,-.039,-.776,-.039],[.04,1.033,.04,1.031],[1.118,1.938,1.118,1.867]]:[[-1.026,-.036,-.489,-.058],[.041,.771,.023,.584]];for(let[n,[i,a,c,u]]of t.entries()){let t=(t,n,r)=>re(e,s8(s8(i,c,n),s8(a,u,n),t),.043+.851*n,r);if(he(t,n?1056811:1518395,e>0),!r){if(z(w?s:o,w?h8:d8,3,e=>t(e,.02,.031),.009),w||!n&&E){let e=w&&n===1?.49:.252;z(o,d8,4,n=>t(e,n,.034),.017)}if(w&&n===2)for(let n of[.073,.819])for(let r=0;r<(l?3:6);r++){let i=.114/(l?3:6);o.grid(r%2?0xd1bb93:0xdbcdb1,1,2,(e,a)=>t(n+i*(e+r)+.024*Math.sin(a*Math.PI),.052+.892*a,.033),e>0)}}}let i=w?[-1.66,-.861,.729]:E?[-.917,.006,.985]:[-.928,.005,.874];for(let t of i){let n=w&&t<-1?.738:P+.132;r?oe(o,p8,e,t,t+.016,n,g,.022):z(o,2434856,D(9,5,1),r=>ne(e,t-.021*(1-r),s8(n,g,r),.011),.006)}for(let t of w?[-1.022,-.657]:[-.149,E?.831:.721])if(oe(o,d8,e,t-.099,t+.099,g-.191,g-.137,.018),r||s.box(E?p8:h8,e*(u+.015),g-.155,t,.041,.032,.152),E&&!r)for(let n of[.547,1.045])o.box(p8,e*u,n,t-.659,.028,.074,.134),o.box(f8,e*(u+.015),n,t-.679,.034,.077,.022);let c=w?-1.847:-.876;if(r)o.box(f8,e*(u+.045),g+.143,c,.266,.147,.13);else{if(!w){let t=E?-.881:-.91,n=T?.851:.964;oe(a,O(.69),e,t,n,g-.236,g-.214,.012,4),oe(a,O(1.13),e,t,n,g-.212,g-.197,.013,4),E&&oe(o,f8,e,t,n,.458,.493,.019,3)}o.rod(d8,[e*(u-.1),g+.042,c],[e*(u+.03),g+.154,c],.031),o.oval(f8,e*(u+.077),g+.157,c,.147,w?.117:.097,.089),s.oval(m8,e*(u+.078),g+.16,c+.064,.115,w?.098:.079,.03),l||(w?o:a).oval(w?_8:n,e*(u+.073),g+.172,c-.02,.14,.088,.082)}}for(let e of l8){let t=w?.292:E?.421:.405,n=w?_8:f8;if(E)o.box(d8,0,t,e*((e<0?p:m)-.028),1.898,.218,.153),r||o.box(p8,0,t+.056,e*((e<0?p:m)+.051),1.824,.057,.032);else{let i=w?.196:.226,a=w?.375:.492;V(o,n,e,-1,1,i,a,.021,R),V(s,w?h8:6646641,e,-1,1,t-.024,t+.019,.046,R),r||V(o,d8,e,-1,1,i-.017,i+.049,.024,R);for(let t of l8){let r=e<0?j:M;oe(o,n,t,r,r-e*(Math.abs(r)-f-ee),i,a,.054),o.quad(n,B(e,t,i,.021),B(e,t,a,.021),ne(t,r,a,.054),ne(t,r,i,.054))}}}if(T){let e=x+.028,t=m-.137,i=.812,l=.733;o.quad(2631979,[-.812,l,e],[-.812,l,t],[i,l,t],[i,l,e]);for(let n of[e,t])o.quad(f8,[-.812,l,n],[i,l,n],[i,g,n],[-.812,g,n]);for(let n of l8)if(o.quad(f8,[n*i,l,e],[n*i,l,t],[n*i,g,t],[n*i,g,e]),o.box(d8,n*.866,g+.006,1.598,.14,.037,1.427),r)s.rod(m8,[n*.767,1.174,1.555],[n*.709,1.722,.965],.039,3),s.rod(m8,[n*.709,1.722,.965],[n*.751,1.19,.965],.039,3);else{o.box(2697771,n*.724,.794,f,.241,.179,.78);for(let e=0;e<5;e++)o.box(3618874,n*(.064+.116*e),.743,1.601,.039,.026,1.266);te(s,m8,[[n*.754,g,.979],[n*.756,1.633,.952],[n*.702,1.737,.944],[n*.61,1.769,.942],[0,1.769,.942]],.041,8),te(s,m8,[[n*.745,1.659,.945],[n*.78,1.608,1.103],[n*.841,1.211,1.631]],.033,7),o.box(f8,n*.843,1.2,1.644,.111,.063,.21)}if(r&&s.box(m8,0,1.722,.965,1.431,.065,.069),a.grid(n,D(10,6,3),1,(e,n)=>{let r=e*2-1;return n?B(1,r,g):[r*i,g,t]}),o.box(d8,0,g+.006,2.379,1.722,.041,.157),r||V(a,O(.77),1,-.731,.731,.588,.998,.009,R),r||V(a,n,1,-.707,.707,.609,.962,.017,R),se(o,d8,0,1.055,2.483,.431,.091),se(s,m8,0,1.054,2.494,.321,.033),!r){for(let e=-4;e<=4;e++){let t=e*.14;V(a,O(.62),1,t-.047,t+.047,.653,.806,.026,1),V(a,O(1.09),1,t-.043,t+.043,.667,.799,.032,1)}se(o,d8,0,.445,2.504,.693,.213),s.box(m8,0,.313,2.486,1.073,.066,.059),le(s,h8,0,.903,2.504,.061),le(o,d8,0,.903,2.511,.044)}for(let e of l8)if(r||z(o,d8,6,t=>B(1,e*.742,.529+.622*t,.019),.008),V(o,d8,1,e*.76,e*.998,.571,1.135,.018,r?2:5),V(s,v8,1,e*.78,e*.977,.591,1.113,.028,r?2:5),oe(s,v8,e,2.103,M,.667,1.104,.029),ae(s,v8,1,e,.977,.591,1.113,.667,1.104,.028,.029),!r){V(s,m8,1,e*.813,e*.953,.789,.846,.037,4);for(let t of[.631,.926])V(c,y8,1,e*.795,e*.957,t,t+.056,.048,4),V(c,0xff4332,1,e*.795,e*.957,t+.076,t+.097,.048,4),V(c,y8,1,e*.927,e*.956,t,t+.168,.048,2);V(c,0xa8091b,1,e*.591,e*.838,.357,.391,.059),oe(c,y8,e,2.133,M,.967,1.006,.046),ae(c,y8,1,e,.955,.927,.982,.967,1.006,.049,.046);for(let t of[.78,.976])o.grid(d8,1,2,(n,r)=>B(1,t*e,.59+.522*r,.032-.051*n),e>0);oe(o,f8,e,.904,2.146,1.116,1.147,.021,3),oe(s,m8,e,1.824,2.067,.879,.923,.023),oe(a,n,e,1.871,1.908,.873,.932,.032),oe(o,d8,e,1.941,1.961,.879,.923,.033),V(o,f8,-1,e*.418,e*.977,.258,.356,.059,6),V(s,m8,-1,e*.38,e*.632,.31,.365,.071,4)}r||se(c,y8,0,1.819,.769,.438,.034),ue(.437,2.523);let u=(e,t,n,i)=>{e.grid(t,D(14,8,2),r?1:2,(e,t)=>B(-1,(e*2-1)*(.585-.078*(1-t)-n),s8(.554+n,1.018-n,t),i),!0)};if(u(s,m8,0,.017),u(o,d8,.036,.027),!r){for(let e of[-.444,-.343,-.249,-.137,0,.137,.249,.343,.444])V(o,3487289,-1,e-.012,e+.012,.594,.981,.037,1);for(let e of[.668,.915])V(s,m8,-1,-.541,.541,e,e+.026,.046,8)}V(s,h8,-1,-.849,.849,.761,.823,.055,R),r||(le(s,h8,0,.795,-2.523,.111),le(o,d8,0,.795,-2.531,.087),le(s,m8,0,.795,-2.543,.048,6));for(let e of l8)if(V(s,1382686,-1,e*.561,e*.996,.708,1.013,.028,r?2:6),V(s,8949136,-1,e*.612,e*.898,.755,.952,.039,r?2:4),V(o,d8,-1,e*.642,e*.936,.393,.592,.051,r?2:3),!r){oe(s,2502713,e,j,j+.151,.769,.998,.029,3),ae(o,d8,-1,e,.994,.708,1.013,.769,.998,.03,.029),ae(c,g8,-1,e,.951,.962,.993,.952,.986,.056,.04),oe(c,g8,e,j,j+.127,.952,.986,.04),V(c,g8,-1,e*.572,e*.951,.961,.994,.056,5),V(c,g8,-1,e*.913,e*.952,.718,.972,.056,3),V(c,g8,-1,e*.675,e*.951,.714,.745,.056);for(let t of[.782,.881])V(c,0xfff3d9,-1,e*.646,e*.827,t,t+.05,.063,4);V(c,b8,-1,e*.714,e*.873,.472,.509,.063,3)}ue(.508,-2.526)}if(E){for(let e of l8)if(o.box(d8,e*.721,2.006,.559,.054,.072,2.491),o.box(p8,e*.741,2.107,.559,.044,.041,2.475),o.box(f8,0,2.093,.559+e*1.221,1.496,.044,.057),r)for(let t of[-.612,.459,1.728])oe(o,d8,e,t,t+.034,2.01,2.11,-.085);else{for(let t of[-.615,-.251,.239,.858,1.411,1.751])o.box(p8,e*.741,2.057,t,.029,.132,.029),o.box(f8,e*.367,2.033,t,.73,.027,.049);for(let t of[.24,.527])if(o.box(d8,t*e,2.091,-.711,.197,.095,.075),se(s,0xcacdd0,t*e,2.092,-.755,.167,.056),!l)for(let n=-2;n<=2;n++)se(o,5592409,t*e+n*.033,2.092,-.76,.006,.056);if(!l)for(let t=0;t<8;t++)oe(o,f8,e,-1.669+t*.047,-1.642+t*.047,.993,1.056,.023);for(let t of[-f,f])o.box(f8,e*.953,.938,t,.079,.047,.587),o.box(d8,e*.874,.271,t+.45,.245,.238,.041)}if(!r){te(o,f8,[[.922,1.121,-1.153],[.984,1.31,-1.146],[.899,1.849,-.846],[.868,1.944,-.811]],.047,8),o.box(d8,.873,1.93,-.849,.111,.102,.164);for(let e of[1.907,1.941])se(s,6909296,.873,e,-.934,.088,.011)}let e=D(44,23,12),t=1.006;if(r)o.add(new lu(.401,.401,.239,12).rotateX(Math.PI/2).translate(0,t,2.305),d8),le(s,m8,0,t,2.434,.242,10),le(o,d8,0,t,2.442,.101,8);else{o.box(d8,0,t,2.185,.367,.429,.169);let n=l?[[.018,2.202],[.359,2.202],[.403,2.222],[.403,2.398],[.361,2.431],[.246,2.431]]:[[.018,2.202],[.332,2.202],[.386,2.213],[.403,2.248],[.403,2.387],[.38,2.42],[.346,2.431],[.262,2.431],[.24,2.409]];o.grid(1382171,e,n.length-1,(e,r,i,a)=>{let[o,s]=n[a];return[o*Math.cos(u8*e),t+o*Math.sin(u8*e),s]}),ce(s,h8,0,t,2.433,.236,.261,e),le(s,3224635,0,t,2.424,.24,e);let r=(e,n,r)=>[e*Math.cos(n),t+e*Math.sin(n),r];for(let e=0;e<5;e++){let t=e*u8/5;for(let e of l8){let n=t+e*.118;s.quad(m8,r(.055,t-.258,2.448),r(.236,n-.088,2.433),r(.236,n+.088,2.433),r(.055,t+.258,2.448))}if(!l){let[e,n]=r(.061,t,0);le(o,d8,e,n,2.459,.012,6)}}if(le(o,2368810,0,t,2.451,.081,e),le(s,m8,0,t,2.455,.041,e),!l)for(let e=0;e<36;e++){let t=e*u8/36;o.quad(2500650,r(.404,t,2.248),r(.404,t+.117,2.248),r(.404,t+.177,2.391),r(.404,t+.057,2.391))}}for(let e of l8)if(se(o,d8,e*.75,.809,2.187,.237,.385),se(s,v8,e*.75,.809,2.198,.195,.351),!r){o.box(d8,e*.75,.809,2.129,.237,.386,.118);for(let t of[.734,.913])le(c,y8,e*.748,t,2.211,.073,D(12,9,6)),ce(c,0xff643f,e*.748,t,2.216,.034,.051,10);V(c,0xd91329,1,.556*e,.819*e,.413,.449,.087,3),z(o,p8,4,t=>B(1,e*.641,.538+.619*t,.022),.009);for(let t of[.568,1.137])o.box(d8,e*.621,t,2.168,.136,.054,.072),s.box(6646123,e*.621,t,2.208,.108,.038,.019),o.box(p8,e*.621,t,2.219,.025,.05,.024);e<0&&o.box(d8,-.493,.949,2.201,.129,.054,.084)}r||se(c,y8,0,1.912,2.069,.393,.035),ue(.429,2.265),V(o,d8,-1,-.571,.571,.559,1.053,.012,6);for(let e=0;e<4;e++){let t=.59+e*.119;V(s,m8,-1,-.518,.518,t,t+.036,.031,6)}for(let e of l8){let t=.663*e;se(o,f8,t,.831,-2.233,.316,.342),se(r?s:c,b8,t,.892,-2.249,.258,.088),r||(se(c,b8,t,.751,-2.249,.208,.067),V(o,d8,-1,e*.875,e*.987,.949,1.047,.015,4),V(c,0xff852b,-1,e*.886,e*.979,.964,1.032,.029,4),o.box(d8,e*.833,1.103,-1.942,.106,.064,.186),se(s,0xf57b27,e*.834,1.104,-2.039,.089,.056),te(o,0xbc3518,[[e*.469,.395,-2.275],[e*.469,.303,-2.278],[e*.577,.303,-2.278],[e*.577,.407,-2.271]],.018),l||(o.box(d8,e*.567,1.115,-1.971,.068,.084,.054),s.box(m8,e*.567,1.146,-1.994,.063,.021,.022)))}ue(.43,-2.32)}if(w){o.hull(_8,[[-1.873,.668,1.982,2.053],[-1.66,.742,1.989,2.146],[1.667,.742,1.989,2.169],[1.959,.676,1.982,2.067]],!0),r||(o.box(4541010,0,2.152,-.901,.869,.039,.693),o.box(0xd1bb93,0,2.163,-.901,.813,.027,.628),o.box(0xb7ad94,.833,1.968,.526,.134,.102,2.879),o.box(_8,.884,1.968,.526,.053,.08,2.786));for(let e of l8)if(oe(o,_8,e,-2.16,2.16,.981,1.071,.024,2),oe(s,h8,e,-2.16,2.16,.961,.996,.028,2),!r){o.box(_8,e*.838,1.983,.047,.061,.025,4.089),o.box(f8,e*.913,.889,1.307,.043,.028,1.503);for(let t=0;t<6;t++)oe(o,p8,e,1.821,2.065,.763+t*.031,.779+t*.031,.023);if(!l)for(let t=0;t<6;t++){let n=.444+t*.064;o.grid(4999493,1,1,(t,r)=>re(e,1.958+.118*t,n+.024*r,.009),e>0)}}for(let e of l8)for(let t of l8)ae(o,_8,e,t,1,e>0?.987:.99,g,.981,g,.017,.024),r||ae(s,h8,e,t,.99,.958,.995,.961,.996,.029,.028);if(o.grid(_8,D(26,12,6),2,(e,t)=>{let n=2*e-1;return B(-1,n,s8(.462+.537*Math.abs(n)**.72,g,t),.018)},!0),s.grid(h8,D(26,12,6),1,(e,t)=>{let n=2*e-1;return B(-1,n,.453+.537*Math.abs(n)**.72+.026*t,.029)},!0),!r){le(s,h8,0,.829,-2.413,.156),le(o,5461328,0,.829,-2.422,.129),le(s,h8,0,.829,-2.43,.048,8);for(let e=0;e<8;e++){let t=e*u8/8,n=(e,t)=>[e*Math.cos(t),.829+e*Math.sin(t),-2.429];s.quad(_8,n(.035,t-.222),n(.035,t+.222),n(.136,t+.065),n(.136,t-.065))}}for(let e of[.394,.443,.492])V(o,d8,-1,-.369,.369,e,e+.021,.047,D(8,5,3));for(let e of l8){let t=e*.631,n=(n,r,i,a,o,s)=>{n.grid(r,s,1,(n,r)=>{let s=s8(i,a,r),c=s*Math.cos(n*u8);return[t+c,.701+s*Math.sin(n*u8),-2.338+c*e*.269-o]})};n(s,h8,0,.155,0,D(24,16,8)),r||s.grid(m8,D(24,16,8),1,(n,r)=>{let i=.153*Math.cos(n*u8);return[t+i,.701+.153*Math.sin(n*u8),-2.338+i*e*.269+.045*r]}),r||(n(o,4474954,0,.133,.008,D(24,16,8)),n(c,b8,0,.116,.017,D(24,16,8)),n(c,0xffffee,0,.082,.022,D(18,12,8)),V(o,5855325,-1,e*.687,e*.905,.877,.957,.037,5),V(c,0xff852b,-1,e*.699,e*.891,.891,.947,.044,4)),r&&le(s,b8,t,.701,-2.354,.098,7),V(s,v8,1,e*.752,e*.941,.553,.938,.023,4),r||(V(c,y8,1,e*.767,e*.93,.575,.689,.043,5),V(s,0xe1dfd7,1,e*.767,e*.93,.713,.764,.046,5),V(c,0xf43e21,1,e*.767,e*.93,.801,.912,.043,5),V(c,0xff6539,1,e*.772,e*.931,.87,.899,.049,4),z(o,p8,6,t=>B(1,e*.708,.43+.551*t,.018),.008))}if(V(o,_8,1,-1,1,.987,1.066,.014,R),V(s,h8,1,-1,1,.948,.987,.026,R),V(o,d8,1,-.304,.304,.749,.803,.024,6),!r){for(let e=0;e<4;e++)V(o,f8,1,-.295,.295,.813+e*.033,.828+e*.033,.039,6);se(c,y8,0,1.976,2.231,.326,.032)}ue(.297,-2.43),ue(.597,2.412)}for(let n of[-f,f])if(r)for(let e of l8){let t=e*u;o.add(new lu(d,d,.227,9).rotateZ(Math.PI/2).translate(t-e*.1135,d,n),1513499);let r=(r,i,a)=>[t+e*a,d+r*Math.cos(i),n+r*Math.sin(i)];if(s.grid(w?_8:8949137,9,1,(e,t)=>r(t*d*.648,e*u8,.006),e>0),!w)for(let t=0;t<5;t++){let n=t*u8/5;o.quad(p8,r(.062,n-.16,.009),r(.214,n-.33,.009),r(.214,n+.33,.009),r(.062,n+.16,.009),e>0)}}else if(t.wheelPair(w?{...e,style:`van`}:e,n,u,d,w?.214:.245),w&&!l)for(let e of l8)s.oval(h8,e*(u+.026),d,n,.034,.101,.101);if(r)return;for(let e of l8)t.headlightGlow(c,e*(w?.631:E?.663:.669),w?.701:E?.831:.851,-p-.065,w?.78:.87);let ye=e.indicator.positions.length,be=E?.75:T?.786:.743;t.rearSignal(e,be,E?.817:T?.811:.782,m+.046);let xe=e.indicator.positions;for(let e=ye;e<xe.length&&xe[e+2]<m+.058;e+=3)xe[e]=be+(xe[e]-be)*(E?.653:.491),E||(xe[e+2]-=h*Math.abs(xe[e]/(u-.018))**N)}var C8=598855,w8=0xe52a20;function T8(e,t,n){let r=t===`courier`,i=r?C8:2106409,a=r?552112:w8,o=(t,n,r,i,a,o)=>e.quad(n,t(r,i),t(a,i),t(a,o),t(r,o));function s(t){let n=r?5:3;for(let o=0;o<n;o++){let s=o*(r?.79:1.04),c=r?.51:.756;e.quad(o===n-1?a:i,t(s,0),t(s+c,0),t(s+c+.208,1),t(s+.208,1))}}for(let t of[-1,1]){let c=(e,r)=>{let i=Math.max(0,Math.min(1,(e+1.494)/3.634)),a=n?1.073+.044*i:1.073+.044*i*i*(3-2*i),o=(r-a)/(1.865-a),s=Math.abs(e-1.407),c=Math.max(0,Math.min(1,(s-.27)/.37)),l=n?.88-.08*o+.029:.89+.006*(1-c*c*(3-2*c))-.079*o*(.68+.32*o)+.029;return[t*l,r,e]},l=r?t>0?1.567:2.046:t>0?.951:2.15,u=r?.347:.402;s((e,n)=>c(1.288-t*(e-l+(r?.14*(n-.5):0))*u,(r?1.336:1.309)+n*u));for(let[e,t]of[[.35,1.253],[1.333,1.918]]){let n=(e,t)=>c(e+.023*t,1.224+.055*t);o(n,a,e,.35,t,1),o(n,i,e,0,t,.35)}{let s=(e,r)=>{let i=n?.922:.929-.015*Math.exp(-(((r/1.086-.56)*5)**2))+.009*Math.exp(-(((r/1.086-.83)*23)**2));return[t*(i+.021),r,e]};for(let[e,t]of[[-.842,.081],[.21,.843]])o(s,i,e,.596,t,.627),o(s,a,e,.63,t,.651);if(r)for(let e=0;e<3;e++){let t=e*.132,n=(e,n)=>s(-.723+t+e+.081*Math.abs(n-.5),.69+.206*n);o(n,e===1?0xfff9e9:C8,0,0,.102,.5),o(n,e===1?0xfff9e9:C8,0,.5,.102,1)}else{let t=(e,t)=>s(-.718+.426*e,.725+.16*t);e.quad(w8,t(0,.35),t(.5,1),t(.5,.63),t(0,0)),e.quad(w8,t(.5,.63),t(.5,1),t(1,.35),t(1,0)),o(t,i,.374,-.15,.607,.365)}}}let c=(e,t)=>{let r=e/(n?.91:.9);return[e,t,2.316-.034*r**2-.142*r**6+(n?.022:.014)]};s((e,t)=>c(.212+(e+(r?.14*t:0))*(r?.11:.14),.647+t*(r?.117:.132)));for(let[e,t]of[[-.604,.129],[.201,.617]])o(c,a,e,.523,t,.557),o(c,i,e,.56,t,.585)}var{lerp:E8}=W,ex=0xc3cbd2,tx=8358291,nx=526861,rx=1514273,ix=0xffffff,ax=0xb9bec6,ox=0xff1a35,sx=[-1,1],{lerp:X,smoothstep:cx}=W,lx=0xffffff,ux=526861,dx=2303274,fx=9739171,px=0xc5cbd1,mx=1056811,hx=5247260,gx=0xff1624,_x=[-1,1],vx=e=>e*e,yx=new Map,bx=[`car`,`wagon`,`suv`,`van`],xx=new Map,Sx=new Map,Cx=new Map,wx=new Map,Tx=0xff00ff;function Ex(e,t=!1,n=!1){let r=t?Cx:n?wx:xx;if(!r.has(e)){let i=new wf({color:e,side:2,vertexColors:!0,metalness:t?.22:.358,roughness:t?.39:.237,envMapIntensity:t?1:.98});t&&(i.customProgramCacheKey=()=>`traffic-mid`),(t||n)&&(i.onBeforeCompile=e=>{e.vertexShader=`varying float painted;
`+e.vertexShader.replace(`#include <color_vertex>`,`
          #include <color_vertex>
          painted=float(color.r>0. && color.r==color.b && color.g==0.);
        `),e.fragmentShader=`varying float painted;
`+e.fragmentShader.replace(`#include <color_fragment>`,`diffuseColor.rgb = painted>.5 ? diffuseColor.rgb*vColor.r : vColor.rgb;`),t&&(e.fragmentShader=e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
        #include <metalnessmap_fragment>
        float pane=float(vColor.b>vColor.r*1.6 && vColor.b<.115);
        roughnessFactor=mix(mix(.68,.16,pane),.256,painted);
        metalnessFactor=mix(mix(.14,.32,pane),.35,painted);
      `))}),r.set(e,i)}return r.get(e)}var e5=new wf({side:2,vertexColors:!0,roughness:.68,metalness:.14}),t5=new wf({side:2,vertexColors:!0,roughness:.11,metalness:.32,envMapIntensity:1.52}),n5=new pc({vertexColors:!0,toneMapped:!1,transparent:!0,depthWrite:!1}),r5=new pc({vertexColors:!0,toneMapped:!1,transparent:!0,blending:2,depthWrite:!1}),i5=0xc3c8ce,a5=1645600,Z=592654,o5=1320243,s5=0xffffff,c5=[-1,1],l5=new K(0,1,0),u5=class{positions=[];colors=[];indices=[];axles=[];grid(e,t,n,r,i=!1){let a=this.positions.length/3,o=new q(e);for(let e=0;e<=n;e++)for(let s=0;s<=t;s++){let c=r(s/t,e/n,s,e);if(this.positions.push(c[0],c[1],c[2]),this.colors.push(o.r,o.g,o.b),s===t||e===n)continue;let l=a+s+e*(t+1),u=l+t+1;i?this.indices.push(l,u,l+1,u,u+1,l+1):this.indices.push(l,l+1,u,u,l+1,u+1)}}path(e,t,n,r=5){let i=new Su(t.map(e=>new K(...e)));this.add(new mf(i,t.length-1,n,r,!1),e)}add(e,t){let n=this.positions.length/3;this.positions.push(...e.attributes.position.array);let r=new q(t);for(let t=0;t<e.attributes.position.count;t++)this.colors.push(r.r,r.g,r.b);for(let t of e.index.array)this.indices.push(n+t)}box(e,t,n,r,i,a,o,s=0){this.add(new su(i,a,o).rotateX(s).translate(t,n,r),e)}quad(e,t,n,r,i,a=!1){let o=this.positions.length/3;this.positions.push(...t,...n,...r,...i);let s=new q(e);for(let e=0;e<4;e++)this.colors.push(s.r,s.g,s.b);let c=a?[0,2,1,0,3,2]:[0,1,2,0,2,3];for(let e of c)this.indices.push(o+e)}oval(e,t,n,r,i,a,o){this.add(new ff(1,10,5).scale(i,a,o).translate(t,n,r),e)}rod(e,t,n,r,i=5){let a=new K(...t),o=new K(...n).sub(a),s=a.addScaledVector(o,.5),c=new lu(r,r,o.length(),i);c.applyQuaternion(new br().setFromUnitVectors(l5,o.normalize())),this.add(c.translate(...s),e)}hull(e,t,n=!1){let r=t.map(([e,t,r,i,a=t*.89,o=0])=>{let s=i-r,c=Math.min(t*.992,a+.048),l=[[t*.895,r,e],[t*.965,r+s*.107,e],[t*.99,r+s*.205,e],[t*.984,r+s*.329,e],[t,r+s*.722,e],[t*.994,r+s*.762,e],[c,i-s*.095,e],[a,i-s*.025,e],[a*.6,i-s*.004,e]];if(o){let n=Math.min(o,i-.042),r=[t-.078,t+.007,t+.015,t+.012,t+.002,t-.004],a=[0,.031,.083,.162,.291,.424];for(let t=0;t<6;t++){let o=Math.max(l[t][1],n+(i-n)*a[t]),s=t<3?1:W.smoothstep(o-l[t][1],0,.107);l[t]=[W.lerp(l[t][0],r[t],s),o,e]}l[6][1]=Math.max(l[6][1],n+(i-n)*.68),l[7][1]=Math.max(l[7][1],n+(i-n)*.84)}let u=n?[l[0],l[4],l[7]]:l;return[...u.map(([t,n])=>[-t,n,e]),...u.reverse()]}),i=r[0].length,a=r.flat(),o=[];for(let e=0;e<a.length-i;e++){let t=(e+1)%i===0?e+1-i:e+1;o.push(e,e+i,t+i,e,t+i,t)}for(let[e,t]of[r[0],r.at(-1)].entries()){let n=a.length;a.push(...e?[...t].reverse():t);for(let e=1;e<i-1;e++)o.push(n,n+e,n+e+1)}let s=new Ts;if(s.setAttribute(`position`,new J(a.flat(),3)),s.setIndex(o),this.add(s,e),!n){let e=[.23,.42,.68,.59,.93,1.12,.96,1,1],t=this.colors.length-a.length*3;for(let n=0;n<a.length;n++){let r=n%i,a=e[Math.min(r,i-1-r)];for(let e=0;e<3;e++)this.colors[t+3*n+e]*=a}}}include(e,t){let n=this.positions.length/3;for(let t of e.indices)this.indices.push(n+t);if(this.positions.push(...e.positions),t===Tx)for(let t=0;t<e.colors.length;t+=3)this.colors.push(e.colors[t],0,e.colors[t]);else this.colors.push(...e.colors);e.alpha&&(this.alpha??=[],e.alpha.forEach((e,t)=>{this.alpha[n+t]=e}))}finish(){let e=new Ts;if(e.setAttribute(`position`,new J(this.positions,3)),this.alpha){let t=[];for(let e=0;e<this.colors.length;e+=3)t.push(this.colors[e],this.colors[e+1],this.colors[e+2],this.alpha[e/3]??1);e.setAttribute(`color`,new J(t,4))}else e.setAttribute(`color`,new J(this.colors,3));if(e.setIndex(this.indices),e.computeVertexNormals(),this.axles.length){let t=new Float32Array(this.positions.length/3*2);for(let[e,n,r,i]of this.axles)for(let a=e;a<n;a++)t[a*2]=r,t[a*2+1]=i;e.setAttribute(`axle`,new ls(t,2))}return e.computeBoundingSphere(),e}};function d5({matte:e,shiny:t,style:n,compact:r},i,a,o,s,c=!1){let l=E4.includes(n),u=n===`sport`,d=l||w4.includes(n),f=n===`pickup`||n===`offroad`,p=d?.597:u?.756:n===`suv`?.684:c?.714:f?.56:n===`coupe`?.616:.674,m=r?l?12:16:l?24:32,h=Math.PI*2;for(let g of c5){let _=(e,t,n)=>[g*(a+n),o*(1+e*Math.cos(t)),i+o*e*Math.sin(t)];function v(t,n,r,i=m){let a=t.positions.length/3,o=new q(n),s=a;for(let[n,[a,c,l=1]]of r.entries()){let u=t.positions.length/3;for(let d=0;d<(a?i:1);d++){let f=d*h/i;t.positions.push(..._(a,f,c));let p=t===e?l*(.97-.55*Math.max(0,a*Math.cos(f))**2):l;if(t.colors.push(o.r*p,o.g*p,o.b*p),!n)continue;let m=(d+1)%i,v=u+d,y=u+m;if(r[n-1][0]===0)g>0?t.indices.push(s,v,y):t.indices.push(s,y,v);else{let e=s+d,n=s+m;g>0?t.indices.push(e,v,n,v,y,n):t.indices.push(e,n,v,v,n,y)}}s=u}}let y=r?[[.01,-s],[.92,-s],[1,-s+.034],[1,-.034],[.92,-.004],[p,0]]:[[.015,-s],[.89,-s],[.984,-s+.021],[1,-s+.044],[1,-.045],[.98,-.015],[.936,-.003],[.865,0],[p+.02,-.004],[p,-.009]];if(v(e,c?2105638:1974049,y),!r&&(v(e,2697771,[[.856,.001],[.878,.001]]),!c))for(let t of[.34,.53,.69])v(e,460811,[[1.002,-s*t-.004],[1.002,-s*t+.004]]);v(t,1579807,[[0,-.038],[p,-.038],[p,.005]]),v(t,c||f?4540756:0xb6bfc8,[[p-.047,-.009,.42],[p-.027,.011,1.3],[p,.006,.79]]);let b=p-.134;if(!d&&!c){v(t,5857384,[[.12,-.031,.22],[b,-.031,.89]]),r||(v(t,2567475,[[b-.036,-.029],[b-.019,-.029]]),v(t,2567475,[[.16,-.023],[.24,-.023]]));let s=u||n===`hatch`?0xf2331d:4607575;e.box(s,g*(a-.019),o,i+.39*o,.018,.42*o,.176*o),r||e.box(2632496,g*(a-.009),o,i+.39*o,.005,.14*o,.09*o)}let x=t.positions.length/3;function S(e,n,r,i,a,s=6){let[c,l,u]=_(e,n,i),d=t.positions.length/3,f=new q(a);t.positions.push(c,l,u),t.colors.push(f.r,f.g,f.b);for(let e=0;e<s;e++){let n=e*h/s,i=d+1+e,a=d+1+(e+1)%s;t.positions.push(c,l+r*o*Math.cos(n),u+r*o*Math.sin(n)),t.colors.push(f.r,f.g,f.b),g>0?t.indices.push(d,i,a):t.indices.push(d,a,i)}}if(c){v(t,2501425,[[.03,.013,.24],[.48,.007,1.2],[p-.038,.001,.57]]),v(t,0xffd21e,[[.777,.004],[.808,.004]]);for(let e of[0,Math.PI])t.grid(0xf7cd37,8,1,(t,n)=>_(.838+.07*n,e+t*.815,.004),g>0),t.grid(0xffe379,3,1,(t,n)=>_(.838+.07*n,e+.87+t*.19,.004),g>0);for(let e=0;e<8;e++){let n=e*h/8;t.quad(4540756,_(.3,n,.012),_(.62,n+.14,.006),_(.62,n+.23,.006),_(.3,n+.18,.012))}}else if(n===`mini`||n===`coupe`){let i=n===`coupe`;i&&v(e,0xeae5d5,[[.756,.001],[.799,.001]]),v(t,i?4212048:0xf5ebd6,[[.1,.018],[.267,.027],[.407,.003],[p-.027,.014]]),v(t,0xe0e2e4,[[.104,.026],[.241,.032],[.32,.014]]);for(let e=0;e<(i?5:9);e++)S(i?.432:.491,h*e/(i?5:9),i?.096:.062,.016,1383201,r?5:8)}else if(f){v(t,2435374,[[.12,.02],[p-.038,.013]]);let e=n===`pickup`?6:8;for(let i=0;i<e;i++){let a=h*i/e;t.quad(n===`pickup`?0x999fa3:6316380,_(.164,a-.224,.019),_(p-.04,a-.12,.015),_(p-.04,a+.12,.015),_(.164,a+.224,.019)),r||S(p-.064,a+.25,.023,.019,0xc0c3c6)}}else if(d){v(t,0xa6aeb4,[[.1,.014,.71],[.245,.018,1.04],[.37,-.001,.38],[p-.054,.002,1.1]]),v(t,0xc0c7ca,[[.194,.021,.53],[.255,.02]]),r||v(t,3488067,[[p-.097,.005],[p-.076,.006]]);let e=l?10:12;for(let t=0;t<e;t++){let n=h*t/e;r||S(.435,n,.075,.005,0xc7cdd3,8),S(.418,n,.071,.006,1119516,r?5:8)}}else{let e=u?7:n===`suv`?6:n===`hatch`?8:5,i=u?8489364:n===`wagon`?0xaab3bd:n===`hatch`?7567227:0xc1c7ce;for(let a=0;a<e;a++){let o=a*h/e,s=n===`wagon`?.168:n===`suv`?.073:u?.126:.115,c=n===`car`?.146:n===`wagon`?.038:n===`hatch`?.194:0;for(let e of c5){let a=o+e*s+c,l=n===`suv`?.105:u?.04:n===`hatch`?.083:.066,d=o+e*.085,f=_(.099,d-.19,.021),m=_(.099,d+.19,.021),h=_(p-.02,a-l,.006),g=_(p-.02,a+l,.006),v=_(.123,d,.024),y=_(p-.019,a,.012);t.quad(i,f,h,y,v),t.quad(n===`hatch`?3488323:7371138,v,y,g,m),t.quad(3356993,m,g,_(p-.028,a+l+.026,-.012),_(.135,d+.225,-.007)),r||(t.quad(3423044,f,h,_(p-.03,a-l-.026,-.012),_(.13,d-.197,-.007)),t.quad(0xe4e9ef,f,h,_(p-.022,a-l*.66,.009),_(.135,d-.12,.023)))}}}if(v(t,6647416,[[0,.023,.34],[.152,.022,1.12],[.178,.008,.31]],r?10:18),S(0,0,.098,.024,1316896,r?8:16),S(0,0,.05,.025,c?0xc62122:9673637,8),!r&&!c){if(u||n===`hatch`)for(let e=0;e<24;e++)S(b-.089,e*h/24,.017,-.028,1645600,4);let e=l?10:5;for(let t=0;t<e;t++)S(l?.214:.122,t*h/e,.022,.025,l?0xe1e4e6:1251359)}t.axles.push([x,t.positions.length/3,o,i])}}function f5({indicator:e},t,n,r){let i=new su(.31,.079,.02).translate(t,n,r);e.add(i,0xffb335);for(let[i,a,o]of[[.395,.217,.28],[.806,.043,.16]]){let s=e.positions.length/3;e.positions.push(t,n,r+.014),e.colors.push(o,o*.145,.002);for(let o=0;o<18;o++){let c=o*Math.PI*2/18;e.positions.push(t+Math.cos(c)*i,n+Math.sin(c)*a,r+.014),e.colors.push(0,0,0),e.indices.push(s,s+o+1,s+(o+1)%18+1)}}}function p5({paint:e},t,n){let{lerp:r}=W,i=new q(n).multiplyScalar(.69),a=new q(n).multiplyScalar(.36),o=t?1.073:1.116,s=t?.94:1.003,c=t?1.865:1.635,l=t?-1.494:-1.155,u=2.14,d=t?-.735:-.312,f=t?2.085:1.603,p=e=>e<l?r(s,o,(e+u)/(l+u)):r(o,o+.044,(e-l)/(u-l)),m=t?.8:.73,h=(e,t,n,i=0)=>[e*(r(.88,m,n)+i),r(p(t),c,n),t],g=(e,n,i,a=0)=>{let o=e>0?r(u,f,i):r(l,d,i);return[n*r(.88,m,i),r(p(o),c,i)+.027*(1-n*n),o+e*((e<0?.126:t?.108:.079)*(1-n*n)+a)]},_=(e,t,n,i=0)=>[t*r(.91,.88,W.smoothstep(n,.86,p(e*u))),n,e*(u+(.176-.034*t*t-.142*t**6)*(1-.18*W.smoothstep(n,.86,p(e*u)))+i)],v=(t,n,i,a,o,s,c,l=2)=>e.grid(t,l,1,(e,t)=>_(n,r(i,a,e),o+t*s,c),n<0),y=(t,n,i,a,o,s,c)=>e.grid(t,3,1,(e,t)=>g(n,r(i,a,e),o+t*s,c),n<0),b=(t,n,r)=>{let i=t*2.347,a=(n,r,a,o,s,c)=>e.quad(n,[r,a,i+t*c],[r+o,a,i+t*c],[r+o,a+s,i+t*c],[r,a+s,i+t*c],t<0);a(Z,n-.281,r-.079,.562,.158,0),a(0xfafaf2,n-.261,r-.058,.522,.116,.008),a(1136293,n-.258,r-.058,.047,.116,.013);for(let e=0;e<6;e++)a(a5,n-.19+.074*e,r-.034,.039,.068,.015)},x=t?.341:.39,S=x+.042,C=[[-2.14,.22],[-1.89,.22]];for(let e of[-1.406,1.408]){C.push([e-S-.02,.22]);for(let t=0;t<=6;t++){let n=Math.PI*(t/6-.5);C.push([e+S*Math.sin(n),x+S*Math.cos(n)])}C.push([e+S+.02,.22])}C.push([1.895,.22],[u,.22]);for(let o of c5){e.grid(n,C.length-1,2,(e,t,n)=>{let[i,a]=C[n];return[o*(t===1?.88:Math.abs(i)===u||t===0?.91:.926),r(a,p(i),t),i]},o>0);let s=(t,n,r,i,a,s=.935)=>e.quad(t,[o*s,i,n],[o*s,i,r],[o*s,i+a,r],[o*s,i+a,n],o>0);for(let t of[-1.406,1.408])s(Z,t-.453,t+.453,.18,2*x-.071,.795),e.grid(a5,6,1,(e,n)=>{let r=Math.PI*(e-.5),i=S-.035+.077*n;return[o*.937,x+i*Math.cos(r),t+i*Math.sin(r)]},o>0);s(a5,-.98,.98,.2,.16),s(t?4803664:i5,-.921,.921,.282,.028,.941);for(let e of[-.941,.16,.954])s(a,e,e+.016,.357,p(e)-.357);for(let e of t?[.022,.33]:[.028,.788])s(t?Z:i5,e-.09,e+.09,.924,.043);e.grid(n,4,1,(e,t)=>h(o,r(r(l,d,t),r(u,f,t),e),t),o>0);let c=(t,n,i,a,s,c,l,u)=>e.grid(t,1,1,(e,t)=>h(o,r(r(n,a,t),r(i,s,t),e),c+l*t,u),o>0);if(c(o5,l+.088,.12,d+.044,.055,.032,.894,.013),e.box(a5,o*.993,1.214,t?-1.104:-.865,.289,t?.179:.129,.153),t){c(i,.237,2.035,.237,2.035,.087,.792,.009);for(let[e,t]of[[.28,1.235],[1.317,1.995]])c(n,e,t,e,t,.124,.713,.015);s(a5,-.928,.925,.48,.082),s(a5,1.118,2.043,.988,.046)}else c(1122604,.182,1.936,.117,1.347,.044,.884,.015),c(Z,.076,.241,.006,.178,.035,.895,.023),c(Z,1.203,1.284,.819,.905,.044,.886,.024),c(i5,l+.09,1.93,l+.09,1.93,.028,.034,.024),e.box(4804437,o*.631,1.656,.641,.045,.043,1.631),s(5509150,1.942,2.14,.954,.111,.91)}e.box(Z,0,.228,0,1.711,.113,4.35);for(let i of c5){e.grid(n,8,2,(e,t)=>_(i,e*2-1,r(.22,p(i*u),t)),i<0),e.grid(n,8,1,(e,t)=>{let n=e*2-1;return t?g(i,n,0):_(i,n,p(i*u))},i<0),e.grid(n,6,1,(e,t)=>g(i,e*2-1,t),i<0),v(a5,i,-1,1,.214,t?.221:.186,.016,8);for(let n of c5){let r=i*(t?1.792:1.849),a=i*u,o=t?.435:.4;e.quad(a5,[n*.94,.212,r],[n*.94,.212,a],[n*.94,o,a],[n*.94,.37,r],n===i),e.quad(a5,[n*.94,.212,a],_(i,n,.212,.016),_(i,n,o,.016),[n*.94,o,a],n===i)}}if(e.grid(n,6,2,(e,t)=>{let n=g(-1,2*e-1,1),i=g(1,2*e-1,1);return[n[0],n[1]+.042*(1-4*(e-.5)**2)*Math.sin(t*Math.PI),r(n[2],i[2],t)]},!0),y(o5,-1,-.923,.923,.045,.875,.016),v(Z,-1,-.543,.543,t?.566:.394,t?.298:.529,.022,6),v(Z,-1,-.68,.68,.283,.158,.037,6),t)for(let e of[.644,.716,.802])v(i5,-1,-.537,.537,e,.027,.039,4);else for(let e=-5;e<=5;e++)v(8686483,-1,.088*e-.014,.088*e+.014,.42,.471,.039,1);for(let e of c5)v(1514530,-1,e*.512,e*.998,t?.712:.771,.175,.032,5),v(0xfff3d9,-1,e*.58,e*.862,t?.763:.825,.049,.043),v(Z,-1,e*.688,e*.929,.384,.225,.033);if(v(i5,-1,-.069,.069,.691,.117,.052),b(-1,0,.523),t){for(let[e,t]of[[-.797,.132],[.235,.797]])y(Z,1,e,t,.057,.824,.013),y(o5,1,e+.029,t-.029,.089,.751,.027),y(Z,1,e+.056,t-.138,.143,.032,.039);for(let e of[-.836,.18,.836])v(a,1,e-.011,e+.011,.457,.66,.012,1),y(a,1,e-.011,e+.011,0,.961,.012);y(a,1,-.82,.82,.948,.023,.021);for(let t of c5)e.grid(5246234,1,2,(e,n)=>{let r=.843+.154*e;return[t*r*(.893-.057*n),.704+.851*n,2.164+.483*(1-r)-.025*n]},t<0),e.grid(4393751,2,2,(e,n)=>{let r=e===0?.997*(.893-.057*n):.942-.094*n;return[t*r,.704+.851*n,(e===1?2.092:2.16545)-.025*n]},t<0),v(0xb9c0c6,1,t*.724,t*.87,.57,.047,.023),y(4934994,1,t*.731,t*.893,.714,.055,.023);v(Z,1,-.677,.022,.861,.063,.024,4),v(0xbfc6cf,1,-.059,.059,.931,.115,.025),b(1,-.305,.756)}else{y(1319472,1,-.903,.903,.053,.847,.015),y(Z,1,-.103,.591,.128,.039,.033),e.box(a5,0,1.631,1.751,1.406,.047,.226),v(1642262,1,-.954,.954,.949,.132,.019,10);for(let e of c5)v(6295321,1,e*.422,e*.993,.924,.164,.035,6),v(Z,1,e*.587,e*.922,.405,.071,.02,3),v(8817297,1,e*.535,e*.881,.249,.115,.036,3),v(Z,1,e*.567,e*.847,.274,.062,.047,3);v(i5,1,-.058,.058,.956,.118,.043),v(Z,1,-.357,.357,.792,.035,.028),b(1,0,.69)}}var m5={wheelPair:d5,plate:function({matte:e,style:t},n,r){let i=Math.sign(r);function a(t,a,o,s,c,l){let u=i*(a-s/2),d=i*(a+s/2),f=n+o+c/2,p=f-c,m=r+i*l;e.quad(t,[u,p,m],[d,p,m],[d,f,m],[u,f,m])}e.box(Z,0,n,r,.55,.135,.025),a(0xf8f8ef,0,0,.52,.115,.016),a(870559,-.237,0,.044,.115,.02),a(s5,-.237,-.022,.013,.017,.021),a(0xe9c243,-.237,.021,.016,.011,.021),a(0xd19d3a,-.064,.021,.025,.024,.021),a(5329753,-.064,-.014,.029,.028,.021),a(0xdbe1df,-.064,-.014,.017,.017,.022);let o=[63,6,91,79,102,109,125,7,127,111],s={wagon:728,suv:346,van:482,courier:569,service:277,truck:619,sport:916,hatch:293,coupe:702,mini:161,pickup:589,offroad:274,bus:687,tanker:604,container:925,reefer:413,curtain:466,cargo:873}[t]||875,c=[113,115,0,118,56,...String(s).split(``).map(e=>o[e])];for(let[e,t]of c.entries()){let n=(e-3.5)*.054+.018;for(let e=0;e<7;e++){if(!(t&1<<e))continue;let r=[0,1,1,0,-1,-1,0][e]*.016,i=[2,1,-1,-2,-1,1,0][e]*.018;a(Z,n+r,i,r?.009:.034,r?.038:.009,.02)}}},headlightGlow:function(e,t,n,r,i=1){e.alpha??=[];for(let[a,o,s]of[[.414,.226,.45],[.549,.054,.43]]){let c=e.positions.length/3;e.positions.push(t,n,r),e.colors.push(1,.91,.72),e.alpha[c]=s;for(let s=0;s<16;s++){let l=-Math.PI*s/8;e.positions.push(t+a*i*Math.cos(l),n+o*i*Math.sin(l),r),e.colors.push(1,.655,.285),e.alpha[c+s+1]=0,e.indices.push(c,c+s+1,c+(s+1)%16+1)}}},rearSignal:f5,fenders:function({paint:e,matte:t},n,r,i,a=!1){let o=n.map(([e,t,n,r,i=t*.89])=>[e,t,n,r,i]);for(let[n,s]of[[-1.406,r],[1.408,i]]){let r=s+(a?.048:.029),i=e=>{let t=o.findIndex(t=>t[0]>=e),n=o[t-1],r=o[t];return r.slice(0,5).map((t,i)=>W.lerp(n[i],t,(e-n[0])/(r[0]-n[0])))},c=[];for(let e=0;e<=12;e++){let t=(e/12-.5)*Math.PI,a=i(n+r*Math.sin(t));a.push(s+r*Math.cos(t)),c.push(a)}let l=r+.025;c.unshift(i(n-l)),c.push(i(n+l)),o=o.filter(e=>Math.abs(e[0]-n)>l).concat(c).sort((e,t)=>e[0]-t[0]);for(let i of c5){t.grid(Z,c.length-1,1,(e,t,n)=>{let[r,a,o,,,s]=c[n];return[i*(a-.139),t?s??o:o-.007,r]},i>0);let o;for(let[l,u,d,,,f]of c){let c=f??d,p=W.clamp((l-n)/r,-1,1),m=a?.039:.018,h=[[i*(u-.14),c-.008,l],[i*(u+.014),c-.008,l],[i*(u+.017),c+m*Math.max(0,(c-s)/r),l+p*m]];o&&(t.quad(Z,o[0],o[1],h[1],h[0],i<0),(a?t:e).quad(a?2698288:0xd4d8de,o[1],o[2],h[2],h[1],i<0)),o=h}}}e.hull(s5,o);let s=i>.34&&!a&&n[3][1]>.96;for(let e of s?[-.91,.53]:[-.924,.183,.932]){let n=o.findIndex(t=>t[0]>=e),r=o[n-1],i=o[n],a=(e-r[0])/(i[0]-r[0]),[,s,c,l,u]=i.map((e,t)=>W.lerp(r[t],e,a)),d=[[s*.99,.205],[s*.984,.329],[s,.722],[s*.994,.762],[Math.min(s*.992,u+.048),.905],[u,.975]];for(let n of c5){let r=d.map(([t,r])=>[n*(t+.003),c+(l-c)*r,e-.045*(1-r)]),i=([e,t,n])=>[e,t,n+.007];for(let e=1;e<r.length;e++)t.quad(2632755,r[e-1],r[e],i(r[e]),i(r[e-1]),n<0)}}}},h5=new Map,g5=new Map;function _5({paint:e,matte:t,shiny:n,style:r,cab:i}){let a=!!i||E4.includes(r),o=r===`formula`,s=w4.includes(r)||C4.includes(r),c=a?1.31:o?.48:s?.89:.74,l=a?1.98:o?.54:r===`sport`?.81:r===`coupe`?.91:s||r===`suv`?1.105:.975,u=a?.88:o?.26:r===`sport`?.32:s?.76:r===`suv`?.55:.405;for(let r of[e,t,n]){if(!r)continue;let{colors:t,positions:o}=r;for(let s=0;s<o.length;s+=3){let d=Math.abs(o[s]),f=o[s+1],p=o[s+2],m=t[s],h=t[s+1],g=t[s+2];if(r===n&&f>l-.092&&g>.016&&g<.05&&h>m*1.52&&g>m*2){let e=W.smoothstep(f,l-.022,u+l),n=(.34+1.63*e)*(a||p<.1?1.11:.88);t[s]=m*n+.008*e,t[s+1]=h*n+.007*e,t[s+2]=g*n+.004*e;continue}let _=.53+.47*W.smoothstep(f,0,c);if(r===e){let e=W.smoothstep(d,.42,a?1.17:.86),t=W.smoothstep(f,l*.68,l*.97);_*=1+e*(.11*t-.105*(1-t))}else if(r===n&&f<c)continue;else a&&f>=1.15&&!i&&(_*=.79+.21*W.smoothstep(f,1.15,3.8));t[s]=m*_,t[s+1]=h*_,t[s+2]=g*_}}}function v5(e,t){let n=t?e+`:`+t:e;if(Sx.has(n))return Sx.get(n);let r=Tx,i=new u5,a=E4.includes(e),o=e===`formula`,s=e===`sport`,c=e===`wagon`;if(a){let n=new u5;c6({paint:n,matte:i,shiny:i,compact:!0,cab:t},m5,!0),i.include(n,Tx),bb(i,E4.indexOf(e),!1)}else if(S4.includes(e))o8({style:e,compact:!0,paint:i,shiny:i,matte:i},null,!0,r);else if(C4.includes(e))S8({style:e,compact:!0,paint:i,matte:i,shiny:i},null,r,!0);else if(o){i.hull(r,[[-2.6,.1,.13,.247],[-.642,.36,.102,.561],[.65,.361,.1,.957],[2.216,.174,.164,.42]],!0),i.box(Z,0,.16,-2.45,1.949,.112,.439),i.box(Z,0,.768,2.436,1.198,.124,.39),i.box(r,0,.911,2.585,1.182,.096,.18),i.box(a5,0,.32,2.151,.787,.304,.578),i.oval(0xffbf22,0,.7,.134,.153,.168,.17),i.box(1514274,0,.324,2.214,.986,.191,.431);for(let e of c5){i.box(r,e*.947,.216,-2.39,.039,.249,.42),i.box(Z,e*.127,.614,2.345,.052,.494,.115),i.rod(Z,[0,.785,-.313],[e*.243,.69,.195],.026);for(let t of[-1.742,1.806])for(let n of c5)i.rod(Z,[e*.164,.353,t+n*.397],[e*.72,.271,t],.04,4)}for(let e of c5)i.box(r,e*.587,.784,2.454,.048,.441,.467),i.box(r,e*.542,.33,.182,.48,.442,1.674)}else if(w4.includes(e)||e===`suv`)p5({paint:i,matte:i,shiny:i},w4.includes(e),r),(e===`courier`||e===`service`)&&T8(i,e,!0);else{let e=s?.822:c?.992:.972,t=s?1.218:c?1.487:1.404,n=s?1:c?.928:.944,a=s?2.34:c?2.402:2.373,o=s?.138:.174,l=s?.587:c?.782:.739,u=s?.867:c?.998:1.009,d=s?.707:c?.845:.833,f=s?-.403:c?-.437:-.294,p=s?.492:c?1.639:.799,m=s?.547:.64,h=s?-1.372:c?-1.199:-1.142,g=s?1.529:c?2.143:1.794,{lerp:_}=W;function v(e,t,r,i){return[-.412,-.371,-.248,0,.248,.371,.412].map(a=>[e+a,n*(1-.016*Math.abs(a)/.412),o,r+i*a,n*.857,Math.abs(a)>.4?0:t+Math.sqrt(.139-a*a)])}i.hull(r,[[.015-a,.684*n,o+.025,l,.681*n],[.119-a,.875*n,o+.021,l+.063,.758*n],[.298-a,.973*n,o+.012,l+.125,.821*n],...v(-1.406,.336,e-.026,.122),[0,n*(s?.918:.978),o,e+.022,.868*n],...v(1.408,.345,e+(s?.112:.055),.016),[a-.31,.976*n,o+.016,u+.047,.856*n],[a-.121,.882*n,o+.018,u+.023,.819*n],[a-.017,.672*n,o+.036,u,.701*n]],!0);let y=[[h,.819,e-.064,.748,e-.027],[f,.843,e-.011,m,t-.082],[f+.17,.84,e-.004,m-.01,t-.043],[p-.155,.837,e+.022,m-.01,t-.04],[p,.827,e+.035,m,t-.078],[g,.793,u-.036,s?.626:.716,u+.024]],b=(e,t)=>{let[n,,,r,i]=y[e];return[t*r,i+.035*(1-t*t),n]},x=(e,t)=>[t*y[e][1],y[e][2],y[e][0]];i.grid(r,4,3,(e,t,n,r)=>b(r+1,2*e-1),!0);for(let e of[0,4])i.grid(o5,4,1,(t,n,r,i)=>b(e+i,2*t-1),!0);let S=(e,t,n,r,o,s,c)=>{let l=(e,n)=>[e,o+n,t*(a+c)];i.quad(e,l(n,0),l(r,0),l(r,s),l(n,s),t*(r-n)<0)},C=s?.479:c?.603:.609,w=s?.334:.424;S(Z,-1,-.446,.446,o+.048,l-o-.235,.014),s||S(a5,-1,-.365,.365,l-.245,.183,.017),S(i5,-1,-.351,.351,l-.082,.019,.02),S(Z,1,-.711,.711,o+.029,.18,.018),s&&S(Z,1,-.706,.706,C-.096,.181,.019),S(s?a5:i5,1,-.704,.704,o+.209,.016,.02),s?(S(Z,1,-.723,.723,C-.099,.205,.014),i.box(Z,0,u+.167,a-.15,1.854,.041,.199,-.118),i.box(a5,0,u+.101,1.77,1.25,.04,.624,.154)):c&&i.box(r,0,t-.051,p+.085,1.354,.064,.186);for(let f of c5){let h=f===1?C:w;S(Z,f,-.292,.292,h-.074,.148,.023),S(0xe4e6e2,f,-.263,.263,h-.058,.116,.031),S(2377858,f,-.262*f,-.22*f,h-.058,.116,.033),S(4474959,f,-.17,.218,h-.019,.038,.033),S(i5,f,-.043,.043,(f===1?d:l-.13)-.035,.069,.024);for(let e=0;e<4;e++)i.quad(o5,x(e,f),x(e+1,f),b(e+1,f),b(e,f),f>0);i.rod(r,x(0,f),b(1,f),.033,4),s||i.rod(Z,[f*.845,e,.153],[f*m,t-.054,.078],.037,4);let g=b(4,f),v=x(5,f),y=x(4,f),T=y.map((e,t)=>_(e,v[t],c?.59:.32));if(i.quad(o5,y,T,g,y.map((e,t)=>_(e,g[t],.5)),f>0),i.quad(r,g,T,v,b(5,f),f<0),c){i.rod(i5,[f*.581,t-.008,-.238],[f*.575,t-.008,p-.136],.022,3);for(let e of[-.238,p-.136])i.box(a5,f*.576,t-.039,e,.039,.079,.094);i.rod(Z,[f*.848,e+.02,1.217],[f*.64,t-.054,1.105],.027,3)}i.box(r,f*.987,e+.084,s?-.884:-.801,.253,.107,.166),i.box(4608605,f*.987,e+.076,s?-.807:-.723,.201,.079,.022);for(let e of[-1.406,1.408])i.grid(a5,6,1,(t,r)=>{let i=Math.PI*t;return[f*(n-.008),_(o,.346+.364*Math.sin(i),r),e-.374*Math.cos(i)]},f>0);i.box(a5,f*n*.949,o+.025,0,.07,.092,2.035),s&&(i.box(Z,f*.482,u+.073,a-.162,.06,.22,.11,-.26),i.quad(Z,[f*.945,.317,.375],[f*.991,.718,.94],[f*1.001,.322,.96],[f*.968,.317,.69],f<0));for(let e of c5){let t=e>0,r=t?s?.075:c?.236:.284:s?.453:.381,o=t?d-.075:l-(s?.173:.19),u=[[r,.004],[.676,-.006],[.843,-.047],[.944,-.166]];i.grid(t?4589592:2503492,3,1,(r,i,s)=>{let[c,l]=u[s];return[f*n*c,o+(t?.059:.064)*r*r+(t?.146:.119)*i,e*(a+l)]},f*e<0)}if(S(Z,-1,f*.511,f*.7,o+.052,l-o-.297,.009),i.quad(Z,[f*.7,o+.052,-a-.009],[f*n*.86,o+.092,.081-a],[f*n*.86,l-.209,.081-a],[f*.7,l-.245,-a-.009],f>0),i.quad(Z,[f*.711,o+.029,a+.018],[f*n*.86,o+.084,a-.133],[f*n*.86,o+.219,a-.133],[f*.711,o+.209,a+.018],f<0),i.quad(Z,[f*.511,o+.052,-a-.009],[f*.511,o+.056,-a+.036],[f*.511,l-.245,-a+.036],[f*.511,l-.245,-a-.009],f<0),S(8751508,1,f*.516,f*.701,o+.071,.082,.026),S(Z,1,f*.532,f*.688,o+.084,.055,.03),!s)for(let t of[.026,.793])i.box(9016991,f*n*.986,e-.106,t,.016,.026,.173)}}let l=S4.includes(e)||C4.includes(e)?[]:a?[-6.963,-3.584,4.197,5.406,6.615]:o?[-1.742,1.806]:[-1.406,1.408],u=a?1.234:o?.984:s?1.017:.945;for(let t of l){let n=a?.498:o?.36:e===`suv`?.39:.341,r=a?.403:o?.37:.233;for(let c of c5){i.add(new lu(n,n,r,10).rotateZ(Math.PI/2).translate(c*(u-r/2),n,t),1119514);let l=(e,r,i=.006)=>[c*(u+i),n+e*n*Math.cos(r),t+e*n*Math.sin(r)],d=a||w4.includes(e),f=d?.585:s?.756:.67;i.add(new cu(f*n,10).rotateY(c*Math.PI/2).translate(c*(u+.004),n,t),o?2501425:d?8686482:4738132);for(let e=0;e<5;e++){let t=e*2*Math.PI/5;i.quad(o?0xffcc18:d?3685700:0xc2c9cf,l(d?.29:o?.48:.12,t-.41),l(f,t-.14),l(f,t+.14),l(d?.29:o?.48:.12,t+.41))}}}let d=i.finish();return Sx.set(n,d),d}function y5(e,t){let n=new u5,r=E4.includes(e),i=e===`formula`,a=w4.includes(e),o=e===`wagon`,s=e===`sport`,c=e===`suv`,l=e===`hatch`,u=e===`mini`,d=e===`coupe`,f=e===`pickup`,p=e===`offroad`,m=e===`bus`,h=a?1.93:c?1.685:o?1.52:s?1.2:l?1.445:u?1.547:d?1.318:1.43,g=a?1.02:c?1.105:s?.793:d?.921:.965,_=s?2.35:l?2.14:u?2.05:d?2.345:2.3,v=o||a||c||l||u;function y(e,t,r,i,a,o){let s=t-a/2,c=t+a/2;n.quad(e,[s,r,i],[c,r,i],[c,r+o,i],[s,r+o,i],i<0)}let b=(e,t,n,r,i,a)=>y(e?0xfff0ce:0xfb192c,t,n,r,i,a);function x(e,t,r,i,a,o,s,c){let l=(t,n)=>[s*t,e,n],u=(e,n)=>[c*e,t,n];for(let e of c5)n.quad(o5,l(e,r),l(e,i),u(e,o),u(e,a),e>0);n.quad(o5,l(-1,r),l(1,r),u(1,a),u(-1,a),!0),n.quad(o5,l(-1,i),l(1,i),u(1,o),u(-1,o))}if(r){let r=t===`tallCab`,i=t===`streamCab`,a=r?4:i?3.94:3.88;n.box(Tx,0,(a+.43)/2,-6.91,2.43,a-.43,2.58),y(1647409,0,1.92,-8.213,2.29,r?1.27:1.08),y(a5,0,.505,-8.219,r?1.64:i?1.53:2.31,1.34),y(i5,0,i?1.22:1.57,-8.232,i?.42:r?1.02:1.88,i?.41:.136),bb(n,E4.indexOf(e),!0);for(let e of[-.9,.9])b(!0,e,r?.87:i?.72:.69,-8.26,r?.36:.46,i?.16:.21),b(!1,e,.734,8.19,.49,.185)}else if(i)n.box(Tx,0,.32,0,1.32,.42,3.77),n.box(a5,0,.159,-2.445,1.94,.127,.477),n.box(Tx,0,.28,-2.208,.276,.162,.816),n.box(a5,0,.86,2.45,1.26,.29,.45),n.box(Tx,0,.742,.72,.44,.49,.5),b(!1,0,.303,2.53,.204,.188);else if(f||m||p){let e=f?.968:m?.931:.95,t=f?-2.46:m?-2.37:-2.22,r=f?2.46:m?2.37:2.17,i=m?.17:.247,a=m?1.06:1.17,o=m?-2.26:-1.13,s=f?.89:r,c=m?2:f?1.84:1.96;if(n.box(Tx,0,(a+i)/2,(t+r)/2,2*e,a-i,r-t),x(a-.035,c-.036,o,s,o+.39,s-.12,e*.94,e*.886),n.box(m?0xfff8ea:Tx,0,c-.044,(o+s+.33)/2,1.77,.102,s-o-.37),f)n.box(a5,0,a+.001,1.611,1.72,.035,1.409),n.box(Z,0,.362,2.46,1.91,.198,.087);else if(p)n.box(a5,0,2.044,.619,1.59,.131,2.39),n.add(new lu(.398,.398,.278,8).rotateX(Math.PI/2).translate(0,1.046,2.301),a5);else{n.box(0xf5ebd6,0,2.074,.136,1.53,.168,3.98),n.box(0xfff8ea,0,1.117,0,1.879,.14,4.76);for(let e of[-.703,.273,1.277])n.box(s5,0,1.549,e,1.763,.81,.096)}y(a5,0,.592,t-.02,.99,.328),y(0xe4e3df,0,.479,r+.02,.55,.124);for(let e of c5)b(!0,e*.682,m?.647:.797,t-.05,.395,.147),b(!1,e*.809,m?.619:.724,r+.041,.156,.332)}else{let e=s?1:u?.88:d?.955:.93;n.hull(Tx,[[-_,e*.87,.226,g-.143],[-1.42,e,.16,g],[1.76,e,.165,g+.025],[_,e*.9,.2,g-.027]],!0),x(g-.045,h-.027,a?-1.495:-1.152,a?.32:v?_-.145:1.77,-.32,a?.3:v?_-.73:.698,.824,.721),n.box(u?0xfff9ea:Tx,0,h-.028,v?(_-1.04)*.5:.194,1.45,.083,v?_-.383:1.04),l&&n.box(a5,0,h-.02,1.558,1.549,.081,.361),a&&(n.box(Tx,0,1.458,1.216,1.78,.896,2.112),n.box(o5,0,1.5,2.276,1.505,.589,.025)),y(a5,0,g-.612,-_-.02,.97,.366),y(0xe4e3df,0,g-.428,_+.02,.55,.124);for(let e of c5)b(!0,.666*e,g-.292,-_-.05,.432,.126),b(!1,(a?.792:.632)*e,g-.203,_+.035,a?.157:.498,a?.642:.12)}let S=r?[-6.94,-3.58,4.24,6.6]:i?[-1.74,1.806]:f||m?[-1.536,1.536]:l||d||u?[-1.314,1.301]:[-1.406,1.408];for(let e of S){let t=r?.505:c||f||p?.397:.347;n.box(1119516,0,t*.874,e,r?2.46:i?2:u?1.76:1.873,t*1.748,t*1.735)}let C=n.finish(),w=C.attributes.color,T=new Float32Array(w.count),E=new q;for(let e=0;e<w.count;e++){let t=E.fromBufferAttribute(w,e).getHex();t===Tx||E.r>0&&E.r===E.b&&E.g===0?T[e]=1:(t===0xfff0ce||t===0xfb192c)&&(T[e]=2)}return C.setAttribute(`treatment`,new ls(T,1)),C}function b5(e,t,n){let r=e+(n||``)+(t?`-compact`:``);return yx.has(r)||yx.set(r,function(e,t,n){if(n)return function(e,t,n){let r=t?`-compact`:``,i=n+r,a=e+r;if(!h5.has(i)){let e=new u5,r=new u5,a=new u5,o=new u5;c6({paint:e,matte:r,shiny:a,lights:o,compact:t,cab:n},m5),_5({paint:e,matte:r,shiny:a,cab:n});let s=new u5;s.include(e,Tx),s.include(r),s.include(a),h5.set(i,{paint:s.finish(),lights:o})}if(!g5.has(a)){let n=new u5,r=new u5,i=new u5,o=new u5;(function(e,t){T6(e),function(e,t){let{compact:n,matte:r,shiny:i,lights:a}=e;r.box(sb,0,.79,-5.24,1.386,.359,5.36),r.box(lb,0,1.073,1.36,2.528,.163,13.473),r.add(new lu(.502,.502,.297,n?10:20).translate(-.41,.701,1.558),cb);for(let e of[1.32,1.796]){r.box(lb,-.41,.536,e,.984,.043,.063);for(let t of[-.89,.07])r.box(ub,t,.785,e,.034,.502,.043)}for(let n of _b)t(e,n,1.234,.498,.403),r.box(sb,0,.512,n,1.97,.183,.199);for(let e of gb){let t=e*1.253;r.box(cb,e*.557,.906,1.17,.142,.289,13.32);for(let i of _b){let a=n?9:18;r.add(new df(.511,.582,a,1,-.12,Math.PI+.24).rotateY(e*Math.PI/2).translate(t,.498,i),i===_b[0]?lb:cb),r.grid(cb,a,1,(t,n)=>{let r=Math.PI*t;return[e*(1.253-n*.464),.498+.552*Math.sin(r),i+.552*Math.cos(r)]},e<0)}r.box(lb,e*1.022,.672,-5.151,.422,.662,1.892),i.box(db,e*1.206,.676,-5.15,.064,.576,1.747);for(let n of[-5.735,-4.573])r.box(cb,e*1.231,.675,n,.056,.61,.087),i.box(ub,t,.675,n,.019,.604,.042);r.box(sb,e*1.03,.473,-2.994,.431,.641,.056),r.box(cb,e*1.02,.475,7.212,.445,.65,.082);let o=(t,n,r)=>[e*(.8+.442*t),.151+.489*n,7.312-.061*n+r];r.grid(sb,1,1,(e,t)=>o(e,t,0),e<0),i.grid(ub,1,1,(e,t)=>o(e,.954+.044*t,.003),e<0);for(let t=0;t<3;t++)r.grid(2633268,1,1,(e,n)=>o(.125+t*.31+.114*e,.28+.663*n,.004),e<0),r.grid(t===1?fb:0xbc1721,1,1,(e,n)=>o(.118+t*.246+.207*e+.093*n,.067+.113*n,.004),e<0);r.box(ub,e*.813,.655,-2.233,.166,.688,.226),r.box(lb,e*.813,.278,-2.233,.352,.096,.382);for(let t of[-1.905,.379,3.126])r.box(lb,e*1.108,.732,t,.071,.586,.096);for(let t of[.507,.774])r.box(db,e*1.171,t,.67,.085,.131,5.564),n||r.box(ub,e*1.206,t-.042,.67,.024,.021,5.548);for(let n=0;n<6;n++){let i=-5.15+n*2.613;r.box(sb,t,1.072,i,.037,.086,.173),a.box(0xffaa29,e*1.273,1.074,i,.018,.042,.118)}if(!n){r.box(cb,e*1.028,.642,2.402,.351,.507,1.392),r.box(lb,e*1.211,.643,2.407,.026,.434,1.277);for(let t of[1.907,2.806])i.box(db,e*1.234,.777,t,.033,.062,.105);r.box(sb,e*1.008,.637,4.783,.444,.314,.048)}}}(e,t.wheelPair),e.variant?ob(e,e.variant,vb):function(e){let{compact:t,matte:n,shiny:r,lights:i}=e;n.box(fb,0,2.525,1.329,2.47,2.754,13.49),n.box(db,0,3.916,1.339,2.548,.067,13.568),n.box(lb,0,2.517,8.073,2.529,2.762,.049);let a=(e,t,n,r,i,a,o)=>e.quad(t,[n-a/2,r-o/2,i],[n+a/2,r-o/2,i],[n+a/2,r+o/2,i],[n-a/2,r+o/2,i]);for(let e of gb){let o=e*1.249;n.box(ub,o,1.177,1.302,.041,.067,13.386),n.box(db,o,3.843,1.306,.043,.115,13.413),n.box(ub,o,3.81,1.306,.046,.023,13.413);for(let e of[-5.391,8.035])n.box(db,o,2.488,e,.045,2.731,.115);let s=(t,r,i,a,o,s=1.242)=>{let c=e*s;n.quad(t,[c,i,r],[c,i,r+a],[c,i+o,r+a],[c,i+o,r],e>0)};for(let e=0;e<12;e++){let n=-5.322+e*1.106;s(0xc9d1d2,n,1.452,.011,2.337),s(0xffc040,n,1.228,1.028,.035,1.248),t||s(0xffffff,n+.012,1.451,.014,2.337)}let c=(t,r,i,a)=>n.quad(t,[o,r,-5.329],[o,r,7.964],[o,r+i,7.964],[o,r+i+a,-5.329],e>0);c(pb,1.319,.193,.272),c(mb,1.816,.066,-.012),vb(n,(t,n)=>[e*1.251,2.472+n*.916,1.329-e*(t-3.065)*.916]);let l=e*.614;n.box(fb,l,2.496,8.101,1.166,2.637,.047),a(n,0xc71d25,e*1.163,2.5,8.13,.041,2.579);for(let e of[1.212,3.771])a(n,0xc71d25,l,e,8.13,1.118,.041);for(let i of[.139,.987]){let a=e*i;r.path(db,[[a,1.153,8.168],[a,3.872,8.168]],.023,t?5:9);for(let e of[1.236,2.092,3.184,3.739])n.box(ub,a,e,8.154,.093,.076,.044),t||r.box(db,a,e,8.191,.053,.085,.021);let o=e*(i>.5?-1:1);n.box(cb,a+o*.091,1.429,8.162,.232,.098,.049),r.box(db,a+o*.108,1.433,8.198,.219,.039,.037),t||n.box(ub,a+o*.173,1.435,8.218,.041,.086,.042)}for(let i of[1.442,2.102,2.903,3.609])if(n.box(ub,e*1.153,i,8.151,.183,.069,.042),r.box(db,e*1.229,i,8.175,.049,.122,.062),!t){a(r,db,e*1.122,i,8.174,.132,.052);for(let t of[1.084,1.16])a(n,cb,e*t,i,8.177,.018,.017)}a(n,0xcd1220,l,1.782,8.134,.586,.195),a(n,0xffb521,l,1.782,8.137,.496,.119),a(n,pb,l,2.386,8.134,1.075,.118),a(n,mb,l,2.469,8.134,1.075,.032);for(let e of[1.554,1.986,2.607,3.291,3.62])a(n,0xc0c8cc,l,e,8.126,1.094,.009),a(n,0xfffffd,l,e+.011,8.126,1.094,.008);for(let i of[.139,.987]){let o=e*i;a(n,9674663,o-.018,2.503,8.127,.059,2.539);for(let e of[1.185,3.832])n.box(lb,o,e,8.162,.082,.093,.069),r.box(db,o,e,8.183,.051,.056,.052);if(!t)for(let e of[1.236,2.092,3.184,3.739])for(let t of[-.037,.037])a(n,sb,o+t,e,8.178,.009,.01)}a(i,hb,e*1.164,3.902,8.131,.114,.048)}vb(n,(e,t)=>[(e-3.92)*.355+Math.sign(e-3.92)*.143,2.785+t*.355,8.138],!0)}(e),yb(e,t)})({style:e,variant:E4.indexOf(e),compact:t,matte:n,shiny:r,lights:i,indicator:o},m5),_5({matte:n,shiny:r,style:e}),g5.set(a,{matte:n.finish(),shiny:r.finish(),indicator:o.finish(),lights:i})}let o=h5.get(i),s=g5.get(a),c=new u5;return c.include(o.lights),c.include(s.lights),{...s,paint:o.paint,lights:c.finish()}}(e,t,n);let r={style:e,compact:t,paint:new u5,matte:new u5,shiny:new u5,lights:new u5,indicator:new u5};return e===`formula`?function(e){let{paint:t,matte:n,shiny:r,lights:i,compact:a}=e,o=0xffca21,s=1119516,c=a?8:16;n.hull(1316896,[[-1.196,.665,.069,.141],[-.782,.841,.056,.166],[.735,.825,.056,.146],[1.731,.49,.061,.209]],!0),t.hull(s5,[[-2.641,.054,.163,.224],[-2.583,.103,.139,.264],[-1.77,.167,.192,.396],[-.762,.342,.106,.587],[.615,.371,.103,.586],[1.258,.319,.128,.52],[2.236,.151,.166,.42]]),t.hull(s5,[[.398,.193,.51,.996],[.621,.238,.454,1.021],[1.14,.211,.397,.81],[1.984,.136,.308,.5]]),n.box(a5,0,1.041,.576,.284,.044,.06),r.box(0xf4c933,0,1.067,.576,.177,.039,.054),r.rod(2435116,[0,.966,.724],[0,.556,1.846],.043),r.rod(2566961,[0,.515,1.839],[0,.515,2.143],.092,10),n.rod(Z,[0,.515,2.137],[0,.515,2.149],.071,10);let l=(e,t,n)=>[.146*t*Math.cos(e*2*Math.PI),.846+.109*t*Math.sin(e*2*Math.PI),n];n.grid(Z,c,2,(e,t)=>l(e,t,.368-.028*t)),r.grid(o,c,1,(e,t)=>l(e,1+.085*t,.34+.001*t)),t.grid(s5,c,2,(e,t)=>l(e,1.085+.071*t,.341+.063*t*t));for(let e of c5){let t=(t,n)=>{let r=.684+.912*t,i=r<1.14?.238-.027*(r-.621)/.519:.211-.075*(r-1.14)/.844;return[e*(i+.002),.905-t*.319-(.058-.025*t)*n,r]};if(n.grid(s,6,1,t),r.grid(o,6,1,(e,n)=>t(e,1+.28*n)),!a)for(let t=0;t<5;t++)n.rod(Z,[e*(.237-t*.003),.703-t*.016,.66+t*.051],[e*(.235-t*.003),.622-t*.014,.603+t*.051],.011)}n.oval(Z,0,.588,.018,.272,.051,.485);let u=(e,t,n=1)=>[.153*n*Math.sin(e)*Math.cos(t),.696+.168*n*Math.sin(t),.134-.17*n*Math.cos(e)*Math.cos(t)];r.grid(o,c,8,(e,t)=>u(e*2*Math.PI,(t-.5)*Math.PI)),r.grid(1581880,c,3,(e,t)=>u((e-.5)*3.65,t*.56-.145,1.024)),n.grid(s5,c,1,(e,t)=>u(e*2*Math.PI,.425+.12*t,1.02)),n.grid(0xc42824,c,1,(e,t)=>u(e*2*Math.PI,-.25-.15*t,1.02));let d=[[-2.641,.226],[-2.583,.266],[-1.77,.398],[-.762,.589],[-.435,.588]];for(let[e,t,r]of[[.055,s,0],[.016,o,.002]])n.grid(t,1,4,(t,n,i,a)=>[(t*2-1)*e,d[a][1]+r,d[a][0]]);function f(e,t,n,i,s,l,u,d,f){let p=(e,t)=>{let r=e*2-1,a=1-Math.abs(2*t-1),o=Math.sin(a*Math.PI);return[n*r,i+d*r*r+u*a*a-.019*o+(t>.5?-.019:.013)*o,s+l*a+f*r*r]};e.grid(t,c,a?4:8,p),r.grid(o,c,1,(e,t)=>p(e,.447+.053*t))}n.rod(Z,[0,.56,-.417],[0,.785,-.313],.026),f(n,s,.591,.713,2.214,.358,.104,.085,.043),f(t,s5,.592,.843,2.47,.182,.129,.027,.02),f(n,Z,.567,.312,2.135,.291,.083,.05,.034);for(let e=0;e<3;e++)f(e===2?t:n,e===2?s5:s,.953,.08+.047*e,-2.698+.13*e,.181-.018*e,.048+.02*e,.026,.067);n.rod(a5,[0,.751,2.316],[0,.959,2.595],.026),r.rod(i5,[0,.795,2.354],[0,.977,2.616],.009),n.box(Z,0,.217,2.164,1.089,.092,.605,-.293),n.box(1909029,0,.125,2.168,1.051,.058,.526,-.103);for(let e=-2;e<=2;e++)n.box(Z,e*.196,.193,2.249,.029,.163,.474);n.box(a5,0,.393,2.399,.183,.204,.18);for(let e=0;e<4;e++)i.box(0xff293a,0,.342+e*.031,2.497,.128,.023,.021);for(let e of c5){let l=[[-.69,.526,.185,.411,.115],[-.645,.53,.253,.414,.161],[-.44,.535,.29,.409,.198],[-.126,.529,.29,.38,.208],[.31,.487,.265,.321,.171],[.78,.42,.229,.253,.12],[1.253,.36,.19,.207,.076]],u=(t,n,r=1)=>{let[i,a,o,s,c]=l[n],u=e=>Math.sign(e)*Math.abs(e)**.668;return[e*(a+o*u(Math.cos(t))*r),s+c*u(Math.sin(t))*r,i]};t.grid(s5,c,6,(e,t,n,r)=>u(e*2*Math.PI,r)),n.grid(Z,c,1,(e,t)=>u(e*2*Math.PI,0,t)),n.grid(s,c,1,(e,t)=>u(e*2*Math.PI,6,t)),r.grid(o,c,1,(e,t)=>u(e*2*Math.PI,0,.916+.084*t));let d=(e,t)=>{let n=(e+2*Math.PI)*c/(Math.PI*2),r=Math.floor(n),i=u(r*Math.PI*2/c,t,1.012),a=u((r+1)*Math.PI*2/c,t,1.012);return i.map((e,t)=>W.lerp(e,a[t],n-r))};n.grid(s,5,6,(e,t,n,r)=>d(.37-.81*e-.044*r,r)),r.grid(o,1,6,(e,t,n,r)=>d(.546-.157*e-.044*r,r)),r.grid(o,1,6,(e,t,n,r)=>d(-.49-.094*e-.044*r,r)),n.path(Z,[[.561*e,.128,-1.19],[.822*e,.14,-.783],[.824*e,.142,.713],[.582*e,.162,1.365]],.023);for(let t=0;t<(a?3:6);t++)n.box(a5,e*.54,.588-t*.014,-.156+t*.072,.203,.012,.032,.194);n.path(Z,[[0,.785,-.313],[e*.14,.796,-.287],[e*.236,.786,-.152],[e*.267,.693,.247],[e*.264,.603,.457]],.025,a?5:8),n.rod(Z,[e*.306,.562,-.382],[e*.598,.616,-.421],.017),r.box(a5,e*.614,.638,-.421,.171,.083,.1);let f=(i,a,c,l,u,d)=>{let f=(t,n,r=0)=>[e*(i+r),a+l*n,c+u*(e>0?1-t:t)+n*d];t.grid(s5,1,1,(e,t)=>f(e,t)),n.grid(s,1,1,(e,t)=>f(e,t*.25,.002)),r.grid(o,1,1,(e,t)=>f(e,.25+.085*t,.002));let p=(e,t,n,i,a=0)=>r.quad(s5,f(e,t,.004),f(e+n,t,.004),f(e+n+a,t+i,.004),f(e+a,t+i,.004));p(.298,.411,.068,.454,.053),p(.487,.78,.239,.085),p(.492,.411,.072,.37,.159)};if(f(.953,.088,-2.642,.259,.46,.075),f(.602,.536,2.205,.466,.481,.006),n.box(Z,e*.584,.769,2.662,.046,.428,.059),!a)for(let t=0;t<3;t++)n.rod(s,[e*(.35+.19*t),.11,-2.54],[e*(.35+.19*t),.282,-2.26],.009);n.box(Z,e*.12,.612,2.345,.041,.491,.112),i.box(0xff293a,e*.586,.779,2.693,.036,.243,.014);for(let t of[-1.742,1.806])for(let r of c5)n.rod(Z,[e*.124,.24,t+r*.404],[e*.745,.271,t],.037),n.rod(Z,[e*.157,.382,t+r*.274],[e*.741,.424,t],.027)}d5(e,-1.742,.984,.354,.312,!0),d5(e,1.806,.984,.364,.402,!0),f5(e,.51,.834,2.716)}(r):S4.includes(e)?function(e,t){o8(e,t,!1,0xffffff)}(r,m5):C4.includes(e)?function(e,t){S8(e,t,g8,!1)}(r,m5):w4.includes(e)||e===`suv`?(function(e,t,n){let{paint:r,matte:i,shiny:a,lights:o,compact:s}=e,{wheelPair:c,plate:l,headlightGlow:u,rearSignal:d}=n,f=(e,t)=>s?t:e,p=(e,t,n,r,i=.006)=>e.path(t,Array.from({length:n+1},(e,t)=>r(t/n)),i,f(5,3)),m=t?.341:.39,h=[-1.406,1.408],g=m+.043,_=2.14,v=t?1.865:1.635,y=t?-1.494:-1.155,b=e=>(t?1.073:1.116)+.044*cx(e,y,_)-(t?.133:.113)*(1-cx(e,-2.14,y)),x=(e,n)=>{let r=n/b(e),i=1-cx(Math.abs(Math.abs(e)-1.407),.27,.64);return(t?.929:.918)+i*(t?.006:.022)-.023*cx(Math.abs(e),1.85,_)-.073*(1-cx(n,.21,.38))-.039*cx(r,.875,1)-.015*Math.exp(-vx((r-.56)*5))+.009*Math.exp(-vx((r-.83)*23))},S=e=>X(y,t?-.735:-.312,e)+.047*e*(1-e),C=e=>X(_,t?2.085:1.603,e)+.18*e*(1-e),w=(e,n)=>x(e,b(e))-(t?.079:.148)*n*(.68+.32*n),T=(e,t,n,r=0)=>[e*(w(t,n)+r),X(b(t),v,n),t],E=(e,n,r,i=0)=>{let a=e>0?C(r):S(r),o=e>0?t?.108:.079:.126;return[n*w(a,r),X(b(a),v,r)+.027*(1-n*n),a+e*(o*(1-n*n)+i)]},D=(e,t,n,r=0)=>{let i=.176-.034*t*t-.142*t**6,a=.051*(1-cx(n,.22,.38))+.031*cx(n,.86,b(e*_));return[t*x(e*_,n),n,e*(_+i*(1-a/.176)+r)]},O=(e,t,n,r=0)=>[e*(x(t,n)+r),n,t],k=f(14,9),A=[-2.14,-1.96];for(let e of h){A.push(e-g-.039,e-g-.015);for(let t=0;t<=k;t++)A.push(e+g*Math.sin(Math.PI*(t/k-.5)));A.push(e+g+.015,e+g+.039)}A.push(-.71,0,.68,1.96,_),A.sort((e,t)=>e-t);let j=e=>{let t=Math.abs(e-(e>0?h[1]:h[0]));return t>g+.002?.227:m+Math.sqrt(Math.max(0,g*g-t*t))},M=s?[0,.17,.42,.71,.85,1]:[0,.155,.245,.403,.62,.753,.864,.946,1];for(let e of _x){r.grid(lx,A.length-1,M.length-1,(t,n,r,i)=>{let a=A[r];return O(e,a,X(j(a),b(a),M[i]))},e>0);for(let t of h){i.box(ux,e*.689,m+.138,t,.033,m*2-.034,g*2+.13);let n=(n,r)=>{let i=Math.PI*(n-.5),a=g+.038*r;return O(e,t+a*Math.sin(i),m+a*Math.cos(i),.014-.007*r)};i.grid(ux,k,1,(t,r)=>{let[i,a,o]=n(t,0);return[i-e*.231*r,a-.009*r,o]},e>0),i.grid(2632496,k,1,n,e>0);for(let n of _x)i.grid(2632496,1,3,(r,i)=>{let a=t+n*(g+.04*r);return O(e,a,X(.22,m+.005,i),.018-.005*r)},e*n>0)}let n=1.407-g+.005;i.grid(dx,6,3,(t,r)=>O(e,X(-n,n,t),.22+r*(m-.219),.021),e>0),i.box(ux,e*.875,.235,0,.104,.085,1.926),a.box(t?5330266:fx,e*.928,.296,0,.019,.027,1.847);for(let n of t?[-.963,.146,.967]:[-.938,.172,.946])p(i,2697773,f(10,6),r=>O(e,n-.047*(1-r),X(.35,t&&n>.9?.981:b(n),r),.005),.006)}i.box(ux,0,.227,0,1.56,.092,3.98);for(let e of _x){let t=b(e*_),n=f(20,12);r.grid(lx,n,M.length-1,(n,r,i,a)=>D(e,2*n-1,X(.227,t,M[a])),e<0),r.grid(lx,n,f(5,3),(n,r)=>{let i=n*2-1,a=D(e,i,t),o=E(e,i,0),s=X(e*_,e>0?_:y,r);return[x(s,b(s))*i,b(s)+.027*(1-i*i)*r+(e<0?.02*Math.sin(r*Math.PI)*(1-i*i):0),X(a[2],o[2],r)]},e<0),r.grid(lx,n,f(5,3),(t,n)=>E(e,t*2-1,n),e<0)}for(let e of _x)r.grid(lx,f(13,8),f(5,3),(t,n)=>T(e,X(S(n),C(n),t),n),e>0);let N=(e,n)=>{let r=X(S(1),C(1),n);return[e*w(r,1),v+(1-e*e)*(.027+.046*Math.sin(n*Math.PI)),r+(1-e*e)*X(-.126,t?.108:.079,n)]};r.grid(lx,f(13,9),f(9,5),(e,t)=>N(e*2-1,t),!0);for(let e of _x){if(t)for(let t of[.21,.47,.74])p(r,0xe5e6e9,f(9,5),n=>N(e*t,.09+n*.85),.013);else{let t=t=>{let[n,r,i]=N(e*.87,.068+.82*t);return[n,r+.03*Math.sin(Math.PI*t)**.38,i]};p(i,dx,f(12,7),t,.024),p(a,px,f(12,7),e=>{let[n,r,i]=t(e);return[n,r+.012,i]},.014)}s||p(i,2632494,10,t=>N(e*.956,.05+.91*t))}function P(e,t,n,r,o,s=!1){for(let[s,c,l,u]of[[i,ux,0,.011],[a,o,.036,.018]])s.grid(c,n,r,(t,n)=>{let r=.031*Math.max(0,1-12*Math.min(t,1-t)),i=.022*Math.max(0,1-8*Math.min(n,1-n))+.46*l;return e(X(i,1-i,t),X(r+l,1-r-l,n),u)},t);s&&p(a,fx,n,t=>e(t,.007,.022),.009)}let F=(e,t,n)=>E(-1,(e*2-1)*X(.937,.922,t),.018+.924*t,n);P(F,!0,f(14,8),f(5,3),1452857);for(let e of _x){p(i,ux,5,t=>F((e>0?.459:.028)+.395*t,.086-.027*t,.029),.009);let n=(t,n,r)=>{let i=.023+.907*n;return T(e,X(S(i)+.064,.126-.039*i,t),i,r)};if(P(n,e>0,f(9,6),f(5,3),1452857,!t),t||i.grid(ux,2,4,(t,n)=>{let r=.024+.905*n;return T(e,X(.096-.041*r,.232-.051*r,t),r,.021)},e>0),t){p(i,ux,4,e=>n(.218*(1-e),.018+.289*e,.025),.014);for(let[t,n]of[[.205,1.268],[1.317,2.025]]){let i=(r,i,a)=>{let o=.055*Math.abs(2*i-1)**10;return T(e,X(t+o,n-o,r),.073+.786*i,a)};r.grid(0xccccce,4,6,(e,t)=>i(e,t,.013),e>0),r.grid(0xf8f8fa,4,6,(e,t)=>i(.025+e*.95,.031+.938*t,.019),e>0)}p(i,dx,8,t=>O(e,1.15+.918*t,1,.013),.024),p(a,5461595,8,t=>O(e,1.15+.918*t,1,.029),.009);for(let t of[.149,1.29])p(i,2237740,5,n=>T(e,t,.957*n,.008));p(i,2237740,6,t=>O(e,.967+.323*t,X(.965,b(1.29),t),.017));for(let[t,n]of[[-.897,.918],[1.824,2.127]])i.grid(dx,6,1,(r,i)=>O(e,X(t,n,r),.456+.094*i,.014),e>0)}else{let t=(t,n,r)=>{let i=.03+.898*n;return T(e,X(.174-.053*i,C(i)-.174-.089*i*i,t),i,r)};P(t,e>0,f(12,8),f(5,3),mx,!0);for(let[n,r]of[[.612,.677]])i.grid(ux,1,4,(e,i)=>t(X(n,r,e),.016+.964*i,.026),e>0);p(a,fx,6,e=>t(1,e,.024),.011),p(a,fx,8,e=>t(e,1,.024),.009),p(a,fx,8,e=>n(e,1,.024),.009)}if(t)i.box(dx,e*.937,.996,1.975,.025,.077,.188),a.box(7831169,e*.951,.998,1.985,.006,.019,.118);else for(let[t,n]of[[-.921,.124],[.149,.889]]){let i=(r,i)=>{let a=X(t,n,r)+.007*i,o=.526+.053*a+[0,.012,.026,.057][i];return O(e,a,o,[-.008,.012,.015,-.012][i])};r.grid(0xc3c8cc,4,1,(e,t,n,r)=>i(e,r),e>0),r.grid(lx,4,2,(e,t,n,r)=>i(e,r+1),e>0)}for(let n of t?[.004,.34]:[.017,.787]){let[o,s]=O(e,n,.937,.012);i.grid(2500657,f(9,6),2,(t,r)=>{let i=Math.sin(Math.PI*t)**.52;return O(e,n+(t-.5)*.212,s+(r-.5)*.066*i,.011)},e>0),(t?i:r).grid(t?dx:lx,f(8,5),4,(t,r)=>{let i=Math.sin(Math.PI*t)**.54;return[o+e*(.021*i-.009+.018*Math.sin(Math.PI*r)),s+.006+(r-.5)*.032,n+.18*(t-.5)]},e>0),t||a.box(fx,o+e*.029,s+.008,n,.006,.007,.098)}let o=t?-1.09:-.861,c=t?1.227:1.209;i.rod(ux,[e*.85,c-.096,o],[e*1.013,c,o],.034),i.oval(dx,e*1.035,c,o,.131,t?.121:.074,.089),a.oval(6516347,e*1.039,c,o+.054,.114,t?.104:.058,.042),s||r.oval(lx,e*1.037,c+.023,o-.018,.127,t?.105:.059,.077),a.box(px,e*1.131,c-.011,o-.05,.054,.013,.022)}let I=(e,t,n,r,i,a,o,s,c,l=6,u=1)=>{let d=(e,t)=>typeof e==`function`?e(t):e;e.grid(t,l,u,(e,t)=>D(n,r*X(i,a,e),X(d(o,e),d(s,e),t),c),r!==n)},L=(e,t,n,r,i,a,o,s,c,l,u)=>{e.grid(t,3,3,(e,t)=>{let d=D(n,r*i,X(a,o,t),s),f=O(r,n*_,X(c,l,t),u),p=.009*Math.sin(Math.PI*e);return[X(d[0],f[0],e)+r*p,X(d[1],f[1],e),X(d[2],f[2],e)+n*p]},n!==r)},R=(e,t,n)=>{let r=Math.sign(t);a.oval(px,0,e,t,n,n,.019),i.oval(ux,0,e,t+.01*r,n*.866,n*.866,.014);let o=(i,a)=>[i*n,e+n*a,t+.026*r];for(let e of _x)a.rod(px,o(0,-.52),o(e*.55,.39),.006),s||a.rod(px,o(e*.55,.39),o(0,.12),.004)};for(let e of _x){let n=f(16,10);I(i,dx,e,1,-1,1,.215,t?.437:.401,.016,n,3),I(i,ux,e,1,-1,1,.195,.242,.029,n);for(let n of _x){let r=t?.437:.401;if(i.grid(dx,4,3,(t,i)=>{let a=X(1.407+g-.002,_,t);return O(n,e*a,X(.215,X(m,r,t),i),.018)},n*e>0),L(i,dx,e,n,1,.215,r,.016,.215,r,.018),!s)for(let r of[.33,.765]){let[a,o,s]=D(e,r*n,t?.387:.449,.027);i.oval(4737098,a,o,s,.015,.015,.01)}}}if(t){let t=(e,t,n)=>{if(t<=b(_))return D(1,e,t,n);let r=(t-b(_))/(v-b(_));return E(1,e,r,n)},n=(e,n,r)=>p(i,2435115,f(12,7),i=>t(e,X(n,r,i),.011),.008);n(.184,.458,1.832);for(let e of _x){let r=e<0?-.797:.235,c=e<0?.132:.797,l=(e,t,n)=>E(1,X(r,c,e),.064+.804*t,n);if(P(l,!1,f(8,5),f(5,3),mx),!s)for(let e=1;e<=7;e++)a.grid(3487289,6,1,(t,n)=>l(.048+.904*t,.11*e+.005*n,.023));p(i,ux,5,e=>l(.19+.651*e,.092+.029*e,.031),.012),p(i,dx,4,e=>l(.38+.49*e,.121-.052*e,.037),.009),n(e*.838,.463,1.747),p(i,3422267,3,n=>t(e*(.838-.071*n*n),1.747+.075*n,.013));for(let n of[.611,1.647]){let[r,o,s]=t(e*.838,n,.016);i.box(dx,r,o,s-.037,.134,.045,.119),a.box(fx,r,o,s+.021,.124,.038,.031),i.box(dx,r,o,s+.037,.016,.047,.021)}let u=(t,n,r)=>{let i=cx(n,.778,1.722);return[e*t*(.893-.069*i),n,2.151+.483*(1-t)-.025*i+r]},d=(t,n,r,i,a,o,s,c=4)=>{t.grid(n,2,c,(e,t)=>u(X(r,i,e),X(a,o,t),s),e<0)};for(let n of[.842,.999])i.grid(3155241,n<.9?1:3,10,(r,i)=>{let a=.717+.844*i,o=u(n,a,.024),s=(a-b(_))/(v-b(_)),c=n<.9?t(e*n,a,-.012):s<=0?O(e,2.1020000000000003,a,.017):T(e,C(s)-.038,s,.018),l=o.map((e,t)=>X(e,c[t],r));return n>.9&&(l[0]+=e*.037*Math.sin(Math.PI*r)),l});d(i,ux,.842,.999,.717,1.561,.024,10),d(a,hx,.851,.993,.733,1.539,.034,10),d(o,gx,.953,.978,.756,1.507,.046,9),d(o,gx,.863,.884,1.201,1.513,.051);for(let e of[.764,.852,1.226,1.325,1.425])d(o,0xf51622,.869,.959,e,e+.044,.051,1),s||d(o,0xff653b,.88,.938,e+.007,e+.015,.055,1);if(d(a,0xbcbcc2,.866,.951,.977,1.041,.051,1),d(a,7414059,.871,.946,1.051,1.139,.048,2),I(o,0xbf1624,1,e,.615,.838,.283,.317,.045,4),p(i,ux,5,n=>t(e*.827*n,.457,.019),.008),!s)for(let t=0;t<4;t++)I(a,px,1,e,.45+t*.047,.481+t*.047,.807,.843,.021,1)}p(i,3421496,f(12,8),e=>t(X(-.768,.768,e),1.822,.011),.008),i.box(dx,0,1.844,2.214,.427,.051,.035),o.box(0xde1120,0,1.846,2.236,.368,.022,.013),i.box(ux,-.31,.882,2.323,.602,.044,.068),a.box(4343630,-.31,.898,2.36,.497,.019,.016),i.box(ux,.264,.898,2.326,.163,.077,.031),i.box(3948609,.274,.901,2.347,.129,.034,.022);let r=i.positions.length;l(e,.756,2.347);for(let e=r;e<i.positions.length;e+=3)i.positions[e]-=.305;if(R(.987,2.316,.064),I(i,ux,1,1,-.723,.723,.356,.428,.035,12),!s)for(let e=-13;e<=13;e++)I(i,4079940,1,1,e*.05-.007,e*.05+.007,.363,.42,.04,1)}else{let t=(e,t,n)=>E(1,(2*e-1)*X(.93,.88,t),.028+.886*t,n);if(P(t,!1,f(13,8),f(6,3),mx),!s){for(let e=1;e<=8;e++)a.grid(3748913,8,1,(n,r)=>t(.04+.92*n,.089*e+.003*r,.026));p(i,ux,9,e=>t(.443+.393*e,.112+.025*e,.037),.011),p(i,3158839,7,e=>t(.527+.255*e,.077+.059*e,.046),.014)}let n=(e,t,n)=>{let r=e*2-1,i=E(1,r*.964,.96);return[i[0],i[1]+n-.022*t,i[2]+.217*t-.041*r*r*t]};r.grid(lx,12,2,(e,t)=>n(e,t,.026)),i.grid(ux,12,2,(e,t)=>n(e,t,-.014),!0),i.grid(dx,12,1,(e,t)=>n(e,1,X(-.014,.026,t)));for(let e of[0,1])i.grid(dx,2,1,(t,r)=>n(e,t,X(-.014,.026,r)));o.grid(0xf41829,8,1,(e,t)=>n(.341+.318*e,1.05,X(-.004,.012,t))),r.oval(lx,0,1.703,1.255,.031,.061,.118),I(r,0xcacdd3,1,1,-.408,.408,.586,.813,.008,12,3),I(i,dx,1,1,-.361,.361,.791,.823,.019,10),l(e,.69,2.345),I(a,1183509,1,1,-.811,.811,.945,1.081,.024,20,2),I(o,0xd91326,1,1,-.726,.726,1.022,1.038,.036,16),R(1.016,2.342,.067);for(let e of _x){let t=e=>1.078+.029*e,n=e=>.969-.075*e*e;for(let r of[n,t])i.grid(ux,8,1,(t,n)=>D(1,e*X(.371,.999,t),r(t),X(-.003,.033,n)));I(i,ux,1,e,.371,.999,n,t,.032,10,2),I(a,5836833,1,e,.395,.988,e=>n(e)+.014,e=>t(e)-.009,.041,10,2),I(o,gx,1,e,.376,.994,e=>1.02+.037*e,e=>1.046+.038*e,.056,8),I(o,gx,1,e,.931,.961,.934,1.07,.052,3);for(let t=0;t<5;t++){let n=.483+.086*t;o.grid(0xff3341,1,1,(r,i)=>D(1,e*(n+.048*r+.023*i),.97-.005*t+.045*i,.057),e<0)}L(i,ux,1,e,.999,.894,1.107,.032,.909,1.077,.018),L(a,hx,1,e,.986,.908,1.099,.044,.92,1.075,.026),L(o,gx,1,e,.993,1.057,1.084,.057,1.031,1.053,.035),a.grid(hx,5,2,(t,n)=>O(e,1.94+.2*t,.92+.155*n+.047*(1-t)*(1-n),.026),e>0),o.grid(gx,4,1,(t,n)=>O(e,1.956+.184*t,1.031+.022*n+.019*(1-t),.035),e>0),p(i,2697776,6,t=>D(1,e*(.727+.089*t),X(.532,.93,t),.011)),p(i,3618362,7,t=>D(1,e*.729*t,.508+.024*t*t,.009)),I(i,ux,1,e,.56,.942,.41,.485,.021,6),I(o,0xb51020,1,e,.614,.915,.438,.46,.033,6);let r=(t,n,r,i)=>{t.grid(n,6,2,(t,n)=>{let a=X(.514+i+.038*(1-n),.888-i-.048*n,t);return D(1,e*a,X(.244+i,.359-i,n)+.013*t,r)},e<0)};r(a,fx,.047,0),r(i,ux,.056,.019),s||r(i,1645341,.059,.03)}I(a,7567486,1,1,-.49,.49,.221,.309,.031,10,2);for(let e=-2;e<=2;e++)i.box(ux,e*.132,.251,2.312,.021,.082,.031)}let ee=t?.791:.851,te=t?.566:.501,z=f(16,10),B=(e,n,r,i)=>{e.grid(n,z,f(4,2),(e,n)=>{let a=(e*2-1)*(te-i-(t?.042:.115)*(1-n));return D(-1,a,X((t?.59:.398)+i,ee+.069-i,n)+a*a*.014,r)},!0)};if(B(a,t?fx:6054763,.016,0),B(i,ux,.029,.016),t)for(let e of[.647,.729,.801])I(a,fx,-1,1,-.531,.531,e,e+.015,.042,z);else{let e=f(7,5);for(let t=-e;t<=e;t++){let n=t/(e+.94);a.grid(t%2?6449003:9673376,1,2,(e,t)=>{let r=n*X(.379,.486,t)+.013*e;return D(-1,r,.424+.469*t,.038+.015*e)},!0)}I(a,fx,-1,1,-.468,.468,.878,.893,.047,z)}R(t?.756:.749,-2.371,t?.062:.073),I(i,ux,-1,1,-.678,.678,.29,t?.493:.436,.042,z,2);for(let e of[.321,.366,.409])I(i,3487546,-1,1,-.631,.631,e,e+.012,.05,z);I(a,fx,-1,1,-.797,.797,.256,.278,.047,z),l(e,.523,-2.362);for(let e of _x){let t=te-.021,n=e=>ee-.087+.037*e,r=e=>ee+.066+.046*e,c=(t,i,a)=>O(e,-2.14+.18*t,X(X(n(1),r(1)-.024,t),r(1)+.018*t,i),a);a.grid(2961463,4,2,(e,t)=>c(e,t,.018),e<0),a.grid(0xa6b5c2,4,1,(e,t)=>c(e,.703+.142*t,.025),e<0),L(i,ux,-1,e,.994,n(1),r(1),.027,n(1),r(1),.018);for(let a of[n,r])i.grid(ux,8,1,(n,r)=>D(-1,e*X(t,.994,n),a(n),X(-.003,.027,r)));I(a,2633268,-1,e,t,.994,n,r,.024,8,2),I(i,ux,-1,e,te,.976,e=>n(e)+.016,e=>r(e)-.011,.036,8,2),I(o,0xf5faff,-1,e,te,.956,e=>r(e)-.038,e=>r(e)-.016,.053,9),I(o,0xdedff0,-1,e,.923,.947,ee-.018,ee+.074,.052,2),I(a,px,-1,e,te+.018,.901,e=>n(e)+.012,e=>n(e)+.022,.042,8);for(let t=0;t<2;t++){let n=.621+t*.142,r=ee-.012+t*.014;I(a,0xb6c1ca,-1,e,n-.054,n+.054,r-.034,r+.032,.045,3),I(o,0xfff1d8,-1,e,n-.036,n+.036,r-.024,r+.022,.055,3),s||I(o,lx,-1,e,n-.029,n+.029,r-.01,r+.012,.061,2)}u(o,e*.641,ee,-2.375,.78);let l=(t,n,r,i)=>{t.grid(n,5,3,(t,n)=>{let a=X(.673+.026*n+r,.943-.025*n-r,t);return D(-1,e*a,X(.355+r,.602-r,n)+.036*t,i)},e>0)};l(i,dx,0,.029),l(i,ux,.028,.041);for(let t of[.438,.486,.534])I(a,4474956,-1,e,.724,.902,e=>t+.027*e,e=>t+.027*e+.012,.045,4);I(o,0xfff0d4,-1,e,.728,.898,e=>.544+.021*e,e=>.563+.021*e,.051,4),p(i,4474442,7,t=>{let n=e*X(.671,.79,t),r=X(-2.14,y,t),i=D(-1,n,b(-2.14)),a=E(-1,n,0);return[x(r,b(r))*n,b(r)+.027*(1-n*n)*t+.02*Math.sin(t*Math.PI)*(1-n*n),X(i[2],a[2],t)]},.005)}for(let t of h)c(e,t,.945,m,.231);if(t){let t=e.indicator.positions.length;d(e,.79,1.008,2.273);let n=e.indicator.positions;for(let e=t;e<n.length&&n[e+2]<2.285;e+=3)n[e]=.79+(n[e]-.79)*.316,n[e+2]-=(n[e]-.79)*.412}else d(e,.619,1.004,2.352)}(r,w4.includes(e),m5),(e===`courier`||e===`service`)&&T8(r.matte,e,!1)):function(e,t,n,r){let{wheelPair:i,plate:a,headlightGlow:o,rearSignal:s,fenders:c}=r,{paint:l,matte:u,shiny:d,lights:f,compact:p}=e,m=t?1:n?.928:.944,h=t?2.34:n?2.402:2.373,g=t?.138:.174,_=t?.822:n?.992:.972,v=t?1.218:n?1.487:1.404,y=t?.587:n?.782:.739,b=t?.867:n?.998:1.009,x=t?.707:n?.845:.833,S=p?3:5,C=p?6:12,w=t?-1.372:n?-1.199:-1.142,T=t?-.403:n?-.437:-.294,E=t?.492:n?1.639:.799,D=t?1.529:n?2.143:1.794,O=[.307-h,m*.978,g+.008,y+.124,m*.838],k=[h-.305,m*.988,g+.018,b+.048,m*.87];c(e,[O,[-1.905,m*.987,g,t?.749:.891,m*.83],[-1.397,m,g,_-.02,m*.864],[-.962,m*.986,g,_+.006,m*.897],[-.452,m*(t?.925:.974),g,_+.009,m*.891],[.248,m*(t?.918:.977),g,_+.013,m*.88],[.924,m*.989,g,_+(t?.073:.039),m*.877],[1.451,m,g,_+(t?.123:.062),m*.856],[1.886,m*.994,g+.01,b+.059,m*.871],k],.336,.345);let A=l.positions.length;u.box(nx,0,g,0,1.578,.065,3.92);let j=[[w,_-.053,.755,.824,_-.088],[w+.118,_+.021,.748,.852,_-.032],[E8(w,T,.46),E8(_,v,.451),.713,.859,_-.01],[E8(w,T,.84),E8(_,v,.777),t?.604:.661,.849,_+.001],[T,v-.087,t?.557:.639,.841,_+.004],[T+.137,v-.05,t?.539:.627,.837,_+.007],[E8(T,E,.5),v-.033,t?.54:.629,.837,_+.019],[E-.157,v-.049,t?.526:.631,.836,_+(t?.052:.041)],[E,v-.078,t?.547:.644,.827,_+(t?.071:.049)],[E8(E,D,.254),E8(v-.078,b,.243),t?.571:.666,.818,_+(t?.089:.053)],[E8(E,D,.728),E8(v-.078,b,.691),t?.612:.696,.808,_+(t?.104:.048)],[D,b+(t?.048:.021),t?.648:.724,.804,b-.03]],M=e=>{let t=Math.max(0,Math.min(10,Math.floor(e)));return j[t].map((n,r)=>E8(n,j[t+1][r],e-t))};function N(e,t,n=0){let[r,i,a]=M(t),o=1-e*e;return[e*a,i+.035*o+n,r+(t<=4?-.069:t>=8?.069:0)*o]}function P(e,t,n,r=0){let[i,a,o,s,c]=M(t);return[e*(E8(s,o,1-Math.max(0,1-n)**.702)+r),E8(c,a,n),i]}function F(e,t,n,r,i){e.grid(t,C,r-n,(e,t)=>N((e*2-1)*i,E8(n,r,t)),!0)}F(d,1254193,0,4,1),F(l,ix,4,8,1),F(d,1056041,8,11,1);for(let e of sx){let r=(t,n,r)=>P(e,t,n,r),i=(t,n,i,a,o,s,c,l)=>t.grid(n,l,p?2:4,(e,t)=>r(E8(i,a,e),E8(o,s,t),c),e>0),a=n?10:t?8:9;i(l,ix,0,1,0,1,0,1),i(d,1056041,1,a,0,.92,0,a-1),i(l,ix,1,a,.92,1,0,a-1),i(l,ix,a,11,0,1,0,11-a);for(let i of t?[1,a]:[1,5.91,n?7.16:7.87,a]){let t=i===5.91?.076:.054,n=i===1?0:i===a?-.16:-.115;u.grid(nx,1,p?2:4,(e,a)=>r(i+n*a+t*(2*e-1),.92*a,.007),e>0)}let o=Array.from({length:a},(e,t)=>t+1),s=t?rx:ex;if(d.path(s,o.map(e=>r(e,.912,.004)),.011,S),d.path(s,o.map(e=>r(e,.014,.006)),.009,S),!t&&(u.path(rx,[4,5,6,7,8].map(t=>N(.973*e,t,.003)),.006,S),n)){let t=[4.85,5.15,6,7,7.77,8.04].map((t,n)=>N(.913*e,t,n===0||n===5?.003:.055));d.path(tx,t,.023,S)}u.grid(nx,1,p?3:6,(e,t)=>r(a-.15*t-.085*e,.93*t,.012),e>0),!p&&!t&&d.path(ex,[0,.2,.4,.6,.8,1].map(e=>r(a-.15*e-.069,.923*e,.015)),.007,4);let c=t?-.884:-.801;u.rod(rx,r(2.4,.064),[e*.981,_+.078,c],.024,S),u.oval(nx,e*1.004,_+.072,c,.123,.064,.089),l.oval(ix,e*1.004,_+.092,c-.014,.126,.055,.086),d.oval(tx,e*1.004,_+.078,c+.054,.106,.045,.04),d.grid(ex,p?4:8,1,(t,n)=>{let r=E8(-1.06,.22,t);return[e*(1.004+.125*Math.cos(r)),_+.068+.008*n,c-.008+.093*Math.sin(r)]},e>0);for(let[n,r,i]of t?[[.919,.709,.324]]:[[m*.974,_-.122,.026],[m*.986,_-.101,.793]])u.oval(2699321,e*n,r,i,.012,.031,.105),l.oval(ix,e*(n+.013),r+.009,i,.018,.02,.108),p||d.box(ex,e*(n+.031),r+.009,i,.005,.009,.145);let f=[[.992,g+.112,-1.034],[.969,g+.121,-.842],[.958,g+.117,-.47],[.963,g+.128,.338],[.988,g+.146,.844],[.996,g+.177,1.005]],h=(t,n)=>{let[r,i,a]=f[t],o=[-.042,.004,.012,.007,-.009][n],s=[-.017,.003,.021,.063,i-g][n];return[e*(r*m+o),g+s,a]};if(u.grid(rx,5,1,(e,t,n,r)=>h(n,r),e>0),l.grid(t?ax:ix,5,3,(e,t,n,r)=>h(n,r+1),e>0),d.path(t?rx:tx,f.map((e,t)=>h(t,2)),.008,S),!t){let t=[[-.956,.979,.315],[-.452,.969,.339],[.152,.973,.368],[.247,.975,.375],[.899,.986,.412]],n=(n,r,i=0)=>{let[a,o,s]=t[n];return[e*(o*m+i+[-.011,.001,.004,-.007][r]),s+[0,.012,.02,.055][r],a+.003*r]};l.grid(0xc9cdd2,4,1,(e,t,r,i)=>n(r,i),e>0),l.grid(ix,4,2,(e,t,r,i)=>n(r,i+1),e>0);for(let t of[0,2,4])u.grid(2632755,1,3,(e,r,i,a)=>{let[o,s,c]=n(t,a,.004);return[o,s,c+.006*e]},e>0)}if(t){let t=[[.946,.318,.375],[.969,.537,.595],[.984,.67,.68],[.996,.714,.948]];u.grid(nx,3,1,(n,r,i)=>{let[a,o,s]=t[i];return[e*E8(a,1,r),E8(o,.317,r),E8(s,.952,r)]},e<0),l.path(ax,t.map(([t,n,r])=>[e*t,n,r]),.024,S)}}let I=(e,t,n,r,i,a,o,s=C)=>e.path(t,Array.from({length:s+1},(e,t)=>N(E8(r,i,t/s),n,a)),o,S);if(I(u,nx,4,-1,1,.002,.013),I(u,nx,8,-1,1,.002,.013),I(u,nx,10.87,-1,1,.002,.012),!p)for(let e=1;e<9;e++){let t=8+e*.322;u.grid(5589060,C,1,(e,n)=>N(1.87*e-.935,t+.011*n,.003),!0)}n?(u.path(nx,[N(0,10.82,.017),N(.57,10.55,.022)],.016,S),I(u,nx,10.55,.24,.89,.025,.014,5),l.box(ix,0,v-.047,E+.085,1.354,.049,.186,-.014),u.box(nx,0,v-.079,E+.085,1.283,.034,.177),f.box(ox,0,v-.079,E+.179,.462,.016,.009)):t||I(f,ox,10.71,-.274,.274,.006,.009,5);function L(e,t,n){let[r,i,a,o,s]=e,c=o-a;return{z:r,high:o,h:c,top:s,levels:t,offsets:n,x:[i*.895,i*.965,i*.99,i*.984,i,i*.994,Math.min(i*.992,s+.048),s],y:[0,.107,.205,.329,.722,.762,.905,.975].map(e=>a+c*e)}}let R=L(O,[g+.015,g+.04,g+.087,g+.142,y-.155,y-.083,y-.024,y+.007],[-.046,.003,.021,.022,.012,.017,.007,-.021]),ee=L(k,[g+.016,g+.062,g+.135,g+.227,x-.1,x+.046,b-.026,b+.001],[-.044,.004,.024,.027,.008,.013,.017,-.008]),te=p?[0,.38,.632,.731,.803,.86,.92,.968,1]:[0,.215,.438,.574,.687,.735,.777,.815,.854,.892,.929,.966,1];function z(e,t,n,r=0){let i=e<0?R:ee,a=0;for(;a<6&&i.levels[a+1]<n;)a++;let o=(n-i.levels[a])/(i.levels[a+1]-i.levels[a]),s=e=>E8(e[a],e[a+1],o),c=Math.abs(t)/m,l=Math.max(0,(c-.687)/.313),u=l*l,d=c<=.687?Math.abs(t):E8(.687*m,s(i.x),1-(1-l)*(1-l)),f=r?.001+r*.34:0,p=E8(h+s(i.offsets)-.033*c*c,Math.abs(i.z),u)+f*(1-l);return[Math.sign(t)*(d+f*l),E8(n,s(i.y),u*(3-2*l)),e*p]}for(let e of sx){let t=e<0?R:ee,n=te,r=n.length-1,i=(r,i)=>z(e,Math.sign(r)*m*n[Math.abs(r)],t.levels[i]),a=l.indices.length,o=l.colors.length;l.grid(ix,r*2,7,(e,t,n,a)=>i(n-r,a),e<0);let s=[.23,.42,.68,.59,.93,1.12,.96,1];for(let e=0;e<8;e++)for(let t=-r;t<=r;t++){let i=W.smoothstep(n[Math.abs(t)],.51,1),a=E8(1,s[e],i),c=o+3*(e*(2*r+1)+t+r);for(let e=0;e<3;e++)l.colors[c+e]*=a}for(let n of[0,7])(n?l:u).grid(n?ix:nx,r*2,n?4:1,(e,a,o)=>{let[s,c,l]=i(o-r,n),u=Math.abs(s)/t.top,d=t.high-t.h*(.004+.021*Math.max(0,(u-.6)/.4)),f=n?.011*(1-u*u)*Math.sin(Math.PI*a):0;return[s,E8(c,n?d:t.y[0],a)+f,E8(l,t.z,a)]},n?e<0:e>0);let c=l.positions,d=new Map,f=e=>Math.round(c[e]*1e5)+`,`+Math.round(c[e+1]*1e5);for(let e=0;e<A;e+=3)Math.abs(c[e+2]-t.z)<1e-5&&!d.has(f(e))&&d.set(f(e),e/3);for(let e=a;e<l.indices.length;e++){let n=l.indices[e]*3;Math.abs(c[n+2]-t.z)<1e-5&&(l.indices[e]=d.get(f(n))??n/3)}}function B(e,t,n,r,i,a,o,s,c,l){let u=i-r,d=[0,1];for(let e of te)for(let t of sx){let n=(m*e*t-r)/u;n>.001&&n<.999&&(e!==0||t>0)&&d.push(n)}d.sort((e,t)=>e-t);let f=Math.max(1,Math.ceil(Math.abs(s-a)/.048));e.grid(t,d.length-1,f,(e,t,u)=>{let f=d[u];return z(n,E8(r,i,f),E8(E8(a,o,f),E8(s,c,f),t),l)},n*u<0)}let ne=(e,t,n,r,i,a,o)=>B(e,t,n,-r,r,i,i,i+a,i+a,o);ne(u,nx,-1,m*.463,g+.045,y-g-.228,.049);for(let e=1;e<=5;e++){let t=E8(g+.04,y-.17,e/6);ne(u,3488066,-1,m*.447,t,.008,.052)}if(ne(u,nx,1,m*.905,g+.027,.188,.064),ne(d,t?nx:rx,-1,m*.854,g+.018,.031,.067),t){let e=(e,t)=>{let n=e*2-1,r=z(-1,n*.891,g+.021,.107);return[r[0],r[1]+.009*n*n,r[2]+.32*t]};u.grid(nx,12,1,e),d.grid(2633270,12,1,(t,n)=>{let[r,i,a]=e(t,0);return[r,i+.018*n,a]})}ne(d,t?rx:tx,1,m*.829,g+.211,.016,.063);let re=t?.479:n?.603:.609,ie=t?.334:.424;a(e,re,h+.033),a(e,ie,-h-.045),s(e,m*.67,x-.011,h+.024),i(e,-1.406,m+.017,.336,.232),i(e,1.408,m+.017,.345,t?.31:.237);let V=t?.085:n?.184:.163,ae=m*(t?.396:n?.369:.409),oe=y-V-.071,se=(e,t,n,r,i,a,o)=>{e.grid(t,p?5:10,p?3:6,(e,t)=>function(e,t){let n=1-.065*Math.abs(2*t-1)**4;return z(-1,e*(ae*(1+.127*(t-.5)))*n,oe+t*V,o)}(E8(n,r,e),E8(i,a,t)),!0)};if(!t){if(se(d,n?ex:tx,-1.035,1.035,-.054,1.057,.042),se(u,nx,-1,1,0,1,.046),n)for(let e=-9;e<=9;e++){let t=e*.101;d.quad(0xa6b1c0,z(-1,t*ae*.908,oe+.008,.048),z(-1,t*ae*.908+.009,oe+.008,.048),z(-1,t*ae*1.03+.009,y-.077,.048),z(-1,t*ae*1.03,y-.077,.048),!0)}else for(let e=1;e<=5;e++)ne(d,5857384,-1,ae*(.893+.021*e),oe+e*.026,.006,.049)}for(let e of sx){let n=e<0?y-.129:x+.003,r=t?.037:.047,i=e*(h+(e<0?.036:.031));d.oval(ex,0,n,i,r,r,.008),d.oval(nx,0,n,i+e*.005,r*.83,r*.82,.007);for(let t of sx)d.quad(ex,[0,n+r*.73,i+e*.014],[t*r*.72,n,i+e*.014],[0,n-r*.73,i+e*.014],[t*r*.38,n,i+e*.014],t*e>0)}if(t){ne(u,nx,1,m*.81,re-.09,.19,.052);for(let e=-3;e<=3;e++)u.box(rx,e*.128,g+.04,h-.036,.021,.123,.286,-.192);d.box(nx,0,b+.099,1.774,1.235,.029,.609,.17);for(let e=0;e<6;e++)u.box(rx,0,b+.158-e*.016,1.511+.1*e,1.269,.022,.069,.29);for(let e of sx)u.box(nx,e*.482,b+.073,h-.162,.06,.22,.11,-.26),u.box(rx,e*.482,b+.013,h-.145,.114,.044,.193,-.06);d.grid(2237994,C,3,(e,t)=>{let n=e*2-1;return[.934*n,b+.147+.034*n**4+.039*t-.018*Math.sin(Math.PI*t),h-.24+.192*t-.053*n*n]},!0),u.path(nx,Array.from({length:C+1},(e,t)=>{let n=2*t/C-1;return[.934*n,b+.186+.034*n**4,h-.048-.053*n*n]}),.012,S)}else{ne(d,3159612,1,.368,re+.073,.021,.047),ne(d,ex,1,.328,re+.092,.01,.049);for(let e of sx){let t=[[.672,b-.012],[.658,x-.093],[.613,re-.065],[.554,re-.099],[.48,re-.107],[0,re-.107]];u.path(rx,t.map(([t,n])=>z(1,e*t,n,.035)),.0045,S),l.grid(ax,1,1,(t,n)=>z(1,e*E8(.289,.365+.057*n,t),re+E8(-.076-.024*t,.072,n),E8(.032,.022,t)),e<0),d.box(0xd9dfe4,e*.183,re+.07,h+.052,.054,.009,.023)}}for(let e of sx){let r=(t,n,r,i,a,o,s,c,l)=>B(t,n,r,m*e*i,m*e*a,o,o+c,o+s,o+s+c,l),i=y-(t?.136:.149),a=n?.394:.437,s=n?.017:.028;if(t){let t=(t,n,r,a,o,s,c,l,u)=>B(t,n,-1,e*m*r,e*m*a,i+o,i+s,i+o+c,i+s+l,u);t(d,nx,.485,.932,-.009,-.058,.061,.16,.041),t(d,2372681,.552,.914,-.005,-.037,.051,.125,.044),t(f,0xf5ffff,.485,.926,.032,.078,.015,.019,.052),t(f,0xc0e9ff,.84,.926,-.041,.078,.014,.018,.053);for(let e=0;e<3;e++){let n=.623+e*.072;t(f,0xf1fbff,n,n+.036,-.006,-.007,.039+e*.009,.046+e*.009,.051)}t(d,nx,.931,.986,-.045,.025,.147,.089,.041),t(f,0xedfeff,.924,.987,.078,.101,.019,.017,.05),B(u,nx,-1,e*.427,e*.93,g+.04,g+.028,i-.043,i-.087,.062);for(let t=0;t<4;t++){let n=.499+t*.095;B(u,3620680,-1,e*n,e*(n+.028),g+.06,g+.106,i-.083,i-.071,.072)}r(d,3160643,-1,.458,.923,g+.038,.013,.012,.074);for(let t=0;t<2;t++){let n=(.389+.025*t)*e;d.quad(nx,[n,g+.028,-h-.085],[n+.014*e,g+.028,-h-.085],[n+.158*e,i-.053,-h-.061],[n+.127*e,i-.053,-h-.061])}}else{if(r(d,nx,-1,a-.02,.945,i-.042,.122,s,.041),r(d,3687766,-1,a,.935,i-.034,.097,s,.044),n){r(f,0xe3f6ff,-1,a,.928,i+.006,.021,s,.051),r(f,0xe3f6ff,-1,.594,.631,i-.027,.066,.015,.052);for(let e of[.681,.791])r(f,0xffffff,-1,e,e+.077,i+.043,.022,.003,.052)}else{r(f,0xf3fcff,-1,a,.929,i+.043,.021,s,.051),r(f,0xd7e9ff,-1,a,a+.146,i-.022,.049,.015,.05);for(let e=0;e<(p?2:4);e++){let t=.622+e*.065,n=i-.019+s*((t-a)/(.935-a));r(f,0xf7fbff,-1,t,t+.045,n,.046,.006,.051)}}if(r(d,1646898,-1,.937,.989,i-.034+s,.119,.021,.041),r(f,0xebfbff,-1,.922,.986,i+(n?.006:.043)+s,.019,.016,.051),r(u,nx,-1,.541,.929,g+.067,i-g-.156,.039,.057),r(d,tx,-1,.53,.91,g+.055,.017,.032,.069),n)r(d,5595498,-1,.658,.748,g+.102,i-g-.224,.019,.063),r(f,0xe6f4ff,-1,.708,.897,g+.122,.021,.024,.067),r(d,ex,-1,.552,.921,g+.081,.015,.042,.067);else for(let e=0;e<(p?2:4);e++)r(u,3159354,-1,.565,.887,E8(g+.076,i-.083,(e+1)/(p?3:5)),.011,.014,.061)}if(o(f,e*.645,i+s*.54,-h-.061,t?.78:.84),!p){let[n,r,i]=z(-1,e*m*.574,R.levels[7]),a=(e,t,n,r,i=g)=>[e,n-(n-i)*(.004+.021*Math.max(0,(Math.abs(e)/r-.6)/.4))+.003,t],o=a(n,R.z,R.high,R.top,R.y[0]),s=Array.from({length:5},(e,t)=>{let a=t/4,s=.011*(1-(n/R.top)**2)*Math.sin(Math.PI*a);return[n,E8(r+.003,o[1],a)+s,E8(i,R.z,a)]});s.push(a(e*.555,-1.905,t?.749:.891,m*.83),a(e*.579,-1.797,t?.76:.904,m*.84),a(e*.606,-1.397,_-.02,m*.864),a(e*.627,w,_-.02+.026*(w+1.397)/.435,m*.881)),u.path(3159357,s,.0039,S)}let c=x-.067,l=t?.112:n?.263:.306,v=t?.014:n?.032:.048,b=e=>c+v*(e-l)/(.945-l),C=(e,t,n,i,a,o,s)=>r(e,t,1,n,i,b(n)+a,o,b(i)-b(n),s);C(d,t?1183257:2622219,l-.029,.946,-.009,.143,.044),C(d,6358816,l-.012,.932,.003,.121,.047),C(f,ox,l,.925,.087,.025,.052),C(f,0xff9383,l+.012,.912,.101,.006,.055);let T=(t,n,r,i,a)=>{t.grid(n,p?3:6,i>.06?3:1,(t,n)=>{let o=E8(.914,1,t);return z(1,e*m*o,b(o)+(r+n*i)*(1-.55*t)+.056*t,a+.021)},e<0)};if(T(d,4786199,.003,.117,.002),T(f,ox,.085,.023,.006),t){C(f,ox,0,l,.087,.025,.052),C(f,0xf90723,.353,.916,.017,.017,.053);for(let t=0;t<7;t++){let n=.385+t*.074;B(f,ox,1,e*m*n,e*m*(n+.035),b(n)+.037,b(n)+.049,b(n)+.071,b(n)+.081,.054)}}else if(n){C(f,0xf31529,.397,.905,.014,.018,.054);for(let e=0;e<4;e++)C(f,ox,.716+.049*e,.743+.049*e,.036,.048,.054);C(d,tx,.424,.674,.042,.022,.053)}else{C(f,ox,.371,.888,.011,.017,.054),C(d,tx,.588,.829,.039,.017,.054);for(let e=0;e<3;e++)C(f,ox,.386+.059*e,.426+.059*e,.034,.033,.053)}r(f,0xcb1423,1,.566,.828,g+.263,.021,.011,.041);for(let n of t?[.557,.721]:[.607]){let r=n*e,i=g+.115,a=t?.076:.122,o=t?.071:.044,s=p?8:14,c=(e,t,n)=>{let s=e*Math.PI*2;return[r+a*t*Math.cos(s),i+o*t*Math.sin(s),h+n]};d.grid(tx,s,1,(e,t)=>c(e,1,-.089+t*.16)),d.grid(ex,s,1,(e,t)=>c(e,1-.158*t,.071)),u.grid(nx,s,1,(e,t)=>c(e,.85*(1-t),.07-.019*t))}}}(r,e===`sport`,e===`wagon`,m5),_5(r),{paint:r.paint.finish(),matte:r.matte.finish(),shiny:r.shiny.finish(),lights:r.lights.finish(),indicator:r.indicator.finish()}}(e,t,n)),yx.get(r)}function x5(e,t){let n=e.userData;if(n.compact===t)return;let r=b5(e.name,t,n.cab),{detail:i,lights:a,blinker:o}=n,s=i.levels[0].object;s.children[0].geometry=r.paint,s.children[1].geometry=r.matte,s.children[2].geometry=r.shiny,a.geometry=r.lights,o.geometry=r.indicator;let c=E4.includes(e.name);i.levels[1].distance=t?c?34:22:c?54:39,n.compact=t}function S5(e,t=7964565,n,r=!1,i){let a=t%3==0?`wagon`:`car`,o=e===`car`?bx[n%bx.length]??a:e,s=t3(o,i),c=b5(o,r,s),l=new ya;l.name=o;let u=new il(c.indicator,r5);u.name=`indicator`,u.visible=!1;let d=new sc,f=new ya;f.add(new il(c.paint,Ex(t,!1,s)),new il(c.matte,e5),new il(c.shiny,t5));let p=new il(v5(o,s),Ex(t,!0));d.addLevel(f,0),d.addLevel(p,34,.11),p.visible=!1;let m=new il(c.lights,n5);return l.add(u,m,d),Object.assign(l.userData,{cab:s,lights:m,detail:d,blinker:u,tint:new q(t)}),x5(l,r),l}function C5(e,t,n=e.userData.cab){let r=e.userData,{detail:i,tint:a}=r;if(n!==r.cab){r.cab=t3(e.name,n);let t=b5(e.name,r.compact,r.cab);i.levels[0].object.children[0].geometry=t.paint,r.lights.geometry=t.lights,i.levels[1].object.geometry=v5(e.name,r.cab)}a.setHex(t),i.levels[0].object.children[0].material=Ex(t,!1,r.cab),i.levels[1].object.material=Ex(t,!0)}function w5(e,t,n=1){let r=e.getObjectByName(`indicator`);r.visible=t,r.scale.x=n<0?-1:1}var T5=class{constructor(e,{color:t}){this.geometry=e,this.color=t,this.position=new K}},E5=class{constructor(e){this.points=e}},e7=class{constructor({points:e},{depth:t}){this.points=e,this.depth=t,this.faces=sf.triangulateShape(e,[])}},t7={Vector2:G,Shape:E5,ExtrudeGeometry:e7,Mesh:T5,MeshStandardMaterial:Object,BufferGeometry:Ts,Float32BufferAttribute:J};function n7(e,t=!1){if(!Number.isInteger(e)||e<0||e>=F.length)throw RangeError(`Invalid landmark index`);let{parts:n,vertices:r,indices:i,dusk:a}=function(e,t){let n=[],r=0,i=0,a=e*1737+91,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<4;e++)o();let{dusk:s}=uy(F[e-1].city);function c(e,t,a,o,s,c,l,u,d,f,p,m=0,h=0){let g={kind:e,x:t,y:a,z:o,w:s,h:c,d:l,color:u,rotation:{x:0,y:d,z:0},n:m,m:h};return n.push(g),r+=f,i+=p*3,g}function l(e,n,r,i,a,o,s,l=24){let u=Math.max(i,a),d=Math.min(l,u<.16?t?4:8:u<.64?t?8:12:t?12:20),f=+(i>0)+ +(a>0);return c(`cyl`,e,n,r,i,o,a,s,0,d*(2+f),f*(2*d-2),d)}return(e<=14?function(e,t){let{box:n,cyl:r,ball:i,beam:a,roof:o,windows:s}=t,c=Math.PI,l=[-1,1],u=0xcebba0,d=0xf5e7cc,f=0xfff4dd,p=0xb19c85,m=2307393,h=5388334,g=3753809,_=4621179,v=0xad5037,y=0xab5e45,b=0xe6b552,x=(e,t)=>{for(let n=0;n<e;n++)t(n)};function S(e,t,n,r=1){a(e,t,n,e,t+r,n,.036*r,b),a(e-.23*r,t+.65*r,n,e+.23*r,t+.65*r,n,.036*r,b)}function C(e,t,r,i=4){x(i,i=>n(e,.065+i*.13,t-i*.24,r-i*.15,.13,1.3,u))}function w(e,t,r,o,s,u=d,f=m){let p=o/2,h=t+s-p;n(e,(h+t)/2,r,o,h-t,.09,f),i(e,h,r,p,p,.059,f);for(let i of l)n(e+i*(p+.034),(h+t)/2,r+.03,.075,h-t,.15,u);x(7,t=>{let n=t=>[e+Math.cos(t*c/7)*(p+.03),h+Math.sin(t*c/7)*(p+.03),r+.06];a(...n(t),...n(t+1),.061,u)})}function T(e,t,r,o,s,c=u){let d=t+s,f=d-o*.69;n(e,(f+t)*.5,r,o,f-t,.065,m),i(e,f,r,o*.49,o*.62,.036,m);for(let i of l){let s=e+i*(o*.5+.024);n(s,(t+f)*.5,r+.02,.08,f-t,.14,c),a(s,f,r+.04,e,d,r+.04,.063,c)}n(e,t+s*.48,r+.05,.047,s*.94,.048,c),n(e,f-.12,r+.05,o,.06,.05,c)}function E(e,t,n,r){i(e,t,n,r*1.14,r*1.14,.095,d),i(e,t,n+.08,r,r,.062,m),x(12,i=>{let o=i*c/6;a(e,t,n+.15,e+Math.cos(o)*r,t+Math.sin(o)*r,n+.15,.037,u)}),i(e,t,n+.15,r*.23,r*.23,.09,b)}function D(e,t,n,r){i(e,t,n,r*1.12,r*1.12,.08,b),i(e,t,n+.07,r,r,.07,g),x(12,a=>i(e+Math.cos(a*c/6)*r*.83,t+Math.sin(a*c/6)*r*.83,n+.15,.04,.04,.025,b)),a(e,t,n+.16,e-.44*r,t+.41*r,n+.16,.035,b),a(e,t,n+.16,e+.3*r,t+.68*r,n+.16,.029,b)}function O(e,t,i,a,o=.15){r(e,t+a/2,i,o*.84,o,a,d,10);for(let r of[t+.12,t+a-.12])n(e,r,i,o*2.7,.24,o*2.7,f)}function k(e,t,a,o,s,l,u){r(e,t+s*.5,a,o,o,s,l,24);for(let n of[t,t+s])r(e,n,a,o*1.09,o*1.09,.16,d);x(16,r=>{let i=r*c/8,l=e+Math.sin(i)*o,u=a+Math.cos(i)*o;n(l,t+s*.48,u,o*.19,s*.67,.055,m,i)}),i(e,t+s,a,o*1.02,o*1.18,o*1.02,u),r(e,t+s+o*1.16,a,o*.17,o*.23,o*.34,d,12),i(e,t+s+o*1.34,a,o*.16,o*.15,o*.16,b)}function A(e,t,r,i,a,f,p,m,h=u,_=g){let v=r+f/2;n(e,t+a*.5,r,i,a,f,h);for(let o of[.05,.92,1])n(e,t+a*o,r,i+.18,.135,f+.18,d);o(e,t+a+.47,r,i+.26,.95,f+.3,_),s(e,t+a*.489,v+.036,i*.91,a*.8,p,m);for(let o of l)n(e+o*(i*.5-.14),t+a*.5,v,.24,a,.21,d),s(e+o*(i*.5+.037),t+a*.48,r,f*.84,a*.73,Math.max(2,Math.round(f/1.26)),m,o*c/2)}function j(t,r,i,a=0,c=1){let l=2.68*c;x(i,u=>{let f=t+(u-(i-1)/2)*l,p=(3.05+(u*7+e)%4*.36)*c,m=r+u%3*.1;n(f,a+p/2,m,l-.025,p,2.4,[0xffe6bc,0xeabba2,0xdfdbcc,0xf2cc79,0xd18c6d][(e+u)%5]),n(f,a+p,m,l,.12,2.54,d),o(f,a+p+.54,m,l+.06,1.05,2.61,u%3==0?g:v),s(f,a+p*.58,m+1.23,l*.83,p*.6,3,3),n(f-.68*c,a+.43,m+1.225,.49,.87,.09,h),n(f+.69*c,a+p+.84,m-.28,.26,.88,.29,y)})}function M(e,t,r,i=6){n(0,t/2,r,e,t,i,p),n(0,t,r,e+.18,.18,i+.19,d);let o=r+i/2;for(let r=0;r<e;r+=2)n(r-e/2+.24,t*.46,o+.05,.22,t*.91,.22,u);a(-e/2,t+.46,o,e/2,t+.46,o,.044,g);for(let r=0;r<=e;r+=.8)n(r-e/2,t+.24,o,.06,.48,.06,g)}function N(e,t,n,o,s,l){r(e,t+s*.5,n,.013,o,s,l,8),x(8,r=>{let i=r*c/4;a(e+o*Math.cos(i),t,n+o*Math.sin(i),e,t+s,n,.027,d)}),i(e,t+s,n,.09,.13,.09,b)}function P(e,t,i,a,o){n(e,t/2,1.2,2.32,t,2.6,i);for(let r of[.37,.66,.94,1])n(e,t*r,1.2,2.54,.18,2.72,d);for(let r of l)n(e+r*1.1,t*.5,2.49,.21,t,.39,u),T(e+r*.43,t*.696,2.565,.49,t*.214),N(e+r*1.09,t,2.49,.22,1.52,a);T(e,t*.403,2.56,1,t*.21),w(e,.12,2.56,1.14,2.66,u,h),r(e,t+.43,1.2,1.05,1.24,.85,i,8),N(e,t+.8,1.2,1.15,o,a),S(e,t+o+.8,1.2,.7)}switch(e){case 1:case 9:{let t=e===1,r=t?0xb3614c:0xe4d9c2,i=t?7947828:7837077;if(j(-8.1,-.77,4,0,.99),j(8.1,-.89,4,0,.99),n(0,3.8,-1.47,8.48,7.6,6.83,r),o(0,9.17,-1.47,7.16,3.28,8.51,t?v:g,c/2),t)for(let e of l)x(8,t=>{let r=e*(4.22-t*.52),i=7.65+t*.4;n(r,i,-1.44,.22,.11,6.71,t%2?5866867:b)});for(let e of l){P(e*3.1,t?e<0?10.26:9.83:10.24,r,i,t?3.79:5.48);for(let t=0;t<5;t++){let a=-4.53+t*1.29;n(e*4.29,3.18,a,.39,6.36,.27,r),N(e*4.29,6.33,a,.29,1.66,i)}}n(0,5.08,1.97,4.04,5.1,.19,r);for(let e=0;e<20;e++)n(0,7.65+e*.14,1.97,(20-e)*.204,.15,.19,r);for(let e of l)a(0,10.48,2.1,e*2.08,7.61,2.1,.11,d);E(0,5.92,2.125,1.13),w(0,.27,2.1,2.42,3.86,u,h),n(0,1.75,2.19,.108,3.1,.17,u),S(0,10.45,2.07),C(0,3.28,4.3);break}case 2:for(let e of l)A(e*7.66,0,-.8,8.2,5.08,4.92,8,3,u),A(e*10.54,0,-.7,3.63,5.83,5.79,3,3,0xd1bb9c),k(e*5.77,5.34,-.81,1.13,.77,u,6657410),x(5,t=>w(e*(4.32+t*.96),.2,1.72,.67,1.64));A(0,0,0,7.39,6.42,5.5,6,3),n(0,2.97,2.9,7.72,.27,1.07,d),x(6,e=>O(-3.1+e*1.24,2.98,3.26,3.53,.2)),x(3,e=>w((e-1)*1.95,.43,2.82,1.29,2.29,d,h)),n(0,6.54,3.15,7.93,.36,.95,d),x(12,e=>n(0,6.75+.098*e,3.15,7.75*(12-e)/12,.1,.79,u));for(let e of l)a(0,7.9,3.57,e*3.89,6.72,3.57,.108,d);k(0,6.67,-.29,3.17,2.32,u,_),S(0,13.55,-.29,1.03),C(0,4.05,8.1);break;case 3:case 10:{let t=e===3;if(M(28,1.11,-2.63,6.1),n(0,.034,1.87,28,.071,3.31,4555917),x(36,e=>n(e*37%109/4-13.2,.079,.55+e*17%27*.1,.36+e%6*.18,.013,.028,0xb8d4cd)),j(-.3,-1.66,10,1.22),t){A(-4.81,1.19,-3.69,4.31,6.52,3.31,4,3,d,_),n(-5.3,8.74,-3.33,1.84,3.77,1.87,d),D(-5.3,9.29,-2.35,.76),N(-5.3,10.47,-3.33,1.34,6.17,_),A(4.8,1.32,-3.5,6.02,6.35,3.48,5,3,u,v);for(let e of l){let t=4.8+e*1.71;n(t,6.38,-2.4,1.85,9.13,1.91,u);for(let e of l)w(t+e*.34,8.66,-1.41,.4,1.53);n(t,10.78,-2.4,2.13,.25,2.02,d),r(t,11.38,-2.4,.84,.91,1.08,g,8),i(t,11.9,-2.4,.93,.87,.94,g),S(t,12.7,-2.4,.86)}}else{i(1,2.48,-4.58,10.33,5.72,3.9,6451269),A(1.6,7.14,-4.65,10.37,2.74,2.91,9,2,u,v),r(-3.72,8.01,-4.29,1.55,1.78,4.47,d,12),r(-3.72,10.88,-4.29,.04,1.69,1.33,v,12),A(4.15,9.12,-4.49,2.71,3.86,2.71,2,2,f,v),a(4.15,13.61,-4.49,4.15,15.46,-4.49,.045,g);for(let[e,t]of[f,3300274,0xbc332c].entries())n(4.92,15.12-e*.25,-4.49,1.54,.25,.044,t)}n(0,1.23,2,11.84,.32,1.85,d);for(let e of[-5.59,-2,2,5.59])n(e,.62,2,.61,1.22,1.85,u);for(let e of[1.12,2.88])a(-5.9,1.98,e,5.9,1.98,e,.066,d),x(29,t=>n(t*.41-5.74,1.69,e,.087,.59,.082,u));break}case 4:j(-8.27,-.8,4,0,1.03),j(8.27,-1,4,0,1.03),n(0,4.35,-1.52,9.32,8.7,6.69,y),o(0,10.38,-1.52,9.59,3.56,6.97,v);for(let e of l){let t=e*3.24;n(t,6.18,1.38,2.87,12.36,2.87,y);for(let e of[4.23,8.61,10.06,12.28])n(t,e,1.38,3.06,.14,3.01,u);D(t,9.36,2.865,.67);for(let e of[-.81,0,.81])T(t+e,10.28,2.852,.41,1.68,y),T(t+e,4.66,2.852,.34,3.52,y);r(t,12.65,1.38,1.31,1.53,.57,_,16),i(t,13.45,1.38,1.47,1.27,1.47,_),r(t,14.67,1.38,.14,.76,.73,_),S(t,14.99,1.38,.77)}for(let e of[-1,0,1])T(e,3.48,1.9,.65,4.62,u);w(0,.2,1.85,2.1,2.63,d,h),C(0,2.83,3.3);break;case 5:i(0,.35,-1,14.13,5.47,6.11,7567196),i(-1,.58,-2,10.98,6.27,5.68,9209960),A(-.21,5.14,-2.61,9.71,5.46,4.2,9,4,f,g),A(-3.85,7.17,-2.16,3.8,5.41,3.71,3,3,d,g),A(5.35,5.25,-2.21,3.95,4,4.75,4,3,f,v);for(let e of l){n(e*5,5.22,.96,10.14,3.42,1.42,d),x(13,t=>n(e*(.19+t*.797),7.05,.96,.49,.43,1.4,f));for(let[t,i]of[[3.52,9],[9.78,7.28]]){let a=e*t;r(a,(i+2.7)/2,1.42,1.31,1.58,i-2.7,f,12),r(a,i,1.42,1.48,1.48,.31,u,12),r(a,i+.85,1.42,.09,1.62,1.69,g,12),x(5,e=>{let t=(e-2)*.48;n(a+Math.sin(t)*1.36,i-.8,1.42+Math.cos(t)*1.36,.145,.51,.09,m,t)})}}w(0,4.33,1.71,1.58,2.1,u,h),a(-3.85,13.43,-2.16,-3.85,15.2,-2.16,.042,g);for(let[e,t]of[v,f,v].entries())n(-2.87,15-e*.29,-2.16,1.96,.29,.06,t);break;case 6:{let e=0xe6b057;A(0,0,-1.62,25.9,5.36,4.2,28,3,e,6446689);for(let t of l)A(t*11.52,0,-.22,4.3,6.13,5.86,4,3,e,g),x(6,e=>n(t*(3.52+e*1.08),3.29,.57,.17,3.97,.25,d)),x(4,e=>n(t*(4.15+e*1.51),5.87,-1.27,.41,1.29,.58,u)),x(5,e=>i(t*(1.1+e*.7),7.42,2.15,.12,.27,.12,f));A(0,0,0,7.33,6.65,4.18,7,3,e),n(0,2.4,2.36,7.61,.28,.96,f),x(8,e=>O(e-3.5,2.51,2.32,4,.125)),x(3,e=>w(2.07*(e-1),.31,2.16,1.35,1.97,d,h)),n(0,6.92,2.23,7.51,.59,.56,d),i(0,7.71,2.36,.83,.97,.18,f),D(0,7.79,2.53,.61);for(let e of l)a(0,8.5,2.46,1.78*e,7.22,2.46,.119,f),a(e*.08,8.69,2.42,e*.52,9.26,2.42,.13,b);C(0,3.7,8);break}case 7:M(24,1.79,-.56,8.26),A(0,1.87,-.47,14.38,6.33,5.08,13,4,f,v),o(0,8.94,-.46,14.36,1.66,5.43,v);for(let e of l)for(let t of l){let n=e*(t>0?7:5.72),o=t*2.39,s=t>0?10.3:11.92;A(n,1.89,o,2.44,s-1.89,2.58,2,4,f,v),r(n,s+.99,o,.29,2.11,2.08,v,4).rotation.y=c/4,r(n,s+2.23,o,.19,.28,.5,g,8),i(n,s+2.59,o,.25,.25,.25,6657410),a(n,s+2.79,o,n,s+3.46,o,.04,b)}w(0,2.01,2.16,1.89,2.42,u,h),n(0,4.72,2.35,3.2,.24,.89,d),C(0,5.08,5.93,15);break;case 8:M(30,.83,0,6.69),A(0,.95,-.56,28.17,4.36,4.23,28,3,f,y);for(let e of l){for(let t of[4.25,9.47,13.24]){let r=e*t,i=t>12?7:8.09;A(r,.93,.52,2.71,i-.93,3.78,2,3,d,y);for(let e of l){let t=r+.99*e;n(t,i*.55,2.49,.43,i*.93,.47,f),N(t,i,2.49,.39,2.21,u)}T(r,3.31,2.53,1.06,2.7,f)}x(11,t=>w(e*(3.53+t*.96),1.01,2.76,.66,1.74,f)),n(e*8.46,2.82,2.04,11.31,.24,1.59,f);for(let t of[2.41,3.18])r(e*t,7.52,.57,.34,.49,5.73,f,8),N(e*t,10.26,.57,.53,2.68,d)}A(0,.93,0,5.14,6.43,5.4,4,3,f,v);for(let e of[-1.4,0,1.4])T(e,2.31,2.8,.89,4.1,u);k(0,7.82,-.6,2.62,2.46,f,0xa14534),x(16,e=>{let t=e*c/8,n=2.69*Math.sin(t),i=-.6+2.69*Math.cos(t);r(n,9.08,i,.14,.18,2.5,d,8),r(n,10.77,i,.014,.19,.98,u,8)}),S(0,14.14,-.6,1.21);break;case 11:A(0,0,-2.28,27,5,3.85,26,3,u,v);for(let e of[-10.91,10.91])x(5,t=>w(e-2+t,.08,-.28,.78,2.03));n(-7.17,6.81,1.3,2.44,13.62,2.44,y);for(let e of[-8,-7.59,-7.16,-6.73,-6.3])n(e,5.94,2.55,.14,11.58,.11,8471857);n(-7.17,12.76,1.3,2.8,2.73,2.8,d),x(4,e=>w(-8.1+e*.629,11.83,2.75,.41,1.76)),n(-7.17,13.95,1.3,3.05,.26,3.05,f),r(-7.17,15.95,1.3,.085,2.09,3.93,_,4).rotation.y=c/4,i(-7.17,18.16,1.3,.17,.4,.14,b),n(2.4,2.95,.25,14.28,5.9,4.69,f);for(let[e,t,n,r]of[[2.4,-1.73,2.01,7.63],[-1.53,-1.19,1.61,6.2],[6.36,-1.13,1.61,6.2],[2.43,1.19,1.56,6.63]])k(e,r,t,n,1.14,u,7440258);x(5,e=>{let t=2.41+(e-2)*2.77;w(t,.2,2.68,2.29,3.21,u,h),w(t,3.81,2.68,2.28,e===2?3.11:2.22,u,e===2?m:0xb4844d);for(let e of l)O(t+e*1.22,.21,2.89,3.18,.12);N(t+1.35,5.69,2.42,.19,1.45,u)}),n(2.4,3.61,2.81,14.43,.23,.7,d);break;case 12:{let e=2*c/36,t=(e,t=1)=>[10.6*t*Math.sin(e),6.3*t*Math.cos(e)];x(36,i=>{let o=i*e,[s,l]=t(o),f=Math.atan2(6.3*Math.sin(o),10.6*Math.cos(o)),m=e*Math.hypot(6.3*Math.sin(o),10.6*Math.cos(o)),g=i>14||i<2,_=g?3:i<4||i>11?2:1;n(s,.13,l,m*1.07,.26,1.52,u,f);let[v,y]=t(o,.76),b=g?5.93:3.37;n(v,b/2,y,m*.82,b,.49,8738368,f),n(v,b,y,m*.83,.14,.67,p,f);for(let i=0;i<_;i++){let u=.26+i*2.35,[p,h]=t(o-e/2),g=i===0?0xcaaa80:i===1?0xd4b689:0xd9bf99;n(p,u+1.04,h,m*.3,2.1,1.08,g,f),r(p+.51*Math.sin(f),u+1.02,h+.51*Math.cos(f),.118,.16,2.05,d,9),n(s,u+2.06,l,m*1.07,.39,1.13,g,f),n(s,u+2.31,l,m*1.09,.135,1.28,d,f);let _=e=>{let t=e*c/6,n=Math.cos(t)*m*.36;return[s+n*Math.cos(f)+.37*Math.sin(f),u+1.29+Math.sin(t)*.67,l-n*Math.sin(f)+.37*Math.cos(f)]};x(6,e=>a(..._(e),..._(e+1),.18,g))}g&&(n(s,8.35,l,m*1.04,2.18,.92,u,f),n(s,9.45,l,m*1.08,.23,1.23,d,f),i%2?n(s+.47*Math.sin(f),8.43,l+.47*Math.cos(f),m*.43,.87,.09,h,f):n(s+.47*Math.sin(f),8.43,l+.47*Math.cos(f),m*.68,1.26,.11,p,f))});break}case 13:{let e=0xf6e9d9;C(0,4.35,19.5,6);let t=(t,r,a,o)=>{n(t,r+o*.24,a,.28,o*.48,.29,e),n(t,r+o*.44,a,.43,.15,.43,d),N(t,r+o*.48,a,.25,o*.52,e),i(t,r+o,a,.069,.17,.069,f)};for(let r=-2;r<=2;r++){let i=Math.abs(r),s=r*3.48,u=8.85-i*1.57;n(s,u/2,0,3.54,u,7,0xe6cfbd),o(s,u+.82,0,7.09,1.67,3.58,e,c/2);for(let t of[.68,3.37,u-.31,u])n(s,t,3.51,3.54,.18,.27,e);w(s,.72,3.58,i===0?2.16:1.55,2.53,e,4733490);for(let r of l){T(s+r*.52,3.74,3.56,.74,i===0?3.62:u-4.1,e),a(s+r*1.78,u,3.58,s,u+1.72,3.58,.105,f);for(let a of[-3,-1.27,.6,2.21,3.64]){let o=s+r*1.58;n(o,u*.5,a,.31,u,.49,e),t(o,u,a,i===0?2.01:1.73)}for(let e of[1.32,2.11,4.11,4.97])t(s+r*1.43,e,3.87,.71)}i||E(s,8.24,3.64,.72),t(s,u+1.58,3.58,1.44)}for(let e of l)s(e*8.74,3.59,0,6.42,3.1,5,1,e*c/2),j(e*10.47,-2.14,2,0,.68);r(0,10.03,-1,.91,1.37,2.47,e,8),N(0,11.21,-1,.88,2.72,e),x(8,e=>t(Math.sin(e*c/4)*1.12,9.51,Math.cos(e*c/4)*1.12-1,2.68)),i(0,14.18,-1,.14,.41,.14,b);break}case 14:M(20.3,1.18,-.21,7.41),M(15.7,2.51,-.61,6.49),A(0,2.53,-1.49,11.49,6.27,4.35,9,2,d,6850177),n(0,5.73,1.16,7.6,6.43,2.36,d),o(0,10.11,.22,4.53,2.44,7.88,u,c/2);for(let e of l){a(0,11.33,2.54,e*3.94,8.9,2.54,.134,f);for(let t of[-2.29,1.44]){let i=e*(t<0?5.18:3.93),a=t<0?9.44:10.23;n(i,(a+2.47)/2,t,2.18,a-2.47,2.19,u);for(let e of[3.44,7.41,a-.33,a])n(i,e,t,2.43,.19,2.42,d);for(let e of l){w(i+e*.43,7.77,t+1.13,.53,a-8.19,d),n(i+e*.93,(a+2.57)/2,t+1.11,.17,a-2.57,.23,d);for(let n of l)N(i+e*.96,a,t+n*.94,.23,1.17,f)}r(i,a+.34,t,1.05,1.17,.71,d,8),r(i,a+1.56,t,.14,1.24,1.93,0x9aaba3,8),S(i,a+2.49,t,.64)}j(e*8.49,-1.78,2,1.2,.72)}x(3,e=>w((e-1)*1.68,2.61,2.4,1.33,2.91,u,h)),x(4,e=>O((e-1.5)*1.67,2.62,2.69,3.02,.16)),n(0,5.76,2.63,5.91,.27,.87,f),E(0,7.55,2.5,1.29),x(9,e=>w((e-4)*.51,9.13,2.49,.34,.92-Math.abs(e-4)*.1,f,p)),i(0,11.63,2.41,.23,.54,.19,b),i(0,12.27,2.41,.17,.18,.17,b)}}:e<=29?function(e,t){let{T:n,group:r,box:i,cyl:a,ball:o,beam:s,roof:c,windows:l}=t,u=0xffeed3,d=0xd9b98a,f=0xf6f1e8,p=0xe6d4b8,m=2110014,h=3359572,g=3686728,_=3630206,v=7973309,y=3309938,b=0xe1aa41,x=0xb34b31,S=9911080,C=[-1,1];function w(e,t,n,r=0){for(let i=0;i<e;i++)n(r+(e===1?0:t*(i/(e-1)-.5)),i)}function T(e,t,i,a,o,s){let c=new n.Shape(e.map(([e,t])=>new n.Vector2(e,t))),l=new n.ExtrudeGeometry(c,{depth:o,bevelEnabled:!1}),u=new n.Mesh(l,new n.MeshStandardMaterial({color:s}));u.position.set(t,i,a-o/2),r.add(u)}function E(e,t,n,r,a,o,c=u){T([[-r/2,0],[0,a],[r/2,0]],e,t,n,o,c),i(e,t,n,r*1.05,.14,o+.1,f);for(let i of C)s(e+i*r*.52,t,n+o/2,e,t+a,n+o/2,.095,f)}function D(e,t,n,r,a,o,s,c=r*.45){let l=[[-r/2,0],[-r/2,a],[r/2,a],[r/2,0]];for(let e=0;e<=26;e++){let t=e/26*Math.PI;l.push([r*.465*Math.cos(t),c*Math.sin(t)])}T(l,e,t,n,o,s);for(let a=0;a<15;a++){let s=(a+.5)*Math.PI/15;i(e+r*.474*Math.cos(s),t+c*Math.sin(s),n+o/2,.22,r*.104,.14,a%2?d:p).rotation.z=Math.atan2(c*Math.cos(s),-r*.474*Math.sin(s))-Math.PI/2}}function O(e,t,n,r,o,s=u){a(e,t+r/2,n,o*.84,o,r,s,12);for(let a of[t+.09,t+r-.09])i(e,a,n,o*2.7,.18,o*2.7,s)}function k(e,t,n,r,o,s,c=12){a(e,t+o/2,n,r,r,o,s,32);for(let i of[t,t+o])a(e,i,n,r*1.09,r*1.09,.14,u);for(let a=0;a<c;a++){let s=a/c*2*Math.PI;i(e+Math.sin(s)*r,t+o*.51,n+Math.cos(s)*r,2.7*r/c,o*.63,.1,m,s)}}function A(e,t,n,r,i,c,l=!0){a(e,t,n,r*1.05,r*1.05,.2,c),o(e,t,n,r,i,r,c);for(let a=0;a<12;a++){let o=a*Math.PI/6,l=e+r*Math.sin(o),u=t,d=n+r*Math.cos(o);for(let a=1;a<=6;a++){let f=a*Math.PI/12,p=e+r*Math.sin(o)*Math.cos(f),m=t+i*Math.sin(f),g=n+r*Math.cos(o)*Math.cos(f);s(l,u,d,p,m,g,.026*r,c===h?b:y),l=p,u=m,d=g}}l&&(a(e,t+i+.13*r,n,.16*r,.16*r,.36*r,b),o(e,t+i+.37*r,n,.16*r,.16*r,.16*r,b),a(e,t+i+.64*r,n,.014,.052*r,.6*r,b))}function j(e,t,n,r=1.1){s(e,t,n,e,t+r,n,.053,b),s(e-r*.29,t+r*.69,n,e+r*.29,t+r*.69,n,.05,b)}function M(e,t,n,r){o(e,t,n,r,r,.12,b),o(e,t,n+.055,r*.85,r*.85,.11,u);for(let[i,a]of[[-.45,.22],[.1,.68]])s(e,t,n+.18,e+r*i,t+r*a,n+.18,.042,m)}function N(e,t,n,r,a,o,s,f,p,m=h){i(e,t+a/2,n,r,a,o,s),l(e,t+a*.51,n+o/2+.03,r*.86,a*.82,f,p),i(e,t+a,n,r+.22,.22,o+.22,u),i(e,t+.12,n,r+.16,.24,o+.14,d),m&&c(e,t+a+.65,n,r+.31,1.3,o+.36,m)}function P(t,n,r,i,a=[u,d,0xc48e53,p],o=1){w(t,n-n/t,(s,c)=>{let l=o*(2.25+(c*7+e)%11*.19);N(s,r,i+Math.sin(c)*.45,n/t-.07,l,2.4,a[c%a.length],2,l>3?3:2,c%3?S:h)})}function F(e,t,n,r,a,o=u){i(e,t+.62,n,r,.14,.18,o),w(a,r-.1,e=>i(e,t+.29,n,.115,.62,.115,o),e)}function I(e,t,n,r,a=_,o=6){i(e,r/2,t,n,r,n*.78,a);for(let a of C)i(e+a*n*.48,r/2,t,.17,r+.24,.82*n,p),i(e+a*n*.502,r/2,t,.11,r*.97,n*.43,m);w(o,n*.83,e=>i(e,r/2,t+.4*n,.057,r,.09,v),e);for(let a=.63;a<r;a+=.66)i(e,a,t,n+.04,.063,n*.8,h);i(e,r,t,n+.16,.2,n*.82,f),i(e,r+.23,t,n*.63,.35,n*.47,h)}function L(e,t,n,r,i,s,c){k(e,t,n,r,i,s,8),a(e,t+i+r*1.4,n,.025,r*1.1,r*2.9,c,8),o(e,t+i+r*2.9,n,.12,.12,.12,b)}switch(e){case 15:P(11,26,0,-3.9,[0xf1c778,0xe68c5c,u,d],1.2),a(8.7,3.8,-1.2,1.55,1.7,7.6,2529465,32),o(8.7,7.5,-1.2,1.55,2.8,1.55,2529465);for(let e=0;e<20;e++){let t=e<15?1.69-e*.008:1.55*Math.cos((e-15)*.182);a(8.7,.4+e*.48,-1.2,t,t,.109,e<5?0xce6338:v)}N(-1.9,0,0,8.7,4.7,4,0xd79c55,8,2,S);for(let e of C){L(-1.9+1.36*e,4,-.92,.88,6.45,d,u);for(let t=0;t<2;t++){let n=-1.9+e*(1.15+t*2.22),r=10.4-1.42*t;a(n,r*.5,1.66,.47,1.13,r,0xd79c55,12);for(let e=0;e<6;e++){let t=1.1-(e+.5)*.11;a(n,r*(e+.5)/6,1.66,t+.06,t+.06,.14,u,12);for(let a of C)i(n+a*.17,r*(e+.5)/6,1.65+t,.14,r/9,.12,5650473)}a(n,r+.92,1.66,.12,.55,2,d,10);for(let e=0;e<3;e++)o(n,r+1.6+e*.36,1.66,.34-.036*e,.32,.34-.036*e,[y,x,b][e]);j(n,r+2.42,1.66,.83)}}a(-1.9,7.15,-1.9,.05,2.1,14.3,p,10),j(-1.9,14,-1.9,1.6),E(-1.9,3.45,2.5,4.25,4.2,.9,d),j(-1.9,7.7,2.62),w(3,3,e=>{i(e,1.37,2.6,.92,2.7,.28,m),o(e,2.65,2.6,.46,.74,.15,m)},-1.9);break;case 16:w(6,19,(e,t)=>{let n=[5.7,7.8,7.2,6,9,6.1][t];N(e,0,-2.8,3.91,n,3.5,t%2?u:p,3,5,h);for(let t=1;t<5;t++)i(e,t*n/5,-.91,3.99,.1,.4,f)});for(let e of C){N(4.5*e,0,.4,5.4,6.1,3.1,f,4,4,null);for(let t=1;t<4;t++)F(e*4.5,t*1.52,2.33,5.6,20,g);w(5,5.2,e=>O(e,0,2.13,6.1,.14),4.5*e),F(4.5*e,6.1,2.14,5.3,16)}k(0,0,1.45,2.55,3.5,p,15),k(0,3.54,1.45,2.25,4,u);for(let e=0;e<12;e++){let t=(e+.5)*Math.PI/6;O(2.42*Math.sin(t),3.5,1.45+2.42*Math.cos(t),4.18,.19),o(2.49*Math.sin(t),7.88,1.45+2.49*Math.cos(t),.25,.44,.25,f)}a(0,7.64,1.45,2.73,2.78,.52,u),a(0,7.89,1.45,2.59,2.59,.18,b),A(0,8,1.45,2.37,3.02,h,!1),o(0,11.38,1.45,.31,.52,.33,g),o(0,12.05,1.45,.22,.24,.22,g);for(let e of C)o(e*.54,11.98,1.45,.28,.97,.15,m).rotation.z=-e*.63;break;case 17:{let e=0xcc3924,t=9316635;i(0,3.78,0,32,.48,2.58,g);for(let n of C){let r=n*1.18;for(let t of[2.91,3.78,4.16])i(0,t,r,32,.14,.14,e);w(54,31.4,(t,n)=>s(t-.31,2.94,r,t+.31,3.78,r,.063,e)),w(54,31.4,e=>s(e+.31,2.94,r,e-.31,3.78,r,.063,t));let a=e=>Math.abs(e)<=8?5.15+6.6*e*e/64:11.75-(Math.abs(e)-8)*.89;for(let n=0;n<64;n++){let i=n*.5-16;s(i,a(i),r,i+.5,a(i+.5),r,.103,e),s(i,a(i),r,i,4.03,r,.026,t)}}for(let n of[-8,8]){i(n,.66,0,2.12,1.32,4.8,p);for(let r of C)i(n,6.46,1.54*r,.65,11,.59,e),i(n,11.98,1.54*r,.77,.24,.81,t);for(let t=1.4;t<11.5;t+=2.02){i(n,t,0,.55,.31,3.5,e);for(let r of C)s(n,t,1.54*r,n,t+2.02,-1.54*r,.125,e)}i(n,11.63,0,.6,.51,3.7,e)}break}case 18:for(let e of[-10.2,-5.27,0,5.27,10.2]){let t=e===0||Math.abs(e)>8,n=e===0?6.1:4.7,r=t?6.5:5.7,a=t?.22:-.8;if(N(e,0,a,n,r,4,p,4,3,null),i(e,r*.36,a,n+.14,.25,4.14,u),c(e,r+.99,a,n+.16,2,4.08,h),w(3,n*.71,e=>{i(e,r+.43,a+1.63,.65,.82,.59,u),i(e,r+.46,a+1.94,.39,.56,.05,m),c(e,r+.97,a+1.64,.77,.33,.68,h)},e),t){E(e,r,2.51,n,1.52,.62),w(5,n*.9,e=>O(e,2.2,2.65,r-2.2,.15),e);for(let t of C)i(e+t*1.72,r+1.54,a-.12,.62,2.4,.74,d)}}a(0,.27,5.78,2.26,2.42,.54,d),a(0,.57,5.78,2.15,2.1,.09,v);for(let e of[-1,0,1])o(.42*e,1.5,5.78,.31,1,.29,y);for(let e of[2.4,3.54])a(0,e,5.78,3.68-e*.84,.32,.5,y),a(0,e+.49,5.78,.11,.21,.9,y);break;case 19:{let e=8867890,t=5454123,n=[[0,4.45,1.59],[4.18,2.78,1.39],[7.88,1.5,1.03],[11.52,.86,.66],[18.3,.27,.39]];for(let r of C)for(let a of C){let o=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n);for(let c=1;c<n.length;c++){let l=c===4?8:4;for(let u=0;u<l;u++){let[d,f,p]=o(n[c-1],n[c],u/l),[m,h,g]=o(n[c-1],n[c],(u+1)/l);for(let n of C)s(f*r+n*p/2,d,f*a,h*r+n*g/2,m,h*a,.119,e),s(f*r+n*p/2,d,f*a,h*r-n*g/2,m,h*a,.067,t),s(f*r,d,f*a+n*p/2,h*r,m,h*a+n*g/2,.095,e),s(f*r,d,f*a+n*p/2,h*r,m,h*a-n*g/2,.052,t);i(r*f,d,a*f,p,.082,p,e)}}if(i(r*4.45,.26,a*4.45,2.04,.52,2.04,d),!(a<0))for(let t=0;t<16;t++){let n=Math.PI*t/16,i=n+Math.PI/16,a=Math.cos(n)*3.95,o=Math.sin(n)*3.77;s(a,o,3.28*r,Math.cos(i)*3.95,Math.sin(i)*3.77,3.28*r,.139,e),s(3.28*r,o,a,3.28*r,Math.sin(i)*3.77,Math.cos(i)*3.95,.139,e),Math.abs(a)<3.3&&s(a,o,r*3.28,a,4.18,r*3.28,.071,e)}}for(let[n,r]of[[7.5,4.18],[4.6,7.88],[1.68,18.3]])i(0,r,0,n,.53,n,t),i(0,r+.29,0,n+.2,.14,n+.2,e),i(0,r-.26,0,n+.1,.1,n+.1,b);a(0,19.12,0,.35,.64,1.26,e),a(0,20.18,0,.052,.11,1.77,g),o(0,21.04,0,.097,.097,.097,x),P(11,25,0,-8,[u,d,p],.79);break}case 20:for(let e of[-1.33,1.33]){D(0,.2,e,15.2,6.83,1.07,0xc3a17a,6.26);for(let t of C)i(t*7.52,3.65,e,1.05,7.3,1.35,d),i(t*7.52,7.22,e,1.55,.45,1.67,u),i(t*7.52,.72,e,2.29,1.44,2.52,p),D(t*10.4,3,e,5.14,4.1,1.16,d,3.28),i(t*12.98,3.66,e,1.34,7.32,1.5,p),i(t*8.46,1.5,e,1.25,3,1.24,d);F(0,7.62,e*1.35,27.7,64,m)}i(0,7.34,0,27.8,.52,3.95,p),i(0,7.64,0,27.8,.11,3.73,h),N(-10.52,7.5,-4,4.3,3.34,3.4,d,4,2),L(-11.56,10.9,-4,.71,2.8,p,y);break;case 21:N(0,0,-.8,17,5.6,4.1,u,10,2,h),N(0,0,0,7.1,6.74,7.22,p,4,2,h),w(4,5.9,e=>O(e,0,3.76,6.64,.24,u)),E(0,6.69,3.74,7.6,1.88,.75),i(0,1.43,3.68,1.55,2.84,.22,g),N(-5.96,0,0,3.95,8.33,4,u,2,3,null),M(-5.96,7.03,2.13,.91),k(-5.96,8.46,0,1.55,1.89,u,8),A(-5.96,10.33,0,1.77,1.62,h,!1),a(-5.96,12.28,0,.2,.83,1.39,h),j(-5.96,13,0,1.35);for(let e of C)for(let t of[3.95,6.76,8.41])O(e*t,0,1.4,5.67,.24),o(e*t,6.02,1.43,.22,.59,.22,u);break;case 22:{let e=0xba563c;N(0,0,-.31,17,4.5,5.6,e,15,2,h),N(0,4.43,-.44,13,2.6,3.5,e,11,1,h);for(let t of C){let n=6.01*t;for(let r of C)L(n+r*2.15,0,2.61,.78,8.35-(r===t?.78:0),e,h);k(n,0,0,2.94,7.8,e,14),k(n,7.85,0,2.32,2.7,e),t===-1?(a(n,12.54,0,.12,2.61,4,h,8),j(n,14.53,0)):(A(n,10.57,0,2.35,1.68,h,!1),k(n,12.11,0,1,1.46,e,8),a(n,14.5,0,.07,1.2,1.89,h,8),j(n,15.4,0))}w(8,8.21,e=>i(e,2.33,2.55,.35,4.62,.65,9583659));break}case 23:N(0,0,-.5,25,5,5,p,18,2,y);for(let e of C)N(e*10.74,0,0,4.17,5.76,6.1,u,3,2,y),F(e*10.74,5.81,3.07,4.46,11);k(0,5.64,-.2,4.22,2.32,p,22),A(0,8,-.2,4.14,3.12,6597525),N(0,0,.33,10.65,5.84,5.78,u,5,2,null);for(let e=0;e<4;e++)i(0,e*.15+.075,4,11.8-.34*e,.15,4.3-.45*e,p);w(6,9.42,e=>O(e,.5,4.63,5.48,.41)),i(0,6.1,4,11.11,.63,2.22,u),E(0,6.48,4.01,11.41,2.09,2.36,d),o(0,7.42,5.19,.73,.61,.09,u);break;case 24:for(let[e,t,n,r,i]of[[-13,-2,3.8,7.7,_],[-9,0,3.8,14.7,0xb0785a],[-5.7,-3,3,11,h],[-2,0,4.2,9,v],[2,-3,4.2,18.43,_],[6,0,3.1,14,m],[9.2,-1,3.2,11,_],[12.52,-3,3,6.12,h]])I(e,t,n,r,i);i(-9,15.48,0,2.4,1.52,2.4,x),a(-9,17.74,0,0,1.88,3.21,d,4).rotation.y=Math.PI/4;for(let e of[.1,3.89])i(e,9.7,-1.25,.62,19.4,.74,u);for(let e=0;e<5;e++)i(2,e*3.48+3,-1.21,4.03,1.42,.39,e%2?p:v);s(2,18,-2,2,21.5,-2,.12,g),a(-4.61,6.1,1,1.35,1.35,12.2,_,24);for(let e=1;e<=20;e++)a(-4.61,e*.61,1,1.4,1.4,.077,v);P(13,28,0,3.32,[d,u,0xdb8770],.65);break;case 25:{let e=[0xdac581,0xc97461,0xf6e9c2,0xa0bfba,0xe3aa6a,0xe0bca3,0xf0cd91];w(6,20,e=>D(e,0,0,4,2.66,4.24,9858384,2.09)),w(7,24,e=>{i(e,1.14,0,.8,2.28,5.3,d),a(e,2.38,2.6,.01,.58,.67,p,6)}),i(0,2.78,0,24.49,.47,4.62,g),w(10,21.6,(t,n)=>{let r=3.63+n*3%7*.29,a=e[n%7],o=n%3?6567988:3688515;i(t,3+r/2,0,2.39,r,4.7,a),c(t,3.85+r,0,4.99,1.72,2.45,n%4?S:h,Math.PI/2),E(t,3+r,2.32,2.4,1.67,.1,a),i(t,r+3.51,2.45,.52,.65,.1,g),l(t,3+r/2,2.38,1.82,r*.83,2,3),w(3,2.22,e=>i(e,3+r/2,2.48,.113,r,.13,o),t);for(let e=0;e<=3;e++)i(t,3+r*e/3,2.48,2.4,.12,.13,o);for(let e of C)s(t,3+r,2.48,t+e*1.12,r+3.91,2.48,.073,o),s(t+e*1.16,2.67,1.55,t+e*1.16,3.24,2.46,.13,o);i(t+.88,r+4.18,-.4,.4,1.57,.48,x)}),L(-9.8,0,-3.15,1.34,11.76,p,y);break}case 26:{P(11,28,0,-4,[d,p,0xd39878,u],1.2);let e=2.79;N(e,0,-.62,8.52,7.25,6.53,d,5,3,null),k(e,6.97,-.62,3.65,3.58,p,16),A(e,10.48,-.62,3.84,4.34,d,!1),k(e,14.63,-.62,1.08,1.33,u,8),A(e,16,-.62,1.15,.88,y,!1),j(e,16.91,-.62,1.37);for(let t of C)L(e+t*3.79,0,2,.86,8.79,p,h),L(e+t*3.79,0,-3,.86,8.79,p,h);N(-7.31,0,0,9.56,6.12,5.67,u,8,2,y),w(8,9.23,e=>O(e,0,3,5.96,.21),-7.31),k(-9.73,6.27,0,1.45,3.42,d,8),A(-9.73,9.68,0,1.69,1.81,y,!1),L(-9.73,11.21,0,.75,1.56,d,y),w(8,24.5,e=>D(e,0,5,3.5,2.34,1.8,0xb39168,1.84)),F(0,2.36,5.84,28,60);break}case 27:w(5,22,e=>D(e,0,0,5.5,3.34,3.41,9532502,2.73)),w(6,27.5,(e,t)=>{i(e,1.67,0,.78,3.34,4.6,d),i(e,3.91,1.52,.79,1.33,.79,d),a(e,5.22,1.52,.21,.53,1.49,g,9),o(e,6.15,1.52,.23,.27,.25,g),s(e,5.67,1.51,e+.4,5.97,1.51,.115,g),t%2==0&&j(e-.33,5.26,1.21,1.33)}),i(0,3.38,0,27.9,.25,4,p),i(0,3.78,1.78,27.81,.68,.39,d),N(7,3.45,-1.58,5.82,8.38,4.92,0xb89c75,4,3,null),i(7,5.13,1.03,2.15,3.32,.19,m),o(7,6.74,1.04,1.08,1.08,.12,m),c(7,13.43,-1.58,5.97,3.5,5.31,m);for(let e of C)for(let t of C)L(7+e*2.52,10.57,-1.58+t*2,.53,1.96,d,h);P(7,18,0,-8,[0xe0b688,p,u],1.28);for(let e of[-11,-8.25])L(e,0,-7.42,1.07,8.2,p,m);break;case 28:I(-11,-1,4,10.15,v),I(-6.75,-2.14,3.39,15.17,_),I(7.21,-1.84,3.68,13.76,_),I(11.04,-1.61,3.43,8.7,h);for(let[e,t,n,r]of[[13,3.42,0,13],[8.6,3.7,3.42,8],[5.3,5.27,7.12,6],[4.32,2.12,12.39,4],[3.16,3.25,14.51,3]]){N(0,n,.6,e,t,e*.6,p,r,Math.round(t/1.26),null),w(r+1,e-.04,r=>i(r,n+t/2,.67+e*.3,.13,t,.15,u));for(let r of C)a(r*e*.46,n+t+.43,.56+e*.26,.04,.32,1.27,d,4)}M(0,16.16,1.72,.9),a(0,18.54,.6,.42,2.12,1.63,y,4).rotation.y=Math.PI/4,s(0,19.21,.6,0,22.69,.6,.139,g),o(0,20.33,.6,.44,.44,.44,b);break;case 29:{let e=4.26;a(e,8.77,-1,.49,1.03,17.54,p,32),o(e,15.33,-1,2.08,2.08,2.08,0xb0bec5);for(let t of[-1,0,1])a(e,15.33+t*.28,-1,2.12,2.12,.149,t===0?_:m,32);a(e,17.41,-1,.45,.68,.64,f);for(let t=0;t<10;t++)a(e,17.95+t*.48,-1,.278-.021*t,.29-.021*t,.5,t%2?f:0xec2e25);N(-5.41,0,-.78,10.6,5.58,5.88,d,8,2,null),k(-5.41,5.62,-.78,3.04,2.7,p,16),A(-5.41,8.33,-.78,3.14,3.29,6597525,!1),L(-5.41,11.41,-.78,.51,.68,u,y);for(let e of C){let t=-5.41+4.3*e;k(t,0,1.42,1.06,5.99,p,8),A(t,6.02,1.42,1.16,1.57,y)}E(-5.41,5.13,2.61,5.75,1.38,1.14),w(4,4.53,e=>O(e,0,3.02,5.12,.25),-5.41),N(10,0,0,9.24,4.32,5,x,9,3,null),N(10,0,1.06,2.79,9,2.83,x,3,5,null),M(10,7.52,2.61,.68),w(6,2.83,e=>i(e,9.32,2.45,.27,.52,.31,x),10),P(12,28,0,-4,[u,p,d],1.32)}}}:function(e,t){let{T:n,group:r,box:i,cyl:a,ball:o,beam:s,roof:c,windows:l}=t,u=0xffefcf,d=0xd4b68f,f=0xf6b535,p=0xf2bc59,m=4754298,h=2384985,g=3623e3,_=5399926,v=0xb44930,y=0xa44935,b=8205607,x=0xe65635,S=1451571,C=2639198,w=0xf5f3ed,T=[-1,1],E=2*Math.PI;function D(e,t,n,r){for(let i=0;i<e;i++)r(t+(i-(e-1)/2)*n,i)}function O(e,t,n,r,i){for(let a=0;a<e;a++){let o=a*E/e;i(t+r*Math.sin(o),n+r*Math.cos(o),o)}}function k(e,t,i,a,o,s){{let c=[e-a/2,t,i,e+a/2,t,i,e,t+o,i],l=new n.BufferGeometry;l.setAttribute(`position`,new n.Float32BufferAttribute(c,3)),l.computeVertexNormals(),r.add(new n.Mesh(l,new n.MeshStandardMaterial({color:s,side:n.DoubleSide})))}}function A(e,t,n,r,i,a,o,c=14){let l=e+r/2,u=t;for(let d=1;d<=c;d++){let f=Math.PI*d/c,p=e+r/2*Math.cos(f),m=t+i*Math.sin(f);s(l,u,n,p,m,n,a,o),l=p,u=m}}function j(e,t,n,r,i=0xb57b37){a(e,t+r/2,n,.012,r*.045,r,i,8),o(e,t+r*.78,n,r*.081,r*.081,r*.081,f)}function M(e,t,n,r,i=1.5){D(n,e,r,(n,r)=>{let s=i*(.84+.16*Math.sin(r*3.1+e+r*.55));a(n,.35*s,t,.045*s,.068*s,.7*s,7755072,7),o(n,.78*s,t,.42*s,.49*s,.39*s,[3371076,5736771,1523252,4489016][r%4]),o(n-.12*s,.99*s,t,.31*s,.32*s,.3*s,r%2?6658361:4424517)})}function N(e,t,n,r,a,o,s,f=6,p=2,m=.94){i(e,r/2,t,n,r,a,o),i(e,.18,t,n+.14,.36,a+.14,d),i(e,r,t,n+.18,.22,a+.2,u);for(let o=1;o<p;o++)i(e,.28+(r-.48)*o/p,t,n+.09,.095,a+.09,d);l(e,r*.5+.09,t+a/2+.03,n*.89,r*.82,f,p);for(let o of T)i(e+o*(n/2-.13),r*.52,t+a/2+.035,.21,r-.31,.14,u),l(e+o*(n/2+.03),r*.5+.09,t,a*.84,r*.82,Math.max(1,Math.round(a/1.2)),p,o*Math.PI/2);c(e,r+.1+m/2,t,n+.26,m,a+.3,s),i(e,r+.1+m,t,n+.3,.09,.13,s)}function P(e,t,n,r,o,s,c=u){let l=r/s,d=l*.365;i(e,t+o*.5,n-.15,r,o,.19,S),D(s+1,e,l,e=>{a(e,t+o*.44,n+.12,l*.069,l*.1,o*.88,c,8);for(let r of[.1,o-d-.03])i(e,t+r,n+.12,l*.3,.18,.39,c)}),D(s,e,l,e=>A(e,t+o-d-.03,n+.12,l*.91,d,.072,c,9)),i(e,t+o+.09,n+.04,r+.5,.2,.62,c)}function F(e,t,n,r,a,o,s=u,c=5){for(let l=0;l<c;l++){let u=r*(c-l)/c,d=t+(l+.5)*a/c;if(i(e,d,n,u,a/c,.34,o),i(e,d+a/(2*c),n,u+.09,.085,.45,s),l<c-1)for(let t of T)i(e+t*u*.28,d,n+.196,r*.076,a/c*.6,.05,S)}j(e,t+a,n,.53)}function I(e,t,n,r,o,s,c,l=!1){a(e,r/2,t,n,n*1.07,r,s,12);for(let i of[.2,r-.91,r-.05])a(e,i,t,n*1.13,n*1.13,.14,u,12);for(let a of[r-1.42,r-.48])O(8,e,t,n,(e,t,r)=>i(e,a,t,n*.32,.56,.056,S,r));let d=r+o*.27;a(e,d,t,l?n*.36:n*.18,n*1.24,o*.54,c,12),l&&(a(e,r+o*.62,t,n*.35,n*.4,.22*o,g,8),a(e,r+o*.71,t,n*.52,n*.52,.08*o,f,8)),a(e,r+o*.77,t,.026,n*(l?.6:.19),o*.46,c,12),j(e,r+o,t,.6)}function L(e,t,n,r,c=m){a(e,t+.27*r,n,r*.95,r,.54*r,d,16),O(16,e,n,r*.975,(e,n,a)=>i(e,t+.27*r,n,r*.165,.37*r,.06,C,a)),a(e,t+.56*r,n,r*1.08,r*1.1,r*.14,u,24),o(e,t+.56*r,n,r*1.06,1.03*r,r*1.06,c),O(12,0,0,1,(i,a)=>{for(let o=0;o<6;o++){let c=o*E/24,l=c+E/24,u=1.075*r;s(e+u*i*Math.cos(c),t+r*(.56+1.03*Math.sin(c)),n+u*a*Math.cos(c),e+u*i*Math.cos(l),t+r*(.56+1.03*Math.sin(l)),n+u*a*Math.cos(l),r*.018,h)}}),a(e,t+1.7*r,n,r*.16,r*.22,.35*r,0xb57b37,12),o(e,t+1.9*r,n,r*.22,r*.21,r*.22,c),j(e,t+2.06*r,n,.61*r)}function R(e,t,n,r){o(e,t,n,r,r,r*.18,f),o(e,t,n+.055,r*.9,r*.9,r*.18,S);for(let i=0;i<12;i++){let a=i*E/12;o(e+r*.76*Math.sin(a),t+r*.76*Math.cos(a),n+r*.26,.03,.03,.024,u)}for(let[i,a]of[[-.94,.55],[1.12,.8]])s(e,t,n+r*.29,e+r*a*Math.sin(i),t+r*a*Math.cos(i),n+r*.29,.034,u)}function ee(e,t,n=.46){i(0,n/2,t-2.6,e,n,5.2,8942951),i(0,n,t-2.59,e+.15,.15,5.31,d),D(Math.round(e/1.4),0,1.35,e=>a(e,n+.19,t-.07,.072,.1,.38,g,10))}function te(e,t,n=1){i(e,n*.29,t,n*3.3,n*.56,n*.83,S),i(e,n*.54,t,n*3.35,.1,n*.89,u),i(e+n*.31,n*.78,t,n*1.6,n*.4,n*.7,v),s(e,n*.48,t,e,n*3.68,t,.043,d),s(e,n*3.58,t,e-n*1.72,n*.57,t,.013,_),s(e,n*3.58,t,e+n*1.72,n*.57,t,.013,_),k(e-n*.67,n*.91,t+.03,n*1.15,n*1.68,w)}function z(e,t,n,r,o,c){let l=o/2;i(e,n+r/2,t,o,r,o,c);for(let s of T)for(let c of T){let u=e+s*l,f=t+c*l;i(u,n+r*.51,f,o*.14,r*1.02,o*.14,d),a(u,n+r*1.09,f,.01,o*.13,r*.2,g,6)}for(let a of[.28,.58,.96,1])i(e,n+r*a,t,o+.3,.17,o+.3,d);for(let a of[.17,.43,.77])for(let s of T)i(e+s*l*.33,n+r*a,t+l,o*.18,r*.19,.095,S),k(e+s*l*.33,n+r*(a+.09),t+l+.051,o*.18,.35,S),i(e+l,n+r*a,t+s*l*.33,.095,r*.19,o*.18,S);a(e,n+r*1.27,t,.025,o*.6,r*.54,S,8),O(8,0,0,1,(i,a)=>{let l=(i,a)=>[e+Math.sin(a)*o*.62*(1-i),n+r*(1+.54*i),t+Math.cos(a)*o*.62*(1-i)],u=Math.atan2(i,a);s(...l(0,u),...l(1,u),.055,c);for(let e=0;e<7;e++)s(...l(e/8,u),...l(e/8,u+E/8),.044,c),s(...l(e/8,u),...l((e+1)/8,u+E/8),.043,c)}),j(e,n+r*1.54,t,.8)}function B(e,t,n,r){i(e,n*.22,t-1.6,4.6,n*.44,6,r),c(e,n*.49,t-1.6,4.9,n*.16,6.1,g,Math.PI/2);for(let o of T){z(e+o*1.69,t,0,n*.65,1.58,r);let s=e+o*1.61;for(let e of[-.49,.49])i(s+e,n*.236,t+1.47,.17,n*.472,.33,9011057),a(s+e,n*.503,t+1.47,0,.146,n*.082,g,6);for(let e of[.205,.439])i(s,n*e,t+1.55,1.27,.13,.35,0xaca18b);for(let e of[-.19,.19])i(s+e,n*.307,t+1.425,.29,n*.157,.12,S),k(s+e,n*.384,t+1.5,.29,.45,S);i(s,.79,t+1.455,.68,1.58,.15,S),k(s,1.57,t+1.5,.68,.58,S);for(let a=1;a<=6;a++)i(e+2.32*o,n*.19,t-a*.75,.16,n*.38,.21,r),i(e+2.3*o,n*.29,t-a*.75+.3,.09,n*.22,.25,S)}o(e,n*.32,t+1.414,.77,.77,.08,C);for(let r=0;r<10;r++)s(e,n*.32,t+1.51,e+.77*Math.cos(r*E/10),n*.32+.77*Math.sin(r*E/10),t+1.51,.045,d);i(e,1,t+1.42,1.2,2,.07,S),k(e,2,t+1.46,1.2,.98,S),k(e,n*.44,t+1.42,1.9,n*.11,d)}function ne(e,t,n,r,a,s=0){i(e,r/2,t,n,r,3.8,a),i(e,r,t,n+.12,.14,4,u),l(e,r*.57,t+1.93,n*.9,r*.69,3,4);for(let a of T)i(e+a*(n/2-.085),r/2,t+1.91,.12,r,.09,d);if(i(e,.79,t+1.92,n*.73,1.38,.1,S),i(e,1.52,t+2,n*.88,.16,.29,u),s===0){c(e,r+.68,t,n+.1,1.31,4.06,v);for(let a of T){let o=e+a*n*.24;i(o,r+.53,t+1.61,.71,.83,.72,u),i(o,r+.53,t+1.99,.43,.59,.08,C),c(o,r+1.11,t+1.61,.86,.37,.93,g,Math.PI/2)}}else c(e,r+1.01,t,n,1.96,3.82,g,Math.PI/2),s===1?F(e,r,t+2.06,n,2.38,a):(i(e,r+.68,t+2,n*.81,1.5,.4,a),o(e,r+1.49,t+2,n*.4,.92,.19,a),A(e,r+1.48,t+2.18,n*.81,.96,.095,u),l(e,r+1,t+2.24,n*.71,1.73,2,2));i(e+n*.33,r+1.18,t-.34,.38,1.9,.45,y),i(e+n*.33,r+2.1,t-.34,.51,.19,.56,d)}switch(e){case 30:for(let e=0;e<6;e++){let t=5.1-e*.51,n=.25+e*.31;i(0,n/2,t-3,18.3,n,6,d);for(let r of T)i(r*5,n,t,7.89,.32,.54,e%2?3371076:7379517),i(r*5,n-.1,t+.31,7.88,.17,.1,1523252);for(let e=0;e<3;e++)i(0,n-.09+e*.106,t+.25-e*.17,2.18,.14,.45,u)}i(0,.925,-.3,18.4,1.85,5.5,7379517),i(0,3.52,0,17.4,3.4,4,p),i(0,5.2,0,17.9,.31,4.52,u),c(0,5.65,0,17.52,.68,4.32,m),D(18,0,.94,e=>{i(e,3.5,2.02,.58,2.27,.09,C),o(e,4.59,2.04,.29,.26,.055,C),i(e,3.61,2.12,.041,2.36,.055,d),a(e+.42,3.51,2.18,.095,.135,3.1,u,10),o(e+.42,4.73,2.17,.23,.33,.23,d),j(e,5.34,2.1,.68)}),a(0,3.59,.66,2.51,2.51,3.5,p),O(16,0,.66,2.51,(e,t,n)=>{i(e,3.55,t,.56,2.35,.17,C,n),i(e+.43*Math.cos(n),3.62,t-.43*Math.sin(n),.21,3.37,.39,u,n)}),L(0,5.16,.65,2.13);break;case 31:B(-3.55,-.35,11.8,9600102),M(3.9,.9,6,1.55,3.37),ee(17,2);for(let e of[-7,1.4,6.9])if(i(e,.86,3,.98,1.7,1.78,d),e>0)for(let t of[2.4,3.6])i(e,3.48,t,.59,4.4,.51,b),i(e,5.65,t,.89,.33,.71,x);for(let e of[2.46,3.54]){for(let t of[1.73,2.53])i(0,t,e,16.9,.17,.16,b);for(let t=0;t<22;t++)s(-8.35+t*.76,1.73+t%2*.8,e,-7.59+t*.76,2.53-t%2*.8,e,.093,v)}i(0,1.62,3,17,.29,1.4,_);break;case 32:ee(18,3.95),N(0,-.36,13,5.3,5,p,g,14,4,1.32),N(-1.3,1,6.2,7.2,3,0xe6bc79,g,6,4),F(-1.3,7.3,2.6,3,1.65,p),L(-1.3,7.97,-.8,1.99,f);for(let[e,t,n,r,i]of[[-7,1.3,1.1,6.1,3],[-4.7,2.5,.8,7.1,3.4],[2.1,2.4,.7,7.5,2.95],[5.3,1.7,1.53,7.9,3.5],[7.4,.5,.75,5.9,2.8],[-5.8,-1.7,.84,9.12,2.7]])I(e,t,n,r,i,p,h,!0);for(let e of[-5.7,3.3,6.64])F(e,5.23,2.21,1.4,1.65,d,u,4);P(-1.2,.47,2.8,4.9,1.54,5);break;case 33:{let e=(e,t)=>8.4+1.23*Math.cos(3*E*e+.4*t)+2.75*(1-e)**5+1.6*e**8+.91*t;i(0,1.94,0,17,3.88,6,9453878),i(0,4.14,0,16.75,.71,5.87,S);for(let e of T)e>0&&l(0,2.1,e*3.04,16.8,2.83,39,5),l(8.52*e,2.1,0,5.96,2.83,14,5,Math.PI/2);i(0,4.51,0,17.41,.2,6.32,w);for(let t=0;t<52;t++){let n=(t+.5)/52,r=17.3*(n-.5),a=17.3/52;for(let o=0;o<8;o++){let s=o/7,c=3.12-(o+.5)*.78,l=e(n,s);if(i(r,(4.61+l)*.5,c,.33369230769230773,l-4.61,.78,5408677),i(r,l,c,.34469230769230774,.14,.82,w),o===0||t===0||t===51)for(let e=0;e<Math.floor((l-4.64)/.48);e++){let n=4.83+e*.48,s=[0x9ac4d7,4356772,6330298,C,0xb7d9de][(o+t*t+e*11+t*e)%5];o===0?i(r,n,3.13,a*.91,.43,.045,s):i(t===0?-8.66:8.66,n,c,.05,.43,.66,s)}}let o=e(n,0);t%2==0&&i(r,(o+4.57)*.5,3.15,.048,o-4.57,.056,0xacbbc5);let s=.44+.24*Math.cos(n*E*2);i(r,4.55+s*.5,3.17,a,s,.058,C)}break}case 34:i(0,.68,0,14.4,1.36,3.2,1391452);for(let e=0;e<8;e++)i(-7.3-e*.17,.7+e*.07,0,.38,1.4+e*.14,3.16-e*.38,1456223),i(0,1.53+e*.48,0,14.45-e*.46,.49,3.17-e*.13,w),i(0,1.56+e*.48,1.61-e*.065,13.4-e*.51,.21,.05,e===3?x:C),D(21,0,.57-e*.024,t=>i(t,1.56+e*.48,1.65-e*.065,.078,.28,.05,w));i(-4.33,5.61,0,2.04,.74,3.33,w),i(-4.33,5.72,0,2.13,.37,3.41,C),i(-4.33,6,0,2.19,.18,3.49,w);for(let e of[-3.88,-1.22])o(e,6.33,0,.4,.45,.4,w);i(2.4,6.12,0,2.3,1.96,1.74,x),i(2.4,7.21,0,2.31,.45,1.75,S),D(6,0,1.56,e=>o(e,3.2,1.52,.68,.22,.21,0xfa811e));for(let e=0;e<7;e++)a(7.5,.57+e*1.14,-2,1.06-e*.087,1.15-e*.087,1.14,e%2?w:x,24);a(7.5,8,-2,1.05,1.05,.21,g),a(7.5,8.52,-2,.59,.59,1,C),a(7.5,9.33,-2,.04,.94,.71,x),j(7.5,9.66,-2,.87),te(-4.5,3,.83);break;case 35:case 39:{let t=e===39;ee(20.7,2.67);let n=t?[b,3160127,y,u,3419434,6632233,7351841]:[p,0xc64e33,0xffdf8d,3642263,0xd6442d,0xfea831,5801654];if(D(7,0,2.92,(e,r)=>{let a=[6.7,8,7.35,6.64,8.28,7.73,6.21][r];ne(e,-.1+.2*Math.sin(r),2.88,a,n[r],t?1+r%2:0),t||(i(e,1.81,2.31,2.58,.22,1.01,r%2?x:u).rotation.x=.23)}),t){M(-5.65,2.47,2,5.8,4.29);for(let e=0;e<3;e++){let t=e*6-6;A(t,.17,4.2,5.66,1.13,.34,y);for(let e of T)i(t+e*2.83,.77,4.2,.53,1.54,.95,b)}i(0,1.62,4.2,18.3,.51,1.03,y),i(0,2.46,4.7,18.3,.09,.08,S),D(42,0,.43,e=>i(e,2.2,4.7,.05,.58,.05,S))}else te(-5,3.5,1.48),te(3.8,3.3,1.31),s(-5,5.42,3.42,3.8,4.62,3.31,.022,u),D(17,-.6,.47,(e,t)=>k(e,5.09-(e+.6)*.09,3.46,.38,-.37,[x,w,f][t%3]));break}case 36:N(0,-.75,15,5.88,4.1,0xb9764e,v,14,3,2.98),P(0,0,1.86,14.66,2.76,11,d),i(0,3.11,1.9,15,.41,.42,d),D(29,0,.5,e=>a(e,3.49,1.94,.062,.1,.49,u,7)),i(0,3.8,1.94,15,.12,.27,u),D(11,0,1.33,e=>{i(e,4.77,1.49,.91,1.73,.27,C),i(e,4.72,1.68,.083,1.84,.12,d),i(e,5.16,1.68,.92,.106,.12,d),i(e+.62,4.74,1.67,.17,2.31,.38,u),o(e+.62,5.58,1.87,.17,.22,.16,f)});for(let e of[-5.47,0,5.47]){F(e,5.96,1.6,e===0?4.7:2.79,e===0?3.68:2.58,y);for(let t of T)I(e+t*(e===0?2.36:1.41),1.6,.26,6.28,1.41,d,h)}R(0,7.03,1.91,.54);for(let e of[-6.9,6.9])j(e,8.86,-.75,1.52);break;case 37:N(0,0,18,4,4,d,v,16,3,1.85),N(0,.7,6.32,6.5,5,0xd7b08a,v,6,4,1.3),L(0,7.14,-.27,2.91),P(0,.15,3.42,4.5,2.77,3),k(0,5.85,3.27,5.6,1.52,u),R(0,5.77,3.42,.62);for(let e of T)I(e*7.8,1.38,1.43,5.6,3.65,d,h,!0),I(e*3.14,2.78,.66,6.87,2.4,u,m,!0),M(e*7,3.6,3,2.4,2.22);break;case 38:{let e=-2.6;a(e,5.25,0,.37,.87,10.5,w),a(e,10.6,0,1.66,.47,1.65,d),a(e,11.86,0,1.4,1.74,1.08,C);for(let t of[11.36,11.84,12.42])a(e,t,0,1.78-(t-11)*.22,1.78-(t-11)*.22,.13,w);a(e,12.67,0,.59,1.56,.52,g),a(e,13.58,0,.31,.52,1.31,w);for(let t=0;t<7;t++)a(e,14.4+t*.46,0,.16-t*.017,.17-t*.017,.46,t%2?w:x);for(let t=0;t<24;t++)o(e,.94+t*.36,.86-t*.016,.055,.07,.07,t%5?f:x);for(let[e,t,n,r]of[[-8,-1,6,v],[2,.45,8,w],[6,0,6,0xacbbc5],[9,-1,7,y]])for(let a=0;a<n;a++){let n=.27*Math.sin(a*.62+e),o=e+.38*Math.cos(a*.46);i(o,.42+a*.82,t,3.8,.85,3.54,r,n),l(o+1.79*Math.sin(n),.44+a*.82,t+1.79*Math.cos(n),3.7,.73,5,1,n),i(o,.82+a*.82,t,3.99,.084,3.72,_,n)}ee(23,3);break}case 40:N(-3,0,11.56,5.19,3.31,d,g,12,3,2.1),P(-3,.26,1.86,11.49,1.95,10),D(12,-3,.96,e=>{j(e,5.25,1.71,1.07),i(e,5.81,1.32,.42,.71,.64,u),i(e,5.88,1.67,.27,.39,.07,S),k(e,6.17,1.65,.71,.62,d)}),z(-2,1.73,0,9.21,2.12,u),j(-2,14.49,1.73,1),D(3,6.46,2.64,(e,t)=>{let n=[6.5,7.44,6.06][t];ne(e,-.1,2.64,n,[y,d,p][t],1+t%2);for(let t=0;t<5;t++)i(e,1.45+t*(n-1.5)/4,1.93,2.67,.145,.32,f);for(let t of T)j(e+t*1.03,n,1.86,1)});break;case 41:B(-3,-.56,12.8,6576471),N(-7,-1,3.65,3.11,4,0xb87e59,g,3,2),N(1.34,-1,3.1,3.73,3,0xe6bc79,v,3,2),ee(18,1.64);for(let e of[1.73,7.22]){for(let t of[1.9,3.31])A(e,1.65,t,5.58,1.92,.17,h),A(e,1.64,t,5.41,1.58,.11,m),D(11,e,.45,n=>{let r=Math.sqrt(1-((n-e)/2.79)**2)*1.92;s(n,1.49,t,n,1.66+r,t,.047,h),s(n,1.65+r,t,n,1.65+r,2.68,.06,h)});for(let t of T)a(e+t*2.75,.73,2.6,.47,.63,1.46,d,10);i(e,1.51,2.6,5.71,.32,1.84,h)}break;case 42:case 43:{let t=e===43,n=t?p:d;N(0,-1.7,17,4.96,3.87,n,v,18,3,1.19),N(0,-.8,5.57,5.88,3.25,n,g,6,3,.94);for(let e of T){let t=e*8.46;N(t,1.08,3.55,5.21,6.66,n,v,3,3,1.56),F(t,5.35,4.42,3.33,1.18,n,u,3),M(e*5.19,3.91,2,1.73,1.79)}if(D(6,0,.93,e=>{a(e,2.61,1.03,.12,.19,5.22,u),i(e,5.19,1.03,.52,.33,.57,d)}),i(0,5.48,1.08,5.92,.33,.88,u),k(0,5.65,1.51,5.97,1.47,u),k(0,5.74,1.55,5.01,1.15,n),R(0,6.12,1.61,.39),t){I(0,-4,1.65,9.22,3.1,p,b,!0);for(let e of T)D(3,3.9*e,1.13,e=>j(e,5.25,.25,.81))}else{L(0,5.86,-1.56,1.96,m),i(-2.41,.63,4.86,1.17,1.26,1.17,_),a(-2.41,4.21,4.86,.23,.33,5.93,7693148),i(-2.41,7.24,4.86,.88,.22,.88,f),o(-2.41,7.79,4.86,.26,.61,.26,h);for(let e of T)s(-2.41,7.97,4.86,-2.41+e*.57,8.48,4.8,.093,m)}break}case 44:z(-1.83,.81,0,9.3,2.91,0xab5541),i(1.39,2.4,-1.03,8.13,4.81,4.2,0xb26b53),c(1.39,6.12,-1.03,8.4,2.83,4.62,5467761);for(let e of T)I(3.96,-1+e*1.82,.54,6.04,2.68,0xac5946,h);D(6,2.54,.91,e=>{i(e,2.79,1.14,.42,2.31,.17,C),k(e,3.92,1.24,.42,.73,C),s(e+.33,4.3,1.02,e+.33,1.77,2.13,.14,d)}),R(-1.83,6.96,2.38,.75),i(-1.83,1.09,2.31,1.8,2.18,.16,S),k(-1.83,2.17,2.4,1.8,1.33,S),ne(-7.3,0,3.11,4.89,p,0),ne(-4.84,0,1.76,3.7,u,0),ne(7.43,0,3.66,4.37,y,0);break;default:throw Error(`Unknown northern landmark `+e)}})(e,{T:t7,group:{add({geometry:e,position:{x:t,y:n,z:r},color:i}){if(e instanceof e7){let a=e.points.length;c(`solid`,t,n,r,0,0,e.depth,i,0,6*a,2*(a+e.faces.length)).shape=e}else{let a=e.attributes.position;c(`panel`,t,n,r,0,0,0,i,0,a.count,a.count/3).shape=a.array}}},box:function(e,t,n,r,i,a,o,s=0){return a<.1&&Math.min(r,i)>5*a?c(`plate`,e,t,n,r,i,a,o,s,8,4):r<.1&&Math.min(a,i)>5*r?c(`plate`,e,t,n,a,i,r,o,s+Math.PI/2,8,4):c(`box`,e,t,n,r,i,a,o,s,24,12)},roof:function(e,t,n,r,i,a,o,s=0){return c(`roof`,e,t,n,r,i,a,o,s,18,8)},ball:function(e,n,r,i,a,o,s){let l=Math.max(i,a,o),u=l<.21?t?4:6:l<.85?t?8:12:l<3?t?12:16:t?16:20,d=Math.ceil(u/4)*2;return c(`sphere`,e,n,r,i,a,o,s,0,u*(d-1)+2,u*(d-1)*2,u,d)},cyl:l,beam:function(e,n,r,i,a,o,s,c){let u=i-e,d=a-n,f=o-r,p=Math.sqrt(u*u+d*d+f*f);if(!p)return;let m=s<.04?t?3:4:t?4:6,h=l((e+i)*.5,(n+a)*.5,(r+o)*.5,s,s,p,c,m);return h.axis=[u/p,d/p,f/p],h},windows:function(t,n,r,i,a,l,u,d=0){e===33&&t<0&&(d=-d);let f=i/l,p=a/u,m=Math.cos(d),h=Math.sin(d),g=Math.min(f,p)*.045;for(let e=0;e<l;e++)for(let i=0;i<u;i++){let a=(e+.5-l/2)*f,_=o()<.04+.56*s?0xffcb72:o()>.5?2702675:4413801;c(`pane`,t+a*m+h*g,n+p*(i+.5-u/2),r-a*h+m*g,f*.49,p*.65,0,_,d,4,2)}}}),{parts:n,vertices:r,indices:i,dusk:s}}(e+1,t),o=new Float32Array(r*3),s=new Float32Array(r*3),c=new Float32Array(r*3),l=r<65536?new Uint16Array(i):new Uint32Array(i),u=new gi,d=u.elements,f=new Ei,p=new br,m=new K(0,1,0),h=new K,g=new q,_=0,v=0,y,b,x;function S(e,t,n,r,i,a){o[_]=d[0]*e+d[4]*t+d[8]*n+y,o[_+1]=d[1]*e+d[5]*t+d[9]*n+b,o[_+2]=d[2]*e+d[6]*t+d[10]*n+x,s[_]=d[0]*r+d[4]*i+d[8]*a,s[_+1]=d[1]*r+d[5]*i+d[9]*a,s[_+2]=d[2]*r+d[6]*i+d[10]*a,c[_]=g.r,c[_+1]=g.g,c[_+2]=g.b,_+=3}function C(e,t,n){l[v++]=e,l[v++]=t,l[v++]=n}function w(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m){let h=_/3;S(e,t,n,f,p,m),S(r,i,a,f,p,m),S(o,s,c,f,p,m),S(l,u,d,f,p,m),C(h,h+1,h+2),C(h,h+2,h+3)}function T(e,t,n,r){if(e!==`roof`){if(w(-t,-n,r,t,-n,r,t,n,r,-t,n,r,0,0,1),e===`pane`||(w(t,-n,-r,-t,-n,-r,-t,n,-r,t,n,-r,0,0,-1),e===`plate`))return;w(t,-n,r,t,-n,-r,t,n,-r,t,n,r,1,0,0),w(-t,-n,-r,-t,-n,r,-t,n,r,-t,n,-r,-1,0,0),w(-t,n,r,t,n,r,t,n,-r,-t,n,-r,0,1,0)}else{let e=1/Math.sqrt(r*r+4*n*n);w(-t,-n,r,t,-n,r,t,n,0,-t,n,0,0,r*e,2*n*e),w(t,-n,-r,-t,-n,-r,-t,n,0,t,n,0,0,r*e,-2*n*e);for(let e=-1;e<=1;e+=2){let i=_/3;S(t*e,-n,r*e,e,0,0),S(t*e,-n,-r*e,e,0,0),S(t*e,n,0,e,0,0),C(i,i+1,i+2)}}w(-t,-n,-r,t,-n,-r,t,-n,r,-t,-n,r,0,-1,0)}function E(e,t,n,r){let i=_/3,a=n*.5,o=(t-e)/n,s=1/Math.sqrt(1+o*o);for(let n=0;n<r;n++){let c=n*2*Math.PI/r,l=Math.sin(c),u=Math.cos(c);S(e*l,a,e*u,l*s,o*s,u*s),S(t*l,-a,t*u,l*s,o*s,u*s);let d=i+2*n,f=i+2*((n+1)%r);t&&C(d,d+1,f+1),e&&C(d,f+1,f)}for(let n=1;n>=-1;n-=2){if(!(n>0?e:t))continue;let i=_/3;for(let o=0;o<r;o++){let s=o*2*Math.PI/r,c=n>0?e:t;S(c*Math.sin(s),a*n,c*Math.cos(s),0,n,0),o>1&&(n>0?C(i,i+o-1,i+o):C(i,i+o,i+o-1))}}}function D(e,t,n,r,i){let a=_/3,o=a+r*(i-1)+1;S(0,t,0,0,1,0);for(let s=1;s<i;s++){let c=s*Math.PI/i,l=Math.sin(c),u=Math.cos(c),d=_/3;for(let c=0;c<r;c++){let f=c*2*Math.PI/r,p=l*Math.sin(f),m=l*Math.cos(f),h=p/e,g=u/t,_=m/n,v=1/Math.sqrt(h*h+g*g+_*_);S(p*e,u*t,m*n,h*v,g*v,_*v);let y=d+c,b=d+(c+1)%r;s===1?C(a,y,b):(C(y-r,y,b),C(y-r,b,b-r)),s===i-1&&C(o,b,y)}}S(0,-t,0,0,-1,0)}function O({points:e,faces:t,depth:n}){let r=_/3,i=e.length;for(let{x:t,y:n}of e)S(t,n,0,0,0,-1);for(let{x:t,y:r}of e)S(t,r,n,0,0,1);for(let[e,n,a]of t)C(r+a,r+n,r+e),C(r+i+e,r+i+n,r+i+a);for(let t=0;t<i;t++){let{x:r,y:a}=e[t],{x:o,y:s}=e[(t+1)%i],c=1/Math.hypot(o-r,s-a);w(r,a,0,r,a,n,o,s,n,o,s,0,(a-s)*c,(o-r)*c,0)}}for(let e of n){let{kind:t,w:n,h:r,d:i,n:o,m:s,rotation:c}=e;if(y=e.x,b=e.y,x=e.z,e.axis?u.makeRotationFromQuaternion(p.setFromUnitVectors(m,h.fromArray(e.axis))):c.x||c.z?u.makeRotationFromEuler(f.set(c.x,c.y,c.z)):u.makeRotationY(c.y),g.setHex(e.color),e.color===0xffcb72&&g.multiplyScalar(1+2.7*a),t===`cyl`)E(n,i,r,o);else if(t===`sphere`)D(n,r,i,o,s);else if(t===`solid`)O(e.shape);else if(t===`panel`){let t=e.shape;for(let e=0;e<t.length;e+=9){let n=_/3;for(let n=e;n<e+9;n+=3)S(t[n],t[n+1],t[n+2],0,0,1);t[e+7]>t[e+1]?C(n,n+1,n+2):C(n,n+2,n+1)}}else T(t,n*.5,r*.5,i*.5)}let k=new Ts;k.setAttribute(`position`,new ls(o,3)),k.setAttribute(`normal`,new ls(s,3)),k.setAttribute(`color`,new ls(c,3)),k.setIndex(new ls(l,1)),k.computeBoundingBox();let A=k.boundingBox,j=A.getCenter(new K).negate();j.y=e===4?0:-A.min.y;for(let e=0;e<o.length;e+=3)o[e]+=j.x,o[e+1]+=j.y,o[e+2]+=j.z;return A.translate(j),k.computeBoundingSphere(),k}var r7=[54,46,57,61,64,43,53,60,67,48,59,46,53,57,69,56,52,43,86,42,45,58,43,69,39,56,43,72,78,40,57,58,54,46,43,47,55,72,46,58,72,49,45,63],i7=(e,t)=>.52+.36*Math.sin(e*.013+t)+.17*Math.sin(e*.033),a7=e=>1-W.smoothstep(function(e){let t=e%M,n=I(t),r=Math.max(0,Math.min(1,(940-(n.end-t))/315)),i=e<0||e<250?0:Math.max(0,1-(t-n.start)/240);return Math.max(r*r*(3-2*r),i*i*(3-2*i))}(e),.04,.62);function o7(e,t,n,r=!1){let i=new pc({map:e,side:2,alphaTest:.49,vertexColors:!r});return i.transparent=!0,i.forceSinglePass=!0,i.userData.cloud={value:0},i.userData.sun={value:new K(-.2,-.98,1)},i.customProgramCacheKey=()=>r?`woodland-skyline`:`woodland-tree`,i.onBeforeCompile=e=>{e.uniforms.woodlandSnow=t,e.uniforms.woodlandCover=i.userData.cloud,e.uniforms.fadeRange=n,e.uniforms.woodlandSun=i.userData.sun,e.vertexShader=`
      uniform vec2 fadeRange;
      uniform vec3 woodlandSun;
      varying vec2 woodFade;
    `+e.vertexShader.replace(`#include <project_vertex>`,`
      #include <project_vertex>
      #ifdef USE_INSTANCING
        // An approximate radial crown normal keeps the leaf cards from
        // lighting like flat perpendicular walls in backlit conditions.
        vec2 radial=instanceMatrix[0].xz*position.x+instanceMatrix[2].xz*position.z;
        float wrap=dot(woodlandSun.xy,radial)*inversesqrt(dot(radial,radial)+.54);
        float edge=smoothstep(-.28,.97,wrap*.78+position.y*.59);
        woodFade=vec2(smoothstep(fadeRange.x,fadeRange.y,-instanceMatrix[3].z),edge*woodlandSun.z);
      #else
        woodFade=vec2(smoothstep(fadeRange.x,fadeRange.y,-position.z),0.);
      #endif
    `),e.fragmentShader=`
      uniform float woodlandSnow,woodlandCover;
      varying vec2 woodFade;
    `+e.fragmentShader.replace(`#include <map_fragment>`,`
      vec4 texel=texture2D(map,vec2(vMapUv.x,abs(vMapUv.y)));
      ${r?`
        float key=texel.b-max(texel.r,texel.g);
        float coverage=1.-smoothstep(.028,.39,key);
        texel.b=min(texel.b,texel.g*.87);
        vec3 pigment=texel.rgb*vec3(1.09,1.05,.86)+vec3(.008,.009,.012);
        pigment*=mix(vec3(.48,.58,.68),vec3(1.13,1.11,1.),smoothstep(.10,.95,vMapUv.y));
      `:`
        float white=min(texel.r,min(texel.g,texel.b));
        float coverage=1.-smoothstep(.09,.45,white);
        vec3 pigment=max(vec3(.007,.009,.011),texel.rgb-.73*min(texel.b,.34));
        // Translucent yellow leaves along sun-facing crown edges, cool
        // occlusion between branches and around the feet of each tree.
        float canopy=smoothstep(.15,.94,vMapUv.y);
        float rim=woodFade.y*(.25+.75*canopy)*(1.-woodlandCover);
        pigment*=mix(.34,1.,coverage)*mix(vec3(.63,.74,.78),vec3(1.26,1.16,.96),canopy);
        pigment+=vec3(.92,.56,.14)*rim*(.026+.82*pigment.g);
        if(vMapUv.y<0.){
          coverage=1.;
          float bark=smoothstep(.047,.134,-vMapUv.y);
          pigment=clamp(texel.rgb,vec3(.022,.016,.014),vec3(.20,.15,.11))
            *mix(.23,1.,bark)*(.81+.43*woodFade.y);
        }
      `}
      pigment=mix(pigment,pigment*vec3(.54,.65,.89)+vec3(.013,.019,.032),woodlandCover);
      float dusting=smoothstep(.12,.79,vMapUv.y)*(.32+.68*smoothstep(.021,.20,pigment.g));
      pigment=mix(pigment,vec3(.84,.9,.98),woodlandSnow*dusting);
      diffuseColor*=vec4(pigment,coverage*texel.a);
    `).replace(`#include <fog_fragment>`,`
      #ifdef USE_FOG
        // Let thinning foliage reveal the hillside. Dense fog in rain and
        // snow should still leave the tree line darker than the sky.
        vec3 foliage=gl_FragColor.rgb;
        #include <fog_fragment>
        float veil=1./(1.+2.8*fogFactor);
        gl_FragColor.rgb=mix(foliage,gl_FragColor.rgb,veil);
      #endif
      gl_FragColor.a=1.-woodFade.x;
    `)},i}function s7(e,t,n,r){let i=new uf(1,1,139,1),{position:a,uv:o}=i.attributes;a.setUsage(wn),o.setUsage(wn);let s=o7(t,r,{value:new G(310,490)},!0);s.color.setHex(n<0?0xbfc6bf:0xf0f0ef);let c=new il(i,s);c.renderOrder=-1,c.frustumCulled=!1,e.add(c);let l,u=new q(0xffffff);return t=>{s.userData.cloud.value=e.userData.weather?.cloud??0;let r=e.userData.region;r&&s.color.copy(r.leaves).lerp(u,.15).multiplyScalar((n<0?.85:1)*(.46+.54*r.brightness));let i=Math.floor(t.distance/4)*4-48;for(let e=0;e<140;e++){let r=i+e*4,s=r-t.distance,c=W.smoothstep(i7(r,n),.21,.65),u=t.x(s)+n*(37-c*5+5*Math.cos(r*.053))+(n<0?-6:0),d=t.y(s)-1,f=py(r),p=my(f,n)?0:(6+c*15+2.2*Math.sin(r*.071))*a7(r)*f.density;if(a.setXYZ(e,u+n*2,d+p,-s),a.setXYZ(e+140,u,d,-s),i!==l){let t=(i%144+e*4)/72+n*.37;o.setXY(e,t,1),o.setXY(e+140,t,0)}}a.needsUpdate=!0,i!==l&&(o.needsUpdate=!0),l=i}}function c7(e,t=!1){let n=[],r=[],i=[],a=[],o=e===1,s=e===3,c=[.508,.494,.463,.456][e],l=[.153,.093,.203,.055][e],u=[.039,.023,.024,.021][e];function d(e,t){let o;for(let[s,c,l,u]of e){let e=n.length/3;for(let d=0;d<=t;d++){let f=d*Math.PI*2/t,p=Math.cos(f),m=Math.sin(f);n.push(s+u*p,c,l+u*m);let h=.56+.51*Math.max(0,-p*.84-m*.54)+.14*c;if(i.push(h,h*.95,h*.88),r.push((.472+.059*d/t)*.25,-.046-.11*Math.min(1,Math.max(0,c*4))),o!==void 0&&d<t){let t=o+d,n=e+d;a.push(t,n,t+1,n,n+1,t+1)}}o=e}}d([[0,-.095,0,u*1.91],[0,.014,0,u*1.38],[0,Math.min(.066,l*.69),0,u],[0,l,0,u*.92],[.008,.36,0,u*.7],[-.016,.63,.023,u*.32],[0,.82,.016,.001]],t?5:7);let f=s?5:o?8:6;for(let n=0;n<f;n++){let r=2.4*n+e*.72,i=l+(s?.042:o?.063:.054)*n,a=(o?.32:.41)*(1-.054*n),c=a*Math.cos(r),f=a*Math.sin(r),p=i+(o?.12:s?.38:.23);d([[0,i,0,u*.59],[c*.45,i+(p-i)*.63,f*.45,u*.31],[c,p,f,.001]],t?3:4)}function p(t,o,s,u,d,f){let p=Math.cos(t),m=Math.sin(t),h=n.length/3;for(let g=0;g<3;g++){let _=g*.5;for(let v=0;v<=f;v++){let y=v/f,b=(y-c)*o,x=Math.sin(_*Math.PI),S=d*(.41+x)*(1-2.8*b*b)-.18*b*b,C=l+_*(1-l-s)+x*.035*Math.sin(y*9+t);n.push(b*p+S*m,C,S*p-b*m),r.push((e+.004+.992*y)*.25,l+_*(1-l));let w=u*(.57+.53*_+.11*Math.sin(Math.PI*y));if(i.push(w,w,w),g<2&&v<f){let e=h+g*(f+1)+v,t=e+f+1;a.push(e,e+1,t,e+1,t+1,t)}}}}p(0,1,0,1,.065,6),p(1.53,.91,o?.028:.069,.91,-.071,5),t||p(-.84,.85,o?.105:.16,.87,.13,4);let m=new Ts;return m.setIndex(a),m.setAttribute(`position`,new J(n,3)),m.setAttribute(`uv`,new J(r,2)),m.setAttribute(`color`,new J(i,3)),m}function l7(e,t,n,r){let i=t>0?12.85:19.38,a=Math.abs(e),o=t>0?.28+(a-18)*.064:-.12+(a-22)*.03,s=a-i-1.55*Math.cos(n*.053);if(s>10)return o;let c=.48+Math.max(0,r)*(3.45+1.65*Math.sin(n*.102)+.36*Math.cos(n*.46)),l=s<3?.23*s/3:s<7?.23+(s-3)*.115:.69+(s-7)*.103;return Math.max(o,-.25+c*l)}var u7;function d7(e){return[`IT`,`CH`,`CZ`,`SK`,`HR`,`SI`,`DK`].includes(e)?`#006142`:`#063b7c`}function f7(e,t,n,r,i,a){let{country:o,road:s}=t;e.save(),e.translate(n,r),e.strokeStyle=e.fillStyle=`#fffcf2`,e.lineWidth=i*.032,e.beginPath();let c=o===`DE`&&s.startsWith(`A`);c?(e.moveTo(-i/2,-a*.35),e.lineTo(0,-a/2),e.lineTo(i/2,-a*.35),e.lineTo(i/2,a*.35),e.lineTo(0,a/2),e.lineTo(-i/2,a*.35),e.closePath()):e.roundRect(-i/2,-a/2,i,a,a*.08),[`CH`,`FR`,`AT`,`NL`,`PL`,`CZ`].includes(o)&&(e.fillStyle=`#b12623`,e.fill()),e.stroke(),e.textAlign=`center`,e.fillStyle=`#fffef6`,e.font=`bold `+a*.68+`px Arial`,e.fillText(c?s.slice(2):s.replace(` `,``),0,a*.24,i*.82),e.restore()}function p7(e,t={}){let n=new ya,r=new gi;n.matrixAutoUpdate=!1,e.add(n);let i=function(e,t){let n=new ya;n.name=`City landmark`,n.matrixAutoUpdate=!1,n.visible=!1;let r=new ya,i=new il(new su,new Ef({color:7563358})),a=new il(i.geometry,new Ef({color:0xcbc1aa})),o=new il(new Ts,function(){let e=new Ef({vertexColors:!0,side:2,transparent:!0});return e.forceSinglePass=!0,e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        if (diffuseColor.r>0.97 && diffuseColor.g>.56 && diffuseColor.b<.77)
          totalEmissiveRadiance+=diffuseColor.rgb*.24;
      `).replace(`#include <fog_fragment>`,`
        #ifdef USE_FOG
          float distanceFog = vFogDepth * fogDensity * .54;
          float haze = 1.-exp(-distanceFog*distanceFog);
          gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,haze);
          gl_FragColor.a*=1.-smoothstep(629.,852.,vFogDepth);
        #endif
      `)},e}());o.renderOrder=-46,r.add(i,a,o),n.add(r),e.add(n);let s=new gi,c=-1,l=-1,u,d;function f(e,t){let n=n7(e,t);o.geometry.dispose(),o.geometry=n,o.name=F[e].city,c=e,u=t,l=-1}return(e,p,m)=>{let h=p.remaining-m-85;n.visible=h<941&&h>-125;let{index:g}=p,_=!!t.compact;if(d&&(d.index!==g||d.compact!==_||h<=950)&&(cancelIdleCallback(d.handle),d=null),h<=-125||((c!==g||u!==_)&&(h<=950?f(g,_):!d&&typeof requestIdleCallback==`function`&&(d={index:g,compact:_,handle:requestIdleCallback(()=>{d=null,f(g,_)},{timeout:1800})})),h>950))return;let v=Math.round(e.distance+h);if(v!==l){let e=function(e,t,n){let r=n.getSize(new K),i=Math.min(r7[e]/n.max.y,111/r.x,60/r.z),a=r.x*i+6,o=r.z*i+5,s=(a*Math.cos(.49)+o*Math.sin(.49))*.5,c=Math.max(59,s+28),l=uy(F[e].city),u=[220,310,410,580].map(e=>{let n=yy(t-e);return{z:e,x:n.x(e),a:Math.atan(n.yaw(e)+n.heading),slope:n.heading}});function d(e){let t=e*c,n=0;for(let{z:e,x:r,a:i,slope:a}of u){let o=Math.abs((r+t*(Math.cos(i)+a*Math.sin(i)))/(e-t*Math.sin(i)));n+=Math.max(0,o-.21)*3+Math.max(0,.068-o)}return n+(e===1?.01:0)+(my(l,e)?0:.035)}let f=d(1)<d(-1)?1:-1,p=my(l,f);return{x:c*f,elevation:p?.72:3.85,rotation:-f*.49,width:a,depth:o,scale:i,water:p}}(p.index,v,o.geometry.boundingBox);r.position.set(e.x,e.elevation,0),r.rotation.y=e.rotation,o.scale.setScalar(e.scale),i.scale.set(e.width,10,e.depth),i.position.y=-5.18,a.scale.set(e.width+.24,.32,e.depth+.24),a.position.y=-.16,a.material.color.setHex(e.water?0xbdad94:0x9c9884),l=v}o2(n.matrix,e).multiply(s2(s,e,h)),n.matrixWorldNeedsUpdate=!0}}(e,t),a={value:0},o={value:0},s=function(e,t){let n=new Ef({color:0xf7f6f5,transparent:!0,depthWrite:!0});return n.onBeforeCompile=n=>{n.uniforms.streetDusk=e,n.uniforms.roofSnow=t,n.vertexShader=`
      attribute float useType;
      varying vec4 wallXY;
      varying vec3 building;
    `+n.vertexShader.replace(`#include <project_vertex>`,`
      #include <project_vertex>
      vec3 ext=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
      vec3 p=(position+.5)*ext;
      bool sideWall=abs(normal.x)>.5;
      wallXY=vec4(sideWall?p.z:p.x,p.y,sideWall?ext.z:ext.x,ext.y);
      building=vec3(useType,fract(dot(instanceMatrix[3].xz,vec2(.433,.183))),normal.y);
    `),n.fragmentShader=`
      uniform float streetDusk,roofSnow;
      varying vec4 wallXY;
      varying vec3 building;
      float paneSeed(vec2 id) {
        vec3 p=fract(vec3(id.xyx)*vec3(.1031,.1030,.0973));
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
    `+n.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      if(building.x>.5&&abs(building.z)<.1){
        bool office=building.x>1.5;
        float variant=building.y;
        vec2 bays=floor(wallXY.zw/vec2((office?1.64:2.41)+variant*.51,3.22)+.5);
        vec2 p=wallXY.xy/wallXY.zw*bays;
        vec2 aa=fwidth(p);
        vec2 edge=clamp(aa*.5,vec2(.012),vec2(.39));
        vec2 q=abs(fract(p)-.5);
        float fine=1.-smoothstep(.37,.98,max(aa.x,aa.y));
        vec2 width=office?vec2(.43,.354):vec2(.244,.29);
        vec2 mask=1.-smoothstep(width-edge,width+edge,q);
        float pane=mix(4.*width.x*width.y,mask.x*mask.y,fine);
        float light=paneSeed(floor(p)+floor(variant*100.));
        float row=paneSeed(vec2(floor(p.y),floor(variant*144.)));
        float occupancy=.012+streetDusk*(office?.29:.21);
        float on=mix(occupancy,step(1.-occupancy,light*.88+.12*row),fine);
        float t=wallXY.y/wallXY.w;
        vec3 wall=diffuseColor.rgb*(.43+.56*t);
        float band=smoothstep(.417-edge.y,.417+edge.y,q.y);
        wall*=1.-fine*band*(office?.3:.17);
        // Dark recesses, spandrels and warm strips of occupied offices.
        float mullion=1.-smoothstep(.0,.045+edge.x,q.x);
        vec3 glass=mix(vec3(.016,.032,.048),vec3(.145,.213,.268),t*t);
        glass*=.5+.45*t+.34*mix(.5,light,fine);
        glass*=1.-streetDusk*.55;
        glass=mix(glass,wall,.36*mullion*fine);
        diffuseColor.rgb=mix(wall,glass,pane);
        vec3 glow=mix(vec3(1.,.46,.146),vec3(.87,.884,.82),row*row);
        totalEmissiveRadiance+=glow*on*pane*(.092+.90*streetDusk);
      }
      if(building.z>.25)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.73,.80,.85),roofSnow*.83);
    `).replace(`#include <fog_fragment>`,`
      #ifdef USE_FOG
        float depth=vFogDepth*fogDensity*.675;
        float fade=(1.-smoothstep(630.,840.,vFogDepth))*exp(-depth*depth);
        gl_FragColor.rgb=mix(fogColor,gl_FragColor.rgb,fade);
      #endif
    `)},n}(a,o),c=[new su,function(){let e=[-.5,-.5,.5],t=[.5,-.5,.5],n=[.5,-.5,-.5],r=[-.5,-.5,-.5],i=[-.31,.5,0],a=[.31,.5,0],o=[e,t,a,e,a,i,t,n,a,n,r,i,n,i,a,r,e,i,r,n,t,t,e,r],s=new Ts;return s.setAttribute(`position`,new J(o.flat(),3)),s.computeVertexNormals(),s}()].map((e,t)=>{let r=t===0?700:146;e.setAttribute(`useType`,new sl(new Float32Array(r),1));let i=new hl(e,s,r);return i.count=0,i.frustumCulled=!1,i.renderOrder=-50,n.add(i),i}),l=new va,u=new q;function d(e,t,n,r,i,a,o,s=0,d=0){l.position.set(e,t+i/2,n),l.scale.set(r,i,a),l.rotation.set(0,d,0),l.updateMatrix();let f=c[+(s===-1)],p=f.count++;f.setMatrixAt(p,l.matrix),f.setColorAt(p,u.setHex(o)),f.geometry.attributes.useType.setX(p,s)}let f=-1,p;return l=>{let u=Math.min(l.distance,260),m=L(l.distance-u);i(l,m,u);let h=m.remaining-u+24;a.value=e.userData.region.dusk,o.value=e.userData.weather?.snow||0,n.visible=h<840&&h>-220,n.visible&&(s.opacity=1-W.smoothstep(h,535,840),(f!==m.index||p!==t.compact)&&(p=t.compact,function(e){for(let e of c)e.count=0;let t,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296,r=e=>e[Math.floor(n()*e.length)],i=uy(e.city),a=i.type===`port`,o=i.type===`city`,s=i.dry>.4||e.city===`Barcelona`,l=a?[9197639,0xa36c56,0xaa8164,9008493,0xc09878,0xb7bdba]:s?[0xe4caa2,0xce926e,0xefd8be,0xddd2bb,0xb99881,0xdbae81]:[0x998473,0xb3a99b,0xcdc0ae,0xd6c9bb,0xa68b78,0xddd3c1,0x989893,0xb37251],u=s?[9984328,8471863,0xa26141]:[5327955,6118497,7553849,5199449,8736064],f=[5203313,6715520,0x9ca5a5,9934743,6975349],m=[`Frankfurt`,`Warschau`,`Düsseldorf`,`Brüssel`,`Madrid`].includes(e.city);for(let s of[-1,1]){t=e.index*35899+(s===1?9097:107);let c=s<0?i.waterLeft:i.waterRight;d(s*207,-11,22,341,11.44,53,c?6642260:6118216),d(s*207,.44,22,341,.54,53,0xab9d87);let h=151+92*n();for(let e=0;e<3&&!(e===2&&p);e++){let t=40+n()*11;for(;t<358;){let i=10+e*3.2+n()*10,c=10+n()*7,p=s*(t+i*.5),g=[31,-21,-93][e]-n()*(e===0?19:31),_=Math.max(0,1-Math.abs(h-t)/115),v=m&&e>0&&_>.51&&n()<.58,y=v||e!==0&&n()<(o?.47:a?.25:.12),b=(n()-.5)*(e===0?.12:.3),x=2+e+Math.floor(n()*(2+e+_*3)+(o?_*2:0)),S=v?36+(21+n()*36)*_:3.2*x+.83,C=r(y?f:l),w=r(u);if(d(p,-7,g,i,7+S,c,C,y?2:1,b),d(p,S,g,i+.45,.45,c+.43,6643545,0,b),v){let e=4+n()*8;d(p,S+.45,g,i*.76,e,c*.83,C,2,b),d(p,S+e+.45,g,i*.79,.58,c*.86,4212050,0,b),n()>.42&&d(p,S+e+1,g,.46,4+10*n(),.46,5393995)}else if(!y&&n()<(o?.4:.76)){let e=2.3+n()*2.9;d(p,S+.45,g,i+.5,e,c+.5,w,-1,b),n()<.66&&d(p-i*.27,S+.44,g,.87,e+1.3,1.05,6376772,0,b)}else d(p-i*.15,S+.45,g,i*.36,1.2+n()*1.8,c*.5,7829111,0,b),n()<.28&&d(p+i*.24,S+.45,g,.45,3.5+n()*3,.45,5525065);e===0&&(d(p,1,g,i+.46,1.14,c+.5,7365978,0,b),d(p,4.24,g,i+.56,.29,c+.46,0xc1b8aa,0,b)),t+=i+1+n()*3+(n()<.135?11:0)}}}for(let e of c)e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0,e.geometry.attributes.useType.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}(m),f=m.index),o2(n.matrix,l).multiply(s2(r,l,h)),n.matrixWorldNeedsUpdate=!0)}}function m7(){let e=[],t=[],n=[],r=[],i=new q;return{add:function(a,o){let s=e.length/3;i.setHex(o),e.push(...a.attributes.position.array),t.push(...a.attributes.normal.array);for(let e=0;e<a.attributes.position.count;e++)n.push(i.r,i.g,i.b);for(let e of a.index.array)r.push(s+e)},finish:function(){let i=new Ts;return i.setIndex(r),i.setAttribute(`position`,new J(e,3)),i.setAttribute(`normal`,new J(t,3)),i.setAttribute(`color`,new J(n,3)),i}}}function h7(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new ru(r);return i.colorSpace=vn,i.anisotropy=4,i}async function g7(){let e=new tm,[t,n,r,i,a]=await Promise.all([e.loadAsync(`./valley.webp`),e.loadAsync(`./trees.webp`),e.loadAsync(`./asphalt.webp`),e.loadAsync(`./forest.webp`),e.loadAsync(`./grove.webp`)]);a.wrapS=z,a.anisotropy=4,n.anisotropy=4,a.colorSpace=n.colorSpace=t.colorSpace=vn;let o=h7(1008,168,e=>{e.translate(9,9),e.scale(1.5,1.5),e.fillStyle=`#fff`,e.fill(new Path2D(`M11 0H80V24H29V38H69L80 49V89L69 100H0V76H51V62H11L0 51V11Z M82 100L105 0H155L178 100H147L144 84H116L113 100Z M120 60H140L133 24H127Z M182 0H212V71H257V100H182Z M261 0H326V24H289V38H323V62H289V76H326V100H261Z M342 0H411V24H360V38H400L411 49V89L400 100H331V76H382V62H342L331 51V11Z M440 0H506L517 11V54L505 64L520 100H488L476 68H469V100H440Z M469 24V45H489V24Z M524 0H589V24H552V38H586V62H552V76H589V100H524Z M594 0H649L660 11V58L649 69H621V100H594Z M621 24V45H636V24Z`),`evenodd`)}),s=h7(2048,1024,e=>{let n=e.createLinearGradient(0,0,0,510);n.addColorStop(0,`#5275a4`),n.addColorStop(.67,`#b3c9df`),n.addColorStop(1,`#ffe8c7`),e.fillStyle=n,e.fillRect(0,0,2048,1024),e.drawImage(t.image,0,190,2048,405);let r=e.createLinearGradient(0,538,0,1024);r.addColorStop(0,`#29282a`),r.addColorStop(.16,`#5e5654`),r.addColorStop(1,`#302e32`),e.fillStyle=r,e.fillRect(0,547,2048,477);for(let t=0;t<60;t++){let n=t*173%2048,r=65+Math.cos(t*25.39)*43;e.fillStyle=`#25241e`,e.beginPath(),e.ellipse(n,553,36,r*.64,0,0,Math.PI*2),e.fill()}e.fillStyle=`#b9b8b2`,e.fillRect(0,543,2048,6),e.fillStyle=`#716c65`,e.fillRect(0,552,2048,4);for(let t=0;t<8;t++)e.fillStyle=`#847e74`,e.fillRect(52+256*t,667,135,8)});return s.mapping=303,r.wrapS=r.wrapT=ee,r.anisotropy=8,i.wrapS=z,i.anisotropy=4,i.colorSpace=vn,{valley:t,trees:n,logo:o,environment:s,gravel:r,wood:i,grove:a}}async function _7(e,t=`auto`,n){let r=A(t),i=new oy({canvas:e,antialias:!1,alpha:!1,powerPreference:`high-performance`}),a=function(e,t){let n=new to,r=new vm(-1,1,1,-1,0,1),i=new pi(1,1,{samples:t.samples}),a=new G,o=new K,s=new gi,c=new _o,l=new _o(new K(-.98,.02,-2.05),new K(.98,1.54,2.44)),u=matchMedia(`(any-pointer: coarse)`),d={frame:{value:i.texture},sun:{value:new G},aspect:{value:1},velocity:{value:0},bank:{value:0},daylight:{value:1},radius:{value:.01},meter:{value:new K},film:{value:new di},centre:{value:new G},focus:{value:new di},resolution:{value:a},taps:{value:8}},f=new Sf({uniforms:d,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 st;
      varying float visibility;
      uniform sampler2D frame;
      uniform vec2 sun;
      uniform float aspect,daylight,radius;
      void main(){
        // Estimate the exposed part of the solar disc once per screen corner.
        float exposed=0.;
        for(int i=0;i<20;i++){
          float a=float(i)*2.39996;
          vec2 offset=vec2(cos(a)/aspect,sin(a))*radius*sqrt((float(i)+.5)*.05);
          vec4 disc=texture2D(frame,sun+offset);
          exposed+=step(.55,disc.a)*clamp((1.-disc.a)/.44,0.,1.);
        }
        vec2 clip=abs(sun-.5);
        visibility=daylight*smoothstep(.03,.93,exposed/20.)*(1.-smoothstep(.467,.512,max(clip.x,clip.y)));
        st=uv;
        gl_Position=vec4(position.xy,0.,1.);
      }
    `,fragmentShader:`
      varying vec2 st;
      uniform sampler2D frame;
      uniform vec2 sun;
      varying float visibility;
      uniform float aspect,velocity,bank;
      uniform int taps;
      uniform vec2 centre,resolution;
      uniform vec4 focus,film;
      uniform vec3 meter;
      
      // Soft octagonal pupils travel along the optical axis. Keep the
      // physical aspect even on portrait phones and ultra-wide displays.
      float pupil(vec2 p,float radius){
        vec2 q=abs(p)/radius;
        float r=max(max(q.x,q.y),.7071*(q.x+q.y));
        return (1.-smoothstep(.76,1.14,r))*(.36+.64*smoothstep(.35,.91,r));
      }
      vec3 optics(vec2 uv){
        vec2 scale=vec2(aspect,1.);
        vec2 p=(uv-.5)*scale,axis=(sun-.5)*scale;
        vec2 d=p-axis;
        float dist=length(d);
        float warmth=film.x;
        vec3 amber=mix(vec3(1.,.8,.60),vec3(1.,.415,.117),warmth);
        float corona=.105*exp(-5.55*dist)+.58*exp(-25.*dist);
        vec3 result=amber*corona+vec3(1.,.82,.52)*exp(-45.*dist);
        // Long barrel reflections and a thin anamorphic core at the light.
        float vertical=abs(d.y);
        float horizontal=abs(d.x);
        float line=exp(-vertical*min(resolution.y*.59,740.)-horizontal*3.6);
        float haze=exp(-vertical*101.-horizontal*4.8);
        vec3 glass=mix(amber,vec3(.27,.58,1.),smoothstep(.02,.46,horizontal));
        result+=glass*(.43*line+.103*haze)*film.z;
        if(dist<.22){
          float angle=atan(d.y,d.x+.000001);
          float star=pow(abs(cos(angle*6.+.42)),42.);
          result+=amber*.32*star*exp(-dist*16.)*(1.-smoothstep(.16,.22,dist));
        }
        // Sparse internal reflections, displaced from the light. The
        // central region near the vanishing point stays readable.
        float offset=smoothstep(.07,.38,length(axis));
        vec3 ghosts=vec3(.126,.047,.005)*pupil(p-axis*.52,.034);
        ghosts+=vec3(.008,.045,.055)*pupil(p+axis*.41,.021);
        ghosts+=vec3(.011,.034,.027)*pupil(p+axis*.64,.049);
        ghosts+=vec3(.059,.017,.007)*pupil(p+axis*1.14,.093);
        vec2 rim=p+axis*.88;
        float ring=length(rim);
        ghosts+=vec3(.025,.013,.008)*exp(-88.*abs(ring-.156));
        return result+ghosts*(film.z*offset);
      }
      vec3 grade(vec3 rgb){
        // Keep saturated paint, indicators and brake lamps distinct from
        // the cooler fill light. Roll the shoulder off before adding flare.
        float luma=dot(rgb,vec3(.2126,.7152,.0722));
        float low=1.-smoothstep(.025,.36,luma);
        float rich=smoothstep(.03,.24,max(max(rgb.r,rgb.b),rgb.g)-min(min(rgb.r,rgb.b),rgb.g));
        vec3 col=max(vec3(0.),mix(vec3(luma),rgb,1.028+.081*rich));
        col*=mix(vec3(1.055,1.,.94),vec3(.656,.81,.953),low*(1.-.72*rich));
        col*=film.y*(.73+.33*smoothstep(.025,.29,luma)+.18*rich);
        col+=vec3(.001,.002,.0035)*low;
        vec3 hi=max(col-.64,vec3(0.));
        col=min(col,vec3(.64))+hi/(1.+hi*.95);
        return col;
      }

      void main(){
        vec4 pixel=texture2D(frame,st);
        vec3 col=pixel.rgb;
        if(velocity>0.){
          // Approximate optical flow from forward motion. Nearby shoulders
          // and tarmac cross the frame fastest, distant vehicles stay clear.
          vec2 dir=st-centre;
          float side=smoothstep(.15,.55,abs(dir.x));
          float road=smoothstep(.09,.64,-dir.y);
          vec2 box=(abs(st-focus.xy)-focus.zw)*vec2(aspect,1.);
          float freeSpace=smoothstep(.002,.059,max(box.x,box.y));
          float flow=mix(side,.85+.15*side,road)*freeSpace;
          vec2 trail=dir*velocity*flow;
          vec2 pixels=trail*resolution;
          if(dot(pixels,pixels)>1.){
            // Stratify the exposure across subpixels. The pattern is stable
            // over time, including on mobile with only a few texture reads.
            float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
            float weight=1.;
            for(int i=0;i<12;i++){
              if(i>=taps)break;
              float t=(float(i)+jitter)/float(taps)-.5;
              float w=1.-1.9*t*t;
              col+=w*texture2D(frame,st+trail*t).rgb;
              weight+=w;
            }
            col/=weight;
          }
        }
        // Refract the visible skyline in short, broken bands. Only the road
        // shader marks exposed water, so traffic and guardrails stay sharp.
        if(pixel.a<.49){
          float depth=bank-st.y;
          float swell=pixel.a-.25;
          float weight=smoothstep(-.006,.019,depth)*(1.-smoothstep(.108,.29,depth));
          vec2 ripple=vec2(swell*.053/aspect,swell*.18)*(.42+6.*abs(depth));
          vec2 mirror=vec2(st.x,bank+depth*.91)+ripple;
          vec3 reflection=texture2D(frame,mirror).rgb;
          vec3 highlight=texture2D(frame,mirror+vec2(.002/aspect,.005)).rgb;
          vec3 tint=(reflection*.71+highlight*.29)*vec3(.87,.87,.96);
          col=mix(col,tint,weight*.59);
          col+=max(vec3(0.),tint-.31)*weight*.4;
        }
        // Keep the original paint response under the cooler hemisphere.
        // The small gap between water and sky encodes only the wagon's
        // enamel, without an extra render target or screen-space cutout.
        if(abs(pixel.a-.52)<.012){
          col*=vec3(1.105,1.02,1.);
          float luma=dot(col,vec3(.2126,.7152,.0722));
          col=max(vec3(0.),mix(vec3(luma),col,1.095)*1.07-vec3(.010,.008,.004));
        }else col=grade(col);
        if(visibility>.001)col+=optics(st)*visibility;
        vec2 edge=st-.5;
        float vignette=smoothstep(.055,.54,dot(edge,edge));
        col*=1.-(.31-.06*film.w)*vignette;
        // Project the station's lens instead of pinning a flash to the HUD.
        // One pulse over the whole scene, with a much hotter lamp core.
        if(meter.z>.001){
          vec2 offset=(st-meter.xy)*vec2(aspect,1.);
          float d=length(offset);
          // A narrow xenon peak inside a wider red exposure. The lens
          // streak and diffraction rays fade first, with no second flash.
          float peak=meter.z*meter.z;
          float spill=.32+.76*exp(-4.3*d);
          float streak=exp(-135.*abs(offset.y)-5.2*abs(offset.x));
          float rays=exp(-180.*abs(abs(offset.y)-abs(offset.x)*.78)-22.*d);
          float halo=2.1*exp(-d*18.)+1.36*streak+.82*rays;
          float core=1.-smoothstep(.006,.023,d);
          col*=1.-meter.z*vec3(.02,.35,.42);
          col+=meter.z*vec3(1.,.018,.006)*spill;
          col+=peak*(vec3(1.,.115,.044)*halo+vec3(1.,1.,.95)*core);
          col+=peak*vec3(.5,.32,.21)*(streak+.47*rays);
        }
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }
    `});return n.add(new il(new uf(2,2),f)),function(f,p,m,h,g,_,v=null,y=0){let b=f.userData.weather,x=Math.max(b?.rain??0,b?.snow??0);d.daylight.value=W.clamp(_??1-x,0,1),e.getDrawingBufferSize(a),i.samples!==t.samples&&(i.dispose(),i.samples=t.samples),i.setSize(a.x,a.y);let S=u.matches&&Math.min(innerWidth,innerHeight)<=1024,C=t.mode===`ultra`;d.taps.value=t.compact?4:S?C?8:5:C?12:9;let w=Math.tan(p.fov*Math.PI/360),T=-p.rotation.x-m.elevation,E=f.userData.region;if(E.waterLeft||E.waterRight){let e=L(m.distance).remaining,t=W.clamp(e,100,460),n=(m.y(t)-p.position.y-.72)/(t+p.position.z),r=W.lerp(Math.atan(n),-m.elevation,1-W.smoothstep(e,90,200));d.bank.value=.5+.5*Math.tan(r-p.rotation.x)/w}else d.bank.value=.5+.5*Math.tan(T)/w;(function(e,t,n){let r=-n.rotation.x-t.elevation,i=Math.tan(r+Math.atan(t.sunY)),a=Math.tan(t.sunX-t.heading+n.rotation.y)*(Math.cos(r)+i*Math.sin(r)),o=Math.tan(n.fov*Math.PI/360);return e.set(.5+.5*a/(o*n.aspect),.5+.5*i/o)})(d.sun.value,m,p),d.radius.value=.0058/w,function(e,t,n,r){let i=n.cloud,a=t.dusk,o=1-W.smoothstep(t.height,.06,.29),s=(1-i)*(.19+.81*o),c=.91+.14*a+.06*n.snow-.04*n.rain,l=r.motion.matches?.22:r.compact?.78:1;return e.set(s,c,l,a)}(d.film.value,E,b,t),d.aspect.value=p.aspect;let D=t.compact?.59:S?.83:1,O=W.clamp((h-105)/445,0,1);if(d.velocity.value=t.motion.matches||h<=0?0:D*(.004+.089*O**1.24),d.velocity.value){if(p.updateMatrixWorld(),o.copy(p.position),o.z-=100,o.project(p),d.centre.value.set(.5+.5*o.x,.5+.5*o.y),g){g.updateWorldMatrix(!0,!1),s.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),s.multiply(g.matrixWorld),c.copy(l).applyMatrix4(s);let{min:e,max:t}=c;d.focus.value.set(.5+.25*(e.x+t.x),.5+.25*(e.y+t.y),.25*(t.x-e.x),.25*(t.y-e.y))}else d.focus.value.set(.5,.32,.25/Math.max(.7,p.aspect),.24)}e.setRenderTarget(i),e.render(f,p);let k=d.meter.value;k.set(-8,-8,y),v&&(o.setFromMatrixPosition(v.matrixWorld).applyMatrix4(p.matrixWorldInverse),o.z<-.12&&(o.applyMatrix4(p.projectionMatrix),k.set(.5+.5*o.x,.5+.5*o.y,y))),e.setRenderTarget(null),e.render(n,r)}}(i,r),o=new hm(43,1,.12,1060),s=new to,{valley:c,trees:l,logo:u,environment:d,gravel:f,wood:p,grove:m}=await g7();async function h(e){n(e),document.hidden||await new Promise(e=>requestAnimationFrame(()=>setTimeout(e,0)))}n&&await h(`scene`),s.environment=d,s.environmentIntensity=.78,s.fog=new eo(0xab9c89,.00283);let g=new bm(0xffdfae,3.55);g.position.set(-12,6,-14);let _=new rm(0xf4f3ff,0xa48a81,1.31);s.add(g,_);let v=new bm(0xfff0e2,.71);v.position.set(6,4,8),s.add(v);let y=new _m(0xdbf4ff,0,130,.235,.63,1.22);s.add(y,y.target);let b=function(e){let t=new pc({map:h7(192,256,e=>{e.shadowColor=`#000`,e.shadowBlur=18,e.fillStyle=`rgba(0,0,0,.58)`,e.beginPath(),e.roundRect(32,26,128,204,36),e.fill(),e.shadowBlur=9,e.fillStyle=`rgba(0,0,0,.75)`,e.beginPath(),e.roundRect(37,34,118,188,23),e.fill(),e.shadowBlur=5,e.fillStyle=`#000`;for(let t of[38,154])for(let n of[62,188])e.beginPath(),e.ellipse(t,n,11,14,0,0,Math.PI*2),e.fill()}),transparent:!0,opacity:.83,depthWrite:!1}),n=t.clone();n.opacity=.38,n.color.setHex(1512480);let r=new uf(1,1);if(e){let i=[t,n].map((t,n)=>{let i=n?r.clone():r;i.setAttribute(`shadowWeight`,new sl(new Float32Array(256),1).setUsage(wn)),t.onBeforeCompile=e=>{e.vertexShader=`attribute float shadowWeight; varying float strength;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
strength=shadowWeight;`),e.fragmentShader=`varying float strength;
`+e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.a*=strength;`)};let a=new hl(i,t,256);return a.count=0,a.renderOrder=n?1:2,a.frustumCulled=!1,a.instanceMatrix.setUsage(wn),e.add(a),a}),a=[],o=(e,t,n)=>a.push({group:e,w:t,l:n}),s=new gi;return o.project=(e,r,o,c)=>{let l=o*(1-c.cloud*.96);n.opacity=.38*l,t.opacity=.79-.19*c.wet;let u=Math.min(5.3,1.22/(e.sunY+.16)),d=-Math.sin(r)*u,f=Math.cos(r)*u;for(let e of i)e.count=0;for(let{group:t,w:n,l:r}of a){if(!t.visible)continue;let{x:a,y:o,z:c}=t.position,u=(e.y(-c-1)-e.y(-c+1))*.5,p=t.rotation.y,m=Math.abs(Math.cos(p)),h=Math.sin(p)*Math.sign(Math.cos(p));for(let e=0;e<2;e++){if(e&&(l<.02||c<-210))continue;let p=i[e],g=n*(e?1.57:1.415),_=r*(e?1.13:1.15),v=e?.47:0,y=-h*_-e*d,b=-m*_-e*f,x=m*g,S=-h*g;s.set(x,y,0,a+v*d,-S*u,-b*u,1,o+.027-v*f*u,S,b,0,c+v*f,0,0,0,1);let C=e?1-W.smoothstep(-c,168,210):t.userData.horizonWeight??1;p.geometry.attributes.shadowWeight.setX(p.count,C),p.setMatrixAt(p.count++,s)}}for(let e of i)e.instanceMatrix.needsUpdate=!0,e.geometry.attributes.shadowWeight.needsUpdate=!0},o}return(e,i,a)=>{for(let o of[t,n]){let t=new il(r,o),s=o===n;t.scale.set(i*(s?2.16:1.41),a*(s?1.76:1.13),1),t.rotation.order=`YXZ`,t.rotation.x=-Math.PI/2,t.rotation.y=s?.38:0,t.position.set(s?1.12:0,.031,s?1.83:-.16),t.renderOrder=s?1:2,e.add(t)}}}(s),x=function(e,t){let n=e.userData.weather=c2(0),r=new q(0xab9c89),i=new q(8952236),a=new q(0xd0dfeb),o=new uf(1,1),s=new xm;s.index=o.index,s.setAttribute(`position`,o.attributes.position);let c=new Float32Array(17600),l=812;for(let e=0;e<c.length;e++)c[e]=(l=Math.imul(l,1664525)+0x3c6ef35f>>>0)/4294967296;s.setAttribute(`drop`,new sl(c,4));let u={resolution:{value:720},distance:{value:0},elapsed:{value:0},wind:{value:0},exposure:{value:0},snow:{value:0},amount:{value:0},aspect:{value:1},centre:{value:0}},d=new il(s,new Sf({uniforms:u,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      attribute vec4 drop;
      uniform float resolution,distance,elapsed,wind,exposure,snow,amount,aspect,centre;
      varying vec2 local;
      varying float opacity;
      void main(){
        float z=mod(drop.z*47.+distance,47.)-38.;
        float t=elapsed*(.84+.28*drop.w);
        float x=centre+(drop.x-.5)*35.+snow*.54*sin(t*1.7+drop.z*94.);
        float y=mod(12.*drop.y-t*mix(14.,1.95,snow),12.);
        vec3 p=vec3(x,y,z);
        float depth=cameraPosition.z-z;
        float falloff=smoothstep(.75,3.,depth)*(1.-smoothstep(24.,41.,depth));
        opacity=falloff*amount*mix(.51,.91,snow)*(.51+.49*drop.w);
        vec4 a=projectionMatrix*viewMatrix*vec4(p,1.);
        vec3 tail=vec3(-1.85,mix(14.,1.95,snow),-wind)*exposure*(.58+.64*drop.w);
        vec4 b=projectionMatrix*viewMatrix*vec4(p+tail,1.);
        vec2 delta=(b.xy/max(.1,b.w)-a.xy/max(.1,a.w))*vec2(aspect,1.);
        vec2 axis=normalize(delta+vec2(.000001,0.));
        float size=clamp(8./max(1.,depth),.69,2.7)*(.60+.7*drop.w);
        float r=max(2.85/resolution,mix(.0039,.0085,snow)*size);
        opacity*=clamp(size*.96,.45,1.);
        vec2 offset=axis*position.y*(length(delta)+1.4*r)+vec2(axis.y,-axis.x)*position.x*r;
        a.xy+=offset*vec2(1./aspect,1.)*a.w;
        gl_Position=a;
        local=position.xy*2.;
      }
    `,fragmentShader:`
      varying vec2 local;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(.84,.92,1.,opacity*(1.-smoothstep(.05,1.,dot(local,local))));
      }
    `}));d.frustumCulled=!1,d.renderOrder=8,e.add(d);let f=new Ts;f.setAttribute(`position`,new J(c.slice(0,432),3));let p={elapsed:u.elapsed,wet:{value:0},pixels:{value:0}},m=new eu(f,new Sf({uniforms:p,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float elapsed,wet,pixels;
      varying float haze;
      void main(){
        float t=fract(position.z+elapsed*1.9);
        float side=position.x<.5?-1.:1.;
        vec3 p=vec3(side*(.82+t*(.33+fract(position.x*2.)*1.2)),.07+t*position.y*.59,1.96+3.45*t);
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(pixels*(.21+.83*t)/max(.3,-v.z),1.,144.);
        haze=wet*.16*(1.-smoothstep(.18,1.,t))*smoothstep(0.,.16,t);
      }
    `,fragmentShader:`
      varying float haze;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        gl_FragColor=vec4(.59,.67,.75,haze*(1.-smoothstep(0.,1.,dot(p,p))));
      }
    `}));return m.frustumCulled=!1,m.renderOrder=4,e.add(m),(o,c,l,f,h,g=o.distance)=>{let _=e.userData.region;if(c2(g,l,n),_&&l===`auto`){let e=_.wintry;n.rain*=1-e,n.snow=Math.max(e,n.snow*(.55*_.alpine+.34*e)),n.cloud=Math.max(n.rain*.92,n.snow*.37,n.cloud*(.085+.49*_.alpine)),n.wet=Math.max(n.wet*(.42+.58*n.rain),_.dusk*.49,n.snow*.37)}let{rain:v,snow:y,cloud:b,wet:x}=n;e.fog.color.copy(_?.haze||r).lerp(i,b).lerp(a,y*.62),e.fog.density=.00254+b*.00169+y*3e-4;let S=t.motion.matches,C=t.compact,w=Math.max(v,y),T=f?28:o.speed/3.6;return m.visible=x>.01&&!S,m.position.x=o.x,p.pixels.value=h,p.wet.value=x*Math.min(1,T/67)*.65,u.resolution.value=h,u.elapsed.value=o.tick/60,d.visible=w>.015,d.visible&&(s.instanceCount=Math.floor((C?1550:t.mode===`ultra`?4400:3120)*(1-.32*y)),u.centre.value=o.x,u.aspect.value=c.aspect,u.distance.value=o.distance%47,u.wind.value=T,u.exposure.value=(.012-.0105*y)*(S?.24:1),u.snow.value=Number(y>v),u.amount.value=w*(S?.28:1)),n}}(s,r),S=s.userData.region=vy(0),C=`auto`,w,E=new Map;function D(){let e=r.compact||r.handheld;if(!E.has(e)){let t=b4(u,l,c,e);b(t,1.86,4.92),E.set(e,t),s.add(t)}w&&(w.visible=!1),w=E.get(e),w.visible=!0}let O=Array.from({length:3},()=>new K(0,-100,0)),k=Cy(s,f,p,O),j=function(e,t,n,r,i){let a=function(e,t){let n=new Sf({uniforms:{horizon:{value:new q},zenith:{value:new q},dusk:{value:0},skyBase:{value:0},landHeight:{value:0},sunY:{value:.15},lightTone:{value:new q},cloud:{value:0},snow:{value:0},sunX:{value:-.29},panorama:{value:t},heading:{value:0},field:{value:function(){if(u7)return u7;let e=new Uint8Array(65536),t=new Float32Array(65536),n=812924;for(let e=0;e<t.length;e++)t[e]=(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;function r(e,n,r){let i=r-1,a=e|0,o=n|0,s=a+1&i,c=(o+1&i)*256,l=a&i,u=(o&i)*256,d=e-a,f=n-o;return d*=d*(3-2*d),f*=f*(3-2*f),(t[u+l]*(1-d)+t[u+s]*d)*(1-f)+(t[c+l]*(1-d)+t[c+s]*d)*f}for(let t=0;t<256;t++)for(let n=0;n<256;n++){let i=0,a=.43;for(let e=4;e<=256;e*=2)i+=a*(r(n*e/256+e*.23,t*e/256+e*.42,e)-.5),a*=.62;e[n+256*t]=Math.max(0,Math.min(255,Math.round(128+300*i)))}let i=new ol(e,256,256,we);return i.wrapS=i.wrapT=ee,i.magFilter=ie,i.minFilter=ae,i.generateMipmaps=!0,i.needsUpdate=!0,u7=i,i}()},pitch:{value:0},fov:{value:new G}},vertexShader:`
      varying vec2 st;
      void main(){
        st = position.xy;
        gl_Position = vec4(st,.99999,1.);
      }`,fragmentShader:`
      varying vec2 st;
      uniform sampler2D panorama,field;
      uniform float heading, pitch, sunX, cloud, snow, sunY, skyBase, landHeight, dusk;
      uniform vec3 zenith, horizon, lightTone;
      uniform vec2 fov;

      float discMask=0.;
      // Sample in viewing angles so lane changes never pull the sky with them.
      vec3 atmosphere(vec2 dir) {
        float level=max(0.,dir.y);
        float sky=smoothstep(.0,.54,sqrt(level+.00001));
        float distanceToSun=length(dir-vec2(sunX,sunY));
        float sunHaze=exp(-6.*distanceToSun);
        float sunBand=exp(-9.*abs(level-sunY));
        float evening=1.-smoothstep(.06,.29,sunY);
        vec3 air=mix(horizon,zenith,sky);
        air+=vec3(.19,.035,.012)*sunBand*evening;
        // The tracking camera can see past either edge of the panorama.
        // Fold its horizontal coordinate instead of stretching one column.
        float azimuth=1.-abs(1.-mod(.5+dir.x*.488,2.));
        vec2 uv=vec2(azimuth,.082+dir.y*1.56);
        // Keep the foothills and the region's photographed sky.
        vec3 photo=texture2D(panorama,uv).rgb;
        air=mix(air,photo,skyBase*.66);
        // A cooler upper sky and a warm, low horizon leave separation
        // between the ridgeline and the direct light behind it.
        float high=smoothstep(.075,.39,level);
        air=mix(air,air*vec3(.27,.44,.60)+.14*zenith,high*(.52+.48*evening));
        float hill=1.-smoothstep(.038,.133,dir.y*.104/landHeight);
        vec3 ground=texture2D(panorama,vec2(uv.x,.082+dir.y*1.56*clamp(.104/landHeight,.74,8.))).rgb;
        ground=mix(ground,ground*vec3(.29,.32,.61),dusk)+.068*horizon;

        // High wisps and a lower broken cloud bank have different apparent
        // scales. Compress the strata with their distance to the horizon.
        vec2 p=vec2(.53*dir.x,.98*log(1.+6.*level));
        float upper=texture2D(field,p*vec2(.93,1.8)+vec2(.26,.64)).r;
        vec2 q=vec2(p.x*1.12,p.y*.86)+vec2(.14,.37)+.038*upper;
        float broad=texture2D(field,q).r;
        float detail=texture2D(field,q*3.47+vec2(.21,.45)).r;
        float nearside=texture2D(field,q+vec2(.012*(dir.x-sunX),-.022)).r;
        float layer=broad+.28*(detail-.5)+.1*(upper-.5);
        float shape=smoothstep(.498,.695,layer+.14*cloud);
        float wisps=smoothstep(.47,.85,upper)*smoothstep(.04,.31,level);
        float cover=smoothstep(.008,.066,level)*(.86*shape+.42*wisps*(1.-shape));
        float edge=clamp(.57+2.2*(broad-nearside)+.46*(detail-.5)-.38*shape,.0,1.);
        vec3 ambient=mix(air*vec3(.41,.52,.65)+vec3(.035,.05,.074),vec3(.062,.052,.123),dusk);
        vec3 bright=mix(vec3(1.03,1.,.945),vec3(1.2,.56,.27),evening);
        bright=mix(bright,vec3(.82,.225,.124),dusk);
        vec3 cloudLight=mix(ambient,bright,edge*edge*(.52+.48*sunBand));
        cloudLight+=sunHaze*.46*lightTone*(1.-shape*.6);
        vec3 col=mix(air,cloudLight,cover);
        col+=lightTone*(.26*sunHaze+.89*exp(-26.*distanceToSun))*(1.-.56*cover);
        float disc=1.-smoothstep(.010,.012,distanceToSun);
        discMask=(1.-smoothstep(.011,.015,distanceToSun))*(1.-.75*cover)*(1.-hill);
        col+=vec3(1.,.92,.68)*disc*(1.-.64*cover);
        col=mix(col,ground,hill*(1.-.43*sunHaze));
        if(cloud>.001){
          float luma=dot(ground,vec3(.25,.65,.1));
          vec3 bank=mix(vec3(.39,.46,.54),vec3(.088,.126,.19),sky);
          bank*=1.-.42*cover+.24*(detail-.5)+.18*wisps;
          bank+=vec3(.14,.126,.107)*sunHaze;
          vec3 alpine=mix(vec3(.86,.917,.97),vec3(.35,.47,.68),sky);
          alpine*=1.-.21*cover+.09*(detail-.5);
          vec3 hills=mix(vec3(.15,.21,.286)*(.52+1.29*luma),
            mix(vec3(.32,.43,.57),vec3(.89,.94,.98),clamp(luma*1.1,0.,1.)),snow);
          col=mix(col,mix(mix(bank,alpine,snow),hills,hill),min(1.,cloud*1.09));
        }
        return col;
      }
      void main(){
        vec2 ray = st * fov;
        float forward = max(.001,cos(pitch) + ray.y*sin(pitch));
        vec2 dir = vec2(atan(ray.x,forward)+heading,(ray.y*cos(pitch)-sin(pitch))/forward);
        // Nearly all pixels below this are covered by the road and verge.
        vec3 col=dir.y<-.062?horizon*.32:atmosphere(dir);
        gl_FragColor=vec4(col,1.-.44*discMask);
        #include <colorspace_fragment>
      }`,depthTest:!1,depthWrite:!1}),r=new il(new uf(2,2),n);r.frustumCulled=!1,r.renderOrder=-100,e.add(r);let i=n.uniforms;return(t,n)=>{let r=Math.tan(n.fov*Math.PI/360);i.fov.value.set(r*n.aspect,r);let a=e.userData.region;i.horizon.value.copy(a.horizon),i.zenith.value.copy(a.zenith),i.lightTone.value.copy(a.light),i.dusk.value=a.dusk,i.skyBase.value=W.smoothstep(a.density,.59,.9),i.landHeight.value=Math.max(.007,a.ridge*(1-.83*a.alpine)),i.sunY.value=t.sunY,i.sunX.value=t.sunX,i.snow.value=e.userData.weather.snow,i.cloud.value=e.userData.weather.cloud,i.pitch.value=-n.rotation.x-t.elevation,i.heading.value=t.heading-n.rotation.y}}(e,t),o=function(e,t,n){let r=81274,i=new Float32Array(65536);for(let e=0;e<i.length;e++)i[e]=(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296;function a(e,t){let n=Math.floor(e),r=Math.floor(t),a=e-n,o=t-r,s=n+251*r&65535;return(i[s]*(1-a)+i[s+1&65535]*a)*(1-o)+(i[s+251&65535]*(1-a)+i[s+252&65535]*a)*o}function o(e){let t=e?262:448,n=e?22:39,r=[],i=[],o=[],s=[],c=e=>{let t=(e-.5)*3.3,n=Math.max(0,Math.abs(t)-.92);return t+Math.sign(t)*n*n*1.85};for(let e=0;e<=n;e++){let l=e/n,u=1120-600*l;for(let d=0;d<=t;d++){let f=d/t,p=c(f),m=f*18+17.119,h=l*2.7,g=1,_=.42,v=0;for(let e=0;e<6;e++)v+=(1-Math.abs(2*a(m*g,h*g)-1))*_,g*=2.13,_*=.49;let y=Math.max(0,1-Math.abs(h-.96-.26*Math.cos(m*3))*.94),b=.35+.26*Math.cos(m*2.2)+.39*y,x=(.12+(.21+.69*v)*b+v*.28)*(1-.9*l*l)-.134*l;if(r.push(u*Math.sin(p),u*x*.23,-u*Math.cos(p)),i.push(x,l),s.push(0),d<t&&e<n){let n=e*(t+1)+d;o.push(n,n+1,n+t+1,n+1,n+t+2,n+t+1)}}}for(let e=1;e<=2;e++){let n=r.length/3,l=510-e*48,u=t*2;for(let t=0;t<=u;t++){let d=t/u,f=c(d),p=15*e+d*7,m=.45+.16*Math.cos(p*5)+.39*a(p*2,e),h=(.013+m*m*.34)*(.39+.61*(e===1?1:.24))+.048*(a(p*13,1)-.5)+.019*(a(p*111,4)-.5),g=l*Math.sin(f),_=-l*Math.cos(f);if(r.push(g,l*h*.23,_,g,-.22*l,_),i.push(h,h,-1,h),s.push(e,e),t<u){let e=n+2*t;o.push(e,e+1,e+2,e+2,e+1,e+3)}}}let l=new Ts;return l.setAttribute(`layer`,new J(s,1)),l.setAttribute(`position`,new J(r,3)),l.setAttribute(`uv`,new J(i,2)),l.setIndex(o),l.computeVertexNormals(),l}let s=t.compact,c={grove:{value:n},haze:{value:new q},sunTint:{value:new q},ridge:{value:.2},cover:{value:0},alpine:{value:0},bearing:{value:0},dry:{value:0},tex:{value:new ol(Uint8Array.from(i,e=>e*255),256,256,we)}},l=c.tex.value;l.wrapS=l.wrapT=ee,l.magFilter=ie,l.minFilter=ae,l.generateMipmaps=!0,l.needsUpdate=!0;let u=new Sf({uniforms:c,side:2,depthTest:!1,depthWrite:!1,vertexShader:`
      uniform float ridge;
      attribute float layer;
      varying float front;
      varying vec3 slope,point;
      varying vec2 height;
      void main(){
        front=layer;
        height=uv;
        slope=normal;
        point=position;
        vec3 pos=position;
        pos.y*=ridge/.23;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
        gl_Position.z=.99997*gl_Position.w;
      }`,fragmentShader:`
      uniform vec3 haze,sunTint;
      varying float front;
      uniform float cover,alpine,bearing,dry;
      uniform sampler2D tex,grove;
      varying vec2 height;
      varying vec3 slope,point;
      void main(){
        vec3 n=normalize(slope);
        if(n.y<0.) n=-n;
        // Sample along and across the slope. Snow settles on the upper
        // shelves, with exposed stone on near-vertical faces and in gullies.
        vec2 p=point.xy+point.z*vec2(.31,-.23);
        float broad=texture2D(tex,p*.00019).r;
        vec2 q=vec2(p.x-.34*p.y,p.y)+vec2(.4,.13)*23.*broad;
        float strata=texture2D(tex,q*vec2(.0009,.00025)).r;
        float cut=texture2D(tex,(q+12.*strata)*vec2(.0021,.00072)).r;
        float grain=texture2D(tex,p*.0042).r;
        float crags=broad*.26+strata*.36+cut*.24+grain*.14;
        float side=dot(n,normalize(vec3(bearing*3.,.46,.12)))+.56*(crags-.5);
        float light=smoothstep(.03,.93,side);
        vec3 rock=mix(vec3(.021,.040,.072),vec3(.39,.34,.31)*sunTint,light);
        float cap=height.x+.32*n.y+.54*(crags-.5)+.11*cover;
        float frost=smoothstep(.71,.81,cap)*smoothstep(.04,.44,n.y+.49*(cut-.42));
        vec3 white=mix(vec3(.31,.41,.58),sunTint*1.14,light);
        vec3 high=mix(rock,white,frost);
        vec3 woods=mix(vec3(.018,.064,.046),vec3(.22,.098,.039),dry);
        float pattern=texture2D(tex,p*vec2(.0034,.001)).r;
        vec3 foot=woods*(.45+.73*light+.48*pattern);
        vec3 col=mix(foot,high,alpine*smoothstep(.09,.35,height.x));
        float mist=clamp(.17+.38*(1.-height.y)+.11*cover+.18*(1.-smoothstep(.06,.36,height.x)),.06,.82);
        if(front>.5){
          // Overlap two scales of canopy detail across the sloping bank.
          float altitude=height.y-height.x;
          vec2 hillUV=vec2(atan(point.x,-point.z)*5.85,.39-1.6*altitude+.066*strata);
          vec3 foliage=texture2D(grove,hillUV).rgb;
          foliage.b=min(foliage.g*.87,foliage.b);
          vec3 pine=texture2D(grove,vec2(hillUV.x*2.7,.26+.2*grain)).rgb;
          float treetops=clamp(2.2*foliage.g+2.9*pine.g+.38*broad,.08,1.14);
          float drift=smoothstep(.33,1.12,treetops+.13*grain+.31*height.x);
          vec3 spruce=woods*(.36+1.12*treetops+.41*cut)+.25*foliage;
          col=mix(spruce,vec3(.18,.28,.39)*(.64+.58*treetops),cover*(.18+.74*drift));
          mist=.53-.139*front+.046*broad+.068*cover+.124*smoothstep(.04,.31,altitude);
        }
        col*=.55+.79*crags;
        gl_FragColor=vec4(mix(col,haze,mist),1.);
      }`}),d=new il(o(s),u);return d.frustumCulled=!1,d.renderOrder=-90,e.add(d),n=>{let r=e.userData.region;d.visible=r.alpine>.001||r.dry>.01,d.visible&&(s!==t.compact&&(s=t.compact,d.geometry.dispose(),d.geometry=o(s)),c.ridge.value=r.ridge*Math.max(r.alpine,r.dry),c.haze.value.copy(e.fog.color),c.sunTint.value.copy(r.light),c.alpine.value=r.alpine,c.dry.value=r.dry,c.bearing.value=n.sunX,c.cover.value=e.userData.weather.snow,d.rotation.set(n.elevation,n.heading,0,`YXZ`))}}(e,i,r),s=function(e,t,n,r){let i=r.compact,a={value:0},o={value:new G},s=[s7(e,n,-1,a),s7(e,n,1,a)],c=o7(t,a,o),l=Array.from({length:4},(t,n)=>{let r=Sy(e,c7(n,i),c,224);return r.setColorAt(0,new q),r.instanceColor.setUsage(wn),r}),u=36578,d=()=>(u=Math.imul(u,1664525)+0x3c6ef35f>>>0)/4294967296,f=Array.from({length:331},()=>{let e=[];for(let t of[-1,1])for(let n=0;n<3;n++){let r=n===0,i=r?3:Math.floor(d()*3),a=r?2.1+d()*3.4:8+10*d(),o=t*(15.9+n*5.25+d()*5)+(t<0?-6.5:0),s=a*(i===1?.79:.84)*(.87+d()*.39),c=(.65+d()*.49)*(t<0?.85:1),l=new q().setRGB(c*(.91+d()*.21),c*.95,c*.83);e.push({x:o,side:t,z:d()*8,type:i,width:s,height:a,tint:l,angle:(d()-.5)*1.46-t*.32,threshold:d()*(r?.44:.64)+.09})}return e}),p=new va,m=[0,0,0,0];return t=>{if(i!==r.compact){i=r.compact;for(let[e,t]of l.entries())t.geometry.dispose(),t.geometry=c7(e,i)}c.userData.cloud.value=e.userData.weather?.cloud??0,a.value=e.userData.weather?.snow??0;let n=e.userData.region,u=(t.sunX??n?.bearing??0)-t.heading;c.userData.sun.value.set(Math.sin(u),-Math.cos(u),n?.brightness??1),n&&c.color.copy(n.leaves).multiplyScalar(.52+.48*n.brightness);for(let e of s)e(t);m.fill(0);let d=i?216:r.mode===`ultra`?352:288;o.value.set(d*.68,d);let h=Math.floor(t.distance/8);for(let e=-6;e<=d/8;e++){let n=h+e,r=f[(n%f.length+f.length)%f.length];if(r.station!==n){r.station=n;for(let e of r){let t=n*8+e.z,r=i7(t,e.side),i=py(t),a=a7(t),o=e.type===3,s=o?.33+.67*a:a;e.active=!my(i,e.side)&&r*i.density*s>=e.threshold,e.y=l7(e.x,e.side,t,r*Math.min(1,i.density*1.45));let c=o?.22+.78*a:1;e.h=e.height*(.77+r*.41)*c,e.w=e.width*c}}for(let e of r){let r=n*8+e.z-t.distance;if(!e.active||r>d||r<-40)continue;p.position.set(e.x+t.x(r),t.y(r)+e.y,-r),p.rotation.y=e.angle-Math.atan(t.yaw(r)+t.heading),p.scale.set(e.w,e.h,e.w),p.updateMatrix();let i=p.matrix.elements;i[0]+=t.heading*i[2],i[1]+=t.elevation*i[2],i[8]+=t.heading*i[10],i[9]+=t.elevation*i[10];let a=m[e.type]++,o=l[e.type];o.setMatrixAt(a,p.matrix),o.setColorAt(a,e.tint)}}for(let e=0;e<4;e++){let t=l[e];t.count=m[e],t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0}}}(e,n,r,i),c=function(e,t){let n=function(){let e=document.createElement(`canvas`);e.width=1536,e.height=320;let t=e.getContext(`2d`),n=new ru(e);return n.colorSpace=vn,n.anisotropy=4,{texture:n,paint:function(e){let r=L(e),i=t.createLinearGradient(0,0,0,320);i.addColorStop(0,d7(r.country)),i.addColorStop(1,d7(r.country)===`#006142`?`#08432e`:`#062959`),t.fillStyle=i,t.fillRect(0,0,1536,320),t.strokeStyle=`#eee9d9`,t.lineWidth=7,t.beginPath(),t.roundRect(6,6,1524,308,22),t.stroke(),f7(t,r,186,101,186,112),t.fillStyle=`#fff9ed`,t.textAlign=`center`,t.font=`bold 119px Arial`,t.fillText(r.city,762,141,870),t.textAlign=`right`,t.font=`bold 81px Arial`,t.fillText(r.km+` km`,1464,131,244);for(let e of[256,768,1280])t.beginPath(),t.moveTo(e,187),t.lineTo(e+43,230),t.lineTo(e+30,243),t.lineTo(e+10,222),t.lineTo(e+10,286),t.lineTo(e-10,286),t.lineTo(e-10,222),t.lineTo(e-30,243),t.lineTo(e-43,230),t.closePath(),t.fill();n.needsUpdate=!0}}}(),r=p7(e,t),i=-1,a=new ya,o=new wf({color:9013123,roughness:.65,metalness:.6}),s=function(){let e=new wf({color:0xb5b0a7,roughness:.89}),t=new Uint8Array(16384),n=873;for(let e=0;e<t.length;e++)t[e]=(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)>>>24;let r=new ol(t,128,128,we);return r.wrapS=r.wrapT=ee,r.magFilter=ie,r.minFilter=ae,r.generateMipmaps=!0,r.needsUpdate=!0,e.onBeforeCompile=e=>{e.uniforms.concreteNoise={value:r},e.vertexShader=`varying vec3 formwork;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      vec3 site=(instanceMatrix*vec4(position,1.)).xyz;
      formwork=vec3(abs(normal.x)>.5?site.z:site.x,abs(normal.y)>.5?site.z:site.y,site.y);
    `),e.fragmentShader=`uniform sampler2D concreteNoise;varying vec3 formwork;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 wall=formwork.xy;
      float rain=texture2D(concreteNoise,wall*vec2(.042,.0014)).r;
      float gravel=texture2D(concreteNoise,wall*.26).r;
      float cloud=texture2D(concreteNoise,wall*.007).r;
      vec2 panel=wall/vec2(2.4,1.2)+.5;
      vec2 joint=abs(fract(panel)-.5);
      vec2 aa=fwidth(panel);
      vec2 seam=1.-smoothstep(vec2(.003,.006),vec2(.007,.012)+aa*.6,joint);
      float detail=1.-smoothstep(.016,.14,max(aa.x,aa.y));
      float holes=1.-smoothstep(.017,.029,length((joint-.25)*vec2(2.,1.)));
      float age=.51+.22*rain+.19*gravel+.28*cloud;
      age*=1.-detail*(.30*max(seam.x,seam.y)+.72*holes);
      float footing=smoothstep(.03,1.63,formwork.z+.36*cloud);
      float overhang=smoothstep(4.34,5.74,formwork.z)*(1.-smoothstep(5.74,6.65,formwork.z));
      diffuseColor.rgb*=age*(.46+.54*footing)*(1.-.56*overhang);
    `)},e}(),c=new wf({color:4802369,roughness:.92}),l=new su;function u(e,t,n,r,i,a,s,c=o){let u=new il(l,c);return u.scale.set(i,a,s),u.position.set(t,n,r),e.add(u),u}for(let e of[-3.23,13.2]){u(a,e,3.8,0,.32,7.6,.47),u(a,e,.4,0,.68,1.04,.78,s),u(a,e,.96,0,.55,.09,.69),u(a,e,6.85,0,.48,.41,.76);let t=e<0?1:-1;u(a,e+.62*t,6.46,0,.13,1.59,.23).rotation.z=-t*.88}u(a,5,7.15,0,16.9,.45,.65),u(a,5,8,0,16.9,.08,.08),u(a,5,7.44,-.13,16.94,.09,.91),u(a,3.75,7.06,.24,11.44,2.5,.14);for(let e of[-1.6,3.75,9.1])u(a,e,5.8,.51,.069,.076,.62),u(a,e,5.84,.77,.56,.14,.21);for(let e=-3.2;e<=13.45;e+=1.36)u(a,e,7.65,0,.045,.8,.046);u(a,3.75,7.06,.372,11.25,2.34,.12,new pc({map:n.texture})),e.add(a);let d=new ya;u(d,-3,6.85,0,98,1.1,10,s),u(d,-3,6.43,5.03,98,.1,.12,c),u(d,-3,7.22,5.05,98,.064,.13,c);for(let e of[-3.88,-1.24,1.24,3.88])u(d,-3,6.05,e,98,.62,.86,c);for(let e of[-26,-3.25,18]){u(d,e,5.36,0,1.67,.66,9.25,s),u(d,e,.21,0,1.03,.86,8.52,s);for(let n of[-2.32,2.32])if(u(d,e,2.78,n,.87,4.59,2.35,s),u(d,e,4.89,n,1.16,.33,2.86,s),u(d,e,.73,n,.94,.18,2.46,c),!t.compact)for(let t of[-.424,.424])u(d,e+t,2.82,n,.08,4.14,.28,c);for(let t of[-3.88,-1.24,1.24,3.88])u(d,e,5.71,t,1.13,.14,1.09,c)}for(let e=-30;e<32;e+=7)u(d,e,6.8,5.016,.031,.78,.032,c);u(d,-3,7.35,5,98,.32,.3);for(let e of[7.73,8.05,8.37])u(d,-3,e,5,98,.09,.08);for(let e=-34;e<34;e+=2.6)u(d,e,7.89,5,.075,1.1,.08);u(d,-3,7.49,-4.88,98,.24,.25),u(d,-3,8.32,-4.88,98,.09,.08);for(let e=-34;e<34;e+=3.8)u(d,e,7.9,-4.88,.085,.94,.1);for(let e of[d,a])for(let t of[o,s,c]){let n=e.children.filter(e=>e.material===t);if(!n.length)continue;let r=new hl(l,t,n.length);n.forEach((t,n)=>{t.updateMatrix(),r.setMatrixAt(n,t.matrix),e.remove(t)}),e.add(r)}e.add(d);function f(e,t,n){e.visible=n<500&&n>-60,e.visible&&(e.position.set(t.x(n),t.y(n),-n),e.rotation.y=-t.yaw(n))}return e=>{let t=e.distance;r(e);let o=Math.floor((t+530)/615);o!==i&&(n.paint(97+o*615),i=o),f(a,e,R(t)),f(d,e,hy(t))}}(e,i),l=function(e){let t=new wf({color:0x9d9a95,metalness:.45});function n(n,r,i){let a=new ya,o=document.createElement(`canvas`);o.width=Math.round(n*180),o.height=Math.round(r*180);let s=o.getContext(`2d`),c=new ru(o);c.colorSpace=vn,c.anisotropy=4;let l=new il(new su(n,r,.09),new pc({map:c}));l.position.y=r/2+1.6,a.add(l);for(let e of n>2?[-n*.31,n*.31]:[0]){let n=new il(new lu(.065,.078,2.4,8),t);n.position.set(e,.96,-.13),a.add(n)}e.add(a);let u=-1;return(e,t,r)=>{if(a.visible=t<315,a.visible){if(r!==u){let a=e.distance+t,l=L(a);s.fillStyle=d7(l.country),s.fillRect(0,0,o.width,o.height),s.strokeStyle=s.fillStyle=`#fffef2`,s.lineWidth=n>2?9:4,s.beginPath(),s.roundRect(6,6,o.width-12,o.height-12,14),s.stroke(),i(s,r,l,a),c.needsUpdate=!0,u=r}a.position.set(e.x(t)+13.24+n*.5,e.y(t),-t),a.rotation.y=-e.yaw(t)-.12}}}let r=n(1.05,.86,(e,t,n)=>{e.textAlign=`center`,e.font=`bold 50px Arial`,e.fillText(n.road,95,61,153),e.font=`bold 49px Arial`,e.fillText((n.index===0?718.4+n.passed:n.passed).toFixed(1).replace(`.`,`,`),95,126,160)}),i=n(5.1,3.55,(e,t,n,r)=>{e.textAlign=`left`,e.font=`bold 78px Arial`,function(e){let t=L(e),n=[[t.city,t.km]];for(let[e,r]of N[t.index].via)e>t.passed&&n.length<3&&n.push([r,Math.ceil(e-t.passed)]);let r=t.km;for(let e=1;n.length<3;e++){let i=N[(t.index+e)%N.length];r+=i.km,n.push([i.city,r])}return n.sort((e,t)=>t[1]-e[1])}(r).forEach(([t,n],r)=>{e.fillText(t,62,271+r*143,640),e.textAlign=`right`,e.fillText(String(n),851,271+r*143,150),e.textAlign=`left`}),f7(e,n,146,101,165,99),n.road===`A 5`&&n.country===`DE`&&[`Basel`,`Breisgau`].includes(n.city)?(e.fillStyle=`#096644`,e.fillRect(667,54,184,94),e.lineWidth=6,e.strokeRect(667,54,184,94),e.fillStyle=`#fffef2`,e.textAlign=`center`,e.font=`bold 64px Arial`,e.fillText(`E 35`,759,124)):(e.fillStyle=`#fffef2`,e.beginPath(),e.ellipse(771,99,81,48,0,0,Math.PI*2),e.fill(),e.fillStyle=`#1f2732`,e.textAlign=`center`,e.font=`bold 62px Arial`,e.fillText({DE:`D`,AT:`A`,IT:`I`,FR:`F`,ES:`E`,PT:`P`,BE:`B`,LU:`L`,HU:`H`,SI:`SLO`}[n.country]||n.country,771,121,132))}),a=Sy(e,new su(.145,1,.16),t,59),o=document.createElement(`canvas`);o.width=32,o.height=256;let s=o.getContext(`2d`);for(let e=0;e<32;e++){let t=e*8;s.fillStyle=e<7?`#789089`:e<21?`#526963`:`#34403b`,s.fillRect(0,t,32,8),s.fillStyle=`#19242c`,s.fillRect(0,t,32,1),s.fillStyle=`#ffffff38`,s.fillRect(0,t+1,32,1)}let c=new ru(o);c.colorSpace=vn;let l=Sy(e,new su(.14,1,4.04),new wf({map:c,roughness:.72}),58),u=Sy(e,new su(.26,.16,4.08),t,58),d=new va;return e=>{let t=e.distance,n=Math.floor((t+440)/500);r(e,75+n*500-t,n);let o=Math.floor((t+1595)/1800),s=221+o*1800;i(e,L(s).remaining<370?500:s-t,o),function(e,t){let n=py(e.distance+t+118),r=L(Math.round(e.distance+t+118)),i=t<340&&t>-250&&r.remaining>620&&r.passed>5&&(n.type===`forest`||n.type===`city`);for(let e of[l,a,u])e.visible=i;if(i){for(let n=0;n<=58;n++){let r=t+n*4,i=Math.min(4.65,.95+.55*Math.min(n,58-n));if(d.rotation.y=-e.yaw(r),d.position.set(e.x(r)+14,e.y(r)+i/2,-r),d.scale.y=i+.32,d.updateMatrix(),a.setMatrixAt(n,d.matrix),n===58)break;d.position.set(e.x(r+2)+14.06,e.y(r+2)+i/2,-r-2),d.scale.y=i,d.updateMatrix(),l.setMatrixAt(n,d.matrix),d.position.y+=i/2,d.scale.y=1,d.updateMatrix(),u.setMatrixAt(n,d.matrix)}for(let e of[l,a,u])e.instanceMatrix.needsUpdate=!0}}(e,(1074-t%1800+1800)%1800-264)}}(e);return(e,t)=>{a(e,t),o(e),s(e),c(e),l(e)}}(s,c,l,m,r),M=function(e){let t=new ya;t.name=`Blitzersäule`,t.visible=!1,e.add(t);let n=m7(),r=m7(),i=527376,a=8884373,o=(e,t,n,r,i,a=!1,o=r)=>{let s=new lu(o,r,n-t,24,1,!a);e.add(s.translate(0,(t+n)*.5,0),i)};n.add(new su(.74,.31,.8).translate(0,.155,0),9342344),o(n,.31,.385,.353,i,!0),o(n,.385,.445,.34,a,!0,.312),o(n,.445,1.278,.311,4344142),o(n,1.17,1.194,.313,0xaab0ad);for(let e of[-.25,.25])for(let t of[-.27,.27])n.add(new lu(.026,.026,.043,6).translate(e,.33,t),a);for(let e of[1.278,1.938,2.598])o(n,e,e+.032,.318,a,!0,.307),o(r,e+.032,e+.404,.305,725530),o(n,e+.404,e+.432,.318,a,!0),o(n,e+.432,e+.66,.316,4344142),o(n,e+.614,e+.629,.317,i);function s(e,t){let a=(t,n,r,i,a)=>t.add(new df(i,r,20).translate(0,e,n),a);a(n,.308,.148,0,i),a(n,.31,.133,.119,6975604),a(r,.312,.115,0,t?0xba0d13:1319474),a(r,.314,.087,.07,t?0xf62314:3691378),a(r,.316,.065,0,t?0x9a0710:329741),r.add(new cu(.019,8).translate(-.037,e+.043,.319),0xe0f3ff)}o(n,3.258,3.286,.327,i,!0),o(n,3.286,3.352,.328,5529188,!0,.275),s(1.496,!1),s(2.156,!0),s(2.816,!1);let c=new wf({vertexColors:!0,metalness:.37,roughness:.48}),l=new wf({vertexColors:!0,metalness:.44,roughness:.19,envMapIntensity:.55});t.add(new il(n.finish(),c),new il(r.finish(),l));let u={value:0},d=new il(new uf(3.2,1.65),new Sf({uniforms:{strength:u},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      varying vec2 offset;
      void main(){
        offset=position.xy;
        vec4 centre=modelViewMatrix*vec4(0.,0.,0.,1.);
        gl_Position=projectionMatrix*(centre+vec4(position.xy,0.,0.));
      }
    `,fragmentShader:`
      varying vec2 offset;
      uniform float strength;
      void main(){
        float d=length(offset);
        float iris=1.-smoothstep(.097,.119,d);
        float halo=exp(-6.2*d)*(1.-smoothstep(.49,.81,d));
        float ray=exp(-26.*abs(offset.y)-2.9*abs(offset.x))*(1.-smoothstep(1.,1.58,abs(offset.x)));
        vec3 light=vec3(.39,.009,.002)*iris+vec3(.048,.001,0.)*halo;
        light+=strength*(vec3(2.,.73,.46)*iris+vec3(1.,.046,.01)*(1.52*halo+.43*ray));
        gl_FragColor=vec4(light,1.);
      }
    `}));return d.position.set(0,2.156,.335),d.renderOrder=5,t.add(d),function(e,n,r=0){if(t.visible=n>=-14&&n<310,!t.visible)return;t.position.set(e.x(n)-3.25,e.y(n),-n),t.rotation.set((e.y(n+1)-e.y(n-1))*.5,.205-e.yaw(n),0);let i=W.clamp(r,0,1);return u.value=i*i*(3-2*i),d.visible=n<94,i>0?d:null}}(s),P=matchMedia(`(prefers-reduced-motion: reduce)`),F=function(e,t){let n=t.compact,r={value:0},i={value:0},a=function(e,t){let n=new Ef,r=new Uint8Array(16384),i=1059;for(let e=0;e<r.length;e++)r[e]=(i=Math.imul(i,1664525)+0x3c6ef35f>>>0)>>>24;let a=new ol(r,128,128,we);return a.wrapS=a.wrapT=ee,a.magFilter=ie,a.minFilter=1008,a.generateMipmaps=!0,a.needsUpdate=!0,n.onBeforeCompile=n=>{n.uniforms.routeSnow=e,n.uniforms.routeDusk=t,n.uniforms.routeStrata={value:a},n.vertexShader=`
      attribute float finish;
      varying vec3 localMetres;
      varying vec3 localFace;
      varying vec3 span;
      varying float surfaceKind;
    `+n.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      span=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
      localMetres=position*span;
      localFace=normal;
      surfaceKind=finish;
      // Collapse the upper pair of gable vertices under the pitched roof.
      if(finish==9.)transformed.x*=.5-position.y;
      // Bow sections use the shared box batch, tapering to a slim stem.
      if(finish==11.)transformed.x*=.59-.82*position.z;
      if(finish==8.){
        float ragged=sin(21.*position.x+17.*position.z+11.*position.y);
        // Long, tapering cypresses have a broad skirt and a narrower crown.
        float taper=span.y>9.?1.-.70*position.y:1.;
        transformed.xz*=taper*(1.+.135*ragged);
        transformed.y+=.034*ragged;
      }
      if(finish==12.){
        // Slope the orchard terrace back into the hillside.
        transformed.xz*=vec2(1.)+(.5-position.y)*vec2(.31,.14);
      }
    `),n.fragmentShader=`
      varying vec3 localMetres;
      varying vec3 localFace;
      varying vec3 span;
      varying float surfaceKind;
      uniform float routeSnow,routeDusk;
      uniform sampler2D routeStrata;
    `+n.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec3 p=localMetres;
      float kind=floor(surfaceKind+.5);
      float u=abs(localFace.x)>.6?p.z:p.x;
      float height=clamp(p.y/span.y+.5,0.,1.);
      if(kind==1. && abs(localFace.y)<.5){
        // Bays divide evenly into this building. A double-height podium,
        // inset spandrels, a dark soffit and the reflection of neighbouring
        // blocks give the window wall depth from a single draw.
        float width=abs(localFace.x)>.6?span.z:span.x;
        float variant=fract(span.y*.137);
        float columns=floor(width/(1.63+.87*variant));
        vec2 st=vec2((u/width+.5)*columns,height*floor(span.y/3.37));
        vec2 aa=clamp(fwidth(st),.005,1.);
        vec2 q=fract(st);
        vec2 halfPane=vec2(.46-.1*variant,.41-.14*variant);
        vec2 panes=1.-smoothstep(halfPane-aa*.5,halfPane+aa*.5,abs(q-.5));
        vec2 cell=floor(st);
        float hash=fract(52.982*fract(dot(cell,vec2(.06711056,.00583715))+variant));
        float horizon=.32+.14*sin(floor(cell.x*.4)*24.+variant*57.);
        float view=smoothstep(horizon-.065,horizon+.07,height);
        vec3 sky=mix(vec3(.23,.36,.48),vec3(.14,.20,.32),routeDusk);
        vec3 glass=mix(vec3(.04,.066,.087),sky,view)*(.63+.18*hash+.23*height);
        float trim=1.-smoothstep(.032-aa.x*.55,.032+aa.x*.55,abs(q.x-.5));
        float reveal=smoothstep(.86-aa.y*.5,.92+aa.y*.5,q.y);
        float inset=panes.x*panes.y*(1.-.44*trim);
        // Vary the blind height and depth along each bay without changing
        // geometry or creating more draw calls for the office district.
        float detailed=1.-smoothstep(.24,.81,max(aa.x,aa.y));
        float shutter=smoothstep(.67+.26*hash-aa.y,.76+.26*hash+aa.y,q.y);
        float edge=smoothstep(.05,.23+aa.x,q.x);
        glass*=1.-detailed*(.38*shutter+.27*(1.-edge));
        glass+=vec3(.17,.067,.042)*routeDusk*view*view*(1.-height);
        float lamps=max(routeDusk,.48*routeSnow);
        if(hash>.94-.22*lamps) {
          glass=mix(vec3(.35,.235,.12),vec3(.58,.47,.29),fract(hash*283.));
          totalEmissiveRadiance+=glass*(1.1-.62*shutter*detailed)*inset*lamps;
        }
        // A washed strip of reflected skyline is strongest near the
        // horizon. The glass panes keep a cool edge even in golden light.
        diffuseColor.rgb=mix(diffuseColor.rgb,glass,inset);
        diffuseColor.rgb*=(1.-.41*reveal)*mix(.44,1.,smoothstep(.0,.32,height));
        diffuseColor.rgb*=.57+.43*smoothstep(.01,.65,span.y*.5-p.y);
      }else if(kind==2. || kind==3.){
        float axis=kind>2.5?p.z:u;
        float stripes=sin(axis*18.)*(1.-smoothstep(.06,.32,fwidth(axis)));
        diffuseColor.rgb*=.91+.14*stripes;
        if(kind==3.){
          float tile=fract(p.x*2.35);
          float seam=smoothstep(.75,1.,tile)*(1.-smoothstep(.08,.31,fwidth(p.x)));
          diffuseColor.rgb*=1.-.46*seam;
        }else{
          diffuseColor.rgb*=.62+.38*smoothstep(.0,.47,height);
        }
      }else if(kind==6. || kind==9.){
        float plaster=texture2D(routeStrata,vec2(u,p.y)*.035).r;
        float shelter=smoothstep(.52,1.,height);
        diffuseColor.rgb*=(.86+.25*plaster)*(1.-.47*shelter);
      }else if(kind==7.){
        // Recessed glass on chalet windows and ship decks.
        float extent=abs(localFace.x)>.6?span.z:span.x;
        float window=(u+extent*.5)*floor(1.+extent*.54)/extent;
        float frame=1.-smoothstep(.022,.069,abs(fract(window)-.5));
        float line=frame*(1.-smoothstep(.15,.55,fwidth(window)));
        vec3 glass=mix(vec3(.024,.042,.058),vec3(.21,.32,.41),height);
        diffuseColor.rgb=glass*(1.-line*.68);
        totalEmissiveRadiance+=vec3(.69,.34,.11)*routeDusk*height;
      }else if(kind==8.){
        vec2 leaf=vec2(p.x+p.z,p.y);
        float grove=texture2D(routeStrata,leaf*.021).r;
        float vein=texture2D(routeStrata,leaf*.084).r;
        float roots=smoothstep(.0,.75,height+.16*grove);
        diffuseColor.rgb*=(.24+.92*grove+.59*vein)*(.28+.99*roots+.23*localFace.y);
        diffuseColor.rgb+=vec3(.029,.033,.011)*vein*roots;
      }else if(kind==12.){
        vec2 field=abs(localFace.y)>.5?p.xz:vec2(u,p.y);
        float rock=texture2D(routeStrata,field*vec2(.021,.048)).r;
        float sediment=texture2D(routeStrata,field*vec2(.003,.011)).r;
        float ivy=smoothstep(.31,.74,sediment+.44*(rock-.5));
        vec3 soil=diffuseColor.rgb*(.46+.72*rock+.38*sediment);
        diffuseColor.rgb=mix(soil,soil*vec3(.48,.78,.46),ivy)*(.41+.58*height);
      }else if(kind==10.){
        // A damp plinth, irregular runoff marks and wide concrete joints.
        vec2 wall=vec2(u,p.y);
        float stain=texture2D(routeStrata,wall*vec2(.026,.002)).r;
        float seam=abs(fract((u+.32)/4.)-.5)*4.;
        float crack=(1.-smoothstep(.025,.075,seam))*(1.-smoothstep(.08,.33,fwidth(u)));
        diffuseColor.rgb*=mix(.48,.93,height)*(.83+.34*stain-.31*crack);
      }else if(kind==5.){
        // Deformed sediment bands, vertical runoff and fine scree. Filter
        // in texture space so the far face does not shimmer at speed.
        vec2 st=vec2(p.z+.7*p.x,p.y-.08*p.z+.06*p.x);
        float erosion=texture2D(routeStrata,st*vec2(.0028,.00054)).r;
        st.y+=erosion*2.7+.51*sin(.34*st.x);
        float strata=texture2D(routeStrata,st*vec2(.0018,.009)).r;
        float grit=texture2D(routeStrata,st*.038).r;
        float ledge=smoothstep(.48,.84,strata+.24*(grit-.5));
        // Forested shoulders, strata and shaded fissures share the same
        // three filtered noise samples, even on the compact terrain.
        float cover=smoothstep(.52,.92,localFace.y+.52*erosion+.26*grit-.26*ledge);
        float crease=smoothstep(.19,.62,erosion+.22*(strata-.5));
        vec3 shale=diffuseColor.rgb*(.43+.64*grit+.56*ledge)*(.46+.72*crease);
        vec3 scrub=vec3(.044,.067,.024)*(.12+1.55*grit+.31*strata);
        diffuseColor.rgb=mix(shale,scrub,cover)*(.35+.72*height);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.75,.81),routeSnow*ledge*.32);
      }else if(kind==4.){
        totalEmissiveRadiance+=diffuseColor.rgb*(.25+2.*routeDusk);
      }
      float top=smoothstep(.35,.91,localFace.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.79,.86,.92),routeSnow*.84*top);
    `).replace(`#include <fog_fragment>`,`
      #ifdef USE_FOG
        // Keep foothill rock darker than the distant ridge. Compress the
        // haze smoothly, without a hard edge or a change to nearby stone.
        vec3 surface=gl_FragColor.rgb;
        #include <fog_fragment>
        if(kind==5.)gl_FragColor.rgb=mix(surface,gl_FragColor.rgb,1./(1.+4.6*fogFactor));
      #endif
    `)},n}(r,i),o=[new su,new lu(.5,.5,1,10),new fu(.5,0),new ff(.5,7,5),r2(n)],s=[960,384,384,64,70];function c(e,t){return e.setAttribute(`finish`,new sl(new Float32Array(s[t]),1))}let l=o.map((t,n)=>{let r=new hl(c(t,n),a,s[n]);return r.count=0,r.frustumCulled=!1,r.matrixAutoUpdate=!1,r.instanceMatrix.setUsage(wn),e.add(r),r}),u=[,,,,,],d=new gi,f=new gi,p=new gi,m=new gi,h=!1,g=-1,_=-1;function v(e,t){for(let n of e){let e=l[n.shape],r=e.count++;e.setMatrixAt(r,f.multiplyMatrices(t,n.matrix)),h&&(e.setColorAt(r,n.color),e.geometry.attributes.finish.setX(r,n.finish))}}return(a,o)=>{r.value=e.userData.weather?.snow??0,i.value=e.userData.region?.dusk??0;let s=Math.max(0,Math.ceil((a.distance-150-158)/224)),f=Math.floor((a.distance+765-158)/224);if(h=s!==g||f!==_,n!==t.compact){n=t.compact;let e=l[4];e.geometry.dispose(),e.geometry=c(r2(n),4),u.fill(void 0),h=!0}g=s,_=f;for(let e of l)e.count=0;for(let e=s;e<=f;e++){let t=e%u.length;u[t]?.number!==e&&(u[t]=a2(e,n));let r=u[t],i=r.s-a.distance;s2(d,a,i),v(r.objects,d);for(let e of r.rotors){let t=e.phase+e.rate*o.tick/60;p.multiplyMatrices(d,e.hub).multiply(m.makeRotationZ(t)),v(e.parts,p)}}for(let e of l)e.visible=e.count!==0,e.visible&&(o2(e.matrix,a),e.matrixWorldNeedsUpdate=!0,e.instanceMatrix.needsUpdate=!0,h&&(e.instanceColor.needsUpdate=!0,e.geometry.attributes.finish.needsUpdate=!0))}}(s,r);n&&await h(`cars`),D();let I=function(e,t){let n={value:0},r={value:0};return t5.onBeforeCompile=i=>{i.uniforms.treeRow={value:e},i.uniforms.horizon={value:t},i.uniforms.roadPhase=n,i.uniforms.metres=r,i.vertexShader=`
      varying vec4 pane;
      attribute vec2 axle;
      uniform float metres;
    `+i.vertexShader.replace(`#include <beginnormal_vertex>`,`
      #include <beginnormal_vertex>
      mat2 spin=mat2(1.);
      if(axle.x>0.){
        float turn=(modelMatrix[3].z-metres)*sign(modelMatrix[2].z)/axle.x;
        float c=cos(turn),s=sin(turn);
        spin=mat2(c,s,-s,c);
        objectNormal.yz=spin*objectNormal.yz;
      }
    `).replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      if(axle.x>0.)transformed.yz=spin*(transformed.yz-axle)+axle;
      pane = vec4(transformed,modelMatrix[3].z);
    `),i.fragmentShader=`
      varying vec4 pane;
      uniform sampler2D treeRow, horizon;
      uniform float roadPhase;
    `+i.fragmentShader.replace(`#include <opaque_fragment>`,`
      if (pane.y > .77 && vColor.b > vColor.r * 1.6 && vColor.b < .115) {
        vec3 ray = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
        float side = smoothstep(.47, .77, abs(pane.x));
        float angle = dot(ray.xz, vec2(.11, .13));
        float u = fract(roadPhase - pane.w / 116. + angle + pane.x * .27 - pane.z * .177);
        float h = clamp((pane.y - .87) * .9 + .18 * ray.y + .22, .04, .98);
        vec3 trees = texture2D(treeRow, vec2(u, h), .72).rgb;
        vec3 sky = texture2D(horizon, vec2(.48 + .39 * ray.x, .44 + .34 * ray.y), 1.).rgb;
        float sun = 1.;
        #if NUM_DIR_LIGHTS > 0
          sun = clamp(.28 * directionalLights[0].color.r, .11, 1.);
        #endif
        vec3 reflection = mix(sky, .35 * trees + vec3(.014,.019,.02),
          (1. - smoothstep(.13, .59, trees.b)) * (.56 + .4 * side));
        outgoingLight = outgoingLight * .79 + reflection * vec3(.105,.142,.176) * (.21 + .79 * sun);
      }
    
#include <opaque_fragment>`)},e=>{n.value=e%116/116,r.value=e}}(l,c),te=function(e,t,n,r){let i=function(e){return function(e,t){let n=new Float32Array(192),r=new Float32Array(192),i=new Float32Array(96),a=function(){let e=new Map,t=[];return{cover:function(n,r){let i=n.material;e.has(i)||e.set(i,[]);let a=e.get(i).pop()??function(e){let t=e.clone(),n={value:0},r=e.customProgramCacheKey()+`-traffic-fade`;return t.customProgramCacheKey=()=>r,t.onBeforeCompile=(t,r)=>{e.onBeforeCompile(t,r),t.uniforms.trafficCut=n,t.fragmentShader=l3+`uniform float trafficCut;
`+t.fragmentShader.replace(`#include <clipping_planes_fragment>`,`
        #include <clipping_planes_fragment>
        float grain=trafficNoise();
        if(trafficCut>0. ? grain<trafficCut : grain>=-trafficCut)discard;
      `)},{material:t,cut:n,source:e,mesh:null}}(i);a.cut.value=r,a.mesh=n,n.material=a.material,t.push(a)},reset:function(){for(let n of t)n.mesh.material=n.source,n.mesh=null,e.get(n.source).push(n);t.length=0}}}(),o=new Ef({vertexColors:!0,side:2});o.onBeforeCompile=e=>{e.uniforms.fleetSlopes={value:i},e.uniforms.fleetPoses={value:n},e.uniforms.fleetColours={value:r},e.vertexShader=`
      attribute float treatment, vehicleSlot;
      uniform vec4 fleetPoses[48], fleetColours[48];
      uniform vec2 fleetSlopes[48];
      varying float lit,coverage;
    `+e.vertexShader.replace(`#include <color_vertex>`,`
      #include <color_vertex>
      vec4 pose=fleetPoses[int(vehicleSlot)];
      vec4 tint=fleetColours[int(vehicleSlot)];
      mat2 yaw=mat2(pose.w,-tint.w,tint.w,pose.w);
      vec2 slope=fleetSlopes[int(vehicleSlot)];
      float c=sqrt(max(0.,1.-slope.x*slope.x));
      mat2 grade=mat2(c,slope.x,-slope.x,c);
      coverage=slope.y;
      if(treatment==1.)vColor.rgb=tint.rgb*color.r;
      lit=step(1.5,treatment);
    `).replace(`#include <beginnormal_vertex>`,`
      #include <beginnormal_vertex>
      objectNormal.xz=yaw*objectNormal.xz;
      objectNormal.yz=grade*objectNormal.yz;
    `).replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      transformed.xz=yaw*transformed.xz;
      transformed.yz=grade*transformed.yz;
      transformed+=pose.xyz;
    `),e.fragmentShader=l3+`varying float lit,coverage;
`+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`
        #include <clipping_planes_fragment>
        if(coverage<1. && trafficNoise()>=coverage)discard;
      `).replace(`#include <color_fragment>`,`
        #include <color_fragment>
        totalEmissiveRadiance+=diffuseColor.rgb*lit;
      `)};let s=new Ts,c=[`position`,`normal`,`color`,`treatment`];for(let e of[...c,`vehicleSlot`]){let t=e===`treatment`||e===`vehicleSlot`?1:3,n=new ls(new Float32Array(u3*t),t);s.setAttribute(e,n.setUsage(wn))}let l=new ls(new Uint16Array(46080),1);s.setIndex(l.setUsage(wn));let u=new il(s,o);u.frustumCulled=!1,u.visible=!1,u.name=`fleet:horizon`,e.add(u);let d=new Map,f=[],p,m,h,g,_;function v(){a.reset(),p=m=h=0,g=u3,_=46080}function y(e,t,n){e.clearUpdateRanges(),e.addUpdateRange(t*e.itemSize,(n-t)*e.itemSize),e.needsUpdate=!0}return v(),{reset:v,place:function(e,o,u,v=!1){let y=v?330:412,{detail:b,lights:x,tint:S,cab:C}=e.userData,[w,T,E,D]=c3(u,E4.includes(e.name),v);e.userData.horizonWeight=1,b.autoUpdate=!1;let O=b.levels[0].object,k=b.levels[1].object;if(O.visible=o<T,k.visible=o>w,b.visible=x.visible=!0,O.visible&&k.visible){let e=W.smoothstep(o,w,T);for(let t of O.children)a.cover(t,e);a.cover(k,-e)}if(o<=E||p===48)return;let A=C?e.name+`:`+C:e.name;d.has(A)||d.set(A,t(e.name,C));let j=d.get(A),M=j.attributes.position.count,N=j.index.count;if(m+M>u3||h+N>46080)return;let P=W.smoothstep(o,E,D);b.visible=x.visible=o<D,b.visible&&(a.cover(k,P),a.cover(x,P)),i[p*2]=Math.sin(e.rotation.x);let F=1-W.smoothstep(o,y-42,y);e.userData.horizonWeight=F,i[p*2+1]=P*F;let I=p*4;if(e.position.toArray(n,I),n[I+3]=Math.cos(e.rotation.y),S.toArray(r,I),r[I+3]=Math.sin(e.rotation.y),f[p]!==j||g<u3){g=Math.min(g,m),_=Math.min(_,h),f[p]=j,s.attributes.vehicleSlot.array.fill(p,m,m+M);for(let e of c){let t=s.attributes[e];t.array.set(j.attributes[e].array,m*t.itemSize)}for(let e=0;e<N;e++)l.array[h+e]=m+j.index.array[e]}m+=M,h+=N,p++},flush:function(){if(u.visible=p>0,f.length=p,s.setDrawRange(0,h),g!==u3){for(let e of Object.values(s.attributes))y(e,g,m);y(l,_,h)}}}}(e,y5)}(e),a=()=>n.compact||n.handheld&&n.mode===`auto`,o=new Map,s=new Map,c=Array(16).fill(null),l,u,d;if(typeof requestIdleCallback==`function`){let e=Object.keys(n3);function t(n){l||(n.timeRemaining()>5&&function(e,t){let n=t3(e);b5(e,t,n),v5(e,n)}(e.shift(),a()),e.length&&requestIdleCallback(t))}requestIdleCallback(t)}function f({style:n,color:r,cab:i},s,c){o.has(n)||o.set(n,[]);let l=o.get(n).pop();return l?C5(l,r,i):(l=S5(n,r,0,a(),i),l.userData.key=n,t(l,s,c),e.add(l)),l.visible=!0,l}function p(e){w5(e,!1),e.visible=!1,o.get(e.name).push(e)}function m(e,t,n,r,o,s=!1){t.position.set(e.x(r)+n,e.y(r),-r),t.rotation.set((e.y(r+1)-e.y(r-1))*.5,o,0);let c=a();x5(t,c),i.place(t,r,c,s)}return(e,t)=>{if(i.reset(),l!==t){for(let e of s.values())p(e);s.clear();for(let e of c)e&&p(e);c.fill(null),l=t,u=o3(t.rng),d=o3(t.rng^0x3c6ef372)}for(let[e,n]of s)t.cars.some(t=>t.id===e&&t.z>-13&&t.z<412)||(p(n),s.delete(e));for(let n of t.cars){if(n.z<=-13||n.z>=412)continue;let t=s.get(n.id);t||(t=f(u(n.kind),n.width,n.length),s.set(n.id,t));let r=n.blink?.095*n.direction*Math.sin(Math.PI*Math.abs(n.x/3.75-n.lane)):0;m(e,t,n.x,n.z,-e.yaw(n.z)-r),w5(t,n.blink&&n.merge%32<19,n.direction)}let n=0;for(let i=0;i<c.length;i++){let a=(504+31.5*i+28-(t.distance+t.tick*.52)%504)%504-13;if(a>=330){c[i]&&p(c[i]),c[i]=null;continue}let o=i%6==5,s=c[i]??=f(d(o?`truck`:`car`),o?2.55:1.86,o?16.4:4.6),l=o?-14:i%3==0?-6.5:-10.25;m(e,s,l,a,Math.PI-e.yaw(a),!0);let u=a-(o?8.21:2.31);u>0&&u<82&&n<r.length&&r[n++].set(l,u,o?.91:.68)}for(;n<r.length;)r[n++].set(0,-100,0);i.flush()}}(s,b,r,O),z=0,B=l2(r);function ne(){o.aspect=innerWidth/innerHeight;let e=Math.min(r.pixelRatio,Math.sqrt(r.maxPixels/(innerWidth*innerHeight)));i.setDrawingBufferSize(innerWidth,innerHeight,B.scale*e)}function re(t,n,i=1/60,c=null){t.tick===0&&B.restart(),!c&&B.sample(i)&&ne();let l=yy(t.distance+(c?0:z));vy(l.distance,S),l.sunX=S.bearing*W.clamp(o.aspect*1.25,.42,1),l.sunY=S.height;let u=l.sunX-l.heading;g.position.set(17*Math.sin(u),1.35+17*S.height,-17*Math.cos(u)),g.color.copy(S.light);let d=x(t,o,C,c,e.height,l.distance),f=d.cloud,p=c?null:t.radar,m=p?.last,h=m?t.tick-m.tick:99,E=P.matches?0:1-W.smoothstep(h,5,21),D=m&&t.distance-m.at<=32?m.at:p?.next,O=D==null?1/0:D+18-t.distance,A=O>0?E*W.smoothstep(O,0,5):0;k(l,t,A,O),w.userData.tourer.radarLight.value=A,I(l.distance),te(l,t),w.position.x=t.x,w.rotation.y=c?0:function(e){let t=W.clamp((e.tick-e.steerStart)/e.steerTicks,0,1),n=e.lane*T-e.steerFrom;return-.152*t*(1-t)*W.clamp(n/T,-1,1)}(t),x4(w,n,t.distance,t.flash,t.indicatorPhase),y.position.set(t.x,.72,-2),y.target.position.set(t.x,.52,-50),y.intensity=t.flash*1200;let N=Math.abs(hy(l.distance)-3.7),L=W.smoothstep(N,4.2,8.5),R=l.distance+2.55*(24+t.x),ee=.52+.36*Math.sin(R*.013-1)+.17*Math.sin(R*.033),re=Math.sin(l.distance*.055-t.x*.077)+.32*Math.sin(l.distance*.421-t.x*.68),ie=L*(1-.64*S.density*W.smoothstep(ee,.21,.65)*(1-W.smoothstep(re,-1.1,-.38))),V=S.brightness;if(g.intensity=(.22+3.83*ie)*(1-.992*f)*V,_.intensity=.79+L*.64+.25*f+.43*d.snow,_.color.setRGB(.73-.17*f,.83-.07*f,1).lerp(S.zenith,.24+.31*S.dusk),_.intensity*=.68+.37*V,v.intensity=(.43+.39*ie)*(1-.64*f),s.environmentIntensity=(.51+.29*L)*(1-.45*f+.18*d.snow),s.environmentIntensity*=.58+.42*V,v.intensity*=V,b.project(l,u,ie*V,d),function(e,t,n,r){let i=Math.max(0,1.37-e.aspect),a=r.motion.matches,o=W.clamp((t.speed-204)/346,0,1),s=.003*(a?0:o*o*(r.compact?.6:1))*(.74*Math.sin(t.distance*.24)+.26*Math.sin(t.distance*.37));e.fov=43+(a?0:o*7.4)+i*23,e.updateProjectionMatrix(),e.position.set(t.x,2.2+.18*o+i*.86+s,6.61+1.51*i),e.rotation.set(-(.151+i*.064),-n.yaw(38)*.36,0,`YXZ`)}(o,t,l,r),c){let e=c.progress,t=o.aspect<1,n=c.index%2==0,r=c.index%6==2&&o.aspect>=1.35,i=t?1.32-.97*e:r?8.74-2.85*e+Math.max(0,1.77-o.aspect)*2.1:n?3.95-2.67*e:-1.87+1.91*e,a=t?9.5+1.36*e:r?2.36+3.03*e:n?5.85+.9*e:7.65-1.6*e,s=t?1.53+.47*e:r?1.12+.33*e:n?1.08+.85*e:2.88-1.75*e;o.fov=t?51+Math.max(0,.54-o.aspect)*77:38+Math.max(0,1.72-o.aspect)*14;let l=Math.tan(o.fov*Math.PI/360);o.updateProjectionMatrix(),o.position.set(i,s,a);let u=Math.atan2(i,a)+Math.atan((t?.015:r?.323:.361)*l*o.aspect);o.rotation.set(-Math.atan2(s-.78,Math.hypot(i,a))+(t?.055:.115)*l,u,0)}let ae=M(l,O,E);return j(l,o),F(l,t),a(s,o,l,c?0:t.speed,w,(1-f)*L,ae,E),d}return window.addEventListener(`resize`,ne),ne(),re.setStage=e=>{z=e},re.setWeather=e=>{C=e},re.setQuality=e=>{r.mode!==e&&(Object.assign(r,A(e)),D(),B=l2(r),ne())},re}var Q=e=>document.getElementById(e),v7=function(){let e=document.documentElement.lang===`de`?{assets:`Strecke wird geladen …`,scene:`Landschaft wird aufgebaut …`,cars:`Fahrzeuge werden vorbereitet …`,start:`Motor startet …`,cancel:`Abbrechen`,slow:`Das Laden dauert etwas länger.`,picked:`Gewählt`,wait:`Lädt …`}:{assets:`Loading route…`,scene:`Building scenery…`,cars:`Preparing vehicles…`,start:`Starting engine…`,cancel:`Cancel`,slow:`Loading is taking a little longer.`,picked:`Selected`,wait:`Loading…`},t=document.createElement(`dialog`);t.id=`routeLoading`,t.setAttribute(`aria-labelledby`,`loadCity`),t.setAttribute(`aria-describedby`,`loadStatus`),t.innerHTML=`
    <div class="loadScene">
      <img alt="" decoding="async">
      <div class="loadCaption"><span class="route"></span><strong id="loadCity"></strong></div>
    </div>
    <div class="loadLine" aria-hidden="true"></div>
    <div class="loadFooter">
      <div role="status" aria-atomic="true"><strong id="loadStatus"></strong><small hidden></small></div>
      <button type="button" id="cancelLoad"></button>
    </div>`,document.body.append(t);let n=t.querySelector(`img`),r=t.querySelector(`#loadStatus`),i=t.querySelector(`small`),a=t.querySelector(`button`),o=document.getElementById(`chooseMap`),s=o.querySelector(`strong`),c=s.textContent,l=`assets`,u,d,f,p;n.onerror=()=>{n.hidden=!0},i.textContent=e.slow,a.textContent=e.cancel,a.onclick=()=>u?.(!1),t.oncancel=e=>{e.preventDefault(),a.click()};function m(){clearTimeout(f),delete o.dataset.choice,s.textContent=c}function h(){if(clearTimeout(f),l===`error`)return m();o.dataset.choice=l===`start`?`ready`:`waiting`,s.textContent=l===`start`?`✓ `+e.picked:e.wait,l===`start`&&(f=setTimeout(m,3e3))}return{progress:function(n){l=n,t.open&&(r.textContent=e[n]),o.dataset.choice&&(n===`start`||n===`error`)&&h()},picked:h,close:function(){clearTimeout(d),clearTimeout(p),u=null,t.open&&t.close()},wait:async function(a,o,s,c){m(),t.querySelector(`.route`).textContent=a.road,t.querySelector(`#loadCity`).textContent=o,r.textContent=e[l],n.hidden=!1;let f=c.querySelector(`img`);n.src=f.getAttribute(`src`)||`./cities/`+String(a.index+1).padStart(2,`0`)+`.webp`,i.hidden=!0,d=setTimeout(()=>{i.hidden=!1},8e3);let h=new Promise((e,t)=>{u=e,p=setTimeout(()=>t(new DOMException(`Route load timed out`,`TimeoutError`)),45e3)});if(document.activeElement?.blur(),t.showModal(),!await Promise.race([s.then(()=>!0),h]))return!1;clearTimeout(p);let g=new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(()=>e(!0))));return Promise.race([g,h])},get active(){return t.open}}}(),y7=new Intl.NumberFormat(`en-US`),b7=new Intl.NumberFormat(`en-US`,{minimumFractionDigits:2,maximumFractionDigits:2}),x7={maps:`Choose a route`,quality:`Graphics`,end:`End of shift`,paused:`Paused`,help:`How to play`,error:`Unable to start`},S7=[`Test Driver`,`Intern`,`Junior Rep`,`Field Sales Rep`,`Area Manager`,`Regional Director`,`CEO of the Left Lane`,`Sales Legend`],C7=[[`Your out-of-office reply got there first.`,`The test drive was meant to be a round trip.`],[`Your coffee is still in the parking lot.`,`Your first meeting is with the fleet manager.`],[`You said five minutes. Which time zone?`,`There goes your mileage allowance.`],[`Expense claim rejected. Again.`,`Another lead lost to a company car.`],[`Your territory just expanded by three exits.`,`That speed camera is now a repeat customer.`],[`You hit every target. Including the deductible.`,`We said grow the pipeline, not the repair bill.`],[`The board would like a word. And the keys.`,`You just overtook the quarterly forecast.`],[`You closed the deal before the client called.`,`Your commission just overtook your car.`]],w7=[0,10,30,60,90,120,180,300].map((e,t)=>({seconds:e,level:t}));function T7(e){let t=Math.floor(e/60),n=0;for(;w7[n+1]?.seconds<=t;)n++;let r=w7[n],i=w7[n+1];return{rank:r,next:i,remaining:i?i.seconds-t:0,progress:i?(t-r.seconds)/(i.seconds-r.seconds):1,time:Math.floor(t/60)+`:`+String(t%60).padStart(2,`0`)}}var E7=new e,e9=function(e){let t=!1,n=0;return{init:async function(){},loaded(){},gameplay(e){e!==t&&(t=e)},completed(e){n+=e},retryAd:function(){},get muted(){return!1}}}(tC),t9=!1,n9=Math.floor(Math.random()*2),r9=new Map,i9=document.querySelector(`[data-key="16"]`),a9=document.querySelector(`.score`),o9=document.querySelector(`[data-key="32"]`),s9=Q(`indicatorInfo`),c9=Q(`overlay`),l9=Q(`world`),u9=`auto`,d9=`auto`,f9=F[0],p9=`city`,m9=`menu`,h9=!0,g9=0n,$,_9=0,v9,y9,b9,x9=0,S9=0,C9=`salesreprush.crazy.`;try{let e=e=>localStorage.getItem(C9+e);e(`mapView`)===`road`&&(p9=`road`);let t=e(`stage`);f9=F.find(e=>e.city===t)||f9;let n=e(`weather`),r=e(`quality`);[`auto`,`clear`,`rain`,`snow`].includes(n)&&(d9=n),[`auto`,`ultra`,`eco`].includes(r)&&(u9=r),h9=e(`sound`)!==`off`;let i=e(`best`);/^\d{1,32}$/.test(i)&&(g9=BigInt(i))}catch{}function w9(e,t){try{localStorage.setItem(C9+e,t)}catch{}}function T9(){r9.clear(),wC(),_9=0}function E9(e){if(iS(),e9.gameplay(e===`play`),m9=e,document.body.dataset.screen=e,T9(),document.activeElement?.blur(),e!==`play`&&E7.silence(),e===`menu`){Q(`menuRoad`).textContent=f9.road,Q(`menuDestination`).textContent=dS(f9.city);let e=Q(`record`),t=e.querySelector(`span`)||e;t.textContent=g9?`Best `+y7.format(g9):`Endless run`,aS()}if(c9.hidden=!x7[e],!c9.hidden){Q(`heading`).textContent=x7[e];for(let t of[`maps`,`quality`,`help`,`error`,`stats`])Q(t).hidden=t!==(e===`end`?`stats`:e);Q(`confirm`).querySelector(`span`).textContent={end:`Drive again`,paused:`Resume`,error:`Reload`}[e]||`Back`,Q(`home`).hidden=![`end`,`paused`,`error`].includes(e),Q(`dismiss`).hidden=e===`end`||e===`error`,c9.querySelector(`.panel`).scrollTop=0}}var eS=0,tS=0,nS=0,rS=matchMedia(`(prefers-reduced-motion: reduce)`);function iS(){clearTimeout(eS),cancelAnimationFrame(tS),document.body.classList.remove(`cinema`)}function aS(){t9||!v9||rS.matches||u9===`eco`||navigator.connection?.saveData||document.hidden||(eS=setTimeout(()=>{if(m9!==`menu`||document.hidden)return;let e=nS++,t=c(100+e,!1);t.cars=t.cars.filter(e=>e.z>55);let n=performance.now(),r=f9.length-550,i=[innerWidth<innerHeight?235:142,r,.34*r,.72*r],a=f9.start+i[e%i.length],o=n-50;function s(r){if(m9!==`menu`||document.hidden)return iS();let i=(r-n)*.001;if(i>=10.8)iS(),aS();else{if(r-o>=32){let n=Math.min(.1,(r-o)/1e3);o=r,t.tick=Math.floor(i*60),t.distance=a+i*28;for(let e of t.cars)e.z-=n*(e.lane===0?5:7);let s=Math.min(1,i/10.8);v9(t,!1,n,{index:e,progress:s*s*(3-2*s)}),document.body.classList.toggle(`cinema`,i<9.5)}tS=requestAnimationFrame(s)}}tS=requestAnimationFrame(s)},4100))}rS.addEventListener(`change`,()=>{iS(),m9===`menu`&&aS()});function oS(){E9(`menu`)}var sS=document.querySelectorAll(`[data-quality]`),cS=document.querySelectorAll(`[data-weather]`);for(let e of cS)e.onclick=()=>{d9=e.dataset.weather,w9(`weather`,d9),lS(),v9?.setWeather(d9)};function lS(){for(let e of cS)e.setAttribute(`aria-pressed`,String(e.dataset.weather===d9));for(let e of sS)e.setAttribute(`aria-pressed`,String(e.dataset.quality===u9))}for(let e of sS)e.onclick=()=>{u9=e.dataset.quality,w9(`quality`,u9),lS(),v9?.setQuality(u9)};Q(`graphics`).onclick=()=>{t9||(lS(),E9(`quality`))},Q(`rules`).onclick=()=>E9(`help`);var uS={Zürich:`Zurich`,München:`Munich`,Wien:`Vienna`,Venedig:`Venice`,Rom:`Rome`,Mailand:`Milan`,Lissabon:`Lisbon`,Luxemburg:`Luxembourg`,Prag:`Prague`,Warschau:`Warsaw`,Kopenhagen:`Copenhagen`,Hannover:`Hanover`,Brüssel:`Brussels`,Köln:`Cologne`},dS=e=>uS[e]||e,fS=`Basel Minster.Federal Palace.Limmat & Old Town.Frauenkirche.Hohensalzburg Fortress.Schönbrunn Palace.Bratislava Castle.Parliament on the Danube.Zagreb Cathedral.Castle & Old Town.St Mark’s Square.Colosseum.Milan Cathedral.Fourvière.Sagrada Família.Gran Vía.25 de Abril Bridge.Place de la Bourse.Eiffel Tower.Adolphe Bridge.Ludwigskirche.Mainz Cathedral.Kurhaus.Financial District.Merchants’ Bridge.Frauenkirche & Elbe.Charles Bridge.Palace of Culture.TV Tower.Sanssouci.Cathedral & Lift Bridge.Schwerin Castle.Elbphilharmonie.Kiel Fjord.Nyhavn.Bremen Town Hall.New Town Hall.Rhine Tower.Herengracht.Grand Place.Cathedral & Rhine.Palace Square.Karlsruhe Palace.Freiburg Minster`.split(`.`),pS=`Black Forest.Bernese Alps.Lakeshore.Alpine Foothills.Snowy Peaks.Danube Riverside.Wind Farm.Danube Bridges.Autumn Forest.Karawanks.Venetian Lagoon.Cypress Hills.Alpine Skyline.Mountain Pass.Mediterranean Coast.Castilian Plateau.Tagus Bridge.Wine Estates.Urban Motorway.Forest Viaduct.Industrial Woodlands.Rhine Hesse.Rhine Bridge.Banking District.Thuringian Forest.Elbe Valley.Vltava River.City Skyline.Ring Road.Havel Lakes.Börde Plain.Lake District.Container Port.Kiel Fjord.Sea Bridge.Marshland.Wind Turbines.Rhine Tower.North Sea Canal.Atomium.Cathedral Spires.Vineyards.Hardt Forest.Kaiserstuhl Hills`.split(`.`),mS=Q(`findCity`),hS=Q(`stageList`),gS=e=>e.toLowerCase().normalize(`NFD`).replace(/\p{M}/gu,``).replace(/([aou])e/g,`$1`),_S=Array.from(document.querySelectorAll(`#mapFilters [data-terrain]`)),vS=document.querySelectorAll(`#mapView [data-view]`),yS=[],bS=_S[0],xS=F.map(e=>{let t=document.createElement(`button`);t.className=`stage`;let n=document.createElement(`small`);n.textContent=String(e.index+1).padStart(2,`0`);let r=document.createElement(`span`);r.className=`stageShot`;let i=new Image(320,180);i.alt=``,i.loading=`lazy`,i.fetchPriority=`low`,i.decoding=`async`;let a=`./cities/`+n.textContent+`.webp`,o=`./previews/`+n.textContent+`.webp`;r.append(i,n);let s=document.createElement(`span`);s.className=`stageCopy`;let c=document.createElement(`strong`);c.textContent=dS(e.city);let l=document.createElement(`span`),u=uy(e.city),d=fS[e.index],f=pS[e.index],p=!0;function m(){let e=p9===`city`&&p,t=e?a:o;l.textContent=e?d:f,i.getAttribute(`src`)!==t&&(i.src=t)}i.onerror=()=>{i.getAttribute(`src`)===a&&(p=!1,m())},yS.push(m);let h=document.createElement(`span`);h.textContent=`From `+dS(e.from);let g=document.createElement(`small`);g.textContent=e.km+` km`;let _=document.createElement(`span`);return _.className=`stageStats`,_.append(h,g),s.append(c,l,_),t.append(r,s),t.dataset.terrain=u.type,t.dataset.search=gS([e.city,c.textContent,d,f,u.type,e.road].join(` `)),t.onclick=()=>{Q(`start`).disabled||(f9=e,nS=0,w9(`stage`,f9.city),oS(),v7.picked(),Q(`start`).querySelector(`span`).textContent=`Drive to `+dS(f9.city))},hS.append(t),t});function SS(){for(let e of vS)e.setAttribute(`aria-pressed`,String(e.dataset.view===p9));for(let e of yS)e()}for(let e of vS)e.onclick=()=>{p9!==e.dataset.view&&(p9=e.dataset.view,w9(`mapView`,p9),SS())};SS();function CS(){let e=gS(mS?.value.trim()||``),t=(bS?.dataset.terrain||`all`).split(` `);for(let e of _S)e.setAttribute(`aria-pressed`,String(e===bS));let n=0;for(let r of F){let i=xS[r.index];i.hidden=!(t[0]===`all`||t.includes(i.dataset.terrain))||!i.dataset.search.includes(e),i.setAttribute(`aria-pressed`,String(r===f9)),i.hidden||n++}Q(`noCity`)&&(Q(`noCity`).hidden=n!==0),Q(`cityCount`)&&(Q(`cityCount`).textContent=n+` / `+xS.length),hS.scrollTop=0}for(let e of _S)e.onclick=()=>{bS=e,CS()};function wS(){bS=_S[0],mS&&(mS.value=``),CS()}function TS(){if(m9!==`maps`||!window.visualViewport)return;let e=window.visualViewport;c9.style.setProperty(`--map-height`,e.height+`px`),c9.style.setProperty(`--map-top`,e.offsetTop+`px`),c9.classList.toggle(`mapShort`,e.height<335&&e.height<window.innerHeight-60)}function ES(){m9===`paused`?yC():oS()}function eC(){return h9&&!e9.muted&&!document.hidden}function tC(){let e=Q(`sound`),t=eC();e.disabled=e9.muted,e.querySelector(`use`).setAttribute(`href`,t?`#volume`:`#muted`),e.setAttribute(`aria-label`,e9.muted?`Muted by CrazyGames`:t?`Mute`:`Unmute`),(E7.enabled||m9===`play`)&&E7.enable(t)}Q(`resetMaps`)?.addEventListener(`click`,wS),window.visualViewport?.addEventListener(`resize`,TS),window.visualViewport?.addEventListener(`scroll`,TS),Q(`chooseMap`).onclick=e=>function(e){E9(`maps`),Q(`mapHint`).textContent=`Select here, start from the menu.`,TS(),wS();let t=xS[f9.index];hS.scrollTop=t.offsetTop-(hS.clientHeight-t.offsetHeight)/2,e&&t.focus({preventScroll:!0})}(e.detail===0),Q(`start`).onclick=xC,mS?.addEventListener(`input`,CS),mS?.addEventListener(`keydown`,e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),oS()):e.key===`Enter`&&(e.preventDefault(),e.stopPropagation(),xS.find(e=>!e.hidden)?.click())}),Q(`home`).onclick=oS,Q(`confirm`).onclick=()=>{m9===`end`?xC():m9===`paused`?yC():m9===`error`?location.reload():ES()},Q(`dismiss`).onclick=ES,c9.onclick=e=>{e.target===c9&&[`maps`,`quality`,`help`].includes(m9)&&ES()},tC(),Q(`sound`).onclick=()=>{e9.muted||(h9=!h9,w9(`sound`,h9?`on`:`off`),tC())};var nC=Q(`promotion`).querySelector(`.badge`);function rC(e){let t=nC.cloneNode(!0);return t.dataset.level=e,t}for(let{seconds:e,level:t}of w7.slice(1)){let n=document.createElement(`li`),r=document.createElement(`strong`);r.textContent=T7(e*60).time;let i=document.createElement(`span`);i.textContent=S7[t],n.append(rC(t),i,r),Q(`rankList`)?.append(n)}var iC=-1,aC=165,oC=Q(`navigation`),sC=Q(`radarHud`),cC=Q(`radarBar`),lC=Q(`radarTitle`),uC=Q(`radarValue`),dC=Q(`flashInfo`),fC=null;function pC(){let{last:e,next:t,armed:n}=$.radar,r=Math.ceil(t-$.distance),i=e&&$.tick-e.tick<120,a=i||r<=aC;e!==fC&&(e&&E7.shutter(),fC=e);let o=!i&&r<=60&&$.onLeft&&!n,s,c,l;if(i9.classList.toggle(`counter`,o),dC.classList.toggle(`counter`,o),sC.hidden===a&&(sC.hidden=!a,oC.classList.toggle(`measuring`,a)),!a)return;i?(l=e.points?`success`:`miss`,s=e.points?e.reply?`Flashback ×2!`:`Staff photo`:e.offLane?`Wrong lane`:`Below 180 km/h`,c=e.points?`+`+y7.format(e.points)+` pts`:`0 pts`):(l=$.onLeft?n?`armed`:o?`ready`:`approach`:`miss`,s=$.onLeft?$.speed<180?`Camera · 180 km/h`:n?`Double bonus ✓`:o?`Flash back now!`:`Camera · flash at 60 m`:`Camera · left lane`,c=r+` m`),sC.dataset.phase!==l&&(sC.dataset.phase=l),lC.textContent!==s&&(lC.textContent=s),uC.textContent!==c&&(uC.textContent=c);let u=i?1-($.tick-e.tick)/120:1-r/aC;cC.style.transform=`scaleX(`+u+`)`}var mC=[];for(let e=0;e<=58;e++){let t=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);t.setAttribute(`d`,`M120 16V`+(e%5==0?32:25)),t.setAttribute(`transform`,`rotate(`+(-121+e*3.65)+` 120 120)`),t.setAttribute(`stroke-width`,e%5==0?`3.5`:`2`),mC.push(t),Q(`arc`).append(t)}var hC=-1,gC=``;function _C(){let e=L(f9.start+$.distance),t=e.city+e.km+e.road+e.country;t!==gC&&(Q(`routeNumber`).textContent=e.road,Q(`routeNumber`).style.background=[`CH`,`IT`,`SI`,`HR`,`SK`].includes(e.country)?`#086543`:`#12569d`,Q(`destination`).textContent=dS(e.city),Q(`distance`).textContent=e.km+` km`,gC=t),Q(`progress`).style.transform=`scaleX(`+e.progress+`)`,pC(),function(){let e=Math.floor($.tick/60);if(e===iC)return;iC=e;let{time:t,rank:n}=T7($.tick);Q(`driveTime`).textContent=t,Q(`driveTime`).title=S7[n.level]}(),Q(`points`).textContent=y7.format($.score),Q(`combo`).textContent=`×`+$.combo,Q(`speed`).textContent=Math.round($.speed);let n=Math.round($.speed/550*58);n!==hC&&(mC.forEach((e,t)=>e.setAttribute(`stroke`,t>n?`#ffffff52`:t>n-4?`#ff3036`:`white`)),hC=n);let r=($.tick-$.gainTick)/60;Q(`bonus`).textContent=r<.83?`+`+y7.format($.lastGain):``,Q(`bonus`).style.opacity=Math.min(1,Math.max(0,(.83-r)*3));let i=Q(`flashInfo`);i.classList.toggle(`on`,$.flash>.2),i.classList.toggle(`ready`,$.flashReady),i9.classList.toggle(`ready`,$.flashReady),i9.classList.toggle(`fired`,$.flash>.15),a9.classList.toggle(`long`,$.score>=10000000n);let a=$.indicator&&$.indicatorPhase<20;s9.classList.toggle(`on`,a),s9.classList.toggle(`active`,$.indicator),o9.classList.toggle(`on`,a),o9.getAttribute(`aria-pressed`)!==String($.indicator)&&o9.setAttribute(`aria-pressed`,String($.indicator));let o=Q(`notice`);o.classList.toggle(`alert`,$.blocked||$.slow);let s=``;$.blocked?s=$.waiting?`Lane blocked · Brake!`:`Flash and brake!`:$.slow?s=`Too slow  −600 pts/s`:$.slowTicks?s=`Speed up · 180 km/h`:$.onLeft?$.indicator&&$.indicatorTarget!=null?s=`Left signal · Make way!`:$.tick<270&&$.flashReady&&document.body.classList.contains(`touch`)&&(s=`Tap to flash`):s=$.flashReady?`Flash ready · Score on the left`:`Score on the left`,o.textContent!==s&&(o.textContent=s)}function vC(){m9===`play`&&(cancelAnimationFrame(S9),E9(`paused`))}function yC(){E9(`play`),E7.enable(eC()),b9=performance.now(),S9=requestAnimationFrame(bC)}function bC(e){if(m9!==`play`)return;let t=Math.max(0,Math.min((e-b9)/1e3,.12));b9=e,x9+=t*60;let n=0;for(let e of r9.values())n|=e;for(;x9>=1&&!$.crashed;){let e=_9|n;v($,e),_9=0,x9--}let r=!!(n&8);_C();let i=v9($,r,t);if($.crashed)return function(){E9(`crash`),E7.crash();let e=$.score>g9;e&&(g9=$.score,w9(`best`,String(g9))),e9.completed($.tick/60);let t=T7($.tick);{let{rank:e,next:n,remaining:r,progress:i,time:a}=t,o=Q(`promotion`);o.dataset.level=e.level,nC.dataset.level=e.level,Q(`driveDuration`).textContent=a,Q(`rankName`).textContent=S7[e.level],Q(`rankIndex`).textContent=e.level+` / `+(w7.length-1),Q(`rankProgress`).style.transform=`scaleX(`+i+`)`,Q(`rankNext`).textContent=n?r+`s until `+S7[n.level]:`Top rank reached`}let n=C7[t.rank.level];Q(`driverRemark`).textContent=n[n9++%n.length],Q(`verdict`).hidden=!1,Q(`scoreLabel`).textContent=e?`New best`:`Score`,Q(`result`).textContent=y7.format($.score),Q(`result`).classList.toggle(`wide`,$.score>=10000000n);let r=[[`Distance`,b7.format($.distance/1e3)+` km`],[`Top speed`,Math.round($.bestSpeed)+` km/h`],[`Overtakes`,y7.format($.overtakeCount)]];Q(`numbers`).replaceChildren();for(let[e,t]of r){let n=document.createElement(`div`),r=document.createElement(`small`);r.textContent=e;let i=document.createElement(`strong`);i.textContent=t,n.append(i,r),Q(`numbers`).append(n)}(function(e){if(Q(`radarSlip`).hidden=!e.photos,!e.photos)return;Q(`radarSpeed`).textContent=e.best.speed+` km/h`,Q(`radarTotal`).textContent=e.photos+(e.photos===1?` photo`:` photos`)+` · +`+y7.format(e.points)+` pts`;let t=`HR finally has your staff photo.`;e.points?e.replies>=4?t=`You’re a staff photographer now.`:e.photos>=6?t=`Accounting wants a bulk discount.`:e.best.speed>=400?t=`You beat the photo to the client.`:e.best.reply&&(t=`The camera started it.`):t=e.best.offLane?`Great photo. Wrong lane.`:`The camera thought you were parked.`,Q(`radarJoke`).textContent=t})($.radar),setTimeout(()=>E9(`end`),300)}();E7.update($,r,!!(n&4),i),E7.setIndicator($.indicator&&$.indicatorPhase<20),S9=requestAnimationFrame(bC)}async function xC(){if(t9||m9!==`menu`&&m9!==`end`)return;let e=m9===`end`;t9=!0,iS(),E7.enable(eC());let t=Q(e?`confirm`:`start`),n=t.querySelector(`span`)||t,r=n.textContent;t.disabled=!0,Q(`home`).disabled=!0;let i=e?c9:Q(`menu`);i.inert=!0,i.setAttribute(`aria-busy`,`true`);try{if(e){let e=e9.retryAd();e&&(n.textContent=`Ad break…`,await e)}if(!e&&!await v7.wait(f9,dS(f9.city),y9,xS[f9.index]))return;let t=crypto.getRandomValues(new Uint32Array(1))[0];v9.setStage(f9.start),$=c(t),iC=-1,Q(`personalBest`).textContent=g9?y7.format(g9):`–`,x9=0,_C(),e||v9($,!1,0),v7.close(),document.hidden?E9(`paused`):yC()}catch(e){console.error(e),Q(`error`).textContent=e instanceof Event||e.name===`TimeoutError`||!navigator.onLine?`The route could not load. Check your connection and reload the game.`:`The 3D engine could not start. Check that WebGL 2 and hardware acceleration are available, then reload.`,E9(`error`)}finally{v7.close(),i.inert=!1,i.removeAttribute(`aria-busy`),t.disabled=!1,Q(`home`).disabled=!1,n.textContent=r,t9=!1}}Q(`pauseGame`).onclick=vC;var SC={ArrowLeft:1,KeyA:1,ArrowRight:2,KeyD:2,ArrowUp:4,KeyW:4,ArrowDown:8,KeyS:8,Space:16,KeyQ:32};function CC(e,t){m9===`play`&&(E7.ctx&&E7.ctx.state!==`running`&&E7.unlock(),t===16&&E7.click(),t===4||t===8?r9.set(e,t):_9|=t)}window.addEventListener(`keydown`,e=>{if(!(e.altKey||e.metaKey||e.ctrlKey||e.target instanceof HTMLInputElement)&&!t9){if(e.code===`Escape`||e.code===`KeyP`){if(e.repeat)return;m9===`play`?vC():m9===`paused`?yC():m9!==`crash`&&ES()}else m9===`play`&&SC[e.code]?(e.preventDefault(),e.repeat||CC(e.code,SC[e.code])):!e.repeat&&e.target===document.body&&(m9===`menu`&&(e.code===`Enter`||e.code===`Space`)?(e.preventDefault(),xC()):e.code===`Enter`&&m9===`paused`?yC():(e.code===`Enter`||e.code===`KeyR`)&&m9===`end`&&xC())}}),window.addEventListener(`keyup`,e=>r9.delete(e.code)),window.addEventListener(`blur`,vC),window.addEventListener(`resize`,()=>{requestAnimationFrame(()=>{v9&&$&&[`paused`,`crash`,`end`].includes(m9)&&v9($,!1,0)})}),document.addEventListener(`visibilitychange`,()=>{tC(),document.hidden?(iS(),vC()):m9===`menu`&&aS()});var wC=function(e,t,n,r){let i=Array.from(document.querySelectorAll(`#touch button`)),a=new Map,o=new Map;function s(){document.body.classList.toggle(`touch`,k())}s(),E.addEventListener(`change`,s),D.addEventListener(`change`,s),document.addEventListener(`pointerdown`,e=>{e.pointerType===`touch`||e.pointerType===`pen`?document.body.classList.add(`touch`):e.pointerType===`mouse`&&D.matches&&!E.matches&&document.body.classList.remove(`touch`)},!0);function c({pointerId:e}){let t=a.get(e);a.delete(e),n.delete(e),o.delete(e),t&&!Array.from(a.values()).includes(t)&&t.classList.remove(`held`)}for(let e of i)e.addEventListener(`pointerdown`,n=>{r()&&(n.preventDefault(),e.setPointerCapture(n.pointerId),a.set(n.pointerId,e),e.classList.add(`held`),t(n.pointerId,Number(e.dataset.key)))}),e.addEventListener(`lostpointercapture`,c),e.addEventListener(`contextmenu`,e=>e.preventDefault());function l(e){let n=o.get(e.pointerId);if(!n||!r())return;let i=e.clientX-n.x,a=e.clientY-n.y,s=Math.min(54,Math.max(26,innerWidth*.065));Math.abs(i)>=s&&Math.abs(i)>Math.abs(a)*1.2?(t(e.pointerId,i>0?2:1),o.delete(e.pointerId)):e.type===`pointerup`&&Math.hypot(i,a)<17&&e.timeStamp-n.start<430&&t(e.pointerId,16)}return e.addEventListener(`pointerdown`,t=>{r()&&t.button===0&&(e.setPointerCapture(t.pointerId),o.set(t.pointerId,{x:t.clientX,y:t.clientY,start:t.timeStamp}))}),e.addEventListener(`pointermove`,l),e.addEventListener(`pointerup`,l),e.addEventListener(`lostpointercapture`,c),e.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`pointerup`,c),window.addEventListener(`pointercancel`,c),()=>{o.clear(),a.clear();for(let e of i)e.classList.remove(`held`)}}(l9,CC,r9,()=>m9===`play`);document.addEventListener(`click`,e=>{e.target.closest(`button:not([data-key])`)&&eC()&&!t9&&(E7.enable(!0),E7.menuClick())}),window.addEventListener(`pagehide`,vC),window.addEventListener(`orientationchange`,T9),oS(),(y9=async function(){let e=e9.init();try{let t=await _7(l9,u9,v7.progress);await e,(v9=t).setQuality(u9),v9.setWeather(d9),v7.progress(`start`),m9===`menu`&&aS()}finally{await e,e9.loaded()}}()).catch(()=>v7.progress(`error`));