from fastapi import HTTPException, status
from motor.motor_asyncio import AsyncIOMotorClient
# from pymongo import MongoClient
from db.models.task_model import Task
from db.schemas.task_schema import task_schema, tasks_schema
from bson import ObjectId

# Conexion asincrona a mongo db
client = AsyncIOMotorClient('mongodb://localhost:27017')
db = client.local  # Base de datos
collection = db.tasks  # Colección

async def get_all_tasks():
    cursor = collection.find()
    tasks = await cursor.to_list(length=100)  # Limita a 100 tareas, ajusta según necesites
    return tasks_schema(tasks)

async def get_task_field_key(field: str, key):
    task = await collection.find_one({field: key})
    if task:
        return task_schema(task)
    return None

async def create_task(task: Task):
    existing_task = await get_task_field_key('title', task.title)
    if existing_task is not None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail='Task is already in DB')

    task_dict = task.dict()
    task_dict.pop('id', None)  # Elimina id para que MongoDB lo cree

    result = await collection.insert_one(task_dict)
    new_task = await collection.find_one({'_id': result.inserted_id})
    return Task(**task_schema(new_task))

async def delete_task(id: str):
    result = await collection.find_one_and_delete({'_id': ObjectId(id)})
    if not result:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail='Task not found')

async def update_task(task_id: str, task: Task):
    task_dict = task.dict()
    task_dict.pop('id', None) # Elimina el id para no sobreescribir el de mongoDB

    result = await collection.find_one_and_replace({'_id': ObjectId(task_id)}, task_dict)
    if not result:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail='Task not found')

    updated_task = await collection.find_one({'_id': ObjectId(task_id)})
    return Task(**task_schema(updated_task))

# # db_client = MongoClient().local

# async def get_all_tasks():
#     return tasks_schema(db_client.tasks.find())

# async def get_task_field_key(field: str, key):
#     task = db_client.tasks.find_one({field : key})
#     if task:
#         return task_schema(task)
#     return None
#     # return task_schema(db_client.tasks.find_one({field : key}))

# async def create_task(task: Task):

#     existing_task = await get_task_field_key('title', task.title)
#     if existing_task is not None:
#         raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
#                             detail='Task is already in DB')

#     task_dict = dict(task)
#     del task_dict['id']

#     id = db_client.tasks.insert_one(task_dict).inserted_id
#     new_task = task_schema(db_client.tasks.find_one({'_id': id}))

#     return Task(**new_task)

# async def delete_task(id: str):
#     found = db_client.tasks.find_one_and_delete({'_id': ObjectId(id)})
#     if not found:
#         # raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
#         #                     detail='Task not Found cannot be deleted')
#         return {'Error': 'Task Not Found cannot be deleted'}
    
# async def update_task(task: Task):
#     task_dict = dict(task)
#     del task_dict['id']

#     try:
#         db_client.tasks.find_one_and_replace({'_id': ObjectId(task.id)}, task_dict)
#     except:
#         return {'Error': 'Task cannot be updated!'}
    
#     return await get_task_field_key('_id', ObjectId(task.id))