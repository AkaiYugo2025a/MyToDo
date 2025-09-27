////////////////////////////////////////////////////////
// App
////////////////////////////////////////////////////////

import { useState, useEffect } from 'react'
import './App.css'
import InputForm from './InputForm'
import EditForm from './EditForm'
import Filter from './Filter'

function App() {

  // ToDo 初期設定
  const [todos, setTodos] = useState([
    { id: 1, status: "notStarted", title: "りんご" },
    { id: 2, status: "inProgress", title: "バナナ" },
    { id: 3, status: "done", title: "パイナップル" },
  ])

  // 入力フォーム用
  const [todoTitle, setTodoTitle] = useState("")

  const handleAddTodo = () => {
      if (!todoTitle.trim()) return
      setTodos([
        ...todos,
        { id: Date.now(), title: todoTitle.trim(), status: "notStarted" },
      ])
      setTodoTitle("")
  }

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
  const [filter, setFilter] = useState("all")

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
      case "notStarted":
        setFilteredTodos(todos.filter((todo) => todo.status === "notStarted"))
        break
      case "inProgress":
        setFilteredTodos(todos.filter((todo) => todo.status === "inProgress"))
        break
      case "done":
        setFilteredTodos(todos.filter((todo) => todo.status === "done"))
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
            todoTitle={todoTitle}
            setTodoTitle={setTodoTitle}
            handleAddTodo={handleAddTodo}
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
              <option value="notStarted">未着手</option>
              <option value="inProgress">作業中</option>
              <option value="done">完了</option>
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
