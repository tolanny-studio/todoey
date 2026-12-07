from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import Todo
from .serializers import TodoSerializer


# Create your views here.
@api_view(["GET"])
def read_all_todos(request):
    try:
        todos = Todo.objects.all()
        serializedTodos = TodoSerializer(todos, many=True)
        return Response(serializedTodos.data)
    except Todo.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
