def task_schema(task) -> dict:
    return {
        'id': str(task['_id']),
        'title': task['title'],
        'description': task['description'],
        'completed': task['completed']
    }
# -> Devuelve una tarea👆

# -> Devuelve una lista de todas las tareas👇

def tasks_schema(tasks) -> list:
    return [task_schema(task) for task in tasks]
