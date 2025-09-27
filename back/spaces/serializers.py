from rest_framework import serializers
from .models import Space, Task

class SpaceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Space
        fields = ["id", "name", "completion_percentage"]

class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = ["id", "name", "definition_of_done", "difficulty", "completed", "created_at", "updated_at"]
