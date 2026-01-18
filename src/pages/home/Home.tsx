export function Home() {
    return (
        <div className="min-h-screen bg-background">
            <div className="pt-16 flex flex-col items-center justify-center gap-4 p-8">
                <h1 className="text-4xl font-bold text-foreground">Welcome to Ecommerce</h1>
                <p className="text-muted-foreground text-center max-w-2xl">
                    Your one-stop shop for all your shopping needs. Browse our wide selection of products
                    and find the perfect items for you.
                </p>
            </div>
        </div>
    )
}
