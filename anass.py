import base64
from flask import Flask ,  request , jsonify
from flask_cors import CORS


app = Flask(__name__)
CORS(app)

@app.route("/encoder", methods =["POST"])
def encode_route():
    data = request.get_json()
    text = data.get("text" , "")

    encoded = base64.b64encode(text.encode()).decode()

    return jsonify({"result": encoded})


@app.route("/decoder", methods =["POST"])
def decode_route():
    data = request.get_json()
    text = data.get("text" , "")

    decoded = base64.b64decode(text.encode()).decode()

    return jsonify({"result": decoded})



if __name__ == "__main__":
    app.run(debug=True)

