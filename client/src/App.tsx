import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import ArtStudio from "./pages/ArtStudio";
import DocsHome from "./pages/DocsHome";
import DocsGuide from "./pages/DocsGuide";
import DocsCode from "./pages/DocsCode";
import DocsReference from "./pages/DocsReference";

function Router() {
  return (
    <Switch>
      <Route path="/" component={ArtStudio} />
      <Route path="/docs" component={DocsHome} />
      <Route path="/docs/guide" component={DocsGuide} />
      <Route path="/docs/code" component={DocsCode} />
      <Route path="/docs/reference" component={DocsReference} />
      <Route path="/404" component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
