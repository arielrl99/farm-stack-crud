from pydantic import BaseModel, Field

class Task(BaseModel):
    id: str | None = Field(default=None)
    title: str
    description: str | None = Field(default=None)
    completed: bool = False


