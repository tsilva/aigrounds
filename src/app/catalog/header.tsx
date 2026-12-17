export function CatalogHeader({ available }: { available: number }) {
  return (
    <header className="catalog-top">
      <div className="catalog-logo">
        <svg viewBox="0 0 52 52" aria-hidden="true">
          <path
            fill="#ffda50"
            strokeWidth="2.7"
            d="m22 3 6 0 5 13 14 2 2 5-11 10 2 13-5 2-10-7-12 6-4-3 3-13-10-10 2-5 14-1Z"
          />
          <path d="m12 31 4-2 2 9 8-4 8 6-3-11 13-9 3 2-11 10 2 13-12-7-14 6Z" fill="#ffad38" stroke="none" />
          <path strokeWidth="3.3" d="M20 22v3m10-3v3" />
          <path d="M23 28q2 3 5 0" strokeWidth="2.4" />
          <path d="M39 10l4-6m1 9 6-3" strokeWidth="2.6" />
        </svg>
        AI Grounds
      </div>
      <h1>
        Learn AI{" "}
        <span>
          by doing
          <svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 14Q23-2 173 2q94 1 125 10c6 4-5 7-20 5C149 8 58 16 14 18Q-1 18 2 14Z" />
          </svg>
        </span>
      </h1>
      <div className="catalog-actions">
        <div className="catalog-count">{available} available</div>
        <a
          href="https://github.com/tsilva/aigrounds"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open AI Grounds on GitHub"
          className="catalog-github"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="currentColor">
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.56v-2.01c-3.2.7-3.88-1.38-3.88-1.38-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14v3.04c0 .31.21.67.79.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
          </svg>
        </a>
      </div>
    </header>
  );
}

export function CatalogFooter({ version }: { version: string }) {
  return <footer className="catalog-footer">v{version}</footer>;
}
