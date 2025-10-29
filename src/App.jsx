import './App.css'
import Navbar from './components/Navbar'
import AddProperty from './components/AddProperty'
import Filter from './components/Filter'
import Card from './components/Card'
import { useState } from 'react'

function App() {
  const [filterProperties, setFilterProperties] = useState([])

  const handleFilter = (data) => {
    setFilterProperties(data)
  }

  return (
    <div className="w-full min-h-screen bg-gray-300 py-10 px-8">
      <Navbar />
      <Filter onFilter={handleFilter} />
      <Card data={filterProperties} />
      <AddProperty />
    </div>
  )
}

export default App
