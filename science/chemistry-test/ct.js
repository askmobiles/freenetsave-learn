/* © freenetsave.com — chemistry test maker. Runs in the browser; nothing is saved or sent. */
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
var AM={H:1.01,C:12.01,N:14.01,O:16.00,Na:22.99,Mg:24.31,Al:26.98,S:32.07,Cl:35.45,K:39.10,Ca:40.08,Fe:55.85,Cu:63.55};
var CMP=[["water","H₂O",{H:2,O:1}],["carbon dioxide","CO₂",{C:1,O:2}],["sodium chloride","NaCl",{Na:1,Cl:1}],["glucose","C₆H₁₂O₆",{C:6,H:12,O:6}],["ammonia","NH₃",{N:1,H:3}],["methane","CH₄",{C:1,H:4}],["calcium carbonate","CaCO₃",{Ca:1,C:1,O:3}],["sulfuric acid","H₂SO₄",{H:2,S:1,O:4}],["magnesium oxide","MgO",{Mg:1,O:1}],["sodium hydroxide","NaOH",{Na:1,O:1,H:1}],["potassium chloride","KCl",{K:1,Cl:1}],["iron(III) oxide","Fe₂O₃",{Fe:2,O:3}],["copper(II) sulfate","CuSO₄",{Cu:1,S:1,O:4}],["ethanol","C₂H₅OH",{C:2,H:6,O:1}]];
function MM(f){var m=0;for(var k in f)m+=AM[k]*f[k];return m;}
var R8=8.314;
var U={
 g11matter:{g:11,n:"Matter, atoms and bonding",f:[
  function(){var e=P([["sodium",11,23],["carbon",6,12],["oxygen",8,16],["chlorine",17,35],["magnesium",12,24],["aluminium",13,27],["potassium",19,39],["calcium",20,40]]);return num("g11matter","An atom of "+e[0]+" has atomic number "+e[1]+" and mass number "+e[2]+". How many neutrons does it have?",e[2]-e[1],"","Neutrons = mass number − atomic number = "+e[2]+" − "+e[1]+" = "+(e[2]-e[1])+".",{tol:0});},
  function(){var e=P([["Na",1,"+1"],["Mg",2,"+2"],["Al",3,"+3"],["Cl",7,"−1"],["O",6,"−2"],["N",5,"−3"],["K",1,"+1"],["S",6,"−2"]]);return num("g11matter","An atom of "+e[0]+" has "+e[1]+" valence electrons. What is the charge on its usual ion? (for example +2 or −1)",+e[2].replace("−","-"),"",e[0]+" "+(e[1]<4?"loses "+e[1]:"gains "+(8-e[1]))+" electron(s) to get a full outer shell, so the ion is "+e[2]+".",{tol:0.001,show:e[2]});},
  function(){return word("g11matter","What kind of bond forms when electrons are transferred from a metal to a non-metal?",["ionic","ionic bond","an ionic bond"],"Metal + non-metal → electrons move from the metal to the non-metal → ionic bond.");},
  function(){return word("g11matter","What kind of bond forms when two non-metals share electrons?",["covalent","covalent bond","a covalent bond","molecular"],"Non-metals share electrons in a covalent bond.");},
  function(){return blank("g11matter","Going across a period from left to right, atomic radius generally ______.",["decreases","gets smaller","goes down"],"More protons pull the same shell closer, so atoms get smaller across a period.");},
  function(){return tf("g11matter","Electronegativity increases going down a group in the periodic table.",false,["It decreases down a group because the outer electrons are farther from the nucleus.","It stays the same in a group.","Only metals have electronegativity."],0,"False. Electronegativity decreases down a group and increases across a period. Fluorine is the highest.");},
  function(){var a=P([[1.7,"ionic"],[2.1,"ionic"],[0.9,"polar covalent"],[0.5,"polar covalent"],[0.2,"non-polar covalent"],[0.0,"non-polar covalent"]]);return word("g11matter","Two atoms have an electronegativity difference of "+a[0].toFixed(1)+". What type of bond do they form? (ionic, polar covalent or non-polar covalent)",[a[1]],"Rough guide: under 0.5 non-polar covalent, 0.5 to 1.7 polar covalent, over 1.7 ionic.");},
  function(){return match("g11matter","Match each family to the group.",[["Alkali metals","Group 1"],["Alkaline earth metals","Group 2"],["Halogens","Group 17"],["Noble gases","Group 18"]],"Group 1 alkali metals, Group 2 alkaline earth metals, Group 17 halogens, Group 18 noble gases.");},
  function(){return order("g11matter","Put these in order from smallest to largest atom.",["Fluorine (F)","Oxygen (O)","Nitrogen (N)","Lithium (Li)"],"Across period 2, atoms get smaller from left to right, so F < O < N < Li.");}
 ]},
 g11reactions:{g:11,n:"Chemical reactions",f:[
  function(){var r=P([["2H₂ + O₂ → 2H₂O","synthesis"],["2H₂O → 2H₂ + O₂","decomposition"],["Zn + 2HCl → ZnCl₂ + H₂","single displacement"],["AgNO₃ + NaCl → AgCl + NaNO₃","double displacement"],["CH₄ + 2O₂ → CO₂ + 2H₂O","combustion"],["HCl + NaOH → NaCl + H₂O","neutralization"]]);return word("g11reactions","What type of reaction is this? "+r[0]+sm2("synthesis, decomposition, single displacement, double displacement, combustion or neutralization"),[r[1],r[1]+" reaction"],"Look at the pattern: "+r[0]+" is a "+r[1]+" reaction.");},
  function(){var e=P([["_H₂ + O₂ → 2H₂O",2],["N₂ + _H₂ → 2NH₃",3],["2Na + Cl₂ → _NaCl",2],["CH₄ + _O₂ → CO₂ + 2H₂O",2],["2Al + 3Cl₂ → _AlCl₃",2],["C₃H₈ + 5O₂ → _CO₂ + 4H₂O",3],["2KClO₃ → 2KCl + _O₂",3]]);return num("g11reactions","Balance the equation. What number goes in the blank? "+e[0],e[1],"","Count each kind of atom on both sides and make them equal. The missing number is "+e[1]+".",{tol:0});},
  function(){return blank("g11reactions","In any chemical reaction, mass is neither created nor destroyed. This is the law of conservation of ______.",["mass","matter"],"The law of conservation of mass: total mass of reactants = total mass of products.");},
  function(){return word("g11reactions","A more reactive metal replaces a less reactive metal in a compound. What list do chemists use to predict this?",["activity series","the activity series","reactivity series"],"The activity series ranks metals from most to least reactive.");},
  function(){return tf("g11reactions","Copper metal will replace zinc in a solution of zinc sulfate.",false,["Copper is less reactive than zinc, so no reaction happens.","Copper is more reactive than zinc.","Metals never replace other metals."],0,"False. Zinc is higher on the activity series than copper, so copper cannot replace it.");},
  function(){return match("g11reactions","Match each product to the reaction.",[["Complete combustion of a hydrocarbon","CO₂ and H₂O"],["Acid + base","Salt and water"],["Active metal + acid","Salt and hydrogen gas"],["Metal + oxygen","Metal oxide"]],"Combustion → CO₂ + H₂O; acid + base → salt + water; metal + acid → salt + H₂; metal + O₂ → oxide.");},
  function(){return word("g11reactions","In a double displacement reaction, a solid that forms from two solutions is called a what?",["precipitate","a precipitate"],"The solid that forms is a precipitate.");}
 ]},
 g11quant:{g:11,n:"Quantities (moles)",f:[
  function(){var c=P(CMP),m=MM(c[2]);return num("g11quant","What is the molar mass of "+c[0]+", "+c[1]+"?",m,"g/mol","Add the atomic masses: "+Object.keys(c[2]).map(function(k){return c[2][k]+" × "+AM[k];}).join(" + ")+" = "+sig(m,4)+" g/mol.",{tol:0.01});},
  function(){var c=P(CMP),m=MM(c[2]),g=R(5,200);return num("g11quant","How many moles are in "+g+" g of "+c[0]+" ("+c[1]+", M = "+sig(m,4)+" g/mol)?",g/m,"mol","n = m ÷ M = "+g+" ÷ "+sig(m,4)+" = "+sig(g/m)+" mol.");},
  function(){var c=P(CMP),m=MM(c[2]),n=R(2,60)/10;return num("g11quant","What is the mass of "+n+" mol of "+c[0]+" ("+c[1]+", M = "+sig(m,4)+" g/mol)?",n*m,"g","m = n × M = "+n+" × "+sig(m,4)+" = "+sig(n*m)+" g.");},
  function(){var n=R(2,50)/10,N=n*6.02e23;return num("g11quant","How many molecules are in "+n+" mol of a substance? (Nₐ = 6.02 × 10²³)",N,"molecules","N = n × Nₐ = "+n+" × 6.02×10²³ = "+sci(N)+".");},
  function(){var c=P(CMP.filter(function(x){return Object.keys(x[2]).length>1;})),m=MM(c[2]),ks=Object.keys(c[2]),k=P(ks),p=AM[k]*c[2][k]/m*100;return num("g11quant","What is the percent by mass of "+k+" in "+c[0]+" ("+c[1]+")?",p,"%","% "+k+" = ("+c[2][k]+" × "+AM[k]+") ÷ "+sig(m,4)+" × 100 = "+sig(p)+"%.",{tol:0.01});},
  function(){var n=R(2,9),m=n*2;return num("g11quant","In 2H₂ + O₂ → 2H₂O, how many moles of water form from "+m+" mol of H₂ (with enough oxygen)?",m,"mol","The ratio of H₂ to H₂O is 2 : 2 = 1 : 1, so "+m+" mol H₂ makes "+m+" mol H₂O.",{tol:0});},
  function(){var g=R(10,60),n=g/2.02,w=n*18.02;return multi("g11quant",g+" g of hydrogen gas reacts completely with oxygen: 2H₂ + O₂ → 2H₂O.",[["a) How many moles of H₂ is that? (M = 2.02 g/mol)",n,"mol"],["b) How many moles of water form?",n,"mol"],["c) What mass of water forms? (M = 18.02 g/mol)",w,"g"]],"a) n = "+g+" ÷ 2.02 = "+sig(n)+" mol. b) H₂ : H₂O is 1 : 1, so "+sig(n)+" mol. c) m = "+sig(n)+" × 18.02 = "+sig(w)+" g.");},
  function(){return blank("g11quant","The number 6.02 × 10²³ is called ______'s number.",["avogadro","avogadros","avogadro's"],"Avogadro's number: the number of particles in one mole.");},
  function(){return word("g11quant","In a reaction, the reactant that runs out first and stops the reaction is called the what?",["limiting reactant","limiting reagent","the limiting reactant"],"The limiting reactant runs out first; the other is in excess.");}
 ]},
 g11solutions:{g:11,n:"Solutions, acids and bases",f:[
  function(){var n=R(1,40)/10,V=R(2,20)/10;return num("g11solutions","What is the concentration of a solution with "+n+" mol of solute in "+V+" L of solution?",n/V,"mol/L","c = n ÷ V = "+n+" ÷ "+V+" = "+sig(n/V)+" mol/L.");},
  function(){var c=R(5,30)/10,V=R(100,900);return num("g11solutions","How many moles of solute are in "+V+" mL of a "+c+" mol/L solution?",c*V/1000,"mol","n = c × V = "+c+" × "+(V/1000)+" L = "+sig(c*V/1000)+" mol.");},
  function(){var c1=R(2,12),V1=R(10,100),V2=V1*R(2,8);return num("g11solutions",V1+" mL of a "+c1+" mol/L solution is diluted to "+V2+" mL. What is the new concentration?",c1*V1/V2,"mol/L","c₁V₁ = c₂V₂, so c₂ = "+c1+" × "+V1+" ÷ "+V2+" = "+sig(c1*V1/V2)+" mol/L.");},
  function(){var p=R(1,13),h=Math.pow(10,-p);return num("g11solutions","A solution has [H⁺] = 1 × 10⁻"+p+" mol/L. What is its pH?",p,"","pH = −log[H⁺] = −log(10⁻"+p+") = "+p+".",{tol:0});},
  function(){var p=P([2,3,5,6,8,9,11,12]);return word("g11solutions","A solution has a pH of "+p+". Is it acidic, basic or neutral?",[p<7?"acidic":"basic",p<7?"acid":"base"],"pH below 7 is acidic, 7 is neutral, above 7 is basic.");},
  function(){return blank("g11solutions","An acid–base indicator that turns pink in a base and is colourless in an acid is ______.",["phenolphthalein"],"Phenolphthalein is colourless in acid and pink in base.");},
  function(){return tf("g11solutions","A pH of 3 is ten times more acidic than a pH of 4.",true,null,0,"True. Each pH unit is a factor of 10 in [H⁺].");},
  function(){var cb=R(1,5)/10,Vb=R(10,40),Va=R(10,30),ca=cb*Vb/Va;return num("g11solutions","In a titration, "+Vb+" mL of "+cb+" mol/L NaOH exactly neutralizes "+Va+" mL of HCl. What is the concentration of the HCl?",ca,"mol/L","NaOH and HCl react 1 : 1. n(NaOH) = "+cb+" × "+(Vb/1000)+" = "+sig(cb*Vb/1000)+" mol = n(HCl). c = n ÷ V = "+sig(ca)+" mol/L.");},
  function(){return match("g11solutions","Match each word to its meaning.",[["Solute","The substance that dissolves"],["Solvent","The substance that does the dissolving"],["Saturated","Holds the most solute it can"],["Dilute","Has a small amount of solute"]],"Solute dissolves in the solvent; saturated = full; dilute = little solute.");}
 ]},
 g11gases:{g:11,n:"Gases",f:[
  function(){var P1=R(80,200),V1=R(2,20),P2=R(90,400);return num("g11gases","A gas has a volume of "+V1+" L at "+P1+" kPa. What is its volume at "+P2+" kPa? (same temperature)",P1*V1/P2,"L","Boyle's law: P₁V₁ = P₂V₂, so V₂ = "+P1+" × "+V1+" ÷ "+P2+" = "+sig(P1*V1/P2)+" L.");},
  function(){var V1=R(2,20),T1=R(250,320),T2=R(260,450);return num("g11gases","A gas has a volume of "+V1+" L at "+T1+" K. What is its volume at "+T2+" K? (same pressure)",V1*T2/T1,"L","Charles's law: V₁/T₁ = V₂/T₂, so V₂ = "+V1+" × "+T2+" ÷ "+T1+" = "+sig(V1*T2/T1)+" L.");},
  function(){var c=R(-50,150);return num("g11gases","Change "+c+" °C to kelvin.",c+273,"K","K = °C + 273 = "+c+" + 273 = "+(c+273)+" K.",{tol:0.002});},
  function(){var n=R(1,40)/10,T=R(260,400),V=R(5,60);var Pk=n*R8*T/V;return num("g11gases","What is the pressure of "+n+" mol of gas in "+V+" L at "+T+" K? (R = 8.314 kPa·L/(mol·K))",Pk,"kPa","PV = nRT, so P = nRT ÷ V = "+n+" × 8.314 × "+T+" ÷ "+V+" = "+sig(Pk)+" kPa.");},
  function(){var n=R(5,50)/10;return num("g11gases","What volume does "+n+" mol of gas take up at STP? (1 mol = 22.4 L at STP)",n*22.4,"L","V = n × 22.4 = "+n+" × 22.4 = "+sig(n*22.4)+" L.");},
  function(){return blank("g11gases","At constant temperature, if the pressure of a gas doubles, its volume is ______.",["halved","cut in half","half","halves"],"Boyle's law: pressure and volume are inversely proportional.");},
  function(){return tf("g11gases","Gas laws must use temperatures in degrees Celsius.",false,["They must use kelvin, because 0 K is the true zero.","Fahrenheit is required.","Temperature does not matter for gases."],0,"False. Always change to kelvin (K = °C + 273).");},
  function(){return match("g11gases","Match each law to what it links.",[["Boyle's law","Pressure and volume"],["Charles's law","Volume and temperature"],["Gay-Lussac's law","Pressure and temperature"],["Ideal gas law","P, V, n and T together"]],"Boyle P–V, Charles V–T, Gay-Lussac P–T, ideal gas PV = nRT.");}
 ]},
 g12organic:{g:12,n:"Organic chemistry",f:[
  function(){var n=P([[1,"methane"],[2,"ethane"],[3,"propane"],[4,"butane"],[5,"pentane"],[6,"hexane"],[8,"octane"]]);return word("g12organic","What is the name of the straight-chain alkane with "+n[0]+" carbon atom"+(n[0]>1?"s":"")+"?",[n[1]],"Prefixes: meth 1, eth 2, prop 3, but 4, pent 5, hex 6, hept 7, oct 8. Alkanes end in -ane.");},
  function(){var n=R(1,10);return num("g12organic","How many hydrogen atoms are in an alkane with "+n+" carbon atoms? (CₙH₂ₙ₊₂)",2*n+2,"","Alkanes are CₙH₂ₙ₊₂: 2 × "+n+" + 2 = "+(2*n+2)+".",{tol:0});},
  function(){var g=P([["−OH","alcohol"],["−COOH","carboxylic acid"],["−CHO (at the end of a chain)","aldehyde"],["C=O in the middle of a chain","ketone"],["−COO− between two carbon groups","ester"],["−NH₂","amine"]]);return word("g12organic","Which family of organic compounds has the functional group "+g[0]+"?",[g[1],g[1]+"s"],"The "+g[0]+" group makes it an "+g[1]+".");},
  function(){return blank("g12organic","An alcohol reacts with a carboxylic acid to make an ______ and water.",["ester","an ester"],"Alcohol + carboxylic acid → ester + water (esterification).");},
  function(){return tf("g12organic","Alkenes contain at least one carbon–carbon double bond.",true,null,0,"True. Alkanes have single bonds, alkenes a double bond, alkynes a triple bond.");},
  function(){return match("g12organic","Match the name ending to the family.",[["-ane","Alkane"],["-ene","Alkene"],["-ol","Alcohol"],["-oic acid","Carboxylic acid"]],"-ane alkane, -ene alkene, -ol alcohol, -oic acid carboxylic acid.");},
  function(){return word("g12organic","Compounds with the same molecular formula but different structures are called what?",["isomers","structural isomers","isomer"],"Isomers have the same formula but different arrangements.");},
  function(){return word("g12organic","What type of reaction adds atoms across a double bond, for example H₂ + ethene → ethane?",["addition","addition reaction","hydrogenation"],"Atoms add across the double bond: an addition reaction.");}
 ]},
 g12structure:{g:12,n:"Structure and properties",f:[
  function(){var m=P([["CH₄","tetrahedral"],["NH₃","trigonal pyramidal"],["H₂O","bent"],["CO₂","linear"],["BF₃","trigonal planar"]]);return word("g12structure","Using VSEPR theory, what is the shape of "+m[0]+"?",[m[1]],m[0]+" is "+m[1]+".");},
  function(){var m=P([["CH₄",109.5],["H₂O",104.5],["CO₂",180],["BF₃",120],["NH₃",107]]);return num("g12structure","About what is the bond angle in "+m[0]+", in degrees?",m[1],"°","VSEPR: "+m[0]+" has a bond angle of about "+m[1]+"°.",{tol:0.03});},
  function(){var m=P([["H₂O","polar"],["CO₂","non-polar"],["CH₄","non-polar"],["NH₃","polar"],["HCl","polar"],["CCl₄","non-polar"]]);return word("g12structure","Is "+m[0]+" a polar or non-polar molecule?",[m[1],m[1].replace("-","")],m[0]+" is "+m[1]+". Symmetric shapes cancel the bond dipoles.");},
  function(){return word("g12structure","What is the strongest type of intermolecular force between water molecules?",["hydrogen bonding","hydrogen bond","hydrogen bonds"],"Water has O–H bonds, so it forms hydrogen bonds.");},
  function(){return order("g12structure","Put these forces in order from weakest to strongest.",["London dispersion","Dipole–dipole","Hydrogen bonding","Covalent bond"],"Dispersion < dipole–dipole < hydrogen bonding (between molecules) < covalent bonds (inside molecules).");},
  function(){return tf("g12structure","A substance with stronger intermolecular forces usually has a lower boiling point.",false,["Stronger forces need more energy to separate, so the boiling point is higher.","Forces do not affect boiling point.","Only mass affects boiling point."],0,"False. Stronger intermolecular forces → higher boiling point.");},
  function(){var e=P([[2,"s",2],[3,"p",6],[4,"d",10]]);return num("g12structure","What is the greatest number of electrons a "+e[1]+" sublevel can hold?",e[2],"electrons","s holds 2, p holds 6, d holds 10, f holds 14.",{tol:0});},
  function(){return match("g12structure","Match each solid to its example.",[["Ionic solid","Sodium chloride"],["Metallic solid","Copper"],["Covalent network solid","Diamond"],["Molecular solid","Ice"]],"NaCl ionic, Cu metallic, diamond network, ice molecular.");}
 ]},
 g12energy:{g:12,n:"Energy changes",f:[
  function(){var m=R(50,500),dT=R(2,40);var q=m*4.18*dT;return num("g12energy","How much heat is needed to warm "+m+" g of water by "+dT+" °C? (c = 4.18 J/(g·°C))",q,"J","q = mcΔT = "+m+" × 4.18 × "+dT+" = "+sig(q)+" J.");},
  function(){var m=R(100,400),T1=R(18,24),dT=R(3,15),n=R(5,50)/100;var dH=-(m*4.18*dT)/n/1000;return num("g12energy","In a calorimeter, "+n+" mol of a substance reacts and warms "+m+" g of water from "+T1+" °C to "+(T1+dT)+" °C. What is the molar enthalpy ΔH, in kJ/mol? (c = 4.18 J/(g·°C))",dH,"kJ/mol","q = mcΔT = "+m+" × 4.18 × "+dT+" = "+sig(m*4.18*dT)+" J. The water gained heat, so the reaction is exothermic: ΔH = −q ÷ n = "+sig(dH)+" kJ/mol.");},
  function(){var a=R(-400,-50),b=R(-300,200);return num("g12energy","Use Hess's law. Reaction 1 has ΔH = "+a+" kJ and reaction 2 has ΔH = "+b+" kJ. What is ΔH for reaction 1 + reaction 2?",a+b,"kJ","Add the equations, add their ΔH values: "+a+" + ("+b+") = "+(a+b)+" kJ.",{tol:0,abs:0.5});},
  function(){var a=R(-500,-50);return num("g12energy","A reaction has ΔH = "+a+" kJ. What is ΔH for the reverse reaction?",-a,"kJ","Reversing a reaction changes the sign of ΔH: "+(-a)+" kJ.",{tol:0});},
  function(){return word("g12energy","A reaction that releases heat to the surroundings is called what?",["exothermic","an exothermic reaction","exothermic reaction"],"Exothermic: heat goes out, ΔH is negative.");},
  function(){return tf("g12energy","An endothermic reaction has a negative ΔH.",false,["Endothermic reactions absorb heat, so ΔH is positive.","ΔH is always zero.","Endothermic reactions release heat."],0,"False. Endothermic means heat in, ΔH > 0.");},
  function(){var p=[[-394,"C(s) + O₂(g) → CO₂(g)"]];var Hp=-394*1+(-286)*2,Hr=-75;var dH=Hp-Hr;return num("g12energy","Use enthalpies of formation: CH₄ = −75 kJ/mol, CO₂ = −394 kJ/mol, H₂O(l) = −286 kJ/mol, O₂ = 0. What is ΔH for CH₄ + 2O₂ → CO₂ + 2H₂O(l)?",dH,"kJ","ΔH = Σ products − Σ reactants = (−394 + 2 × −286) − (−75) = "+dH+" kJ.",{tol:0.005});},
  function(){return blank("g12energy","The energy needed to start a reaction is called the ______ energy.",["activation"],"Activation energy is the energy hill reactants must get over.");}
 ]},
 g12equil:{g:12,n:"Rates and equilibrium",f:[
  function(){var a=R(1,9)/10,b=R(1,9)/10,c=R(1,9)/10;var K=c*c/(a*b);return num("g12equil","For H₂ + I₂ ⇌ 2HI, at equilibrium [H₂] = "+a+", [I₂] = "+b+" and [HI] = "+c+" mol/L. What is K?",K,"","K = [HI]² ÷ ([H₂][I₂]) = "+c+"² ÷ ("+a+" × "+b+") = "+sig(K)+".");},
  function(){var ch=P([["adding more reactant","right","toward the products"],["removing product","right","toward the products"],["adding more product","left","toward the reactants"],["increasing pressure for N₂ + 3H₂ ⇌ 2NH₃","right","toward fewer gas moles"]]);return word("g12equil","By Le Châtelier's principle, which way does the equilibrium shift after "+ch[0]+"? (left or right)",[ch[1],"to the "+ch[1]],"The system shifts to undo the change: "+ch[2]+", to the "+ch[1]+".");},
  function(){return match("g12equil","Match each change to its effect on reaction rate.",[["Higher temperature","Faster: more energetic collisions"],["Higher concentration","Faster: more collisions"],["Adding a catalyst","Faster: lower activation energy"],["Bigger pieces of solid","Slower: less surface area"]],"Rate goes up with temperature, concentration, catalyst and surface area.");},
  function(){return tf("g12equil","A catalyst changes the value of the equilibrium constant K.",false,["A catalyst speeds up both directions equally, so K does not change.","A catalyst always makes K bigger.","Catalysts stop reactions."],0,"False. A catalyst helps reach equilibrium faster but does not change K.");},
  function(){var K=P([0.001,0.02,50,3000]);return word("g12equil","A reaction has K = "+K+". At equilibrium, are there more products or more reactants?",[K>1?"products":"reactants","more "+(K>1?"products":"reactants")],"K > 1 favours products; K < 1 favours reactants.");},
  function(){var d=R(10,90),t=R(5,60);return num("g12equil","The concentration of a reactant drops by "+(d/100)+" mol/L in "+t+" s. What is the average rate of reaction?",d/100/t,"mol/(L·s)","rate = Δc ÷ Δt = "+(d/100)+" ÷ "+t+" = "+sig(d/100/t)+" mol/(L·s).");},
  function(){return blank("g12equil","At equilibrium, the forward and reverse reaction rates are ______.",["equal","the same"],"Dynamic equilibrium: both directions go on at equal rates.");}
 ]},
 g12electro:{g:12,n:"Electrochemistry",f:[
  function(){var s=P([["Na in NaCl","+1"],["O in H₂O","−2"],["S in H₂SO₄","+6"],["Mn in KMnO₄","+7"],["Cr in K₂Cr₂O₇","+6"],["N in NH₃","−3"],["Fe in Fe₂O₃","+3"],["C in CO₂","+4"]]);return num("g12electro","What is the oxidation number of "+s[0]+"? (for example +2 or −1)",+s[1].replace("−","-"),"","Use the rules: O is −2, H is +1, group 1 is +1, and the total adds to the overall charge. Answer "+s[1]+".",{tol:0.001,show:s[1]});},
  function(){return blank("g12electro","Oxidation is ______ of electrons.",["loss","losing"],"OIL RIG: Oxidation Is Loss, Reduction Is Gain.");},
  function(){return word("g12electro","In a galvanic (voltaic) cell, at which electrode does oxidation happen?",["anode","the anode"],"An Ox, Red Cat: oxidation at the anode, reduction at the cathode.");},
  function(){var a=P([[0.34,-0.76,"Cu²⁺/Cu","Zn²⁺/Zn"],[0.80,0.34,"Ag⁺/Ag","Cu²⁺/Cu"],[0.80,-0.76,"Ag⁺/Ag","Zn²⁺/Zn"],[0.34,-0.44,"Cu²⁺/Cu","Fe²⁺/Fe"]]);return num("g12electro","A cell uses "+a[2]+" (E° = "+a[0]+" V) and "+a[3]+" (E° = "+a[1]+" V). What is the cell voltage E°cell?",a[0]-a[1],"V","E°cell = E°cathode − E°anode = "+a[0]+" − ("+a[1]+") = "+sig(a[0]-a[1])+" V.",{tol:0.01});},
  function(){var I=R(1,10),t=R(5,60)*60,n=P([[1,"Ag⁺",107.87],[2,"Cu²⁺",63.55]]);var m=I*t/96500/n[0]*n[2];return num("g12electro","A current of "+I+" A runs for "+(t/60)+" minutes through a solution of "+n[1]+". What mass of metal is plated? (F = 96 500 C/mol, M = "+n[2]+" g/mol)",m,"g","q = It = "+I+" × "+t+" = "+(I*t)+" C. Moles of e⁻ = q ÷ F = "+sig(I*t/96500)+". Moles of metal = ÷ "+n[0]+" = "+sig(I*t/96500/n[0])+". Mass = × "+n[2]+" = "+sig(m)+" g.");},
  function(){return tf("g12electro","An electrolytic cell needs an outside source of electricity to make a non-spontaneous reaction happen.",true,null,0,"True. Galvanic cells make electricity; electrolytic cells use it.");},
  function(){return match("g12electro","Match each word to its meaning.",[["Oxidizing agent","Gets reduced"],["Reducing agent","Gets oxidized"],["Cathode","Where reduction happens"],["Salt bridge","Lets ions move between half-cells"]],"The oxidizing agent is reduced, the reducing agent is oxidized; reduction at the cathode; the salt bridge balances charge.");}
 ]}
};
function sm2(t){return " ("+t+")";}
window.FNS_PT=U;
/* ---------- checking ---------- */
function normW(s){return String(s||"").toLowerCase().replace(/[^a-z0-9ω ]/g," ").replace(/\s+/g," ").trim();}
function lev(a,b){var m=a.length,n=b.length,d=[];for(var i=0;i<=m;i++){d[i]=[i];}for(var j=0;j<=n;j++)d[0][j]=j;for(i=1;i<=m;i++)for(j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n];}
function okWord(v,acc){var x=normW(v);if(!x)return false;return acc.some(function(a){a=normW(a);return x===a||(a.length>5&&lev(x,a)<=1)||(a.length>9&&lev(x,a)<=2);});}
function parseNum(s){s=String(s||"").trim().replace(/,/g,"").replace(/−/g,"-").replace(/\s/g,"").replace(/^\+/,"");if(!s)return NaN;var m=s.match(/^(-?[\d.]+)(?:[x×*]10\^?(-?\d+)|e(-?\d+))?/i);if(!m)return NaN;var v=parseFloat(m[1]),e=m[2]||m[3];return e?v*Math.pow(10,+e):v;}
function okNum(v,a,tol,ab){var x=parseNum(v);if(isNaN(x))return false;if(nz(a))return Math.abs(x)<1e-9;return Math.abs(x-a)<=Math.max(Math.abs(a)*tol,ab||0)+1e-12;}
window.FNS_PT_CHECK={okWord:okWord,okNum:okNum,parseNum:parseNum};
})();
