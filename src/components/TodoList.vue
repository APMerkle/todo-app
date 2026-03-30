<script setup lang="ts">
import type { Todo, FilterType } from '../types/todo'
import TodoItem from './TodoItem.vue'

defineProps<{
  todos: Todo[]
  filter: FilterType
  remainingCount: number
}>()

const emit = defineEmits<{
  toggle: [id: number]
  remove: [id: number]
  'update:filter': [filter: FilterType]
}>()

const filters: FilterType[] = ['all', 'active', 'completed']
</script>

<template>
  <div class="todo-list">
    <nav class="filters">
      <button
        v-for="f in filters"
        :key="f"
        class="filter-btn"
        :class="{ active: filter === f }"
        @click="emit('update:filter', f)"
      >
        {{ f.charAt(0).toUpperCase() + f.slice(1) }}
      </button>
    </nav>

    <ul v-if="todos.length" role="list">
      <TodoItem
        v-for="todo in todos"
        :key="todo.id"
        :todo="todo"
        @toggle="emit('toggle', $event)"
        @remove="emit('remove', $event)"
      />
    </ul>

    <p v-else class="empty-state">No todos here!</p>

    <p class="remaining">{{ remainingCount }} item{{ remainingCount !== 1 ? 's' : '' }} left</p>
  </div>
</template>

<style scoped>
.todo-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.filters {
  display: flex;
  gap: 0.4rem;
  margin-bottom: 0.5rem;
}

.filter-btn {
  padding: 0.3rem 0.75rem;
  font-size: 0.875rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: none;
  color: var(--color-muted);
  cursor: pointer;
  transition: all 0.15s;
}

.filter-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.filter-btn.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #fff;
}

ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.empty-state {
  text-align: center;
  color: var(--color-muted);
  padding: 2rem 0;
  font-size: 0.95rem;
}

.remaining {
  font-size: 0.8rem;
  color: var(--color-muted);
  text-align: right;
  margin-top: 0.25rem;
}
</style>
