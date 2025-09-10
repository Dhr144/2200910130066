import { useState } from "react";

export default function StatsTable({ urls }) {
  const [expandedRows, setExpandedRows] = useState(new Set());

  const toggleDetails = (urlId) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(urlId)) {
      newExpanded.delete(urlId);
    } else {
      newExpanded.add(urlId);
    }
    setExpandedRows(newExpanded);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const truncateUrl = (url, maxLength = 50) => {
    if (url.length <= maxLength) return url;
    return url.substring(0, maxLength) + "...";
  };

  return (
    <div className="stats-table-container">
      <table className="stats-table">
        <thead>
          <tr>
            <th>Short URL</th>
            <th>Original URL</th>
            <th>Created</th>
            <th>Expires</th>
            <th>Clicks</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {urls.map((url, index) => (
            <>
              <tr key={url.id || index} data-testid={`url-row-${index}`}>
                <td>
                  <a
                    href={url.shortUrl}
                    className="short-url-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`short-url-link-${index}`}
                  >
                    {url.shortcode || url.shortUrl}
                  </a>
                </td>
                <td
                  style={{
                    maxWidth: "300px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  }}
                  title={url.originalUrl}
                  data-testid={`original-url-${index}`}
                >
                  {truncateUrl(url.originalUrl)}
                </td>
                <td data-testid={`created-date-${index}`}>
                  {formatDate(url.createdDate)}
                </td>
                <td data-testid={`expiry-date-${index}`}>
                  {formatDate(url.expiryDate)}
                </td>
                <td data-testid={`click-count-${index}`}>
                  {url.clickCount || 0}
                </td>
                <td>
                  <button
                    className="expand-btn"
                    onClick={() => toggleDetails(url.id || index)}
                    data-testid={`expand-button-${index}`}
                  >
                    📊 {expandedRows.has(url.id || index) ? "Hide" : "Details"}
                  </button>
                </td>
              </tr>
              {expandedRows.has(url.id || index) && (
                <tr className="expanded-details" data-testid={`expanded-details-${index}`}>
                  <td colSpan="6">
                    <div className="detail-grid">
                      <div className="detail-item">
                        <span className="detail-label">Custom Shortcode</span>
                        <span className="detail-value" data-testid={`detail-shortcode-${index}`}>
                          {url.customShortcode || "Auto-generated"}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Last Clicked</span>
                        <span className="detail-value" data-testid={`detail-last-clicked-${index}`}>
                          {formatDate(url.lastClicked) || "Never"}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Top Source</span>
                        <span className="detail-value" data-testid={`detail-top-source-${index}`}>
                          {url.topSource || "Direct Traffic"}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Top Location</span>
                        <span className="detail-value" data-testid={`detail-top-location-${index}`}>
                          {url.topLocation || "Unknown"}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Recent Clicks</span>
                        <span className="detail-value" data-testid={`detail-recent-clicks-${index}`}>
                          {url.recentClicks || "No recent clicks"}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Status</span>
                        <span className="detail-value" data-testid={`detail-status-${index}`}>
                          {url.status || (new Date(url.expiryDate) > new Date() ? "Active" : "Expired")}
                        </span>
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
}