import { Metadata } from 'next';

/** * Metadata is essential for the Lighthouse SEO score.
 */
export const metadata: Metadata = {
  title: 'AI Resume Analyzer | Optimize Your Career',
  description: 'Analyze and improve your resume using advanced AI logic.',
};

export default function Index() {
  return (
    <main
      style={{
        fontFamily: 'system-ui, sans-serif',
        lineHeight: '1.5',
        padding: '2rem',
      }}
    >
      <section>
        <header>
          <h1>
            <span style={{ fontWeight: 'normal' }}>Hello there,</span>
            <br />
            Welcome to AI Resume Analyzer!
          </h1>
        </header>

        <article
          style={{
            marginTop: '2rem',
            padding: '1.5rem',
            border: '1px solid #eaeaea',
            borderRadius: '8px',
          }}
        >
          <h2>You&apos;re up and running</h2>
          <p>
            This workspace is configured with <strong>Nx</strong>,{' '}
            <strong>Next.js</strong>, and <strong>GraphQL</strong>.
          </p>
          <nav>
            <a
              href="#commands"
              style={{ color: '#0070f3', textDecoration: 'underline' }}
            >
              View available commands
            </a>
          </nav>
        </article>

        <section id="commands" style={{ marginTop: '3rem' }}>
          <h3>Next Steps</h3>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            <li style={{ marginBottom: '1rem' }}>
              <code>nx g @nx/next:library ui</code> — Generate a new UI library
            </li>
            <li style={{ marginBottom: '1rem' }}>
              <code>nx graph</code> — View your project dependencies
            </li>
            <li style={{ marginBottom: '1rem' }}>
              <code>nx affected:test</code> — Run tests for changed code
            </li>
          </ul>
        </section>
      </section>

      <footer
        style={{
          marginTop: '4rem',
          borderTop: '1px solid #eaeaea',
          paddingTop: '1rem',
          fontSize: '0.875rem',
        }}
      >
        <p>Carefully crafted for the AIRESANA project.</p>
      </footer>
    </main>
  );
}
