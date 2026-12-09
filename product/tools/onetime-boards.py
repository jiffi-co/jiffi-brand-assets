#!/usr/bin/env python3
# Generates the Onetime* boards in product/canvas. Run from the repo root: python3 product/tools/onetime-boards.py product/canvas
"""Writes the Onetime boards into product/canvas. Run with the canvas folder as its argument."""
import sys, os

CANVAS = sys.argv[1]

HEAD = """<!doctype html>
<html lang="en-AU">
<head>
  <meta charset="utf-8">
  <title>__TITLE__</title>
  <script src="./support.js"></script>
  <link rel="stylesheet" href="ds/jiffi/tokens.css">
  <link rel="stylesheet" href="ds/jiffi/components/bundle.css">
  <script src="ds/jiffi/components/bundle.js"></script>
</head>
<body>
<!--
  Onetime (Jiffi Secure Share), drawn from the shipped self-hosted build of jiffi-co/onetime and its
  docs/design-system (MASTER.md, pages/request.md, pages/view.md, pages/my-secrets.md), 9 Dec 2026. Light only.
-->
<x-dc>
<helmet>
  <style>
    @layer base {
      * { box-sizing: border-box; }
      body { margin: 0; }
      img, svg { max-width: 100%; }
      a { color: inherit; text-decoration-thickness: 0.06em; text-underline-offset: 0.18em; }
      a:hover { text-decoration-thickness: 0.12em; }
    }
    .ot-steps { margin: 0; padding: 0 0 0 1.5em; list-style: decimal outside; display: flex; flex-direction: column; gap: 8px; }
    .ot-steps li::marker { color: var(--text-subtle); }
    /* Text, File and Request are three pages: links, the current one marked aria-current, never a radio group. */
    .ot-modes { display: inline-flex; align-self: flex-start; gap: 4px; padding: 4px; border-radius: var(--radius-pill); background: var(--surface-sunken); border: 1px solid var(--line); }
    .ot-modes[data-phone] { display: flex; align-self: stretch; }
    .ot-modes a { flex: 1; display: inline-flex; align-items: center; justify-content: center; min-height: 36px; padding: 0 20px; border-radius: var(--radius-pill); border: 1px solid transparent; color: var(--text-muted); text-decoration: none; }
    .ot-modes[data-phone] a { min-height: 44px; }
    .ot-modes a:hover { background: var(--hover); color: var(--text-strong); }
    .ot-modes a[aria-current="page"] { background: var(--surface); border-color: var(--line-control); color: var(--text-strong); box-shadow: var(--shadow-xs); }
    .ot-modes a:focus-visible { outline: var(--focus-width) solid var(--focus); outline-offset: var(--focus-offset); }
  </style>
</helmet>
"""

