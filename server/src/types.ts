export interface Task {
  id: number;
  username: string;
  email: string;
  text: string;
  completed: number;
  editedByAdmin: number;
  createdAt: string;
}
