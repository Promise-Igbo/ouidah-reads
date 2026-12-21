from django.http import JsonResponse
from .models import Book


def book_list(request):
    books = list(Book.objects.values())
    return JsonResponse({"books": books})

def available_book_list(request):
    books = list(Book.objects.filter(available=True).values())
    return JsonResponse({"books": books})
