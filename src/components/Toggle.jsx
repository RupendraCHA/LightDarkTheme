import React from 'react'
import "./Toggle.css"

const Toggle = ({handleToggleChange, isChecked}) => {
  return (
    <div className='toggle-container'>
        <input
        type='checkbox'
        id='check'
        className='toggle'
        onChange={handleToggleChange}
        checked={isChecked}
        />
        <label htmlFor='check' style={{
            color: isChecked ? "white" : "black",
            cursor: "pointer"
        }}>{isChecked ? "Light Mode" : "Dark Mode"}</label>
    </div>
  )
}

export default Toggle