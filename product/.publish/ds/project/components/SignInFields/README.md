# SignInFields

The fields of a sign-in: an email and a password with show and hide, a new password, or a one-time code.

*To build, not yet proven: no review round has checked it.*

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `mode` | `"password" \| "new-password" \| "code"` | `"password"` | password: an email and the current password. new-password: an email and a new password, with its rule. code: a one-time code. |
| `emailError` | `ReactNode` |  | What is wrong with the email and how to fix it. |
| `passwordError` | `ReactNode` |  | What is wrong with the password and how to fix it. |
| `codeError` | `ReactNode` |  | What is wrong with the code and how to fix it. |
| `defaultEmail` | `string` |  | The email to start with, such as the one used last time. |
| `passwordRule` | `string` |  | The rule a new password meets, shown under it. At least 12 characters by default. |
| `minLength` | `number` | `12` | The shortest new password accepted. |
| `codeLength` | `number` | `6` | Digits in the code, from 4 to 8. |
| `sentTo` | `string` |  | Where the code was sent, for the code's hint: [name]@example.com. |
| `forgotHref` | `string` |  | Where to reset a forgotten password. Adds the link under the password. |
| `onCodeComplete` | `(code: string) => void` |  | Called once every box of the code is filled, so the page can check it without a button press. |
| `onChange` | `(values: { email: string; password: string; code: string }) => void` |  | Called with the fields' values as the person types. |
| `size` | `"md" \| "lg"` | `"lg"` | 36 or 44px fields; 44 or 48px on a touch screen. Sign-in takes the large size. |

## Behaviour

- Each field carries the autocomplete token that lets browsers, password managers and phones fill it: email (with an email keyboard), current-password, new-password, and one-time-code (with a number pad).
- The password's toggle is named for what it does, Show password, then Hide password. A press keeps focus and the caret where they were, and a screen reader hears whether the password is showing.
- Paste is never blocked, anywhere.
- The one-time code is drawn as boxes and built as one field, so assistive technology reads it as one input named by its label, the phone offers the code from a message, and pasting fills every box. The box in hand shows the input's focus edge and a caret; Backspace takes the last digit.
- Every field sits in a Field, so its label names it and an error says what is wrong and how to fix it, with an icon.

## Layout

- The fields stack 20px apart, at the width the page gives them. The code's boxes are 44px, 48px on touch, 8px apart.

## States

- Empty, filled, the password shown and hidden, the code part filled, and each field with its error.

## Copy

- Labels: Email, Password, New password, Verification code. The code's hint says where it went: Enter the 6-digit code we sent to [name]@example.com.
- Errors say what is wrong and how to fix it: That email and password do not match. Check them, or reset your password.

## Rules

- The page brings the form, the button and any account links: these are only the fields.
- Every field is required (required and aria-required). Give the form noValidate, so its own errors, not the browser's, say what is missing.
- Never block paste, never cap a password below 64 characters, and never ask for a password twice; the toggle lets people check it.

## Accepted

- The email field takes autocomplete email, as the default set asks. A product whose sign-in name is not an email changes the label and the token together.
- The kit vendors no input-otp primitive (07-starter.md lists the 41 it does), so the code's boxes are drawn here over one plain input, which is the same technique.

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; width: 100%; align-items: start;">
<div style="box-sizing: border-box; padding: 24px; border: 1px solid var(--line); border-radius: var(--radius-lg); background: var(--surface);">
<p style="margin: 0 0 20px; font: 700 16px/24px var(--font-sans); color: var(--text-strong);">Sign in to [Product]</p>
<x-import component-from-global-scope="Jiffi.SignInFields" forgot-href="#reset"></x-import>
</div>
<div style="box-sizing: border-box; padding: 24px; border: 1px solid var(--line); border-radius: var(--radius-lg); background: var(--surface);">
<p style="margin: 0 0 20px; font: 700 16px/24px var(--font-sans); color: var(--text-strong);">Create your account</p>
<x-import component-from-global-scope="Jiffi.SignInFields" mode="new-password" default-email="[name]@example.com"></x-import>
</div>
<div style="box-sizing: border-box; padding: 24px; border: 1px solid var(--line); border-radius: var(--radius-lg); background: var(--surface);">
<p style="margin: 0 0 20px; font: 700 16px/24px var(--font-sans); color: var(--text-strong);">Check your email</p>
<x-import component-from-global-scope="Jiffi.SignInFields" mode="code" sent-to="[name]@example.com" on-code-complete="{{codeDone}}"></x-import>
<p data-code-done="" style="margin: 16px 0 0; font-family: var(--font-sans); font-size: 13px; line-height: 18px; color: var(--text-muted);">{{codeState}}</p>
</div>
</div>
```

## Scripted checks

- Each field carries the autocomplete token and keyboard that lets browsers, managers and phones fill it
- Every field is required, and a screen reader hears it
- The show-password toggle is named for what it does, keeps focus and the caret, and says which way it went
- The code reads as one field, named by its label, with the boxes hidden from screen readers
- Typing fills the boxes in order, Backspace takes the last, and pasting fills every box and says the code is complete
- Paste is never blocked: a password pasted from a manager goes in
- Each field's error says what is wrong, with an icon, and the field is invalid
- The box in hand shows the focus edge, 2px in the focus colour, in both themes
- Touch: 48px fields with 16px text, a 40px toggle and 48px code boxes
- Forced colours keep the box in hand outlined and the input's own text hidden
