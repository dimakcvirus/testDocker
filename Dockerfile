# ---- Этап сборки фронтенда ----
FROM node:18 AS build-stage

WORKDIR /usr/src/app/frontend

# Копируем package.json и устанавливаем зависимости
COPY frontend/package*.json ./
RUN npm install

# Копируем остальные файлы фронтенда
COPY frontend/ ./

# Собираем фронтенд
RUN npm run build


# ---- Финальный этап ----
FROM node:18

WORKDIR /usr/src/app

# Копируем package.json бэкенда и устанавливаем зависимости
COPY Backand/package*.json ./Backand/
RUN cd Backand && npm install --production

# Копируем код бэкенда
COPY Backand/ ./Backand/

# Копируем собранный фронтенд из этапа сборки
COPY --from=build-stage /usr/src/app/frontend/dist ./frontend/dist

WORKDIR /usr/src/app/Backand

EXPOSE 3001

# Запускаем бэкенд-сервер
CMD ["node", "app.js"]
