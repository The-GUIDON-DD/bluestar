import { useState } from 'react'
import useSound from 'use-sound'
import whoosh from "../public/assets/whoosh.wav";
import whooshReverse from "../public/assets/whoosh-reverse.wav";
import { motion } from "motion/react"
import './App.css'

// TODO: might move the pages into separate components

function Home({ goToNextPage }) {
  const [playWhoosh] = useSound(whoosh);
  const [playWhooshReverse] = useSound(whooshReverse);

  return (
    <main>
      <audio loop autoPlay>
        <source src="assets/bluestar.wav" type="audio/wav" />
      </audio>
      <img class="vant-logo" src="src/assets/Logo.svg" alt="" />
      <img src="src/assets/Asset 37@72x 2.svg" alt="" className="cloud1" />
      <img src="src/assets/Asset 33@72x 2.svg" alt="" className="cloud2" />
      <img src="src/assets/Asset 34@72x 1.svg" alt="" className="cloud3" />
      <img src="src/assets/Asset 36@72x 1.svg" alt="" className="cloud4" />
      <img src="src/assets/Asset 33@72x 3.svg" alt="" className="cloud5" />
      <section>
        <p>The stars are aligning, and the signs are speaking—are you ready to listen? BlueStar taps into your energy and uses it to give you a glimpse of what’s to come. From unexpected encounters to lucky breaks, your guide to the near future is written in the stars; but it's up to you to connect them.</p>
        <p>Are you up for this cosmic journey?</p>
      </section>
      <div id="homeGraphic">
        <img class="pulsing-light" src="src/assets/s1@72x 1.svg" alt="" />
      </div>
      <div className="next-page" onClick={goToNextPage} onMouseEnter={playWhoosh} onMouseLeave={playWhooshReverse}>
        <img src="src/assets/Asset 33@72x 1.svg" alt="" className="cloud6" />
        <img src="src/assets/Asset 35@72x 1.svg" alt="" className="cloud7" />
        <img src="src/assets/Asset 37@72x 1.svg" alt="" className="cloud8" />
        <button onClick={goToNextPage}>Let's go!</button>
      </div>
    </main>
  )
}

function InfoForm({ goToNextPage }) {
  // This form does NOTHING, don't save any info
  // Consider using prebuilt components to save time
  return (
    <main>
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
    </main>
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

  if (currentPage == 0) {
    return (
      <Home goToNextPage={goToNextPage} />
    );
  } else if (currentPage == 1) {
    return (
      <InfoForm goToNextPage={goToNextPage} />
    );
  }
  else {
    return (
      <Page currentPage={currentPage} goToNextPage={goToNextPage} goToBackPage={goToBackPage} resetPage={resetPage} updateAnswer={updateAnswer} />
    );
  }
}

export default App
