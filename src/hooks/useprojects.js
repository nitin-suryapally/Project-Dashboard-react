import { useCallback, useEffect, useState } from "react";

const useProjects = () => {
  const [state, setState] = useState({
    projects: [],
    loading: false,
    error: null,
  });

  const fetchProjects = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=50"
      );

      if (!response.ok) {
        throw new Error(`HTTp error ${response.status} : failed to fetch data`);
      }

      const projects = await response.json();

      const enrichedProjects = projects.map((project) => ({
        ...project,
        status: getStatus(project.userId),
        updatedAt: new Date(
          Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000
        ).toISOString(),
      }));

      setState({
        projects: enrichedProjects,
        loading: false,
        error: null,
      });
    } catch (error) {
      console.error("Fetch error:", error);
      const errorMsg = error.message || "Unknown error occurred";
      setState({
        projects: [],
        loading: false,
        error: errorMsg,
      });
      toast.error(errorMsg);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  return {
    projects: state.projects,
    loading: state.loading,
    error: state.error,
    refetch: fetchProjects,
  };
};

const getStatus = (userId) => {
  const statuses = ["Active", "In Progress", "Completed", "On Hold"];
  return statuses[userId % statuses.length];
};

export default useProjects;
