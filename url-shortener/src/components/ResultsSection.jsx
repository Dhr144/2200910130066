export default function ResultsSection({ results }) {
    const copyToClipboard = async (text) => {
      try {
        await navigator.clipboard.writeText(text);
        console.log("Copied to clipboard:", text);
      } catch (err) {
        console.error("Failed to copy:", err);
      }
    };
  
    const formatDate = (dateString) => {
      if (!dateString) return "N/A";
      return new Date(dateString).toLocaleString();
    };
  
    return (
      <div className="results-section show" data-testid="results-section">
        <h2 className="form-title" style={{ marginBottom: "1.5rem" }}>
          Shortened URLs
        </h2>
        <div className="results-grid">
          {results.map((result, index) => (
            <div key={index} className="result-card" data-testid={`result-card-${index}`}>
              <div className="result-header">
                <div className={`result-status ${result.success ? "success" : "error"}`}>
                  {result.success ? "Success" : "Error"}
                </div>
                <span data-testid={`timestamp-${index}`}>
                  Created: {formatDate(result.timestamp)}
                </span>
              </div>
  
              {result.success ? (
                <div className="result-urls">
                  <div className="url-row">
                    <span className="url-label">Original:</span>
                    <div className="url-value" data-testid={`original-url-${index}`}>
                      {result.originalUrl}
                    </div>
                    <button
                      className="copy-btn"
                      onClick={() => copyToClipboard(result.originalUrl)}
                      data-testid={`copy-original-${index}`}
                    >
                      📋
                    </button>
                  </div>
                  <div className="url-row">
                    <span className="url-label">Short URL:</span>
                    <div className="url-value" data-testid={`short-url-${index}`}>
                      {result.shortUrl}
                    </div>
                    <button
                      className="copy-btn"
                      onClick={() => copyToClipboard(result.shortUrl)}
                      data-testid={`copy-short-${index}`}
                    >
                      📋
                    </button>
                  </div>
                  <div className="url-row">
                    <span className="url-label">Expires:</span>
                    <div className="url-value" data-testid={`expiry-${index}`}>
                      {formatDate(result.expiryDate)}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="error-message" data-testid={`error-message-${index}`}>
                  {result.error || "An error occurred while shortening this URL"}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }