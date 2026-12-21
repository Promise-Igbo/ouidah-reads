from django.contrib import admin
from django.urls import path
from library import views

urlpatterns = [
path("admin/", admin.site.urls),
path("api/book/", views.book_list),
path("api/book/available/", views.available_book_list),
path("api/members/", views.member_list),
path("api/book/borrow/", views.borrow_book),
path("api/login/", views.login_view),
path("api/loans/", views.loans_list),
]
