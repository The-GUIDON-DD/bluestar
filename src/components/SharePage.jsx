export default function SharePage() {
  return (
    <>
      <section>
        <p>The stars have spoken<br />and your fate has unfolded, but always<br />remember that this forecast is simply a guide.<br />The power to shape your future remains ultimately yours.
        </p>
        <div className={styles.container}>
          {[0, 1, 2].map((i) => (
          ))}
        </div>
        <p>Do these messages resonate with you?<br />Share this forceast and invite your friends to try their luck!</p>
      </section>
      <footer>
        <p>More from Vantage Magazine</p>
      </footer>
    </>
  );
}