SCRIPT = """</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":__W__,"height":__H__}}'>
class Component extends DCLogic {
  renderVals() {
    const h = React.createElement;
    const A = window.Jiffi;
    const pic = (pose, size) => h(A.Character, { pose: pose, size: size });
    const status = (tone, icon, words) => h(A.Badge, { tone: tone, icon: icon }, words);
    return {
      theme: 'light',
      yes: true,
      h3: 3,
      h24: 24,
      h4: 4,
      s88: 88,
      i14: 14,
      i16: 16,
      durations: ['1 hour', '1 day', '3 days', '5 days', '7 days'],
      maxSize: 250 * 1024 * 1024,
      p40: 40,
      uploading: [{ id: 'f1', name: '[site-backup].zip', size: 9437184, progress: 40, status: 'uploading' }],
      deleteFooter: h(React.Fragment, null, h(A.Button, null, 'Keep it'), h(A.Button, { variant: 'danger-solid' }, 'Delete [breezy-moose]')),
      clarity: pic('welcome', 180),
      success: pic('done', 128),
      inspecting: pic('nothing-found', 128),
      chaos: pic('could-not-load', 128),
      firstUse: pic('help', 128),
      signIn: [{ label: 'Sign in with Google', variant: 'primary' }],
      reveal: [{ label: 'Reveal the secret', variant: 'primary', icon: 'Eye' }],
      tryAgain: [{ label: 'Try again', variant: 'primary', icon: 'RotateCcw' }],
      createFirst: [{ label: 'Send a secret', variant: 'primary', icon: 'Plus' }],
      requests: [
        { id: 'r1', icon: 'KeyRound', title: 'Xero admin password for [Harbour Foods]', meta: 'Link expires in 5 days',
          badge: status('neutral', 'Clock', 'Waiting for an answer'),
          action: h(A.Button, { size: 'sm', icon: 'Copy', 'aria-label': 'Copy link: Xero admin password for [Harbour Foods]' }, 'Copy link') },
        { id: 'r2', icon: 'KeyRound', title: 'MYOB login for [Coastal Physio]', meta: 'Open within 4 days. It opens once.',
          badge: status('success', 'CircleCheck', 'Answer received'),
          action: h(A.Button, { size: 'sm', variant: 'primary', 'aria-label': 'Open the answer: MYOB login for [Coastal Physio]' }, 'Open') },
        { id: 'r3', icon: 'KeyRound', title: 'Wi-Fi password for [Bayside Dental]', meta: 'Nobody answered in time',
          badge: status('neutral', 'CircleX', 'Expired'),
          action: h(A.IconButton, { icon: 'X', size: 'sm', label: 'Remove Wi-Fi password for [Bayside Dental] from this list' }) }
      ],
      secrets: [
        { id: 's1', icon: 'FileText', title: '[breezy-moose]', meta: 'A message, made 2 hours ago',
          badge: status('neutral', 'Mail', 'Not opened yet'),
          action: h(A.Button, { size: 'sm', variant: 'danger', 'aria-label': 'Delete now: [breezy-moose]' }, 'Delete now') },
        { id: 's2', icon: 'File', title: '[calm-otter]', meta: 'A file, made yesterday',
          badge: status('success', 'MailOpen', 'Opened'),
          action: h(A.IconButton, { icon: 'X', size: 'sm', label: 'Remove [calm-otter] from this list' }) }
      ]
    };
  }
}
</script>
</body>
</html>
"""

def lockup(phone=False):
    return '<x-import component-from-global-scope="Jiffi.ProductLockup" product="Secure share" href="#create"></x-import>'

def nav_link(label, href, phone=False):
    # One style at every width: a standalone TextLink, which grows its tap area on touch.
    return f'<span class="type-label"><x-import component-from-global-scope="Jiffi.TextLink" href="{href}" standalone="{{{{yes}}}}">{label}</x-import></span>'

def product_header(kind, phone):
    """kind: staff (signed in), out (signed out), client (anyone opening a link: no account, so no account links)."""
    items = []
    if kind == 'staff':
        items.append(nav_link('My secrets', '#my-secrets', phone))
        if not phone:
            items.append('<span class="type-meta" style="color: var(--text-subtle);">[name]@jiffi.co</span>')
        items.append(nav_link('Sign out', '#sign-out', phone))
    elif kind == 'out':
        items.append(nav_link('Sign in', '#sign-in', phone))
    nav = (f'<nav aria-label="Account" style="display: flex; align-items: center; gap: 16px; flex-shrink: 0;">'
           + ''.join(items) + '</nav>') if items else ''
    return ('<header style="display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 64px;">'
            + lockup(phone) + nav + '</header>')

def footer():
    return ('<footer style="display: flex; flex-direction: column; gap: 12px; padding: 24px 0 32px; border-top: 1px solid var(--line);">'
            '<p class="type-meta" style="margin: 0; max-width: 34em; color: var(--text-subtle);">Run by Jiffi on '
            '<x-import component-from-global-scope="Jiffi.TextLink" href="https://1time.io">1time.io</x-import>'
            ' (MIT). Everything is encrypted in your browser. When signed-in Jiffi staff ask for something, Jiffi also keeps that request&#39;s keys, encrypted, until the answer is read.</p>'
            '<div class="type-meta"><x-import component-from-global-scope="Jiffi.TextLink" href="#generator" standalone="{{yes}}">Password generator</x-import></div>'
            '</footer>')

def note_line(icon, text, color='var(--success)'):
    return ('<div style="display: flex; gap: 8px; align-items: flex-start;">'
            f'<span style="display: inline-flex; flex-shrink: 0; padding-top: 1px; color: {color};"><x-import component-from-global-scope="Jiffi.Icon" name="{icon}" size="{{{{i16}}}}"></x-import></span>'
            f'<p class="type-meta text-text-muted" style="margin: 0;">{text}</p></div>')

