import mysql.connector

db = mysql.connector.connect(
    host="localhost",
    user="aiuser",
    password="password123",
    database="ai_proctoring"
)

cursor = db.cursor()