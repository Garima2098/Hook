import React, { useMemo } from 'react';
import Prime from '../utilis.js/Prime';
import { useState } from 'react';
const MemoHook = () => {
    const [number, setNumber] = useState(1);    
    const[theme, setTheme] = useState('light');
    
    //BEFORE:::::Heavy Calculation without the memoization
    //The function will be called on every render so, specifically when we change the theme, 
    // it will take time to render-> lag in UI as due to heavy calculation.
    //To resolve this we use useMemo Hook.
    
    //const getPrime = Prime(number);

    //AFTER ::::: Heavy Calculation with the memoization-> The UI won't lag even if we do heavy calculation.
    
    const getPrime=useMemo(() => Prime(number), [number]);
  
    console.log("rendering...") 


  return <div style={{height:"20rem",width:"20rem",border:"1px solid black",backgroundColor:theme === 'light' ? 'white' : 'grey'    }}>
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>Change Theme</button>
    <input
    value={number}
    onChange={e => setNumber(Number(e.target.value))}
    />
    <br/>
    Prime No is:{getPrime}

  </div>
}   
export default MemoHook;    
