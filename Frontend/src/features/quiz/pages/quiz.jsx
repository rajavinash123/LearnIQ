import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { getQuizAttempt, submitQuizAttempt } from "../services/quiz.api";

export default function Quiz() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getQuizAttempt(id).then((response) => setData(response.data)).catch(() => setError("This quiz could not be loaded."));
  }, [id]);

  if (error) return <div className="empty-state page-empty">{error}</div>;
  if (!data) return <div className="empty-state page-empty">Loading your quiz...</div>;

  const questions = data.assessment.questions || [];
  const question = questions[current];
  const submit = async () => {
    try {
      const response = await submitQuizAttempt(id, Object.entries(answers).map(([questionId, answer]) => ({ questionId, answer })));
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit quiz.");
    }
  };

  if (result) return <div className="completion-card"><div className="completion-icon"><CheckCircle2 size={38} /></div><div className="eyebrow">Assessment complete</div><h1>{result.score}% score</h1><p>{result.attempt.correctAnswers} correct and {result.attempt.wrongAnswers} incorrect answers.</p><div className="recommendation-list">{result.review.map((item) => <div key={String(item.questionId)}><CheckCircle2 size={16} /><span>{item.isCorrect ? "Correct" : `Your answer: ${item.selectedAnswer || "Not answered"}. Correct answer: ${item.correctAnswer}.`}</span></div>)}</div><button className="button button-primary" onClick={() => navigate("/app")}>Return to overview <ArrowRight size={17} /></button></div>;

  return <div className="quiz-page"><button className="back-link" onClick={() => navigate("/app/assessment")}><ArrowLeft size={16} /> Back to assessments</button><div className="quiz-top"><div><div className="eyebrow">{data.assessment.topic}</div><h1>Question {current + 1} <span>of {questions.length}</span></h1></div><div className="progress-track"><span style={{ width: `${((current + 1) / questions.length) * 100}%` }} /></div></div><section className="quiz-card"><p className="question-number">Question {String(current + 1).padStart(2, "0")}</p><h2>{question?.question}</h2><div className="options">{question?.options?.map((option, index) => <button key={option} className={`option ${answers[question._id] === option ? "selected" : ""}`} onClick={() => setAnswers({ ...answers, [question._id]: option })}><span>{String.fromCharCode(65 + index)}</span>{option}</button>)}</div><div className="quiz-actions">{current > 0 && <button className="button button-quiet" onClick={() => setCurrent(current - 1)}><ArrowLeft size={16} /> Previous</button>}{current < questions.length - 1 ? <button className="button button-primary" onClick={() => setCurrent(current + 1)}>Next question <ArrowRight size={16} /></button> : <button className="button button-primary" onClick={submit}>Submit quiz <CheckCircle2 size={16} /></button>}</div>{error && <p className="error-message">{error}</p>}</section></div>;
}
