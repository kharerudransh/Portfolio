// Dev-only TODO badge component: renders ONLY when import.meta.env.DEV is true, never in production.
// Edit dev reminder styling here; pass label strings from src/content/*.js.
import styles from './DevTodo.module.scss';

export default function DevTodo({ text }) {
  if (!import.meta.env.DEV || !text) {
    return null;
  }

  return (
    <span className={styles.todo} role="note">
      {text}
    </span>
  );
}
