# Deployment Instructions
1. Set up a PostgreSQL database (e.g., Supabase / Neon).
2. Update \DATABASE_URL\ in \.env\.
3. Run \
px prisma migrate deploy\.
4. Deploy the Next.js app to Vercel.
5. Add the generated Vercel URL to your n8n workflows.
6. Set \N8N_WEBHOOK_URL\ in Vercel to allow the app to reach out to n8n.
