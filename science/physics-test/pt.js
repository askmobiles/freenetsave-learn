/* © freenetsave.com — physics test maker. Runs in the browser; nothing is saved or sent. */
(function(){
"use strict";
function R(a,b){return a+Math.floor(Math.random()*(b-a+1));}
function P(a){return a[Math.floor(Math.random()*a.length)];}
function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function sig(v,n){n=n||3;if(v===0)return "0";var d=Math.max(0,n-1-Math.floor(Math.log10(Math.abs(v))));return String(+v.toFixed(Math.min(d,6)));}
function sci(v,n){var e=Math.floor(Math.log10(Math.abs(v))),m=v/Math.pow(10,e);return (+m.toFixed((n||3)-1))+" × 10^"+e;}
function nz(x){return Math.abs(x)<1e-12;}
var G=9.8;
/* ---------- item builders ---------- */
function num(u,q,a,unit,steps,o){o=o||{};return {t:"num",u:u,q:q,a:a,unit:unit||"",steps:steps,tol:o.tol||0.02,abs:o.abs||0,show:o.show||(Math.abs(a)>=1e5||Math.abs(a)<1e-3&&a!==0?sci(a):sig(a))};}
function word(u,q,acc,steps){return {t:"word",u:u,q:q,acc:acc,steps:steps,show:acc[0]};}
function blank(u,q,acc,steps){return {t:"blank",u:u,q:q,acc:acc,steps:steps,show:acc[0]};}
function tf(u,stmt,isTrue,why,fix,steps){return {t:"tf",u:u,q:stmt,tv:isTrue,why:why,fix:fix,steps:steps,show:isTrue?"True":"False"};}
function match(u,q,pairs,steps){return {t:"match",u:u,q:q,pairs:pairs,steps:steps};}
function order(u,q,items,steps){return {t:"order",u:u,q:q,items:items,steps:steps};}
function multi(u,q,parts,steps){return {t:"multi",u:u,q:q,parts:parts,steps:steps};}
function work(u,q,a,unit,steps){var x=num(u,q,a,unit,steps);x.t="work";return x;}
/* ---------- question banks ---------- */
var U={
 g11motion:{g:11,n:"Motion (kinematics)",f:[
  function(){var d=R(60,900),t=R(5,90);return num("g11motion","A cyclist travels "+d+" m in "+t+" s. What is the average speed?",d/t,"m/s","v = d ÷ t = "+d+" ÷ "+t+" = "+sig(d/t)+" m/s.");},
  function(){var u=R(0,15),v=u+R(5,25),t=R(2,12);return num("g11motion","A car speeds up from "+u+" m/s to "+v+" m/s in "+t+" s. What is its acceleration?",(v-u)/t,"m/s²","a = (v₂ − v₁) ÷ Δt = ("+v+" − "+u+") ÷ "+t+" = "+sig((v-u)/t)+" m/s².");},
  function(){var u=R(0,10),a=R(1,6),t=R(2,10),d=u*t+0.5*a*t*t;return num("g11motion","An object starts at "+u+" m/s and accelerates at "+a+" m/s² for "+t+" s. How far does it go?",d,"m","Δd = v₁Δt + ½aΔt² = "+u+"("+t+") + ½("+a+")("+t+")² = "+sig(d)+" m.");},
  function(){var h=R(5,80),t=Math.sqrt(2*h/G);return num("g11motion","A ball is dropped from rest from a height of "+h+" m. How long does it take to hit the ground? (ignore air)",t,"s","Δd = ½gΔt², so Δt = √(2Δd ÷ g) = √(2 × "+h+" ÷ 9.8) = "+sig(t)+" s.");},
  function(){var v=R(12,35),a=R(3,9),d=v*v/(2*a);return num("g11motion","A car moving at "+v+" m/s brakes with a deceleration of "+a+" m/s². What is its stopping distance?",d,"m","v₂² = v₁² + 2aΔd with v₂ = 0: Δd = v₁² ÷ (2a) = "+v+"² ÷ "+(2*a)+" = "+sig(d)+" m.");},
  function(){return word("g11motion","What is the name for a quantity that has both size and direction (for example 20 m/s north)?",["vector","a vector","vector quantity"],"A vector has size (magnitude) and direction. A scalar has only size.");},
  function(){return blank("g11motion","The slope of a position–time graph gives the ______.",["velocity","speed"],"Slope of position–time = velocity. Slope of velocity–time = acceleration.");},
  function(){return blank("g11motion","The area under a velocity–time graph gives the ______.",["displacement","distance"],"Area under a velocity–time graph = displacement.");},
  function(){return tf("g11motion","An object moving at a constant speed in a circle has zero acceleration.",false,["Its direction keeps changing, so it is accelerating.","Its speed keeps changing.","Circles have no velocity."],0,"False. Velocity includes direction, and the direction keeps changing, so the object accelerates toward the centre.");},
  function(){return tf("g11motion","Displacement can be smaller than the distance travelled.",true,null,0,"True. If you walk 5 m east and 5 m back, the distance is 10 m but the displacement is 0 m.");},
  function(){var u=R(0,10),a=R(2,6),t=R(3,8),v=u+a*t,d=u*t+0.5*a*t*t;return multi("g11motion","A train leaves a station at "+u+" m/s and speeds up at "+a+" m/s² for "+t+" s.",[["a) What is its final speed?",v,"m/s"],["b) How far does it travel in that time?",d,"m"],["c) What is its average speed?",d/t,"m/s"]],"a) v₂ = v₁ + aΔt = "+u+" + "+a+"×"+t+" = "+sig(v)+" m/s. b) Δd = v₁Δt + ½aΔt² = "+sig(d)+" m. c) average speed = Δd ÷ Δt = "+sig(d/t)+" m/s.");}
 ]},
 g11forces:{g:11,n:"Forces and Newton's laws",f:[
  function(){var m=R(2,80),a=R(1,9);return num("g11forces","What net force is needed to give a "+m+" kg object an acceleration of "+a+" m/s²?",m*a,"N","F = ma = "+m+" × "+a+" = "+(m*a)+" N.");},
  function(){var m=R(5,120);return num("g11forces","What is the weight (force of gravity) of a "+m+" kg person on Earth?",m*G,"N","Fg = mg = "+m+" × 9.8 = "+sig(m*G)+" N.");},
  function(){var m=R(5,60),mu=P([0.1,0.2,0.25,0.3,0.4,0.5]);return num("g11forces","A "+m+" kg box rests on a level floor. The coefficient of kinetic friction is "+mu+". What is the friction force while it slides?",mu*m*G,"N","Ff = μFN = μmg = "+mu+" × "+m+" × 9.8 = "+sig(mu*m*G)+" N.");},
  function(){var m=R(4,40),F=R(20,200),f=R(2,Math.floor(F/2));return num("g11forces","A "+m+" kg cart is pushed with "+F+" N while friction is "+f+" N. What is its acceleration?",(F-f)/m,"m/s²","Fnet = "+F+" − "+f+" = "+(F-f)+" N. a = Fnet ÷ m = "+sig((F-f)/m)+" m/s².");},
  function(){return word("g11forces","What is the name for an object's tendency to keep doing what it is doing (stay at rest or keep moving)?",["inertia"],"Inertia. Newton's first law is also called the law of inertia.");},
  function(){return match("g11forces","Match each statement with the law.",sh([["An object stays at rest unless a net force acts","Newton's 1st law"],["F = ma","Newton's 2nd law"],["Every action has an equal and opposite reaction","Newton's 3rd law"],["Fg = Gm₁m₂ ÷ r²","Universal gravitation"]]),"1st law: inertia. 2nd law: F = ma. 3rd law: action–reaction pairs. Gravitation: Newton's law of universal gravitation.");},
  function(){return tf("g11forces","When you push on a wall, the wall pushes back on you with the same size of force.",true,null,0,"True. Newton's third law: forces come in equal and opposite pairs acting on different objects.");},
  function(){return tf("g11forces","A heavier object always falls faster than a lighter one, even with no air.",false,["Without air, all objects fall with the same acceleration, 9.8 m/s².","Heavier objects fall slower.","Light objects do not fall."],0,"False. With no air resistance every object accelerates at g = 9.8 m/s².");},
  function(){var m=R(50,90),a=R(1,4);return work("g11forces","A "+m+" kg person stands on a scale in an elevator that accelerates upward at "+a+" m/s². What does the scale read (the normal force)? Show your work.",m*(G+a),"N","Take up as positive. FN − mg = ma, so FN = m(g + a) = "+m+" × (9.8 + "+a+") = "+sig(m*(G+a))+" N. The scale reads more than the weight because the elevator speeds up going up.");}
 ]},
 g11energy:{g:11,n:"Work, energy and power",f:[
  function(){var F=R(10,300),d=R(2,40);return num("g11energy","A force of "+F+" N pushes a box "+d+" m in the direction of the force. How much work is done?",F*d,"J","W = FΔd = "+F+" × "+d+" = "+(F*d)+" J.");},
  function(){var m=R(1,90),v=R(2,30);return num("g11energy","What is the kinetic energy of a "+m+" kg object moving at "+v+" m/s?",0.5*m*v*v,"J","Ek = ½mv² = ½ × "+m+" × "+v+"² = "+sig(0.5*m*v*v)+" J.");},
  function(){var m=R(1,80),h=R(2,50);return num("g11energy","How much gravitational potential energy does a "+m+" kg object gain when lifted "+h+" m?",m*G*h,"J","Eg = mgΔh = "+m+" × 9.8 × "+h+" = "+sig(m*G*h)+" J.");},
  function(){var W=R(200,9000),t=R(4,120);return num("g11energy","A motor does "+W+" J of work in "+t+" s. What is its power?",W/t,"W","P = W ÷ Δt = "+W+" ÷ "+t+" = "+sig(W/t)+" W.");},
  function(){var h=R(3,60),v=Math.sqrt(2*G*h);return num("g11energy","A ball is dropped from "+h+" m. Using conservation of energy, how fast is it moving just before it lands? (ignore air)",v,"m/s","mgh = ½mv², so v = √(2gh) = √(2 × 9.8 × "+h+") = "+sig(v)+" m/s.");},
  function(){var i=R(200,2000),e=R(20,95);return num("g11energy","A machine uses "+i+" J of energy and its efficiency is "+e+"%. How much useful energy does it give out?",i*e/100,"J","Useful energy = efficiency × input = "+e+"% × "+i+" = "+sig(i*e/100)+" J.");},
  function(){return blank("g11energy","The SI unit of power is the ______.",["watt","watts","w"],"Power is measured in watts (W). 1 W = 1 J/s.");},
  function(){return tf("g11energy","Carrying a box across a level room at constant speed does no work on the box (in physics terms).",true,null,0,"True. The lifting force is up but the motion is sideways, so W = FΔd cos 90° = 0.");},
  function(){var m=R(40,90),h=R(3,12),t=R(4,20);return multi("g11energy","A "+m+" kg student runs up stairs that are "+h+" m high in "+t+" s.",[["a) How much work does the student do against gravity?",m*G*h,"J"],["b) What is the student's power?",m*G*h/t,"W"]],"a) W = mgΔh = "+m+" × 9.8 × "+h+" = "+sig(m*G*h)+" J. b) P = W ÷ Δt = "+sig(m*G*h/t)+" W.");}
 ]},
 g11waves:{g:11,n:"Waves and sound",f:[
  function(){var f=R(50,900),l=P([0.2,0.4,0.5,0.75,1.2,1.5,2]);return num("g11waves","A wave has a frequency of "+f+" Hz and a wavelength of "+l+" m. What is its speed?",f*l,"m/s","v = fλ = "+f+" × "+l+" = "+sig(f*l)+" m/s.");},
  function(){var T=R(5,35);return num("g11waves","What is the speed of sound in air at "+T+" °C?",331+0.6*T,"m/s","v = 331 + 0.6T = 331 + 0.6 × "+T+" = "+sig(331+0.6*T,4)+" m/s.",{tol:0.005});},
  function(){var f=R(2,50);return num("g11waves","A wave has a frequency of "+f+" Hz. What is its period?",1/f,"s","T = 1 ÷ f = 1 ÷ "+f+" = "+sig(1/f)+" s.");},
  function(){var t=P([1.5,2,3,4,5,6]),v=343;return num("g11waves","You see lightning and hear the thunder "+t+" s later. How far away is the storm? (speed of sound 343 m/s)",v*t,"m","d = vt = 343 × "+t+" = "+sig(v*t)+" m.");},
  function(){return word("g11waves","What do we call the height of a wave from its rest position to a crest?",["amplitude"],"Amplitude. It tells how much energy the wave carries (louder sound, brighter light).");},
  function(){return blank("g11waves","When an object is pushed at its natural frequency and vibrates strongly, this is called ______.",["resonance"],"Resonance: forced vibration at the natural frequency builds a large amplitude.");},
  function(){return tf("g11waves","Sound can travel through a vacuum (empty space).",false,["Sound needs a medium (solid, liquid or gas) to travel.","Sound travels fastest in a vacuum.","Sound is a light wave."],0,"False. Sound is a mechanical wave and needs particles to pass the vibration along.");},
  function(){return order("g11waves","Put these in order of the speed of sound in them, from slowest to fastest.",["Air","Water","Steel"],"Sound is slowest in gases and fastest in solids: air (~343 m/s), water (~1500 m/s), steel (~5000 m/s).");}
 ]},
 g11elec:{g:11,n:"Electricity and magnetism",f:[
  function(){var I=P([0.5,1,1.5,2,2.5,3,4]),Rr=R(2,60);return num("g11elec","A current of "+I+" A flows through a "+Rr+" Ω resistor. What is the voltage across it?",I*Rr,"V","V = IR = "+I+" × "+Rr+" = "+sig(I*Rr)+" V.");},
  function(){var V=P([1.5,3,6,9,12,24,120]),Rr=R(2,80);return num("g11elec","A "+V+" V battery is connected to a "+Rr+" Ω resistor. What current flows?",V/Rr,"A","I = V ÷ R = "+V+" ÷ "+Rr+" = "+sig(V/Rr)+" A.");},
  function(){var V=P([6,12,120,240]),I=P([0.5,1,2,3,5,10]);return num("g11elec","A device uses "+I+" A at "+V+" V. What is its power?",V*I,"W","P = VI = "+V+" × "+I+" = "+(V*I)+" W.");},
  function(){var a=R(2,40),b=R(2,40),c=R(2,40);return num("g11elec","Three resistors of "+a+" Ω, "+b+" Ω and "+c+" Ω are connected in series. What is the total resistance?",a+b+c,"Ω","In series, add them: "+a+" + "+b+" + "+c+" = "+(a+b+c)+" Ω.");},
  function(){var a=P([2,3,4,6,8,10,12]),b=P([3,4,6,12,15,20,24]);var t=1/(1/a+1/b);return num("g11elec","Two resistors of "+a+" Ω and "+b+" Ω are connected in parallel. What is the total resistance?",t,"Ω","1/RT = 1/"+a+" + 1/"+b+", so RT = "+sig(t)+" Ω. The total is smaller than the smallest resistor.");},
  function(){var P_=P([60,100,1500,1000,2000]),h=R(2,10),c=P([0.12,0.13,0.15]);var kwh=P_*h/1000;return num("g11elec","A "+P_+" W appliance runs for "+h+" hours. Electricity costs $"+c+" per kWh. What does it cost to run? (in dollars)",kwh*c,"$","Energy = "+P_+" W × "+h+" h = "+sig(kwh)+" kWh. Cost = "+sig(kwh)+" × $"+c+" = $"+(kwh*c).toFixed(2)+".",{show:(kwh*c).toFixed(2),abs:0.006});},
  function(){return match("g11elec","Match each quantity with its unit.",sh([["Current","ampere (A)"],["Potential difference","volt (V)"],["Resistance","ohm (Ω)"],["Charge","coulomb (C)"]]),"Current in amperes, voltage in volts, resistance in ohms, charge in coulombs.");},
  function(){return tf("g11elec","Adding more resistors in parallel makes the total resistance larger.",false,["It makes the total resistance smaller, because there are more paths.","It makes no change.","Parallel resistors cannot be added."],0,"False. Each new parallel path lets more current flow, so the total resistance goes down.");},
  function(){return word("g11elec","What is the name of a coil of wire that becomes a magnet when current flows through it?",["solenoid","electromagnet","a solenoid","an electromagnet"],"A solenoid (an electromagnet when it has an iron core).");}
 ]},
 g11heat:{g:11,n:"Heat and nuclear energy",f:[
  function(){var m=P([0.2,0.5,1,1.5,2,3]),dT=R(5,70);return num("g11heat","How much heat is needed to warm "+m+" kg of water by "+dT+" °C? (c = 4180 J/(kg·°C))",m*4180*dT,"J","Q = mcΔT = "+m+" × 4180 × "+dT+" = "+sig(m*4180*dT)+" J.");},
  function(){var m=R(1,8),Q=R(5000,60000),dT=R(5,40);return num("g11heat","A "+m+" kg metal block absorbs "+Q+" J and warms by "+dT+" °C. What is its specific heat capacity?",Q/(m*dT),"J/(kg·°C)","c = Q ÷ (mΔT) = "+Q+" ÷ ("+m+" × "+dT+") = "+sig(Q/(m*dT))+" J/(kg·°C).");},
  function(){var N=P([800,1000,1600,2000,4000,6400]),k=R(1,4),T=P([5,8,12,20,30]);return num("g11heat","A radioactive sample has "+N+" g. Its half-life is "+T+" years. How much is left after "+(k*T)+" years?",N/Math.pow(2,k),"g",(k*T)+" years is "+k+" half-lives. "+N+" × (½)^"+k+" = "+sig(N/Math.pow(2,k))+" g.");},
  function(){return word("g11heat","What is the name for heat moving through a solid from particle to particle by touching?",["conduction"],"Conduction. Convection moves heat with a flowing fluid; radiation moves it as electromagnetic waves.");},
  function(){return blank("g11heat","Splitting a heavy nucleus such as uranium-235 into smaller nuclei is called nuclear ______.",["fission"],"Fission splits heavy nuclei (used in CANDU reactors). Fusion joins light nuclei (powers the Sun).");},
  function(){return match("g11heat","Match each radiation with what it is.",sh([["Alpha (α)","helium nucleus"],["Beta (β)","fast electron"],["Gamma (γ)","high-energy light wave"],["Neutron","neutral particle from the nucleus"]]),"Alpha = 2 protons + 2 neutrons. Beta = electron. Gamma = electromagnetic wave.");}
 ]},
 g12dyn:{g:12,n:"Dynamics and inclines",f:[
  function(){var th=P([15,20,25,30,35,40]);var a=G*Math.sin(th*Math.PI/180);return num("g12dyn","A block slides down a frictionless ramp tilted at "+th+"°. What is its acceleration?",a,"m/s²","a = g sin θ = 9.8 × sin "+th+"° = "+sig(a)+" m/s².");},
  function(){var th=P([20,25,30,35,40]),mu=P([0.1,0.15,0.2,0.25]);var a=G*(Math.sin(th*Math.PI/180)-mu*Math.cos(th*Math.PI/180));return num("g12dyn","A block slides down a ramp at "+th+"° with a coefficient of kinetic friction of "+mu+". What is its acceleration?",a,"m/s²","a = g(sin θ − μ cos θ) = 9.8(sin "+th+"° − "+mu+" cos "+th+"°) = "+sig(a)+" m/s².");},
  function(){var m1=R(2,10),m2=R(2,10);if(m1===m2)m2++;var a=(Math.abs(m1-m2))*G/(m1+m2);return num("g12dyn","Two masses, "+m1+" kg and "+m2+" kg, hang on either side of a light frictionless pulley (an Atwood machine). What is their acceleration?",a,"m/s²","a = (m₁ − m₂)g ÷ (m₁ + m₂) = "+Math.abs(m1-m2)+" × 9.8 ÷ "+(m1+m2)+" = "+sig(a)+" m/s².");},
  function(){var m=R(2,20),th=P([20,30,40]);var N=m*G*Math.cos(th*Math.PI/180);return num("g12dyn","What is the normal force on a "+m+" kg box resting on a ramp tilted at "+th+"°?",N,"N","FN = mg cos θ = "+m+" × 9.8 × cos "+th+"° = "+sig(N)+" N.");},
  function(){return tf("g12dyn","On a ramp, the normal force is always equal to the object's weight.",false,["The normal force is mg cos θ, which is less than mg on a slope.","The normal force is always zero on a ramp.","The normal force is mg sin θ."],0,"False. On a slope the normal force balances only the part of gravity into the ramp: FN = mg cos θ.");}
 ]},
 g12proj:{g:12,n:"Projectile and circular motion",f:[
  function(){var h=R(5,80),v=R(5,30);var t=Math.sqrt(2*h/G);return multi("g12proj","A ball rolls off a "+h+" m high cliff at "+v+" m/s horizontally.",[["a) How long is it in the air?",t,"s"],["b) How far from the base of the cliff does it land?",v*t,"m"]],"a) Vertical: Δd = ½gt², t = √(2h ÷ g) = "+sig(t)+" s. b) Horizontal: Δx = vt = "+v+" × "+sig(t)+" = "+sig(v*t)+" m.");},
  function(){var v=R(10,40),th=P([30,40,45,50,60]);var r=th*Math.PI/180,vy=v*Math.sin(r),vx=v*Math.cos(r),t=2*vy/G;return multi("g12proj","A ball is kicked at "+v+" m/s at "+th+"° above level ground.",[["a) What is the time of flight?",t,"s"],["b) What is the range?",vx*t,"m"],["c) What is the maximum height?",vy*vy/(2*G),"m"]],"vx = "+v+" cos "+th+"° = "+sig(vx)+" m/s, vy = "+v+" sin "+th+"° = "+sig(vy)+" m/s. a) t = 2vy ÷ g = "+sig(t)+" s. b) range = vx·t = "+sig(vx*t)+" m. c) h = vy² ÷ (2g) = "+sig(vy*vy/(2*G))+" m.");},
  function(){var v=R(5,30),r=R(5,80);return num("g12proj","A car goes around a curve of radius "+r+" m at "+v+" m/s. What is its centripetal acceleration?",v*v/r,"m/s²","ac = v² ÷ r = "+v+"² ÷ "+r+" = "+sig(v*v/r)+" m/s².");},
  function(){var m=R(500,2000),v=R(10,30),r=R(30,150);return num("g12proj","What centripetal force keeps a "+m+" kg car moving at "+v+" m/s around a curve of radius "+r+" m?",m*v*v/r,"N","Fc = mv² ÷ r = "+m+" × "+v+"² ÷ "+r+" = "+sig(m*v*v/r)+" N.");},
  function(){var r=P([0.5,1,1.5,2,3]),T=P([0.5,1,2,4]);var v=2*Math.PI*r/T;return num("g12proj","A ball on a string moves in a circle of radius "+r+" m and makes one turn every "+T+" s. What is its speed?",v,"m/s","v = 2πr ÷ T = 2π × "+r+" ÷ "+T+" = "+sig(v)+" m/s.");},
  function(){return tf("g12proj","At the top of its path, a projectile's vertical velocity is zero but its acceleration is still 9.8 m/s² down.",true,null,0,"True. Gravity keeps acting the whole time, even when the vertical velocity is momentarily zero.");},
  function(){return blank("g12proj","The force that keeps an object moving in a circle always points toward the ______ of the circle.",["centre","center","middle"],"Centripetal means 'centre-seeking'.");}
 ]},
 g12mom:{g:12,n:"Momentum and collisions",f:[
  function(){var m=R(1,90),v=R(2,40);return num("g12mom","What is the momentum of a "+m+" kg object moving at "+v+" m/s?",m*v,"kg·m/s","p = mv = "+m+" × "+v+" = "+(m*v)+" kg·m/s.");},
  function(){var F=R(50,3000),t=P([0.01,0.02,0.05,0.1,0.2,0.5]);return num("g12mom","A force of "+F+" N acts for "+t+" s. What impulse does it give?",F*t,"N·s","J = FΔt = "+F+" × "+t+" = "+sig(F*t)+" N·s.");},
  function(){var m1=R(500,2000),v1=R(5,25),m2=R(500,2000);var vf=m1*v1/(m1+m2);return multi("g12mom","A "+m1+" kg car moving at "+v1+" m/s hits a parked "+m2+" kg car and they stick together.",[["a) What is their speed just after the collision?",vf,"m/s"],["b) How much kinetic energy is lost?",0.5*m1*v1*v1-0.5*(m1+m2)*vf*vf,"J"]],"a) Momentum is conserved: "+m1+"×"+v1+" = ("+m1+" + "+m2+")v, so v = "+sig(vf)+" m/s. b) Ek before = "+sig(0.5*m1*v1*v1)+" J, after = "+sig(0.5*(m1+m2)*vf*vf)+" J, lost = "+sig(0.5*m1*v1*v1-0.5*(m1+m2)*vf*vf)+" J.");},
  function(){var M=R(2,6),m=P([0.01,0.02,0.05]),v=R(200,800);return num("g12mom","A "+M+" kg rifle fires a "+m+" kg bullet at "+v+" m/s. What is the recoil speed of the rifle?",m*v/M,"m/s","Total momentum stays 0: "+m+"×"+v+" = "+M+"×V, so V = "+sig(m*v/M)+" m/s.");},
  function(){return word("g12mom","In what kind of collision is kinetic energy conserved?",["elastic","elastic collision","an elastic collision","perfectly elastic"],"Elastic. In inelastic collisions some kinetic energy turns into heat, sound or deformation.");},
  function(){return tf("g12mom","Airbags reduce injury by making the stopping time longer, which lowers the force.",true,null,0,"True. Impulse FΔt = Δp is fixed, so a longer Δt means a smaller force.");}
 ]},
 g12fields:{g:12,n:"Gravitational and electric fields",f:[
  function(){var m1=R(50,100),m2=R(50,100),r=P([0.5,1,2]);var F=6.67e-11*m1*m2/(r*r);return num("g12fields","What is the gravitational force between a "+m1+" kg and a "+m2+" kg person standing "+r+" m apart? (G = 6.67 × 10⁻¹¹ N·m²/kg²)",F,"N","Fg = Gm₁m₂ ÷ r² = 6.67×10⁻¹¹ × "+m1+" × "+m2+" ÷ "+r+"² = "+sci(F)+" N.");},
  function(){var q1=R(1,9),q2=R(1,9),r=P([0.1,0.2,0.3,0.5]);var F=8.99e9*q1*1e-6*q2*1e-6/(r*r);return num("g12fields","Two charges of "+q1+" μC and "+q2+" μC are "+r+" m apart. What is the electric force between them? (k = 8.99 × 10⁹ N·m²/C²)",F,"N","F = kq₁q₂ ÷ r² = 8.99×10⁹ × "+q1+"×10⁻⁶ × "+q2+"×10⁻⁶ ÷ "+r+"² = "+sig(F)+" N.");},
  function(){var k=P([2,3,4]);return num("g12fields","If the distance between two charges is multiplied by "+k+", the force is divided by what number?",k*k,"","Force follows an inverse square law: (×"+k+")² = ×"+(k*k)+", so the force is divided by "+(k*k)+".");},
  function(){var F=P([0.002,0.005,0.01,0.02]),q=P([2,4,5,10]);return num("g12fields","A "+q+" μC charge feels a force of "+F+" N in an electric field. What is the field strength?",F/(q*1e-6),"N/C","ε = F ÷ q = "+F+" ÷ ("+q+"×10⁻⁶) = "+sig(F/(q*1e-6))+" N/C.");},
  function(){var h=P([400,1000,2000,6400]);var g=G*Math.pow(6371/(6371+h),2);return num("g12fields","What is the gravitational field strength "+h+" km above Earth's surface? (Earth's radius 6371 km, g = 9.8 N/kg at the surface)",g,"N/kg","g ∝ 1/r²: g = 9.8 × (6371 ÷ "+(6371+h)+")² = "+sig(g)+" N/kg.");},
  function(){return match("g12fields","Match each field with what causes it.",sh([["Gravitational field","mass"],["Electric field","charge"],["Magnetic field","moving charge (current)"]]),"Mass makes gravitational fields, charge makes electric fields, moving charges make magnetic fields.");},
  function(){return tf("g12fields","Electric field lines point away from positive charges and toward negative charges.",true,null,0,"True. Field lines show the direction a small positive test charge would be pushed.");}
 ]},
 g12modern:{g:12,n:"Light, quantum and relativity",f:[
  function(){var l=P([450,500,550,600,650,700]),L=P([1,1.5,2,2.5]),d=P([0.1,0.2,0.25,0.5]);var y=l*1e-9*L/(d*1e-3);return num("g12modern","In a double-slit experiment, light of "+l+" nm passes slits "+d+" mm apart onto a screen "+L+" m away. What is the spacing between bright fringes, in mm?",y*1000,"mm","Δy = λL ÷ d = "+l+"×10⁻⁹ × "+L+" ÷ "+d+"×10⁻³ = "+sig(y)+" m = "+sig(y*1000)+" mm.");},
  function(){var f=P([4,5,6,7.5,9]);var E=6.63e-34*f*1e14;return num("g12modern","What is the energy of a photon of frequency "+f+" × 10¹⁴ Hz? (h = 6.63 × 10⁻³⁴ J·s)",E,"J","E = hf = 6.63×10⁻³⁴ × "+f+"×10¹⁴ = "+sci(E)+" J.");},
  function(){var v=P([0.5,0.6,0.8,0.9,0.95,0.99]),t=R(1,20);var g=1/Math.sqrt(1-v*v);return num("g12modern","A spaceship travels at "+v+"c. A clock on board measures "+t+" years. How much time passes on Earth?",t*g,"years","γ = 1 ÷ √(1 − v²/c²) = 1 ÷ √(1 − "+v+"²) = "+sig(g)+". Earth time = γ × "+t+" = "+sig(t*g)+" years.");},
  function(){var m=P([0.001,0.002,0.005,0.01]);return num("g12modern","How much energy is released if "+m+" kg of mass is completely turned into energy? (c = 3.00 × 10⁸ m/s)",m*9e16,"J","E = mc² = "+m+" × (3.00×10⁸)² = "+sci(m*9e16)+" J.");},
  function(){return order("g12modern","Put these electromagnetic waves in order of increasing frequency.",["Radio waves","Microwaves","Visible light","X-rays"],"Radio < microwaves < infrared < visible < ultraviolet < X-rays < gamma rays.");},
  function(){return word("g12modern","What is the name of the effect where light shining on a metal knocks out electrons?",["photoelectric effect","photoelectric","the photoelectric effect"],"The photoelectric effect. Einstein explained it with photons, E = hf.");},
  function(){return tf("g12modern","Brighter light of the same colour gives each ejected photoelectron more energy.",false,["Brighter light gives more electrons, but each has the same energy; only higher frequency raises the energy.","Brighter light gives fewer electrons.","Colour has no effect on the photoelectric effect."],0,"False. Intensity changes the number of photons; the energy of each photon depends only on frequency.");}
 ]}
};
window.FNS_PT=U;
/* ---------- checking ---------- */
function normW(s){return String(s||"").toLowerCase().replace(/[^a-z0-9ω ]/g," ").replace(/\s+/g," ").trim();}
function lev(a,b){var m=a.length,n=b.length,d=[];for(var i=0;i<=m;i++){d[i]=[i];}for(var j=0;j<=n;j++)d[0][j]=j;for(i=1;i<=m;i++)for(j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n];}
function okWord(v,acc){var x=normW(v);if(!x)return false;return acc.some(function(a){a=normW(a);return x===a||(a.length>5&&lev(x,a)<=1)||(a.length>9&&lev(x,a)<=2);});}
function parseNum(s){s=String(s||"").trim().replace(/,/g,"").replace(/−/g,"-").replace(/\s/g,"");if(!s)return NaN;var m=s.match(/^(-?[\d.]+)(?:[x×*]10\^?(-?\d+)|e(-?\d+))?/i);if(!m)return NaN;var v=parseFloat(m[1]),e=m[2]||m[3];return e?v*Math.pow(10,+e):v;}
function okNum(v,a,tol,ab){var x=parseNum(v);if(isNaN(x))return false;if(nz(a))return Math.abs(x)<1e-9;return Math.abs(x-a)<=Math.max(Math.abs(a)*tol,ab||0)+1e-12;}
window.FNS_PT_CHECK={okWord:okWord,okNum:okNum,parseNum:parseNum};
})();
