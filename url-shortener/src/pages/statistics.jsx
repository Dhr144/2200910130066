import StatsSummary from "../components/StatsSummary";
import StatsTable from "../components/StatsTable";
import { useStatistics } from "../hooks/useStatistics";

export default function StatisticsPage() {
  const { data: stats, isLoading, refetch } = useStatistics();

  const handleRefresh = () => {
    refetch();
  };

  if (isLoading) {
    return (
      <main className="main">
        <div className="container">
          <div className="loading-container">
            <div className="loading">
              <div className="spinner"></div>
              Loading statistics...
            </div>
          </div>
        </div>
      </main>
    );
  }

  const hasData = stats && stats.urls && stats.urls.length > 0;

  return (
    <main className="main">
      <div className="container">
        <div className="stats-header">
          <div>
            <h1 className="page-title">URL Statistics</h1>
            <p className="page-subtitle">
              Comprehensive analytics for all your shortened URLs
            </p>
          </div>
          <button 
            className="btn btn-secondary" 
            onClick={handleRefresh}
            data-testid="button-refresh"
          >
            🔄 Refresh Data
          </button>
        </div>

        {hasData ? (
          <>
            <StatsSummary stats={stats.summary} />
            <StatsTable urls={stats.urls} />
          </>
        ) : (
          <div className="empty-state" data-testid="empty-state">
            <div className="empty-state-icon">📊</div>
            <h3>No URL statistics available</h3>
            <p>Create some shortened URLs to see statistics here.</p>
            <button 
              className="btn btn-primary"
              onClick={() => window.location.href = "/"}
              data-testid="button-create-first-url"
            >
              Create Your First URL
            </button>
          </div>
        )}
      </div>
    </main>
  );
}