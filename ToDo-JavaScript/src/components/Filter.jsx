////////////////////////////////////////////////////////
// Filter
////////////////////////////////////////////////////////
import { useState, useEffect } from 'react'
import { FILTER } from "../constants"

const Filter = ({ filter, setFilter }) => {

  return (
    <>
      <button
        onClick={() => setFilter(FILTER.ALL)}
        style={{ fontWeight: filter === FILTER.ALL ? "bold" : "normal" }}
      >
        すべて
      </button>
      <button
        onClick={() => setFilter(FILTER.NOT_STARTED)}
        style={{ fontWeight: filter === FILTER.NOT_STARTED ? "bold" : "normal" }}
      >
        未着手
      </button>
      <button
        onClick={() => setFilter(FILTER.IN_PROGRESS)}
        style={{ fontWeight: filter === FILTER.IN_PROGRESS ? "bold" : "normal" }}
      >
        作業中
      </button>
      <button
        onClick={() => setFilter(FILTER.DONE)}
        style={{ fontWeight: filter === FILTER.DONE ? "bold" : "normal" }}
      >
        完了
      </button>
    </>
  )
}

export default Filter;
