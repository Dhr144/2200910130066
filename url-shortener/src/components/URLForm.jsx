import { useState } from "react";
import { useUrlShortener } from "../hooks/useUrlShortener";
import { validateUrl, validateValidity, validateShortcode } from "../lib/validation";

export default function URLForm({ onResults }) {
  const [urlInputs, setUrlInputs] = useState([
    { longUrl: "", validity: "", shortcode: "", errors: {} }
  ]);
  
  const { shortenUrls, isLoading } = useUrlShortener();

  const addUrlInput = () => {
    if (urlInputs.length < 5) {
      setUrlInputs([
        ...urlInputs,
        { longUrl: "", validity: "", shortcode: "", errors: {} }
      ]);
    }
  };

  const removeUrlInput = (index) => {
    if (urlInputs.length > 1) {
      setUrlInputs(urlInputs.filter((_, i) => i !== index));
    }
  };

  const updateUrlInput = (index, field, value) => {
    const newInputs = [...urlInputs];
    newInputs[index] = { ...newInputs[index], [field]: value };
    setUrlInputs(newInputs);
  };

  const validateForm = () => {
    const newInputs = urlInputs.map(input => {
      const errors = {};
      
      if (!input.longUrl.trim()) {
        errors.longUrl = "URL is required";
      } else if (!validateUrl(input.longUrl)) {
        errors.longUrl = "Please enter a valid URL";
      }

      if (input.validity && !validateValidity(input.validity)) {
        errors.validity = "Please enter a valid number of minutes";
      }

      if (input.shortcode && !validateShortcode(input.shortcode)) {
        errors.shortcode = "Shortcode must be alphanumeric";
      }

      return { ...input, errors };
    });

    setUrlInputs(newInputs);
    return newInputs.every(input => Object.keys(input.errors).length === 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const urlsToShorten = urlInputs
      .filter(input => input.longUrl.trim())
      .map(input => ({
        longUrl: input.longUrl.trim(),
        validity: input.validity ? parseInt(input.validity) : 30,
        shortcode: input.shortcode.trim() || undefined
      }));

    try {
      const results = await shortenUrls(urlsToShorten);
      onResults(results);
    } catch (error) {
      console.error("Error shortening URLs:", error);
    }
  };

  return (
    <div className="url-form-container">
      <div className="form-header">
        <h2 className="form-title">Enter URLs to Shorten</h2>
        <div className="url-counter" data-testid="url-counter">
          {urlInputs.filter(input => input.longUrl.trim()).length} / 5 URLs
        </div>
      </div>

      <form onSubmit={handleSubmit} data-testid="url-form">
        <div className="url-inputs">
          {urlInputs.map((input, index) => (
            <div key={index} className="url-input-group">
              <div className="input-group">
                <label className="input-label" htmlFor={`url-${index}`}>
                  Long URL *
                </label>
                <input
                  type="url"
                  id={`url-${index}`}
                  className={`input-field ${input.errors.longUrl ? "error" : ""}`}
                  placeholder="https://example.com/very-long-url-here"
                  value={input.longUrl}
                  onChange={(e) => updateUrlInput(index, "longUrl", e.target.value)}
                  data-testid={`input-url-${index}`}
                />
                {input.errors.longUrl && (
                  <div className="input-error" data-testid={`error-url-${index}`}>
                    {input.errors.longUrl}
                  </div>
                )}
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor={`validity-${index}`}>
                  Validity (minutes)
                </label>
                <input
                  type="number"
                  id={`validity-${index}`}
                  className={`input-field ${input.errors.validity ? "error" : ""}`}
                  placeholder="30"
                  min="1"
                  value={input.validity}
                  onChange={(e) => updateUrlInput(index, "validity", e.target.value)}
                  data-testid={`input-validity-${index}`}
                />
                {input.errors.validity && (
                  <div className="input-error" data-testid={`error-validity-${index}`}>
                    {input.errors.validity}
                  </div>
                )}
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor={`shortcode-${index}`}>
                  Custom Shortcode
                </label>
                <input
                  type="text"
                  id={`shortcode-${index}`}
                  className={`input-field ${input.errors.shortcode ? "error" : ""}`}
                  placeholder="mycode123"
                  value={input.shortcode}
                  onChange={(e) => updateUrlInput(index, "shortcode", e.target.value)}
                  data-testid={`input-shortcode-${index}`}
                />
                {input.errors.shortcode && (
                  <div className="input-error" data-testid={`error-shortcode-${index}`}>
                    {input.errors.shortcode}
                  </div>
                )}
              </div>

              {urlInputs.length > 1 && (
                <button
                  type="button"
                  className="btn btn-secondary remove-btn"
                  onClick={() => removeUrlInput(index)}
                  data-testid={`button-remove-${index}`}
                >
                  Remove
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="form-actions">
          {urlInputs.length < 5 && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={addUrlInput}
              data-testid="button-add-url"
            >
              + Add Another URL
            </button>
          )}
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading}
            data-testid="button-shorten"
          >
            {isLoading ? (
              <span className="loading">
                <div className="spinner"></div>
                Shortening URLs...
              </span>
            ) : (
              "Shorten URLs"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}