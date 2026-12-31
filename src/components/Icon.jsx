import { HugeiconsIcon } from '@hugeicons/react'
import {
  AiMagicIcon, Analytics01Icon, ApiIcon, ArrowDown01Icon, ArrowExpand01Icon, ArrowUpRight01Icon, BookOpen01Icon,
  Briefcase01Icon, Building03Icon, Building06Icon, Cancel01Icon, DashboardSquare01Icon, Database01Icon, Factory01Icon, FilterHorizontalIcon,
  HashtagIcon, HelpCircleIcon, LeftToRightListBulletIcon, Link01Icon, Location01Icon, Mail01Icon, Mortarboard01Icon,
  PlugSocketIcon, Search01Icon, Settings01Icon, StarIcon, Tag01Icon, ToolsIcon, UnfoldMoreIcon, UserAdd01Icon,
  UserGroupIcon, UserSearch01Icon, UserSwitchIcon, WorkHistoryIcon,
} from '@hugeicons/core-free-icons'

// All icons come from Hugeicons. To swap one, change it here.
// With a Pro license you can import the same names from a @hugeicons-pro package instead.
const icons = {
  data: Database01Icon,
  crm: PlugSocketIcon,
  api: ApiIcon,
  blog: BookOpen01Icon,
  tools: ToolsIcon,
  mail: Mail01Icon,
  'arrow-up-right': ArrowUpRight01Icon,
  expand: ArrowExpand01Icon,
  close: Cancel01Icon,
  star: StarIcon,
  home: DashboardSquare01Icon,
  'search-grid': UserSearch01Icon,
  list: LeftToRightListBulletIcon,
  setting: Settings01Icon,
  briefcase: Briefcase01Icon,
  industry: Factory01Icon, FilterHorizontalIcon,
  employees: UserGroupIcon,
  company: Building03Icon,
  location: Location01Icon,
  seniority: Analytics01Icon,
  keyword: Tag01Icon,
  filter: FilterHorizontalIcon,
  hash: HashtagIcon,
  'job-change': UserSwitchIcon,
  'user-plus': UserAdd01Icon,
  'company-plus': Building06Icon,
  experience: WorkHistoryIcon,
  university: Mortarboard01Icon,
  'chevron-down': ArrowDown01Icon,
  sort: UnfoldMoreIcon,
  search: Search01Icon,
  wand: AiMagicIcon,
  link: Link01Icon,
  help: HelpCircleIcon,
}

export default function Icon({ name, size = 20, filled = false, className = '' }) {
  // Small icons get a slightly thicker line so they stay easy to see.
  return (
    <HugeiconsIcon icon={icons[name]} size={size} strokeWidth={size <= 14 ? 2 : 1.6} aria-hidden="true"
      className={`shrink-0 ${filled ? '[&_path]:fill-current' : ''} ${className}`} />
  )
}
