import { useState } from 'react';
import { AnimatePresence, motion } from "motion/react";
import './App.css';
import Home from './components/Home';
import InfoForm from './components/InfoForm';
import Q3 from './components/questions/Q3';
import HoverRow from './components/HoverRow';
import Results from './components/Results';
import data from "./data/data.json";

function Page({ currentPage, goToNextPage, updateAnswer }) {
  const items = data.questions[7].answers;
  return (
    <>
      <p>{data.questions[currentPage - 2].content}</p>
      <Results />
    </>
  );
}


function App() {
  // no router here, we'll just do a single page app
  // TODO: input information page
  // TODO: once list of questions are EIC closed, add results page
  const [answers, setAnswers] = useState([]);
  const [currentPage, setPage] = useState(0);

  function addAnswer(answer) {
    setAnswers([...answers, answer]);
  }

  function updateAnswer(answer) {
    if (currentPage <= answers.length) {
      const newAnswers = [...answers];
      newAnswers[currentPage - 2] = answer;
      setAnswers(newAnswers);
    } else {
      addAnswer(answer);
    }
  }

  function goToNextPage() { setPage(currentPage + 1); }
  function goToBackPage() { setPage(currentPage - 1); }
  function resetPage() { setPage(0); }
  // TODO: I'll replace these "ternaries" with an array/map
  return (
    <main>
      <AnimatePresence mode="wait">
        {currentPage == 0 && <Home key="home" goToNextPage={goToNextPage} />}
        {currentPage == 1 && <InfoForm key="form" goToNextPage={goToNextPage} />}
      </AnimatePresence>
    </main>
  );
}

function Playground() {
  // Used to test out components
  const [answers, setAnswers] = useState([]);
  const [currentPage, setPage] = useState(0);

  function addAnswer(answer) {
    setAnswers([...answers, answer]);
  }

  function updateAnswer(answer) {
    if (currentPage <= answers.length) {
      const newAnswers = [...answers];
      newAnswers[currentPage - 2] = answer;
      setAnswers(newAnswers);
    } else {
      addAnswer(answer);
    }
  }

  function goToNextPage() { setPage(currentPage + 1); }
  function goToBackPage() { setPage(currentPage - 1); }
  function resetPage() { setPage(0); }

  return (
    <main>
      <Page currentPage={4} goToNextPage={goToNextPage} goToBackPage={goToBackPage} updateAnswer={updateAnswer} />
    </main>
  );
}

export default Playground
