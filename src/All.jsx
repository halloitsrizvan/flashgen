import React, { useState, useEffect, useMemo } from 'react';

// Main App Component
const All = () => {
  const [flashcards, setFlashcards] = useState([
    { id: 1, question: 'What is the capital of France?', answer: 'Paris', lastAnswer: null },
    { id: 2, question: 'What is 2 + 2?', answer: '4', lastAnswer: null },
    { id: 3, question: 'What is the powerhouse of the cell?', answer: 'Mitochondria', lastAnswer: null },
  ]);
  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [quizScore, setQuizScore] = useState({ correct: 0, incorrect: 0 });

  // Function to add a new flashcard
  const addFlashcard = (e) => {
    e.preventDefault();
    if (newQuestion.trim() === '' || newAnswer.trim() === '') return;
    const newCard = {
      id: Date.now(),
      question: newQuestion,
      answer: newAnswer,
      lastAnswer: null,
    };
    setFlashcards([...flashcards, newCard]);
    setNewQuestion('');
    setNewAnswer('');
  };
  
  // Function to delete a flashcard
  const deleteFlashcard = (id) => {
    setFlashcards(flashcards.filter(card => card.id !== id));
  };

  // Function to start the quiz
  const startQuiz = () => {
    // Reset last answers before starting
    const resetCards = flashcards.map(card => ({...card, lastAnswer: null}));
    setFlashcards(resetCards);
    setIsQuizMode(true);
    setCurrentCardIndex(0);
    setShowAnswer(false);
    setQuizScore({ correct: 0, incorrect: 0 });
  };

  // Function to handle quiz answers
  const handleQuizAnswer = (isCorrect) => {
    const updatedFlashcards = [...flashcards];
    updatedFlashcards[currentCardIndex].lastAnswer = isCorrect ? 'correct' : 'incorrect';
    setFlashcards(updatedFlashcards);

    if (isCorrect) {
      setQuizScore(prev => ({ ...prev, correct: prev.correct + 1 }));
    } else {
      setQuizScore(prev => ({ ...prev, incorrect: prev.incorrect + 1 }));
    }
    
    // Move to the next card
    setTimeout(() => {
      if (currentCardIndex < flashcards.length - 1) {
        setCurrentCardIndex(currentCardIndex + 1);
        setShowAnswer(false);
      } else {
        // End of quiz
        setIsQuizMode(false);
      }
    }, 1000); // Wait a second before moving to next card
  };
  
  // Calculate score
  const score = useMemo(() => {
    if (flashcards.length === 0) return 0;
    const totalAnswered = quizScore.correct + quizScore.incorrect;
    if (totalAnswered === 0) return 0;
    return Math.round((quizScore.correct / totalAnswered) * 100);
  }, [quizScore, flashcards.length]);

  if (isQuizMode) {
    return (
      <QuizMode
        card={flashcards[currentCardIndex]}
        showAnswer={showAnswer}
        setShowAnswer={setShowAnswer}
        handleQuizAnswer={handleQuizAnswer}
        currentCardIndex={currentCardIndex}
        totalCards={flashcards.length}
        score={score}
        exitQuiz={() => setIsQuizMode(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <Header />
        <FlashcardForm
          newQuestion={newQuestion}
          setNewQuestion={setNewQuestion}
          newAnswer={newAnswer}
          setNewAnswer={setNewAnswer}
          addFlashcard={addFlashcard}
        />
        <div className="mt-8 text-center">
          <button
            onClick={startQuiz}
            disabled={flashcards.length === 0}
            className="bg-blue-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-transform transform hover:scale-105"
          >
            Start Quiz
          </button>
        </div>
        <FlashcardList flashcards={flashcards} deleteFlashcard={deleteFlashcard} />
        <ScoreDisplay score={score} quizScore={quizScore} totalCards={flashcards.length} />
      </div>
    </div>
  );
};

// Header Component
const Header = () => (
  <header className="text-center mb-8">
    <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800">
      FlashGen <span className="text-blue-500">Pro</span>
    </h1>
    <p className="text-gray-600 mt-2 text-lg">A fun, paperless way to learn.</p>
  </header>
);

// Flashcard Form Component
const FlashcardForm = ({ newQuestion, setNewQuestion, newAnswer, setNewAnswer, addFlashcard }) => (
  <form onSubmit={addFlashcard} className="bg-white p-6 rounded-xl shadow-md">
    <h2 className="text-2xl font-bold text-gray-700 mb-4">Create a New Flashcard</h2>
    <div className="flex flex-col md:flex-row gap-4">
      <input
        type="text"
        value={newQuestion}
        onChange={(e) => setNewQuestion(e.target.value)}
        placeholder="Enter your question"
        className="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
      />
      <input
        type="text"
        value={newAnswer}
        onChange={(e) => setNewAnswer(e.target.value)}
        placeholder="Enter the answer"
        className="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
      />
      <button type="submit" className="bg-green-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-green-600 transition-colors">
        Add Card
      </button>
    </div>
  </form>
);

// Flashcard List Component
const FlashcardList = ({ flashcards, deleteFlashcard }) => (
  <div className="mt-8">
     <h2 className="text-2xl font-bold text-gray-700 mb-4">Your Flashcards</h2>
    {flashcards.length === 0 ? (
        <p className="text-center text-gray-500">No flashcards yet. Add one above to get started!</p>
    ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {flashcards.map(card => (
            <div key={card.id} className="bg-white p-4 rounded-lg shadow-md flex flex-col justify-between">
              <div>
                <p className="font-bold text-gray-800">Q: {card.question}</p>
                <p className="text-gray-600 mt-2">A: {card.answer}</p>
              </div>
              <button 
                onClick={() => deleteFlashcard(card.id)} 
                className="mt-4 text-red-500 hover:text-red-700 text-sm self-end font-semibold">
                Delete
              </button>
            </div> 
          ))}
        </div>
    )}
  </div>
);

// Quiz Mode Component
const QuizMode = ({ card, showAnswer, setShowAnswer, handleQuizAnswer, currentCardIndex, totalCards, score, exitQuiz }) => (
  <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center p-4">
    <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-lg text-center relative">
      <button onClick={exitQuiz} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl font-bold">&times;</button>
      <ProgressBar current={currentCardIndex + 1} total={totalCards} />
      <div 
        className={`my-8 p-6 rounded-lg cursor-pointer transition-transform duration-500 transform-style-preserve-3d ${showAnswer ? 'rotate-y-180' : ''}`}
        onClick={() => setShowAnswer(!showAnswer)}
        style={{ perspective: '1000px' }}
      >
        <div className="relative w-full h-48">
          {/* Front of the card */}
          <div className="absolute w-full h-full bg-blue-100 rounded-lg flex items-center justify-center p-4 backface-hidden">
            <p className="text-xl font-semibold text-blue-800">{card.question}</p>
          </div>
          {/* Back of the card */}
          <div className="absolute w-full h-full bg-green-100 rounded-lg flex items-center justify-center p-4 rotate-y-180 backface-hidden">
            <p className="text-xl font-semibold text-green-800">{card.answer}</p>
          </div>
        </div>
      </div>
      {showAnswer && (
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={() => handleQuizAnswer(true)}
            className="bg-green-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-green-600 transition-transform transform hover:scale-105"
          >
            Correct
          </button>
          <button
            onClick={() => handleQuizAnswer(false)}
            className="bg-red-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-red-600 transition-transform transform hover:scale-105"
          >
            Incorrect
          </button>
        </div>
      )}
      <div className="mt-8 text-lg font-semibold text-gray-700">
        Score: {score}%
      </div>
    </div>
    <style>{`
      .transform-style-preserve-3d { transform-style: preserve-3d; }
      .rotate-y-180 { transform: rotateY(180deg); }
      .backface-hidden { backface-visibility: hidden; }
    `}</style>
  </div>
);

// Progress Bar Component
const ProgressBar = ({ current, total }) => (
  <div>
    <p className="text-sm text-gray-600 mb-2">Card {current} of {total}</p>
    <div className="w-full bg-gray-200 rounded-full h-2.5">
      <div
        className="bg-blue-500 h-2.5 rounded-full transition-all duration-500"
        style={{ width: `${(current / total) * 100}%` }}
      ></div>
    </div>
  </div>
);

// Score Display Component
const ScoreDisplay = ({ score, quizScore, totalCards }) => {
    const lastQuizCompleted = quizScore.correct + quizScore.incorrect > 0;
    
    if (!lastQuizCompleted) return null;

    return (
        <div className="mt-10 bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-700 mb-4">Last Quiz Results</h2>
            <div className="text-center">
                <p className="text-4xl font-bold text-blue-500">{score}%</p>
                <p className="text-gray-600 mt-2">
                    You got <span className="font-semibold text-green-600">{quizScore.correct}</span> correct and <span className="font-semibold text-red-600">{quizScore.incorrect}</span> incorrect out of {quizScore.correct + quizScore.incorrect} cards.
                </p>
            </div>
        </div>
    );
};


export default All;

