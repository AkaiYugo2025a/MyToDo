////////////////////////////////////////////////////////
// EditForm
////////////////////////////////////////////////////////
import { useState } from 'react'

// 編集フォーム
const EditForm =
  ({ newTitle, setNewTitle, handleEditTodo, handleCloseEditForm }) =>
{

  return (
    <>
      <input
        type="text"
        placeholder="新しいタイトル"
        value={newTitle}
        onChange={(e) => setNewTitle(e.target.value)}
      />
      <button onClick={handleEditTodo}>編集を保存</button>
      <button onClick={handleCloseEditForm}>キャンセル</button>
    </>
  )
}

export default EditForm;
