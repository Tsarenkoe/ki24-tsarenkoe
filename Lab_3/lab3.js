function collectErrorsByField(formData) {
    const fieldErrors = {};

    const addError = (field, message) => {
        if (!fieldErrors[field]) {
            fieldErrors[field] = [];
        }
        fieldErrors[field].push(message);
    };

    const data = formData ?? {};

    // Валідація name
    const name = typeof data.name === "string" ? data.name.trim() : "";
    if (!name) {
        addError("name", "Name is required");
        addError("name", "Name must contain at least 2 characters");
    } else if (name.length < 2) {
        addError("name", "Name must contain at least 2 characters");
    }

    // Валідація email
    const email = typeof data.email === "string" ? data.email.trim() : "";
    if (!email) {
        addError("email", "Email is required");
    } else if (!email.includes("@")) {
        addError("email", "Email must contain @");
    }

    // Валідація age
    const age = data.age;
    if (typeof age !== "number" || Number.isNaN(age) || age < 18) {
        addError("age", "Age must be at least 18");
    } else if (age > 150) {
        addError("age", "Age must be at most 150");
    }

    // Валідація password
    const password = typeof data.password === "string" ? data.password : "";
    if (password.length < 8) {
        addError("password", "Password must contain at least 8 characters");
    }

    // Валідація address.country та address.city
    const address = data.address && typeof data.address === "object" ? data.address : {};
    const country = typeof address.country === "string" ? address.country.trim() : "";
    if (!country) {
        addError("country", "Country is required");
    }

    const city = typeof address.city === "string" ? address.city.trim() : "";
    if (!city) {
        addError("city", "City is required");
    }

    return fieldErrors;
}
// Завданя 1
function validateForm(formData) {
    const fieldErrors = collectErrorsByField(formData);
    const errors = Object.values(fieldErrors).flat();

    return {
        isValid: errors.length === 0,
        errors,
    };
}

// Завданя 2
function validateFormByFields(formData) {
    const errors = collectErrorsByField(formData);

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
}