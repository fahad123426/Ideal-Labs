import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { WelcomeDialog } from "@/components/welcome-dialog";
import Home from "@/pages/home";
import Videos from "@/pages/videos";
import Blogs from "@/pages/blogs";
import BlogGenerator from "@/pages/blog-generator";
import IdealLabs from "@/pages/ideal-labs";
import IdealQLab from "@/pages/ideal-q";
import CubeSoftware from "@/pages/cube-software";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/ideal-labs" component={IdealLabs} />
      <Route path="/ideal-q" component={IdealQLab} />
      <Route path="/cube-software" component={CubeSoftware} />
      <Route path="/videos" component={Videos} />
      <Route path="/blogs" component={Blogs} />
      <Route path="/blog-generator" component={BlogGenerator} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WelcomeDialog />
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
