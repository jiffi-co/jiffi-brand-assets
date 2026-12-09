// Jiffi SaaS template components 0.1.0: types as docs, generated from each component's definition by brandi product bundle.
// Mount on a canvas with component-from-global-scope="Jiffi.<Export>", inside Jiffi.Root. React 18 comes from the page.
import type { ComponentType, MouseEventHandler, ReactElement, ReactNode, Ref, RefObject } from "react"

declare namespace Jiffi {
  type IconName = "Archive" | "ArrowDown" | "ArrowLeft" | "ArrowRight" | "ArrowRightLeft" | "ArrowUp" | "ArrowUpDown" | "ArrowUpRight" | "AtSign" | "Ban" | "Bell" | "BellOff" | "Bold" | "Book" | "BookOpen" | "Bookmark" | "Bot" | "Box" | "Briefcase" | "Building2" | "Calculator" | "Calendar" | "CalendarCheck" | "CalendarClock" | "CalendarDays" | "CalendarRange" | "Camera" | "Car" | "ChartBarDecreasing" | "ChartBarStacked" | "ChartColumn" | "ChartLine" | "ChartPie" | "Check" | "CheckCheck" | "ChevronDown" | "ChevronLeft" | "ChevronRight" | "ChevronUp" | "ChevronsLeft" | "ChevronsRight" | "ChevronsUpDown" | "Circle" | "CircleAlert" | "CircleCheck" | "CircleDashed" | "CircleDot" | "CircleHelp" | "CircleMinus" | "CirclePause" | "CirclePlay" | "CircleSlash" | "CircleStop" | "CircleX" | "Clipboard" | "ClipboardCheck" | "ClipboardList" | "Clock" | "Cloud" | "CloudOff" | "Code" | "Cog" | "Columns3" | "Command" | "Copy" | "CornerDownRight" | "CreditCard" | "Database" | "DollarSign" | "Download" | "Ellipsis" | "EllipsisVertical" | "ExternalLink" | "Eye" | "EyeOff" | "File" | "FileCheck" | "FilePlus" | "FileText" | "FileUp" | "Files" | "Filter" | "Flag" | "FlaskConical" | "Folder" | "FolderOpen" | "Gift" | "GitBranch" | "Globe" | "GraduationCap" | "Grid3x3" | "GripVertical" | "Hash" | "Headphones" | "Heart" | "History" | "House" | "Image" | "Inbox" | "Info" | "Kanban" | "Key" | "KeyRound" | "Keyboard" | "Languages" | "Laptop" | "Layers" | "LayoutDashboard" | "LayoutGrid" | "LifeBuoy" | "Lightbulb" | "Link" | "List" | "ListChecks" | "ListFilter" | "LoaderCircle" | "Lock" | "LogIn" | "LogOut" | "Mail" | "MailOpen" | "Map" | "MapPin" | "Maximize2" | "Megaphone" | "Menu" | "MessageCircle" | "MessageSquare" | "MessagesSquare" | "Mic" | "MicOff" | "Minimize2" | "Minus" | "Monitor" | "Moon" | "Package" | "PanelLeft" | "PanelRight" | "Paperclip" | "Pause" | "Pencil" | "Percent" | "Phone" | "PiggyBank" | "Pin" | "Play" | "Plus" | "Printer" | "QrCode" | "Receipt" | "RefreshCw" | "Repeat" | "Reply" | "RotateCcw" | "Route" | "Save" | "Scale" | "Scissors" | "Search" | "Send" | "Server" | "Settings" | "Share2" | "Shield" | "ShieldCheck" | "ShoppingCart" | "SlidersHorizontal" | "Smartphone" | "Sparkles" | "Square" | "SquareCheck" | "SquarePen" | "Star" | "Store" | "Sun" | "Table2" | "Tablet" | "Tag" | "Target" | "Terminal" | "ThumbsDown" | "ThumbsUp" | "Ticket" | "Timer" | "Trash2" | "TrendingDown" | "TrendingUp" | "TriangleAlert" | "Truck" | "Undo2" | "Unlock" | "Upload" | "User" | "UserCheck" | "UserPlus" | "UserX" | "Users" | "Video" | "Wallet" | "WandSparkles" | "Wifi" | "WifiOff" | "Workflow" | "Wrench" | "X" | "Zap"
  type NumberStyle = "number" | "currency" | "compact" | "compact-currency" | "percent" | "points" | "hours"
  const ICON_NAMES: readonly IconName[]
  const NUMBER_STYLES: readonly NumberStyle[]
  function formatNumber(value: number | string | null | undefined, style?: NumberStyle, options?: { locale?: string; currency?: string; digits?: number }): string
  type TimeStyle = { minutes: ":" | "."; onTheHour: "keep" | "drop"; space: boolean }
  /** A time, from a Date or minutes after midnight, written the way the brand writes times. */
  function formatTime(value: Date | number, options?: { locale?: string; time?: TimeStyle; onTheHour?: "keep" | "drop" }): string
  /** A span of time joined with "to", sharing its am or pm: 8 to 10 am, 11am to 10.30pm. */
  function formatTimeRange(a: Date | number, b: Date | number, options?: { locale?: string; time?: TimeStyle; onTheHour?: "keep" | "drop" | "pair" }): string
  /** The brand the bundle was built with: its name, marks and logo rules. */
  const BRAND: { name: string } & Record<string, unknown>
  /** The product's name and language, and how its lockup is set. */
  const PRODUCT: { name: string; lang: string; railTone: "light" | "dark"; lockupName: "label" | "eyebrow" }

  /** Sections that open and close in place: help, frequently asked questions, long settings. */
  interface AccordionProps {
    /** The sections, as data. A string's content becomes a paragraph capped at the measure. */
    items?: { id: string; title: string; content: ReactNode }[]
    /** The ids of the sections open at first. */
    defaultOpen?: string[]
    /** Each section header's heading level, so no page skips one. Default 3. */
    headingLevel?: 2 | 3 | 4 | 5 | 6
    children?: ReactNode
    className?: string
  }
  const Accordion: ComponentType<AccordionProps>
  type AIAnswerSource = { label: ReactNode; icon?: IconName; href: string }

  /** What the assistant made, or is making: who made it, the question, its steps, the answer, its sources, its status and the person's next move. */
  interface AIAnswerProps {
    /** What the person asked, shown in full. It is the answer's heading. */
    question: ReactNode
    /** The question's heading level, so no page skips one. Default 3. */
    headingLevel?: 2 | 3 | 4 | 5 | 6
    /** Who made it: the assistant, or the product's own name for it. Default "Assistant". */
    name?: string
    /** The answer. Plain text becomes a paragraph capped at the measure. */
    children?: ReactNode
    /** Where its figures came from: { label, icon, href }, shown as Source chips once it finishes. Every figure has one. */
    sources?: AIAnswerSource[]
    /** What to check first: "Check [the March payments] first." "The assistant can be wrong." always follows it. */
    caveat?: ReactNode
    /** One step of work, named: "Reading [12] invoices…". Shown as a Thinking line while it works. */
    thinking?: ReactNode
    /** More than one step of work: { label, status, detail }, shown as AISteps. */
    steps?: AIStep[]
    /** The steps' folded line once they finish. */
    stepsTitle?: ReactNode
    /** The answer is still arriving: it ends in a caret, and the status, sources, suggestions and actions wait. Default false. */
    streaming?: boolean
    /** Shows Stop at the end of the status line while it works. Inside an AskPanel with onStop, Stop is the composer's instead. */
    onStop?: () => void
    /** Stop's label. Default "Stop". */
    stopLabel?: string
    /** Drafted (Use this, Edit and Discard) or Answered (the actions it leads to). Stopped keeps what it found. failed sets Failed for you. Default "Drafted". */
    status?: "Drafted" | "Answered" | "Stopped" | "Failed"
    /** The person's next move, as Buttons or data, at the default size. Only the newest answer's main action is primary, and none while a proposal waits. */
    actions?: ReactNode | FeedbackAction[]
    /** Up to three follow-ups in the person's words, each under about 60 characters, as quiet buttons. */
    suggestions?: string[]
    /** Called with the follow-up the person pressed, to ask it. */
    onSuggest?: (suggestion: string) => void
    /** What failed, naming the system: "Couldn't reach [accounting system]." It reads Failed, drops the caveat and the follow-ups, and offers one Try again. */
    failed?: ReactNode
    /** One Try again in the footer after a failure. Focus moves to the step being retried, or the question. */
    onRetry?: () => void
    /** Try again's label. Default "Try again". */
    retryLabel?: string
    className?: string
  }
  const AIAnswer: ComponentType<AIAnswerProps>

  /** One line on a draft: who asked the assistant for it, how the brand check went, and who edited it since. */
  interface AIDraftedMarkerProps {
    /** The person who asked for the draft. */
    name?: string
    /** An auto-draft has no one who asked: what started it takes the name's place, "a new enquiry arrived". */
    trigger?: ReactNode
    /** How the brand check went. none where no brand check applies, such as a shift note or an incident summary: the line then says only who drafted it. Default "not-run". */
    check?: "passed" | "issues" | "checking" | "not-run" | "none"
    /** How many issues the check found. */
    issues?: number
    /** Where the issues are listed. The line links to them, and the link names what it opens. */
    issuesHref?: string
    /** Who edited the draft since. The product runs the check again. */
    editedBy?: string
    /** The id of the draft it labels: the marker becomes that item's description, read with it. */
    describes?: string
    children?: ReactNode
    className?: string
  }
  const AIDraftedMarker: ComponentType<AIDraftedMarkerProps>
  type AIProposalItem = { title: ReactNode; meta?: ReactNode; badge?: string | { label: string; tone?: "success" | "warning" | "danger" | "info" | "ai" | "highlight" | "neutral" } }

  /** The assistant asks before it acts, and nothing happens until a person presses the button. */
  interface AIProposalProps {
    /** A question with the thing and the count: "Send reminders for 2 invoices?" It is the card's heading and names it. */
    title: ReactNode
    /** What the person asked, in their own words, when the proposal stands apart from the answer it came from. It shows under the title as "You asked: [question]", so it is never the assistant's question: that is the title. */
    question?: ReactNode
    /** Why the assistant proposes it, with a Source on every figure. */
    children?: ReactNode
    /** Every record it will touch: { title, meta, badge }. Five show; the rest are counted in the note. */
    items?: AIProposalItem[]
    /** The line under the records while it asks. Default "Nothing happens until you press [confirmLabel].". */
    note?: ReactNode
    /** It deletes, or does something that cannot be undone: the action takes the danger style. Default false. */
    danger?: boolean
    /** The title's heading level, so no page skips one. 4 inside an answer. Default 3. */
    headingLevel?: 2 | 3 | 4 | 5 | 6
    /** The verb and the count: "Send 2 reminders". The only primary on screen while it waits. Default "Approve". */
    confirmLabel?: string
    /** Approves the action. */
    onConfirm?: () => void
    /** Shows Edit, which opens the draft. Without it there is no Edit, on a board too: a board that draws Edit passes a handler from its logic. */
    onEdit?: () => void
    /** Edit's label. Default "Edit". */
    editLabel?: string
    /** Shows Not now. Without it there is no Not now, on a board too. It can be undone with onUndo. */
    onDismiss?: () => void
    /** Not now's label. Default "Not now". */
    dismissLabel?: string
    /** One Try again after a failure, a secondary button. */
    onRetry?: () => void
    /** Try again's label. Default "Try again". */
    retryLabel?: string
    /** Shows Undo after Not now, in the dismissed state only. Done shows no Undo, even with onUndo: an action already taken is undone where the product can reverse it, never from here. */
    onUndo?: () => void
    /** Undo's label. Default "Undo". */
    undoLabel?: string
    /** The rule behind the action, in plain words, shown before anyone saves it: "When an invoice is [14] days overdue, send a reminder." */
    rule?: ReactNode
    /** Shows Approve as a rule, a secondary button: the assistant can then act on that rule, and a RuleLine marks what it changed. */
    onApproveRule?: () => void
    /** Its label. Default "Approve as a rule". */
    ruleLabel?: string
    /** Shown as Needs you, In progress, Done, Failed and Not done: fixed words, which the written system's status table carries. Set it to show any state in place, for a design. Default "asking". */
    state?: "asking" | "working" | "done" | "failed" | "dismissed"
    /** What happened, naming the system: "Sent 2 reminders by [email system]." While it works, the work: "Sending 2 reminders…". */
    result?: ReactNode
    className?: string
  }
  const AIProposal: ComponentType<AIProposalProps>
  type AIStep = { label: ReactNode; status: "done" | "running" | "waiting" | "failed" | "skipped" | "approval"; detail?: ReactNode }

  /** What the assistant is doing, step by step, and how each step went: open while it works, folded to one line once it has finished. */
  interface AIStepsProps {
    /** The steps in order: { label, status, detail }. status is done, running, waiting (not started yet), failed, skipped, or approval (the step that would act, waiting for a person). */
    steps: AIStep[]
    /** The folded line once the run has finished: "Checked [12] invoices in [accounting system]". It never hides a failure or a stop. */
    title?: ReactNode
    /** Open at first. By default it is open while it works and folded once it has finished. */
    defaultOpen?: boolean
    /** Shows Try again on the failed step. Focus then moves to that step. */
    onRetry?: () => void
    /** Try again's label. Default "Try again". */
    retryLabel?: string
    /** The person stopped the run: the steps say where. Default false. */
    stopped?: boolean
    /** true says the start, a failure, a stop and the end. false inside something with a status line of its own (AIAnswer), which says them instead. Default true. */
    announceEnd?: boolean
    children?: ReactNode
    className?: string
  }
  const AISteps: ComponentType<AIStepsProps>
  type FeedbackAction = { label: string; variant?: "primary" | "secondary" | "ghost" | "brand" | "danger" | "danger-solid" | "link"; icon?: IconName; href?: string; onClick?: () => void }

  /** A message inside a page or card: what happened, what it means, what to do. */
  interface AlertProps {
    /** What kind of message it is. Each tone has its own icon, so colour is never the only signal. See Tones. Default "neutral". */
    tone?: "neutral" | "info" | "success" | "warning" | "danger" | "ai"
    /** What happened, in a few words. */
    title?: ReactNode
    /** What it means and what to do. */
    children?: ReactNode
    /** Replaces the tone's icon with a more specific one: Lock for read only, WifiOff for offline. */
    icon?: IconName
    /** Buttons, or the same as data ({ label, variant, icon, href, onClick }) so a board can pass them. Under the text below 640px of the alert's width, beside it from 640px. */
    actions?: ReactNode | FeedbackAction[]
    /** Shows a dismiss button. Focus then moves on to the next control, never the page body. */
    onDismiss?: () => void
    /** The dismiss button's accessible name. Default "Dismiss: [title]". */
    dismissLabel?: string
    /** Pass status for a problem already showing when the page loads, so a screen reader does not interrupt with it on every visit. Default alert for danger and warning, status for the rest. */
    role?: "alert" | "status"
    className?: string
  }
  const Alert: ComponentType<AlertProps>

