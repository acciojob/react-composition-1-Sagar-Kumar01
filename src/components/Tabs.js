import React, { useState } from 'react'

function Tabs({tabs}) {
    let [id,setId] = useState(0);
  return (
    <div>
      <ul>
        {tabs.map((val)=>{
            return <li key={val.content} onClick={()=>setId(val.content)} value={val.content}>{val.title} {val.content}</li>
            })}
      </ul>
      <p>This is the content for Tab {id}.</p>
    </div>
  )
}

export default Tabs
