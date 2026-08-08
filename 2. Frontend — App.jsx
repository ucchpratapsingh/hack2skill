import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import EmailInput from "./components/EmailInput";
import AnalysisPanel from "./components/AnalysisPanel";

export default function App() {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzeEmail = async (email) => {
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/email/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Analysis failed");
      }

      setAnalysis(data);
    } catch (error) {
      console.error(error);
      alert("Unable to analyze email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Sidebar />

      <main className="main">
        <Header />

        <section className="content">
          <Dashboard />

          <div className="workspace">
            <EmailInput
              onAnalyze={analyzeEmail}
              loading={loading}
            />

            <AnalysisPanel
              analysis={analysis}
              loading={loading}
            />
          </div>
        </section>
      </main>
    </div>
  );
}