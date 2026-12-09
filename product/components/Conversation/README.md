# Conversation

Messages between people, with a composer: support, comments and messaging.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `messages` | `ConversationMessage[]` |  | The messages, oldest first: { id, author, text, time, dateTime, own, assistant, unread, status, avatar }. |
| `label` | `string` |  | Names the thread: "Messages with [Northside Plumbing]". |
| `composerLabel` | `string` | `"Message"` | What the reply is for, as the composer's label: "Reply to [Jo Ellis]". |
| `placeholder` | `string` |  | An example, never an instruction. |
| `onSend` | `(text: string) => void` |  | Called with the text on Send, or Cmd or Ctrl Enter. Enter adds a line. Focus stays in the composer. |
| `sendLabel` | `string` | `"Send"` | Send's label. |
| `onRetry` | `(id: string) => void` |  | Sends a failed message again. Focus moves to the message. |
| `retryLabel` | `string` | `"Try again"` | Try again's label. |
| `loading` | `boolean` | `false` | The thread is loading: skeletons, and one polite status. |
| `empty` | `ReactNode` | `"No messages yet"` | What shows when nothing has been said yet. |
| `error` | `ReactNode` |  | The thread could not load: say which system failed. Any messages given stay, as the last good copy. |
| `draft` | `{ text: string; name?: string; trigger?: ReactNode; check?: "passed" \| "issues" \| "checking" \| "not-run" }` |  | A reply the assistant drafted, in the one composer to check, edit and send, marked as drafted until it is sent. Never a second composer or a second Send: a run drew both, and nobody could tell which sent the draft. |

## Behaviour

- The thread is a log named by label: polite, and only additions are read, so a new message is announced once and changes inside a message are not. A failure arrives as a line of its own, so "Not sent" is heard.
- Every message names who sent it and when, with a time element. An unread message shows a dot and says (unread) to screen readers.
- The log scrolls, takes focus from the keyboard, and keeps the newest message in view while the person reads the end.
- Enter adds a line, as in any field with more than one. Cmd or Ctrl Enter, or Send, sends, and focus stays in the composer. Try again on a failed message moves focus to that message.
- The composer comes after the thread, so Tab moves from the thread's controls to it.

## Layout

- Each message is a line: the sender's avatar, their name and the time, then the text capped at the measure. The composer sits at the foot, with its label above it.

## States

- Unread, read, sending, sent and failed. Loading, empty, and could not load.

## Copy

- The composer's label says what the text is for. The assistant's messages carry its tone and say Assistant in words.

## Rules

- For people talking to people: support, comments, messaging. The assistant's own thread is the AskPanel.
- A message from the assistant carries the ai tone and says so in words, never by colour alone.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-md); overflow: hidden; box-sizing: border-box; height: 600px; max-width: 640px;">
<x-import component-from-global-scope="Jiffi.Conversation" style="display: block; height: 100%;" label="Messages with [Northside Plumbing]" composer-label="Reply to [Jo Ellis]" messages="{{thread}}" on-send="{{send}}" on-retry="{{retry}}"></x-import>
</div>
```

## Scripted checks

- A named, polite log of messages, each naming who sent it and when
- An unread message shows a dot and says (unread), and the dot survives forced colours
- The assistant's messages carry its tone and say so in words
- A drafted reply waits in the one composer, described as drafted, and goes only on Send
- Enter adds a line, Cmd or Ctrl Enter sends, and the new message is announced once
- A failed message says so and offers Try again, which keeps focus on the message
- The composer's label says what it is for, and it comes after the thread
- Loading, empty and could not load each say so
- Send is 40px and the text 16px on a touch screen
- Names, times and messages hold their contrast, in both themes
