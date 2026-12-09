# FormSection

Related fields in a card, with the title and description beside them or above.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `ReactNode` |  | One topic, in sentence case. |
| `description` | `ReactNode` |  | Why the fields matter or who sees them: "Only finance can see this". |
| `layout` | `"split" \| "stacked"` | `"split"` | Split: the title beside the fields, stacking above them when the section is narrow. Stacked: always above. |
| `headingLevel` | `2 \| 3 \| 4` | `2` | 2 by default; 3 under another heading. |
| `children` | `ReactNode` |  | The fields, rows of fields and the section's FormActions. |

## Layout

- Split puts the title and description in a third and the fields in a card in the other two. Under 640px of its own width the title goes above the fields, whatever the window.
- Inside a card it draws no second card: the fields sit straight in the card around it.
- The title's size follows its level, as a Card's does: heading-lg at h2, heading at h3, heading-sm at h4.

## Rules

- One topic per section. The description says why the fields matter or who sees them.
- A settings page is one column of sections beside a sticky SideNav, and each section saves on its own.

## Review

- It collapsed by the window's width, not its own (round 1).

## On a canvas

Mount it inside `Jiffi.Root`, which carries the theme:

```html
<x-import component-from-global-scope="Jiffi.FormSection" title="Billing" description="Where invoices go. Only finance can see this.">
<div class="flex min-w-0 flex-col"><x-import component-from-global-scope="Jiffi.Field" label="Business name">
<x-import component-from-global-scope="Jiffi.TextInput" id="billing-name" name="billing-name" autocomplete="off"></x-import>
</x-import></div>
<div class="flex min-w-0 flex-col"><x-import component-from-global-scope="Jiffi.Field" label="Billing email">
<x-import component-from-global-scope="Jiffi.TextInput" id="billing-email" name="billing-email" autocomplete="off"></x-import>
</x-import></div>
<div class="flex min-w-0 flex-col"><x-import component-from-global-scope="Jiffi.Field" label="Suburb">
<x-import component-from-global-scope="Jiffi.TextInput" id="billing-suburb" name="billing-suburb" autocomplete="off"></x-import>
</x-import></div>
<x-import component-from-global-scope="Jiffi.FormRow"><div class="flex min-w-0 flex-col"><x-import component-from-global-scope="Jiffi.Field" label="State">
<x-import component-from-global-scope="Jiffi.TextInput" id="billing-state" name="billing-state" autocomplete="off"></x-import>
</x-import></div><div class="flex min-w-0 flex-col"><x-import component-from-global-scope="Jiffi.Field" label="Postcode">
<x-import component-from-global-scope="Jiffi.TextInput" id="billing-postcode" name="billing-postcode" autocomplete="off"></x-import>
</x-import></div></x-import>
<x-import component-from-global-scope="Jiffi.FormActions"><x-import component-from-global-scope="Jiffi.Button">Cancel</x-import><x-import component-from-global-scope="Jiffi.Button" variant="primary">Save billing</x-import></x-import>
</x-import>
```

## Scripted checks

- Split follows its own width, not the window's
- The title is a heading at the level asked
- The fields sit in a card with the system's corners, hairline and shadow, in both themes
- Inside a card it draws no second card
