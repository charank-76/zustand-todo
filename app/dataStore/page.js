import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const todoStore = create(
  persist(
    (set) => ({
      todos: [],
      addTodo: (todo) =>
        set((state) => ({
          todos: [...state.todos, todo],
        })),
      updateTodo: (name, newStatus) =>
        set((state) => ({
          todos: state.todos.map((todo) => {
            if (todo.name === name) {
              return { ...todo, status: newStatus };
            } else {
              return todo;
            }
          }),
        })),
    }),
    {
      name: "todo-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default todoStore;