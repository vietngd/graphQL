# Dockerfile
FROM node:22.16-alpine

WORKDIR /src

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production
# RUN npm i

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Create uploads directory
RUN mkdir -p uploads

# Expose port
EXPOSE 4000

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001

# Change ownership of the app directory
RUN chown -R nodejs:nodejs /src
USER nodejs

# Start the application
CMD ["npm", "start"]
