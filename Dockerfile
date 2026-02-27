# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files trước để tận dụng Docker cache layer
COPY package*.json ./
RUN npm ci --only=production=false

COPY . .
RUN npm run build

# Stage 2: Production
FROM node:20-alpine AS production

WORKDIR /app

# Chỉ copy production dependencies
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Copy built output từ builder stage
COPY --from=builder /app/dist ./dist

# Copy migration và seed files
COPY --from=builder /app/src/database ./src/database

# Non-root user cho security
RUN addgroup -g 1001 -S nodejs && adduser -S nestjs -u 1001
USER nestjs

EXPOSE 3000

CMD ["node", "dist/main"]