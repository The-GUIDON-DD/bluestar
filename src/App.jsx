import { useState } from 'react';
import { AnimatePresence, motion } from "motion/react";
import './App.css';
import Home from './components/Home';
import InfoForm from './components/InfoForm';
import Q1 from './components/questions/Q1';
import data from "./data/data.json";

// TODO: might move the pages into separate components

function Page({ currentPage, goToNextPage, goToBackPage, updateAnswer }) {
  // TODO: fill page with designs
  return (
    <>
      <p>{data.questions[currentPage - 2].content}</p>
      <Q1 />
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
