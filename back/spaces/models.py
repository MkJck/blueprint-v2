from django.db import models
from django.contrib.auth.models import User


class Space(models.Model):
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name="spaces")
    name = models.CharField(max_length=255)
    date = models.DateField(blank=True, null=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    @property
    def completion_percentage(self):
        tasks = self.tasks.all()
        if not tasks.exists():
            return 0
        total_weight = sum(task.difficulty for task in tasks)
        done_weight = sum(task.difficulty for task in tasks if task.completed)
        return round((done_weight / total_weight) * 100, 1)

    def __str__(self):
        return self.name


class Task(models.Model):
    space = models.ForeignKey(Space, on_delete=models.CASCADE, related_name="tasks")
    name = models.CharField(max_length=255)
    definition_of_done = models.TextField(blank=True, null=True)
    difficulty = models.PositiveSmallIntegerField(default=1)
    completed = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} (d={self.difficulty}, done={self.completed})"
