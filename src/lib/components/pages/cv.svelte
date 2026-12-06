<script>
  import { page } from "$app/state";
  import translation from "./cv.json";

  let { lang } = $props();
  const t = $derived(translation[lang]);
  const host = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
</script>

<svelte:head>
  <title>{t.meta.title}</title>
  <meta name="description" content={t.meta.description} />
  <link rel="canonical" href="{page.url.origin}{lang === 'fr' ? '/fr/cv' : '/cv'}" />
  <link rel="alternate" hreflang="en" href="{page.url.origin}/cv" />
  <link rel="alternate" hreflang="fr" href="{page.url.origin}/fr/cv" />
  <meta property="og:title" content={t.meta.title} />
  <meta property="og:description" content={t.meta.description} />
  <meta property="og:image" content="{page.url.origin}/og-image.jpg" />
</svelte:head>

<nav class="toolbar" aria-label="CV">
  <a href={t.ui.home}>← {t.ui.back}</a>
  <div class="actions">
    <a href={t.ui.switchHref} hreflang={lang === "fr" ? "en" : "fr"}>{t.ui.switchLabel}</a>
    <button type="button" onclick={() => window.print()}>{t.ui.download}</button>
  </div>
</nav>

<article class="sheet">
  <header>
    <img class="logo" src="/logo.svg" alt="" />
    <div class="identity">
      <h1>{t.name}</h1>
      <p class="subtitle">{t.subtitle}</p>
    </div>
    <ul class="contact">
      <li>{t.location}</li>
      <li><a href="tel:{t.phone}">{t.phone}</a></li>
      <li><a href="mailto:{t.email}">{t.email}</a></li>
      <li><a href="https://{t.github}">{t.github}</a></li>
      <li><a href={page.url.origin + (lang === "fr" ? "/fr" : "/")}>{page.url.host}</a></li>
    </ul>
  </header>

  <div class="columns">
    <div class="main">
      <section>
        <h2>{t.headings.profile}</h2>
        <p>{t.profile}</p>
      </section>

      <section>
        <h2>{t.headings.experience}</h2>
        {#each t.jobs as job}
          <div class="entry">
            <div class="entry-head">
              <h3>{job.role} · <span class="org">{job.org}</span></h3>
              <span class="dates">{job.dates}</span>
            </div>
            <ul>
              {#each job.bullets as bullet}<li>{bullet}</li>{/each}
            </ul>
          </div>
        {/each}
      </section>

      <section>
        <h2>{t.headings.projects}</h2>
        {#each t.projects as project}
          <div class="entry">
            <div class="entry-head">
              <h3>{project.name}{#if project.url} · <a href={project.url}>{host(project.url)}</a>{/if}</h3>
              <span class="dates">{project.dates}</span>
            </div>
            <p class="stack">{project.stack}</p>
            <p>{project.summary}</p>
            {#if project.bullets.length}
              <ul>
                {#each project.bullets as bullet}<li>{bullet}</li>{/each}
              </ul>
            {/if}
          </div>
        {/each}
      </section>
    </div>

    <aside>
      <section>
        <h2>{t.headings.skills}</h2>
        {#each t.skills as group}
          <h3>{group.name}</h3>
          <ul class="plain">
            {#each group.items as item}<li>{item}</li>{/each}
          </ul>
        {/each}
      </section>

      <section>
        <h2>{t.headings.education}</h2>
        {#each t.education as school}
          <div class="entry">
            <h3>{school.degree}</h3>
            <p class="org">{school.school} · {school.dates}</p>
            <p class="detail">{school.detail}</p>
          </div>
        {/each}
      </section>

      <section>
        <h2>{t.headings.languages} · {t.headings.interests}</h2>
        <p>{t.languages}</p>
        <p>{t.interests}</p>
      </section>
    </aside>
  </div>
</article>

<style lang="scss">
  .toolbar {
    max-width: 8.5in;
    margin: 1.5rem auto 1rem;
    padding: 0 0.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    font-size: $mini-font-size;
    & a {
      color: $main-color;
    }
    & .actions {
      display: flex;
      align-items: center;
      gap: 1.25rem;
    }
    & button {
      font: inherit;
      color: white;
      background: linear-gradient(135deg, #ff9c41 0%, #f27c0f 100%);
      border: none;
      border-radius: 100vw;
      padding: 0.5rem 1.25rem;
      cursor: pointer;
      box-shadow: 0 0 1.5rem rgba(233, 111, 0, 0.4);
      &:focus-visible {
        outline: 3px solid $main-color;
        outline-offset: 3px;
      }
    }
  }

  .sheet {
    max-width: 8.5in;
    margin: 0 auto 3rem;
    padding: 0.6in 0.6in 0.5in;
    background: white;
    border: 0.3rem solid $accent-color2;
    box-shadow: $box-shadow-1;
    color: #1d1d2b;
    font-family: $other-font;
    font-size: 15px;
    line-height: 1.45;
    @media screen and (max-width: $breakpoint-2-1) {
      padding: 1.25rem 1rem;
      border-width: 0.2rem;
    }
  }

  a {
    color: inherit;
    text-decoration-color: $accent-color2;
    text-underline-offset: 2px;
  }

  header {
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: 1.25rem;
    padding-bottom: 1rem;
    border-bottom: 3px solid $accent-color;
    @media screen and (max-width: $breakpoint-2-1) {
      grid-template-columns: auto 1fr;
      & .contact {
        grid-column: 1 / -1;
      }
    }
    & .logo {
      height: 4rem;
      width: auto;
    }
    & h1 {
      font-size: 2.1em;
      line-height: 1.1;
      color: $main-color;
    }
    & .subtitle {
      color: $main-color;
      font-size: 1.1em;
      font-weight: 300;
    }
    & .contact {
      list-style: none;
      text-align: right;
      font-size: 0.88em;
      line-height: 1.5;
      @media screen and (max-width: $breakpoint-2-1) {
        text-align: left;
      }
    }
  }

  .columns {
    display: grid;
    grid-template-columns: 1fr 17.5em;
    gap: 2em;
    margin-top: 1.25em;
    @media screen and (max-width: $breakpoint-3-1) {
      grid-template-columns: 1fr;
    }
  }

  aside {
    padding-left: 1.5em;
    border-left: 2px solid $accent-color2;
    @media screen and (max-width: $breakpoint-3-1) {
      padding-left: 0;
      border-left: none;
    }
    & h3 {
      margin-top: 0.6em;
    }
  }

  section + section {
    margin-top: 1.1em;
  }

  h2 {
    font-family: $header-font;
    font-size: 0.85em;
    font-weight: 700;
    text-transform: uppercase;
    color: $main-color;
    margin-bottom: 0.5em;
    display: flex;
    align-items: center;
    gap: 0.5em;
    &::before {
      content: "";
      width: 0.9em;
      height: 0.9em;
      border-radius: 25%;
      background: linear-gradient(135deg, #ff9c41 0%, #f27c0f 100%);
      flex: none;
    }
  }

  h3 {
    font-size: 1em;
    font-weight: 700;
  }

  .entry + .entry {
    margin-top: 0.8em;
  }

  .entry-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 1em;
    flex-wrap: wrap;
    & h3 a {
      font-weight: 400;
      color: $main-color;
    }
  }

  .org {
    font-weight: 400;
  }

  .dates {
    font-size: 0.88em;
    color: #5a5a72;
    white-space: nowrap;
  }

  .stack {
    font-size: 0.88em;
    color: $main-color;
    margin: 0.1em 0 0.25em;
  }

  .detail {
    font-size: 0.92em;
    color: #44445a;
  }

  ul {
    padding-left: 1.1em;
    margin-top: 0.25em;
    & li + li {
      margin-top: 0.1em;
    }
    & li::marker {
      color: $accent-color;
    }
    &.plain {
      list-style: none;
      padding-left: 0;
      margin-top: 0.1em;
      font-size: 0.92em;
    }
  }

  @media print {
    /* Zero page margins leave the browser no room for its date/title/URL header and
       page-number footer; the sheet's padding provides the visible margins instead. */
    @page {
      size: letter;
      margin: 0;
    }
    :global(html),
    :global(body) {
      background: white !important;
    }
    /* The root layout's frame (side borders and margins) is for the screen only. */
    :global(body > div > div) {
      margin: 0 !important;
      border: none !important;
      min-height: 0 !important;
    }
    .toolbar {
      display: none;
    }
    .sheet {
      max-width: none;
      margin: 0;
      padding: 0.4in 0.45in;
      border: none;
      box-shadow: none;
      font-size: 9.4pt;
      print-color-adjust: exact;
      -webkit-print-color-adjust: exact;
    }
    a {
      text-decoration: none;
    }
    .entry,
    section {
      break-inside: avoid;
    }
  }
</style>
