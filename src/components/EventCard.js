import styles from './EventCard.module.css';

const EventCard = ({ title, date, time, price, tutor, maxLearners, image, tutorImage }) => {
  const makeMailTo = () => {
    const to = 'mathsbiologytutor@gmail.com';
    const subject = encodeURIComponent(`Register: ${title}`);
    const bodyLines = [
      'Hello NextGen,',
      '',
      'I would like to register for the event below:',
      '',
      `Event: ${title}`,
      `Date: ${date}`,
      `Time: ${time}`,
      `Price: ${price}`,
      `Tutor: ${tutor}`,
      '',
      'Learner name:',
      'Contact phone:',
      'Number of learners:',
      'Any notes:',
      '',
      'Thanks,'
    ];
    const body = encodeURIComponent(bodyLines.join('\n'));
    return `mailto:${to}?subject=${subject}&body=${body}`;
  };

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={image || 'https://via.placeholder.com/600x400?text=Event+Poster'} alt={title} />
      </div>

      <div className={styles.body}>
        <div className={styles.meta}>
          <div className={styles.small}><strong>Date:</strong> {date}</div>
          <div className={styles.small}><strong>Time:</strong> {time}</div>
          {maxLearners && <div className={styles.maxLearners}>{maxLearners}</div>}
        </div>

        <div className={styles.bottomRow}>
          <div className={styles.tutorBlock}>
            <div className={styles.tutorName}>Tutor: <strong>{tutor}</strong></div>
            {tutorImage && <img src={tutorImage} alt={tutor} className={styles.tutorAvatar} />}
          </div>

          <div className={styles.actions}>
            <span className={styles.priceBadge}>{price}</span>
            <a
              className={styles.registerBtn}
              href={makeMailTo()}
              aria-label={`Register for ${title}`}
              >
              Register
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};

export default EventCard;