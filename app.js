const $=id=>document.getElementById(id);
const settings={
 dilution:{f:["Stock concentration (mg/mL)","Target concentration (mg/mL)","Final volume (mL)"],note:"V₁ = C₂V₂/C₁. Use matching concentration units; prepare to final volume. Calculated diluent volume assumes additive volumes."},
 stock:{f:["Target concentration (mg/mL)","Final volume (mL)"],note:"Mass (mg) = concentration (mg/mL) × volume (mL). Assumes pure solute; prepare to final volume."},
 ee:{f:["Total drug (mg)","Free (unentrapped) drug (mg)"],note:"EE (%) = (total drug − free drug)/total drug × 100. Both values must be comparable measurements."},
 yield:{f:["Theoretical recoverable mass (g)","Recovered product mass (g)"],note:"Recovery (%) = recovered mass/theoretical mass × 100. Interpret against your defined mass basis."},
 rcf:{f:["Rotor radius (cm)","Rotation speed (rpm)"],note:"RCF = 1.118 × 10⁻⁵ × radius (cm) × rpm². Verify applicable rotor radius and rated speed."},
 stats:{f:["Measurements (comma-separated)"],note:"Mean = sum/n; sample SD = √[Σ(x − mean)²/(n − 1)]. Enter values in the same unit. This is not PDI."}
};let log=[];

function setup(){const s=settings[$("type").value];$("fields").replaceChildren();s.f.forEach((t,i)=>{const div=document.createElement("div"),label=document.createElement("label"),inpt=document.createElement("input");label.htmlFor="f"+i;label.textContent=t;inpt.id="f"+i;inpt.required=true;inpt.type=$("type").value==="stats"?"text":"number";inpt.step="any";if(inpt.type==="number")inpt.min="0";div.append(label,inpt);$("fields").append(div)});$("formula").textContent=s.note;$("result").textContent="";$("result").classList.remove("error")}

function showLog(){$("log").replaceChildren();log.forEach(row=>{const tr=document.createElement("tr");row.forEach(v=>{const td=document.createElement("td");td.textContent=v;tr.append(td)});$("log").append(tr)})}

$("type").addEventListener("change",setup);$("reset").onclick=setup;

$("calc").onsubmit=e=>{e.preventDefault();const k=$("type").value,s=settings[k],inputs=s.f.map((_,i)=>$("f"+i).value);try{const vals=k==="stats"?inputs[0].split(",").map(x=>x.trim()===""?NaN:Number(x)):inputs.map(x=>x.trim()===""?NaN:Number(x));const r=Research.calculate(k,vals);$("result").classList.remove("error");$("result").textContent=r;log.push([$("type").selectedOptions[0].text,s.f.map((x,i)=>x+": "+inputs[i]).join("; "),r]);showLog()}catch(err){$("result").textContent=err.message;$("result").classList.add("error")}};

$("clear").onclick=()=>{log=[];showLog()};

$("export").onclick=()=>{
 const csv=[["Calculation","Inputs","Result"],...log]
 .map(r=>r.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(","))
 .join("\n");

 const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob(["\uFEFF",csv],{type:"text/csv;charset=utf-8"}));
 a.download="research-calculations.csv";
 a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};

setup();
