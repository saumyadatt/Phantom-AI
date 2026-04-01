import { useState, useEffect } from 'react'
import './index.css'
import FloorMap from './components/FloorMap'
import TacticalPanel from './components/TacticalPanel'
import VoiceConsole from './components/VoiceConsole'
import AlertBanner from './components/AlertBanner'
import { generateBuildingState } from './data/buildingState'
import { tickSimulation } from './engine/sensorSimulator'

function App() {
  const [buildingState, setBuildingState] = useState(() => generateBuildingState())

  useEffect(() => {
    const interval = setInterval(() => {
      setBuildingState(prev => tickSimulation(prev))
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateRows: 'minmax(0, 1fr) 120px',
        gridTemplateColumns: 'minmax(0, 1fr) 370px',
        height: '100vh',
        gap: '12px',
        padding: '12px',
        boxSizing: 'border-box'
      }}
    >
      <FloorMap buildingState={buildingState} />
      <TacticalPanel buildingState={buildingState} />
      <VoiceConsole buildingState={buildingState} />
      <AlertBanner buildingState={buildingState} />
    </div>
  )
}

export default App