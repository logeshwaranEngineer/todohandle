export class Todo {
  id: string;
  title: string;
  description?: string | null;
  completed: boolean;
  createdAt: string;

  constructor(partial: Partial<Todo>) {
    Object.assign(this, partial);
  }
}
