import { useState } from "react";
import URLForm from "../components/URLForm";
import ResultsSection from "../components/ResultsSection";

export default function URLShortenerPage() {
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const handleResults = (newResults) => {
    setResults(newResults);
    setShowResults(true);
  };

  return (
    <main className="main">
      <div className="container">
        <h1 className="page-title">URL Shortener</h1>
        <p className="page-subtitle">
          Shorten up to 5 URLs concurrently with custom options and tracking
        </p>
        
        <URLForm onResults={handleResults} />
        
        {showResults && <ResultsSection results={results} />}
      </div>
    </main>
  );
}