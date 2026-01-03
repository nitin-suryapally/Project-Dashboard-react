import React, { useState, useEffect, useMemo, useRef } from "react";

// 🆕 Granular imports - subscribe ONLY to needed slices
import {
  useProjects,
  useProjectsLoading,
  useProjectsError,
  useProjectsActions,
} from "../store/projectStore.js";
import ProjectCard from "./ProjectCard.jsx";
import LoadingSpinner from "./LoadingSpinner.jsx";
import ErrorState from "./ErrorState.jsx";
import EmptyState from "./EmptyState.jsx";

const ProjectsDashboard = () => {
  // 🔥 SELECTIVE SUBSCRIPTIONS (no unnecessary re-renders!)
  const projects = useProjects();
  const loading = useProjectsLoading();
  const error = useProjectsError();
  const { fetchProjects } = useProjectsActions();

  // Local UI state (unchanged)
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("updated");
  const searchRef = useRef("");

  // Load on mount
  useEffect(() => {
    fetchProjects();
  }, []);

  // Memoized processing
  const processedProjects = useMemo(() => {
    let filtered = projects;

    if (searchTerm.trim()) {
      const lowerSearch = searchTerm.toLowerCase();
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(lowerSearch)
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((p) => p.status === statusFilter);
    }

    return filtered.sort((a, b) => {
      if (sortBy === "name") return a.title.localeCompare(b.title);
      if (sortBy === "status") return a.status.localeCompare(b.status);
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
  }, [projects, searchTerm, statusFilter, sortBy]);

  // Status options
  const statusOptions = useMemo(() => {
    const statuses = projects
      .reduce(
        (acc, p) => {
          if (!acc.includes(p.status)) acc.push(p.status);
          return acc;
        },
        ["all"]
      )
      .sort();
    return statuses;
  }, [projects]);

  // Event handlers
  const handleSearch = (e) => setSearchTerm(e.target.value);
  const handleStatusFilter = (status) => setStatusFilter(status);
  const handleSortChange = (sort) => setSortBy(sort);
  const handleRetry = () => fetchProjects();

  // Conditional render
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorState error={error} onRetry={handleRetry} />;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1 className="dashboard-title">
            Projects Dashboard
            <span className="stats-badge">
              {processedProjects.length} of {projects.length}
            </span>
          </h1>

          <div className="controls-row">
            {/* Search */}
            <div className="search-container">
              <svg className="search-icon" viewBox="0 0 24 24">
                <path
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
              <input
                placeholder="Search projects..."
                value={searchTerm}
                onChange={handleSearch}
                className="search-input"
              />
            </div>

            {/* Filters */}
            <div className="filter-sort-group">
              <select
                value={statusFilter}
                onChange={(e) => handleStatusFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Statuses</option>
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="sort-select"
              >
                <option value="updated">Last Updated</option>
                <option value="name">Name</option>
                <option value="status">Status</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        {processedProjects.length === 0 ? (
          <EmptyState onRefresh={handleRetry} />
        ) : (
          <div className="projects-grid">
            {processedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default ProjectsDashboard;
