
'use server';

export async function getAnamSessionToken() {
    if (!process.env.ANAM_API_KEY) {
        throw new Error("ANAM_API_KEY is not set in the environment.");
    }
    try {
        const response = await fetch("https://api.anam.ai/v1/auth/session-token", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${process.env.ANAM_API_KEY}`,
            },
            body: JSON.stringify({
                personaConfig: {
                    name: "Sophia",
                    avatarId: "edcb8f1a-334f-4cdb-871c-5c513db806a7",
                    // voiceId and llmId can be omitted to use defaults
                },
            }),
        });
        if (!response.ok) {
            const errorBody = await response.text();
            throw new Error(`Failed to get session token: ${response.status} ${errorBody}`);
        }
        const { sessionToken } = await response.json();
        return sessionToken;
    } catch (error) {
        console.error("Error fetching Anam session token:", error);
        throw error;
    }
}
