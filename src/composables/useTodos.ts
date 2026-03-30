import type { FilterType, Todo } from "../types/todo";

export function useTodos() {
  // TODO: Implement state for todos and filter

  // TODO: Implement computed properties for filtered todos and remaining count

  // TODO: Implement methods for adding, removing, and toggling todos
  function addTodo(text: string) {}

  function removeTodo(id: number) {}

  function toggleTodo(id: number) {}

  return {
    todos: [],
    filter: "all" as FilterType,
    filteredTodos: [],
    remainingCount: 0,
    addTodo,
    removeTodo,
    toggleTodo,
  };
}
