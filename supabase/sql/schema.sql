-- Cultiv8 Initial Schema Draft

-- Users Table
-- Stores both farmers and buyers
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT CHECK (role IN ('farmer', 'buyer')) NOT NULL,
    location TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Listings Table
-- Stores crop listings created by farmers
CREATE TABLE IF NOT EXISTS listings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farmer_id UUID REFERENCES users(id),
    crop_name TEXT NOT NULL,
    quantity TEXT NOT NULL, -- e.g., '500 kg', '2 tons'
    price_per_unit DECIMAL NOT NULL,
    unit TEXT NOT NULL, -- e.g., 'kg', 'quintal'
    location TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'sold', 'expired')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Future: Mandi Prices Table
-- Future: Conversations/Chat Table
-- Future: Reviews Table
