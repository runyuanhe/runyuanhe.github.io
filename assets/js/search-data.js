// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Papers on coding agents, machine learning systems, and databases. An asterisk indicates equal contribution.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "news-frontiersmith-was-selected-for-a-spotlight-at-neurips-2026",
          title: 'FrontierSmith was selected for a spotlight at NeurIPS 2026.',
          description: "",
          section: "News",},{id: "news-morrila-our-work-on-optimizing-hybrid-query-plans-was-accepted-to-sigmod-2027",
          title: 'Morrila, our work on optimizing hybrid query plans, was accepted to SIGMOD 2027....',
          description: "",
          section: "News",},{id: "news-we-introduced-frontiercs-2-on-the-berkeley-ai-research-blog",
          title: 'We introduced FrontierCS 2 on the Berkeley AI Research blog.',
          description: "",
          section: "News",},{id: "news-codepth-was-accepted-to-iclr-2027",
          title: 'CoDepth was accepted to ICLR 2027.',
          description: "",
          section: "News",},{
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
