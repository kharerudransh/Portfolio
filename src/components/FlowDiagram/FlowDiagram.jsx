// Negative-mode architecture flow diagram with Motion step stagger and SVG line draw-in.
// Edit node markup here; animation variants live in animations/motionVariants.js.
import { motion } from 'motion/react';
import {
  flowListVariants,
  flowNodeVariants,
  flowLineVariants,
} from '../../animations/motionVariants';
import styles from './FlowDiagram.module.scss';

export default function FlowDiagram({ flow, stack, flowLabel, stackLabel }) {
  return (
    <div className={styles.wrapper}>
      <p className={styles.sectionLabel}>{flowLabel}</p>
      <motion.ol
        className={styles.flowList}
        variants={flowListVariants}
        initial="hidden"
        animate="visible"
      >
        {flow.map((node, index) => (
          <motion.li
            key={node.step}
            className={styles.nodeItem}
            variants={flowNodeVariants}
          >
            <div className={styles.nodeCard}>
              <span className={styles.step}>{node.step}</span>
              <div className={styles.nodeContent}>
                <h4 className={styles.nodeTitle}>{node.title}</h4>
                <p className={styles.nodeDetail}>{node.detail}</p>
              </div>
            </div>
            {index < flow.length - 1 && (
              <div className={styles.connector} aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <motion.line
                    x1="12"
                    y1="2"
                    x2="12"
                    y2="20"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    variants={flowLineVariants}
                  />
                  <motion.polyline
                    points="7,15 12,20 17,15"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    variants={flowLineVariants}
                  />
                </svg>
              </div>
            )}
          </motion.li>
        ))}
      </motion.ol>

      <div className={styles.stackBlock}>
        <p className={styles.sectionLabel}>{stackLabel}</p>
        <ul className={styles.stackList}>
          {stack.map((item) => (
            <li key={item} className={styles.stackTag}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
