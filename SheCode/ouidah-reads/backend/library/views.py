import json
from django.http import JsonResponse
from .models import Book, Loan, Member
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate, login


def book_list(request):
    books = list(Book.objects.values())
    return JsonResponse({"books": books})

def available_book_list(request):
    books = list(Book.objects.filter(available=True).values())
    return JsonResponse({"books": books})

def member_list(request):
    members = list(Member.objects.values())
    return JsonResponse({"members": members})

@csrf_exempt
def borrow_book(request):
    if request.method != "POST":
        return JsonResponse({"error": "Use POST"}, status=405)

    if not request.user.is_authenticated:
        return JsonResponse({"error": "Authentication required"}, status=401)

    data = json.loads(request.body)

    try:
        member = Member.objects.get(email=request.user.email)
        book = Book.objects.get(id=data["book_id"])

    except (Member.DoesNotExist, Book.DoesNotExist):
        return JsonResponse({"error": "Member or book not found"}, status=404)

    if not book.available:
        return JsonResponse({"error": "This book is currently on loan"}, status=400)

    Loan.objects.create(member=member, book=book)

    book.available = False
    book.save()

    return JsonResponse({"message": "Book borrowed successfully"}, status=201)

@csrf_exempt
def login_view(request):
    if request.method != "POST":
        return JsonResponse({"error": "Use POST"}, status=405)

    data = json.loads(request.body)
    user = authenticate(request, username=data["username"], password=data["password"])
    if user is None:
        return JsonResponse({"error": "Wrong username or password"}, status=401)
    login(request, user)
    return JsonResponse({"message": "Logged in", "username": user.username, "is_staff": user.is_staff})

def loans_list(request):
    if not request.user.is_staff:
        return JsonResponse({"error": "Staff only"}, status=403)

    loans = list(Loan.objects.values("id", "member__name", "book__title", "borrowed_at"))
    return JsonResponse({"loans": loans})