  /** The frame of every product: a skip link, the canvas, the rail and the main column. */
  interface AppShellProps {
    /** A Sidebar. It is the rail from 1024px, and the drawer's contents under that. Built in the board's script on a canvas. */
    sidebar?: ReactNode
    /** The product's name, for the lockup in the top bar under 1024px. Default the name in lib/product.ts. */
    product?: string
    /** Where the top bar's lockup links. */
    home?: string
    /** Controls the drawer, with onNavOpenChange. Leave both out and the menu button opens it. */
    navOpen?: boolean
    /** Called as the drawer opens and closes. */
    onNavOpenChange?: (open: boolean) => void
    /** Draws the drawer open in place, for a design on a canvas: a still picture with no live layer, so the board keeps its Escape key and its tab order. Default false. */
    navInline?: boolean
    /** Replaces the top bar, for a detail screen: a PhoneTopBar with Back and the screen's title. */
    topBar?: ReactNode
    /** A PhoneTabBar for the foot under 640px. With one, PageHeader's primary stays in the header. */
    tabBar?: ReactNode
    /** The main region's id, which the skip link and route focus target. One per page. Default "main". */
    mainId?: string
    /** A PageHeader, then panes and cards. The column scrolls; the rail stays put. */
    children?: ReactNode
    className?: string
  }
  const AppShell: ComponentType<AppShellProps>

  /** Search and ask in one field, on Home: records, people, actions, or a question for the assistant. */
  interface AskBarProps {
    /** On Home, what can be found, in the product's words. It is a hint, not the field's name. Default "Search or ask". */
    placeholder?: string
    /** The field's accessible name. The placeholder by default. */
    label?: string
    /** The button's label. Default "Ask". */
    action?: string
    /** Shows the key and lets Cmd K (Ctrl K off Apple devices) focus the field, even from another field. Default true. */
    shortcut?: boolean
    /** Called with the question on Enter or Ask. The field then empties. */
    onAsk?: (question: string) => void
    /** The question already typed. */
    defaultValue?: string
    /** The answers, oldest first. The bar and the answers share one column no wider than 880px, newest last, and focus moves to each new answer. */
    children?: ReactNode
    className?: string
  }
  const AskBar: ComponentType<AskBarProps>

  /** The assistant's docked panel: a thread of answers, the empty state and the composer, beside the page and never in front of it. */
  interface AskPanelProps {
    /** The panel's name: the assistant, or the product's own name for it. It names the panel's region. Default "Assistant". */
    title?: string
    /** The title's heading level, so no page skips one. Default 2. */
    headingLevel?: 2 | 3 | 4
    /** The thread, oldest first: AIAnswers, with any AIProposal inside the answer it belongs to. */
    children?: ReactNode
    /** The empty thread's title: "Morning, [Sam]". Default "No questions yet". */
    greeting?: ReactNode
    /** Up to three questions for an empty thread, as quiet buttons. A viewer sees none that create anything. */
    suggestions?: string[]
    /** Called with the suggestion the person pressed, to ask it. */
    onSuggest?: (suggestion: string) => void
    /** Called with the question on Enter or Ask. Focus then moves to the new answer. */
    onSend?: (question: string) => void
    /** An answer is running: Ask becomes Stop. Default false. */
    working?: boolean
    /** Stops the running answer. Focus moves to its "Stopped at step N of M" line. The answers inside show no Stop of their own. */
    onStop?: () => void
    /** Stop's label. Default "Stop". */
    stopLabel?: string
    /** The composer's button. Ask, as AskBar says it: Send is for what a person sends out. Default "Ask". */
    sendLabel?: string
    /** What the composer is for: its accessible name. Default "Ask the assistant". */
    composerLabel?: string
    /** An example question, never an instruction. */
    placeholder?: string
    /** Shows a close button and lets Escape close the panel. Focus goes back to what opened it. */
    onClose?: () => void
    /** The close button's name. Default "Close the assistant". */
    closeLabel?: string
    /** Moves focus to the composer when it opens, for a panel a person just opened. Leave it off for a panel open when the page loads. Default false. */
    autoFocus?: boolean
    className?: string
  }
  const AskPanel: ComponentType<AskPanelProps>
  type AvatarStatus = "online" | "away" | "offline"

  /** A person, as a photo or initials on a tinted circle. The assistant has an avatar of its own. */
  interface AvatarProps {
    /** The person's name: their initials, and what a screen reader hears. */
    name?: string
    /** A photo. Initials show until it loads, and instead of it when it fails. */
    src?: string
    /** 24 in dense rows, 28 in lists, 32 by default, 40 in a header. Default 32. */
    size?: 24 | 28 | 32 | 40
    /** The assistant's own avatar, in the ai tone. Default false. */
    assistant?: boolean
    /** Read with the name: "[Name], online". */
    status?: "online" | "away" | "offline"
    children?: ReactNode
    className?: string
  }
  const Avatar: ComponentType<AvatarProps>

  /** Overlapping avatars for the people on a record, with "+N" past max. */
  interface AvatarGroupProps {
    /** The people on the record, in order. */
    people?: { name: string; src?: string; status?: AvatarStatus }[]
    /** How many avatars show before "+N". Default 4. */
    max?: number
    /** Every avatar's size, and the count's. Default 32. */
    size?: 24 | 28 | 32 | 40
    children?: ReactNode
    className?: string
  }
  const AvatarGroup: ComponentType<AvatarGroupProps>
  type BadgeTone = "success" | "warning" | "danger" | "info" | "ai" | "highlight" | "neutral"

  /** One or two words of state on a record, read and never pressed. */
  interface BadgeProps {
    /** What the state is to the person reading it. See Tones. Default "neutral". */
    tone?: BadgeTone
    /** A small dot in the badge's colour before the word. Default false. */
    dot?: boolean
    /** An icon before the word: a name, or true for the tone's own icon. */
    icon?: IconName | boolean
    /** 20 or 24px tall. sm in tables and dense rows. Default "md". */
    size?: "sm" | "md"
    /** A count, shown as a figure (compact from 10,000) and read with countLabel. */
    count?: number
    /** What a screen reader hears after the count: "need you" makes 3 read as "3 need you". */
    countLabel?: string
    /** One or two words, in sentence case, with no full stop. */
    children?: ReactNode
    className?: string
  }
  const Badge: ComponentType<BadgeProps>

  /** A one-line Alert across the top of the page's content: sample data, read only, a source that is down, offline. */
  interface BannerProps {
    /** As Alert. Offline is neutral. Default "neutral". */
    tone?: "neutral" | "info" | "success" | "warning" | "danger" | "ai"
    /** The state, in a few words: "[Source] is not responding". */
    title?: ReactNode
    /** The consequence, on the same line: "Invoices below are from 9:42 am." */
    children?: ReactNode
    /** Replaces the tone's icon: WifiOff for offline, Lock for read only. */
    icon?: IconName
    /** Buttons, or the same as data ({ label, variant, icon, href, onClick }). Under the text below 640px of the banner's width, beside it from 640px. */
    actions?: ReactNode | FeedbackAction[]
    /** Shows a dismiss button. Leave it out while the state still applies. */
    onDismiss?: () => void
    /** The dismiss button's accessible name. Default "Dismiss: [title]". */
    dismissLabel?: string
    /** status, because a banner is usually there on arrival. alert when it appears because something broke while the person was on the page. Default "status". */
    role?: "alert" | "status"
    className?: string
  }
  const Banner: ComponentType<BannerProps>
  type ChartSlot = 1 | 2 | 3 | 4 | 5 | 6

  /** Amounts across categories or days, grouped or stacked. */
  interface BarChartProps {
    /** One item per category or day. null or a missing key is no data: the bar is skipped, never drawn as zero. */
    data?: Array<{ label: string; value: number | null } | { label: string; values: Record<string, number | null> }>
    /** The series in `values`. Slots go series-1 to series-6 in this order, never by rank. `color` pins a slot so a thing keeps its colour. A seventh series folds into Other. `compare` draws a grey dashed marker. */
    series?: Array<{ key: string; label: string; color?: ChartSlot; compare?: boolean }>
    /** One bar per category, the series stacked in it. Only when the parts make a whole. Default false. */
    stacked?: boolean
    /** For a stack: auto names two to four stacked series beside the last bar, end names every one, none leaves it to the legend. Default "auto". */
    labels?: "auto" | "end" | "none"
    /** What the chart shows: its accessible name and the hidden table's caption. Inside a ChartFigure, the figure's heading does this. */
    title?: string
    /** The takeaway in one sentence: the chart's accessible description. Inside a ChartFigure, the figure's takeaway. */
    summary?: string
    /** loading shows a skeleton the chart's size. empty and error show their message in its place. Default "ready". */
    state?: "ready" | "loading" | "empty" | "error"
    /** What the empty state says. It shows by itself whenever there is no data. Default "No data for this period.". */
    empty?: string
    /** What the error state says. Name the system that failed and what happens next. */
    error?: string
    /** Adds Try again to the error state. */
    onRetry?: () => void
    /** The chart's height in px, category labels included. The legend sits above it. Default 240. */
    height?: number
    /** The exact style for the tooltip, the announcement and the hidden table. Default "number". */
    format?: NumberStyle
    /** The rounded style on the axis. Defaults to the compact form of format: currency becomes compact-currency, number becomes compact. */
    axisFormat?: NumberStyle
    /** The hidden table's first column heading, such as Month. Default "Category". */
    labelHeading?: string
    children?: ReactNode
    className?: string
  }
  const BarChart: ComponentType<BarChartProps>

  /** Records in columns by stage, for work that moves through steps. */
  interface BoardProps {
    /** The stages, in order. attention makes a column's count the highlight, read as 3 need you. */
    columns?: { id: string; title: string; attention?: boolean }[]
    /** The records, each naming its column. Their order in the list is their order in the column. */
    cards?: { id: string; column: string; title: string; meta?: string; badge?: { label: string; tone?: BadgeTone }; person?: string; href?: string }[]
    /** Names the board for screen readers: Jobs by stage. */
    label: string
    /** Called after a card moves, by its menu or a drag. The board shows the move at once; keep it in your data here. */
    onMove?: (move: { id: string; column: string; index: number }) => void
    /** Opens a card that has no href. The title becomes its button. */
    onOpen?: (id: string) => void
    /** What a count is read as, one and many: ["job", "jobs"]. Default ["item", "items"]. */
    noun?: [string, string]
    /** Skeleton cards in each column, said once as Loading [label]. Default false. */
    loading?: boolean
    /** The cards could not load: name the system that failed. Cards given stay, as the last good copy. */
    error?: ReactNode
    /** What an empty column says, in a dashed space a card can be dropped into. Default "Nothing here yet". */
    empty?: ReactNode
    children?: ReactNode
    className?: string
  }
  const Board: ComponentType<BoardProps>

  /** Where a record sits, for pages two or more levels deep. */
  interface BreadcrumbsProps {
    /** From the top of the product down to the current page, which comes last and needs no href. */
    items?: Array<{ label: string, href?: string }>
    children?: ReactNode
    className?: string
  }
  const Breadcrumbs: ComponentType<BreadcrumbsProps>

  /** The pressable action. */
  interface ButtonProps {
    /** What the action is to the view. See Variants. Default "secondary". */
    variant?: "primary" | "secondary" | "ghost" | "brand" | "danger" | "danger-solid" | "link"
    /** 32, 36 or 44px tall; 40, 44 or 48px on a touch screen. Default "md". */
    size?: "sm" | "md" | "lg"
    /** An icon before the label. */
    icon?: IconName
    /** An icon after the label, for a menu or a step forward. */
    iconRight?: IconName
    /** Keeps the width, shows a spinner, sets aria-busy and ignores presses. It stays focusable. Default false. */
    loading?: boolean
    /** Why it cannot be pressed yet: Confirm 2 checks first. It stays focusable and aria-disabled, says why in a tooltip and its description, and ignores presses. Prefer it to disabled. */
    disabledReason?: string
    /** Fills its container's width. Default false. */
    block?: boolean
    /** Renders a link that looks like a button. Links navigate; buttons act. */
    href?: string
    /** Faded and unpressable. Say why nearby or in a tooltip. Default false. */
    disabled?: boolean
    children?: ReactNode
    className?: string
  }
  const Button: ComponentType<ButtonProps>

  /** Related buttons with an 8px gap, wrapping on narrow screens. */
  interface ButtonGroupProps {
    /** Names the group for screen readers ([Invoice] actions). Without one it is a plain row and nothing is announced. */
    label?: string
    /** end for a footer: the primary at the right edge, and wrapped rows aligned under it. Default "start". */
    align?: "start" | "end"
    /** The Buttons, in order: secondary first, the primary last, Cancel immediately left of it. */
    children?: ReactNode
    className?: string
  }
  const ButtonGroup: ComponentType<ButtonGroupProps>

  /** The container on the canvas: a title, an optional description and actions, a body and a footer. */
  interface CardProps {
    /** Says what the card shows, in sentence case. Never a small uppercase label above it. */
    title?: ReactNode
    /** One line under the title. */
    description?: ReactNode
    /** Buttons at the top right. They stay pressable when the card is a link. */
    actions?: ReactNode
    /** A row under a hairline, on the subtle surface. */
    footer?: ReactNode
    /** An icon before the title, in the muted text colour. */
    icon?: IconName
    /** The title becomes a link that covers the card; buttons inside stay pressable. */
    href?: string
    /** A chevron at the end of the title's line, the cue that the whole card opens something, as ListRow has. Use it with href. Default false. */
    chevron?: boolean
    /** Inside a pane: no shadow. Default false. */
    flat?: boolean
    /** Lifts on hover. Default false. */
    interactive?: boolean
    /** The selected tint and a 2px edge. Say it in words in the card too. Default false. */
    selected?: boolean
    /** No body padding, for tables and lists. Default false. */
    flush?: boolean
    /** The title is an h2 by default. Its size follows the level. Default 2. */
    headingLevel?: 2 | 3 | 4
    /** The element the card is. Default "div". */
    as?: "div" | "section" | "article" | "li"
    children?: ReactNode
    className?: string
  }
  const Card: ComponentType<CardProps>

  /** The brand's character, marking a state: welcome, working, done, all caught up, nothing found, help. */
  interface CharacterProps {
    /** The moment it marks. A moment the brand's pack has no pose for renders nothing, and the words carry it. */
    pose?: "welcome" | "working" | "done" | "caught-up" | "needs-person" | "nothing-found" | "could-not-load" | "help"
    /** Height in px. The width follows the drawing, so it is never squashed. Default 96. */
    size?: number
    /** The 2D rendition, when the pack also has 3D stills. Default false. */
    flat?: boolean
    /** A gentle bob, for working and calm moments only: three swings, under five seconds, then still. It never runs under reduced motion. Default false. */
    motion?: boolean
    children?: ReactNode
    className?: string
  }
  const Character: ComponentType<CharacterProps>

  /** A chart's frame: a heading that names it, the takeaway in one sentence, the chart, and the same numbers as a hidden table. */
  interface ChartFigureProps {
    /** The heading that names the chart, in sentence case. It is the figure's accessible name, and the chart's. */
    title?: string
    /** The takeaway in one sentence: what the reader should see. It is the figure's accessible description, and the chart's. */
    summary?: string
    /** The heading's level, so no page or board skips one. Default 2. */
    headingLevel?: 2 | 3 | 4 | 5 | 6
    /** One chart: BarChart, LineChart, HBarChart or ShareBar. It takes its name and description from the figure. */
    children?: ReactNode
    className?: string
  }
  const ChartFigure: ComponentType<ChartFigureProps>

