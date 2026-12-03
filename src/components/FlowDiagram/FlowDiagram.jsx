// Negative-mode architecture flow diagram built strictly from project.flow and project.stack.
// Edit node markup here; Phase 3 will animate SVG line drawing on Negative toggle.
import styles from './FlowDiagram.module.scss';

export default function FlowDiagram({ flow, stack, flowLabel, stackLabel }) {
  return (
    <div className={styles.wrapper}>
      <p className={styles.sectionLabel}>{flowLabel}</p>
      <ol className={styles.flowList}>
        {flow.map((node, index) => (
          <li key={node.step} className={styles.nodeItem}>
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
                  <line
                    x1="12"
                    y1="2"
                    x2="12"
                    y2="20"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <polyline
                    points="7,15 12,20 17,15"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  />
                </svg>
              </div>
            )}
          </li>
        ))}
      </ol>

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
