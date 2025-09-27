import { useState, useEffect } from 'react'
import './App.css'
import './InputForm.jsx'
import './EditForm.jsx'
import './Filter.jsx'

function App() {

  // 初期 ToDo
  const [todos, setTodos] = useState(
    [
      {
      id: 1,
      status: "notStarted",
      title: "りんご"
      },
      {
      id: 2,
      status: "inProgress",
      title: "バナナ"
      },
      {
      id: 3,
      status: "done",
      title: "パイナップル"
      },
    ]
  )

  const [todoTitle, setTodoTitle] = useState("")
  const [todoId, setTodoId] = useState(todos.length +1)

  // Title
  const handleSetTodoTitle = (e) => {
    setTodoTitle(e.target.value)
  }

  const resetTodoTitle = () => {
    setTodoTitle("")
  }

  // ToDo
  const handleAddTodo = () => {

  //  if (!todoTitle.trim()) return // 入力欄空白ならスキップ

    setTodos([...todos, { id: Date.now(), title: todoTitle.trim() , status: 'notStarted'}])
    setTodoId(todoId + 1)
    resetTodoTitle()
  }

  const handleDeleteTodo = (targetTodo) => {
    setTodos(todos.filter((todo) => todo.id !== targetTodo.id))
  }

  // Editable
  const [isEditable, setIsEditable] = useState(false)
  const [editId, setEditId] = useState(null)
  const [newTitle, setNewTitle] = useState("")

  const handleSetNewTitle = (e) => {
    setNewTitle(e.target.value);
  }

  const handleOpenEditForm = ({id, title}) => {
    setIsEditable(true)
    setEditId(id)
    setNewTitle(title)
  }

  const handleCloseEditForm = () => {
    setIsEditable(false)
    setEditId()
  }

  // 編集フォームへの値のコピー
  const handleEditTodo = () => {

    setTodos([...todos].map((todo) =>
        todo.id === editId ? { ...todo, title: newTitle } : todo )
    )
    setNewTitle("")
    handleCloseEditForm()
    setEditId()
  }

  //
  const [filteredTodos, setFilteredTodos] = useState([]);
  const [filter, setFilter] = useState("notStarted");

  const handleStatusChange = ({ id }, e) => {
    const newTodos = todos.map( (todo) => ({ ...todo }));
    setTodos(
      newTodos.map((todo) =>
        todo.id === id ? { ...todo, status: e.target.value } : todo
      )
    )
  }

  useEffect(() => {

    switch (filter) {
      case "notStarted":
        setFilteredTodos(
          todos.filter((todo) => todo.status === "notStarted")
        );
        break;
      case "inProgress":
        setFilteredTodos(
          todos.filter((todo) => todo.status === "inProgress")
        );
        break;
      case "done":
        setFilteredTodos(todos.filter((todo) => todo.status === "done"));
        break;
      default:
        setFilteredTodos(todos);
    }

  }, [filter, todos]);

  return (
    <>
      {
        !isEditable ? (
          <div>
            <input
              type="text"
              label="新しいタイトル"
              value={newTitle}
              onChange={handleSetNewTitle}
            />
            <button onClick={handleAddTodo}>作成</button>
          </div>
        ):(
          <div>
            <input
              type="text"
              label="タイトル"
              value={todoTitle}
              onChange={handleSetTodoTitle}
            />
            <button onClick={handleEditTodo}>編集を保存</button>
            <button onClick={handleCloseEditForm}>キャンセル</button>
          </div>
        )
      }

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>{todo.title}</span>
            <select
              value={todo.status}
              onChange={(e) => handleStatusChange(todo, e)}
            >
              <option value='notStarted'>未着手</option>
              <option value='inProgress'>作業中</option>
              <option value='done'>完了</option>
            </select>
            <button onClick={handleOpenEditForm(todo)}>編集</button>
            <button onClick={handleDeleteTodo(todo)}>削除</button>
          </li>
        ))}
      </ul>

    </>
  )
}

export default App
