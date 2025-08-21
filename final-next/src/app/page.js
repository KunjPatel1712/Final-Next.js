import Link from "next/link";
import styles from "./page.module.css";


export default function Home() {
  return (
    <div className={styles.mainWrapper}>
      <section className={styles.banner}>
        <h1>Step into Style</h1>
        <p>Your perfect pair is just a click away.</p>
        <a href="/shop" className={styles.actionBtn}>Explore Collection</a>
      </section>

      <section className={styles.gallery}>
        <div className={styles.card}>
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8ZW58MHx8MHx8fDA%3D"
            alt="TrailMaster Boots"
          />
          <h2>TrailMaster Boots</h2>
          <p>Engineered for comfort and built to last on every path.</p>
        </div>

        <div className={styles.card}>
          <img
            src="https://images.unsplash.com/photo-1668749091852-f716fe1ea71e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fFVyYmFuRmxleCUyMExvYWZlcnN8ZW58MHx8MHx8fDA%3D"
            alt="UrbanFlex Loafers"
          />
          <h2>UrbanFlex Loafers</h2>
          <p>Smart. Casual. Made for the streets and the office alike.</p>
        </div>

        <div className={styles.card}>
          <img
            src="https://images.unsplash.com/photo-1665602187635-96f7be65c498?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmVzdCUyMGJsYWNrJTIwd2F0Y2h8ZW58MHx8MHx8fDA%3D"
            alt="BreezeStep Trainers"
          />
          <h2>Black Watch</h2>
          <p>Hande Watch With Black Background Like And Enjoy!!</p>
        </div>
      </section>
    </div>

  );
}
