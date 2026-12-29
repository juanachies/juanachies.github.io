import { contactItems } from '../../data/homepage'
import { Container } from '../../ui/Container'
import styles from './Contact.module.css'

export function Contact() {
  return (
    <section
      className={styles.section}
      id="contact"
      aria-labelledby="contact-title"
      data-gsap-section
    >
      <Container className={styles.grid}>
        <div>
          <p className={styles.eyebrow}>Contact</p>
          <h2 className={styles.title} id="contact-title">
            Let&apos;s connect.
          </h2>
        </div>

        <div className={styles.content}>
          <p className={styles.invitation}>
            Have a project, opportunity, or idea in mind? Contact details and
            professional links will be added when they are confirmed.
          </p>

          <dl className={styles.list}>
            {contactItems.map((item) => (
              <div className={styles.item} key={item.label}>
                <dt>{item.label}</dt>
                <dd>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span>{item.value}</span>
                  )}
                  <span className={styles.status}>{item.status}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  )
}
