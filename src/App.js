import { Container } from 'react-bootstrap';
import Header from '@components/Header';
import EventCard from '@components/EventCard';
import Footer from '@components/Footer';
import events from '@data/events';

import '@styles/vars.css';
import styles from '@styles/App.module.css';

function App() {
  return (
    <div className={styles.App}>
      <Header />
      <section className={styles.hero}>
        <h1>Revision Events</h1>
        <p>Trio tutoring sessions — small group revision focused on exam prep</p>
      </section>
      <Container className={styles['events-container']}>
        <div className={styles.eventsGrid}>
          {events.map((event, index) => (
            <div className={styles.gridItem} key={index}>
              <EventCard {...event} />
            </div>
          ))}
        </div>
      </Container>
      <Footer />
    </div>
  );
}

export default App;