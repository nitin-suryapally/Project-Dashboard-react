import { create } from 'zustand'
import { persist, devtools } from 'zustand/middleware'
import { shallow } from 'zustand/shallow'
import { toast } from 'react-hot-toast'

// Core state shape
const createProjectsSlice = (set, get) => ({
  // Raw state
  projects: [],
  loading: false,
  error: null,

  // 🆕 INDIVIDUAL SELECTORS (subscribe only to what you need)
  useProjects: () => get().projects,
  useLoading: () => get().loading,
  useError: () => get().error,

  // 🆕 COMBINED SELECTORS (shallow equality)
  useProjectsStatus: () => ({
    projects: get().projects,
    loading: get().loading
  }),

  // Actions (always subscribe to actions)
  fetchProjects: async () => {
    const { setLoading, setError, setProjects } = get()
    
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=50')
      
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      
      const projects = await response.json()
      const enrichedProjects = projects.map(p => ({
        ...p,
        status: getStatus(p.userId),
        updatedAt: new Date(
          Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000
        ).toISOString()
      }))
      
      setProjects(enrichedProjects)
    } catch (error) {
      const errorMsg = error.message || 'Unknown error'
      setError(errorMsg)
      toast.error(errorMsg)
    } finally {
      setLoading(false)
    }
  },

  // 🆕 Setter actions
  setProjects: (projects) => set({ projects }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  // 🆕 Reset action
  reset: () => set({ projects: [], loading: false, error: null })
})

// 🆕 Export individual selectors as custom hooks
export const useProjects = () => useProjectsStore(state => state.projects)
export const useProjectsLoading = () => useProjectsStore(state => state.loading)
export const useProjectsError = () => useProjectsStore(state => state.error)

// 🆕 Combined selectors with shallow equality
export const useProjectsStatus = () => 
  useProjectsStore(state => ({
    projects: state.projects,
    loading: state.loading
  }), shallow)

// 🆕 Main actions
export const useProjectsActions = () => {
  const fetchProjects = useProjectsStore(state => state.fetchProjects)
  const reset = useProjectsStore(state => state.reset)
  return { fetchProjects, reset }
}

// 🆕 Full store (fallback)
const useProjectsStore = create(
  devtools(
    persist(createProjectsSlice, {
      name: 'projects-storage'
    }),
    { name: 'Projects Store' }
  )
)

// Helper
const getStatus = (userId) => {
  const statuses = ['Active', 'In Progress', 'Completed', 'On Hold']
  return statuses[userId % statuses.length]
}

export default useProjectsStore
