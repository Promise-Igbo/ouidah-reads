from django.test import TestCase
from django.contrib.auth.models import User
from django.test import TestCase

from .models import Book, Member, Loan

# Create your tests here.
class BorrowBookTests(TestCase):

    def setUp(self):
        # Create a test user
        User.objects.create_user(username="Leah", password="Pulse1234!",
            email="leah@example.com")

        # Create a library member with the same email
        Member.objects.create(name="Leah Obi", email="leah@example.com")

        # Create an available book
        self.book = Book.objects.create(title="Things Fall Apart",
            author="Chinua Achebe", available=True)

        # Log in the test user
        self.client.login(username="Leah", password="Pulse1234!")


    def test_unavailable_book_cannot_be_borrowed(self):
        # Make the book unavailable
        self.book.available = False
        self.book.save()

        response = self.client.post(
            "/api/book/borrow/",
            {"book_id": self.book.id},
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(response.json()["error"],
            "This book is currently on loan")
