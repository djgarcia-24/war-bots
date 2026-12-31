#descarga node26
FROM node:26
#crea una carpeta "app" y copia todos los archivos de back menos los de ingore, index package etc
#
WORKDIR /app
COPY . .

# instala las dependencias listadas en package json
RUN npm install
# 
RUN npm run build
CMD ["npm", "start"]