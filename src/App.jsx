import { useState, useContext } from 'react';
import { AnimatePresence, motion } from "motion/react";
import './App.css';
import Home from './components/Home';
import InfoForm from './components/InfoForm';
import PageDataProvider from './PageDataProvider';
import HoverRow from './components/HoverRow';
import HoverFrame from "./components/HoverFrame";
import Carousel from './components/Carousel';
import Results from './components/Results';
import data from "./data/data.json";
import { usePageData } from './PageContext';
import CloudFrame from './components/CloudFrame';
import { HelmetProvider, Helmet } from 'react-helmet-async';

function Page() {
  const pageData = usePageData();
  const currentPage = pageData.currentPage;

  if (currentPage == 0) {
    return (
      <Home key="home" />
    );
  }
  if (currentPage == 1) {
    return <InfoForm key="from" />
  }
  if (currentPage - 2 >= data.questions.length) {
    return <Results key="results" />
  }

  switch (data.questions[currentPage - 2].type) {
    case "hover-row": {
      return <HoverRow key={`${currentPage}`} />
    }
    case "hover-frame": {
      return <HoverFrame key={`${currentPage}`} />
    }
    case "carousel": {
      return <Carousel key={`${currentPage}`} />
    }
    default: {
      throw Error("Invalid page type.");
    }
  }
}

function App() {
  // no router here, we'll just do a single page app


  return (
    <div className=".overlay-frame">
      <audio loop={true} autoPlay={true} >
        <source src="/assets/bluestar.wav" type="audio/wav" />
      </audio>
      <HelmetProvider>
        <Helmet>
          <meta property="og:url" content="https://bluestar.theguidon.com" />
          <meta property="og:type" content="article" />
          <meta property="og:title" content="BlueStar Forecast" />
        </Helmet>
        <PageDataProvider>
          <CloudFrame />
          <main>
            <Page />
          </main>
        </PageDataProvider>
      </HelmetProvider>
    </div>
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
      <InfoForm />
    </main>
  );
}

export default App
