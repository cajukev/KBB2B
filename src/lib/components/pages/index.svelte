<script>
  import { getContext, onMount } from "svelte";
  import { page } from "$app/state";
  import translation from "./index.json";
  const lang = getContext("lang");
  let t = translation[lang];
  let firstScroll = false;

  let section2;
  let section5;
  let scrollArrow;

  let currentSquare = 4;
  const exitAnims = new Map();

  // Project cards, in display order. Copy lives in index.json under section{key}.*
  // (title and content; link, github and note are optional). logos: [left, right] from /static/Logos.
  const projects = [
    { key: "3.4", img: "site-4", logos: ["svelte", "supabase"] },
    { key: "3.1", img: "site-1", logos: ["svelte", "supabase"] },
    { key: "3.2", img: "site-2", logos: ["vue", "css"] },
  ];

  onMount(() => {
    // Section 1 Stagger
    let titleWords = document.getElementById("section1").getElementsByClassName("stagger");
    for (let i = 0; i < titleWords.length; i++) {
      titleWords[i].style.animationDelay = `${i * 0.25}s`;
    }
    // Wait a second before the last part
    titleWords[titleWords.length - 1].style.animationDelay = `${(titleWords.length - 1) * 0.25 + 0.75}s`;

    // Pick a random square to be the selected one (the centre one is the server-rendered default)
    const squares = section5.getElementsByClassName("squares")[0].getElementsByTagName("button");
    squares[currentSquare].classList.remove("special");
    currentSquare = Math.floor(Math.random() * 9);
    squares[currentSquare].classList.add("special");

    // First scroll event listener
    window.addEventListener("scroll", function () {
      if (firstScroll) return;
      firstScroll = true;
      section2.classList.remove("hiddenStart");
      // Animate the arrow out from wherever it currently is (mid fly-up or mid-bounce)
      const arrowStyle = getComputedStyle(scrollArrow);
      const exit = scrollArrow.animate(
        [
          { transform: arrowStyle.transform, opacity: arrowStyle.opacity },
          { transform: "translate(-50%, 40px) scale(0.6, 1.3)", opacity: 0 },
        ],
        { duration: 450, easing: "cubic-bezier(0.55, 0, 1, 0.45)", fill: "forwards" }
      );
      exit.onfinish = () => scrollArrow.classList.add("remove");

      let listItems = section2.getElementsByTagName("li");
      for (let i = 0; i < listItems.length; i++) {
        listItems[i].style.animation = "fade-up 1s ease-in-out forwards";
        listItems[i].style.animationDelay = `${i * 0.25 + 0.25}s`;
      }
    });

    // Elements appear when scrolled into view Event Listener
    const appear = document.querySelectorAll(".appear, .appear2");
    const cb = function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("inview");
        }
      });
    };
    const io = new IntersectionObserver(cb, { threshold: 0.33 });
    appear.forEach((el) => {
      io.observe(el);
    });
  });

  let onSqClick = (index) => {
    if (index === currentSquare) return;
    const squares = section5.getElementsByClassName("squares")[0].getElementsByTagName("button");
    const prev = squares[currentSquare];
    const next = squares[index];

    // Previous square: freeze its current spin pose, then ease it back to rest
    // (colour and glow fade out via CSS transitions on ::after / box-shadow)
    const fromTransform = getComputedStyle(prev).transform;
    prev.classList.remove("special");
    exitAnims.get(prev)?.cancel();
    exitAnims.set(
      prev,
      prev.animate([{ transform: fromTransform }, { transform: "none" }], {
        duration: 600,
        easing: "cubic-bezier(0.34, 1.4, 0.64, 1)",
      })
    );

    // New square: cancel any exit still running on it and start the spin fresh
    exitAnims.get(next)?.cancel();
    exitAnims.delete(next);
    next.style.animationDelay = "";
    next.classList.add("special");
    currentSquare = index;
  };

  let siteHover = (content) => {
    content.getElementsByClassName("bg")[0].style.opacity = 1;
    content.getElementsByClassName("bg")[0].style.transform = "scaleX(1)";
    content.getElementsByClassName("text")[0].style.opacity = 1;
    content.getElementsByClassName("text")[0].style.transform = "translateY(0)";
    content.getElementsByClassName("left")[0].style.opacity = 1;
    content.getElementsByClassName("left")[0].style.transform = "translateX(0)";
    content.getElementsByClassName("right")[0].style.opacity = 1;
    content.getElementsByClassName("right")[0].style.transform = "translateX(0)";
  };
  let siteLeave = (content) => {
    content.getElementsByClassName("left")[0].style.opacity = 0;
    content.getElementsByClassName("left")[0].style.transform = "translateX(-1rem)";
    content.getElementsByClassName("text")[0].style.opacity = 0;
    content.getElementsByClassName("text")[0].style.transform = "translateY(1rem)";
    content.getElementsByClassName("right")[0].style.opacity = 0;
    content.getElementsByClassName("right")[0].style.transform = "translateX(1rem)";
    content.getElementsByClassName("bg")[0].style.opacity = 0;
    content.getElementsByClassName("bg")[0].style.transform = "scaleX(0.75)";
  };
