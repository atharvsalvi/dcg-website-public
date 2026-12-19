import Loader from "@/components/Loader";
export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen space-y-4">
            <Loader />
            <p className="text-muted-foreground animate-pulse font-medium">
                Getting registration form ready...
            </p>
        </div>
    );
}