SERVER_NOTE = ('Encrypted in your browser. Jiffi also keeps this request&#39;s keys, encrypted, so you can open the answer on any '
               'device you sign in on. They are deleted once you read it.')

def create_card(phone, title_tag='h1', badge=True):
    title_cls = 'type-title' if phone else 'type-display'
    title = (f'<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px;">'
             f'<{title_tag} class="{title_cls} text-text-strong" style="margin: 0;">Ask someone for a secret</{title_tag}>'
             + ('<x-import component-from-global-scope="Jiffi.SampleBadge" size="sm"></x-import>' if badge else '')
             + '</div>')
    steps = ('<ol class="ot-steps type-body-lg text-text-muted">'
             '<li>Get a link and send it to them.</li>'
             '<li>They type the password into it, or attach a file.</li>'
             '<li>It appears here and in My secrets. You can open it once.</li></ol>')
    options = ('<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px;'
               + (' justify-content: center;' if phone else '') + '">'
               '<div style="display: flex; align-items: center; gap: 8px;">'
               '<span style="display: inline-flex; color: var(--text-muted);"><x-import component-from-global-scope="Jiffi.Icon" name="Clock" size="{{i16}}"></x-import></span>'
               '<span id="ot-expiry-label" class="type-label text-text-strong" style="white-space: nowrap;">Expires in</span>'
               '<x-import component-from-global-scope="Jiffi.Select" size="sm" aria-labelledby="ot-expiry-label" default-value="5 days" options="{{durations}}"></x-import>'
               '</div>'
               '<x-import component-from-global-scope="Jiffi.Button" variant="ghost" size="sm" icon="Pencil">Add a message</x-import>'
               '</div>')
    if phone:
        action_row = (options
                      + '<x-import component-from-global-scope="Jiffi.Button" variant="primary" size="lg" block="{{yes}}">Get the link</x-import>')
    else:
        action_row = ('<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;">'
                      + options
                      + '<x-import component-from-global-scope="Jiffi.Button" variant="primary" size="lg">Get the link</x-import></div>')
    body = ('<div style="display: flex; flex-direction: column; gap: 24px;">'
            + title + steps + action_row + note_line('ShieldCheck', SERVER_NOTE) + '</div>')
    return f'<x-import component-from-global-scope="Jiffi.Card">{body}</x-import>'

def mode_switch(phone):
    # Three pages, so three links in a labelled group (not a nav landmark, not a radio group).
    links = ''.join(f'<a class="type-label" href="#{m.lower()}"' + (' aria-current="page"' if m == 'Request' else '') + f'>{m}</a>'
                    for m in ['Text', 'File', 'Request'])
    return f'<div class="ot-modes" role="group" aria-label="Sharing mode"' + (' data-phone=""' if phone else '') + f'>{links}</div>'

# ---------------------------------------------------------------- Create boards

def create_board(width):
    phone = width < 640
    pad = 16 if phone else 24
    fluid = width == 1440
    minh = {1440: 900, 820: 1180, 390: 844}[width]
    outer_w = '100%' if fluid else f'{width}px'
    outer_h = 'min-height: 100vh;' if fluid else f'min-height: {minh}px;'
    root_attrs = 'theme="{{theme}}"' + (' touch="{{yes}}"' if phone else '')
    html = HEAD.replace('__TITLE__', 'Ask someone for a secret')
    html += f'<x-import component-from-global-scope="Jiffi.Root" {root_attrs}>\n'
    html += (f'<div style="width: {outer_w}; {outer_h} display: flex; flex-direction: column; background: var(--canvas); color: var(--text); font-family: var(--font-sans);">\n'
             f'<div style="width: 100%; max-width: {640 + 2 * pad}px; margin: 0 auto; padding: {12 if phone else 16}px {pad}px 0; flex: 1; display: flex; flex-direction: column; gap: {16 if phone else 24}px;">\n')
    html += product_header('staff', phone) + '\n'
    html += ('<main style="flex: 1; display: flex; flex-direction: column; gap: 16px;">\n'
             + mode_switch(phone) + '\n' + create_card(phone) + '\n</main>\n')
    html += footer() + '\n</div>\n</div>\n</x-import>\n'
    html += SCRIPT.replace('__W__', str(width)).replace('__H__', str(minh))
    return html

# ---------------------------------------------------------------- the states