  /** A choice saved with a form. */
  interface CheckboxProps {
    /** States the outcome: Email the [client] a copy. */
    label?: ReactNode
    /** A line under the label, read with the box. */
    description?: ReactNode
    /** Ticked, when the page holds it. */
    checked?: boolean
    /** Ticked to start with, when the Checkbox holds it. */
    defaultChecked?: boolean
    /** Called with the new state. */
    onChange?: (checked: boolean) => void
    /** Some selected: a dash, read as mixed. Its parent decides when it ends. Default false. */
    indeterminate?: boolean
    /** Faded and unchangeable. Say why in the description. Default false. */
    disabled?: boolean
    /** Must be ticked before the form saves. Default false. */
    required?: boolean
    /** What is wrong and how to fix it, with an icon. Announced when it appears. */
    error?: ReactNode
    children?: ReactNode
    className?: string
  }
  const Checkbox: ComponentType<CheckboxProps>

  /** One option from a long or searchable list, including options fetched as the person types. */
  interface ComboboxProps {
    /** The options. Past about 15, a Combobox replaces a Select. A description sits under its label in the list only. */
    options?: Array<string | { value: string; label: string; description?: string; icon?: IconName; disabled?: boolean }>
    /** The chosen option, when the page holds it. */
    value?: string
    /** The option chosen to start with, when the Combobox holds it. */
    defaultValue?: string
    /** Called with the chosen option's value, or an empty string when the field is cleared. */
    onChange?: (value: string) => void
    /** Called as the person types, to fetch options. Pair it with filter={false} when the options come back already filtered. */
    onInputChange?: (text: string) => void
    /** Filters the options to what is typed, ignoring case and accents. Off when the product filters them itself. Default true. */
    filter?: boolean
    /** Options are being fetched: the list says Searching. Default false. */
    loading?: boolean
    /** Says what to type: Type a [supplier] name. Never Select... */
    placeholder?: string
    /** What the list says when nothing matches. By default it repeats what was typed and suggests fewer letters. */
    emptyText?: string
    /** The text typed to start with. On a board, with open, it shows the list filtered to it. */
    query?: string
    /** Design mode: draws the list open in place, for a board. It takes no focus and blocks nothing. Never in a product. Default false. */
    open?: boolean
    /** An icon at the start of the field, such as Search or User. */
    icon?: IconName
    /** 32, 36 or 44px tall; 40, 44 or 48px on a touch screen, with 16px text there. Default "md". */
    size?: "sm" | "md" | "lg"
    /** A danger edge that stays danger when focused. Inside a Field, its error sets this. Default false. */
    invalid?: boolean
    /** Faded and closed. Say why in the Field's hint. Default false. */
    disabled?: boolean
    /** Must be chosen before the form saves. Inside a Field, the Field's required sets it. Default false. */
    required?: boolean
    /** The form field's name: a hidden input carries the chosen value, for a native form post. */
    name?: string
    /** The input's id. Inside a Field, the Field gives one. */
    id?: string
    /** The name of a Combobox outside a Field. A board writes aria-label, which arrives as ariaLabel; both work. */
    ariaLabel?: string
    /** Or the id of visible text that names it, outside a Field (aria-labelledby in a product). */
    ariaLabelledby?: string
    children?: ReactNode
    className?: string
  }
  const Combobox: ComponentType<ComboboxProps>
  type CommandAction = { label: string; icon?: IconName; description?: string; keywords?: string[]; shortcut?: string; meta?: string; onSelect?: () => void }

  /** The palette: jump to any record, run an action or ask the assistant, from anywhere, on Cmd or Ctrl K. */
  interface CommandMenuProps {
    /** Each item is { label, icon, description, keywords, shortcut, meta, onSelect }. Groups in this order: Jump to, Actions. */
    groups?: Array<{ label: string; items: CommandAction[] }>
    /** "Search" when there is no onAsk, so the field promises nothing it cannot do. Default "Search or ask". */
    placeholder?: string
    /** The words each opening starts with, for a design on a canvas. Without it, every opening starts empty. */
    query?: string
    /** Called with the result that ran, after its own onSelect. The shell navigates here and closes the phone drawer. */
    onSelect?: (item: CommandAction) => void
    /** Escape, the scrim and running a result call it. */
    onClose?: () => void
    /** The line shown when nothing matches and there is no onAsk. */
    emptyText?: string
    /** Wires the assistant: an Ask result comes last, and Enter asks when nothing else matches. */
    onAsk?: (query: string) => void
    /** Opens it near the top of the page as a dialog that holds focus. Without it, it sits in place. Default false. */
    modal?: boolean
    /** Shows the modal palette. The shell owns the state, and binds Cmd or Ctrl K. For a design on a canvas, leave modal off and the palette draws in place. Default false. */
    open?: boolean
    /** Names the search field and the dialog. Default "Search". */
    label?: string
    /** Where focus goes on close when nothing had focus as it opened, as when a shortcut opened it. */
    returnFocus?: RefObject<HTMLElement>
    children?: ReactNode
    className?: string
  }
  const CommandMenu: ComponentType<CommandMenuProps>
  type ConversationMessage = { id: string; author: string; text: ReactNode; time: string; dateTime?: string; own?: boolean; assistant?: boolean; unread?: boolean; status?: "sending" | "sent" | "failed"; avatar?: string }

  /** Messages between people, with a composer: support, comments and messaging. */
  interface ConversationProps {
    /** The messages, oldest first: { id, author, text, time, dateTime, own, assistant, unread, status, avatar }. */
    messages: ConversationMessage[]
    /** Names the thread: "Messages with [Northside Plumbing]". */
    label: string
    /** What the reply is for, as the composer's label: "Reply to [Jo Ellis]". Default "Message". */
    composerLabel?: string
    /** An example, never an instruction. */
    placeholder?: string
    /** Called with the text on Send, or Cmd or Ctrl Enter. Enter adds a line. Focus stays in the composer. */
    onSend?: (text: string) => void
    /** Send's label. Default "Send". */
    sendLabel?: string
    /** Sends a failed message again. Focus moves to the message. */
    onRetry?: (id: string) => void
    /** Try again's label. Default "Try again". */
    retryLabel?: string
    /** The thread is loading: skeletons, and one polite status. Default false. */
    loading?: boolean
    /** What shows when nothing has been said yet. Default "No messages yet". */
    empty?: ReactNode
    /** The thread could not load: say which system failed. Any messages given stay, as the last good copy. */
    error?: ReactNode
    /** A reply the assistant drafted, in the one composer to check, edit and send, marked as drafted until it is sent. Never a second composer or a second Send: a run drew both, and nobody could tell which sent the draft. */
    draft?: { text: string; name?: string; trigger?: ReactNode; check?: "passed" | "issues" | "checking" | "not-run" }
    children?: ReactNode
    className?: string
  }
  const Conversation: ComponentType<ConversationProps>
  type DataTableColumn = { key: string; label: string; type?: "text" | "strong" | "stack" | "person" | "badge" | "tags" | NumberStyle | "delta" | "progress" | "actions"; sortable?: boolean; align?: "start" | "end"; width?: number | string; wrap?: boolean; maxWidth?: number | string; empty?: string; items?: Array<{ label: string; icon?: IconName; danger?: boolean; disabled?: boolean; onSelect?: (row: Record<string, unknown>) => void } | "separator" | { group: string }> | ((row: Record<string, unknown>) => Array<{ label: string; icon?: IconName; danger?: boolean; disabled?: boolean; onSelect?: (row: Record<string, unknown>) => void } | "separator" | { group: string }>); render?: (row: Record<string, unknown>) => ReactNode; phone?: "meta" | "labelled" | "badge" | "action" | "hidden"; format?: NumberStyle; goodWhen?: "up" | "down" | "neither"; max?: number; editable?: boolean; validate?: (value: string, row: Record<string, unknown>) => string | null | undefined }

  /** Records in rows and columns, declared by column type, so a design and the product share one definition. */
  interface DataTableProps {
    /** Each { key, label, type, sortable, align, width, wrap, maxWidth, empty, items, render, phone, format, goodWhen, max, editable, validate }. See Column types. */
    columns: DataTableColumn[]
    /** Plain data, as an API returns it. A value of the wrong shape reads as missing; it never breaks the table. */
    rows: Array<Record<string, unknown>>
    /** Names the table for screen readers: what the rows are. Also the name of its scroll region. */
    caption: string
    /** What one row is and what several are ({ one: "issue", other: "issues" }), for the count a toolbar with no filters shows. Rows otherwise. */
    noun?: { one: string; other: string }
    /** The field that keys each row. Default "id". */
    rowKey?: string
    /** The column that names a row, the first by default. It holds the row's link or button, and titles the row on a phone. */
    labelKey?: string
    /** A checkbox on every row and in the head. Shift selects a run. Selecting a row never opens it. Default false. */
    selectable?: boolean
    /** The selection, when the page keeps it. Rows that leave the screen leave it. */
    selectedKeys?: string[]
    /** The first selection, when the table keeps it. */
    defaultSelected?: string[]
    /** Called with the keys of the selected rows on screen. */
    onSelectionChange?: (keys: string[]) => void
    /** Sorted by the server: pass the sort, and change it in onSortChange. */
    sort?: { key: string; direction: "ascending" | "descending" } | null
    /** Sorted here, starting from this. */
    defaultSort?: { key: string; direction: "ascending" | "descending" }
    /** Called when a head is pressed. */
    onSortChange?: (sort: { key: string; direction: "ascending" | "descending" }) => void
    /** 48px rows, or 40px. One density per table, never tighter than compact. Default "comfortable". */
    density?: "comfortable" | "compact"
    /** The rows scroll under a head that sticks. px, or any CSS length. */
    maxHeight?: number | string
    /** Under the rows, on the subtle surface: put Pagination here. */
    footer?: ReactNode
    /** A totals row under the rows, in their columns: plain data, like a row, with the naming column saying what it totals (Total, 6 invoices). It stays last whatever the sort, is never selected, and a cell it leaves out stays blank. On a phone it closes the list, each figure named. */
    totals?: Record<string, unknown>
    /** A Toolbar above the table. Selecting rows hands it the count, and its bulk actions get the keys of the selected rows on screen. With no filters (children) it shows how many rows there are, in the table's noun, until rows are selected; summary replaces that, for a table showing one page of many. */
    toolbar?: { label: string; bulkActions?: Array<{ label: string; icon?: IconName; variant?: "secondary" | "primary" | "danger"; disabled?: boolean; onSelect?: (keys: string[]) => void }>; children?: ReactNode; summary?: ReactNode; sticky?: boolean }
    /** The head stays; the rows wait as skeletons, and the table says it is loading. Default false. */
    loading?: boolean
    /** How many skeleton rows stand in. Default 5. */
    loadingRows?: number
    /** Replaces the rows when they could not load, keeping the head. Name the system that failed. */
    error?: ReactNode | { title: ReactNode; description?: ReactNode; actions?: FeedbackAction[] }
    /** Adds Try again to the error. */
    onRetry?: () => void
    /** Replaces the rows when there are none, keeping the head and the toolbar. "No [caption] yet." by default. */
    empty?: ReactNode | { title: ReactNode; description?: ReactNode; actions?: FeedbackAction[] }
    /** Opens a row: the naming cell becomes the row's button, and a press anywhere else on the row opens it too. */
    onRowClick?: (row: Record<string, unknown>) => void
    /** Opens a row: the naming cell becomes the row's link. */
    rowHref?: (row: Record<string, unknown>) => string | undefined
    /** Saves an editable cell (EditableCell). Return or resolve a message when the save failed. */
    onCellSave?: (row: Record<string, unknown>, key: string, value: string) => void | string | null | undefined | Promise<void | string | null | undefined>
    /** The level of an empty or error state's title. Default 3. */
    headingLevel?: 2 | 3 | 4 | 5 | 6
    children?: ReactNode
    className?: string
  }
  const DataTable: ComponentType<DataTableProps>

  /** A date, typed in the market's format or chosen from a calendar. */
  interface DatePickerProps {
    /** The chosen date as yyyy-mm-dd, when the page holds it. */
    value?: string
    /** The date to start with, as yyyy-mm-dd, when the DatePicker holds it. */
    defaultValue?: string
    /** Called with the chosen date as yyyy-mm-dd, or an empty string when the field is cleared. */
    onChange?: (value: string) => void
    /** The earliest date that can be chosen, as yyyy-mm-dd. Earlier days are struck through and cannot be pressed. */
    min?: string
    /** The latest date that can be chosen, as yyyy-mm-dd. */
    max?: string
    /** The shape a typed date takes. The locale's own by default: dd/mm/yyyy in en-AU. */
    placeholder?: string
    /** Design mode: draws the calendar open in place, for a board. It takes no focus and blocks nothing. Never in a product. Default false. */
    open?: boolean
    /** 32, 36 or 44px tall; 40, 44 or 48px on a touch screen, with 16px text there. Default "md". */
    size?: "sm" | "md" | "lg"
    /** A danger edge that stays danger when focused. Inside a Field, its error sets this, and so does a typed date that does not read. Default false. */
    invalid?: boolean
    /** Faded, and the calendar does not open. Say why in the Field's hint. Default false. */
    disabled?: boolean
    /** Must be filled before the form saves. Inside a Field, the Field's required sets it. Default false. */
    required?: boolean
    /** The form field's name: a hidden input carries the date as yyyy-mm-dd, for a native form post. */
    name?: string
    /** The input's id. Inside a Field, the Field gives one. */
    id?: string
    /** The name of a DatePicker outside a Field (aria-label in a product). */
    ariaLabel?: string
    children?: ReactNode
    className?: string
  }
  const DatePicker: ComponentType<DatePickerProps>

  /** A period for a report: two dates, typed or picked on a calendar, and said in words. */
  interface DateRangePickerProps {
    /** The period's first and last days as yyyy-mm-dd, when the page holds it. */
    value?: { from?: string; to?: string }
    /** The period to start with, when the DateRangePicker holds it. */
    defaultValue?: { from?: string; to?: string }
    /** Called with the period whenever either end changes. */
    onChange?: (value: { from?: string; to?: string }) => void
    /** The earliest day that can be chosen, as yyyy-mm-dd. */
    min?: string
    /** The latest day that can be chosen, as yyyy-mm-dd. */
    max?: string
    /** Named periods, chosen in one press beside the calendar: This month, Last financial year. */
    presets?: Array<{ label: string; from: string; to: string }>
    /** Says what the period is compared with: the period just before it (a whole month compares with the month before), or the same dates last year. */
    compare?: "previous" | "year"
    /** Design mode: draws the calendar open in place, for a board. It takes no focus and blocks nothing. Never in a product. Default false. */
    open?: boolean
    /** 32, 36 or 44px tall; 40, 44 or 48px on a touch screen, with 16px text there. Default "md". */
    size?: "sm" | "md" | "lg"
    /** A danger edge that stays danger when focused. Inside a Field, its error sets this, and so does a typed date that does not read. Default false. */
    invalid?: boolean
    /** Faded, and the calendar does not open. Say why in the Field's hint. Default false. */
    disabled?: boolean
    /** Both days must be filled before the form saves. Default false. */
    required?: boolean
    /** The form field's name: hidden inputs carry name[from] and name[to] as yyyy-mm-dd. */
    name?: string
    /** The first day's input id. Inside a Field, the Field gives one. */
    id?: string
    /** The name of a DateRangePicker outside a Field (aria-label in a product). */
    ariaLabel?: string
    children?: ReactNode
    className?: string
  }
  const DateRangePicker: ComponentType<DateRangePickerProps>

