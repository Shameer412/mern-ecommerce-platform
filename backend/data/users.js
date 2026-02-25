import bcrypt from 'bcryptjs';

const users = [
    {
        name: 'Admin User',
        email: ';',
        password: 'password123', // Will be hashed by pre-save hook? No, insertMany doesn't trigger middleware!
        // Wait, insertMany doesn't trigger pre-save hooks in Mongoose?
        // Correct. I should hash it here manually or use create/save loop.
        // Actually, for simplicity I will just put the hash here or let's wrap it in a function.
        // But to keep it simple, I'll just use a pre-hashed password for '123456'
        // Hash for '123456' is: $2a$10$3/2.D/..
        // Let's just update the seeder to use User.create or loop.
        isAdmin: true,
    },
    {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        isAdmin: false,
    },
];

export default users;
