import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

  const sendPrompt = async () => {

    const result = await axios.post(
      "http://localhost:8585/api/chat",
      prompt,
      {
        headers: {
          "Content-Type": "text/plain"
        }
      }
    );

    setResponse(result.data);
  };

  return (
    <>
      <h1 className="text-center mt-3">ChatBot Application</h1>

<div className="container mt-5">

  <div className="card shadow-lg">

    <div className="card-header bg-primary text-white">
      <h3 className="text-center mb-0">🤖 AI ChatBot</h3>
    </div>

    <div className="card-body">

      <div className="mb-3">

        <label className="form-label fw-bold">
          Enter Prompt
        </label>

        <textarea
          className="form-control"
          rows="4"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask anything..."
        />

      </div>

      <button
        className="btn btn-success px-4"
        onClick={sendPrompt}
      >
        🚀 Send
      </button>

      <hr />

      {/* Response Section */}

      <div className="card border-success shadow-sm mt-4">

        <div className="card-header bg-success text-white">
          <h5 className="mb-0">🤖 AI Response</h5>
        </div>

        <div
          className="card-body bg-light"
          style={{
            minHeight: "180px",
            maxHeight: "300px",
            overflowY: "auto"
          }}
        >

          {response ? (
            <p className="mb-0 fs-5">
              {response}
            </p>
          ) : (
            <p className="text-muted text-center mt-5">
              💬 Your AI response will appear here...
            </p>
          )}

        </div>

      </div>

    </div>

  </div>

</div>
    </>
  );
}

export default App;