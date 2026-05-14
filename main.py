from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from ultralytics import YOLO
from PIL import Image

from database import db, cursor

import numpy as np
import cv2
import os

from datetime import datetime

# =========================
# FASTAPI SETUP
# =========================

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# CREATE FOLDERS
# =========================

if not os.path.exists("screenshots"):
    os.makedirs("screenshots")

if not os.path.exists("recordings"):
    os.makedirs("recordings")

# =========================
# STATIC FILES
# =========================

app.mount(
    "/screenshots",
    StaticFiles(directory="screenshots"),
    name="screenshots"
)

app.mount(
    "/recordings",
    StaticFiles(directory="recordings"),
    name="recordings"
)

# =========================
# LOAD YOLO MODEL
# =========================

model = YOLO("yolov8n.pt")

# =========================
# FACE DETECTION
# =========================

face_cascade = cv2.CascadeClassifier(
    cv2.data.haarcascades +
    "haarcascade_frontalface_default.xml"
)

# =========================
# HOME ROUTE
# =========================

@app.get("/")
def home():

    return {
        "message": "AI Proctoring Backend Running"
    }

# =========================
# DETECTION ROUTE
# =========================

@app.post("/detect")
async def detect(file: UploadFile = File(...)):

    try:

        # =========================
        # READ IMAGE
        # =========================

        image = Image.open(file.file)

        image_np = np.array(image)

        frame = cv2.cvtColor(
            image_np,
            cv2.COLOR_RGB2BGR
        )

        alerts = []

        latest_screenshot = None

        cheating_score = 0

        confidence_scores = []

        # =========================
        # YOLO DETECTION
        # =========================

        results = model(frame)

        person_count = 0

        for r in results:

            boxes = r.boxes

            for box in boxes:

                cls = int(box.cls[0])

                confidence = float(
                    box.conf[0]
                ) * 100

                # =========================
                # PERSON DETECTION
                # =========================

                if cls == 0:

                    person_count += 1

                # =========================
                # MOBILE PHONE
                # =========================

                if cls == 67:

                    if (
                        "Mobile Phone Detected"
                        not in alerts
                    ):

                        alerts.append(
                            "Mobile Phone Detected"
                        )

                        cheating_score += 30

                        confidence_scores.append({

                            "type": "Mobile Phone",

                            "confidence": round(
                                confidence,
                                2
                            )

                        })

        # =========================
        # FACE DETECTION
        # =========================

        gray = cv2.cvtColor(
            frame,
            cv2.COLOR_BGR2GRAY
        )

        faces = face_cascade.detectMultiScale(
            gray,
            scaleFactor=1.1,
            minNeighbors=4
        )

        # =========================
        # MULTIPLE FACES
        # =========================

        if len(faces) > 1:

            alerts.append(
                "Multiple Faces Detected"
            )

            cheating_score += 25

        # =========================
        # NO FACE
        # =========================

        if len(faces) == 0:

            alerts.append(
                "No Face Detected"
            )

            cheating_score += 40

        # =========================
        # LIMIT SCORE
        # =========================

        if cheating_score > 100:

            cheating_score = 100

        # =========================
        # SAVE SCREENSHOT
        # =========================

        if len(alerts) > 0:

            timestamp = datetime.now().strftime(
                "%Y%m%d_%H%M%S"
            )

            screenshot_path = (
                f"screenshots/{timestamp}.jpg"
            )

            cv2.imwrite(
                screenshot_path,
                frame
            )

            latest_screenshot = screenshot_path

            # =========================
            # STORE IN DATABASE
            # =========================

            for alert in alerts:

                cursor.execute(
                    """
                    INSERT INTO violations
                    (
                        student_name,
                        violation_type,
                        cheating_score,
                        screenshot
                    )
                    VALUES (%s, %s, %s, %s)
                    """,
                    (
                        "Student",
                        alert,
                        cheating_score,
                        latest_screenshot
                    )
                )

            db.commit()

        # =========================
        # RETURN RESPONSE
        # =========================

        return {

            "alerts": alerts,

            "faces_detected": len(faces),

            "persons_detected": person_count,

            "cheating_score": cheating_score,

            "confidence_scores": confidence_scores,

            "screenshot": latest_screenshot
        }

    except Exception as e:

        return {
            "error": str(e)
        }

# =========================
# GET VIOLATIONS
# =========================

@app.get("/violations")
def get_violations():

    try:

        cursor.execute(
            """
            SELECT
                id,
                student_name,
                violation_type,
                cheating_score,
                screenshot,
                created_at
            FROM violations
            ORDER BY created_at DESC
            """
        )

        rows = cursor.fetchall()

        formatted_rows = []

        for row in rows:

            formatted_rows.append({

                "id": row[0],

                "student_name": row[1],

                "violation_type": row[2],

                "cheating_score": row[3],

                "screenshot": row[4],

                "created_at": str(row[5])

            })

        return {
            "violations": formatted_rows
        }

    except Exception as e:

        return {
            "error": str(e)
        }

# =========================
# CLEAR VIOLATIONS
# =========================

@app.delete("/clear-violations")
def clear_violations():

    try:

        cursor.execute(
            "DELETE FROM violations"
        )

        db.commit()

        return {
            "message": "All violations cleared"
        }

    except Exception as e:

        return {
            "error": str(e)
        }