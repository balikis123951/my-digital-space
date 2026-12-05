const SUPABASE_URL =
    "https://twhnvrcywyhpabbjxjra.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_Na0awVib0N8oFgu74KpwMA_Ga0tLORC";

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
