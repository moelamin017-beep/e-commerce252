export default function AllOrdersPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-10 space-y-4">
      <header className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">All Orders</h1>
        <p className="text-sm text-muted-foreground">
          Here you will be able to review a list of all your orders.
        </p>
      </header>

      <section className="rounded-lg border bg-card p-6 shadow-sm">
        <p className="text-sm text-muted-foreground">
          Orders data will appear here once the integration with the orders API is completed.
        </p>
      </section>
    </main>
  );
}
