from fastapi import APIRouter, HTTPException, status
from db.models.task_model import Task
from db.database import get_all_tasks, get_task_field_key, create_task, update_task, delete_task
from bson import ObjectId

router = APIRouter(prefix='/api/tasks', tags=['tasks'])

@router.get('/')
async def get_tasks():
   tasks = await get_all_tasks()
   return tasks

@router.get('/{id}')
async def get_task_id(id: str):
    task_id = await get_task_field_key('_id', ObjectId(id))
    return task_id

@router.post('/', response_model=Task, status_code=status.HTTP_201_CREATED)
async def save_task(task: Task):
    new_task = await create_task(task)
    return new_task

@router.put('/{id}', response_model=Task)
async def put_task(id: str, task: Task):
    new_task = await update_task(id, task)
    return new_task

@router.delete('/{id}', status_code=status.HTTP_204_NO_CONTENT)
async def delete(id: str):
    task = await delete_task(id)
    return task
