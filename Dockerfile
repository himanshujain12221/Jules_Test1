# Stage 1: Build the React frontend
FROM node:18-alpine AS build

WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Stage 2: Create the production backend
FROM node:18-alpine

WORKDIR /app/backend

COPY backend/package*.json ./
RUN npm install --production
COPY backend/ ./

# Copy the built frontend from the build stage
COPY --from=build /app/frontend/build /app/backend/public

# Expose the port the app runs on
EXPOSE 3001

# Command to run the application
CMD ["node", "index.js"]