def card(inner):
    return f'<x-import component-from-global-scope="Jiffi.Card"><div style="display: flex; flex-direction: column; gap: 20px;">{inner}</div></x-import>'

def st_signed_out(phone):
    return ('<div style="display: flex; flex-direction: column; gap: 12px;">'
            '<x-import component-from-global-scope="Jiffi.EmptyState" size="page" heading-level="{{h3}}" picture="{{clarity}}" title="Sign in to create links" actions="{{signIn}}">Use your Jiffi Google account.</x-import>'
            '<p class="type-meta" style="margin: 0; text-align: center; color: var(--text-subtle); text-wrap: pretty;">If someone sent you a link, open it directly. It works from anywhere, with no sign-in.</p>'
            '</div>')

def link_head(phone, title, lines):
    # The link card's outcome title, with the success character beside it (pd8): one character on the screen.
    return ('<div style="display: flex; gap: 16px; align-items: flex-start;' + (' flex-direction: column;' if phone else '') + '">'
            '<x-import component-from-global-scope="Jiffi.Character" pose="done" size="{{s88}}"></x-import>'
            '<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0;">'
            '<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px;">'
            f'<h3 class="type-title text-text-strong" style="margin: 0; text-wrap: balance;">{title}</h3>'
            '<x-import component-from-global-scope="Jiffi.SampleBadge" size="sm"></x-import></div>'
            + lines + '</div></div>')

REFERENCE = ('<p class="type-meta text-text-muted" style="margin: 0;">Reference: <strong class="text-text-strong">Xero admin password for [Harbour Foods]</strong>. '
             '<x-import component-from-global-scope="Jiffi.TextLink" href="#my-secrets">Track it in My secrets</x-import></p>')

def st_link_ready(phone):
    head = link_head(phone, 'Send this link to the person who has the password',
            '<p class="type-body text-text-muted" style="margin: 0;">Expires in 5 days. Their answer will appear here and in My secrets.</p>'
            '<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px;">'
            '<span style="display: inline-flex; color: var(--text-subtle);"><x-import component-from-global-scope="Jiffi.Icon" name="RefreshCw" size="{{i14}}"></x-import></span>'
            '<span class="type-meta text-text-muted">Waiting for the answer. Next check in 30 seconds.</span>'
            '<x-import component-from-global-scope="Jiffi.Button" variant="link" size="sm">Check now</x-import>'
            '</div>')
    link = ('<x-import component-from-global-scope="Jiffi.Field" label="The link to send" hint="Already copied. Send it by email or chat.">'
            '<x-import component-from-global-scope="Jiffi.TextInput" read-only="{{yes}}" size="lg" default-value="https://1time.prod.jiffi.co/r/#[qRiNESdrczE8BAhiIsynPg]"></x-import>'
            '</x-import>')
    copy = '<x-import component-from-global-scope="Jiffi.Button" variant="primary" size="lg" icon="Copy" block="{{yes}}">Copy link</x-import>'
    more = ('<div style="display: flex; flex-wrap: wrap; gap: 8px;">'
            '<x-import component-from-global-scope="Jiffi.Button" size="sm" icon="Plus">Request another secret</x-import>'
            '<x-import component-from-global-scope="Jiffi.Button" size="sm" icon="KeyRound">Copy private answer link</x-import></div>')
    warn = '<p class="type-meta text-text-muted" style="margin: 0; max-width: var(--measure);"><strong class="text-text">Anyone with this link can answer it once.</strong> Send it only to the person you expect the secret from.</p>'
    ref = ('<div style="display: flex; flex-direction: column; gap: 6px;">' + REFERENCE +
           '<p class="type-meta" style="margin: 0; color: var(--text-subtle);">The private answer link opens the answer from any browser. Treat it like a password: store it in Vaultwarden, never in email or chat.</p></div>')
    return card(head + link + copy + more + warn + ref)

def st_arrived(phone):
    head = link_head(phone, 'Your secret has arrived',
            '<p class="type-body text-text-muted" style="margin: 0;">Open within 4 days. It opens once, then it is deleted.</p>')
    open_btn = ('<x-import component-from-global-scope="Jiffi.Button" variant="primary" size="lg" icon="Eye"'
                + (' block="{{yes}}"' if phone else '') + '>Open the answer</x-import>')
    return card(head + (open_btn if phone else '<div>' + open_btn + '</div>') + REFERENCE)

# ---- the request link (/r/): a client with no account

