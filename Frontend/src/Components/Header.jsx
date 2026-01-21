import React from 'react'
import bodyimg from "../assets/body.jpg"
import "../css/Homepage.css"

const Header = () => {
  return (
    <div className='header'>
      <div className="left">
        <p className='edf'>Elite Edge Fitness</p>
        <h1>Let's Get Build !</h1>
        <h1>This is<span className='cc'>NearFit !</span></h1>
        <h3>Your Journey begins with Nearfit</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet doloremque magnam consectetur, voluptate ex repellat odit dolorum voluptatibus deleniti commodi ipsam accusamus ratione architecto iure? Unde tenetur sit nulla nihil.</p>
        <button className='btns'>Start your Journey</button>
        <button className='btnd'>Discover more</button>
      </div>

      <div className="right">
        <img src={bodyimg} alt="" />
      </div>
    </div>
  )
}

export default Header
