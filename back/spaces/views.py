from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Space, Task
from .serializers import SpaceSerializer, TaskSerializer
from django.contrib.auth.models import User

class SpaceViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = SpaceSerializer

    def get_queryset(self):
        # для минимального проекта возвращаем все spaces текущего пользователя
        # пока что у нас один пользователь, так что можно просто взять первого
        user = User.objects.first()
        return Space.objects.filter(owner=user)
        # return Space.objects.all()

    @action(detail=True, methods=['get', 'post'])
    def tasks(self, request, pk=None):
        space = self.get_object()
        if request.method == 'GET':
            tasks = space.tasks.all()
            serializer = TaskSerializer(tasks, many=True)
            return Response(serializer.data)
        elif request.method == 'POST':
            serializer = TaskSerializer(data=request.data)
            if serializer.is_valid():
                serializer.save(space=space)
                return Response(serializer.data, status=201)
            return Response(serializer.errors, status=400)

class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer

    def get_queryset(self):
        space_id = self.kwargs.get('space_pk')
        if space_id:
            return Task.objects.filter(space_id=space_id)
        return Task.objects.none()

    def perform_create(self, serializer):
        space_id = self.kwargs.get('space_pk')
        space = Space.objects.get(id=space_id)
        serializer.save(space=space)


    def partial_update(self, request, *args, **kwargs):
        task = self.get_object()
        serializer = self.get_serializer(task, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        # Возвращаем все задачи space с обновленным процентом выполнения
        space_tasks = task.space.tasks.all()
        tasks_serializer = TaskSerializer(space_tasks, many=True)
        space_serializer = SpaceSerializer(task.space)
        return Response({
            "space": space_serializer.data,
            "tasks": tasks_serializer.data
        }, status=status.HTTP_200_OK)