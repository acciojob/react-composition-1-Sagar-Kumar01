
import React from "react";
import './../styles/App.css';
import Tabs from "./Tabs";

const App = () => {
  let arr = [{title:"Tab",content:1},{title:"Tab",content:2},{title:"Tab",content:3}];
  return (
    <div>
        {/* Do not remove the main div */}
        <Tabs tabs={arr}/>
    </div>
  )
}

export default App
