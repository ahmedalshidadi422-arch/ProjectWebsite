FROM nginx:alpine

# Set working directory inside container
WORKDIR /usr/share/nginx/html

# Remove default nginx static assets
RUN rm -rf ./*

# Copy project files into nginx html directory
COPY . .

# Expose port 80
EXPOSE 80

# Use default nginx start command
CMD ["nginx", "-g", "daemon off;"]

