// Clean unnecessary whitespace from user input
export function sanitizeInput(input) {
    return String(input ?? "").trim();
}

// Validate text entered into forms
export function validateText(input, fieldName, maxLength = 100) {
    const cleanedInput = sanitizeInput(input);

    if (!cleanedInput) {
        throw new Error(`${fieldName} is required.`);
    }

    if (cleanedInput.length > maxLength) {
        throw new Error(
            `${fieldName} must be ${maxLength} characters or fewer.`
        );
    }

    return cleanedInput;
}