ASKED = ('<div style="display: flex; flex-direction: column; gap: 8px;">'
         '<p class="type-meta text-text-muted" style="margin: 0;">Someone at Jiffi asked you for this. They wrote:</p>'
         '<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px;">'
         '<h3 class="type-title text-text-strong" style="margin: 0;">&#8220;Xero admin password for [Harbour Foods]&#8221;</h3>'
         '<x-import component-from-global-scope="Jiffi.SampleBadge" size="sm"></x-import></div>'
         '<p class="type-body-lg text-text-muted" style="margin: 0;">Type it below, or attach a file. It is encrypted in your browser before it is sent. Only the person at Jiffi who asked can open it, once.</p></div>')

CAUTION = 'Only send it if you were expecting this from someone at Jiffi. Not sure? Call them before you send it.'

def secret_field(error='', value=''):
    # The kit's secret mode: no autocomplete, capitals, corrections or spelling checks. No placeholder.
    return ('<x-import component-from-global-scope="Jiffi.Field" label="The password or secret"' + (f' error="{error}"' if error else '') + '>'
            '<x-import component-from-global-scope="Jiffi.TextArea" rows="4" secret="{{yes}}"' + (f' default-value="{value}"' if value else '') + '></x-import></x-import>')

def file_drop(error=''):
    return ('<x-import component-from-global-scope="Jiffi.FileDrop" title="Or attach a file instead" description="Any file, up to 250 MB" browse-label="Choose a file" max-size="{{maxSize}}"'
            + (f' error="{error}"' if error else '') + '></x-import>')

def send_button(phone, extra='', label='Encrypt and send', icon='Send'):
    btn = (f'<x-import component-from-global-scope="Jiffi.Button" variant="primary" size="lg" icon="{icon}"' + (' block="{{yes}}"' if phone else '')
           + extra + f'>{label}</x-import>')
    return btn if phone else f'<div style="display: flex; justify-content: flex-end;">{btn}</div>'

def answer_form(phone, field=None, drop=None, before_send='', send=None):
    return card(ASKED + (field or secret_field()) + (drop if drop is not None else file_drop()) + before_send
                + (send or send_button(phone)) + note_line('ShieldCheck', CAUTION, 'var(--text-subtle)'))

def st_answer(phone):
    return answer_form(phone)

def st_empty_send(phone):
    return answer_form(phone, field=secret_field(error='Type the secret, or attach a file.'))

def st_too_big(phone):
    return answer_form(phone, drop=file_drop(error='[site-backup].zip is over 250 MB. Choose a smaller one.'))

def st_sending(phone):
    files = ('<div style="display: flex; flex-direction: column; gap: 8px;">'
             '<x-import component-from-global-scope="Jiffi.FileList" label="The file to send" files="{{uploading}}"></x-import>'
             '<p class="type-meta text-text-muted" style="margin: 0;">Encrypted in your browser first. Only the encrypted file is sent.</p></div>')
    return answer_form(phone, drop=files, send=send_button(phone, extra=' loading="{{yes}}"', label='Uploading 40%'))

def st_could_not_send(phone):
    alert = '<x-import component-from-global-scope="Jiffi.Alert" tone="danger" title="Not sent. What you typed is still here, so press Encrypt and send again. If it keeps failing, tell the person at Jiffi who asked."></x-import>'
    return answer_form(phone, field=secret_field(value='[the Xero admin password]'), before_send=alert)

def st_sent(phone):
    return ('<x-import component-from-global-scope="Jiffi.EmptyState" picture="{{success}}" title="Sent to Jiffi">'
            'Only the person at Jiffi who asked can open it, once. It is kept for up to 5 days until they open it. Then it is deleted.</x-import>')

def st_used_up(phone):
    return ('<x-import component-from-global-scope="Jiffi.EmptyState" picture="{{inspecting}}" title="This request is used up">'
            'It was answered already, or it expired. If you still need to send something, ask the person at Jiffi for a new link. '
            'If you didn&#39;t answer it, tell the person at Jiffi who asked: someone else may have.</x-import>')

def st_incomplete(phone):
    return ('<x-import component-from-global-scope="Jiffi.EmptyState" picture="{{inspecting}}" title="This link is incomplete">'
            'Go back to the message and copy the whole link.</x-import>')

# ---- the secret link (/v/)