  /** Change against a comparison, as an arrow and a value, read as the whole judgement. */
  interface DeltaProps {
    /** The change, signed. Missing says so; it is never drawn as zero. */
    value?: number | null
    /** Any number style, through formatNumber. A change in a rate is points. Default "percent". */
    format?: NumberStyle
    /** Which way is better. Costs, overdue amounts and churn are down. Default "up". */
    goodWhen?: "up" | "down" | "neither"
    /** What it is compared with, always: "vs last month". */
    suffix?: string
    children?: ReactNode
    className?: string
  }
  const Delta: ComponentType<DeltaProps>

  /** Label and value pairs for a record's details, in two columns or stacked. */
  interface DescriptionListProps {
    /** The pairs, in order. A missing value shows `empty`, "Not set" by default. A badge shows on its own, or after the value when both are given. `total` marks the sum of the items above it: under a rule, in the strong style. */
    items?: { label: string; value?: ReactNode; badge?: { label: string; tone?: BadgeTone }; empty?: string; total?: boolean }[]
    /** Columns: label beside value, stacking under 420px of its own width. Stacked: label above value, for side panes. Lines: label and value on one line at any width, the value at the end in tabular figures, for order lines, a receipt or a breakdown. Default "columns". */
    layout?: "columns" | "stacked" | "lines"
    /** The labels stay; each value waits as a skeleton. Default false. */
    loading?: boolean
    children?: ReactNode
    className?: string
  }
  const DescriptionList: ComponentType<DescriptionListProps>

  /** A focused decision or a short form over the page. */
  interface DialogProps {
    /** Shows it. The page owns the state and closes it in onClose. Default false. */
    open?: boolean
    /** Draws it in place, with no scrim, portal or focus trap, for a design on a canvas. Default false. */
    inline?: boolean
    /** For a confirmation, a question with the thing and the count: Delete 3 draft invoices? */
    title?: ReactNode
    /** One or two sentences under the title: what happens, and to what. */
    description?: ReactNode
    /** The buttons, secondary then primary. On a canvas, built in the board's script. */
    footer?: ReactNode
    /** One line beside the buttons, such as what is recorded. */
    footnote?: ReactNode
    /** Escape, the close button and a click on the scrim call it. */
    onClose?: () => void
    /** Its widest. Full width under 640px, where it rises from the bottom. Default 520. */
    width?: 400 | 520 | 720
    /** false once a form inside has changes, so a stray click cannot lose them. Escape still closes it. Default true. */
    scrimClose?: boolean
    /** The title's heading level, so no page or board skips one. Default 2. */
    headingLevel?: 2 | 3 | 4
    /** Where focus goes on close when nothing had focus as it opened, such as a dialog a shortcut opened. */
    returnFocus?: RefObject<HTMLElement>
    /** The body: up to five fields, or the before and after of a change. */
    children?: ReactNode
    className?: string
  }
  const Dialog: ComponentType<DialogProps>

  /** Changes a value in place in a DataTable: Enter saves, Escape cancels and puts the value back. */
  interface EditableCellProps {
    /** The saved value. Missing shows empty. */
    value?: string | number | null
    /** Names the field with its record: "Hours for [Priya Nair]". In a DataTable it is the column's label and the row's name. */
    label: string
    /** A number style: the value reads through the formatter, sits at the end, and typing opens a number keyboard. */
    format?: NumberStyle
    /** What a missing value says. Default "Not set". */
    empty?: string
    /** Numbers sit at the end and text at the start, by default. */
    align?: "start" | "end"
    /** Checks what was typed, on Enter or on leaving the cell: return what is wrong and how to fix it. */
    validate?: (value: string) => string | null | undefined
    /** Saves what was typed. A message, returned or resolved, or a rejected promise, keeps the cell open with what was typed. */
    onSave?: (value: string) => void | string | null | undefined | Promise<void | string | null | undefined>
    /** Design mode: shows a state in place, for a board, taking no focus. */
    state?: "editing" | "saving" | "failed"
    /** With state: what was typed. */
    draft?: string
    /** With state "failed": the message. */
    error?: string
    /** Shows the value as plain text, with nothing to edit. Default false. */
    disabled?: boolean
    children?: ReactNode
    className?: string
  }
  const EditableCell: ComponentType<EditableCellProps>

  /** The system's layout for product emails: the lockup, one heading, the body, one action and the footer. */
  interface EmailProps {
    /** What happened, as the email's one heading: [14] timesheets need your approval. */
    heading: string
    /** A paragraph, or several. Plain text. */
    body: string | string[]
    /** The one primary action, verb first. A link, because it goes somewhere. */
    action?: { label: string; href: string }
    /** The line inboxes show after the subject. Hidden in the email itself. */
    preheader?: string
    /** Small print under the card: why they got it, a settings link, who sent it. */
    footer?: Array<string | { label: string; href: string }>
    /** The product's name in the lockup. The name in lib/product.ts by default. A product named for the brand shows the mark alone. */
    product?: string
    /** The logo as a hosted image, for sending: a PNG of the wordmark from public/brand/. Without it the mark is drawn inline, which a board and Apple Mail show and Gmail does not. */
    logoSrc?: string
    /** Shows how a mail app in light or dark mode draws it. A sent email carries both. Default "light". */
    scheme?: "light" | "dark"
    /** The heading's level on a board. In a sent email it is always the one h1. Default 1. */
    headingLevel?: 1 | 2 | 3 | 4
    children?: ReactNode
    className?: string
  }
  const Email: ComponentType<EmailProps> & {
    /** The whole email to send: a document with the language set, both schemes (the dark one for mail apps that ask for it) and a narrow-screen inset. */
    html: (props: EmailProps) => string
    /** The plain-text part every email carries: the same words in the same order, with each link written out. */
    text: (props: EmailProps) => string
  }

  /** Says what is empty and what to do next. */
  interface EmptyStateProps {
    /** page when the empty thing is the whole page, section inside a card or pane, compact in narrow places. Default "section". */
    size?: "page" | "section" | "compact"
    /** The brand's character or illustration for this state: its file, or an element. Decorative, so it never carries the meaning. */
    picture?: string | ReactNode
    /** An icon in a quiet tile, for a brand with no character. Ignored when there is a picture. */
    icon?: IconName
    /** What is empty, as a sentence: "No clients yet." */
    title: ReactNode
    /** What to do next, in a line. */
    children?: ReactNode
    /** Buttons, or the same as data ({ label, variant, icon, href, onClick }). The way out of the empty state. */
    actions?: ReactNode | FeedbackAction[]
    /** Drops its own surface and edge, for inside a card, a pane or a table body. Default false. */
    flat?: boolean
    /** The title's level. Pass 1 when the empty state is the whole page, so the page keeps one h1. Default 2 for page, 3 otherwise. */
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6
    className?: string
  }
  const EmptyState: ComponentType<EmptyStateProps>

  /** After a failed save: a titled list of what stopped it, each line a link to its field. */
  interface ErrorSummaryProps {
    /** Its heading, and its accessible name. Default "Fix these and try again". */
    title?: string
    /** One per problem: the id of its control, and the message its field shows, word for word. Empty renders nothing. */
    errors?: { id: string; message: string }[]
    /** Takes focus when it appears and whenever the errors change, so a screen reader reads it first. Default true. */
    autoFocus?: boolean
    /** The title's heading level. Its size follows the level, as a Card's does. Default 2. */
    headingLevel?: 2 | 3 | 4
    children?: ReactNode
    className?: string
  }
  const ErrorSummary: ComponentType<ErrorSummaryProps>

  /** One control with its label above it, an optional marker, a hint and an error, wired together. */
  interface FieldProps {
    /** A noun in sentence case, with no colon. */
    label?: ReactNode
    /** The format, or why it matters. An error replaces it. */
    hint?: ReactNode
    /** What is wrong and how to fix it. Set it when the person leaves the field or saves, never while they type. */
    error?: ReactNode
    /** Shows (optional) after the label. Mark optional fields, not required ones. Default false. */
    optional?: boolean
    /** Sets required and aria-required on the control, with no visible marker. Default false. */
    required?: boolean
    /** The id to give the control. A control that already has an id keeps it, and the label follows it. */
    htmlFor?: string
    /** One control: TextInput, TextArea, Select, NumberInput, or plain markup. */
    children?: ReactNode
    className?: string
  }
  const Field: ComponentType<FieldProps>

  /** A drop zone with a real button, so keyboard, screen-reader and touch users never depend on dragging. */
  interface FileDropProps {
    /** What to drop, and where it goes: Drop the [bank statements] here. */
    title?: ReactNode
    /** The rule in words: CSV or XLSX, up to 20 MB. */
    description?: ReactNode
    /** The real button's label. Choose a file when multiple is off. Default "Choose files". */
    browseLabel?: string
    /** The types it takes, as an input's accept: .csv,.xlsx or image/*. Checked on a drop as well as on choosing. */
    accept?: string
    /** Takes several files at once. Default false. */
    multiple?: boolean
    /** The largest file it takes, in bytes. A bigger one is turned away on a drop or on choosing, naming the file and the limit in words, before anything is uploaded. Say the same limit in description. */
    maxSize?: number
    /** What went wrong and how to fix it: a file too big, an upload that failed. Announced when it appears. */
    error?: ReactNode
    /** The files that passed the type, size and count checks. */
    onFiles?: (files: File[]) => void
    /** Design mode: draws the zone as a file is dragged over it, for a board. Default false. */
    dragOver?: boolean
    children?: ReactNode
    className?: string
  }
  const FileDrop: ComponentType<FileDropProps>

  /** The files after a drop: each with its name, size, progress and a way to remove it. */
  interface FileListProps {
    /** The files. Size in bytes; progress from 0 to 100 while uploading, left out while the length is unknown. A failed file's error says what went wrong, then what to do. */
    files?: Array<{ id?: string; name: string; size?: number; progress?: number | null; status?: "queued" | "uploading" | "done" | "failed"; error?: string }>
    /** Adds a remove button to each file, named Remove [file]. The product takes the file out of files. */
    onRemove?: (id: string) => void
    /** Adds a Retry button to each failed file. The product starts the upload again and sets the file uploading. */
    onRetry?: (id: string) => void
    /** The list's name for screen readers. Default "Files". */
    label?: string
    /** What the list says when it holds no files. Default "No files added yet.". */
    empty?: ReactNode
    children?: ReactNode
    className?: string
  }
  const FileList: ComponentType<FileListProps>

  /** A filter over what is already on screen, pressed on and off. */
  interface FilterChipProps {
    /** Whether the filter is on, when the parent holds it. Filters live in the URL. */
    selected?: boolean
    /** Whether the filter starts on, when the chip holds it. Default false. */
    defaultSelected?: boolean
    /** Called with the new state on every press. */
    onChange?: (selected: boolean) => void
    /** How many items match if the chip is applied. Missing means unknown, and shows nothing. */
    count?: number
    /** The count is waiting on the reader: it takes the highlight and is read as 12 need you. Default false. */
    attention?: boolean
    /** What the count counts, one and many: ["job", "jobs"] reads Needs you, 2 jobs. */
    noun?: [string, string]
    /** An icon before the label. The check takes its place while the chip is on. */
    icon?: IconName
    /** Faded and unpressable. Say why nearby. Default false. */
    disabled?: boolean
    /** The label: what the filter keeps, in a word or two. */
    children?: ReactNode
    className?: string
  }
  const FilterChip: ComponentType<FilterChipProps>

  /** The row that ends a form: Cancel, then the one primary, above a hairline. */
  interface FormActionsProps {
    /** Right-aligned by default; start for narrow forms. Default "end". */
    align?: "end" | "start"
    /** A destructive action, a danger Button, kept apart at the other end of the row. */
    destructive?: ReactNode
    /** The section has changes nobody has saved: an Unsaved changes warning shows beside the actions, said once. Save is primary while it is set, secondary at rest. Default false. */
    changed?: boolean
    /** The warning's words. Default "Unsaved changes". */
    changedLabel?: string
    /** Cancel, then the one primary. */
    children?: ReactNode
    className?: string
  }
  const FormActions: ComponentType<FormActionsProps>

  /** Short fields that belong together, side by side, dropping to one column before any is narrower than 180px. */
  interface FormRowProps {
    /** How many fields sit side by side. Default 2. */
    columns?: 2 | 3
    /** The fields, in reading order. */
    children?: ReactNode
    className?: string
  }
  const FormRow: ComponentType<FormRowProps>

  /** Related fields in a card, with the title and description beside them or above. */
  interface FormSectionProps {
    /** One topic, in sentence case. */
    title?: ReactNode
    /** Why the fields matter or who sees them: "Only finance can see this". */
    description?: ReactNode
    /** Split: the title beside the fields, stacking above them when the section is narrow. Stacked: always above. Default "split". */
    layout?: "split" | "stacked"
    /** 2 by default; 3 under another heading. Default 2. */
    headingLevel?: 2 | 3 | 4
    /** The fields, rows of fields and the section's FormActions. */
    children?: ReactNode
    className?: string
  }
  const FormSection: ComponentType<FormSectionProps>

  /** A ranked top N with direct labels and values: the clearest way to compare named things. */
  interface HBarChartProps {
    /** The named things and their values, in any order: the chart sorts them descending. null or missing is no data, said in words and drawn as no bar. */
    data?: Array<{ label: string; value: number | null }>
    /** The style for the printed values. Exact: they are the numbers a screen reader hears. Default "number". */
    format?: NumberStyle
    /** The value a full-length bar stands for, such as 100 for percentages. Defaults to the largest value. */
    max?: number
    /** The series slot for the bars, 1 to 6. Other is always grey. Default 1. */
    color?: ChartSlot
    /** What the list ranks: its accessible name. Inside a ChartFigure, the figure's heading does this. */
    title?: string
    /** The takeaway in one sentence: the list's accessible description. Inside a ChartFigure, the figure's takeaway. */
    summary?: string
    /** loading shows skeleton rows. empty and error show their message in their place. Default "ready". */
    state?: "ready" | "loading" | "empty" | "error"
    /** What the empty state says. It shows by itself whenever there is no data. Default "No data for this period.". */
    empty?: string
    /** What the error state says. Name the system that failed. */
    error?: string
    /** Adds Try again to the error state. */
    onRetry?: () => void
    children?: ReactNode
    className?: string
  }
  const HBarChart: ComponentType<HBarChartProps>

  /** One icon set, by name, drawn in currentColor at the set's stroke. */
  interface IconProps {
    /** A name from the system's icon vocabulary (ICON_NAMES). */
    name?: IconName
    /** 12 in badges, 14 in chips and meta lines, 16 in buttons, inputs, menus and tables, 18 on the rail, 20 to 24 in empty states. Default 16. */
    size?: 12 | 14 | 16 | 18 | 20 | 24
    /** The set's stroke. Change it only for a whole family of icons at once. Default 2. */
    strokeWidth?: number
    /** Its accessible name. Without one the icon is decoration and screen readers skip it. */
    label?: string
    children?: ReactNode
    className?: string
  }
  const Icon: ComponentType<IconProps>

