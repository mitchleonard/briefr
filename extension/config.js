// Stash Configuration
// Replace these with your Supabase project details

const CONFIG = {
  // Your Supabase project URL (from Project Settings > API)
  SUPABASE_URL: 'https://fhivrdppewofjxioppdo.supabase.co',

  // Your Supabase anon/public key (from Project Settings > API)
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZoaXZyZHBwZXdvZmp4aW9wcGRvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUwMDgyMjMsImV4cCI6MjA5MDU4NDIyM30.32QnWr9ZjUgzW5znxb3kADaiQmq-KFd1WhJ76zs4bP0',

  // Your web app URL (after deploying to Vercel/Netlify)
  WEB_APP_URL: 'https://briefr.mitchleonard.com',

  // Your user ID from Supabase (Authentication > Users)
  // For multi-user mode, this can be removed and auth will be required
  USER_ID: '580c3def-e18a-442f-9e4d-92cadcb62ae7',
};

// Don't edit below this line
if (typeof module !== 'undefined') {
  module.exports = CONFIG;
}
