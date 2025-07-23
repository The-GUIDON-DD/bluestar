import { useState, useContext } from 'react';
import { AnimatePresence, motion } from "motion/react";
import './App.css';
import Home from './components/Home';
import InfoForm from './components/InfoForm';
import PageDataProvider from './PageDataProvider';
import Q3 from './components/questions/Q3';
import HoverRow from './components/HoverRow';
import HoverFrame from "./components/HoverFrame";
import Results from './components/Results';
import data from "./data/data.json";
import { PageContext } from './PageContext';

function Page() {
  const pageData = useContext(PageContext);
  const currentPage = pageData.currentPage;

  if (currentPage == 0) {
    return <Home key="home" />
  }
  if (currentPage == 1) {
    return <InfoForm key="from" />
  }
  if (currentPage == data.length) {
    return <Results />
  }

  let pageComponent = null;
  switch (data.questions[currentPage - 2].type) {
    case "hover-row": {
      pageComponent = <HoverRow gap={25} itemHeight={257} itemWidth={382} />
      break;
    }
    case "hover-frame": {
      pageComponent = <HoverFrame />
      break;
    }
    case "carousel": {
      pageComponent = <Carousel />
      break;
    }
    default: {
      throw Error("Invalid page type.");
    }
  }

  return (
    <>
      <p>{data.questions[currentPage - 2].content}</p>
      {pageComponent}
    </>
  );
}

function App() {
  // no router here, we'll just do a single page app


  return (
    <main>
      <PageDataProvider>
        <AnimatePresence mode="wait">
          <Page />
        </AnimatePresence>
      </PageDataProvider>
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
