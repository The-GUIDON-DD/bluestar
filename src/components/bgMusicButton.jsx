import { IconContext } from "react-icons";
import { MdMusicNote, MdMusicOff } from "react-icons/md";
import { useState, useEffect } from "react";

export default function BgPlayButton() {
  const [isPlaying, setPlaying] = useState(false);

  useEffect(() => {
    const audio = document.getElementsByTagName("audio")[0];
    setPlaying(!audio.paused);

    return () => { };
  }, []);

  function playpauseAudio() {
    const audio = document.getElementsByTagName("audio")[0];
    if (isPlaying) { audio.play(); }
    else { audio.pause(); }
  }

  return (
    <button className="playButton" onClick={() => { setPlaying(!isPlaying); playpauseAudio(); }}>
      <IconContext.Provider value={{ color: "white", size: "24px" }}>
        {isPlaying ? <MdMusicNote /> : <MdMusicOff />}
      </IconContext.Provider>
    </button>
  );
}
