export interface ITodo {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
}


export const allTodos: ITodo[] = [
  {
    id: 1,
    title: "Basic task",
    description: "you need to completed your basic tasks",
    isCompleted:false
  },
  {
      id:2,
      title: "Medium task",
      description: "you need to completed your medium  tasks",
      isCompleted:false
  },
  {
      id: 3,
      title: "Large task",
      description: "you need to completed your large tasks",
      isCompleted:false
  },
  {
      id: 4,
      title: "More larger task",
      description: "you need to completed your more larger tasks",
      isCompleted:false
    }
]
