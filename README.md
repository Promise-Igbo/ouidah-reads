## How to run the backend
cd ouidah-reads
cd backend
python -m venv venv
For Windows: venv\Scripts\activate
For Mac or linux: source venv/bin/activate

# Install Django
pip install django django-cors-headers

# Create Django project and start it
django-admin startproject config .
python manage.py runserver

## How to run frontend
# Create a react app
npm create vite@latest frontend

# Choose
React
JavaScript
ESLint
No
No


# Install and start react
cd frontend
npm install
npm run dev

## Create the app
# On the backend
cd backend
python manage.py startapp library

## To create the table in the database
python manage.py makemigrations
python manage.py migrate

# Create an admin superuser
python manage.py createsuperuser