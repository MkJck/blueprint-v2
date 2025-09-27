from rest_framework.routers import DefaultRouter
from .views import SpaceViewSet, TaskViewSet

router = DefaultRouter()
router.register(r"spaces", SpaceViewSet, basename="spaces")
router.register(r"spaces/(?P<space_pk>\d+)/tasks", TaskViewSet, basename="tasks")

urlpatterns = router.urls
