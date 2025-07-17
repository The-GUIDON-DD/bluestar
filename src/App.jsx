import { useState } from 'react';
import { AnimatePresence, motion } from "motion/react";
import './App.css';
import Home from './components/Home';

// TODO: might move the pages into separate components

function InfoForm({ goToNextPage }) {
  // This form does NOTHING, don't save any info
  // Consider using prebuilt components to save time
  return (
    <>
      <motion.p
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        For starters, we'd like to know more about you.<br />Don't worry, we won't judge!
      </motion.p>
      <motion.form
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <label htmlFor="name">Name:</label>
        <input name="name" type="text" />
        <label htmlFor="birthdate">Birthdate:</label>
        <input name="name" type="date" />
        <label htmlFor="zodiac">Zodiac:</label>
        <select name="zodiac" id="zodiac-select">
          <option value="aries">Aries</option>
          <option value="taurus">Taurus</option>
          <option value="gemini">Gemini</option>
          <option value="cancer">Cancer</option>
          <option value="leo">Leo</option>
          <option value="virgo">Virgo</option>
          <option value="libra">Libra</option>
          <option value="scorpio">Scorpio</option>
          <option value="sagittarius">Sagittarius</option>
          <option value="capricorn">Capricorn</option>
          <option value="aquarius">Aquarius</option>
          <option value="pisces">Pisces</option>
        </select>
        <button onClick={goToNextPage}>Begin</button>
      </motion.form>
    </>
  );
}

function Page({ currentPage, goToNextPage, goToBackPage, updateAnswer }) {
  // TODO: fill page with designs
  return (
    <></>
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
  return (
    <main>
      <AnimatePresence mode="wait">
        {currentPage == 0 && <Home key="home" goToNextPage={goToNextPage} />}
        {currentPage == 1 && <InfoForm key="form" goToNextPage={goToNextPage} />}
      </AnimatePresence>
    </main>
  );
}

export default App
