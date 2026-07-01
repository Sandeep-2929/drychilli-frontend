# Use official lightweight Node.js image
FROM node:20-alpine

# Set Cwd
WORKDIR /app

# Install dependencies first for caching layers
COPY package*.json ./
RUN npm install

# Copy configuration and code
COPY . .

# Expose port 4000
EXPOSE 4000

# Set environment variables for Next.js server binding
ENV PORT=4000
ENV HOSTNAME="0.0.0.0"

# Command to run development server with hot reload on port 4000
CMD ["npm", "run", "dev", "--", "-p", "4000"]
