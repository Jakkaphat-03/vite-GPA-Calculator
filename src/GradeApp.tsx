import { useState } from "react";

type Subject = {
  name: string;
  grade: string;
};

const gradePoints: Record<string, number> = {
  "A": 4.0,
  "B+": 3.5,
  "B": 3.0,
  "C+": 2.5,
  "C": 2.0,
  "D+": 1.5,
  "D": 1.0,
  "F": 0,
  "W": 0, // W ไม่นับ GPA
};

function GradeApp() {
  const [subject, setSubject] = useState("");
  const [grade, setGrade] = useState("A");
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [gpa, setGpa] = useState<number | null>(null);

  const addSubject = () => {
    if (subject.trim() === "") return;
    setSubjects([...subjects, { name: subject, grade }]);
    setSubject("");
    setGrade("A");
  };

  const deleteSubject = (index: number) => {
    setSubjects(subjects.filter((_, i) => i !== index));
  };

  const calculateGPA = () => {
    const valid = subjects.filter((s) => s.grade !== "W");
    if (valid.length === 0) {
      setGpa(0);
      return;
    }
    const total = valid.reduce((sum, s) => sum + gradePoints[s.grade], 0);
    setGpa(total / valid.length);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f0f2f5",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
          width: "420px",
          textAlign: "center",
        }}
      >
        <h1 style={{ marginBottom: "20px", color: "#007bff" }}>
          📘 GPA Calculator
        </h1>

        <div style={{ marginBottom: "15px" }}>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="ชื่อวิชา..."
            style={{
              padding: "10px",
              marginRight: "10px",
              width: "200px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "14px",
            }}
          />
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "8px",
              fontSize: "14px",
              border: "1px solid #ccc",
            }}
          >
            {Object.keys(gradePoints).map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={addSubject}
          style={{
            padding: "10px 20px",
            background: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          ➕ เพิ่มรายวิชา
        </button>

        <ul style={{ listStyle: "none", padding: 0, margin: "20px 0" }}>
          {subjects.map((s, index) => (
            <li
              key={index}
              style={{
                margin: "8px 0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 15px",
                border: "1px solid #ddd",
                borderRadius: "8px",
                background: "#fafafa",
              }}
            >
              <span
                style={{
                  color: s.grade === "F" ? "red" : "#333",
                  fontWeight: "bold",
                }}
              >
                {s.name} ({s.grade})
              </span>
              <button
                onClick={() => deleteSubject(index)}
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  padding: "6px 10px",
                  cursor: "pointer",
                  fontSize: "13px",
                }}
              >
                ลบ
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={calculateGPA}
          style={{
            padding: "10px 20px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          📊 คำนวณ GPA
        </button>

        {gpa !== null && (
          <h2 style={{ marginTop: "20px", color: "#333" }}>
            ✅ GPA = {gpa.toFixed(2)}
          </h2>
        )}
      </div>
    </div>
  );
}

export default GradeApp;
