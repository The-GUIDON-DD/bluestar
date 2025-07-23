import { motion } from "motion/react";
import styles from "./InfoForm.module.css";
import { PageDispatchContext } from "../PageContext";
import { useContext } from "react";

export default function InfoForm() {
  // This form does NOTHING, don't save any info
  // Consider using prebuilt components to save time
  const dispatch = useContext(PageDispatchContext);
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
        <button onClick={() => dispatch({ type: "next page" })}>Begin</button>
      </motion.form>
    </>
  );
}
