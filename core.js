(function(root){
"use strict";
const check=(n,label,positive=false)=>{if(!Number.isFinite(n)||n<0||(positive&&n===0))throw Error(label+" must be "+(positive?"greater than zero.":"a non-negative number."));return n};
const round=n=>Number(n.toPrecision(8)).toString();
function calculate(type,v){
 let a,b,c;
 switch(type){
 case "dilution": a=check(v[0],"Stock concentration",true);b=check(v[1],"Target concentration",true);c=check(v[2],"Final volume",true);if(b>a)throw Error("Target concentration exceeds stock concentration.");return [`Stock volume: ${round(b*c/a)} mL`,`Diluent to final volume: ${round(c-b*c/a)} mL`].join("\n");
 case "stock":a=check(v[0],"Target concentration",true);b=check(v[1],"Final volume",true);return `Solute mass: ${round(a*b)} mg (${round(a*b/1000)} g)`;
 case "ee":a=check(v[0],"Total drug",true);b=check(v[1],"Free drug");if(b>a)throw Error("Free drug cannot exceed total drug.");return `Entrapment efficiency: ${round(100*(a-b)/a)}%`;
 case "yield":a=check(v[0],"Theoretical mass",true);b=check(v[1],"Recovered mass");return `Product recovery: ${round(100*b/a)}%`+(b>a?" (above 100%; check moisture, purity and weighing).":"");
 case "rcf":a=check(v[0],"Radius",true);b=check(v[1],"RPM",true);return `Relative centrifugal force: ${round(1.118e-5*a*b*b)} × g`;
 case "stats":if(v.length<2||v.some(n=>!Number.isFinite(n)))throw Error("Enter at least two finite measurements.");a=v.reduce((x,y)=>x+y,0)/v.length;b=Math.sqrt(v.reduce((x,y)=>x+(y-a)**2,0)/(v.length-1));return `n: ${v.length}\nMean: ${round(a)}\nSample SD: ${round(b)}`;
 default:throw Error("Unknown calculation.");
 }
}
const api={calculate};if(typeof module!=="undefined")module.exports=api;else root.Research=api;
})(globalThis);