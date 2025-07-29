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
import { usePageData, usePageDispatch } from './PageContext';
import CloudFrame from './components/CloudFrame';
import { useMediaQuery } from "react-responsive";
import MobileResults from "./components/MobileResults";
import HoverFrameMobile from './components/HoverFrameMobile';
import SharePage from './components/Share';
import BgPlayButton from './components/bgMusicButton';
import glitterSound from "./assets/glitter.wav";
import { IoIosArrowDropleftCircle } from "react-icons/io";
import { IconContext } from 'react-icons';
import useSound from 'use-sound';

function BackButton() {
  const dispatch = usePageDispatch();
  const [playGlitter] = useSound(glitterSound);

  return (
    <button className="back-button" onClick={() => { playGlitter(); dispatch({ type: "prev page" }); }}>
      <IconContext.Provider value={{ color: "white", size: "32px" }}>
        <IoIosArrowDropleftCircle />
      </IconContext.Provider>
    </button>
  );
}

function Page() {
  const pageData = usePageData();
  const currentPage = pageData.currentPage;
  const isMobileHoverFrame = useMediaQuery({ query: '(max-width: 592px)' });
  const isMobileResults = useMediaQuery({ query: "(max-width: 859px)" });

  if (currentPage == 0) {
    return (
      <Home key="home" />
    );
  }
  if (currentPage == 1) {
    return <InfoForm key="from" />
  }
  if (currentPage - 2 >= data.questions.length) {
    if (currentPage - 2 == data.questions.length) {
      return isMobileResults ? <MobileResults /> : <Results key="results" />
    } else {
      return <SharePage />
    }
  }

  let questionPage;
  switch (data.questions[currentPage - 2].type) {
    case "hover-row": {
      questionPage = <HoverRow key={`${currentPage}`} />;
      break;
    }
    case "hover-frame": {
      questionPage = isMobileHoverFrame ? <HoverFrameMobile key={`${currentPage}`} /> : <HoverFrame key={`${currentPage}`} />
      break;
    }
    case "carousel": {
      questionPage = <Carousel key={`${currentPage}`} />
      break;
    }
    default: {
      throw Error("Invalid page type.");
    }
  }

  return (
    <>
      <BackButton />
      {questionPage}
    </>
  );
}

function App() {
  // no router here, we'll just do a single page app

  return (
    <div className=".overlay-frame">
      <audio loop={true} autoPlay={false} >
        <source src="/assets/bluestar.wav" type="audio/wav" />
      </audio>
      <PageDataProvider>
        <CloudFrame />
        <main>
          <BgPlayButton />
          <Page />
        </main>
      </PageDataProvider>
    </div>
  );
}

export default App
