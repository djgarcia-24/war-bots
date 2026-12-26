Para que funcione se necesita:

Por cmd o powershell ejecutar winget install OpenJS.NodeJS.LTS

cd "direccion del archivo al descargarlo"\war-bots\back
npm install

En \war-bots\back crear un archivo de nombre ".env" con el siguiente contenido

PORT=3005
MONGO_USERNAME=admin
MONGO_PASSWORD=admin_password
MONGO_HOSTNAME=mongo
MONGO_PORT=27017
MONGO_DB=tienda_db
M2_URL=http://localhost:3002
M3_URL=http://localhost:3003
M4_URL=http://localhost:3004



despues probarlo con docker compose -f docker-compose.local.yml up --build
