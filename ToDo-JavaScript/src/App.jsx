////////////////////////////////////////////////////////
// App
////////////////////////////////////////////////////////

import { useState, useEffect } from 'react'
import './App.css'
import { STATUS, FILTER } from "./constants"
import InputForm from './components/InputForm'
import EditForm from './components/EditForm'
import Filter from './components/Filter'

function App() {

  // ToDo 初期設定
  const [todos, setTodos] = useState([
    { id: 1, status: STATUS.NOT_STARTED, title: "りんご" },
    { id: 2, status: STATUS.IN_PROGRESS, title: "バナナ" },
    { id: 3, status: STATUS.DONE, title: "パイナップル" },
  ])

  const [newTitle, setNewTitle] = useState("")

  // 編集キャンセル
  const handleCloseEditForm = () => {
    setIsEditable(false)
    setEditId(null)
    setNewTitle("")
  }

  // 編集保存
  const handleEditTodo = () => {
    if (!newTitle.trim()) return
    setTodos(
      todos.map((todo) =>
        todo.id === editId ? { ...todo, title: newTitle.trim() } : todo
      )
    )
    handleCloseEditForm()
  }

  // 編集モード用
  const [isEditable, setIsEditable] = useState(false)
  const [editId, setEditId] = useState(null)

  // フィルタリング
 const [filteredTodos, setFilteredTodos] = useState([])
 const [filter, setFilter] = useState(FILTER.ALL)

  // ToDo 削除
  const handleDeleteTodo = (targetTodo) => {
    setTodos(todos.filter((todo) => todo.id !== targetTodo.id))
  }

  // 編集開始
  const handleOpenEditForm = ({ id, title }) => {
    setIsEditable(true)
    setEditId(id)
    setNewTitle(title)
  }

  // ステータス変更
  const handleStatusChange = ({ id }, e) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, status: e.target.value } : todo
      )
    )
  }

  // フィルタリング処理
  useEffect(() => {
    switch (filter) {
      case FILTER.NOT_STARTED:
        setFilteredTodos(todos.filter((todo) => todo.status === STATUS.NOT_STARTED))
        break
      case FILTER.IN_PROGRESS:
        setFilteredTodos(todos.filter((todo) => todo.status === STATUS.IN_PROGRESS))
        break
      case FILTER.DONE:
        setFilteredTodos(todos.filter((todo) => todo.status === STATUS.DONE))
        break
      default:
        setFilteredTodos(todos)
    }
  }, [filter, todos])


  return (

    <div className="App">

      {/* 入力・編集フォーム */}
      {!isEditable ? (
        <InputForm
            todos={todos}
            setTodos={setTodos}
        />
      ) : (
        <EditForm
          newTitle={newTitle}
          setNewTitle={setNewTitle}
          handleEditTodo={handleEditTodo}
          handleCloseEditForm={handleCloseEditForm}
        />
      )}

      {/* フィルタ */}
      <br/><Filter filter={filter} setFilter={setFilter} />

      {/* ToDo リスト */}
      <ul>
        {filteredTodos.map((todo) => (
          <li key={todo.id}>
            <span>{todo.title}</span>
            <select
              value={todo.status}
              onChange={(e) => handleStatusChange(todo, e)}
            >
              <option value={STATUS.NOT_STARTED}>未着手</option>
              <option value={STATUS.IN_PROGRESS}>作業中</option>
              <option value={STATUS.DONE}>完了</option>
            </select>
            <button onClick={() => handleOpenEditForm(todo)}>編集</button>
            <button onClick={() => handleDeleteTodo(todo)}>削除</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
