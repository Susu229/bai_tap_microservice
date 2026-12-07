FROM node:20-alpine AS build
WORKDIR /app
RUN npm create vite@latest . -- --template react --yes && npm install react@18 react-dom@18
COPY src/App.jsx ./src/App.jsx
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
