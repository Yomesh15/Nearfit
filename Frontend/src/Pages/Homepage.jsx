import React from 'react'
import Navbar from '../Components/Navbar'
import Header from '../Components/Header'
import Workout from '../Components/Workout'
import Gallery from '../Components/Gallery'
import Contact from '../Components/Contact'
import BMI from '../Components/BMI'

const Homepage = () => {
  return (
    <>
        <Header/>
        <Workout/>
        <Gallery/>
        <Contact/>
        <BMI/>
    </>
  )
}


export default Homepage
