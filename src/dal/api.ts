// api-TaskDetails=======================
export type TaskDetailsData = {
  id: string
  attributes: TaskDetailsDto
}
export type TaskDetailsDto = {
  boardTitle: string
  description: string | null
  title: string
}
type GetTaskOutput = {
  data: TaskDetailsData
}

export const getTask = (boardId: string, taskId: string) => {
  const promise: Promise<GetTaskOutput> = fetch(`https://trelly.it-incubator.app/api/1.0/boards/${boardId}/tasks/${taskId}`, {
    headers: {'api-key': '6dc76af8-be8a-4834-8323-775a85a8f764',}
  })
    .then((res) => res.json())
  return promise
}
//=======================================

// api-TasksList and TaskItem=============
export type TaskItemApiData = {
  id: string
  type: string
  attributes: TaskListItemDto
}
export type TaskListItemDto = {
  id: string
  boardId: string
  status: boolean | undefined
  priority: number
  title: string
  addedAt: string
}

type GlobalTaskListResponse = {
  data: TaskItemApiData[]
}

export const getTasks = () => {
  const promise: Promise<GlobalTaskListResponse> = fetch('https://trelly.it-incubator.app/api/1.0/boards/tasks', {
    headers: {
      'api-key': '9fcf0d75-36d0-4680-b175-91549b20920a',
    }
  })
    .then((resp) => resp.json())
  return promise
}
//=======================================