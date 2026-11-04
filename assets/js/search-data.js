// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-presentations",
          title: "Presentations",
          description: "Talks and posters from conferences, seminars, and workshops.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/presentations/";
          },
        },{id: "news-our-r-package-fastei-is-now-available-in-cran",
          title: 'Our R package fastei is now available in CRAN',
          description: "",
          section: "News",},{id: "news-i-will-be-starting-my-phd-at-inria-montpellier",
          title: 'I will be starting my PhD at INRIA Montpellier!',
          description: "",
          section: "News",},{id: "news-we-wrote-a-report-on-the-last-chilean-presidential-elections",
          title: 'We wrote a report on the last Chilean presidential elections',
          description: "",
          section: "News",},{id: "news-work-from-my-msc-thesis-at-ucl-has-been-published-at-plos-computational-biology-this-is-my-first-published-paper",
          title: 'Work from my MSc thesis at UCL has been published at PLOS Computational...',
          description: "",
          section: "News",},{id: "news-we-gave-a-tutorial-on-deep-species-distribution-models-with-diego-at-the-ai-for-ecologists-training-course-from-frb-cesab",
          title: 'We gave a tutorial on Deep Species Distribution Models with Diego at the...',
          description: "",
          section: "News",},{id: "news-our-work-an-accurate-fast-and-scalable-ecological-inference-algorithm-for-the-r-times-c-case-is-now-published-in-statistcs-and-comptuing-this-was-based-on-my-master-thesis-at-universidad-de-chile",
          title: 'Our work “An accurate, fast, and scalable ecological inference algorithm for the $R\times...',
          description: "",
          section: "News",},{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/pabloubilla", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/pablo-ubilla-pavez", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=W5eMGK4AAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
