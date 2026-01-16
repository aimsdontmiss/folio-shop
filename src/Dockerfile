FROM python:3.11.4
ENV PYTHONUNBUFFERED 1
WORKDIR /django
COPY requirements.txt requirements.txt
RUN pip install --no-cache-dir -r requirements.txt
EXPOSE 8000
COPY . .

# Make migrations and migrate the database
RUN python manage.py makemigrations && \
    python manage.py migrate

# Collect static files
RUN python manage.py collectstatic --noinput

# CMD ["python", "manage.py", "runserver"]
CMD ["gunicorn", "read2.wsgi:application", "--bind", "0.0.0.0:8000"]

