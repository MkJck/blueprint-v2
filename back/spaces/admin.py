from django.contrib import admin
from .models import Space, Task


@admin.register(Space)
class SpaceAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "owner", "completion_percentage", "created_at")
    search_fields = ("name", "owner__username")
    list_filter = ("created_at",)


@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "space", "difficulty", "completed", "created_at")
    list_filter = ("completed", "difficulty", "created_at")
    search_fields = ("name", "definition_of_done")