def reveal_card(phone):
    # The open-once confirmation: nothing is fetched or opened until Reveal is pressed.
    return ('<x-import component-from-global-scope="Jiffi.EmptyState" icon="Lock" title="Someone sent you a secret" actions="{{reveal}}">'
            'It is decrypted here, in your browser. The link opens a limited number of times, then the secret is deleted.'
            '</x-import>')

def st_reveal(phone):
    return reveal_card(phone)

def st_passphrase(phone):
    field = ('<x-import component-from-global-scope="Jiffi.Field" label="Passphrase from the sender">'
             '<x-import component-from-global-scope="Jiffi.TextInput" size="lg" secret="{{yes}}"></x-import></x-import>')
    return '<div style="display: flex; flex-direction: column; gap: 16px;">' + field + reveal_card(phone) + '</div>'


def st_gone(phone):
    return ('<x-import component-from-global-scope="Jiffi.EmptyState" picture="{{inspecting}}" title="This secret is gone">'
            'It was opened already, or it expired. Ask the person who sent it for a new link. '
            'If you didn&#39;t open it, tell the person who sent it: someone else may have.</x-import>')

def st_interrupted(phone):
    return ('<x-import component-from-global-scope="Jiffi.EmptyState" picture="{{chaos}}" title="The download was interrupted" actions="{{tryAgain}}">'
            'The connection dropped before the file finished arriving. Because the link is one-time, it may already be used up. '
            'Try once more, and if it still fails, ask the person who sent it for a new link.</x-import>')

# ---- My secrets (staff)

CREATE = '<x-import component-from-global-scope="Jiffi.Button" variant="primary" icon="Plus" href="#create">Send a secret</x-import>'
REQUEST = '<x-import component-from-global-scope="Jiffi.Button" icon="KeyRound" href="#request">Request a secret</x-import>'

def secrets_head(badge):
    return ('<div style="display: flex; flex-direction: column; gap: 12px;">'
            '<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px;">'
            '<h3 class="type-title text-text-strong" style="margin: 0;">My secrets</h3>'
            + ('<x-import component-from-global-scope="Jiffi.SampleBadge" size="sm"></x-import>' if badge else '')
            + '</div><p class="type-body text-text-muted" style="margin: 0; max-width: var(--measure);">Secrets you send are listed in this browser only. Requests you make while signed in '
            'are also kept with your Jiffi sign-in, so they show up in any browser you sign in on. Status checks send only IDs, never contents or keys.</p>'
            '<div style="display: flex; flex-wrap: wrap; gap: 8px;">' + CREATE + REQUEST + '</div></div>')

def st_empty(phone):
    return ('<div style="display: flex; flex-direction: column; gap: 24px;">'
            + secrets_head(False)
            + '<x-import component-from-global-scope="Jiffi.EmptyState" heading-level="{{h4}}" picture="{{firstUse}}" title="Nothing here yet">'
            'Secrets you send from this browser, and requests you make while signed in, show up here with whether they have been opened or answered.</x-import></div>')

def st_entries(phone):
    return ('<div style="display: flex; flex-direction: column; gap: 24px;">'
            + secrets_head(True)
            + '<section aria-label="Requests" style="display: flex; flex-direction: column; gap: 8px;">'
            '<h4 class="type-heading text-text-strong" style="margin: 0;">Requests</h4>'
            '<x-import component-from-global-scope="Jiffi.List" items="{{requests}}"></x-import></section>'
            '<section aria-label="Secrets" style="display: flex; flex-direction: column; gap: 8px;">'
            '<h4 class="type-heading text-text-strong" style="margin: 0;">Secrets</h4>'
            '<x-import component-from-global-scope="Jiffi.List" items="{{secrets}}"></x-import>'
            '<p class="type-meta" style="margin: 0; color: var(--text-subtle);">Checked 29 seconds ago.</p></section>'
            '</div>')

def st_delete(phone):
    return ('<x-import component-from-global-scope="Jiffi.Dialog" inline="{{yes}}" heading-level="{{h3}}" title="Delete [breezy-moose] now?" '
            'description="Its link stops working for everyone, and the secret is deleted. This can&#39;t be undone." footer="{{deleteFooter}}"></x-import>')

