
-- =====================================================
-- RIDEGO: USER PROFILES
-- Migration: create_profiles_table
-- =====================================================

-- 1. Define permitted account roles
CREATE TYPE public.user_role AS ENUM (
    'rider',
    'driver'
);

-- 2. Create user profiles
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY
        REFERENCES auth.users(id)
        ON DELETE CASCADE,

    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,

    phone TEXT UNIQUE,

    role public.user_role NOT NULL DEFAULT 'rider',

    driver_setup_complete BOOLEAN NOT NULL DEFAULT FALSE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 4. Users can view only their own profile
CREATE POLICY "Users can view their own profile"
ON public.profiles
FOR SELECT
TO authenticated
USING (auth.uid() = id);

-- 5. Users can update only their own profile
CREATE POLICY "Users can update their own profile"
ON public.profiles
FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

-- 6. Explicitly define authenticated user permissions
REVOKE ALL ON TABLE public.profiles
FROM anon, authenticated;

GRANT SELECT ON TABLE public.profiles
TO authenticated;

GRANT UPDATE (
    first_name,
    last_name,
    phone
)
ON public.profiles
TO authenticated;

-- 7. Automatically update updated_at
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

CREATE TRIGGER on_profile_updated
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.handle_updated_at();

-- 8. Automatically create a profile after registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
    INSERT INTO public.profiles (
        id,
        first_name,
        last_name,
        phone,
        role
    )
    VALUES (
        NEW.id,

        COALESCE(
            NULLIF(NEW.raw_user_meta_data ->> 'first_name', ''),
            'New'
        ),

        COALESCE(
            NULLIF(NEW.raw_user_meta_data ->> 'last_name', ''),
            'User'
        ),

        NULLIF(
            NEW.raw_user_meta_data ->> 'phone',
            ''
        ),

        -- All new accounts start as riders.
        -- Driver status requires a separate approval process.
        'rider'::public.user_role
    );

    RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user();

-- 9. Restrict direct execution of trigger functions
REVOKE EXECUTE ON FUNCTION public.handle_new_user()
FROM PUBLIC, anon, authenticated;

REVOKE EXECUTE ON FUNCTION public.handle_updated_at()
FROM PUBLIC, anon, authenticated;
