/* VΞRN — Library catalog (/library/).
 *
 * ─────────────────────────────────────────────────────────────────────────
 *  THE ONLY MANUAL STEP WHEN ADDING A RESOURCE
 * ─────────────────────────────────────────────────────────────────────────
 *  Drop data/library/<id>.json, then add its id to the list below.
 *
 *  This list holds IDS ONLY — never documentation, never resource content.
 *  data/library/<id>.json remains the single source of truth: every value
 *  displayed, searched, filtered or sorted here is read from that file at
 *  runtime. There is no generated index and no duplicated metadata.
 *
 *  It is NOT used for routing. /library/<id>/ works purely because
 *  data/library/<id>.json exists — see library-builder.js. An id missing
 *  from this list simply does not appear in the catalog.
 * ─────────────────────────────────────────────────────────────────────────
 */

var LIBRARY_RESOURCES = [
  "fedora",
  "debian",
  "ubuntu",
  "arch-linux",
  "linux-mint",
  "opensuse-tumbleweed",
  "opensuse-leap",
  "endeavouros",
  "manjaro",
  "nixos",
  "gentoo",
  "void-linux",
  "alpine-linux",
  "slackware",
  "mx-linux",
  "elementary-os",
  "zorin-os",
  "pop-os",
  "kde-neon",
  "pclinuxos",
  "antix",
  "puppy-linux",
  "tiny-core-linux",
  "lubuntu",
  "kubuntu",
  "ubuntu-mate",
  "xubuntu",
  "nobara-linux",
  "bazzite",
  "vanilla-os",
  "universal-blue",
  "almalinux",
  "rocky-linux",
  "clear-linux",
  "tuxedo-os",
  "linux-from-scratch",
  "tails",
  "qubes-os",
  "whonix",
  "kali-linux",
  "parrot-os",
  "linux-kodachi",
  "tsurugi-linux",
  "kicksecure",
  "pureos",
  "secureblue",
  "network-security-toolkit",
  "pentoo",
  "caine",
  "blackarch",
  "security-onion",
  "remnux",
  "ipfire",
  "opnsense",
  "pfsense",
  "devuan",
  "mageia",
  "openwrt",
  "feren-os",
  "pikaos",
  "rhino-linux",
  "solus",
  "freebsd",
  "openbsd",
  "netbsd",
  "dragonfly-bsd",
  "hardenedbsd",
  "ghostbsd",
  "illumos",
  "openindiana",
  "omnios",
  "smartos",
  "android-aosp",
  "grapheneos",
  "calyxos",
  "lineageos",
  "e-os",
  "iodeos",
  "postmarketos",
  "mobian",
  "ubuntu-touch",
  "sailfish-os",
  "plasma-mobile",
  "windows",
  "macos",
  "chromeos",
  "proxmox-ve",
  "truenas",
  "openmediavault",
  "vyos",
  "raspberry-pi-os",
  "dietpi",
  "freedos",
  "haiku",
  "reactos",
  "serenityos",
  "redox-os",
  "templeos",
  "hurd",
  "kolibrios",
  "ios",
  "ipados",
  "aros",
  "plan9",
  "9front",
  "helenos",
  "genode",
  "rhel",
  "cachyos",
  "nitrux",
  "mozilla-firefox",
  "google-chrome",
  "microsoft-edge",
  "opera-browser",
  "vivaldi-browser",
  "brave-browser",
  "safari-browser",
  "chromium-browser",
  "tor-browser",
  "gnome-web",
  "falkon",
  "floorp",
  "zen-browser",
  "waterfox",
  "pale-moon",
  "librewolf",
  "ungoogled-chromium",
  "mullvad-browser",
  "duckduckgo-browser",
  "firefox-focus",
  "orion-browser",
  "google-search",
  "bing",
  "yahoo-search",
  "yandex",
  "baidu",
  "duckduckgo-search",
  "brave-search",
  "startpage",
  "qwant",
  "mojeek",
  "kagi",
  "ecosia",
  "swisscows",
  "metager",
  "searxng",
  "ublock-origin",
  "ublock-origin-lite",
  "privacy-badger",
  "clearurls",
  "decentraleyes",
  "noscript",
  "consent-o-matic",
  "dark-reader",
  "bitwarden-browser-extension",
  "keepassxc-browser",
  "singlefile",
  "violentmonkey",
  "tampermonkey",
  "sponsorblock",
  "firefox-multi-account-containers",
  "gecko",
  "v8",
  "spidermonkey",
  "javascriptcore",
  "cef",
  "electron",
  "webview2",
  "qt-webengine",
  "playwright",
  "web-platform-tests",
  "google-public-dns",
  "cloudflare-1-1-1-1",
  "quad9",
  "opendns",
  "nextdns",
  "adguard-dns",
  "control-d",
  "mullvad-dns",
  "unbound",
  "bind-9",
  "technitium-dns-server",
  "pi-hole",
  "eff-cover-your-tracks",
  "privacytests",
  "mozilla-observatory",
  "ssl-labs-server-test",
  "securityheaders",
  "owasp-zap",
  "http-toolkit",
  "mitmproxy",
  "fiddler",
  "wireshark",
  "lets-encrypt",
  "certbot",
  "internet-archive",
  "wayback-machine",
  "common-crawl",
  "arquivo-pt",
  "memento-web",
  "httrack",
  "gnu-wget",
  "curl",
  "archivebox",
  "thunderbird",
  "betterbird",
  "proton-mail",
  "tuta-mail",
  "fastmail",
  "mailbox-org",
  "http",
  "tls",
  "dns",
  "git",
  "openssh",
  "python",
  "bash",
  "tcp-ip",
  "dhcp",
  "apparmor",
  "apt",
  "bhyve",
  "btrfs",
  "busybox",
  "calamares",
  "cockpit",
  "debian-installer",
  "dnf",
  "dpkg",
  "dracut",
  "elogind",
  "firewalld",
  "flatpak",
  "gcc",
  "glibc",
  "gnome",
  "grub",
  "kde-plasma",
  "kvm",
  "kwin",
  "lightdm",
  "linux-kernel",
  "mate-desktop",
  "mesa",
  "musl",
  "nginx",
  "openrc",
  "pacman",
  "pipewire",
  "podman",
  "rpm",
  "rpm-ostree",
  "runit",
  "sddm",
  "selinux",
  "snapd",
  "systemd",
  "systemd-boot",
  "sysvinit",
  "tor-daemon",
  "wayland",
  "x-org",
  "xfce",
  "opentofu",
  "kubernetes",
  "ansible",
  "prometheus",
  "zfs",
  "zypper",
  "rust",
  "c",
  "cpp",
  "csharp",
  "java",
  "kotlin",
  "go",
  "ruby",
  "php",
  "swift",
  "dart",
  "typescript",
  "javascript",
  "lua",
  "zig",
  "elixir",
  "objective-c",
  "scala",
  "clojure",
  "fsharp",
  "ocaml",
  "haskell",
  "erlang",
  "julia",
  "r",
  "matlab",
  "fortran",
  "cobol",
  "ada",
  "assembly-language",
  "webassembly",
  "solidity",
  "v",
  "odin",
  "nim",
  "crystal",
  "gleam",
  "mojo",
  "perl",
  "powershell",
  "fish",
  "sql",
  "html",
  "css",
  "groovy",
  "d",
  "racket",
  "zsh",
  "tcl",
  "awk",
  "vyper",
  "nushell",
  "visual-studio-code",
  "vscodium",
  "zed",
  "sublime-text",
  "neovim",
  "vim",
  "emacs",
  "gnu-nano",
  "helix",
  "kate",
  "geany",
  "notepad-plus-plus",
  "pulsar",
  "lite-xl",
  "lapce",
  "textmate",
  "nova",
  "micro",
  "bbedit",
  "kakoune",
  "visual-studio",
  "intellij-idea",
  "pycharm",
  "webstorm",
  "phpstorm",
  "clion",
  "goland",
  "rustrover",
  "rider",
  "rubymine",
  "datagrip",
  "android-studio",
  "qt-creator",
  "eclipse",
  "apache-netbeans",
  "xcode",
  "arduino-ide",
  "code-blocks",
  "dev-cpp",
  "spyder",
  "rstudio",
  "kdevelop",
  "codelite",
  "bluej",
  "thonny",
  "positron",
  "jetbrains-fleet",
  "github",
  "gitlab",
  "codeberg",
  "gitea",
  "forgejo",
  "sourcehut",
  "bitbucket",
  "azure-devops",
  "aws-codecommit",
  "gerrit",
  "rhodecode",
  "gogs",
  "pagure",
  "jujutsu",
  "mercurial",
  "fossil",
  "subversion",
  "perforce-helix-core",
  "sapling",
  "git-lfs",
  "git-annex",
  "dvc",
  "pijul",
  "unity-version-control",
  "gitkraken",
  "fork",
  "sourcetree",
  "github-desktop",
  "git-cola",
  "lazygit",
  "gitui",
  "tower-git-client",
  "smartgit",
  "sublime-merge",
  "gitbutler",
  "magit",
  "tig",
  "clang-llvm",
  "msvc",
  "intel-oneapi",
  "rust-toolchain",
  "go-toolchain",
  "openjdk",
  "graalvm",
  "eclipse-temurin",
  "dotnet-sdk",
  "nodejs",
  "deno",
  "bun",
  "cpython",
  "pypy",
  "luajit",
  "php-runtime",
  "ruby-mri",
  "jruby",
  "wasmtime",
  "wasmer",
  "wasmedge",
  "emscripten",
  "quickjs",
  "hermes",
  "cmake",
  "meson",
  "ninja",
  "gnu-make",
  "bazel",
  "buck2",
  "gradle",
  "maven",
  "ant",
  "msbuild",
  "cargo",
  "npm",
  "pnpm",
  "yarn",
  "pip",
  "uv",
  "poetry",
  "pdm",
  "conda",
  "pixi",
  "composer",
  "bundler",
  "nuget",
  "vcpkg",
  "conan",
  "spack",
  "nix",
  "guix",
  "homebrew",
  "chocolatey",
  "scoop",
  "winget",
  "gnu-autotools",
  "cpan",
  "cabal",
  "hex",
  "swiftpm",
  "gdb",
  "lldb",
  "valgrind",
  "address-sanitizer",
  "undefined-behavior-sanitizer",
  "thread-sanitizer",
  "renderdoc",
  "tracy",
  "perf",
  "visual-studio-debugger",
  "windbg",
  "strace",
  "ltrace",
  "rr",
  "heaptrack",
  "instruments",
  "intel-vtune",
  "clang-tidy",
  "cppcheck",
  "sonarqube",
  "semgrep",
  "ruff",
  "pylint",
  "eslint",
  "biome",
  "prettier",
  "clippy",
  "shellcheck",
  "hadolint",
  "delve",
  "black",
  "mypy",
  "rubocop",
  "bpftrace",
  "pytest",
  "unittest",
  "catch2",
  "googletest",
  "doctest",
  "criterion",
  "cargo-nextest",
  "jest",
  "vitest",
  "mocha",
  "cypress",
  "selenium",
  "puppeteer",
  "robot-framework",
  "junit",
  "testng",
  "nunit",
  "xunit-net",
  "phpunit",
  "rspec",
  "hypothesis",
  "quickcheck",
  "fast-check",
  "aflplusplus",
  "libfuzzer",
  "oss-fuzz",
  "k6",
  "jmeter",
  "locust",
  "cucumber",
  "testify",
  "gatling",
  "testcontainers",
  "postman",
  "insomnia",
  "bruno",
  "hoppscotch",
  "httpie",
  "swagger-ui",
  "swagger-editor",
  "stoplight",
  "scalar",
  "apidog",
  "graphiql",
  "grpcurl",
  "dbeaver",
  "beekeeper-studio",
  "tableplus",
  "pgadmin",
  "grpcui",
  "db-browser-for-sqlite",
  "heidisql",
  "adminer",
  "stack-overflow",
  "stack-exchange",
  "mdn-web-docs",
  "devdocs",
  "dash",
  "zeal",
  "arch-wiki",
  "linux-man-pages",
  "cppreference",
  "rust-documentation",
  "python-documentation",
  "microsoft-learn",
  "oracle-java-documentation",
  "go-documentation",
  "read-the-docs",
  "gitbook",
  "docusaurus",
  "mkdocs",
  "sphinx",
  "vitepress",
  "vuepress",
  "astro-starlight",
  "docs-rs",
  "pkg-go-dev",
  "doxygen",
  "mdbook",
  "typedoc",
  "jira",
  "linear",
  "github-issues",
  "gitlab-issues",
  "youtrack",
  "plane",
  "openproject",
  "taiga",
  "redmine",
  "phabricator",
  "phorge",
  "trello",
  "asana",
  "clickup",
  "notion",
  "obsidian",
  "mattermost",
  "zulip",
  "slack",
  "discord",
  "element",
  "bugzilla",
  "mantisbt",
  "github-actions",
  "gitlab-ci-cd",
  "forgejo-actions",
  "jenkins",
  "woodpecker-ci",
  "buildkite",
  "circleci",
  "travis-ci",
  "drone-ci",
  "teamcity",
  "azure-pipelines",
  "dagger",
  "earthly",
  "act",
  "pre-commit",
  "renovate",
  "dependabot",
  "changesets",
  "release-please",
  "semantic-release",
  "tekton",
  "argo-cd",
  "flux",
  "concourse",
  "stackblitz",
  "codesandbox",
  "replit",
  "github-codespaces",
  "gitpod",
  "jetbrains-space",
  "compiler-explorer",
  "rust-playground",
  "go-playground",
  "pythonanywhere",
  "jsfiddle",
  "codepen",
  "jsbin",
  "exercism",
  "leetcode",
  "codewars",
  "hackerrank",
  "project-euler",
  "freecodecamp",
  "the-odin-project",
  "coder",
  "code-server",
  "eclipse-che",
  "codeforces",
  "advent-of-code",
  "react",
  "vue",
  "angular",
  "svelte",
  "solidjs",
  "preact",
  "lit",
  "alpinejs",
  "qwik",
  "htmx",
  "marko",
  "mithril",
  "ember",
  "backbone",
  "stencil",
  "fast",
  "material-ui",
  "chakra-ui",
  "mantine",
  "radix-ui",
  "shadcn-ui",
  "ant-design",
  "bootstrap",
  "bulma",
  "daisyui",
  "vuetify",
  "quasar",
  "primevue",
  "headless-ui",
  "nextjs",
  "nuxt",
  "sveltekit",
  "astro",
  "react-router",
  "tanstack-start",
  "analog",
  "redwoodjs",
  "solidstart",
  "fresh",
  "qwik-city",
  "gatsby",
  "eleventy",
  "hugo",
  "jekyll",
  "express",
  "fastify",
  "nestjs",
  "hono",
  "koa",
  "fastapi",
  "django",
  "flask",
  "laravel",
  "symfony",
  "ruby-on-rails",
  "phoenix",
  "aspnet-core",
  "spring-boot",
  "gin",
  "echo-framework",
  "actix-web",
  "axum",
  "wordpress",
  "drupal",
  "joomla",
  "ghost",
  "strapi",
  "directus",
  "payload",
  "sanity",
  "contentful",
  "storyblok",
  "tinacms",
  "decap-cms",
  "keystone",
  "webflow",
  "framer",
  "wix",
  "squarespace",
  "grav",
  "publii",
  "blink",
  "webkit",
  "servo",
  "libweb",
  "cloudflare-workers",
  "ladybird",
  "netsurf",
  "qutebrowser",
  "firefox-devtools",
  "chrome-devtools",
  "safari-web-inspector",
  "react-devtools",
  "vue-devtools",
  "redux-devtools",
  "svelte-devtools",
  "webpagetest",
  "requestly",
  "proxyman",
  "charles-proxy",
  "browserstack",
  "lambdatest",
  "axe-devtools",
  "axe-core",
  "wave",
  "accessibility-insights",
  "lighthouse",
  "pa11y",
  "eslint-plugin-jsx-a11y",
  "ibm-equal-access",
  "arc-toolkit",
  "andi",
  "tota11y",
  "nvda",
  "orca",
  "voiceover",
  "talkback",
  "figma",
  "penpot",
  "sketch",
  "lunacy",
  "adobe-xd",
  "plasmic",
  "builder-io",
  "storybook",
  "chromatic",
  "zeroheight",
  "uxpin",
  "axure-rp",
  "excalidraw",
  "diagrams-net",
  "caniuse",
  "whatwg",
  "w3c",
  "web-dev",
  "chrome-for-developers",
  "webhint",
  "http-archive",
  "state-of-js",
  "state-of-css",
  "open-web-docs",
  "vite",
  "webpack",
  "rollup",
  "esbuild",
  "parcel",
  "turbopack",
  "rspack",
  "farm",
  "swc",
  "babel",
  "lightningcss",
  "postcss",
  "tailwindcss",
  "unocss",
  "sass",
  "less",
  "stylus",
  "css-modules",
  "linaria",
  "vanilla-extract",
  "webdriverio",
  "testing-library",
  "testcafe",
  "percy",
  "storybook-test-runner",
  "cloudflare-pages",
  "vercel",
  "netlify",
  "github-pages",
  "gitlab-pages",
  "firebase-hosting",
  "aws-amplify",
  "render",
  "railway",
  "flyio",
  "deno-deploy",
  "digitalocean-app-platform",
  "azure-static-web-apps",
  "surge",
  "coolify",
  "dokku",
  "caprover",
  "caddy",
  "traefik",
  "stylus-extension",
  "redirector",
  "libredirect",
  "wxt",
  "plasmo",
  "web-ext",
  "speedcurve",
  "calibre",
  "debugbear",
  "sentry",
  "glitchtip",
  "opentelemetry",
  "grafana-faro",
  "highlight-io",
  "umami",
  "plausible",
  "matomo",
  "posthog",
  "ackee",
  "goatcounter",
  "postgresql",
  "mysql",
  "mariadb",
  "sqlite",
  "duckdb",
  "cockroachdb",
  "tidb",
  "mongodb",
  "couchdb",
  "redis",
  "valkey",
  "keydb",
  "dragonfly-db",
  "foundationdb",
  "neo4j",
  "arangodb",
  "surrealdb",
  "influxdb",
  "timescaledb",
  "questdb",
  "clickhouse",
  "apache-cassandra",
  "scylladb",
  "ferretdb",
  "apache-druid",
  "apache-pinot",
  "dbgate",
  "mysql-workbench",
  "mongodb-compass",
  "redisinsight",
  "another-redis-desktop-manager",
  "studio-3t",
  "sqlpro-studio",
  "sqlitestudio",
  "cloudbeaver",
  "bytebase",
  "schemaspy",
  "dbvisualizer",
  "pgcli",
  "mycli",
  "usql",
  "prisma",
  "drizzle-orm",
  "typeorm",
  "sequelize",
  "mikroorm",
  "kysely",
  "knex",
  "sqlalchemy",
  "entity-framework-core",
  "hibernate",
  "jooq",
  "diesel",
  "seaorm",
  "sqlx",
  "alembic",
  "flyway",
  "liquibase",
  "atlas",
  "goose",
  "dbmate",
  "apache-airflow",
  "dagster",
  "prefect",
  "kestra",
  "flyte",
  "argo-workflows",
  "temporal",
  "mage",
  "luigi",
  "apache-nifi",
  "airbyte",
  "meltano",
  "singer",
  "dlt",
  "fivetran",
  "pentaho-data-integration",
  "apache-hop",
  "dbt",
  "sqlmesh",
  "apache-spark",
  "apache-flink",
  "apache-beam",
  "apache-hadoop",
  "trino",
  "presto",
  "polars",
  "pandas",
  "dask",
  "ray",
  "modin",
  "daft",
  "apache-datafusion",
  "velox",
  "apache-arrow",
  "ibis",
  "jupyterlab",
  "jupyter-notebook",
  "jupyterhub",
  "jupyterlite",
  "google-colab",
  "kaggle",
  "deepnote",
  "hex-analytics",
  "observable",
  "marimo",
  "apache-zeppelin",
  "quarto",
  "r-markdown",
  "pluto-jl",
  "metabase",
  "apache-superset",
  "redash",
  "grafana",
  "power-bi",
  "tableau",
  "looker",
  "looker-studio",
  "qlik-sense",
  "evidence",
  "lightdash",
  "preset",
  "apache-echarts",
  "vega",
  "vega-lite",
  "observable-plot",
  "plotly",
  "bokeh",
  "altair",
  "datawrapper",
  "flourish",
  "rill-data",
  "pytorch",
  "tensorflow",
  "jax",
  "scikit-learn",
  "keras",
  "xgboost",
  "lightgbm",
  "catboost",
  "transformers",
  "flax",
  "mlx",
  "tinygrad",
  "burn",
  "candle",
  "onnx-runtime",
  "openvino",
  "apache-tvm",
  "core-ml",
  "tensorrt",
  "rapids",
  "cuml",
  "fastai",
  "pytorch-lightning",
  "accelerate",
  "langchain",
  "langgraph",
  "llamaindex",
  "haystack",
  "dspy",
  "semantic-kernel",
  "autogen",
  "crewai",
  "pydantic-ai",
  "smolagents",
  "guidance",
  "outlines",
  "instructor",
  "litellm",
  "model-context-protocol",
  "dify",
  "flowise",
  "langflow",
  "ragflow",
  "kotaemon",
  "llama-cpp",
  "ollama",
  "lm-studio",
  "jan",
  "gpt4all",
  "localai",
  "llamafile",
  "koboldcpp",
  "mlc-llm",
  "exllamav2",
  "mistral-rs",
  "llama-box",
  "tabbyapi",
  "aphrodite-engine",
  "powerinfer",
  "open-webui",
  "anythingllm",
  "librechat",
  "lobechat",
  "vllm",
  "sglang",
  "tgi",
  "triton-inference-server",
  "tensorrt-llm",
  "ray-serve",
  "kserve",
  "bentoml",
  "mlserver",
  "torchserve",
  "openllm",
  "nvidia-dynamo",
  "llm-d",
  "baseten",
  "modal",
  "runpod",
  "inferless",
  "qdrant",
  "milvus",
  "weaviate",
  "chroma",
  "lancedb",
  "faiss",
  "hnswlib",
  "pgvector",
  "elasticsearch",
  "opensearch",
  "vespa",
  "typesense",
  "meilisearch",
  "pinecone",
  "zilliz-cloud",
  "sentence-transformers",
  "fastembed",
  "tei",
  "flagembedding",
  "huggingface-hub",
  "modelscope",
  "huggingface-datasets",
  "civitai",
  "nvidia-ngc",
  "tensorflow-hub",
  "pytorch-hub",
  "openml",
  "papers-with-code",
  "zenodo",
  "roboflow-universe",
  "fiftyone",
  "mlflow",
  "wandb",
  "aim",
  "clearml",
  "lakefs",
  "neptune",
  "comet",
  "zenml",
  "kubeflow",
  "metaflow",
  "evidently",
  "whylabs",
  "arize-phoenix",
  "langfuse",
  "langsmith",
  "helicone",
  "promptfoo",
  "deepeval",
  "ragas",
  "inspect-ai",
  "openllmetry",
  "trulens",
  "great-expectations",
  "soda-core",
  "pandera",
  "deequ",
  "openmetadata",
  "datahub",
  "amundsen",
  "apache-atlas",
  "marquez",
  "openlineage",
  "datafold",
  "elementary",
  "kafka",
  "redpanda",
  "apache-pulsar",
  "nats",
  "rabbitmq",
  "rocketmq",
  "activemq",
  "zeromq",
  "benthos",
  "fluvio",
  "materialize",
  "risingwave",
  "arroyo",
  "gimp",
  "krita",
  "adobe-photoshop",
  "affinity",
  "photopea",
  "procreate",
  "darktable",
  "rawtherapee",
  "adobe-lightroom",
  "capture-one",
  "digikam",
  "photoprism",
  "immich",
  "imagemagick",
  "graphicsmagick",
  "gmic",
  "exiftool",
  "flameshot",
  "sharex",
  "ksnip",
  "xnview-mp",
  "hugin",
  "luminance-hdr",
  "mypaint",
  "inkscape",
  "scribus",
  "adobe-indesign",
  "adobe-illustrator",
  "coreldraw",
  "canva",
  "typst",
  "sile",
  "pandoc",
  "fontforge",
  "fontconfig",
  "birdfont",
  "glyphs",
  "fontbase",
  "displaycal",
  "argyll-cms",
  "littlecms",
  "coolors",
  "adobe-color",
  "kdenlive",
  "shotcut",
  "davinci-resolve",
  "natron",
  "olive",
  "handbrake",
  "ffmpeg",
  "openshot",
  "pitivi",
  "avidemux",
  "lossless-cut",
  "mkvtoolnix",
  "mpv",
  "adobe-premiere-pro",
  "final-cut-pro",
  "adobe-after-effects",
  "nuke",
  "blackmagic-fusion",
  "aegisub",
  "subtitle-edit",
  "mediainfo",
  "mlt-framework",
  "avid-media-composer",
  "audacity",
  "ardour",
  "reaper",
  "lmms",
  "qtractor",
  "carla",
  "zrythm",
  "musescore",
  "hydrogen",
  "sonic-visualiser",
  "ableton-live",
  "fl-studio",
  "logic-pro",
  "pro-tools",
  "studio-one",
  "bitwig-studio",
  "mixxx",
  "supercollider",
  "pure-data",
  "vcv-rack",
  "musicbrainz-picard",
  "sox",
  "calf-studio-gear",
  "jack-audio",
  "blender",
  "houdini",
  "autodesk-maya",
  "autodesk-3ds-max",
  "cinema-4d",
  "zbrush",
  "substance-3d-painter",
  "substance-3d-designer",
  "wings3d",
  "meshlab",
  "luxcorerender",
  "pov-ray",
  "mitsuba",
  "threejs",
  "babylon-js",
  "cascadeur",
  "material-maker",
  "armorpaint",
  "spline",
  "autodesk-motionbuilder",
  "opentoonz",
  "synfig",
  "pencil2d",
  "libresprite",
  "piskel",
  "aseprite",
  "pixelorama",
  "tiled",
  "spine",
  "wick-editor",
  "motion-canvas",
  "manim",
  "gifski",
  "glaxnimate",
  "rive",
  "lottie-web",
  "toon-boom-harmony",
  "adobe-animate",
  "tvpaint",
  "obs-studio",
  "streamlabs-desktop",
  "xsplit-broadcaster",
  "vmix",
  "wirecast",
  "camtasia",
  "simplescreenrecorder",
  "peek",
  "screentogif",
  "ndi-tools",
  "casparcg",
  "mediamtx",
  "owncast",
  "vlc",
  "peertube",
  "poly-haven",
  "ambientcg",
  "opengameart",
  "kenney",
  "google-fonts",
  "adobe-fonts",
  "font-squirrel",
  "fontshare",
  "freesound",
  "bbc-sound-effects",
  "free-music-archive",
  "incompetech",
  "unsplash",
  "pexels",
  "pixabay",
  "openverse",
  "wikimedia-commons",
  "sketchfab",
  "blenderkit",
  "textures-com",
  "lucide",
  "font-awesome",
  "adobe-bridge",
  "resourcespace",
  "pimcore",
  "nuxeo",
  "bynder",
  "openasset",
  "eagle",
  "tagspaces",
  "opentimelineio",
  "freecad",
  "openscad",
  "solvespace",
  "brlcad",
  "librecad",
  "qcad",
  "opencascade",
  "onshape",
  "autodesk-fusion",
  "solidworks",
  "autodesk-inventor",
  "catia",
  "siemens-nx",
  "ptc-creo",
  "rhino-3d",
  "autocad",
  "bonsai",
  "autodesk-revit",
  "archicad",
  "allplan",
  "tekla-structures",
  "ifcopenshell",
  "prusaslicer",
  "orcaslicer",
  "ultimaker-cura",
  "bambu-studio",
  "superslicer",
  "octoprint",
  "klipper",
  "marlin",
  "camotics",
  "kicad",
  "librepcb",
  "easyeda",
  "autodesk-eagle",
  "altium-designer",
  "orcad",
  "cadence-allegro",
  "siemens-pads",
  "geda",
  "lepton-eda",
  "horizon-eda",
  "fritzing",
  "ngspice",
  "ltspice",
  "qucs-s",
  "xyce",
  "qucs",
  "circuitjs",
  "platformio",
  "arduino-cli",
  "esp-idf",
  "stm32cubeide",
  "zephyr",
  "mbed-os",
  "freertos",
  "riot-os",
  "micropython",
  "circuitpython",
  "openocd",
  "renode",
  "qemu",
  "segger-embedded-studio",
  "segger-jlink",
  "verilog",
  "systemverilog",
  "vhdl",
  "yosys",
  "nextpnr",
  "verilator",
  "iverilog",
  "ghdl",
  "symbiyosys",
  "openlane",
  "openroad",
  "amd-vivado",
  "intel-quartus-prime",
  "lattice-radiant",
  "gmsh",
  "salome",
  "paraview",
  "visit",
  "vtk",
  "calculix",
  "code-aster",
  "elmer-fem",
  "fenics",
  "moose",
  "opensees",
  "febio",
  "abaqus",
  "ansys-mechanical",
  "comsol-multiphysics",
  "msc-nastran",
  "openems",
  "meep",
  "getdp",
  "k-wave",
  "openfoam",
  "su2",
  "code-saturne",
  "simscale",
  "ansys-fluent",
  "star-ccm-plus",
  "octave",
  "scilab",
  "simulink",
  "mathematica",
  "numpy",
  "scipy",
  "petsc",
  "trilinos",
  "suitesparse",
  "sundials",
  "ros-2",
  "gazebo",
  "webots",
  "coppeliasim",
  "mujoco",
  "nvidia-isaac-sim",
  "moveit",
  "orocos",
  "openplc",
  "codesys",
  "twincat",
  "openmodelica",
  "qgis",
  "grass-gis",
  "gvsig",
  "saga-gis",
  "arcgis-pro",
  "global-mapper",
  "mapinfo-pro",
  "postgis",
  "spatialite",
  "gdal",
  "proj",
  "geos",
  "geoserver",
  "mapserver",
  "geotools",
  "fiona",
  "pyogrio",
  "shapely",
  "rasterio",
  "geopandas",
  "maplibre-gl-js",
  "leaflet",
  "openlayers",
  "cesiumjs",
  "deck-gl",
  "mapbox",
  "mapbox-gl-js",
  "maptiler",
  "kepler-gl",
  "pmtiles",
  "martin",
  "tegola",
  "esa-snap",
  "orfeo-toolbox",
  "cloudcompare",
  "pdal",
  "opendronemap",
  "webodm",
  "micmac",
  "agisoft-metashape",
  "pix4d",
  "copernicus-data-space",
  "nasa-earthdata",
  "epsg-registry",
  "openstreetmap",
  "geojson",
  "geopackage",
  "shapefile",
  "flatgeobuf",
  "geotiff",
  "cloud-optimized-geotiff",
  "kml",
  "gml",
  "las-laz",
  "ogc-simple-features",
  "step",
  "iges",
  "stl",
  "3mf",
  "ifc",
  "dxf",
  "dwg",
  "gerber",
  "ipc-pcb-standards",
  "spice",
  "g-code",
  "modelica",
  "fmi",
  "microsoft-sql-server",
  "azure-sql-database",
  "sql-server-management-studio",
  "sql-server-integration-services",
  "oracle-database",
  "oracle-sql-developer",
  "oracle-goldengate",
  "oracle-enterprise-manager",
  "ibm-db2",
  "debezium",
  "gh-ost",
  "percona-toolkit",
  "percona-xtrabackup",
  "pgbouncer",
  "pgbackrest",
  "patroni",
  "proxysql",
  "redgate-sql-toolbelt",
  "odbc",
  "jdbc",
  "libpq",
  "pyodbc",
  "opc-ua",
  "modbus",
  "profinet",
  "ethercat",
  "canopen",
  "mqtt",
  "sparkplug",
  "mtconnect",
  "open62541",
  "node-opcua",
  "soem",
  "ignition",
  "aveva-system-platform",
  "siemens-wincc",
  "factorytalk-view",
  "fuxa",
  "scada-lts",
  "openscada",
  "beremiz",
  "rockwell-studio-5000",
  "siemens-tia-portal",
  "siemens-pcs-7",
  "emerson-deltav",
  "honeywell-experion",
  "aveva-pi-system",
  "openhistorian",
  "node-red",
  "nvidia-omniverse",
  "anylogic",
  "claroty",
  "dragos-platform",
  "nozomi-networks",
  "grassmarlin",
  "malcolm",
  "open-pdks",
  "skywater-pdk",
  "gf180mcu-pdk",
  "ihp-open-pdk",
  "tiny-tapeout",
  "cadence-virtuoso",
  "synopsys-vcs",
  "synopsys-design-compiler",
  "cadence-genus",
  "cadence-innovus",
  "siemens-calibre",
  "siemens-questa",
  "klayout",
  "magic-vlsi",
  "xschem",
  "netgen",
  "opensta",
  "cocotb",
  "chisel",
  "spinalhdl",
  "amaranth-hdl",
  "circt",
  "verible",
  "uvm",
  "upf",
  "matpower",
  "pandapower",
  "pypsa",
  "powermodels-jl",
  "opendss",
  "gridlab-d",
  "siemens-pss-e",
  "powerworld-simulator",
  "digsilent-powerfactory",
  "iec-61850",
  "entso-e-transparency-platform",
  "eia-opendata",
  "nrel-sam",
  "pysam",
  "pvwatts",
  "homer-pro",
  "pvsyst",
  "pybamm",
  "battery-archive",
  "energyplus",
  "openstudio",
  "modelica-buildings",
  "trnsys",
  "openems-energy-management",
  "emoncms",
  "leapfrog-geo",
  "gempy",
  "petrel",
  "gplates",
  "gmt",
  "obspy",
  "earthscope",
  "deswik",
  "surpac",
  "micromine",
  "minesight",
  "seg-y",
  "well-log-las",
  "netcdf",
  "hdf5",
  "zarr",
  "cf-conventions",
  "usgs-earth-explorer",
  "opentopography",
  "gebco",
  "modflow-6",
  "flopy",
  "feflow",
  "hec-ras",
  "hec-hms",
  "epa-swmm",
  "tuflow",
  "wrf-hydro",
  "usgs-water-data",
  "rtklib",
  "gnss-sdr",
  "csrs-ppp",
  "auspos",
  "opus",
  "itrf",
  "igs",
  "trimble-business-center",
  "leica-infinity",
  "autodesk-civil-3d",
  "cantera",
  "coolprop",
  "openmc",
  "materials-project",
  "crystallography-open-database",
  "nist-chemistry-webbook",
  "hydroshare",
  "pangaea",
  "plecs",
  "psim",
  "llama",
  "mistral-models",
  "qwen",
  "deepseek-models",
  "gemma",
  "phi-models",
  "olmo",
  "smollm",
  "whisper",
  "clip",
  "stable-diffusion",
  "mamba",
  "openai-agents-sdk",
  "google-adk",
  "agno",
  "letta",
  "mem0",
  "zep",
  "browser-use",
  "openhands",
  "swe-agent",
  "aider",
  "cline",
  "open-interpreter",
  "e2b",
  "daytona",
  "a2a-protocol",
  "agent-client-protocol",
  "agents-md",
  "agentops",
  "langwatch",
  "peft",
  "trl",
  "axolotl",
  "torchtune",
  "llama-factory",
  "deepspeed",
  "megatron-lm",
  "unsloth",
  "bitsandbytes",
  "flash-attention",
  "triton-lang",
  "openrlhf",
  "verl",
  "argilla",
  "distilabel",
  "optuna",
  "hydra",
  "nemo",
  "safetensors",
  "gguf",
  "onnx",
  "openvino-ir",
  "ggml",
  "flashinfer",
  "lmdeploy",
  "xinference",
  "onnxruntime-genai",
  "webllm",
  "apache-mxnet",
  "tensorrt-modelopt",
  "docling",
  "unstructured",
  "apache-tika",
  "markitdown",
  "chonkie",
  "graphrag",
  "lightrag",
  "txtai",
  "flashrank",
  "rerankers",
  "pgvectorscale",
  "sqlite-vec",
  "opencv",
  "torchvision",
  "detectron2",
  "ultralytics",
  "mmdetection",
  "mmpose",
  "segment-anything",
  "sam2",
  "timm",
  "diffusers",
  "comfyui",
  "invokeai",
  "automatic1111",
  "paddleocr",
  "tesseract",
  "llava",
  "faster-whisper",
  "whisper-cpp",
  "coqui-tts",
  "piper",
  "sherpa-onnx",
  "vosk",
  "torchaudio",
  "librosa",
  "essentia",
  "demucs",
  "pyannote-audio",
  "pyav",
  "pytorchvideo",
  "animatediff",
  "open-sora",
  "executorch",
  "litert",
  "mediapipe",
  "ncnn",
  "mnn",
  "cmsis-nn",
  "tflite-micro",
  "coremltools",
  "ai-edge-torch",
  "cuda",
  "rocm",
  "metal",
  "webgpu",
  "webnn",
  "nvidia-jetpack",
  "qualcomm-ai-hub-models",
  "lm-evaluation-harness",
  "helm",
  "opencompass",
  "lighteval",
  "swe-bench",
  "bigcode-evaluation-harness",
  "openai-evals",
  "opik",
  "garak",
  "giskard",
  "pyrit",
  "deepteam",
  "guardrails-ai",
  "nemo-guardrails",
  "llm-guard",
  "presidio",
  "modelscan",
  "skops",
  "opacus",
  "flower",
  "fate",
  "shap",
  "captum",
  "interpretml",
  "lime",
  "fairlearn",
  "aif360",
  "adversarial-robustness-toolbox",
  "textattack",
  "nist-ai-rmf",
  "iso-iec-42001",
  "iso-iec-23894",
  "owasp-llm-top-10",
  "mitre-atlas",
  "eu-ai-act",
  "laion",
  "librispeech",
  "common-voice",
  "coco",
  "imagenet",
  "dolma",
  "data-gov",
  "figshare",
  "osf",
  "arxiv",
  "openreview",
  "semantic-scholar",
  "model-cards",
  "datasheets-for-datasets",
  "gradio",
  "streamlit",
  "chainlit",
  "copilotkit",
  "assistant-ui",
  "llama-stack",
  "portkey-gateway",
  "xgrammar",
  "fastmcp",
  "biopython",
  "bioconductor",
  "galaxy",
  "nextflow",
  "snakemake",
  "nf-core",
  "common-workflow-language",
  "biotite",
  "pysam-bio",
  "scikit-bio",
  "scanpy",
  "seurat",
  "deseq2",
  "edger",
  "blast",
  "hmmer",
  "bwa",
  "bowtie2",
  "minimap2",
  "star",
  "hisat2",
  "samtools",
  "bcftools",
  "gatk",
  "freebayes",
  "spades",
  "megahit",
  "flye",
  "trinity",
  "stringtie",
  "alphafold",
  "openfold",
  "rosetta",
  "pymol",
  "rdkit",
  "openbabel",
  "iqtree",
  "mafft",
  "raxml-ng",
  "kraken2",
  "qiime2",
  "prokka",
  "ncbi",
  "genbank",
  "sra",
  "geo",
  "ena",
  "ensembl",
  "uniprot",
  "embl-ebi",
  "ucsc-genome-browser",
  "rcsb-pdb",
  "interpro",
  "gene-ontology",
  "expression-atlas",
  "arrayexpress",
  "gtex",
  "human-cell-atlas",
  "clinvar",
  "gnomad",
  "dbsnp",
  "openbis",
  "labkey-server",
  "elabftw",
  "scinote",
  "benchling",
  "rspace",
  "labarchives",
  "openspecimen",
  "senaite",
  "omero",
  "dicom",
  "orthanc",
  "dcm4che",
  "dcmtk",
  "ohif-viewer",
  "weasis",
  "3d-slicer",
  "mitk",
  "itk",
  "simpleitk",
  "monai",
  "totalsegmentator",
  "qupath",
  "openslide",
  "hl7-fhir",
  "hl7-v2",
  "hl7-cda",
  "snomed-ct",
  "loinc",
  "icd",
  "rxnorm",
  "openehr",
  "omop-cdm",
  "ihe-profiles",
  "hapi-fhir",
  "firely",
  "aidbox",
  "medplum",
  "snowstorm",
  "openmrs",
  "openemr",
  "gnu-health",
  "bahmni",
  "epi-info",
  "epimodel",
  "epiestim",
  "epinow2",
  "epi-r",
  "surveillance-r",
  "opensafely",
  "dhis2",
  "redcap",
  "who",
  "cdc",
  "ecdc",
  "oecd-health",
  "eurostat-health",
  "world-bank-health",
  "pubchem",
  "chembl",
  "drugbank",
  "bindingdb",
  "zinc",
  "chebi",
  "open-targets",
  "human-protein-atlas",
  "physionet",
  "dryad",
  "dataverse",
  "clinicaltrials-gov",
  "who-ictrp",
  "eu-ctis",
  "cochrane-library",
  "revman",
  "covidence",
  "rayyan",
  "robins-i",
  "prospero",
  "openclinica",
  "opensignals",
  "biosppy",
  "neurokit2",
  "mne-python",
  "eeglab",
  "fieldtrip",
  "opensim",
  "simvascular",
  "sofa",
  "openbci",
  "pylabrobot",
  "autoprotocol",
  "pyvisa",
  "qcodes",
  "bluesky",
  "micromanager",
  "openflexure",
  "openchrom",
  "openms",
  "proteowizard",
  "agilent-openlab",
  "imagej",
  "cellprofiler",
  "fasta",
  "fastq",
  "sam-bam-cram",
  "vcf-bcf",
  "gff-gtf",
  "bed",
  "pdb-mmcif",
  "mzml",
  "mzidentml",
  "mztab",
  "animl",
  "isa-tab",
  "nifti",
  "ome-tiff"
];