STATES = [
    # key, caption, page, rule, header kind, builder
    ('out', 'Signed out', 'Create page', 'Only Jiffi staff create links. A client is told to open theirs directly', 'out', st_signed_out),
    ('ready', 'Link ready', 'Create page', 'Copy link first, the warning last', 'staff', st_link_ready),
    ('arrived', 'Your secret has arrived', 'Create page', 'One way to open it, and that it opens once', 'staff', st_arrived),
    ('answer', 'A client answering a request', 'Request link (/r/)', 'The question first, the action next, the caution last', 'client', st_answer),
    ('emptysend', 'Nothing to send', 'Request link (/r/)', 'The error says what to do, at the field', 'client', st_empty_send),
    ('toobig', 'A file over 250 MB', 'Request link (/r/)', 'Turned away when chosen, naming the limit', 'client', st_too_big),
    ('sending', 'Encrypting and uploading', 'Request link (/r/)', 'Progress in words, and the button says what is happening', 'client', st_sending),
    ('failed', 'Could not send', 'Request link (/r/)', 'Keep what they typed, and offer the same button again', 'client', st_could_not_send),
    ('sent', 'Sent to Jiffi', 'Request link (/r/)', 'Say who can open it, and for how long', 'client', st_sent),
    ('usedup', 'Request used up', 'Request link (/r/)', 'Say why, and what to do if they never answered it', 'client', st_used_up),
    ('incomplete', 'Incomplete link', 'Request or secret link', 'Say how to get the whole link', 'client', st_incomplete),
    ('reveal', 'Ready to reveal', 'Secret link (/v/)', 'Nothing opens until they press Reveal', 'client', st_reveal),
    ('passphrase', 'Passphrase needed', 'Secret link (/v/)', 'Say where the passphrase comes from', 'client', st_passphrase),
    ('gone', 'Secret gone', 'Secret link (/v/)', 'Say why it is gone, and what to do if they never opened it', 'client', st_gone),
    ('interrupted', 'Download interrupted', 'File link (/f/)', 'Blame the connection, never the person, and offer Try again', 'client', st_interrupted),
    ('empty', 'My secrets, first use', 'My secrets', 'Say what shows up here, and where it is kept', 'staff', st_empty),
    ('entries', 'My secrets, with entries', 'My secrets', 'Each status a word and an icon, never colour alone', 'staff', st_entries),
    ('delete', 'Delete now, confirming', 'My secrets', 'Name what goes, and that it cannot be undone', 'staff', st_delete),
]

STATES_TITLE = ('the create page signed out, with a link ready and with an answer arrived; a client answering a request, '
                'with nothing to send, a file over 250 MB, uploading, a failed send, sent, used up and an incomplete link; '
                'a secret ready to reveal, needing a passphrase and gone; a download interrupted; and My secrets at first use, '
                'with entries and confirming a delete')

def states_1440():
    html = HEAD.replace('__TITLE__', 'Secure share, states')
    html += '<x-import component-from-global-scope="Jiffi.Root" theme="{{theme}}">\n'
    html += ('<main style="width: 1440px; box-sizing: border-box; padding: 48px; display: flex; flex-direction: column; gap: 32px; background: var(--canvas); color: var(--text); font-family: var(--font-sans);">\n'
             '<header style="display: flex; flex-direction: column; gap: 8px;"><h1 class="type-display text-text-strong" style="margin: 0;">Secure share, states</h1>'
             f'<p class="type-body text-text-muted" style="margin: 0; max-width: var(--measure);">The states a client and Jiffi staff meet: {STATES_TITLE}. Sample names are in brackets.</p></header>\n'
             '<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 48px 32px; align-items: start;">\n')
    for key, cap, page, rule, kind, build in STATES:
        html += (f'<section aria-label="{cap}" style="display: flex; flex-direction: column; gap: 12px; min-width: 0;">'
                 f'<div style="display: flex; flex-direction: column; gap: 2px;"><h2 class="type-heading-lg text-text-strong" style="margin: 0;">{cap}</h2>'
                 f'<p class="type-meta text-text-muted" style="margin: 0;">{page}. {rule}.</p></div>'
                 '<div style="display: flex; flex-direction: column; gap: 16px; padding: 8px 0 0; border-top: 1px solid var(--line); background: var(--canvas);">'
                 + product_header(kind, False) + build(False) + '</div></section>\n')
    html += '</div>\n</main>\n</x-import>\n'
    html += SCRIPT.replace('__W__', '1440').replace('__H__', '7200')
    return html

