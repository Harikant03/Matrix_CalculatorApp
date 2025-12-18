import React, { useState } from 'react'
import "./MatrixCalculator.css"

export default function MatrixCalculator() {
    const [rows,setRows]=useState(0);
    const [cols, setCols]=useState(0);
    const [show, setShow]=useState(false);
    const [addMatrix, setAddMatrix]=useState(false);
    const renderTable=(type)=>(
        <table border="1" style={{margin:"10px"}}>
            <tbody>
                {Array.from({length:rows}).map((_, i)=>(
                    <tr key={i}>
                        {Array.from({length:cols}).map((_,j)=>{
                          const r=i+1
                          const c=j+1  
                          let value=0
                          if(type==="add") value=r+c 
                          if(type==="mul") value=r*c 
                          if(type==="final") value=(r+c)+(r*c) 
                            return <td key={j} style={{padding:"8px"}}>
                                {value}
                            </td>
                        })}
                    </tr>
                ))}
            </tbody>

        </table>
    )

  return (
    <div style={{padding:"20px"}}>
        <h1>MatrixCalculator</h1>
        <input type="number" 
        placeholder='Rows'
        onChange={(e)=>setRows(Number(e.target.value))}/>
        <input type="number" 
        placeholder='columns'
        onChange={(e)=>setCols(Number(e.target.value))}
        style={{marginLeft:"10px"}}/>
        <br/> <br/>
        <button onClick={()=>{setShow(true); setAddMatrix(false)}}>
            Generate
        </button>
        {show && (
            <div>
                <div style={{display:"flex"}}>
                    {renderTable("add")}
                    {renderTable("mul")}
                </div>
                <button onClick={()=>setAddMatrix(true)}>Add Matrix</button>
            </div>
        )}
        {addMatrix &&(
            <div>
                <h2>Final Matrix</h2>
                {renderTable("final")}
            </div>
        )}

    </div>
  )
}
