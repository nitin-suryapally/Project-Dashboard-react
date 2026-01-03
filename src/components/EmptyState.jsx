

const EmptyState = ({ onRefresh }) => (
  <div className="empty-state">
    <div className="empty-icon">📭</div>
    <h3 className="empty-title">No projects found</h3>
    <p className="empty-subtitle">
      Try adjusting your search or filters
    </p>
    <button onClick={onRefresh} className="refresh-btn">
      Refresh Data
    </button>
  </div>
)

export default EmptyState