</script>

<svelte:head>
  <title>{t["meta.title"]}</title>
  <meta name="description" content={t["meta.description"]} />
  <link rel="canonical" href="{page.url.origin}{lang === "fr" ? "/fr" : "/"}" />
  <link rel="alternate" hreflang="en" href="{page.url.origin}/" />
  <link rel="alternate" hreflang="fr" href="{page.url.origin}/fr" />
  <link rel="alternate" hreflang="x-default" href="{page.url.origin}/" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content={t["meta.title"]} />
  <meta property="og:description" content={t["meta.description"]} />
  <meta property="og:url" content="{page.url.origin}{lang === "fr" ? "/fr" : "/"}" />
  <meta property="og:image" content="{page.url.origin}/og-image.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:locale" content={lang === "fr" ? "fr_CA" : "en_CA"} />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="section" id="section1">
  <div class="squares">
    <div class="sq1 bp2"></div>
    <div class="sq2"></div>
    <div class="sq3 special"></div>
    <div class="sq4"></div>
    <div class="sq5 bp2"></div>
    <span class="light"></span>
  </div>
  <div class="content">
    <h1>{@html t.title}</h1>
    <p class="fly-up">{@html t.description}</p>
  </div>
  <svg bind:this={scrollArrow} class="scrollArrow" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M9.84308 6.21093C9.95108 6.06993 10.0001 5.91093 10.0001 5.75493C10.0001 5.36593 9.69408 4.99993 9.25108 4.99993H7.30482L9.843 1.711C9.951 1.57 10 1.411 10 1.255C10 0.866 9.694 0.5 9.251 0.5H0.75C0.305 0.5 0 0.867 0 1.255C0 1.412 0.0499999 1.571 0.159 1.712C0.848412 2.60256 1.81566 3.85143 2.70523 4.99993H0.750077C0.305077 4.99993 7.73668e-05 5.36693 7.73668e-05 5.75493C7.73668e-05 5.91193 0.0500773 6.07093 0.159077 6.21193C1.36208 7.76593 3.41108 10.4109 4.41708 11.7099C4.55908 11.8939 4.77708 11.9999 5.00908 11.9999C5.23908 11.9999 5.45808 11.8929 5.60008 11.7089L9.84308 6.21093ZM7.72508 6.49993H2.27908L5.00708 10.0219L7.72508 6.49993ZM7.725 2H2.279L4.60263 4.99993H5.40989L7.725 2Z"
      fill="#A6AEF2"
    />
  </svg>
</div>

<div class="section hiddenStart" id="section2" bind:this={section2}>
  <div class="frame">
    <p class="title"><b>{t["section2.title"]}</b></p>
    <i>{t["section2.hook"]}</i>
    <p>{@html t["section2.list"]}</p>
  </div>
</div>