(function () {
  "use strict";

  // Site root, shared with the <base> element installed by the inline
  // bootstrap in <head>. Works at a domain root and under a project subpath
  // such as /VERN/ — nothing is hardcoded.
  /* ------------------------------------------------------- official categories
   * Broad functional classification, independent from the schema's technical
   * `type` field. Fixed list — exact spelling and casing — so the filter always
   * offers every official category even when a category currently holds no
   * resource. Each resource carries exactly one primary category in
   * data/library/<id>.json ("category").
   */
  var CATEGORIES = [
    "Operating System",
    "Application",
    "Browser",
    "Extension",
    "Website",
    "Web Service",
    "Web Tool",
    "Web Technology",
    "Standard",
    "Component"
  ];

  function siteBase() {
    var el = document.querySelector("base");
    if (el) return new URL(el.getAttribute("href"), location.href).pathname;
    return location.pathname.replace(/[^/]*$/, "");
  }

  var BASE = siteBase();
  var DATA_BASE = BASE + "data/library/";
  var LIBRARY_BASE = BASE + "library/";
  var ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

  /* ---------------------------------------------------------- colour system
   * Category is the one user-facing classification that carries colour. The
   * fixed values below are mapped by CSS through data-category attributes, so
   * the same category is always the same colour in rows, filters and detail
   * pages. Unknown categories fall back to neutral.
   *
   * Status is a separate semantic axis and is mapped by data-status. Tags stay
   * neutral so they do not compete with category and status.
   */

  /* ----------------------------------------------------------------- utils */

  function el(tag, opts) {
    var n = document.createElement(tag);
    opts = opts || {};
    if (opts.text != null) n.textContent = String(opts.text);
    if (opts.className) n.className = opts.className;
    if (opts.attrs) Object.keys(opts.attrs).forEach(function (k) { n.setAttribute(k, opts.attrs[k]); });
    (opts.children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }

  function humanize(s) {
    var t = String(s).replace(/[_-]+/g, " ").trim();
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  function isStr(v) { return typeof v === "string" && v.trim() !== ""; }

  // Diacritic-insensitive, case-insensitive comparison key.
  function fold(v) {
    var s = String(v).toLowerCase();
    if (s.normalize) s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return s;
  }

  function uniqueSorted(values) {
    var seen = Object.create(null);
    var out = [];
    values.forEach(function (v) {
      if (!isStr(v)) return;
      var k = fold(v);
      if (seen[k]) return;
      seen[k] = true;
      out.push(v);
    });
    return out.sort(function (a, b) { return fold(a).localeCompare(fold(b)); });
  }

  /* --------------------------------------------------------- search corpus
   * Built once per resource from STRUCTURED JSON fields — never from rendered
   * HTML. Content prose is included so a query like "linux" can match a
   * resource that only mentions it in its documentation body.
   */
  function collectText(value, depth, out) {
    if (depth > 4 || value == null) return;
    if (typeof value === "string" || typeof value === "number") { out.push(String(value)); return; }
    if (Array.isArray(value)) { value.forEach(function (v) { collectText(v, depth + 1, out); }); return; }
    if (typeof value === "object") {
      Object.keys(value).forEach(function (k) { collectText(value[k], depth + 1, out); });
    }
  }

  function buildEntry(id, data) {
    var parts = [id, data.name, data.summary, data.type, data.category, data.component_type, data.status, data.license];
    if (Array.isArray(data.tags)) parts = parts.concat(data.tags);
    if (Array.isArray(data.platforms)) parts = parts.concat(data.platforms);
    collectText(data.content, 0, parts);

    // A resource without a functional category is never hidden, but it can
    // not match the Category filter either — surface it instead of failing
    // silently (console only; the card still renders).
    if (!isStr(data.category) && typeof console !== "undefined" && console.warn) {
      console.warn("VERN library: resource \"" + id + "\" has no category field");
    }

    return {
      id: id,
      data: data,
      name: isStr(data.name) ? data.name : id,
      type: isStr(data.type) ? data.type : "",
      componentType: isStr(data.component_type) ? data.component_type : "",
      category: isStr(data.category) ? data.category : "",
      status: isStr(data.status) ? data.status : "",
      license: isStr(data.license) ? data.license : "",
      tags: Array.isArray(data.tags) ? data.tags.filter(isStr) : [],
      platforms: Array.isArray(data.platforms) ? data.platforms.filter(isStr) : [],
      verified: isStr(data.last_verified) ? data.last_verified : "",
      haystack: fold(parts.filter(function (p) { return p != null && p !== ""; }).join(" "))
    };
  }

  /* ------------------------------------------------------------------ state
   * In-memory only, for the current page session. No localStorage, no
   * sessionStorage, no cookies, no persistence of any kind.
   */
  var ALL = [];
  var state = {
    query: "",
    category: [],
    type: [],
    status: [],
    tags: [],
    platforms: [],
    license: [],
    sort: "default"
  };

  // A token matches when it starts a word in the corpus, so "secur" still
  // finds "security" (prefix search) while "test" no longer matches inside
  // "lightest". Every token must match (AND), which makes multi-word queries
  // such as "open source" behave as a user expects.
  function tokenMatches(hay, token) {
    var i = hay.indexOf(token);
    while (i !== -1) {
      if (i === 0 || !/[a-z0-9]/.test(hay.charAt(i - 1))) return true;
      i = hay.indexOf(token, i + 1);
    }
    return false;
  }

  function matchesQuery(entry, query) {
    if (!query) return true;
    var tokens = fold(query).split(/\s+/).filter(Boolean);
    return tokens.every(function (t) { return tokenMatches(entry.haystack, t); });
  }

  // OR within a category, AND between categories.
  function matchesCategory(selected, values) {
    if (!selected.length) return true;
    var have = values.map(fold);
    return selected.some(function (s) { return have.indexOf(fold(s)) !== -1; });
  }

  function visibleEntries() {
    var out = ALL.filter(function (e) {
      return matchesQuery(e, state.query)
        && matchesCategory(state.category, e.category ? [e.category] : [])
        && matchesCategory(state.type, e.type ? [e.type] : [])
        && matchesCategory(state.status, e.status ? [e.status] : [])
        && matchesCategory(state.tags, e.tags)
        && matchesCategory(state.platforms, e.platforms)
        && matchesCategory(state.license, e.license ? [e.license] : []);
    });

    var byName = function (a, b) { return fold(a.name).localeCompare(fold(b.name)); };
    if (state.sort === "name-asc") out.sort(byName);
    else if (state.sort === "name-desc") out.sort(function (a, b) { return byName(b, a); });
    else if (state.sort === "verified-desc") out.sort(function (a, b) { return (b.verified || "").localeCompare(a.verified || "") || byName(a, b); });
    else if (state.sort === "verified-asc") out.sort(function (a, b) { return (a.verified || "").localeCompare(b.verified || "") || byName(a, b); });
    // "default" keeps LIBRARY_RESOURCES order — intentional and stable.
    return out;
  }

  function activeFilterCount() {
    return state.category.length + state.type.length + state.status.length
      + state.tags.length + state.platforms.length + state.license.length;
  }

  /* ------------------------------------------------------------------ cards */

  function card(entry) {
    var a = el("a", {
      className: "catalog-row",
      attrs: {
        href: LIBRARY_BASE + entry.id + "/",
        "data-category": entry.category || ""
      }
    });

    // Category is the broad coloured family; kind is the technical type.
    var classCol = el("span", { className: "catalog-row__class" });
    classCol.appendChild(el("span", {
      className: "catalog-row__type",
      text: entry.category || humanize(entry.type)
    }));
    var typeLabel = humanize(entry.type);
    if (entry.type === "component" && entry.componentType) {
      typeLabel = "Component \u00b7 " + humanize(entry.componentType);
    }
    if (typeLabel) {
      classCol.appendChild(el("span", { className: "catalog-row__kind", text: typeLabel }));
    }
    a.appendChild(classCol);

    var body = el("span", { className: "catalog-row__body" });
    body.appendChild(el("h2", { className: "catalog-row__title", text: entry.name }));
    if (isStr(entry.data.summary)) {
      body.appendChild(el("span", { className: "catalog-row__summary", text: entry.data.summary }));
    }
    a.appendChild(body);

    // A compact metadata column keeps the row scannable without a card.
    var meta = el("span", { className: "catalog-row__meta" });
    if (entry.status) meta.appendChild(el("span", {
      className: "catalog-row__status",
      text: entry.status,
      attrs: { "data-status": entry.status }
    }));
    if (entry.verified) meta.appendChild(el("span", { text: "verified " + entry.verified }));
    if (meta.childNodes.length) a.appendChild(meta);

    a.appendChild(el("span", {
      className: "catalog-row__go",
      attrs: { "aria-hidden": "true" },
      text: "\u2192"
    }));

    return el("li", { children: [a] });
  }

  /* ------------------------------------------------------------------- UI */

  var refs = { checkboxes: {} };

  function chip(group, value, label) {
    var input = el("input", {
      attrs: { type: "checkbox", value: value, "data-group": group }
    });
    input.checked = state[group].indexOf(value) !== -1;
    input.addEventListener("change", function () {
      var list = state[group];
      var i = list.indexOf(value);
      if (input.checked && i === -1) list.push(value);
      else if (!input.checked && i !== -1) list.splice(i, 1);
      render();
    });
    refs.checkboxes[group + "\u0000" + value] = input;

    var labelNode = el("span", { text: label, attrs: { title: label } });
    if (group === "category") {
      labelNode.setAttribute("data-category", value);
      return el("label", { className: "chip chip--category", children: [input, labelNode] });
    }
    if (group === "status") {
      labelNode.setAttribute("data-status", value);
      return el("label", { className: "chip chip--status", children: [input, labelNode] });
    }
    return el("label", { className: "chip", children: [input, labelNode] });
  }

  function filterGroup(legend, group, values, humanizeLabel) {
    if (!values.length) return null; // only expose a filter when data supports it
    var box = el("div", { className: "filters__options" });
    values.forEach(function (v) {
      box.appendChild(chip(group, v, humanizeLabel ? humanize(v) : v));
    });
    return el("fieldset", {
      className: "filters__group",
      children: [el("legend", { text: legend + " \u00b7 " + values.length }), box]
    });
  }

  var FILTER_GROUPS = [
    ["category", "Category"],
    ["type", "Type"],
    ["status", "Status"],
    ["tags", "Tag"],
    ["platforms", "Platform"],
    ["license", "License"]
  ];

  function removeFilter(group, value) {
    var list = state[group];
    var i = list.indexOf(value);
    if (i !== -1) list.splice(i, 1);
    var box = refs.checkboxes[group + "\u0000" + value];
    if (box) box.checked = false;
    render();
  }

  function renderActiveFilters() {
    if (!refs.active) return;
    clear(refs.active);

    var total = activeFilterCount();
    refs.active.hidden = !total;
    if (!total) return;

    refs.active.appendChild(el("span", {
      className: "catalog-active__label",
      text: "Active filters"
    }));

    FILTER_GROUPS.forEach(function (group) {
      var name = group[1];
      state[group[0]].forEach(function (value) {
        var attrs = {
          type: "button",
          "aria-label": "Remove " + name + " filter: " + value
        };
        if (group[0] === "category") attrs["data-category"] = value;
        if (group[0] === "status") attrs["data-status"] = value;

        var button = el("button", {
          className: "active-filter" + (group[0] === "category" ? " active-filter--category" : ""),
          attrs: attrs,
          children: [
            el("span", { className: "active-filter__key", text: name }),
            el("span", { className: "active-filter__value", text: value }),
            el("span", { className: "active-filter__x", text: "\u00d7", attrs: { "aria-hidden": "true" } })
          ]
        });
        button.addEventListener("click", function () {
          removeFilter(group[0], value);
        });
        refs.active.appendChild(button);
      });
    });

    var clearAll = el("button", {
      className: "active-filter active-filter--clear",
      attrs: { type: "button" },
      text: "Clear all filters"
    });
    clearAll.addEventListener("click", clearFilters);
    refs.active.appendChild(clearAll);
  }

  function buildControls(mount) {
    var controls = el("div", { className: "catalog__controls" });

    // --- search -----------------------------------------------------------
    var input = el("input", {
      className: "catalog-search__input",
      attrs: {
        type: "search", id: "library-search", autocomplete: "off",
        placeholder: "Search name, tag, platform or content\u2026",
        "aria-describedby": "library-count"
      }
    });
    var label = el("label", {
      className: "visually-hidden",
      attrs: { "for": "library-search" },
      text: "Search the library"
    });
    // Input events already fire per keystroke on already-loaded data; no
    // network request and no re-fetch is involved.
    input.addEventListener("input", function () { state.query = input.value; render(); });

    controls.appendChild(label);
    controls.appendChild(el("div", {
      className: "catalog-search",
      children: [
        el("span", { className: "catalog-search__prompt", text: "\u003e", attrs: { "aria-hidden": "true" } }),
        input
      ]
    }));

    // --- count, sort and filter toggle -----------------------------------
    refs.badge = el("span", { className: "catalog-filter-count", attrs: { "aria-hidden": "true" } });
    refs.toggle = el("button", {
      className: "catalog-filter-btn",
      attrs: {
        type: "button", "aria-expanded": "false", "aria-controls": "library-filters"
      },
      children: [
        el("span", { text: "Filters" }),
        refs.badge,
        el("span", { className: "catalog-filter-btn__caret", text: "\u25be", attrs: { "aria-hidden": "true" } })
      ]
    });
    refs.count = el("p", {
      className: "catalog-count",
      attrs: { id: "library-count", role: "status", "aria-live": "polite" }
    });

    refs.toggle.addEventListener("click", function () {
      var open = refs.toggle.getAttribute("aria-expanded") === "true";
      refs.toggle.setAttribute("aria-expanded", String(!open));
      refs.panel.hidden = open;
    });

    // --- filter panel (collapsed by default) ------------------------------
    var types = uniqueSorted(ALL.map(function (e) { return e.type; }));
    var statuses = uniqueSorted(ALL.map(function (e) { return e.status; }));
    var tags = uniqueSorted(ALL.reduce(function (acc, e) { return acc.concat(e.tags); }, []));
    var platforms = uniqueSorted(ALL.reduce(function (acc, e) { return acc.concat(e.platforms); }, []));
    var licenses = uniqueSorted(ALL.map(function (e) { return e.license; }));

    var sort = el("select", {
      className: "catalog-sort",
      attrs: { id: "library-sort", "aria-label": "Sort resources" }
    });
    [
      ["default", "Default order"],
      ["name-asc", "Name A \u2192 Z"],
      ["name-desc", "Name Z \u2192 A"],
      ["verified-desc", "Recently verified"],
      ["verified-asc", "Oldest verification"]
    ].forEach(function (o) {
      sort.appendChild(el("option", { text: o[1], attrs: { value: o[0] } }));
    });
    sort.value = state.sort;
    sort.addEventListener("change", function () { state.sort = sort.value; render(); });
    refs.sort = sort;

    controls.appendChild(el("div", {
      className: "catalog-toolbar",
      children: [
        refs.count,
        el("div", {
          className: "catalog-actions",
          children: [sort, refs.toggle]
        })
      ]
    }));

    var grid = el("div", { className: "filters__grid" });
    [
      filterGroup("Category", "category", CATEGORIES, false),
      filterGroup("Type", "type", types, true),
      filterGroup("Status", "status", statuses, true),
      filterGroup("Tags", "tags", tags, false),
      filterGroup("Platforms", "platforms", platforms, false),
      filterGroup("License", "license", licenses, false)
    ].forEach(function (g) { if (g) grid.appendChild(g); });

    refs.reset = el("button", {
      className: "action action--quiet action--small", attrs: { type: "button" }, text: "Clear filters"
    });
    refs.reset.addEventListener("click", function () { clearFilters(); });

    refs.panel = el("div", {
      className: "filters",
      attrs: { id: "library-filters", role: "group", "aria-label": "Advanced filters" },
      children: [grid, el("div", { className: "filters__footer", children: [refs.reset] })]
    });
    refs.panel.hidden = true;

    controls.appendChild(refs.panel);

    refs.active = el("div", {
      className: "catalog-active",
      attrs: { role: "group", "aria-label": "Active filters", "aria-live": "polite" }
    });
    controls.appendChild(refs.active);

    mount.appendChild(controls);

    refs.input = input;
    refs.results = el("div");
    mount.appendChild(refs.results);
  }

  function clearFilters() {
    state.category = []; state.type = []; state.status = []; state.tags = [];
    state.platforms = []; state.license = [];
    Object.keys(refs.checkboxes).forEach(function (key) {
      refs.checkboxes[key].checked = false;
    });
    render();
  }

  function resetAll() {
    state.query = "";
    state.sort = "default";
    if (refs.input) refs.input.value = "";
    if (refs.sort) refs.sort.value = "default";
    clearFilters();
  }

  /* --------------------------------------------------------------- render */

  function render() {
    var list = visibleEntries();
    var total = ALL.length;
    var n = activeFilterCount();

    refs.badge.textContent = n ? String(n) : "";
    refs.badge.hidden = !n;
    renderActiveFilters();

    var filtering = !!state.query || n > 0;
    refs.count.textContent = "";
    if (filtering) {
      refs.count.appendChild(el("b", { text: String(list.length) }));
      refs.count.appendChild(document.createTextNode(" of " + total + " entries"));
    } else {
      refs.count.appendChild(el("b", { text: String(total) }));
      refs.count.appendChild(document.createTextNode(total === 1 ? " entry" : " entries"));
    }

    clear(refs.results);
    if (!list.length) {
      var again = el("button", {
        className: "action action--quiet action--small",
        attrs: { type: "button" },
        text: "Clear search and filters"
      });
      again.addEventListener("click", resetAll);
      refs.results.appendChild(el("div", {
        className: "catalog-empty",
        children: [
          el("p", { text: "No entries match this search and filter combination." }),
          el("p", { className: "catalog-empty__hint", text: "Try a broader term, or remove a category, type or other filter." }),
          again
        ]
      }));
      return;
    }
    var ul = el("ul", { className: "catalog-list" });
    list.forEach(function (e) { ul.appendChild(card(e)); });
    refs.results.appendChild(ul);
  }

  /* ------------------------------------------------------------------ init */

  function init() {
    var mount = document.getElementById("library-catalog");
    if (!mount) return;

    var ids = (Array.isArray(LIBRARY_RESOURCES) ? LIBRARY_RESOURCES : [])
      .filter(function (id) { return typeof id === "string" && ID_PATTERN.test(id) && !id.startsWith("test-"); });

    if (!ids.length) {
      mount.appendChild(el("div", { className: "catalog-empty", children: [el("p", { text: "No resources yet." })] }));
      return;
    }

    mount.appendChild(el("p", { className: "catalog-loading", text: "Loading catalog\u2026" }));

    // Each resource's JSON is fetched exactly once and kept in memory for the
    // page session; search/filter/sort then operate purely on that array.
    Promise.all(ids.map(function (id) {
      return fetch(DATA_BASE + id + ".json", { cache: "no-cache" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .catch(function () { return null; })
        .then(function (data) { return { id: id, data: data }; });
    })).then(function (entries) {
      clear(mount);
      ALL = entries
        .filter(function (e) { return e.data && typeof e.data === "object" && !e.id.startsWith("test-"); })
        .map(function (e) { return buildEntry(e.id, e.data); });

      if (!ALL.length) {
        mount.appendChild(el("div", { className: "catalog-empty", children: [el("p", { text: "No resources available." })] }));
        return;
      }
      buildControls(mount);
      render();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
