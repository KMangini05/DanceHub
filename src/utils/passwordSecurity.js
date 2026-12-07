// Convert bytes into a hexadecimal string
function toHex(bytes) {
    return Array.from(bytes)
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

// Generate a random salt for each password
export function generateSalt() {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    return toHex(salt);
}

// Create a secure password hash using PBKDF2
export async function hashPassword(password, salt) {
    const encoder = new TextEncoder();

    const key = await crypto.subtle.importKey(
        "raw",
        encoder.encode(password),
        "PBKDF2",
        false,
        ["deriveBits"]
    );

    const hash = await crypto.subtle.deriveBits(
        {
            name: "PBKDF2",
            salt: encoder.encode(salt),
            iterations: 600000,
            hash: "SHA-256"
        },
        key,
        256
    );

    return toHex(new Uint8Array(hash));
}

// Verify a password against its stored hash
export async function verifyPassword(password, salt, storedHash) {
    const enteredHash = await hashPassword(password, salt);

    return enteredHash === storedHash;
}