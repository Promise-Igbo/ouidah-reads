from django.http import JsonResponse
from .models import Book, Member


def book_list(request):
    books = list(Book.objects.values())
    return JsonResponse({"books": books})

def available_book_list(request):
    books = list(Book.objects.filter(available=True).values())
    return JsonResponse({"books": books})

def member_list(request):
    members = list(Member.objects.values())
    return JsonResponse({"members": members})