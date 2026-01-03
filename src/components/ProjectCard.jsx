// src/components/ProjectCard.jsx - Memoized with Zustand + Proper Props
import React, { useMemo } from 'react'
// import { useProjects } from '@/store/projectsStore' // Zustand selector (optional)

// 🆕 Proper single project prop (not projects array)
const ProjectCard = React.memo(({ project }) => {
  // Memoized date formatting (runs once per project)
  const formatDate = useMemo(() => (isoString) => {
    return new Date(isoString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }, [])

  // Memoized status className (avoids recalculation)
  const statusClass = useMemo(() => {
    return `status-badge status-${project.status
      .toLowerCase()
      .replace(/\s+/g, '-')}`
  }, [project.status])

  // Memoized truncated text (stable across renders)
  const truncatedTitle = useMemo(() => 
    truncateText(project.title, 60), [project.title]
  )
  const truncatedBody = useMemo(() => 
    truncateText(project.body, 100), [project.body]
  )

  // Memoized formatted date
  const formattedDate = useMemo(() => 
    formatDate(project.updatedAt), [project.updatedAt, formatDate]
  )

  return (
    <article className="project-card" aria-label={`Project ${project.id}`}>
      <div className="card-header">
        <h3 className="project-title" title={project.title}>
          {truncatedTitle}
        </h3>
        <span className={statusClass} aria-label={`Status: ${project.status}`}>
          {project.status}
        </span>
      </div>

      <p className="project-description" title={project.body}>
        {truncatedBody}...
      </p>

      <div className="card-footer">
        <span className="project-id" aria-label={`Project ID ${project.id}`}>
          ID: {project.id}
        </span>
        <time 
          className="updated-date" 
          dateTime={project.updatedAt}
          aria-label={`Updated on ${formattedDate}`}
        >
          Updated: {formattedDate}
        </time>
      </div>
    </article>
  )
})

// 🆕 Stable truncateText (outside component)
const truncateText = (text, maxLength) => {
  return text?.length > maxLength 
    ? text.substring(0, maxLength) + '...' 
    : text || ''
}

ProjectCard.displayName = 'ProjectCard'

// 🆕 PropTypes for production (optional)
ProjectCard.propTypes = {
  project: {
    id: 'number',
    title: 'string',
    body: 'string',
    status: 'string',
    updatedAt: 'string'
  }
}

export default ProjectCard
