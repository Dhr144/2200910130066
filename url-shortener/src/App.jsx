import { Switch, Route } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Header from "./components/Header";
import URLShortenerPage from "./pages/url-shortener";
import StatisticsPage from "./pages/statistics";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 2,
    },
  },
});

function Router() {
  return (
    <div>
      <Header />
      <Switch>
        <Route path="/" component={URLShortenerPage} />
        <Route path="/statistics" component={StatisticsPage} />
        <Route>
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <h2>Page Not Found</h2>
            <p>The page you're looking for doesn't exist.</p>
          </div>
        </Route>
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
    </QueryClientProvider>
  );
}

export default App;