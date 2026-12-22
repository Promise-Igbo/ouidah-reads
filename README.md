```bash
## How to run the backend
cd ouidah-reads
cd backend
python manage.py runserver

## How to run frontend
cd ouidah-reads
cd frontend
npm install
npm run dev


## 🎥 Project Demo
Click the link below to watch a demonstration of the Ouidah Reads application.

[**▶️ Watch Ouidah Reads Demo on Google Drive**](https://drive.google.com/file/d/1Zk8UNv9LtKZYTT-F40jHniRqBnqUaUmZ/view?usp=sharing)


## My AI prompt for my test
you are a senior developer and i am a begineer learning react and djano. write one test in my app's tests.py : borrowing a book that is already on 
loan gives status 400 and the message “This book is already on loan”. Check the test, run 
python manage.py test , and see OK. Then change the expected number, see it fail, and 
change it back. Do not add any extra test, just one, make it precise and short. Any area of improvement and be listed

## what AI got wrong that you changed
I wouldn't say AI got things wrong.
I tested for "self.book.available = False" ->> ok (400)
and "self.book.available = True" ->> Failed (201)