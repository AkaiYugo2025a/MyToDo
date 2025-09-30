////////////////////////////////////////////////////////
// 定数
////////////////////////////////////////////////////////

// タスクの状態
export const STATUS = {
  NOT_STARTED: "notStarted",
  IN_PROGRESS: "inProgress",
  DONE: "done",
}

// フィルター種別
export const FILTER = {
  ALL: "all",
  NOT_STARTED: STATUS.NOT_STARTED,
  IN_PROGRESS: STATUS.IN_PROGRESS,
  DONE: STATUS.DONE,
}