  /** An icon-only button. */
  interface IconButtonProps {
    /** The icon, from the system's vocabulary. */
    icon?: IconName
    /** Required. Its accessible name and its tooltip. Name what it acts on: More actions for [record]. */
    label?: string
    /** What the action is to the view. See Variants. Default "ghost". */
    variant?: "ghost" | "secondary" | "primary" | "danger"
    /** 32, 36 or 44px square; 40, 44 or 48px on a touch screen. Default "md". */
    size?: "sm" | "md" | "lg"
    /** Shows the tooltip in place, for a design. Leave it unset in product code. */
    tooltipOpen?: boolean
    /** Faded and unpressable. Say why nearby. Default false. */
    disabled?: boolean
    children?: ReactNode
    className?: string
  }
  const IconButton: ComponentType<IconButtonProps>

  /** A key, for shortcuts in menus, the command menu and hints. */
  interface KbdProps {
    /** The shortcut in its Mac form: ⌘K, ⇧⌘P, ⌘↵. Anything that is not a string is shown as it is. */
    children?: string
    /** rail takes the rail's own colours, for a hint on the rail. Default "default". */
    variant?: "default" | "rail"
    /** auto reads the device after the first render. mac and other fix the form, for a board that shows one. Default "auto". */
    platform?: "auto" | "mac" | "other"
    className?: string
  }
  const Kbd: ComponentType<KbdProps>

  /** A trend over time, with an optional comparison series. */
  interface LineChartProps {
    /** One item per period, oldest first. null or a missing key is no data: the line breaks there, never dropping to zero. */
    data?: Array<{ label: string; value: number | null } | { label: string; values: Record<string, number | null> }>
    /** The series in `values`. Slots go series-1 to series-6 in this order, never by rank. `color` pins a slot. `compare` draws the series grey and dashed in chart-compare. */
    series?: Array<{ key: string; label: string; color?: ChartSlot; compare?: boolean }>
    /** A light fill under the first series. The scale then starts at zero, because the fill stands for an amount. Default false. */
    area?: boolean
    /** auto names two to four lines at their ends, end names every line, none leaves it to the legend. Default "auto". */
    labels?: "auto" | "end" | "none"
    /** What the chart shows: its accessible name and the hidden table's caption. Inside a ChartFigure, the figure's heading does this. */
    title?: string
    /** The takeaway in one sentence: the chart's accessible description. Inside a ChartFigure, the figure's takeaway. */
    summary?: string
    /** loading shows a skeleton the chart's size. empty and error show their message in its place. Default "ready". */
    state?: "ready" | "loading" | "empty" | "error"
    /** What the empty state says. It shows by itself whenever there is no data. Default "No data for this period.". */
    empty?: string
    /** What the error state says. Name the system that failed and what happens next. */
    error?: string
    /** Adds Try again to the error state. */
    onRetry?: () => void
    /** The chart's height in px, period labels included. The legend sits above it. Default 240. */
    height?: number
    /** The exact style for the tooltip, the announcement and the hidden table. Default "number". */
    format?: NumberStyle
    /** The rounded style on the axis. Defaults to the compact form of format. */
    axisFormat?: NumberStyle
    /** The hidden table's first column heading, such as Month. Default "Period". */
    labelHeading?: string
    children?: ReactNode
    className?: string
  }
  const LineChart: ComponentType<LineChartProps>

  /** A column of ListRows: records on phones, inboxes, queues, and the left pane of list and detail. */
  interface ListProps {
    /** The rows as data, which a canvas needs: ListRow's props, and an id that keeps a row steady. ListRows as children work too. */
    items?: Array<ListRowProps & { id?: string | number }>
    /** The surface, a hairline and radius-md around the rows. Inside a card the card is the box, so it draws none. Default true. */
    boxed?: boolean
    /** Hairlines between rows. Default true. */
    divided?: boolean
    /** The rows wait as skeletons, and the list says it is loading, once. Default false. */
    loading?: boolean
    /** How many skeleton rows stand in. Default 3. */
    loadingRows?: number
    /** What leads each skeleton row: the rows' avatar, their icon tile, or nothing. Taken from the items when there are any, nothing otherwise. */
    loadingLeading?: "avatar" | "icon" | "none"
    /** What an empty list says: a sentence, the same as data, or an EmptyState. Default "Nothing to show yet.". */
    empty?: ReactNode | { title: ReactNode; description?: ReactNode; actions?: FeedbackAction[] }
    /** What it says when its rows could not load, naming the system: a sentence, the same as data, or an EmptyState. */
    error?: ReactNode | { title: ReactNode; description?: ReactNode; actions?: FeedbackAction[] }
    /** Adds Try again to the error. */
    onRetry?: () => void
    /** The level of an empty or error state's title. Default 3. */
    headingLevel?: 2 | 3 | 4 | 5 | 6
    /** ListRows, in product code. */
    children?: ReactNode
    className?: string
  }
  const List: ComponentType<ListProps>

  /** One record in a List: a lead, a bold title, a meta line, and a trailing badge, value or chevron. */
  interface ListRowProps {
    /** Names the record, in bold. */
    title: ReactNode
    /** What it is, and what is next: "Invoice 1042 · due Friday". */
    meta?: ReactNode
    /** A person: their name, which draws their initials on a tint, or a name and a photo. */
    avatar?: string | { name: string; src?: string }
    /** An icon tile, for a record that is not a person. Ignored beside an avatar. */
    icon?: IconName
    /** One badge at the end of the row. Under 480px of list it moves under the text, whole. */
    badge?: { label: string; tone?: "success" | "warning" | "danger" | "info" | "ai" | "highlight" | "neutral" } | ReactNode
    /** Badges on a line of their own under the meta line, as a table's phone list shows them. */
    badges?: Array<{ label: string; tone?: "success" | "warning" | "danger" | "info" | "ai" | "highlight" | "neutral" }>
    /** A value at the end, such as an amount, in tabular figures. */
    trailing?: ReactNode
    /** A chevron at the end, for a row that opens a record. Default false. */
    chevron?: boolean
    /** The open row: the record shown beside the list. The strong tint, an edge, and aria-current. Default false. */
    selected?: boolean
    /** Shows a dot, and adds (unread) for screen readers. Default false. */
    unread?: boolean
    /** Opens a record: the whole row is one link, named by its title. */
    href?: string
    /** Opens a record or acts: the whole row is one button. */
    onClick?: () => void
    /** A control before the lead, such as a selection checkbox. Pressing it never opens the row. */
    leading?: ReactNode
    /** A control at the far end, such as the row's menu. It stays pressable and stays on the right. */
    action?: ReactNode
    children?: ReactNode
    className?: string
  }
  const ListRow: ComponentType<ListRowProps>

  /** An area waiting on another system for more than a second: what is happening, an indeterminate bar, and the character working when there is one. */
  interface LoadingStateProps {
    /** What is happening, naming the system: "Pulling this week's [jobs] from [booking system]". "Loading" is a fallback, not copy. Default "Loading". */
    title?: ReactNode
    /** A second line. */
    children?: ReactNode
    /** The brand's character at work: its file, or an element. Decorative. */
    picture?: string | ReactNode
    /** How long it usually takes, shown and said once the wait passes ten seconds: "This usually takes about [2] minutes." */
    usually?: ReactNode
    /** A way to leave, shown once the wait passes ten seconds: Run in background, Cancel. */
    actions?: ReactNode | FeedbackAction[]
    /** Shows the over-ten-seconds form at once, for a design or a wait known to be long. Default false. */
    slow?: boolean
    className?: string
  }
  const LoadingState: ComponentType<LoadingStateProps>

  /** The brand's mark, from the master artwork: never set in type, never redrawn. */
  interface LogoProps {
    /** The full logo, or the symbol alone for square and narrow places such as the collapsed rail. A brand without a symbol shows its full logo. A mark much wider than tall (over 1.5 times) is never taken as the symbol: the starter leaves it out, and the icons rail shows its Home control. Default "full". */
    mark?: "full" | "symbol"
    /** Which of the brand's approved renditions. See Renditions. Default "auto". */
    color?: "auto" | "on-light" | "on-dark" | "ink" | "rail"
    /** Height in px. Defaults to the logo system's preferred size, and the symbol to its own, 24px, never the full logo's. Anything under its minimum (the symbol's, for the symbol) is raised to it. */
    height?: number
    /** Adds the logo system's clear space around the mark as padding. Off where layout already keeps it clear. Default false. */
    clearspace?: boolean
    /** Its accessible name. Pass "" when a parent link already names it. Default the brand's name. */
    title?: string
    children?: ReactNode
    className?: string
  }
  const Logo: ComponentType<LogoProps>
  type MenuAction = { label: string; icon?: IconName; description?: string; shortcut?: string; danger?: boolean; disabled?: boolean; checked?: boolean; onSelect?: () => void }
  type MenuEntry = MenuAction | "separator" | { group: string }

  /** Actions on one thing, opened from an overflow button or any trigger. */
  interface MenuProps {
    /** Each action is { label, icon, description, shortcut, danger, disabled, checked, onSelect }. Six or fewer is best. */
    items?: Array<MenuAction | "separator" | { group: string }>
    /** What opens it, such as a Button. Without one, a ghost icon button with three dots. On a canvas, built in the board's script. */
    trigger?: ReactElement
    /** Names the trigger: More actions for [record]. Needed when the trigger has no text. */
    label?: string
    /** Which edge of the trigger it lines up with. Default "end". */
    align?: "start" | "center" | "end"
    /** The side it prefers. It flips to stay on screen. Default "bottom". */
    placement?: "top" | "right" | "bottom" | "left"
    /** Draws the open menu in place, with no trigger and no portal, for a design on a canvas. Default false. */
    inline?: boolean
    /** Shows it open under its trigger, for a design on a canvas: a still picture with no live layer, so the board keeps its Escape key and its tab order. Default false. */
    open?: boolean
    children?: ReactNode
    className?: string
  }
  const Menu: ComponentType<MenuProps>

  /** A headline figure: its label, the value, a delta with its comparison, an optional trend and a footnote. */
  interface MetricCardProps {
    /** Says exactly what is counted. It is the card's heading. */
    label: string
    /** The figure, through the formatter, a number given as text too. Text that is not a number ("7 of 8") shows as written. Missing says No data; it is never drawn as zero. */
    value?: number | string | null
    /** The number style. Rounded for reading on a card: compact-currency shows $18K. Default "number". */
    format?: NumberStyle
    /** The change, signed. Left out, no delta shows; null says No comparison. */
    delta?: number | null
    /** percent, or points for a rate: a change in a rate is never a percent of a percent. Default "percent". */
    deltaFormat?: NumberStyle
    /** Which way is better. Costs, overdue amounts and churn are down. Default "up". */
    goodWhen?: "up" | "down" | "neither"
    /** What the change is against, always: "vs last month". It belongs to the delta and shows only beside one: with no delta it shows nothing. footnote is the line that always shows. */
    context?: string
    /** A trend, oldest first, drawn as a Sparkline. null breaks the line. */
    trend?: Array<number | null>
    /** The trend in words, for screen readers. Without it the sparkline is decoration. */
    trendLabel?: string
    /** What is left out, at the foot of the card. */
    footnote?: ReactNode
    /** A definition behind an info button beside the label, a Toggletip: a press, a tap or Enter opens it and reads it out. */
    hint?: ReactNode
    /** The info button's name. Default "About [label]". */
    hintLabel?: string
    /** Design mode: shows the hint open, in place, for a board. */
    hintOpen?: boolean
    /** The headline figure of its row: a bolder label in text-strong and a wider trend. One per row at most. Default false. */
    hero?: boolean
    /** Design mode as well as live: loading keeps the label and waits as a skeleton; unavailable says its source is down. Default "ready". */
    state?: "ready" | "loading" | "unavailable"
    /** When unavailable: which source is down, and when it last answered. Default "Its source is not responding.". */
    unavailableText?: ReactNode
    /** When unavailable: the brand's own status word for it, so the card never says two words for one state. Default "Unavailable". */
    unavailableLabel?: string
    /** The label's heading level: a row of figures usually sits under a section heading. Default 3. */
    headingLevel?: 2 | 3 | 4 | 5 | 6
    children?: ReactNode
    className?: string
  }
  const MetricCard: ComponentType<MetricCardProps>

  /** Several options, shown as removable tokens: assignees, categories, people to invite. */
  interface MultiSelectProps {
    /** The options. A colour gives the token its category's dot, as a Tag does. */
    options?: Array<string | { value: string; label: string; description?: string; icon?: IconName; color?: 1 | 2 | 3 | 4 | 5 | 6 | "grey"; disabled?: boolean }>
    /** The chosen options, when the page holds them, in the order they were chosen. */
    value?: string[]
    /** The options chosen to start with, when the MultiSelect holds them. */
    defaultValue?: string[]
    /** Called with every chosen value after each add or removal. */
    onChange?: (values: string[]) => void
    /** Called as the person types, to fetch options. Pair it with filter={false} when the options come back already filtered. */
    onInputChange?: (text: string) => void
    /** Filters the options to what is typed, ignoring case and accents. Default true. */
    filter?: boolean
    /** Options are being fetched: the list says Searching. Default false. */
    loading?: boolean
    /** Says what to type, shown while nothing is chosen: Type a name. Never Select... */
    placeholder?: string
    /** What the list says when nothing matches. */
    emptyText?: string
    /** The text typed to start with. On a board, with open, it shows the list filtered to it. */
    query?: string
    /** Design mode: draws the list open in place, for a board. Never in a product. Default false. */
    open?: boolean
    /** 32, 36 or 44px at least; 40, 44 or 48px on a touch screen. It grows with its tokens. Default "md". */
    size?: "sm" | "md" | "lg"
    /** A danger edge that stays danger when focused. Inside a Field, its error sets this. Default false. */
    invalid?: boolean
    /** Faded and closed, and the tokens lose their remove buttons. Say why in the Field's hint. Default false. */
    disabled?: boolean
    /** At least one must be chosen. Inside a Field, the Field's required sets it. Default false. */
    required?: boolean
    /** The form field's name: one hidden input per chosen value, for a native form post. */
    name?: string
    /** The input's id. Inside a Field, the Field gives one. */
    id?: string
    /** The name of a MultiSelect outside a Field (aria-label in a product). */
    ariaLabel?: string
    /** Or the id of visible text that names it (aria-labelledby in a product). */
    ariaLabelledby?: string
    children?: ReactNode
    className?: string
  }
  const MultiSelect: ComponentType<MultiSelectProps>

  /** NavItems on the rail under a short uppercase label, optionally collapsible. */
  interface NavGroupProps {
    /** A short label, shown in capitals: Work. Leave it out for the group at the top of the rail. */
    label?: string
    /** The label becomes a button that opens and closes the group. Default false. */
    collapsible?: boolean
    /** Whether a collapsible group starts open. Default true. */
    defaultOpen?: boolean
    /** The items as data, for a canvas: each is a NavItem's props. */
    items?: NavItemProps[]
    /** NavItems, when they are not given as items. */
    children?: ReactNode
    className?: string
  }
  const NavGroup: ComponentType<NavGroupProps>

