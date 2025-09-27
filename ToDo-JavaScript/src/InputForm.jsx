////////////////////////////////////////////////////////
// InputForm
////////////////////////////////////////////////////////

const InputForm = ({ todoTitle, setTodoTitle, handleAddTodo }) =>
{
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
