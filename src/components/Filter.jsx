import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Filter = ({ onFilter }) => {
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    const filterData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/")
        const data = res.data

        const filteringData =
          filter === "all"
            ? data
            : data.filter(item => item.type.toLowerCase() === filter.toLowerCase())

        onFilter(filteringData)
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }

    filterData()
  }, [filter])

  return (
    <div className="my-4">
      <select
        onChange={(e) => setFilter(e.target.value)}
        className="p-2 rounded border border-gray-400"
      >
        <option value="all">All</option>
        <option value="plot">Plot</option>
        <option value="shed">Shed</option>
        <option value="retailstore">Retail Store</option>
      </select>
    </div>
  )
}

export default Filter
