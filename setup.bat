run 
@echo off
echo Setting up AI Tech Portal...

echo.
echo Step 1: Installing dependencies...
call npm install

echo.
echo Step 2: Generating Prisma client...
call npx prisma generate

echo.
echo Step 3: Pushing database schema...
call npx prisma migrate deploy

echo.
echo Setup complete!
echo.
echo IMPORTANT: Before running the app, add your OPENAI_API_KEY to .env file
echo.
echo To start the development server:
echo npm run dev
