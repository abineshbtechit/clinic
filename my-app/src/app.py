from flask import Flask, request, jsonify, render_template
from flask_socketio import SocketIO, emit
from flask_cors import CORS
app = Flask(__name__)
app.config["SECRET_KEY"] = "secret123"
CORS(app)
socketio = SocketIO(app, cors_allowed_origins="*")

current_token = 1


@app.route("/signup", methods=["POST"])
def signup():
    data = request.json
    name = data["name"]
    email = data["email"]
    password = data["password"]

    # later: save to DB

    return jsonify({"message": "Signup successful"})
   

@socketio.on("connect")
def handle_connect():
    emit("token_update", current_token)

@socketio.on("next_token")
def next_token():
    global current_token
    current_token += 1
    socketio.emit("token_update", current_token)

if __name__ == "__main__":
    socketio.run(app, host="0.0.0.0", port=5000, debug=True)
