import React from 'react'
import appwriteServie from "../appwrite/config"
import { Link } from 'react-router-dom'
import { useSelector } from "react-redux"

function getReadingTime(content) {
  if (!content) return null
  const text = content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
  if (!text) return null
  const words = text.split(" ").length
  return Math.max(1, Math.round(words / 220))
}

function getInitials(value) {
  if (!value) return "U"
  const parts = value.trim().split(" ").filter(Boolean)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
}

function getHue(seed) {
  if (!seed) return 180
  let hash = 0
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash + seed.charCodeAt(i) * (i + 1)) % 360
  }
  return hash
}

function PostCard({ $id, title, featuredImage, userId, authorName, $createdAt, content }) {
  const currentUserId = useSelector((state) => state.auth.userData?.$id)
  const isCurrentUser = currentUserId && userId === currentUserId
  const authorLabel = isCurrentUser ? "You" : (authorName || (userId ? `@${userId.slice(0, 8)}` : "Unknown"))
  const createdLabel = $createdAt
    ? new Date($createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : "Recently"
  const readTime = getReadingTime(content)
  const seed = authorName || userId || title
  const avatarStyle = { background: `hsl(${getHue(seed)}, 70%, 42%)` }

  return (
    <Link to={`/post/${$id}`} className='group block'>
       <div className='surface-card w-full rounded-2xl p-4 transition hover:-translate-y-0.5'>
        <div className='mb-4 overflow-hidden rounded-xl border border-[color:var(--border)]'>
            <div className='aspect-[16/9] w-full overflow-hidden'>
              <img
                src={appwriteServie.getFilePreview(featuredImage)}
                alt={title}
                className='h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]'
              />
            </div>
        </div>

        <div className='flex items-center gap-3'>
          <div
            className='flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-white'
            style={avatarStyle}
          >
            {getInitials(authorName || userId)}
          </div>
          <div className='flex-1'>
            <p className='text-sm font-semibold text-[var(--text)]'>{authorLabel}</p>
            <div className='flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]'>
              <span>{createdLabel}</span>
              {readTime ? <span className='meta-pill rounded-full px-2 py-0.5'>{readTime} min read</span> : null}
            </div>
          </div>
        </div>

        <h2 className='mt-4 text-lg font-semibold leading-snug text-[var(--text)]'>{title}</h2>
       </div>
    </Link>
  )
}

export default PostCard