  /** One destination on the rail: an icon, a label and an optional count. */
  interface NavItemProps {
    /** The destination, as people say it: Approvals. */
    label?: string
    /** Where it goes, through the system's link, so production gets client navigation. */
    href?: string
    /** 18px on the rail. The icons-only rail shows nothing else, so every top-level item has one. */
    icon?: IconName
    /** The page people are on: rail-selected with a hairline, a bar in rail-text-strong, and aria-current="page". Default false. */
    current?: boolean
    /** Work waiting there. Zero shows nothing. */
    count?: number
    /** The count waits on the reader: it takes the highlight and reads 3 need you. Without it the count is grey and reads 3 waiting on others. Default false. */
    attention?: boolean
    /** A nested item under the one above: indented under its label, without an icon. The icons-only rail leaves it out. Default false. */
    sub?: boolean
    /** Runs as the link is followed, before the navigation. */
    onClick?: MouseEventHandler<HTMLAnchorElement>
    children?: ReactNode
    className?: string
  }
  const NavItem: ComponentType<NavItemProps>

  /** The events for the signed-in person, opened from the header or the rail. */
  interface NotificationCentreProps {
    /** Newest first. Each names who did what, and the assistant's take the ai tone. */
    items?: { id: string; text: string; time: string; icon?: IconName; tone?: "neutral" | "success" | "warning" | "danger" | "info" | "ai"; unread?: boolean; href?: string }[]
    /** Called with the ids marked read: one as it is opened, every unread one from Mark all as read. Keep it in your data here. */
    onRead?: (ids: string[]) => void
    /** Opens a notification that has no href, and closes the panel. */
    onOpen?: (id: string) => void
    /** The trigger's name and the panel's title. Default "Notifications". */
    label?: string
    /** Design mode: shows the panel open under its trigger, as a still picture with no live layer. */
    open?: boolean
    /** The panel title's level. Default 2. */
    headingLevel?: 2 | 3 | 4
    /** Skeleton rows in the panel, said once as Loading notifications. Default false. */
    loading?: boolean
    /** The notifications could not load: name the system that failed. Items given stay, as the last good copy. */
    error?: ReactNode
    /** What the panel says when there is nothing in it. Default "No notifications yet.". */
    empty?: ReactNode
    children?: ReactNode
    className?: string
  }
  const NotificationCentre: ComponentType<NotificationCentreProps>

  /** A quantity or an amount, with step buttons. */
  interface NumberInputProps {
    /** The number, when the page holds it. null is empty. */
    value?: number | null
    /** The number to start with, when the NumberInput holds it. Default null. */
    defaultValue?: number | null
    /** Called on a step, an arrow key, or when a typed value is checked on leaving the field. */
    onChange?: (value: number | null) => void
    /** The lowest it takes. Its step button turns off there. */
    min?: number
    /** The highest it takes. Its step button turns off there. */
    max?: number
    /** How far a step button or an arrow key moves the value. Default 1. */
    step?: number
    /** Whole numbers only, for a count: a typed decimal is refused and the Field says Enter a whole number. Default false. */
    integer?: boolean
    /** 32, 36 or 44px tall; 40, 44 or 48px on a touch screen, with 16px text and 44px step buttons there. Default "md". */
    size?: "sm" | "md" | "lg"
    /** Text before the value, such as $. Read with the field. */
    prefix?: ReactNode
    /** Text after the value, such as kg or %. Read with the field. */
    suffix?: ReactNode
    /** What the step buttons change, for their names: quantity gives Increase quantity. The Field's label by default. */
    stepLabel?: string
    /** A danger edge that stays danger when focused. Inside a Field, its error sets this. Default false. */
    invalid?: boolean
    /** numeric for whole numbers and decimal for amounts by default; text only when the range goes below zero, because phone keypads have no minus sign. */
    inputMode?: string
    children?: ReactNode
    className?: string
  }
  const NumberInput: ComponentType<NumberInputProps>

  /** First-run tasks someone can do in any order, with their progress in words. */
  interface OnboardingChecklistProps {
    /** What finishing gets the person, as the card's heading. Default "Get set up". */
    title?: string
    /** One line under the title. */
    description?: ReactNode
    /** First-run tasks, done in any order. Each label is the outcome, verb first. */
    tasks?: { id: string; label: string; description?: string; done?: boolean; href?: string }[]
    /** Opens a task that has no href. */
    onTask?: (id: string) => void
    /** Called once it is dismissed, which it can be only when every task is done. Remember it, so it stays gone. */
    onDismiss?: () => void
    /** Names the progress bar. Default "Setup progress". */
    progressLabel?: string
    /** The title's heading level, so no page skips one. Default 2. */
    headingLevel?: 2 | 3 | 4
    children?: ReactNode
    className?: string
  }
  const OnboardingChecklist: ComponentType<OnboardingChecklistProps>

  /** The top of every page: breadcrumbs, the title with its status badges, a description, the actions, and Tabs underneath. */
  interface PageHeaderProps {
    /** The noun people use: Clients, [Client name]. Never Dashboard. */
    title?: ReactNode
    /** One line under the title, capped at the measure. */
    description?: ReactNode
    /** From two levels deep: the trail down to this page, which comes last. */
    breadcrumbs?: Array<{ label: string, href?: string }>
    /** The secondary actions, as Buttons. Built in the board's script on a canvas. */
    actions?: ReactNode
    /** The one primary action, last on the right. On a phone inside AppShell it moves to the bar at the foot. */
    primary?: ReactNode
    /** Badges beside the title, such as SampleBadge or a status. */
    meta?: ReactNode
    /** The title's level. 1 on a page, where it is the only h1. Default 1. */
    headingLevel?: 1 | 2 | 3
    /** Tabs, under the header. */
    children?: ReactNode
    className?: string
  }
  const PageHeader: ComponentType<PageHeaderProps> & {
    /** Puts focus on the page's title after an action removed the control people pressed, unless focus is already somewhere other than the page body. Returns whether it moved focus. */
    focusTitle: () => boolean
  }

  /** The footer of a long table: where you are, in words, with previous and next. */
  interface PaginationProps {
    /** The current page, from 1. Keep it in the URL. */
    page?: number
    /** Rows per page. Keep the size the person chose. Default 25. */
    pageSize?: number
    /** Rows across every page. */
    total?: number
    /** Called with the page to show. */
    onPage?: (page: number) => void
    /** What the count says at zero, such as No jobs match “boiler”. Default "No results". */
    empty?: string
    children?: ReactNode
    className?: string
  }
  const Pagination: ComponentType<PaginationProps>

  /** Three to five top-level places at the foot of a phone app. */
  interface PhoneTabBarProps {
    /** Three to five places, each a link. */
    items?: Array<{ label: string, href: string, icon: IconName, count?: number, attention?: boolean }>
    /** The current place's href: it takes aria-current="page". Nothing is current until it is set. */
    value?: string
    /** Names the navigation for a screen reader. Default "Main". */
    label?: string
    children?: ReactNode
    className?: string
  }
  const PhoneTabBar: ComponentType<PhoneTabBarProps>

  /** The top bar under 1024px of shell: the menu button and the lockup, or Back and the screen's title. */
  interface PhoneTopBarProps {
    /** The screen's title, for a detail screen. One line, cut with an ellipsis; the page's heading below carries it whole. */
    title?: string
    /** Makes the title a heading at this level, for a task screen with no page header below it: 1 when it is the page's one h1, which takes heading-lg so the page keeps a hierarchy. A paragraph without it. */
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6
    /** Back to the screen above, where label names it: [Invoices]. Read as Back to [Invoices]. */
    back?: { href: string, label: string }
    /** Shows the menu button, which opens the navigation drawer. AppShell passes it. */
    onMenu?: () => void
    /** Whether the drawer the menu button opens is open. Default false. */
    menuExpanded?: boolean
    /** The menu button, so focus can come back to it when the drawer closes. */
    menuRef?: Ref<HTMLButtonElement>
    /** Work behind the menu that needs the reader, shown on the menu button and read in its name. Zero shows nothing. Default inside AppShell, the rail's needs-you counts, summed. */
    menuCount?: number
    /** The product's name for the lockup, shown when there is no title. Default the name in lib/product.ts. */
    product?: string
    /** Where the lockup links. Without it the lockup is not a link. */
    home?: string
    /** Icon buttons at the far end, one or two. Built in the board's script on a canvas. */
    actions?: ReactNode
    children?: ReactNode
    className?: string
  }
  const PhoneTopBar: ComponentType<PhoneTopBarProps>

  /** One plan from two to five, shown as cards that say what each includes and costs. */
  interface PlanPickerProps {
    /** Names the choice, in sentence case: Choose a plan. The group's accessible name. */
    legend?: ReactNode
    /** Two to five plans. The price is a number in the market's currency, read through the formatter; 0 reads as Free and null as Price on request. */
    plans?: Array<{ value: string; name: string; price: number | null; period?: string; description?: string; features?: string[]; badge?: string; disabled?: boolean }>
    /** The chosen plan, when the page holds it. */
    value?: string
    /** The plan chosen to start with. Preselect the safest or most common. */
    defaultValue?: string
    /** Called with the chosen plan's value. */
    onChange?: (value: string) => void
    /** Why the choice matters, under the legend. */
    hint?: ReactNode
    /** What is wrong and how to fix it, with an icon. Announced when it appears. */
    error?: ReactNode
    /** The radios' name, for a native form post. */
    name?: string
    /** The currency code, when it is not the market's own. */
    currency?: string
    /** A plan must be chosen before the form saves. Default false. */
    required?: boolean
    children?: ReactNode
    className?: string
  }
  const PlanPicker: ComponentType<PlanPickerProps>

  /** A non-modal panel anchored to a control: a definition, a quick filter, a short edit. */
  interface PopoverProps {
    /** The trigger's words, and the panel's name when it has no title. */
    label?: string
    /** An icon before the trigger's words. */
    icon?: IconName
    /** The trigger's look. Default "secondary". */
    variant?: "secondary" | "ghost"
    /** A title at the top of the panel, which also names it. */
    title?: string
    /** The panel. A function gets close, for a Save that closes it. */
    children?: ReactNode | ((close: () => void) => ReactNode)
    /** Where it opens. It flips to stay on screen. Default "bottom". */
    placement?: "bottom" | "top" | "right" | "left"
    /** Which edge of the trigger it lines up with. Default "start". */
    align?: "start" | "center" | "end"
    /** Design mode: shows it open, in place, for a board, without taking focus. */
    open?: boolean
    /** A control of your own to open it, in place of the Button. It must take a ref. Built in script on a board. */
    trigger?: ReactElement
    /** Called when it opens or closes. */
    onOpenChange?: (open: boolean) => void
    className?: string
  }
  const Popover: ComponentType<PopoverProps>

  /** The mark with the product's name, for the top of the rail, sign-in and product emails. */
  interface ProductLockupProps {
    /** The product's name as people say it. Default the name in lib/product.ts. */
    product?: string
    /** As Logo. With ink, the name takes the text colour around it too. Default "auto". */
    color?: "auto" | "on-light" | "on-dark" | "ink" | "rail"
    /** Inline, with a hairline between mark and name, or stacked, the name under the mark. Default "inline". */
    layout?: "inline" | "stacked"
    /** The mark's height in px, the logo system's preferred size by default. */
    height?: number
    /** Makes the whole lockup one link, named "[Brand] [product]", or the brand alone when the product has its name. */
    href?: string
    /** `rail` on the rail and the top bar: the name takes the rail's strong text colour, and the rail asks for the mark drawn for its ground. Default "default". */
    tone?: "default" | "rail"
    children?: ReactNode
    className?: string
  }
  const ProductLockup: ComponentType<ProductLockupProps>

  /** Progress toward a known end, with an optional target marker. */
  interface ProgressProps {
    /** What is progressing. Shown above the bar, and the bar's accessible name. */
    label?: string
    /** How far along, from 0 to max. Missing says so; it is never drawn as zero. */
    value?: number | null
    /** The end. Default 100. */
    max?: number
    /** A marker on the bar, in the same units as value. */
    target?: number
    /** What a screen reader hears for the target. "Target 90%" by default. */
    targetLabel?: string
    /** The bar's colour. Each holds 3:1 against the track in both themes. Brand draws in the primary colour, because a light brand fill cannot hold 3:1 on a light track. Default "brand". */
    tone?: "success" | "warning" | "danger" | "info" | "brand"
    /** An unknown length: a sweep, never a made-up percentage. Default false. */
    indeterminate?: boolean
    /** Shows valueLabel beside the label. Default false. */
    showValue?: boolean
    /** The value in words, shown and read: "34 of 40 h". The percentage by default. */
    valueLabel?: string
    /** A 4 or 8px bar. Default "md". */
    size?: "sm" | "md"
    children?: ReactNode
    className?: string
  }
  const Progress: ComponentType<ProgressProps>

  /** One choice from two to five options that people should see side by side. */
  interface RadioGroupProps {
    /** Names the choice, in sentence case. The group's accessible name. */
    legend?: ReactNode
    /** The form field's name, for a native form post. */
    name?: string
    /** Two to five. A description sits under its label and is read with it. */
    options?: Array<string | { value: string; label: string; description?: string; disabled?: boolean }>
    /** The chosen option, when the page holds it. */
    value?: string
    /** The option chosen to start with. Preselect the safest or most common one. */
    defaultValue?: string
    /** Called with the chosen option's value. */
    onChange?: (value: string) => void
    /** Why the choice matters, under the legend, read with the group. */
    hint?: ReactNode
    /** What is wrong and how to fix it, with an icon. Announced when it appears. */
    error?: ReactNode
    /** A choice must be made before the form saves. Default false. */
    required?: boolean
    /** The whole group, faded and unchangeable. One option can be disabled on its own. Default false. */
    disabled?: boolean
    children?: ReactNode
    className?: string
  }
  const RadioGroup: ComponentType<RadioGroupProps>

  /** The theme and the shortcut setting for everything inside, around every board and preview. */
  interface RootProps {
    /** Light or dark for the whole board. Leave it out where the host page sets the theme, as a Design System preview does. */
    theme?: "light" | "dark"
    /** The page colour behind the board, set with the theme. Default "canvas". */
    background?: "canvas" | "surface" | "none"
    /** False turns single-key shortcuts off inside, for speech-input and switch users. Default true. */
    shortcuts?: boolean
    /** Draws everything inside at the touch sizes, a portal's dialog or menu included. Set it on every board under 640px: the canvas is viewed with a mouse. Default false. */
    touch?: boolean
    /** A surface people read rather than work in (a participant portal, an email): nothing inside under 16/24, every component's meta, label and caption included. A product sets data-reading on its own layout for the same floor. Default false. */
    reading?: boolean
    children?: ReactNode
    className?: string
  }
  const Root: ComponentType<RootProps>

  /** Shows which approved rule acted, wherever it acted: on the item it changed, in that item's history, and in the steps log. */
  interface RuleLineProps {
    /** The rule's name, as people approved it. It links to the rule. */
    rule: string
    /** The rule view. */
    href: string
    /** Who approved the rule. */
    approvedBy: string
    /** When, as people read it: "[3 March]". */
    approvedOn: string
    /** acted; failed, which names the step and the system; or changed or paused since, where the line stays and says so. Default "acted". */
    state?: "acted" | "failed" | "changed" | "paused"
    /** On failure, the step that failed: "sending the reminder". */
    step?: ReactNode
    /** On failure, what went wrong, naming the system: "Couldn't reach [email system]." */
    reason?: ReactNode
    /** One Try again after a failure. Focus stays on the line. */
    onRetry?: () => void
    /** Try again's label. Default "Try again". */
    retryLabel?: string
    children?: ReactNode
    className?: string
  }
  const RuleLine: ComponentType<RuleLineProps>

