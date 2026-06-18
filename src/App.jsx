import React from 'react'
import Navbar from './Navbar'
import UnderGroundTank from './UnderGroundTank'
import TankThermometer from './TankThermometer'
const App = () => {
  return (
    <div>
      <Navbar/>
      <UnderGroundTank/>
      <TankThermometer/>
    </div>
  )
}

export default App