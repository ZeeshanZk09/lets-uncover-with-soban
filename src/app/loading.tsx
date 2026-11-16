export default function Loading() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="flex flex-col items-center gap-4 text-muted-foreground">
        <div className="h-8 w-8 rounded-full border-4 border-border border-t-primary animate-spin" />
        <p className="text-sm">Loading...</p>
      </div>
    </div>
  );
}
