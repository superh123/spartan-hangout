## HOW TO RUN THE PROJECT

1. Install dependencies
npm install

2. Create the API environment file
cp apps/api/.env.example apps/api/.env

3. Start PostgreSQL
docker compose up -d

4. Run database migrations
npm run db:migrate

5. Build the shared package
npm run build -w @sh/shared

6. Seed the database
npm run db:seed

7. Start the application
npm run dev
