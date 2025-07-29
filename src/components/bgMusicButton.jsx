import { IconContext } from "react-icons";
import { MdMusicNote, MdMusicOff } from "react-icons/md";
import { useState, useEffect } from "react";

export default function BgPlayButton() {
  const [isPlaying, setPlaying] = useState(false);

  function playpauseAudio() {
    const audio = document.getElementsByTagName("audio")[0];
    if (!isPlaying) { audio.play(); }
    else { audio.pause(); }
  }

  return (
    <div className="playPrompt">
      <p className="prompt">Press the button on the right to turn on the music.</p>
      <button className="playButton" onClick={() => { setPlaying(!isPlaying); playpauseAudio(); }}>
        <IconContext.Provider value={{ color: "white", size: "32px" }}>
          {isPlaying ? <MdMusicNote /> : <MdMusicOff />}
        </IconContext.Provider>
      </button>
    </div>
  );
}
