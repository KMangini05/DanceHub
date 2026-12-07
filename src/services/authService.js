import {
    generateSalt,
    hashPassword,
    verifyPassword
} from "../utils/passwordSecurity";

// Demo accounts for simulated authentication
const demoUsers = [
    {
        username: "dancer",
        password: "Dancer123!",
        role: "dancer"
    },
    {
        username: "coach",
        password: "Coach123!",
        role: "coach"
    },
];

//Retrieve registered demo users from localStorage
function getRegisteredUsers() {
    try {
        return JSON.parse(
            localStorage.getItem("dancehub-users")
        ) || [];
    } catch {
        return [];
    }
}

// Retrieve all dencer accounts without exposing passwords
export function getAllDancers() {
    const allUsers = [
        ...demoUsers,
        ...getRegisteredUsers()
    ];

    return allUsers
        .filter(user => user.role === "dancer")
        .map(user => ({
            username: user.username,
            role: user.role
        }));
}

//Register a new dancer account
export async function registerUser(username, password) {
    const cleanUsername = username.trim().toLowerCase();
    const registeredUsers = getRegisteredUsers();
    const allUsers = [...demoUsers, ...registeredUsers];

    // Validate username
    if (!/^[a-z0-9_]{3,20}$/.test(cleanUsername)) {
        throw new Error(
            "Username must contain 3-20 letters, numbers, or underscores."
        );
    }

    // Validate password length
    if (password.length < 8) {
        throw new Error("Password must be at least 8 characters long.");
    }

    // Check for duplicate usernames
    if (allUsers.some(user => user.username === cleanUsername)) {
        throw new Error("This username is already taken.");
    }

    // Generate a salt and hash the password
    const salt = generateSalt();
    const passwordHash = await hashPassword(password, salt);

    // Create the new user without storing a plain-text password
    const newUser = {
        username: cleanUsername,
        passwordHash: passwordHash,
        salt: salt,
        role: "dancer"
    };

    // Save the registered user
    localStorage.setItem(
        "dancehub-users",
        JSON.stringify([...getRegisteredUsers(), newUser])
    );

    return {
        username: newUser.username,
        role: newUser.role
    };
}

//Create a simulated JWT-style token
function createMockToken(user) {
    const header = btoa(JSON.stringify({
        alg: "none",
        typ: "JWT"
    }));

    const payload = btoa(JSON.stringify({
        username: user.username,
        role: user.role,
        exp: Math.floor(Date.now() / 1000) + 3600
    }));

    //Unsigned token for demo
    return `${header}.${payload}.`;
}

// Simulate an authentication API
export async function loginUser(username, password) {
    const registeredUsers = getRegisteredUsers();
    const allUsers = [...demoUsers, ...registeredUsers];

    // Find the account by username
    const user = allUsers.find(
        account => account.username === username.trim().toLowerCase()
    );

    if (!user) {
        throw new Error("Invalid username or password.");
    }

    let validPassword = false;

    // Verify passwords for accounts using password hashing
    if (user.passwordHash && user.salt) {
        validPassword = await verifyPassword(
            password,
            user.salt,
            user.passwordHash
        );
    } else {
        // Support demo accounts and previously registered accounts
        validPassword = user.password === password;
    }

    if (!validPassword) {
        throw new Error("Invalid username or password.");
    }

    // Upgrade previously registered accounts to hashed passwords
    if (!user.passwordHash && registeredUsers.includes(user)) {
        const salt = generateSalt();
        const passwordHash = await hashPassword(password, salt);

        const updatedUsers = getRegisteredUsers().map(account => {
            if (account.username === user.username) {
                return {
                    username: account.username,
                    passwordHash: passwordHash,
                    salt: salt,
                    role: account.role
                };
            }

            return account;
        });

        localStorage.setItem(
            "dancehub-users",
            JSON.stringify(updatedUsers)
        );
    }

    // Return authenticated user information
    return {
        username: user.username,
        role: user.role,
        token: createMockToken(user)
    };
}

// Check if the authentication token has expired
export function isTokenExpired(token) {
    try {
        const payload = JSON.parse(
            atob(token.split(".")[1])
        );

        return (
            !Number.isFinite(payload.exp) ||
            payload.exp <= Math.floor(Date.now() / 1000)
        );
    } catch {
        return true;
    }
} 