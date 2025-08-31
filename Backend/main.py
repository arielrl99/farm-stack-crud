from fastapi import FastAPI, HTTPException, status
from routes.task import router
# Importar middleware cors para trabajar en las peticiones desde frontend
# Permite configurar que peticiones se pueden hacer a nuestro backend y quien las puede hacer, que metodos o cabeceras
from fastapi.middleware.cors import CORSMiddleware
from decouple import config


app = FastAPI()
app.include_router(router)

print(config('FRONTEND_URL'))

origins = [
    config('FRONTEND_URL'),
]

app.add_middleware(
    CORSMiddleware,
    # Que dominios pueden comunicarse?
    # allow_origins = ['*'] # Cualquier dominio puede conectarse
    # allow_origins = ['http:localhost:5173'], # Solo este dominio
    allow_origins = origins,
    allow_credentials = True, # Si quiere enviar una cookie por ejemplo
    allow_methods = ['*'], # Cualquier metodo: POST, PUT, GET, DELETE, etc
    # allow_methods = ['POST', 'GET'], # Solo acepta post y get, delete y put fallan
    allow_headers = ['*'], # Aceptar cualquier header
    # allow_headers = ['Set-Cookie', 'Content-Type', 'Authorization'] # Solo estas cabeceras
)

@app.get('/')
def welcome():
    return {'message': 'Welcome to my fastAPI app'}


