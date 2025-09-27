////////////////////////////////////////////////////////
// Filter
////////////////////////////////////////////////////////

const filterOptions = [
  { value: 'all', label: 'すべて' },
  { value: 'notStarted', label: '未着手' },
  { value: 'inProgress', label: '作業中' },
  { value: 'done', label: '完了' },
]

const Filter = ({ filter, setFilter }) => {

  return (
    <>
      <button
        onClick={() => setFilter("all")}
        style={{ fontWeight: filter === "all" ? "bold" : "normal" }}
      >
        すべて
      </button>
      <button
        onClick={() => setFilter("notStarted")}
        style={{ fontWeight: filter === "notStarted" ? "bold" : "normal" }}
      >
        未着手
      </button>
      <button
        onClick={() => setFilter("inProgress")}
        style={{ fontWeight: filter === "inProgress" ? "bold" : "normal" }}
      >
        作業中
      </button>
      <button
        onClick={() => setFilter("done")}
        style={{ fontWeight: filter === "done" ? "bold" : "normal" }}
      >
        完了
      </button>
    </>
  )
}

export default Filter;
