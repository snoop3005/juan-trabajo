import React, { useState } from "react";

export default function App(){
  const [data,setData]=useState([]);
  const [cliente,setCliente]=useState("");
  const [monto,setMonto]=useState("");
  const [franco,setFranco]=useState("");

  function add(){
    const ganancia = (Number(monto)||0)-(Number(franco)||0);
    setData([{cliente,monto,franco,ganancia},...data]);
    setCliente("");setMonto("");setFranco("");
  }

  function exportCSV(){
    let csv="Cliente,Monto,Pagado Franco,Ganancia\n";
    data.forEach(d=>{
      csv+=`${d.cliente},${d.monto},${d.franco},${d.ganancia}\n`;
    });
    const blob=new Blob([csv]);
    const a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download="trabajos.csv";
    a.click();
  }

  return(
    <div style={{padding:20,fontFamily:"Arial"}}>
      <h1>App Trabajos</h1>

      <input placeholder="Cliente" value={cliente} onChange={e=>setCliente(e.target.value)}/>
      <input placeholder="Monto" value={monto} onChange={e=>setMonto(e.target.value)}/>
      <input placeholder="Pagado a Franco" value={franco} onChange={e=>setFranco(e.target.value)}/>
      <button onClick={add}>Agregar</button>

      <button onClick={exportCSV}>Exportar Excel</button>

      {data.map((d,i)=>(
        <div key={i}>
          {d.cliente} - ${d.monto} - Ganancia: ${d.ganancia}
        </div>
      ))}
    </div>
  )
}
