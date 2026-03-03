CREATE TABLE IF NOT EXISTS subscribers (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    subscribed BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Sample data for testing
INSERT INTO subscribers (email, name, subscribed) VALUES
    ('test1@example.com', 'Alice', true),
    ('test2@example.com', 'Bob', true),
    ('test3@example.com', 'Charlie', false)
ON CONFLICT (email) DO NOTHING;
