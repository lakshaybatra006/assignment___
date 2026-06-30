-- schema.sql
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS interviews (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    role VARCHAR(100) NOT NULL,
    experience_level VARCHAR(50) NOT NULL,
    interview_type VARCHAR(50) NOT NULL, -- e.g., 'Behavioral'
    status VARCHAR(20) DEFAULT 'pending', -- 'completed'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS feedback_reports (
    id SERIAL PRIMARY KEY,
    interview_id INT REFERENCES interviews(id) UNIQUE,
    transcript TEXT NOT NULL,
    score INT NOT NULL,
    structured_feedback JSONB NOT NULL, -- structured feedback metrics
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
