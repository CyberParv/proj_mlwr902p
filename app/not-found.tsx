import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-semibold">Page Not Found</h1>
      <p className="mt-4 text-muted-foreground">
        The page you’re looking for doesn’t exist. Let’s get you back to InsightFlow.
      </p>
      <Button className="mt-6" asChild>
        <a href="/">Back to Home</a>
      </Button>
    </div>
  );
}