<div class="section" id="section3">
  <h2 class="appear">{t["section3.title"]}</h2>
  {#each projects as project (project.key)}
    {@const title = t[`section${project.key}.title`]}
    {@const link = t[`section${project.key}.link`]}
    {@const github = t[`section${project.key}.github`]}
    {@const note = t[`section${project.key}.note`]}
    <div class="frame appear">
      <picture>
        {#each [400, 800, 1200] as size}
          <source srcset="{project.img}-{size}.webp" media="(max-width: {size === 400 ? 450 : size}px)" type="image/webp" />
          <source srcset="{project.img}-{size}.jpg" media="(max-width: {size === 400 ? 450 : size}px)" type="image/jpeg" />
        {/each}
        <source srcset="{project.img}-1600.webp" type="image/webp" />
        <img src="{project.img}-1600.jpg" alt="{t['section3.screenshot']} {title}" loading="lazy" class="preview" />
      </picture>
      <!-- The description only shows on hover or focus. A card with no links has nothing
           else to tab to, so the card itself takes focus to stay keyboard-readable. -->
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div
        class="content"
        role="group"
        aria-label={title}
        tabindex={link || github ? undefined : 0}
        onpointerdown={(e) => siteHover(e.currentTarget)}
        onpointerover={(e) => siteHover(e.currentTarget)}
        onmouseleave={(e) => siteLeave(e.currentTarget)}
        onfocusin={(e) => siteHover(e.currentTarget)}
        onfocusout={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) siteLeave(e.currentTarget);
        }}
      >
        <div class="bg"></div>
        <div class="left">
          <img src="/Logos/{project.logos[0]}.svg" alt="" />
        </div>
        <div class="text">
          <h3 class="title">{title}</h3>
          {#if link || github}
            <div class="links">
              {#if link}
                <a href={link}>{link}</a>
              {/if}
              {#if github}
                <a href={github}>
                  <img src="Github.svg" alt="{title}: GitHub" />
                </a>
              {/if}
            </div>
          {/if}
          {#if note}
            <p class="note"><i>{note}</i></p>
          {/if}
          <p class="textContent">{@html t[`section${project.key}.content`]}</p>
          <div class="mobileImages ubp2">
            {#each project.logos as logo}
              <img src="/Logos/{logo}.svg" alt="" />
            {/each}
          </div>
        </div>
        <div class="right">
          <img src="/Logos/{project.logos[1]}.svg" alt="" />
        </div>
      </div>
    </div>
  {/each}
</div>
<div class="section" id="section4">
  <h2 class="appear">{t["section4.title"]}</h2>
  <div class="content">
    <div class="frame appear">
      <h2>{t["section4.1.title"]}</h2>
      <p class="description">{@html t["section4.1.description"]}</p>
      <p class="learned"><i>{t["section4.learned"]}</i></p>
      <p>{@html t["section4.1.content"]}</p>
    </div>
    <div class="frame frame-special appear">
      <h2>{t["section4.2.title"]}</h2>
      <p class="description">{@html t["section4.2.description"]}</p>
      <p class="learned"><i>{t["section4.learned"]}</i></p>
      <p>{@html t["section4.2.content"]}</p>
    </div>
    <div class="frame appear">
      <h2>{t["section4.3.title"]}</h2>
      <p class="description">{@html t["section4.3.description"]}</p>
      <p class="learned"><i>{t["section4.learned"]}</i></p>
      <p>{@html t["section4.3.content"]}</p>
    </div>
    <div class="frame frame-special appear">
      <h2>{t["section4.4.title"]}</h2>
      <p class="description">{@html t["section4.4.description"]}</p>
      <p class="learned"><i>{t["section4.learned"]}</i></p>
      <p>{@html t["section4.4.content"]}</p>
    </div>
  </div>
</div>

<div class="section" id="section5" bind:this={section5}>
  <div class="flavour">
    <div class="squares appear">
      <button type="button" class="sq1" aria-label="{t['section5.square']} 1" onclick={() => onSqClick(0)}></button>
      <button type="button" class="sq2" aria-label="{t['section5.square']} 2" onclick={() => onSqClick(1)}></button>
      <button type="button" class="sq3" aria-label="{t['section5.square']} 3" onclick={() => onSqClick(2)}></button>
      <button type="button" class="sq4" aria-label="{t['section5.square']} 4" onclick={() => onSqClick(3)}></button>
      <button type="button" class="sq5 special" aria-label="{t['section5.square']} 5" onclick={() => onSqClick(4)}></button>
      <button type="button" class="sq6" aria-label="{t['section5.square']} 6" onclick={() => onSqClick(5)}></button>
      <button type="button" class="sq7" aria-label="{t['section5.square']} 7" onclick={() => onSqClick(6)}></button>
      <button type="button" class="sq8" aria-label="{t['section5.square']} 8" onclick={() => onSqClick(7)}></button>
      <button type="button" class="sq9" aria-label="{t['section5.square']} 9" onclick={() => onSqClick(8)}></button>
    </div>
    <i class="appear">{t["section5.quote"]}</i>
    <p class="appear">{@html t["section5.paragraph"]}</p>
  </div>
</div>

<div class="section" id="section6">
  <h2 class="appear">{t["section6.title"]}</h2>
  <div class="contactButtons">
    <a href="mailto:kevin.brousseau98@gmail.com" class="appear">
      <img src="at.svg" alt={t["section6.email"]} />
    </a>
    <a href="tel:514-550-7051" class="appear">
      <img src="Phone.svg" alt={t["section6.phone"]} />
    </a>
    <a href="https://github.com/cajukev" class="appear">
      <img src="Github-white.svg" alt="GitHub" />
    </a>
  </div>
  <a class="cvLink appear" href={lang === "fr" ? "/fr/cv" : "/cv"}>{t["section6.cv"]}</a>
</div>

<style lang="scss">
  .section {
    position: relative;
    padding-bottom: 2rem;

    &::after {
      content: "";
      display: block;
      position: absolute;
      bottom: 0;
      width: 100%;
      transform: scale(2, 1);
      transform-origin: center;
      height: 2px;
      background-color: white;
      z-index: -1;
      opacity: 0.01;
      animation: fly-up-separator 1.25s 2s cubic-bezier(0, 0.68, 0.59, 1.01) forwards;
    }
  }
  #section1 {
    .squares {
      position: relative;
      margin-top: 2rem;
      display: flex;
      align-items: center;
      justify-content: space-around;
      & div {
        &.special {
          height: clamp(7rem, 20vw, 18rem);
          width: clamp(7rem, 20vw, 18rem);
          animation-duration: 12s;
          animation-delay: 2s;
        }
      }
      & .light {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: -1;
        transform: scaleX(2) scaleY(1.3);
        background: linear-gradient(
          180deg,
          rgba(255, 255, 255, 0) 0%,
          rgba(255, 255, 255, 0.615306) 23.96%,
          rgba(255, 255, 255, 0.67) 51.04%,
          rgba(255, 255, 255, 0.625824) 71.87%,
          rgba(255, 255, 255, 0) 98.44%
        );
      }
    }
    .content {
      margin-top: 2rem;
      width: 100%;
      text-align: center;
      color: $main-color;
      background: linear-gradient(180deg, rgba($bg1, 0) 0%, $bg1 22.92%, $bg1 71.87%, rgba($bg1, 0) 100%);
      transform: translateZ(0px);
      & p {
        margin-top: 1rem;
        opacity: 0.01;
        animation-delay: 2s;
      }
    }
    & .scrollArrow {
      position: absolute;
      bottom: -6rem;
      left: 50%;
      transform: translateX(-50%);
      width: 2rem;
      height: 2rem;
      opacity: 0.01;
      animation: fly-up-arrow 1.25s 2s cubic-bezier(0, 0.68, 0.59, 1.01) forwards,
        arrow-bounce 2s 3.25s ease-in-out infinite;
    }
  }
  #section2 {
    padding: 2rem;
    @media screen and (max-width: $breakpoint-3-1) {
      padding: 3rem 1rem;
    }
    @media screen and (max-width: $breakpoint-2-1) {
      padding: 3rem 0.5rem;
    }
    &.hiddenStart {
      opacity: 0.01;
    }
    &:not(.hiddenStart) {
      opacity: 1;
      transform-origin: center;

      & .frame {
        animation: fly-up 1s 0s cubic-bezier(0, 0.68, 0.59, 1.01) forwards;
      }
    }
    display: grid;
    place-content: center;
    & .frame {
      padding: 1.5rem;
      width: fit-content;
      max-width: 100%;
      justify-self: center;
      & p {
        max-width: 30rem;
      }
      & .title {
        margin-bottom: 1.25rem;
      }
      & p {
        margin-top: 0.75rem;
      }
      & :global(li) {
        margin-top: 0.25rem;
      }
    }
  }
  #section3 {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 2rem 0rem;
    @media screen and (max-width: $breakpoint-4-1) {
      grid-template-columns: 1fr;
      padding: 3rem 0rem;
    }
    & .frame {
      width: 100%;
      margin-top: 4rem;
      position: relative;
      & img.preview {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
      }
      & .content {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        &:focus-visible {
          outline: 3px solid $accent-color;
          outline-offset: -3px;
        }

        & .bg {
          position: absolute;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            rgba($bg1, 0.8) 0%,
            rgba($bg1, 0.9) 10%,
            rgba($bg1, 1) 50%,
            rgba($bg1, 0.9) 90%,
            rgba($bg1, 0.8) 100%
          );
          z-index: 0;
          opacity: 0.01;
          transition: all 0.25s ease;
        }
        & .mobileImages {
          @media screen and (max-width: $breakpoint-2-1) {
            display: flex;
            justify-content: space-around;
          }
          & img {
            filter: drop-shadow(0px 0.25rem 0.5rem rgba(0, 0, 0, 0.3));
            height: clamp(10rem, 20vw, 18rem);
            padding: 1rem;
          }
        }
        & .left,
        .right {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          @media screen and (max-width: $breakpoint-2-1) {
            display: none;
          }
          & img {
            filter: drop-shadow(0px 0.25rem 0.5rem rgba(0, 0, 0, 0.3));
            height: clamp(10rem, 20vw, 18rem);
            padding: 1rem;
          }
        }
        & .text {
          text-align: center;
          max-width: 35rem;
          margin: 0rem 0.5rem;
          @media screen and (max-width: $breakpoint-3-1) {
            margin: 0rem 1rem;
          }
          & .title {
            margin-top: 1.5rem;
            font-size: $subheader-font-size;
            font-weight: 700;
          }
          & .links {
            margin-top: 0.25rem;
            display: flex;
            align-items: center;
            justify-content: center;
            & .siteLink {
            }
            & img {
              width: 1.5rem;
              height: 1.5rem;
              margin-left: 1rem;
            }
          }
          & .note {
            margin-top: 0.5rem;
          }
          & .textContent {
            margin-top: 1.5rem;
            margin-bottom: 1.5rem;
          }
        }
        & .left,
        .text,
        .right {
          z-index: 1;
          opacity: 0.01;
          transition: all 0.25s ease;
        }
      }
    }
  }
  #section4 {
    padding: 2rem;
    @media screen and (max-width: $breakpoint-3-1) {
      padding: 3rem 1rem;
    }
    @media screen and (max-width: $breakpoint-2-1) {
      padding: 3rem 0.5rem;
    }
    display: flex;
    flex-direction: column;
    align-items: center;
    & .content {
      margin-top: 4rem;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
      justify-items: center;
      width: fit-content;
      @media screen and (max-width: $breakpoint-2-1) {
        grid-template-columns: 1fr;
      }
      & .frame {
        width: 100%;
        max-width: 35rem;
        height: 100%;
        padding: 2rem 1rem;
        & h2 {
          margin-bottom: 1.5rem;
        }
        & .learned {
          margin-bottom: 0.5rem;
        }
        & .description {
          margin-bottom: 1.5rem;
        }
      }
    }
  }

  #section5 {
    padding: 2rem;
    @media screen and (max-width: $breakpoint-3-1) {
      padding: 3rem 1rem;
    }
    @media screen and (max-width: $breakpoint-2-1) {
      padding: 3rem 0.5rem;
    }
    & .flavour {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      justify-self: center;
      & .squares {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        grid-template-rows: repeat(3, 1fr);
        gap: 1rem;
        & button {
          cursor: pointer;
          &:focus-visible {
            outline: 3px solid $accent-color;
            outline-offset: 4px;
          }
          transition:
            transform 0.25s ease,
            box-shadow 0.5s ease;
          &:hover:not(.special) {
            transform: scale(1.1);
          }
        }
        & :global(.special) {
          animation-duration: 6s;
          animation-delay: 0s;
        }
      }
      & i {
        margin-top: 1.5rem;
      }
      & p {
        max-width: 40rem;
        margin: 0.5rem 0 0;
        text-align: center;
        line-height: 1.6;
      }
    }
  }

  #section6 {
    padding: 2rem;
    @media screen and (max-width: $breakpoint-3-1) {
      padding: 3rem 1rem;
    }
    @media screen and (max-width: $breakpoint-2-1) {
      padding: 3rem 0.5rem;
    }
    display: flex;
    flex-direction: column;
    align-items: center;

    & .cvLink {
      margin-top: 2.5rem;
      color: $main-color;
      font-weight: 700;
      text-decoration: underline;
      text-decoration-color: $accent-color;
      text-decoration-thickness: 3px;
      text-underline-offset: 4px;
    }
    & .contactButtons {
      display: flex;
      justify-content: center;
      width: 100%;
      margin-top: 2rem;
      gap: 4rem;
      & a {
        padding: 1.5rem;
        background: linear-gradient(135deg, #ff9c41 0%, #f27c0f 100%);
        box-shadow: 0px 0px 3rem rgba(233, 111, 0, 0.6);
        border-radius: 25%;
        & img {
          width: 3rem;
          height: 3rem;
        }
      }
    }
  }
</style>
