////////////////////////////////////////////////////////
// InputForm
////////////////////////////////////////////////////////
import { useState, useRef } from 'react'
import { STATUS } from "../constants"

const InputForm = ({todos, setTodos}) =>
{
  const [todoTitle, setTodoTitle] = useState("")

  // ユニークID
  const nextId = useRef(todos.length +1)

  const handleAddTodo = () => {

    if (!todoTitle.trim()) return

    setTodos([
      ...todos,
      { id: nextId.current++, title: todoTitle.trim(), status: STATUS.NOT_STARTED },
    ])
    setTodoTitle("")
  }

  return (
    <>
      <input
        type="text"
        placeholder="タイトルを入力"
        value={todoTitle}
        onChange={(e) => setTodoTitle(e.target.value)}
      />
      <button onClick={handleAddTodo}>作成</button>
    </>
  )
}

export default InputForm;