  /** Marks a screen or card that shows sample data, beside the page title, until the real connection is live. */
  interface SampleBadgeProps {
    /** 24px beside a page title; 20px on a card. Default "md". */
    size?: "sm" | "md"
    /** The words, when the product's own differ. Default "Sample data". */
    children?: ReactNode
    className?: string
  }
  const SampleBadge: ComponentType<SampleBadgeProps>

  /** Shifts or jobs on a time grid, by day or week, in the market's locale. */
  interface ScheduleProps {
    /** The shifts or jobs, in local time (2026-11-03T09:00). color is the category's series slot, as Tag uses it. */
    events?: { id: string; title: string; start: string | Date; end: string | Date; meta?: string; color?: 1 | 2 | 3 | 4 | 5 | 6 | "grey"; href?: string }[]
    /** Names the schedule: Roster, Bookings. */
    label: string
    /** The view, when the page holds it (in the URL). */
    view?: "day" | "week"
    /** The view at first, when the schedule holds it. Default "week". */
    defaultView?: "day" | "week"
    /** Called when Day or Week is chosen. */
    onViewChange?: (view: "day" | "week") => void
    /** Any day in the period shown, when the page holds it: 2026-11-03. */
    date?: string | Date
    /** The day shown at first, when the schedule holds it. Today by default. */
    defaultDate?: string | Date
    /** Called with the new day when Today, Previous or Next is pressed. */
    onDateChange?: (date: Date) => void
    /** The day to treat as today, for a design pinned to a date. The real today by default. */
    today?: string | Date
    /** The grid's first hour. It reaches earlier for an event that starts earlier. Default 7. */
    startHour?: number
    /** The hour the grid ends at. It reaches later for an event that ends later. Default 19. */
    endHour?: number
    /** Opens an event that has no href. */
    onEventClick?: (id: string) => void
    /** The period's heading level. Each day's heading in the phone list is one below. Default 2. */
    headingLevel?: 2 | 3 | 4
    /** Skeleton blocks in the grid, said once as Loading [label]. Default false. */
    loading?: boolean
    /** The events could not load: name the system that failed. Events given stay, as the last good copy. */
    error?: ReactNode
    /** What a period with no events says. Default "Nothing scheduled.". */
    empty?: ReactNode
    children?: ReactNode
    className?: string
  }
  const Schedule: ComponentType<ScheduleProps>

  /** Filters what is on screen as the person types. */
  interface SearchFieldProps {
    /** Says what is searched (Search clients). It is the accessible name unless aria-label is set. */
    placeholder?: string
    /** A single key, such as /, that focuses the field. Shown in the field until it has focus or a value. */
    shortcut?: string
    /** 32, 36 or 44px tall; 40, 44 or 48px on a touch screen, with 16px text there. Default "md". */
    size?: "sm" | "md" | "lg"
    /** A name other than the placeholder. A canvas board writes aria-label, which arrives as ariaLabel; both work. */
    "aria-label"?: string
    children?: ReactNode
    className?: string
  }
  const SearchField: ComponentType<SearchFieldProps>

  /** Two to five views of the same content: Day, Week, Month; List, Board. */
  interface SegmentedControlProps {
    /** Two to five views. A string is both the value and the label. */
    options?: Array<string | { value: string; label: string; icon?: IconName; disabled?: boolean }>
    /** The chosen option, when the parent holds it. */
    value?: string
    /** The option chosen at first, when the control holds it. The first option when neither is set. */
    defaultValue?: string
    /** Called with the new value as soon as the selection moves, by press or by key. */
    onChange?: (value: string) => void
    /** 32, 36 or 44px tall. Options are 40px on a touch screen (44px at lg). Default "md". */
    size?: "sm" | "md" | "lg"
    /** Required. The group's name, read before the options (Calendar view). */
    label?: string
    /** Fades the whole control and takes it out of the tab order. Default false. */
    disabled?: boolean
    children?: ReactNode
    className?: string
  }
  const SegmentedControl: ComponentType<SegmentedControlProps>

  /** One option from a short list, up to about 15. */
  interface SelectProps {
    /** Up to about 15. A description sits under its label in the list only. */
    options?: Array<string | { value: string; label: string; description?: string; icon?: IconName; disabled?: boolean }>
    /** The chosen option, when the page holds it. */
    value?: string
    /** The option chosen to start with, when the Select holds it. */
    defaultValue?: string
    /** Called with the chosen option's value. */
    onChange?: (value: string) => void
    /** Says what to choose (Choose a [category]), never Select... */
    placeholder?: string
    /** Design mode: draws the list open in place, for a board. It takes no focus and blocks nothing. Never in a product. Default false. */
    open?: boolean
    /** 32, 36 or 44px tall; 40, 44 or 48px on a touch screen, with 16px text there. Default "md". */
    size?: "sm" | "md" | "lg"
    /** A danger edge that stays danger when focused. Inside a Field, its error sets this. Default false. */
    invalid?: boolean
    /** Faded and closed. Say why in the Field's hint. Default false. */
    disabled?: boolean
    /** Must be chosen before the form saves. Inside a Field, the Field's required sets it. Default false. */
    required?: boolean
    /** The form field's name, for a native form post. */
    name?: string
    /** The trigger's id. Inside a Field, the Field gives one. */
    id?: string
    /** The name of a Select outside a Field. A canvas board writes aria-label, which arrives as ariaLabel; both work. */
    "aria-label"?: string
    /** Or the id of visible text that names it, outside a Field (ariaLabelledby on a canvas). */
    "aria-labelledby"?: string
    children?: ReactNode
    className?: string
  }
  const Select: ComponentType<SelectProps>

  /** Shares of a whole as one segmented bar, with a legend that prints every share. */
  interface ShareBarProps {
    /** The parts of one whole, in a fixed order, never by size. Zero and negative values are left out. null or missing is no data, and the legend says so. A seventh part and beyond fold into Other. */
    data?: Array<{ label: string; value: number | null; color?: ChartSlot }>
    /** The style for each part's value in the legend, printed exact beside its share. Default "number". */
    format?: NumberStyle
    /** What the whole is: the legend's accessible name. Inside a ChartFigure, the figure's heading does this. */
    title?: string
    /** The takeaway in one sentence: the legend's accessible description. Inside a ChartFigure, the figure's takeaway. */
    summary?: string
    /** loading shows a skeleton bar and legend. empty and error show their message in their place. Default "ready". */
    state?: "ready" | "loading" | "empty" | "error"
    /** What the empty state says. It shows by itself whenever there is nothing to share out. Default "No data for this period.". */
    empty?: string
    /** What the error state says. Name the system that failed. */
    error?: string
    /** Adds Try again to the error state. */
    onRetry?: () => void
    children?: ReactNode
    className?: string
  }
  const ShareBar: ComponentType<ShareBarProps>

  /** A panel from the right, in the shell's form like the rail, for a record or a longer edit without leaving the list. */
  interface SheetProps {
    /** Shows it. The page owns the state and closes it in onClose. Default false. */
    open?: boolean
    /** Draws it in place, with no scrim, portal or focus trap, for a design on a canvas. Default false. */
    inline?: boolean
    /** The record's name, or what the edit is. */
    title?: ReactNode
    /** One line under the title. */
    description?: ReactNode
    /** The buttons, secondary then primary, under a hairline at the foot. On a canvas, built in the board's script. */
    footer?: ReactNode
    /** Escape, the close button and a click on the scrim call it. */
    onClose?: () => void
    /** Its widest, in pixels. Never wider than the screen less the shell's inset each side. Default 440. */
    width?: number
    /** The title's heading level, so no page or board skips one. Default 2. */
    headingLevel?: 2 | 3 | 4
    /** Where focus goes on close when nothing had focus as it opened. */
    returnFocus?: RefObject<HTMLElement>
    /** The body. It scrolls between the header and the footer. */
    children?: ReactNode
    className?: string
  }
  const Sheet: ComponentType<SheetProps>

  /** The rail: the product lockup, search or ask, the navigation groups and the signed-in person. */
  interface SidebarProps {
    /** The product's name for the lockup at the top. Default the name in lib/product.ts. */
    product?: string
    /** Where the lockup links. Without it the lockup is not a link. */
    home?: string
    /** Icons only, 72px wide, with the labels as tooltips. Inside AppShell the shell's width decides. Default false. */
    collapsed?: boolean
    /** The search or ask button's label, or false for none. It shows when onSearch is set. Default "Search or ask". */
    search?: string | false
    /** The key hint, in its Mac form; Ctrl K elsewhere. Command K or Control K runs onSearch from anywhere. An empty string turns both off. Default "⌘K". */
    shortcut?: string
    /** Opens the command menu. */
    onSearch?: () => void
    /** The signed-in person, at the foot. */
    user?: { name: string, role?: string, src?: string }
    /** Pressing the account button. Without it the person shows, and nothing is pressable. */
    onUser?: () => void
    /** Replaces the account button: a WorkspaceSwitcher. Built in the board's script on a canvas. */
    account?: ReactNode
    /** The navigation as data, for a canvas: each is a NavGroup's props, with its items. */
    groups?: NavGroupProps[]
    /** Settings and help, above the account. */
    footer?: NavItemProps[] | ReactNode
    /** Its height follows its contents instead of filling its container. Default false. */
    autoHeight?: boolean
    /** Names the navigation landmark. Default "Main". */
    label?: string
    /** NavGroups, when they are not given as groups. */
    children?: ReactNode
    className?: string
  }
  const Sidebar: ComponentType<SidebarProps>

  /** In-page navigation for settings and long documents. */
  interface SideNavProps {
    /** A string links to #its-slug on the same page: Billing goes to #billing. */
    items?: Array<string | { label: string; href: string; icon?: IconName }>
    /** The current item: its href, or for a string item its slug. Nothing is current until it is set. */
    value?: string
    /** Names the navigation for a screen reader: Settings sections. Default "On this page". */
    label?: string
    children?: ReactNode
    className?: string
  }
  const SideNav: ComponentType<SideNavProps>

  /** The fields of a sign-in: an email and a password with show and hide, a new password, or a one-time code. */
  interface SignInFieldsProps {
    /** password: an email and the current password. new-password: an email and a new password, with its rule. code: a one-time code. Default "password". */
    mode?: "password" | "new-password" | "code"
    /** What is wrong with the email and how to fix it. */
    emailError?: ReactNode
    /** What is wrong with the password and how to fix it. */
    passwordError?: ReactNode
    /** What is wrong with the code and how to fix it. */
    codeError?: ReactNode
    /** The email to start with, such as the one used last time. */
    defaultEmail?: string
    /** The rule a new password meets, shown under it. At least 12 characters by default. */
    passwordRule?: string
    /** The shortest new password accepted. Default 12. */
    minLength?: number
    /** Digits in the code, from 4 to 8. Default 6. */
    codeLength?: number
    /** Where the code was sent, for the code's hint: [name]@example.com. */
    sentTo?: string
    /** Where to reset a forgotten password. Adds the link under the password. */
    forgotHref?: string
    /** Called once every box of the code is filled, so the page can check it without a button press. */
    onCodeComplete?: (code: string) => void
    /** Called with the fields' values as the person types. */
    onChange?: (values: { email: string; password: string; code: string }) => void
    /** 36 or 44px fields; 44 or 48px on a touch screen. Sign-in takes the large size. Default "lg". */
    size?: "md" | "lg"
    children?: ReactNode
    className?: string
  }
  const SignInFields: ComponentType<SignInFieldsProps>

  /** Grey shapes where content is about to appear, in that content's layout. */
  interface SkeletonProps {
    /** px, or any CSS length. Default the full width. */
    width?: number | string
    /** px, or any CSS length. Lines set their own. Default 16. */
    height?: number | string
    /** A circle the width across, in an avatar's place. Default false. */
    circle?: boolean
    /** Lines of text: 12px bars on the body text's 20px rhythm, the last one shorter, so nothing jumps when the words arrive. */
    lines?: number
    /** Said once to screen readers as a polite status: "Loading clients". The shapes themselves are hidden. Give it to one skeleton per area. */
    label?: string
    children?: ReactNode
    className?: string
  }
  const Skeleton: ComponentType<SkeletonProps>

  /** A citation chip under an answer: where a figure came from, linking to it. */
  interface SourceProps {
    /** Where the figure came from: the record, the report, the document. */
    href: string
    /** What kind of source it is. Decoration: the label says what it is. Default "FileText". */
    icon?: IconName
    /** The document and the place in it: "[March] ledger, [accounting system]", "[Invoice 1042], line 3". */
    children?: ReactNode
    /** Opens in a new tab, and says so to screen readers. */
    target?: "_blank"
    className?: string
  }
  const Source: ComponentType<SourceProps>

  /** A flexible gap inside a Toolbar that pushes what follows to the far end. */
  interface SpacerProps {
    children?: ReactNode
    className?: string
  }
  const Spacer: ComponentType<SpacerProps>

  /** A tiny trend with its last point marked, inside a MetricCard or a table cell. */
  interface SparklineProps {
    /** The trend, oldest first. null breaks the line. Nothing is drawn as zero. */
    data?: Array<number | null>
    /** Width in px. Default 96. */
    width?: number
    /** Height in px. Default 28. */
    height?: number
    /** The series slot, 1 to 6. Keep it series-1: the Delta beside it says whether the trend is good. Default 1. */
    color?: ChartSlot
    /** The trend in words. With it the sparkline is an image with that name. Without it, it is decoration that screen readers skip. */
    label?: string
    /** loading shows a skeleton its size. empty and error keep its space, draw nothing, and say so in its name. Default "ready". */
    state?: "ready" | "loading" | "empty" | "error"
    children?: ReactNode
    className?: string
  }
  const Sparkline: ComponentType<SparklineProps>

  /** A small inline spinner for a busy button or cell. */
  interface SpinnerProps {
    /** 14 or 16 in a cell or a button; 20 or 24 beside a heading. Default 16. */
    size?: 12 | 14 | 16 | 20 | 24
    /** What a screen reader hears. null when the words beside it already say what is happening. Default "Loading". */
    label?: string | null
    children?: ReactNode
    className?: string
  }
  const Spinner: ComponentType<SpinnerProps>

  /** The answer's one live region: what the work is doing, in the catalogue's words, with Stop while it runs and one Try again after a failure. */
  interface StatusLineProps {
    /** What the work is doing. idle shows nothing and says nothing: the line waits, empty, for the first change. Default "idle". */
    state?: "idle" | "working" | "waiting" | "done" | "stopped" | "failed"
    /** The step in hand, counting from 1. */
    step?: number
    /** How many steps the work has. */
    steps?: number
    /** The step in hand, in the person's words: "checking the totals". Anything that is not text is read as its words. */
    label?: ReactNode
    /** On failure, what went wrong, naming the system: "Couldn't reach [accounting system]." */
    reason?: ReactNode
    /** Words in place of the ones the state and the step make, for work the table does not cover: "Writing the answer". */
    message?: ReactNode
    /** Said after "Answer ready" when the work finishes. AIAnswer passes its status and its first sentence. */
    summary?: ReactNode
    /** false when the words already show nearby (a steps log, a Thinking line): the line still says them, and shows only its timer and buttons. Default true. */
    showWords?: boolean
    /** Shows Stop while the work runs. With the words shown, focus then moves to the "Stopped at step N of M" line. */
    onStop?: () => void
    /** Stop's label. Default "Stop". */
    stopLabel?: string
    /** Shows one Try again after a failure. The same failure after it is said again. */
    onRetry?: () => void
    /** Try again's label. Default "Try again". */
    retryLabel?: string
    /** The buttons' size: sm on a line of its own, md in an answer's footer beside its other buttons. Default "sm". */
    size?: "sm" | "md"
    children?: ReactNode
    className?: string
  }
  const StatusLine: ComponentType<StatusLineProps>

