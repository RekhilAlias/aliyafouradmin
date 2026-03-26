export type DashboardUser = {
  id: number
  name: string
  email: string
  role: string
  status: 'Active' | 'Pending' | 'Suspended'
  lastActive: string
}

export type RolePermission = {
  id: number
  role: string
  members: number
  permissionSet: string
}

export type CommentItem = {
  id: number
  author: string
  content: string
  post: string
  status: 'Visible' | 'Hidden' | 'Review'
  reported: boolean
}

export type BlogPost = {
  id: number
  title: string
  author: string
  category: string
  date: string
  status: 'Published' | 'Draft' | 'Archived'
  views: number
}