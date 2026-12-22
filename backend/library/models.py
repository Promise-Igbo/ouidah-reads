from django.db import models

# Create your models here.
class Book(models.Model):
    title = models.CharField(max_length=100) # A column for text, up to 100 characters
    author = models.CharField(max_length=100) # A column for text, up to 100 characters
    available = models.BooleanField(default=True) # to know whether a book is available or on loan
    # available = models.PositiveIntegerField(default=0) # To track how many copies of the book are available for borrowing

    def __str__(self):
        return self.title            # The name the admin shows for each row: the class name

class Member(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)

    def __str__(self):
        return self.name

class Loan(models.Model):
    book = models.ForeignKey(Book, on_delete=models.CASCADE)
    member = models.ForeignKey(Member, on_delete=models.CASCADE)
    loan_date = models.DateField(auto_now_add=True)
    return_date = models.DateField(null=True, blank=True)

    def __str__(self):
        return f"{self.book.title} loaned to {self.member.name}"