def frame(width, height, kind, inner):
    # The frame grows with its state (min-height is the device), so nothing is cut off or scrolled away.
    phone = width < 640
    pad = 16 if phone else 24
    return (f'<div style="width: {width}px; min-height: {height}px; display: flex; flex-direction: column; background: var(--canvas); color: var(--text); font-family: var(--font-sans); outline: 1px solid var(--line);">'
            f'<div style="flex-shrink: 0; width: 100%; max-width: {640 + 2 * pad}px; margin: 0 auto; padding: {12 if phone else 16}px {pad}px 0;">' + product_header(kind, phone) + '</div>'
            f'<div style="flex: 1; width: 100%; max-width: {640 + 2 * pad}px; margin: 0 auto; padding: {16 if phone else 24}px {pad}px 0; display: flex; flex-direction: column; justify-content: space-between; gap: 32px;">'
            + '<div>' + inner + '</div>' + footer() + '</div></div>')

def states_strip(width):
    phone = width < 640
    fh = {820: 1180, 390: 844}[width]
    gap = 40 if phone else 80
    cols = 8 if phone else 4
    board_w = cols * width + (cols - 1) * gap
    rows = -(-len(STATES) // cols)
    root_attrs = 'theme="{{theme}}"' + (' touch="{{yes}}"' if phone else '')
    html = HEAD.replace('__TITLE__', 'Secure share, states' + (' on a phone' if phone else ' at 820'))
    html += f'<x-import component-from-global-scope="Jiffi.Root" {root_attrs}>\n'
    html += (f'<main style="width: {board_w}px; box-sizing: border-box; display: flex; flex-direction: column; gap: 24px; background: var(--canvas); color: var(--text); font-family: var(--font-sans);">\n'
             '<header style="display: flex; flex-direction: column; gap: 8px; padding-top: 8px;">'
             f'<h1 class="type-display text-text-strong" style="margin: 0;">Secure share, states {"on a phone" if phone else "at 820"}</h1>'
             f'<p class="type-body text-text-muted" style="margin: 0; max-width: var(--measure);">{STATES_TITLE[0].upper() + STATES_TITLE[1:]}. Sample names are in brackets.</p></header>\n'
             f'<div style="display: grid; grid-template-columns: repeat({cols}, {width}px); gap: 56px {gap}px; align-items: start;">\n')
    for key, cap, page, rule, kind, build in STATES:
        html += (f'<section aria-label="{cap if cap.startswith(page) else page + ", " + cap[0].lower() + cap[1:]}" style="width: {width}px; display: flex; flex-direction: column; gap: 8px;">'
                 f'<div style="min-height: {88 if phone else 48}px; display: flex; flex-direction: column; gap: 2px;">'
                 f'<h2 class="type-heading text-text-strong" style="margin: 0;">{cap if cap.startswith(page) else page + ", " + cap[0].lower() + cap[1:]}</h2>'
                 f'<p class="type-meta text-text-muted" style="margin: 0;">{rule}</p></div>'
                 + frame(width, fh, kind, build(phone)) + '</section>\n')
    html += '</div>\n</main>\n</x-import>\n'
    est = rows * (fh + 400) + (rows - 1) * 56 + 160
    html += SCRIPT.replace('__W__', str(board_w)).replace('__H__', str(est))
    return html

# The heights `brandi product boards --heights` measured, so a regeneration keeps each $preview in step with canvas.json.
PREVIEW_H = {'OnetimeCreate390.dc.html': 853, 'OnetimeStates1440.dc.html': 6308, 'OnetimeStates820.dc.html': 6606, 'OnetimeStates390.dc.html': 3691}

def write(name, html):
    import re
    if name in PREVIEW_H:
        html = re.sub(r'("\$preview":\{"width":\d+,"height":)\d+', lambda m: m.group(1) + str(PREVIEW_H[name]), html)
    with open(os.path.join(CANVAS, name), 'w') as f:
        f.write(html)
    print('wrote', name, len(html))

write('OnetimeCreate1440.dc.html', create_board(1440))
write('OnetimeCreate820.dc.html', create_board(820))
write('OnetimeCreate390.dc.html', create_board(390))
write('OnetimeStates1440.dc.html', states_1440())
write('OnetimeStates820.dc.html', states_strip(820))
write('OnetimeStates390.dc.html', states_strip(390))
