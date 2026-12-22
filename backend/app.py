from datetime import date

from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # open to any site: fine for a demo only

DOCTORS = [
    {"id": 1, "name": "Dr. Asha Mehta", "speciality": "General physician"},
    {"id": 2, "name": "Dr. Rohan Iyer", "speciality": "Cardiologist"},
    {"id": 3, "name": "Dr. Sara Khan", "speciality": "Paediatrician"},
]
appointments = []  # kept in memory, cleared on restart


@app.get("/api/doctors")
def doctors():
    return jsonify(DOCTORS)


@app.post("/api/appointments")
def book():
    data = request.get_json(silent=True)
    try:
        name = data["name"].strip()
        doctor = next(d for d in DOCTORS if d["id"] == int(data["doctorId"]))
        day = date.fromisoformat(data["date"])
    except (TypeError, KeyError, ValueError, AttributeError, StopIteration):
        return jsonify(error="Please fill in all fields."), 400
    if not name:
        return jsonify(error="Please enter your name."), 400
    booking = {"id": len(appointments) + 1, "name": name,
               "doctor": doctor["name"], "date": day.isoformat()}
    appointments.append(booking)
    return jsonify(booking), 201


if __name__ == "__main__":
    app.run(port=5000)
