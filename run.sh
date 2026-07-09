#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

YELLOW='\033[1;33m'

echo -e "${GREEN}=== Checking and Installing Requirements ===${NC}"

# Function to install packages
install_pkg() {
    local pkg=$1
    echo -e "${YELLOW}Attempting to install ${pkg}... You may be prompted for your sudo password.${NC}"
    sudo apt-get update
    sudo apt-get install -y "$pkg"
}

# 1. Check for Java (JDK is required for compilation)
if ! command -v javac &> /dev/null; then
    echo -e "${YELLOW}Java Development Kit (javac) is not installed.${NC}"
    install_pkg "default-jdk"
else
    echo -e "✓ Java Development Kit is installed."
fi

# 2. Check for Maven (mvn)
if ! command -v mvn &> /dev/null; then
    echo -e "${YELLOW}Maven is not installed.${NC}"
    install_pkg "maven"
else
    echo -e "✓ Maven is installed."
fi

# 3. Check for MySQL
if ! command -v mysql &> /dev/null; then
    echo -e "${YELLOW}MySQL is not installed.${NC}"
    install_pkg "mysql-server"
    echo -e "${YELLOW}Starting and configuring MySQL...${NC}"
    sudo service mysql start
    sudo mysql -e "CREATE DATABASE IF NOT EXISTS expensesplitter;"
    sudo mysql -e "ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'root';"
    sudo mysql -e "FLUSH PRIVILEGES;"
else
    echo -e "✓ MySQL is installed."
    # Ensure it's running and configured
    sudo service mysql start 2>/dev/null || true
    sudo mysql -e "CREATE DATABASE IF NOT EXISTS expensesplitter;" 2>/dev/null || true
    sudo mysql -e "ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'root';" 2>/dev/null || true
    sudo mysql -e "FLUSH PRIVILEGES;" 2>/dev/null || true
fi

# 4 & 5. Check for Node.js and npm
if ! command -v node &> /dev/null || ! command -v npm &> /dev/null; then
    echo -e "${YELLOW}Node.js or npm is not installed.${NC}"
    install_pkg "nodejs npm"
else
    echo -e "✓ Node.js and npm are installed."
fi

echo -e "\n${GREEN}=== All Requirements Met! Starting the Application ===${NC}\n"

# Function to handle shutdown gracefully
cleanup() {
    echo -e "\n${RED}Stopping both Frontend and Backend servers...${NC}"
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit
}

# Trap Ctrl+C (SIGINT) and call cleanup
trap cleanup SIGINT

# Start Backend (Spring Boot)
echo -e "${GREEN}-> Starting Spring Boot Backend (springapp)...${NC}"
cd springapp
mvn spring-boot:run &
BACKEND_PID=$!
cd ..

# Start Frontend (React)
echo -e "${GREEN}-> Starting React Frontend (reactapp)...${NC}"
cd reactapp
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Installing React dependencies...${NC}"
    npm install
fi
npm run dev &
FRONTEND_PID=$!
cd ..

echo -e "\n${GREEN}Both servers are now running!${NC}"
echo -e "Backend running on http://localhost:8080"
echo -e "Frontend running on http://localhost:8081 (or 3000/5173 depending on your environment)"
echo -e "Press Ctrl+C to stop both servers.\n"

# Wait indefinitely until user presses Ctrl+C
wait $BACKEND_PID $FRONTEND_PID
