import React, { useState } from 'react'
import styled from 'styled-components'
import { useThemeMode } from '../../ThemeContext'

interface Todo {
  id: number
  text: string
  done: boolean
}

const Wrapper = styled.section<{ $isDark: boolean }>`
  padding: 16px;
  border-radius: 12px;
  background: ${({ $isDark }) => ($isDark ? '#0f172a' : '#ffffff')};
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.15);
  color: ${({ $isDark }) => ($isDark ? '#e2e8f0' : '#111827')};
`

const Title = styled.h2`
  margin: 0 0 12px;
  font-size: 18px;
  font-weight: 600;
`

const Form = styled.form`
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
`

const Input = styled.input<{ $isDark: boolean }>`
  flex: 1;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid ${({ $isDark }) => ($isDark ? '#1e293b' : '#d1d5db')};
  background: ${({ $isDark }) => ($isDark ? '#020617' : '#f9fafb')};
  color: inherit;
  outline: none;

  &:focus {
    border-color: #6366f1;
  }
`

const AddButton = styled.button`
  padding: 8px 12px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  background: #6366f1;
  color: #fff;
  font-weight: 500;
`

const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`

const Item = styled.li<{ $done: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
  text-decoration: ${({ $done }) => ($done ? 'line-through' : 'none')};
  opacity: ${({ $done }) => ($done ? 0.6 : 1)};
`

const Checkbox = styled.input``

export const TodoWidget: React.FC = () => {
  const { mode } = useThemeMode()
  const isDark = mode === 'dark'

  const [todos, setTodos] = useState<Todo[]>([])
  const [value, setValue] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!value.trim()) return

    setTodos((prev) => [...prev, { id: Date.now(), text: value.trim(), done: false }])
    setValue('')
  }

  const toggleTodo = (id: number) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  return (
    <Wrapper $isDark={isDark}>
      <Title>To-Do список</Title>

      <Form onSubmit={handleSubmit}>
        <Input
          $isDark={isDark}
          value={value}
          placeholder="Добавить задачу..."
          onChange={(e) => setValue(e.target.value)}
        />
        <AddButton type="submit">Добавить</AddButton>
      </Form>

      <List>
        {todos.map((todo) => (
          <Item key={todo.id} $done={todo.done}>
            <Checkbox type="checkbox" checked={todo.done} onChange={() => toggleTodo(todo.id)} />
            {todo.text}
          </Item>
        ))}
      </List>
    </Wrapper>
  )
}
