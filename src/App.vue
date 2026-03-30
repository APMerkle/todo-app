<script setup lang="ts">
import { useTodos } from './composables/useTodos'
import TodoInput from './components/TodoInput.vue'
import TodoList from './components/TodoList.vue'

const { filteredTodos, filter, remainingCount, addTodo, removeTodo, toggleTodo } = useTodos()
</script>

<template>
  <div class="app">
    <main class="card">
      <h1>Todo App</h1>
      <TodoInput @add="addTodo" />
      <TodoList
        :todos="filteredTodos"
        :filter="filter"
        :remaining-count="remainingCount"
        @toggle="toggleTodo"
        @remove="removeTodo"
        @update:filter="filter = $event"
      />
    </main>
  </div>
</template>

<style>
:root {
  --color-primary: #5c6bc0;
  --color-primary-hover: #3f51b5;
  --color-surface: #ffffff;
  --color-bg: #f0f2f5;
  --color-text: #1a1a2e;
  --color-muted: #9e9e9e;
  --color-border: #e0e0e0;
  --color-danger: #e53935;
  --color-danger-bg: #fdecea;
  --radius: 6px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Segoe UI', system-ui, sans-serif;
  background: var(--color-bg);
  color: var(--color-text);
  min-height: 100vh;
}

.app {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 4rem 1rem;
}

.card {
  background: var(--color-surface);
  border-radius: calc(var(--radius) * 2);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
  padding: 2rem;
  width: 100%;
  max-width: 480px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

h1 {
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--color-primary);
}
</style>
