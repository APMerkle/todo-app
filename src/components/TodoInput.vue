<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  add: [text: string]
}>()

const inputText = ref('')

function handleSubmit() {
  emit('add', inputText.value)
  inputText.value = ''
}
</script>

<template>
  <form class="todo-input" @submit.prevent="handleSubmit">
    <input
      v-model="inputText"
      type="text"
      placeholder="What needs to be done?"
      aria-label="New todo"
    />
    <button type="submit">Add</button>
  </form>
</template>

<style scoped>
.todo-input {
  display: flex;
  gap: 0.5rem;
}

.todo-input input {
  flex: 1;
  padding: 0.6rem 0.75rem;
  font-size: 1rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
  color: var(--color-text);
  outline: none;
  transition: border-color 0.2s;
}

.todo-input input:focus {
  border-color: var(--color-primary);
}

.todo-input button {
  padding: 0.6rem 1.1rem;
  font-size: 1rem;
  background: var(--color-primary);
  color: #fff;
  border: none;
  border-radius: var(--radius);
  cursor: pointer;
  transition: background 0.2s;
}

.todo-input button:hover {
  background: var(--color-primary-hover);
}
</style>
