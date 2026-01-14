Es una api para una plataforma E-commerce funcional con base de datos NoSQL. Permitirá manejar items, loggins, autentificar usuarios, e incluir pagos.

En el archivo `package.json`. Modifica la sigiuiente:

# "scripts": {                                  
#    "test": "test"
#  },


# "scripts": {
#    "start": "nodemon index.js",
#    "test": "test"
#  },



Se necesita hacer lo siguiente:
npm install express ----------------------- Servidor
npm install mongoose ---------------------- DataBase
npm install cors ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯⌉
npm install bcryptjs               |------- Seguridad
npm install jsonwebtoken __________⌋
npm install dotenv ------------------------ Config
npm install morgan ------------------------ Debug
npm install express-validator ------------- Validación
npm install multer ------------------------ Uploads
npm install nodemon ----------------------- Dev
npm install mercadopago ------------------------ Pagos
