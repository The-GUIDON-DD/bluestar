import { useState } from 'react'
import './App.css'

function Home({ goToNextPage }) {
  // TODO: replace div with image
  return (
    <>
      <section>
        <h1>Bluestar Forecast</h1>
        <p>Hey Ateneans!</p>
        <p>Some hook some catchphrase, some instructions</p>
      </section>
      <div id="homeGraphic"></div>
      <button onClick={goToNextPage} />
    </>
  )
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
      newAnswers[currentPage - 1] = answer;
      setAnswers(newAnswers);
    } else {
      addAnswer(answer);
    }
  }

  function goToNextPage() { setPage(currentPage + 1); }
  function goToBackPage() { setPage(currentPage - 1); }
  function resetPage() { setPage(0); }

  if (currentPage == 0) {
    return (
      <Home goToNextPage={goToNextPage} />
    );
  } else {
    return (
      <Page currentPage={currentPage} goToNextPage={goToNextPage} goToBackPage={goToBackPage} resetPage={resetPage} updateAnswer={updateAnswer} />
    );
  }
}

export default App
