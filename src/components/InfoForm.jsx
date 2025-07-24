import { motion } from "motion/react";
import styles from "./InfoForm.module.css";
import "./selectstyled.css";
import { usePageDispatch } from "../PageContext";
import DatePicker from "react-datepicker";
import Select from "react-select";
import { useContext } from "react";

export default function InfoForm() {
  // This form does NOTHING, don't save any info
  // Consider using prebuilt components to save time
  const dispatch = usePageDispatch();
  const zodiac = [
    { value: "aries", label: "Aries" },
    { value: "taurus", label: "Taurus" },
    { value: "gemini", label: "Gemini" },
    { value: "cancer", label: "Cancer" },
    { value: "leo", label: "Leo" },
    { value: "virgo", label: "Virgo" },
    { value: "libra", label: "Libra" },
    { value: "scorpio", label: "Scorpio" },
    { value: "sagittarius", label: "Sagittarius" },
    { value: "capricorn", label: "Capricorn" },
    { value: "aquarius", label: "Aquarius" },
    { value: "pisces", label: "Pisces" },
  ]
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
        className={styles.form}
      >
        <label className={styles.label} htmlFor="name">Name:</label>
        <input className={styles.input} name="name" type="text" />
        <label className={styles.label} htmlFor="birthdate">Birthdate:</label>
        <input className={styles.input} name="name" type="date" />
        <label className={styles.label} htmlFor="zodiac">Zodiac:</label>
        <Select unstyled options={zodiac} className="react-select-container" classNamePrefix="react-select" />
        <button className={styles.button} onClick={() => dispatch({ type: "next page" })}>Begin</button>
      </motion.form>
    </>
  );
}
