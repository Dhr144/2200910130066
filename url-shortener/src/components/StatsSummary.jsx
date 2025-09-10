export default function StatsSummary({ stats }) {
    const summaryData = [
      {
        value: stats?.totalUrls || 0,
        label: "Total URLs Created",
        testId: "stat-total-urls"
      },
      {
        value: stats?.totalClicks || 0,
        label: "Total Clicks",
        testId: "stat-total-clicks"
      },
      {
        value: stats?.activeUrls || 0,
        label: "Active URLs",
        testId: "stat-active-urls"
      },
      {
        value: stats?.clicksToday || 0,
        label: "Clicks Today",
        testId: "stat-clicks-today"
      }
    ];
  
    const formatNumber = (num) => {
      if (num >= 1000) {
        return (num / 1000).toFixed(1) + "k";
      }
      return num.toLocaleString();
    };
  
    return (
      <div className="stats-summary">
        {summaryData.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-value" data-testid={stat.testId}>
              {formatNumber(stat.value)}
            </div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    );
  }