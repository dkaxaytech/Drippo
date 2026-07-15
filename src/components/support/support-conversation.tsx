import { Send } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { supportMessages } from '@/lib/mock/support'
import { cn } from '@/lib/utils'

export function SupportConversation() {
  const [message, setMessage] = useState('')

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-card">
      <div className="space-y-5 p-5">
        {supportMessages.map((item) => (
          <div
            key={item.id}
            className={cn(
              'flex gap-3',
              item.align === 'right' && 'flex-row-reverse',
            )}
          >
            <div
              className={cn(
                'flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white',
                item.avatarColor,
              )}
            >
              {item.initial}
            </div>

            <div
              className={cn(
                'max-w-[75%] space-y-1',
                item.align === 'right' && 'text-right',
              )}
            >
              <p className="text-xs text-slate-400">
                {item.align === 'right'
                  ? `${item.time} ${item.author}`
                  : `${item.author} ${item.time}`}
              </p>
              <div
                className={cn(
                  'inline-block rounded-2xl px-4 py-2.5 text-left text-sm text-slate-800',
                  item.align === 'right'
                    ? 'bg-lime-100'
                    : 'bg-slate-50 border border-slate-100',
                )}
              >
                {item.message}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 border-t border-slate-100 p-4">
        <Input
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Type a message or note..."
          className="h-11 rounded-full border-slate-200 bg-slate-50 px-4"
        />
        <Button
          size="icon"
          className="size-11 shrink-0 rounded-xl bg-[#84cc16] text-white hover:bg-[#65a30d]"
          aria-label="Send message"
        >
          <Send className="size-4" />
        </Button>
      </div>
    </div>
  )
}