  /** Progress through a short setup: finished steps take a check, the current step a ring. */
  interface StepperProps {
    /** Five steps at most, each named by its outcome. An href revisits a finished step by its address. */
    steps?: Array<string | { label: string; description?: string; href?: string }>
    /** The current step, counted from 0. The number of steps means every step is finished. Default 0. */
    current?: number
    /** horizontal stacks under 640px of its own width. vertical always stacks. Default "horizontal". */
    orientation?: "horizontal" | "vertical"
    /** Names the list for screen readers (Setup progress). */
    label?: string
    /** Revisits a finished step. Without it, or a step's href, finished steps are not pressable. */
    onStepClick?: (index: number) => void
    children?: ReactNode
    className?: string
  }
  const Stepper: ComponentType<StepperProps>

  /** A setting that applies at once, with no Save. */
  interface SwitchProps {
    /** Names the setting, never On or Off. */
    label?: ReactNode
    /** On, when the page holds it. */
    checked?: boolean
    /** On to start with, when the Switch holds it. */
    defaultChecked?: boolean
    /** Called with the new state. The setting applies at once. */
    onChange?: (checked: boolean) => void
    /** Faded and unchangeable. Say why nearby. Default false. */
    disabled?: boolean
    children?: ReactNode
    className?: string
  }
  const Switch: ComponentType<SwitchProps>
  type TabOption = { value?: string; label: string; count?: number; countLabel?: string; attention?: boolean; icon?: IconName; id?: string }

  /** Sections of one page or record, with optional counts. */
  interface TabsProps {
    /** Strings, or { value, label, count, countLabel, attention, icon, id, panelId }. Two to seven. A plain string takes its label as a slug for its value: Opening hours is opening-hours. */
    tabs?: Array<string | TabOption>
    /** The open tab, read from the URL. A tab's value, so the slug for a plain string (opening-hours), never its label: a label matches nothing and the first tab opens. */
    value?: string
    /** The tab open at first when nothing controls it. The first tab by default. Like value, the slug, never the label. */
    defaultValue?: string
    /** Called with the new value. Put it in the URL. */
    onChange?: (value: string) => void
    /** Names the row of tabs for a screen reader: Invoice sections. */
    label?: string
    /** The open tab's panel. Leave it out when the page renders the panel itself, with the tab's id and panelId. */
    children?: ReactNode
    className?: string
  }
  const Tabs: ComponentType<TabsProps>

  /** A category someone assigned: an outlined label with the category's colour dot, so it never reads as a status. */
  interface TagProps {
    /** The category's chart series slot, so it looks the same in a table and in a chart. Grey for unknown or unset. Default "grey". */
    color?: 1 | 2 | 3 | 4 | 5 | 6 | "grey"
    /** False for a token with no category colour, such as a person or a team. Default true. */
    dot?: boolean
    /** Adds a remove button named "Remove [tag]", with a 24px hit area, 40px on a touch screen. */
    onRemove?: () => void
    /** The remove button's name, when the tag's words are not plain text. "Remove [tag]" by default. */
    removeLabel?: string
    /** The category's name. */
    children?: ReactNode
    className?: string
  }
  const Tag: ComponentType<TagProps>

  /** Multi-line text for notes and messages. */
  interface TextAreaProps {
    /** Lines to show. It never starts under 96px, and people can drag it taller. */
    rows?: number
    /** A hard limit. Only then does a count show, read with the field. */
    maxLength?: number
    /** A danger edge that stays danger when focused. Inside a Field, its error sets this. Default false. */
    invalid?: boolean
    /** Faded and unchangeable. Say why in the Field's hint. Default false. */
    disabled?: boolean
    /** A dashed edge. The hint says where the text comes from. Default false. */
    readOnly?: boolean
    /** For a password, key or token someone types or pastes. Turns off autocomplete, autocapitalise, autocorrect and spellcheck; these win over the same props passed beside it. Default false. */
    secret?: boolean
    children?: ReactNode
    className?: string
  }
  const TextArea: ComponentType<TextAreaProps>

  /** A single-line field. */
  interface TextInputProps {
    /** 32, 36 or 44px tall; 40, 44 or 48px on a touch screen, always with 16px text there. Default "md". */
    size?: "sm" | "md" | "lg"
    /** An icon at the start, in the muted text colour. */
    icon?: IconName
    /** Text before the value, such as $ or https://. Read with the field. */
    prefix?: ReactNode
    /** Text after the value, such as kg, % or per hour. Read with the field. */
    suffix?: ReactNode
    /** A danger edge that stays danger when focused. Inside a Field, its error sets this. Default false. */
    invalid?: boolean
    /** Faded and unchangeable. Say why in the Field's hint. Default false. */
    disabled?: boolean
    /** A dashed edge and a lock. The hint says where the value comes from and where to change it. Default false. */
    readOnly?: boolean
    /** For a password, key or token someone types or pastes. Turns off autocomplete, autocapitalise, autocorrect and spellcheck; these win over the same props passed beside it. Default false. */
    secret?: boolean
    children?: ReactNode
    className?: string
  }
  const TextInput: ComponentType<TextInputProps>

  /** An underlined inline link in the link colour. */
  interface TextLinkProps {
    /** Where it goes. It renders through the product's link component, so the starter gets client navigation. */
    href?: string
    /** An icon before the text, such as ArrowLeft for a way back. */
    icon?: IconName
    /** An icon after the text, such as ArrowRight, or ExternalLink for another site. */
    iconRight?: IconName
    /** _blank opens a new tab: screen readers hear that it does, and rel gets noopener. */
    target?: string
    /** On its own, not in a sentence: a card's See all, Forgot your password?. Its tap area grows to 40px on touch, looking no different. Default false. */
    standalone?: boolean
    children?: ReactNode
    className?: string
  }
  const TextLink: ComponentType<TextLinkProps>

  /** The assistant's working line: a small spinner, then what it is doing, in the same shape as the AISteps summary line. */
  interface ThinkingProps {
    /** The work, named: "Reading [12] invoices…". Thinking… only until the work is known. Default "Thinking…". */
    children?: ReactNode
    /** A polite status, so each new line is read out. false inside something with a status line of its own, as AIAnswer and AIProposal have. Default true. */
    live?: boolean
    className?: string
  }
  const Thinking: ComponentType<ThinkingProps>
  type TimelineTone = "neutral" | "success" | "warning" | "danger" | "info" | "ai"

  /** What happened to a record, newest first, with an icon by kind and a time. */
  interface TimelineProps {
    /** Newest first. Each names who did what. */
    items?: { text: ReactNode; time: string; icon?: IconName; tone?: TimelineTone }[]
    /** Three skeleton rows, with Loading activity for screen readers. Default false. */
    loading?: boolean
    /** What shows when nothing has happened. Default "No activity yet". */
    empty?: ReactNode
    /** The history could not load: name the system that failed. Items given stay, as the last good copy. */
    error?: ReactNode
    children?: ReactNode
    className?: string
  }
  const Timeline: ComponentType<TimelineProps>

  /** A time, typed or chosen from a list, in the market's locale. */
  interface TimePickerProps {
    /** The chosen time as HH:mm on the 24-hour clock, when the page holds it. */
    value?: string
    /** The time to start with, as HH:mm, when the TimePicker holds it. */
    defaultValue?: string
    /** Called with the chosen time as HH:mm, or an empty string when the field is cleared. */
    onChange?: (value: string) => void
    /** Minutes between the times in the list. Any time can still be typed. Default 15. */
    step?: number
    /** The earliest time in the list and the earliest accepted, as HH:mm. */
    min?: string
    /** The latest time in the list and the latest accepted, as HH:mm. */
    max?: string
    /** A start time, as HH:mm. The list begins after it, each time shows how long from it in hours (8.5 h), and a time typed without am or pm reads as the one after it. */
    from?: string
    /** An example of a time to type, such as 9:30 am. Never an instruction. */
    placeholder?: string
    /** Design mode: draws the list open in place, for a board. It takes no focus and blocks nothing. Never in a product. Default false. */
    open?: boolean
    /** 32, 36 or 44px tall; 40, 44 or 48px on a touch screen, with 16px text there. Default "md". */
    size?: "sm" | "md" | "lg"
    /** A danger edge that stays danger when focused. Inside a Field, its error sets this, and so does a typed time that does not read. Default false. */
    invalid?: boolean
    /** Faded and closed. Say why in the Field's hint. Default false. */
    disabled?: boolean
    /** Must be filled before the form saves. Inside a Field, the Field's required sets it. Default false. */
    required?: boolean
    /** The form field's name: a hidden input carries the time as HH:mm, for a native form post. */
    name?: string
    /** The input's id. Inside a Field, the Field gives one. */
    id?: string
    /** The name of a TimePicker outside a Field (aria-label in a product). */
    ariaLabel?: string
    children?: ReactNode
    className?: string
  }
  const TimePicker: ComponentType<TimePickerProps>

  /** A brief confirmation after an action, on the inverse surface, with Undo when the action can be reversed. */
  interface ToastProps {
    /** Shown by the icon: CircleCheck, TriangleAlert or CircleAlert. Neutral has none. The surface stays the same. Default "neutral". */
    tone?: "neutral" | "success" | "warning" | "danger"
    /** One sentence, past tense, with a full stop: "[3] invoices sent." */
    children?: ReactNode
    /** Replaces the tone's icon. */
    icon?: IconName
    /** The action's label when the action can be reversed: "Undo". */
    action?: string
    /** Runs the action. */
    onAction?: () => void
    /** Shows a close button. Without it there is none. */
    onClose?: () => void
    /** The close button's label. Its accessible name, like Undo's, ends with the toast's sentence: Dismiss [3] invoices sent. Default "Dismiss". */
    closeLabel?: string
    /** Fixed at the bottom centre of the window, never wider than the screen, as a polite status. ToastRegion places its own toasts. Default false. */
    floating?: boolean
    className?: string
  }
  const Toast: ComponentType<ToastProps>
  type ToastItem = { id: string; message: ReactNode; tone?: "neutral" | "success" | "warning" | "danger"; icon?: IconName; action?: string; onAction?: () => void }

  /** The queue that shows, times and pauses toasts. */
  interface ToastRegionProps {
    /** The toasts as data ({ id, message, tone, icon, action, onAction }), for a board or a product that keeps them in its own state. Without it the region shows the queue ToastRegion.show() fills. */
    items?: ToastItem[]
    /** Called when a toast's time is up, its action ran or Escape closed it. With items, remove it here. */
    onDismiss?: (id: string) => void
    /** Called when a toast's action is pressed, after the item's own onAction. */
    onAction?: (id: string) => void
    /** Renders in place instead of fixed to the window, for a board. Default false. */
    inline?: boolean
    /** The region's accessible name. Default "Notifications". */
    label?: string
    children?: ReactNode
    className?: string
  }
  const ToastRegion: ComponentType<ToastRegionProps> & {
    /** Adds a toast to the queue from anywhere and returns its id. The same id replaces a queued toast. */
    show: (message: ReactNode, options?: Omit<ToastItem, "id" | "message"> & { id?: string }) => string
    /** Removes one toast, or every toast when no id is given. */
    dismiss: (id?: string) => void
  }

  /** A definition behind an info button, opened by a press, a tap or Enter, and read out when it opens. */
  interface ToggletipProps {
    /** The info button's name, saying what it explains: "About [net revenue]". */
    label?: string
    /** The definition: a sentence or two, never anything to press. A Popover holds controls. */
    content?: ReactNode
    /** Where it opens. It flips to stay on screen. Default "top". */
    placement?: "top" | "bottom" | "right" | "left"
    /** Design mode: shows it open, in place, for a board. */
    open?: boolean
    /** The button's icon. Default "Info". */
    icon?: IconName
    children?: ReactNode
    className?: string
  }
  const Toggletip: ComponentType<ToggletipProps>

  /** One row of search, filters and view controls above a table or list, wrapping on narrow screens. */
  interface ToolbarProps {
    /** Required. Names the group for screen readers ([Record] filters). */
    label?: string
    /** Search first, then filter chips, a Spacer, then the view switcher and secondary actions. */
    children?: ReactNode
    /** How many rows are selected. Above zero, the filters give way to the bulk actions. Default 0. */
    selectedCount?: number
    /** The actions for the selected rows, as data, so a board can pass them. They act only on rows on screen. */
    bulkActions?: Array<{ label: string; icon?: IconName; variant?: "secondary" | "primary" | "danger"; disabled?: boolean; onSelect?: () => void }>
    /** Clears the selection. Focus then goes back to the filters, never to the page body. */
    onClearSelection?: () => void
    /** With no filters, what the row says while nothing is selected: the count of what it acts on (12 issues), in the quiet text style. DataTable gives its own. */
    summary?: ReactNode
    /** Sticks to the top of the scrolling area on the canvas colour while the table scrolls, except on a screen under 560px tall. Default true. */
    sticky?: boolean
    className?: string
  }
  const Toolbar: ComponentType<ToolbarProps>

  /** A short label on hover or keyboard focus. */
  interface TooltipProps {
    /** One short sentence at most. Never the only home for something people need, and never interactive. */
    content?: ReactNode
    /** Where it opens. It shifts to stay on screen. Default "top". */
    placement?: "top" | "bottom" | "right"
    /** Design mode: shows it open, in place, for a board. */
    open?: boolean
    /** The control it describes. It must be focusable; when nothing inside is, the wrapper takes focus instead. */
    children?: ReactNode
    className?: string
  }
  const Tooltip: ComponentType<TooltipProps>

  /** Choosing the account, workspace or client someone is working in, from the account button. */
  interface WorkspaceSwitcherProps {
    /** The signed-in person: the account button shows them. */
    user?: { name: string, role?: string, src?: string }
    /** Every workspace the person can switch to, the current one included. role is theirs there, shown under its name. */
    workspaces?: Array<{ value: string, name: string, role?: string }>
    /** The current workspace's value. It shows on the account button. */
    value?: string
    /** Called with the chosen workspace's value. The product switches, then sets value. */
    onChange?: (value: string) => void
    /** More of the account menu after a separator: settings, help, sign out. As Menu's items. */
    items?: MenuEntry[]
    /** The workspaces' group label in the menu. Default "Workspaces". */
    label?: string
    /** Shows the menu open, for a design on a canvas: a still picture with no live layer, so the board keeps its Escape key and its tab order. Default false. */
    open?: boolean
    children?: ReactNode
    className?: string
  }
  const WorkspaceSwitcher: ComponentType<WorkspaceSwitcherProps>
}

declare global {
  interface Window { Jiffi: typeof Jiffi }
}

export {}
