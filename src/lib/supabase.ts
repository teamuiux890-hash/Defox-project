import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
        // Return a dummy client during build if env vars are missing
        // This prevents the '@supabase/ssr: Your project\'s URL and API key are required' error
        return createBrowserClient(
            "https://placeholder.supabase.co",
            "pbkdf2_sha256$..."
        );
    }

    return createBrowserClient(supabaseUrl, supabaseAnonKey);
}
