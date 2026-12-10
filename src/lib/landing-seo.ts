import { PARENT_NAME, PARENT_URL, SITE_NAME, SITE_URL } from "@/lib/site";

/** Crawlable copy describing what TasksOS does — used in JSON-LD, noscript, and meta. */
export const WHAT_TASKSOS_DOES =
  "TasksOS is the task and project management app from Rasim Labs, built for Micro, Small & Medium Enterprises (MSMEs) and growing teams worldwide. It combines Kanban task boards, visual Brain Boards for brainstorming, team activity feed, workspace announcements, role-based permissions, and integrated support ticketing in one affordable workspace — so teams stop paying for separate tools like Zoho Projects, Monday.com, ClickUp, Trello, Slack, and Miro.";

export const LANDING_FAQS = [
  {
    question: "What is TasksOS and what does it do?",
    answer:
      "TasksOS (tasksos.rasimlabs.store) is a task and project management workspace by Rasim Labs. It helps MSME teams assign work on Kanban boards, brainstorm on Brain Boards, track progress in an activity feed, post pinned announcements, manage teams with granular permissions, and raise support tickets — all in one app. Free plan available; Pro is ₹299/user/month + GST 18%.",
  },
  {
    question: "How does TasksOS benefit MSMEs compared to other task management apps?",
    answer:
      "Micro, Small & Medium Enterprises (MSMEs) often pay for multiple tools like Zoho or Trello (tasks), Slack (chat), Miro (whiteboards), and Zendesk (support). TasksOS integrates these core functions under one roof at an affordable price, saving MSMEs up to 80% on software subscriptions and reducing admin complexity.",
  },
  {
    question: "Can I customize the design system and theme accent colors?",
    answer:
      "Yes. TasksOS includes a built-in Appearance Drawer. Select accent colors (Blue, Indigo, Violet, Teal, Rose) and toggle dark, light, or system themes. Changes apply globally across your workspace.",
  },
  {
    question: "Is there built-in customer support ticketing?",
    answer:
      "Yes. TasksOS has an integrated Support Center. Users can submit and track support tickets from the dashboard sidebar without external email or helpdesk tools.",
  },
  {
    question: "How does the Brain Board feature work?",
    answer:
      "Brain Board is a visual ideation whiteboard. Place sticky notes, capture sketches, cluster ideas, and map project scopes before turning them into Kanban tasks.",
  },
  {
    question: "Is TasksOS part of Rasim Labs?",
    answer:
      `Yes. TasksOS is one product in the Rasim Labs ecosystem alongside HR (hr.anshapps.com), Expense (expense.anshapps.com), and Visitor (visitor.anshapps.com). The parent company is ${PARENT_NAME} (${PARENT_URL}).`,
  },
] as const;

export const ECOSYSTEM_LINKS = [
  { name: PARENT_NAME, url: PARENT_URL },
  { name: SITE_NAME, url: SITE_URL },
  { name: "HR", url: "https://hr.anshapps.com" },
  { name: "Expense", url: "https://expense.anshapps.com" },
  { name: "Visitor", url: "https://visitor.anshapps.com" },
] as const;
