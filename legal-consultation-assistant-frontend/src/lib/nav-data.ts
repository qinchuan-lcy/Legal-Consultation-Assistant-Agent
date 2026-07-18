export type NavChildItem = {
  title: string
  url: string
}

export type NavItem = {
  title: string
  url: string
  items: NavChildItem[]
}

export const navData: NavItem[] = [
  {
    title: "知识库管理",
    url: "#",
    items: [
      {
        title: "案例库",
        url: "/views/admin/knowledge-base-management/case_base",
      },
      {
        title: "法律库",
        url: "/views/admin/knowledge-base-management/law_base",
      },
    ],
  },
  {
    title: "用户管理",
    url: "/views/admin/user_management",
    items: [],
  },
  {
    title: "对话测试",
    url: "/views/admin/chat_test",
    items: [],
  },
]

export function findNavItemByUrl(
  pathname: string
): { parent?: NavItem; child?: NavChildItem } {
  for (const item of navData) {
    if (item.items && item.items.length > 0) {
      for (const child of item.items) {
        if (child.url === pathname) {
          return { parent: item, child }
        }
      }
    }
    if (item.url === pathname) {
      return { parent: item }
    }
  }
  return {}
}
