'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Pencil } from 'lucide-react'

interface TaskInputProps {
  task: string
  accent: string
  onChange: (task: string) => void
}

export function TaskInput({ task, accent, onChange }: TaskInputProps) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => setDraft(task), [task])
  useEffect(() => {
    if (editing) inputRef.current?.focus()
  }, [editing])

  const commit = () => {
    onChange(draft.trim())
    setEditing(false)
  }

  if (editing) {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault()
          commit()
        }}
        className="glass flex w-full max-w-md items-center gap-2 rounded-full px-4 py-2"
      >
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          maxLength={80}
          placeholder="What are you working on?"
          className="w-full bg-transparent text-center text-sm text-foreground outline-none placeholder:text-muted-foreground"
          aria-label="Current task"
        />
        <button
          type="submit"
          className="flex size-7 shrink-0 items-center justify-center rounded-full transition-colors"
          style={{ color: accent }}
          aria-label="Save task"
        >
          <Check className="size-4" />
        </button>
      </form>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setEditing(true)}
      className="group flex max-w-md items-center gap-2 rounded-full border border-border/60 px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <Pencil className="size-3.5 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
      <span className="truncate">
        {task ? task : 'What are you working on?'}
      </span>
    </button>
  )
}
