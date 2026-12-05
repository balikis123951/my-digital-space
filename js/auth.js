const SUPABASE_URL =
    "https://twhnvrcywyhpabbjxjra.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "PASTE_YOUR_PUBLISHABLE_KEY_HERE";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

async function signInOwner(email, password) {
    const { data, error } =
        await supabaseClient.auth.signInWithPassword({
            email,
            password
        });

    if (error) {
        throw error;
    }

    return data;
}

async function signOutOwner() {
    await supabaseClient.auth.signOut();
    window.location.href = "login.html";
}
