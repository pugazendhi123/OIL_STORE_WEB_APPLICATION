# Use an official JDK base image
FROM openjdk:8-jdk-alpine

# Set working directory inside the container
WORKDIR /app

# Copy your project files into the container
COPY . .

# Give permission to mvnw
RUN chmod +x mvnw

# Build the project
RUN ./mvnw clean package -DskipTests

# Expose port 9090 to match your Spring Boot app
EXPOSE 9090

# Run the application
CMD ["./mvnw", "spring-boot:run"]
