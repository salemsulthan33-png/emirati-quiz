import React, { useState } from "react";

export default function EmiratiQuiz() {
  const questions = [
    {
      question: "ما هي عاصمة دولة الإمارات العربية المتحدة؟",
      options: ["دبي", "أبوظبي", "الشارقة", "رأس الخيمة"],
      answer: "أبوظبي",
      info: "أبوظبي هي العاصمة الرسمية لدولة الإمارات العربية المتحدة ومقر الحكومة الاتحادية."
    },
    {
      question: "كم عدد الإمارات في دولة الإمارات العربية المتحدة؟",
      options: ["5", "6", "7", "8"],
      answer: "7",
      info: "الإمارات تتكون من سبع إمارات: أبوظبي، دبي، الشارقة، عجمان، أم القيوين، رأس الخيمة، والفجيرة."
    },
    {
      question: "ما هو أطول برج في العالم ويقع في الإمارات؟",
      options: ["برج العرب", "برج خليفة", "برج الساعة", "برج الاتحاد"],
      answer: "برج خليفة",
      info: "برج خليفة في دبي هو أطول برج في العالم بارتفاع أكثر من 828 متر."
    },
    {
      question: "في أي عام تأسست دولة الإمارات العربية المتحدة؟",
      options: ["1971", "1965", "1980", "1975"],
      answer: "1971",
      info: "تأسست دولة الإمارات في 2 ديسمبر عام 1971 بقيادة الشيخ زايد بن سلطان آل نهيان رحمه الله."
    },
    {
      question: "ما هو شعار دولة الإمارات؟",
      options: ["صقر ذهبي", "نخلة", "سفينة شراعية", "حصان عربي"],
      answer: "صقر ذهبي",
      info: "شعار الدولة هو الصقر الذهبي الذي يحمل علم الإمارات في منتصفه."
    },
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleAnswer = (option) => {
    setSelected(option);
    if (option === questions[current].answer) {
      setScore(score + 1);
    }
    setTimeout(() => {
      if (current + 1 < questions.length) {
        setCurrent(current + 1);
        setSelected(null);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  const restart = () => {
    setScore(0);
    setCurrent(0);
    setShowResult(false);
    setSelected(null);
  };

  return (
    <div style={{
      fontFamily: "Cairo, sans-serif",
      backgroundColor: "#f8fafc",
      minHeight: "100vh",
      textAlign: "center",
      padding: "20px"
    }}>
      <h1 style={{ color: "#0070f3", fontSize: "2rem", marginBottom: "10px" }}>🇦🇪 لعبة الكويز الإماراتية 🇦🇪</h1>
      <p style={{ color: "#555" }}>تعرف على ثقافة وتاريخ الإمارات بطريقة ممتعة!</p>

      {!showResult ? (
        <div style={{
          backgroundColor: "white",
          borderRadius: "20px",
          padding: "20px",
          marginTop: "20px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
        }}>
          <h2>{questions[current].question}</h2>
          <div style={{ marginTop: "15px" }}>
            {questions[current].options.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                disabled={selected !== null}
                style={{
                  display: "block",
                  margin: "10px auto",
                  width: "70%",
                  padding: "10px",
                  fontSize: "16px",
                  borderRadius: "12px",
                  border: selected === option
                    ? option === questions[current].answer
                      ? "2px solid green"
                      : "2px solid red"
                    : "1px solid #ccc",
                  backgroundColor:
                    selected === option
                      ? option === questions[current].answer
                        ? "#d1fae5"
                        : "#fee2e2"
                      : "white",
                  cursor: "pointer"
                }}
              >
                {option}
              </button>
            ))}
          </div>
          {selected && (
            <p style={{ color: "#555", marginTop: "15px" }}>
              💡 {questions[current].info}
            </p>
          )}
        </div>
      ) : (
        <div style={{
          backgroundColor: "white",
          borderRadius: "20px",
          padding: "30px",
          marginTop: "20px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
        }}>
          <h2>نتيجتك النهائية 🎉</h2>
          <p style={{ fontSize: "1.5rem", color: "#0070f3" }}>
            {score} / {questions.length}
          </p>
          <p style={{ marginTop: "10px", color: "#555" }}>
            {score >= 3 ? "أحسنت! معرفتك بالإمارات رائعة 🇦🇪" : "جرب مرة أخرى لتتعلم أكثر 💪"}
          </p>
          <button
            onClick={restart}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              backgroundColor: "#0070f3",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer"
            }}
          >
            إعادة اللعب 🔁
          </button>
        </div>
      )}

      <div style={{ marginTop: "40px" }}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/3048/3048127.png"
          alt="Emirati kids"
          width="150"
        />
      </div>
    </div>
  );
}
