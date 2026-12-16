# One image that builds the React app and runs the API, with the compilers the code runner needs.
FROM node:22-bookworm-slim

# python3, g++ and a JDK let the Run / Submit buttons work for Python, C++ and Java.
RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 g++ default-jdk-headless \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install dependencies first so Docker can cache them.
COPY server/package*.json server/
COPY client/package*.json client/
RUN npm ci --prefix server --omit=dev && npm ci --prefix client

COPY . .
RUN npm run build --prefix client \
    && mkdir -p server/.media-cache \
    && chown -R node:node /app

ENV NODE_ENV=production \
    HOST=0.0.0.0

# Never run as root: user code runs as this unprivileged user.
USER node

EXPOSE 10000
CMD ["node", "server/src/server.js"]
