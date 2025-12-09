-- Add First Admin User
-- Replace 'your-email@example.com' with the email address of the user who should become an admin
-- This user must already have an account (created via sign up)

INSERT INTO admin_users (email, created_by)
VALUES ('your-email@example.com', 'system')
ON CONFLICT (email) DO NOTHING;

-- Verify the admin was added
SELECT * FROM admin_users;
