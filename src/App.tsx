import { useState } from 'react'
import { AdminArea } from './components/AdminArea'
import { CommentManagement } from './components/CommentManagement'
import { MetricCard } from './components/MetricCard'
import { RolesTable } from './components/RolesTable'
import { SectionCard } from './components/SectionCard'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { UserTable } from './components/UserTable'
import mockData from './api/mockData.json'
import type { BlogPost, CommentItem, DashboardUser, RolePermission } from './api/types'

const dashboardStats = mockData.dashboardStats
const users = mockData.users as DashboardUser[]
const rolePermissions = mockData.rolePermissions as RolePermission[]
const comments = mockData.comments as CommentItem[]
const blogStats = mockData.blogStats
const recentBlogs = mockData.recentBlogs as BlogPost[]

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeItem, setActiveItem] = useState('Dashboard')

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_10%_10%,rgba(237,126,7,0.22),transparent_45%),linear-gradient(180deg,#ffffff_0%,#f7f8fb_100%)]">
      <TopBar
        onProfileToggle={() => setSidebarOpen((value) => !value)}
      />
      <div className="w-full flex justify-center">
        <main className="w-full max-w-7xl">
          <div className="w-full space-y-4 px-3 py-4 sm:space-y-6 sm:px-6 sm:py-6 md:px-8">
            <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {dashboardStats.map((stat) => (
                <MetricCard key={stat.label} label={stat.label} value={stat.value} change={stat.change} />
              ))}
            </section>

            <div className="grid gap-4 sm:gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <SectionCard
                  title="Users"
                  subtitle="Manage users, roles, and quick actions"
                  rightSlot={
                    <button
                      type="button"
                      className="rounded-lg bg-[#ed7e07] px-3 py-2 text-sm font-semibold text-[#0f1729]"
                    >
                      Add User
                    </button>
                  }
                >
                  <UserTable rows={users} />
                </SectionCard>
              </div>

              <div className="lg:col-span-4">
                <SectionCard title="User Roles" subtitle="Role-based access overview">
                  <RolesTable rows={rolePermissions} />
                </SectionCard>
              </div>
            </div>

            <div className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-2">
              <div>
                <SectionCard title="Comments" subtitle="Moderate and review user comments">
                  <CommentManagement rows={comments} />
                </SectionCard>
              </div>

              <div>
                <SectionCard title="Blogs" subtitle="Blog stats and recent posts">
                  <AdminArea stats={blogStats} recent={recentBlogs} />
                </SectionCard>
              </div>
            </div>
          </div>
        </main>

        <Sidebar
          open={sidebarOpen}
          activeItem={activeItem}
          onClose={() => setSidebarOpen(false)}
          onSelect={setActiveItem}
        />
      </div>
    </div>
  )
}

export default App
