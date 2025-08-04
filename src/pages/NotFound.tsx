import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-24">
        <h1 className="text-5xl md:text-7xl font-serif text-primary mb-6">404</h1>
        <h2 className="text-2xl md:text-3xl font-medium mb-4">Page Not Found</h2>
        <p className="text-muted-foreground text-center max-w-md mb-8">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>
        <Button asChild size="lg">
          <Link to="/">Return to Homepage</Link>
        </Button>
      </div>
      
      <Footer />
    </div>
  );
}