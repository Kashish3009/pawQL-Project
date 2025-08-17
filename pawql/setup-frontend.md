# PawQL Frontend Setup Guide

This guide will help you set up and run the React frontend for your PawQL application.

## 🚀 Quick Start

### Option 1: Development Mode (Recommended for development)

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the backend services first:**
   ```bash
   # From the project root directory
   cd ..
   HASURA_DDN_PAT=$(ddn auth print-access-token) PROMPTQL_SECRET_KEY=$(ddn auth print-promptql-secret-key) docker compose -f compose.yaml --env-file .env up --build
   ```

4. **In a new terminal, start the frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

5. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend GraphQL: http://localhost:3280
   - PromptQL Playground: http://localhost:3282

### Option 2: Full Docker Setup (Production-like)

1. **Start all services including frontend:**
   ```bash
   # From the project root directory
   HASURA_DDN_PAT=$(ddn auth print-access-token) PROMPTQL_SECRET_KEY=$(ddn auth print-promptql-secret-key) docker compose -f compose.yaml --env-file .env up --build
   ```

2. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend GraphQL: http://localhost:3280
   - PromptQL Playground: http://localhost:3282

## 🧪 Testing the Setup

Run the setup verification script:

```bash
cd frontend
node test-setup.js
```

This will check:
- ✅ All required files are present
- ✅ Dependencies are correctly configured
- ✅ TypeScript imports are valid
- ✅ Configuration files are properly set up

## 🎯 Using the Frontend

### Natural Language Interface

1. Click the "Natural Language" tab
2. Try these example queries:
   - "Say hello to Alice"
   - "Give me a compliment"
   - "What's the weather in London today?"
   - "Get weather for New York on 2024-01-15"

### Direct API Interface

1. Click the "Direct API" tab
2. Test each function:
   - **Hello**: Enter a name (optional) and click "Say Hello"
   - **Compliment**: Enter a name (optional) and click "Give Compliment"  
   - **Weather**: Enter a city and date, then click "Get Weather"

## 🔧 Troubleshooting

### Backend Services Not Running

If you see "Service Offline" indicators:

1. **Check if backend services are running:**
   ```bash
   docker compose ps
   ```

2. **Start backend services:**
   ```bash
   HASURA_DDN_PAT=$(ddn auth print-access-token) PROMPTQL_SECRET_KEY=$(ddn auth print-promptql-secret-key) docker compose up engine promptql-playground
   ```

### Port Conflicts

If ports 3000, 3280, or 3282 are in use:

1. **Check what's using the ports:**
   ```bash
   # On Windows
   netstat -ano | findstr :3000
   
   # On Mac/Linux  
   lsof -i :3000
   ```

2. **Stop conflicting services or change ports in the configuration**

### GraphQL Schema Issues

If you get GraphQL errors:

1. **Regenerate the schema:**
   ```bash
   ddn supergraph build local
   ```

2. **Restart the engine:**
   ```bash
   docker compose restart engine
   ```

### PromptQL Connection Issues

If natural language queries fail:

1. **Check PromptQL logs:**
   ```bash
   docker compose logs promptql-playground
   ```

2. **Verify environment variables:**
   ```bash
   echo $PROMPTQL_SECRET_KEY
   ```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── NaturalLanguageInterface.tsx    # Chat interface for natural language
│   │   ├── DirectAPIInterface.tsx          # Direct GraphQL function calls
│   │   ├── ErrorBoundary.tsx              # Error handling
│   │   ├── StatusIndicator.tsx            # Service health monitoring
│   │   └── LoadingSpinner.tsx             # Loading states
│   ├── graphql/
│   │   └── queries.ts                     # GraphQL query definitions
│   ├── App.tsx                           # Main application
│   ├── main.tsx                          # React entry point
│   └── index.css                         # Global styles
├── public/                               # Static assets
├── Dockerfile                           # Production Docker image
├── nginx.conf                          # Nginx configuration
└── package.json                        # Dependencies
```

## 🚢 Deployment

### Development Deployment

```bash
cd frontend
npm run dev
```

### Production Deployment

```bash
# Build and run with Docker
docker compose up --build frontend
```

The frontend will be available at http://localhost:3000

## 🔗 API Integration

The frontend integrates with your backend through:

1. **GraphQL API** (`/graphql`):
   - Direct function calls
   - Type-safe queries with Apollo Client
   - Real-time error handling

2. **PromptQL API** (`/promptql`):
   - Natural language processing
   - Chat-like interface
   - Conversational AI responses

## 📝 Next Steps

1. **Customize the UI**: Modify components in `src/components/`
2. **Add new functions**: Update GraphQL queries in `src/graphql/queries.ts`
3. **Extend natural language**: The PromptQL interface automatically adapts to new backend functions
4. **Deploy to production**: Use the Docker setup for production deployments

## 🆘 Need Help?

- Check the browser console for detailed error messages
- Use the Status Indicator (top-right) to monitor service health
- Review the backend logs: `docker compose logs`
- Ensure all environment variables are properly set

Happy coding! 🎉
