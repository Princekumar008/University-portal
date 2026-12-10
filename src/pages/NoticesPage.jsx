import { useState } from 'react'
import { BookOpen, Calendar, Newspaper, Pin, Search } from 'lucide-react'
import { usePortal } from '../context/PortalContext'
import { BLOG_POSTS, NOTICES_DATA } from '../data/universityData'
import { Badge, Card, Modal, PageBanner, SectionHeader } from '../components/UI'

export default function NoticesPage() {
  const { trackEvent } = usePortal()
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [activePost, setActivePost] = useState(null)

  const filteredNotices = NOTICES_DATA.filter((n) => {
    const catMatch = category === 'All' || n.category === category
    const q = search.trim().toLowerCase()
    const searchMatch =
      !q ||
      n.title.toLowerCase().includes(q) ||
      n.summary.toLowerCase().includes(q) ||
      n.department.toLowerCase().includes(q)
    return catMatch && searchMatch
  })

  const handleOpenPost = (post) => {
    setActivePost(post)
    trackEvent({
      type: 'notice_read',
      label: `Read Campus Blog: ${post.title}`,
      category: post.tag,
      target: post.title,
    })
  }

  return (
    <div className="space-y-6">
      <PageBanner
        badge={<Badge tone="rose">Campus Circulars & Editorial</Badge>}
        title="University Notices & Student Blog"
        subtitle="Stay updated with official examination circulars, academic policies, campus events, and peer study guides."
      />

      {/* Search & Category Filter */}
      <Card className="p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notices, departments, deadlines..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['All', 'Examinations', 'Academic', 'Campus Events', 'Placements'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  category === cat
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Official Notices */}
      <div className="space-y-3">
        <SectionHeader
          title={`Official University Notices (${filteredNotices.length})`}
          subtitle="Circulars published by Registrar, Dean of Academics, and Examination Cell"
        />
        <div className="grid gap-4 md:grid-cols-2">
          {filteredNotices.map((notice) => (
            <Card key={notice.id} className="p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {notice.pinned && (
                    <Badge tone="rose">
                      <Pin className="h-3 w-3" /> Pinned
                    </Badge>
                  )}
                  <Badge tone="blue">{notice.category}</Badge>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                  <Calendar className="h-3 w-3" /> {notice.date}
                </span>
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900">{notice.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{notice.summary}</p>
              <p className="mt-3 border-t border-slate-100 pt-2.5 text-[11px] font-semibold text-slate-500">
                Issued by: {notice.department}
              </p>
            </Card>
          ))}
        </div>
      </div>

      {/* Campus Blog & Study Articles */}
      <div className="space-y-3 pt-2">
        <SectionHeader
          title="Meridian Campus Blog & Study Guides"
          subtitle="Curated articles from faculty advisors, research labs, and career mentors"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <Card key={post.id} className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between">
                  <Badge tone="indigo">{post.tag}</Badge>
                  <span className="text-[11px] text-slate-400">{post.readTime}</span>
                </div>
                <h3 className="mt-3 text-base font-bold leading-snug text-slate-900">
                  {post.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{post.excerpt}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <div className="text-[11px] text-slate-500">
                  <p className="font-semibold text-slate-700">{post.author}</p>
                  <p>{post.date}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenPost(post)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Read
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <Modal
        open={Boolean(activePost)}
        onClose={() => setActivePost(null)}
        title={activePost?.title || ''}
        subtitle={
          activePost ? `${activePost.author} • ${activePost.date} • ${activePost.readTime}` : ''
        }
      >
        {activePost && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Newspaper className="h-4 w-4 text-indigo-600" />
              <Badge tone="indigo">{activePost.tag}</Badge>
              <span className="text-xs text-slate-500">{activePost.role}</span>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-slate-700">
              {activePost.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
