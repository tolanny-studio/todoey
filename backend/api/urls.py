from django.urls import path

from . import views

urlpatterns = [path("", views.read_all_todos, name="read_all_todos")]
