import type { Project } from "@/components/projects/visuals/types";

export const projects: Project[] = [
  /* ============================================================
     01 — FOURIER VS ATTENTION
  ============================================================ */

  {
    number: "01",
    slug: "fourier-vs-attention",
    title: "Fourier vs Attention",
    shortTitle: "Fourier vs Attention",
    category: "Research / Deep Learning",
    description:
      "Comparing Fourier-based and attention-based architectures for efficient protein sequence generation.",
    technologies: ["FNet", "ESM2", "ProGen"],
    githubOwner: "bashirgit",
    githubRepo: "Fourier_vs._Attention",
    accent: "#5B4BFF",
    visual: "fourier",

    detail: {
      sections: [
        {
          number: "01",
          label: "The Question",
          title: "Can Fourier-based token mixing compete with attention?",
          body:
            "Transformer-based protein models are powerful at learning sequence patterns, but attention becomes increasingly expensive as sequence length grows. This project studies whether Fourier-based token mixing can provide a more efficient alternative while preserving useful properties of generated protein sequences.",
          statement:
            "Can a simple global mixing operation replace the complexity of attention?",
          visual: "question",
        },
        {
          number: "02",
          label: "The Experiment",
          title: "Three architectures. One controlled comparison.",
          body:
            "FNet, ESM2 and ProGen were studied under the same experimental setup on a curated kinase sequence dataset. The comparison focuses on the differences between Fourier-based, masked-language-model and autoregressive approaches.",
          cards: [
            {
              number: "01",
              title: "FNet",
              body:
                "Replaces attention-based token mixing with a Fourier transform, providing a lightweight global mixing mechanism.",
            },
            {
              number: "02",
              title: "ESM2",
              body:
                "A transformer-based protein language model using self-attention to learn contextual sequence representations.",
            },
            {
              number: "03",
              title: "ProGen",
              body:
                "An autoregressive protein generation baseline designed to model sequence dependencies token by token.",
            },
          ],
          metrics: [
            {
              label: "Dataset",
              value: "10,000",
              note: "non-redundant kinase sequences",
            },
            {
              label: "Split",
              value: "80 / 10 / 10",
              note: "train / validation / test",
            },
            {
              label: "Architectures",
              value: "3",
              note: "FNet · ESM2 · ProGen",
            },
            {
              label: "Task",
              value: "Protein",
              note: "sequence generation",
            },
          ],
          visual: "experiment",
        },
        {
          number: "03",
          label: "Fourier Mixing",
          title: "The key idea is surprisingly simple.",
          body:
            "Instead of constructing an attention matrix, FNet mixes information across the sequence using Fourier transforms. Every token can participate in the global representation without explicitly computing pairwise attention scores.",
          statement:
            "Global information exchange without an attention matrix.",
          cards: [
            {
              eyebrow: "INPUT",
              title: "Protein sequence",
              body:
                "A sequence of amino-acid tokens is converted into numerical representations.",
            },
            {
              eyebrow: "MIXING",
              title: "Fourier transform",
              body:
                "The sequence representation is transformed into the frequency domain and globally mixed.",
            },
            {
              eyebrow: "OUTPUT",
              title: "Mixed representation",
              body:
                "The representation is transformed back and passed through the remaining model layers.",
            },
          ],
          visual: "fourier",
        },
        {
          number: "04",
          label: "Evaluation",
          title: "Efficiency is only half the question.",
          body:
            "The comparison considers computational efficiency alongside sequence-level and biological properties. Generation time, GPU memory and throughput are evaluated together with sequence statistics, physicochemical properties and embedding-based measures of biological plausibility.",
          metrics: [
            {
              label: "Generation time",
              value: "0.145 s",
              note: "FNet per generated sequence",
            },
            {
              label: "GPU memory",
              value: "456 MB",
              note: "FNet during generation",
            },
            {
              label: "Throughput",
              value: "3,534",
              note: "tokens / second",
            },
            {
              label: "vs ProGen",
              value: "95%",
              note: "less generation time",
            },
          ],
          visual: "evaluation",
        },
        {
          number: "05",
          label: "The Results",
          title: "Faster does not automatically mean better.",
          body:
            "FNet shows a dramatic computational advantage over ProGen, while ESM2 remains faster overall and uses substantially less memory. ProGen preserves local sequence motifs particularly well. The comparison therefore exposes a trade-off rather than producing a single universal winner.",
          cards: [
            {
              eyebrow: "EFFICIENCY",
              title: "FNet",
              body:
                "The Fourier-based architecture dramatically reduces generation time and computational requirements compared with the autoregressive baseline.",
            },
            {
              eyebrow: "MEMORY",
              title: "ESM2",
              body:
                "ESM2 remains highly competitive on runtime and memory consumption despite using attention-based representations.",
            },
            {
              eyebrow: "SEQUENCE QUALITY",
              title: "ProGen",
              body:
                "The autoregressive approach retains particularly strong local sequence motifs.",
            },
          ],
          visual: "results",
        },
        {
          number: "06",
          label: "The Takeaway",
          title: "Efficiency is not the same as superiority.",
          body:
            "The experiment suggests that Fourier-based token mixing can be a compelling alternative when computational efficiency matters, but it does not eliminate the strengths of attention or autoregressive modeling. The interesting result is the trade-off between efficiency, global sequence behaviour and local motif fidelity.",
          statement:
            "The result is not that Fourier beats attention. It is that attention is not the only way to mix information globally.",
          visual: "takeaway",
        },
      ],

      footer: {
        statement:
          "A simpler mixing operation can still communicate globally.",
        links: [
          {
            label: "Read the Paper",
            href:
              "https://link.springer.com/chapter/10.1007/978-3-032-26028-4_2",
          },
          {
            label: "View the Code",
            href:
              "https://github.com/bashirgit/Fourier_vs._Attention",
          },
        ],
      },
    },
  },

  /* ============================================================
     02 — GRAPHFNET
  ============================================================ */

  {
    number: "02",
    slug: "graphfnet",
    title: "GraphFNet",
    shortTitle: "GraphFNet",
    category: "Research · Graph Learning",
    subtitle:
      "Attention-Free Graph Learning via Learned Spectral-Local Gating",
    oneLineDescription:
      "An attention-free graph neural network that combines global spectral mixing with local message passing through learned, per-node gating.",
    description:
      "An attention-free graph neural network that combines global spectral mixing with local message passing through learned, per-node gating.",
    tags: [
      "Research",
      "Graph Neural Networks",
      "Spectral Graph Theory",
      "PyTorch",
      "PyTorch Geometric",
    ],
    technologies: [
      "PyTorch",
      "PyTorch Geometric",
      "Graph Learning",
    ],
    githubOwner: "Rogue-05",
    githubRepo:
      "GraphFNet-Attention-Free-Graph-Learning-via-Learned-Spectral-Local-Gating",
    accent: "#00A896",
    visual: "graph",

    detail: {
      sections: [
        {
          number: "01",
          label: "The Problem",
          title:
            "How do you capture long-range structure without attention?",
          body:
            "Graph neural networks are good at understanding local neighborhoods, but information from distant nodes can become increasingly difficult to propagate through deep message-passing layers — a problem known as over-squashing. Graph transformers solve this by allowing nodes to interact globally through self-attention, but self-attention scales quadratically with the number of nodes.",
          statement:
            "GraphFNet asks a different question: Can a graph communicate globally without self-attention?",
          visual: "graph-problem",
        },

        {
          number: "02",
          label: "From Fourier to Graphs",
          title:
            "What if a graph had its own Fourier basis?",
          body:
            "FNet showed that sequence models can replace attention with Fourier-based mixing. Graphs are different because they have no natural ordering. GraphFNet instead uses the graph Laplacian eigenbasis as a Fourier-like basis for the graph.",
          statement:
            "The Laplacian eigenbasis becomes the graph's equivalent of a Fourier basis, allowing information to be mixed globally without constructing an attention matrix.",
          cards: [
            {
              eyebrow: "LOW FREQUENCY",
              title: "Global topology",
              body:
                "Smooth structural patterns that describe large-scale graph organization.",
            },
            {
              eyebrow: "HIGH FREQUENCY",
              title: "Local structural detail",
              body:
                "Rapidly changing signals that capture localized variation.",
            },
          ],
          visual: "spectral",
        },

        {
          number: "03",
          label: "The Architecture",
          title:
            "Global context. Local precision. Learned routing.",
          body:
            "GraphFNet processes each graph through two complementary pathways. Local message passing captures neighbourhood structure, while spectral mixing provides access to information across the graph. A learned gate determines how much each representation contributes.",
          cards: [
            {
              eyebrow: "LOCAL",
              title: "Dense GCN",
              body:
                "Aggregates information from neighboring nodes while incorporating edge features.",
            },
            {
              eyebrow: "GLOBAL",
              title: "Spectral Mixing",
              body:
                "Projects node representations into the Laplacian eigenbasis, applies a learned spectral filter, and projects them back.",
            },
            {
              eyebrow: "GATING",
              title: "Learned Gate",
              body:
                "A learned per-node, per-feature gate controls the balance between local and global representations.",
            },
          ],
          quote:
            "Xmix = g ⊙ Xlocal + (1 − g) ⊙ Xglobal",
          visual: "graph-architecture",
        },

        {
          number: "04",
          label: "The Experiment",
          title:
            "Can attention-free global mixing actually work?",
          body:
            "GraphFNet was evaluated on the Long Range Graph Benchmark using two molecular graph tasks, with additional probes used to study whether information actually propagates over long graph distances.",
          cards: [
            {
              title: "PEPTIDES-FUNC",
              body:
                "Multi-label classification predicting functional properties across 10 classes. Metric: Average Precision ↑.",
            },
            {
              title: "PEPTIDES-STRUCT",
              body:
                "Graph-level regression predicting 11 structural properties. Metric: Mean Absolute Error ↓.",
            },
          ],
          metrics: [
            {
              label: "Graphs",
              value: "15,535",
              note: "molecular peptide graphs",
            },
            {
              label: "Average nodes",
              value: "150.9",
              note: "nodes per graph",
            },
            {
              label: "Average edges",
              value: "307.3",
              note: "edges per graph",
            },
          ],
        },

        {
          number: "05",
          label: "The Results",
          title:
            "Competitive with graph transformers. Without attention.",
          metrics: [
            {
              label: "Parameters",
              value: "329K",
              note: "roughly 35% fewer than compared baselines",
            },
            {
              label: "Peptides-func",
              value: "0.6244",
              note: "Average Precision ↑",
            },
            {
              label: "Peptides-struct",
              value: "0.2663",
              note: "Mean Absolute Error ↓",
            },
          ],
          table: {
            columns: [
              "Model",
              "Parameters",
              "Peptides-func AP ↑",
              "Peptides-struct MAE ↓",
            ],
            rows: [
              ["GCN", "508K", "0.5930", "0.3496"],
              [
                "GatedGCN + RWSE",
                "506K",
                "0.6069",
                "0.3357",
              ],
              [
                "Transformer + LapPE",
                "488K",
                "0.6326",
                "0.2529",
              ],
              [
                "GraphGPS",
                "~500K",
                "0.6535",
                "0.2500",
              ],
              ["GraphFNet", "329K", "0.6244", "0.2663"],
            ],
            numericColumn: 2,
          },
          body:
            "GraphFNet does not beat the strongest graph transformers outright. Instead, it reaches competitive performance with roughly 35% fewer parameters while removing self-attention entirely. It also outperforms the pure GNN baselines on both reported tasks.",
          note:
            "The baseline numbers are reported from prior work rather than independently reproduced in this study.",
          visual: "graph-results",
        },

        {
  number: "06",
  label: "Long Range",
  title: "Does it really go long-range?",
  statement:
    "GraphFNet maintains non-zero influence across graph distances far beyond its four GCN layers.",
  body:
    "The aggregated ERF analysis reports non-zero influence out to 65 hops, whereas a 4-layer GCN has a hard receptive-field cutoff at hop 4.",
  visual: "erf",
  quote:
    "The model learns when to be global — and when to be local.",
  note:
    "The current approach still relies on exact eigendecomposition, which costs O(N³), and its spectral representation becomes fragile on highly symmetric graphs with degenerate eigenvalues. The current evaluation is also restricted to peptide molecular graphs.",
},
      ],
      footer: {
        statement:
          "Global attention is not the only way to make a graph communicate at a distance.",
        links: [
          {
            label: "View the Code",
            href:
              "https://github.com/Rogue-05/GraphFNet-Attention-Free-Graph-Learning-via-Learned-Spectral-Local-Gating",
          },
        ],
      },
    },
  },

  /* ============================================================
     03 — INSIGHTINVEST
  ============================================================ */

  {
    number: "03",
    slug: "insightinvest",
    title: "InsightInvest",
    shortTitle: "InsightInvest",
    category: "AI · Finance",
    subtitle:
      "AI-powered financial analysis for smarter investment decisions.",
    oneLineDescription:
      "A financial intelligence platform combining quantitative analysis, market sentiment and short-term price forecasting into a single company report.",
    description:
      "A financial intelligence platform combining quantitative analysis, market sentiment and short-term price forecasting into a single company report.",
    tags: [
      "AI",
      "Finance",
      "Machine Learning",
      "NLP",
      "Python",
      "Streamlit",
    ],
    technologies: [
      "Python",
      "FinBERT",
      "TensorFlow",
      "PyTorch",
      "Gemini",
      "yFinance",
      "Streamlit",
    ],
    githubOwner: "varunnhn",
    githubRepo: "flipr_hackathon",
    accent: "#E3A008",
    visual: "finance",
    meta: ["Hackathon Project"],

    detail: {
      sections: [
        {
          number: "01",
          label: "The Problem",
          title:
            "Financial research is scattered across too many places.",
          body:
            "Evaluating a company usually means jumping between financial metrics, historical price charts, news articles and analyst opinions. InsightInvest brings these signals together into a single analysis pipeline.",
          statement:
            "Enter a company. Get a structured view of its financial health, market sentiment and near-term outlook.",
          visual: "finance-pipeline",
        },

        {
          number: "02",
          label: "The Analysis Engine",
          title:
            "Four signals. One report.",
          body:
            "The system separates financial analysis into four distinct layers. Each produces a different signal before the final synthesis.",
          cards: [
            {
              number: "01",
              title: "Quantitative Analysis",
              body:
                "Financial metrics, leverage and historical price behaviour.",
            },
            {
              number: "02",
              title: "Market Sentiment",
              body:
                "Recent financial news is analyzed with FinBERT and contextualized against competitors.",
            },
            {
              number: "03",
              title: "Price Forecast",
              body:
                "An Attention-BiLSTM model predicts the next seven days with uncertainty estimates.",
            },
            {
              number: "04",
              title: "AI Synthesis",
              body:
                "Gemini turns the underlying signals into a growth outlook and investor-friendly summary.",
            },
          ],
        },

        {
          number: "03",
          label: "Financial Health",
          title:
            "Start with the numbers.",
          body:
            "The quantitative layer pulls company and market data and turns it into a compact view of financial health.",
          metrics: [
            {
              label: "P/E Ratio",
              value: "Valuation",
              note: "relative to earnings",
            },
            {
              label: "EPS",
              value: "Profitability",
              note: "earnings per share",
            },
            {
              label: "Debt-to-Equity",
              value: "Leverage",
              note: "reliance on debt",
            },
            {
              label: "Profit Margin",
              value: "Profitability",
              note: "relative to revenue",
            },
          ],
          
        },

        {
          number: "04",
          label: "Market Sentiment",
          title:
            "Numbers tell one story. The news tells another.",
          body:
            "InsightInvest analyzes recent financial news using FinBERT, a finance-specific sentiment model. Sentiment is then combined with competitor context to produce a broader market signal.",
          cards: [
            {
              eyebrow: "NLP",
              title: "FinBERT",
              body:
                "Classifies financial news as Positive, Negative or Neutral.",
            },
            {
              eyebrow: "CONTEXT",
              title: "Competitor Analysis",
              body:
                "Relevant competitors are identified and comparative sentiment is incorporated.",
            },
            {
              eyebrow: "OUTPUT",
              title: "Composite Sentiment",
              body:
                "Company and competitive signals are combined into one sentiment view.",
            },
          ],
          visual: "sentiment",
        },

        {
          number: "05",
          label: "The Forecast",
          title:
            "What could happen next?",
          body:
            "Historical trends and financial ratios are fed into an Attention-BiLSTM model to forecast the company’s price over the next seven days.",
          statement:
            "The model estimates a short-term price trajectory and its uncertainty from historical market data.",
          metrics: [
            {
              label: "Forecast",
              value: "7 days",
              note: "short-term outlook",
            },
            {
              label: "Model",
              value: "BiLSTM",
              note: "Attention-BiLSTM",
            },
            {
              label: "Uncertainty",
              value: "Monte Carlo",
              note: "Dropout confidence intervals",
            },
          ],
          visual: "forecast",
        },

        {
          number: "06",
          label: "From Data to Insight",
          title:
            "The final layer is synthesis.",
          body:
            "The quantitative, sentiment and forecasting outputs are passed to Gemini to generate two final layers of interpretation.",
          cards: [
            {
              eyebrow: "GROWTH OUTLOOK",
              title: "Analyst-style perspective",
              body:
                "Combines the underlying signals into a coherent growth outlook.",
            },
            {
              eyebrow: "INVESTOR SUMMARY",
              title: "Human-readable synthesis",
              body:
                "A concise explanation designed for someone who does not want to interpret every metric themselves.",
            },
          ],
          visual: "synthesis",
          quote:
            "InsightInvest turns fragmented financial signals into one coherent picture.",
        },
      ],

      footer: {
        statement:
          "Multiple financial signals. One coherent intelligence layer.",
        links: [
          {
            label: "View the Code",
            href:
              "https://github.com/varunnhn/flipr_hackathon",
          },
        ],
      },
    },
  },

  /* ============================================================
     04 — MINI RAFT
  ============================================================ */

  {
    number: "04",
    slug: "mini-raft",
    title: "Mini-RAFT",
    shortTitle: "Mini-RAFT",
    category: "Distributed Systems",
    subtitle:
      "Building a fault-tolerant distributed drawing board with Raft.",
    oneLineDescription:
      "A distributed drawing board that uses Raft-style leader election and replicated logs to keep multiple backend replicas coordinated.",
    description:
      "A distributed drawing board that uses Raft-style leader election and replicated logs to keep multiple backend replicas coordinated.",
    tags: [
      "Distributed Systems",
      "Raft",
      "TypeScript",
      "WebSockets",
      "Docker",
      "Node.js",
    ],
    technologies: [
      "TypeScript",
      "Node.js",
      "Express",
      "WebSocket",
      "Docker",
    ],
    githubOwner: "imsachinlol",
    githubRepo: "Mini-RAFT-Distributed-Drawing-Board",
    accent: "#FF6840",
    visual: "raft",
    meta: ["Systems Project"],

    detail: {
      sections: [
        {
          number: "01",
          label: "The Problem",
          title:
            "What happens when one server isn't enough?",
          body:
            "The project uses a collaborative drawing board as a simple workload for exploring distributed coordination. Instead of relying on one backend, the application is backed by multiple replicas that need to agree on who is leading and how state is coordinated.",
          statement:
            "The drawing board is the workload. Consensus is the problem.",
          visual: "raft-problem",
        },

        {
          number: "02",
          label: "The System",
          title:
            "A drawing board backed by a replica cluster.",
          body:
            "The browser connects through a gateway to a cluster of three backend replicas. One replica acts as leader while the others maintain follower state and participate in Raft communication.",
          cards: [
            {
              title: "Drawing Board",
              body:
                "The browser interface where drawing operations originate.",
            },
            {
              title: "Gateway",
              body:
                "Sits between client connections and the distributed backend.",
            },
            {
              title: "Replica Cluster",
              body:
                "Three backend nodes coordinate using Raft-style leader election and replication behaviour.",
            },
          ],
          visual: "raft-cluster",
        },

        {
          number: "03",
          label: "How Raft Works",
          title:
            "A client operation has to become agreed state.",
          body:
            "When the system receives an operation, the leader is responsible for coordinating it with the other replicas. Raft uses leadership, heartbeats and replicated logs to maintain a consistent distributed state.",
          flow: {
            items: [
              "Drawing Operation",
              "Gateway",
              "Leader",
              "Append Log",
              "Replicate",
              "Majority",
              "Commit",
            ],
          },
          cards: [
            {
              title: "Leader Election",
              body:
                "Replicas can transition between follower, candidate and leader states.",
            },
            {
              title: "Heartbeats",
              body:
                "The leader communicates with followers to maintain authority.",
            },
            {
              title: "Log Replication",
              body:
                "Operations are represented as log entries and propagated across replicas.",
            },
          ],
          visual: "raft-flow",
        },

        {
          number: "04",
          label: "Failure",
          title:
            "What happens when the leader disappears?",
          body:
            "A distributed system is only interesting when something fails. If the current leader becomes unavailable, the remaining replicas must detect the failure and begin a new election.",
          statement:
            "Leadership can move without requiring the entire application to stop.",
          visual: "raft-failure",
        },

        {
          number: "05",
          label: "Implementation",
          title:
            "The canvas is simple. The system underneath isn't.",
          body:
            "The repository separates the application into a frontend, gateway and multiple replica services. Docker Compose is used to run the multi-service environment together.",
          cards: [
            {
              title: "Frontend",
              body:
                "The browser-based drawing interface.",
            },
            {
              title: "Gateway",
              body:
                "Separates client connections from the replica cluster.",
            },
            {
              title: "Replica 1 / 2 / 3",
              body:
                "Independent Raft nodes implementing election and replication behaviour.",
            },
            {
              title: "Shared",
              body:
                "Common data structures shared across distributed components.",
            },
            {
              title: "Docker Compose",
              body:
                "Runs the complete multi-service system together.",
            },
          ],
          visual: "raft-system",
        },

        {
          number: "06",
          label: "The Takeaway",
          title:
            "A small system built to understand a big idea.",
          body:
            "Mini-RAFT was built to understand what it actually takes to coordinate state across multiple machines.",
          cards: [
            {
              number: "01",
              title: "Leader Election",
              body:
                "How replicas reach agreement on who coordinates the cluster.",
            },
            {
              number: "02",
              title: "Replicated State",
              body:
                "How operations are propagated so multiple nodes can maintain consistent logs.",
            },
            {
              number: "03",
              title: "Failure Handling",
              body:
                "How the system responds when the current leader becomes unavailable.",
            },
          ],
          quote:
            "The drawing board is the demo. Raft is the project.",
          note:
            "Implemented: leader election, basic Raft communication, gateway + frontend, Dockerized multi-node setup. In progress: full log replication.",
        },
      ],

      footer: {
        statement:
          "Single server → distributed cluster → consensus → failure → recovery.",
        links: [
          {
            label: "View the Code",
            href:
              "https://github.com/imsachinlol/Mini-RAFT-Distributed-Drawing-Board",
          },
        ],
      },
    },
  },

  /* ============================================================
     05 — MOVIE GENRE CLASSIFIER
  ============================================================ */

  {
    number: "05",
    slug: "movie-genre-classifier",
    title: "Movie Genre Classifier",
    shortTitle: "Movie Genre Classifier",
    category: "Computer Vision",
    subtitle: "Predicting Genre from Movie Posters",
    oneLineDescription:
      "A multi-label computer vision system that predicts the genres of a movie from its poster alone.",
    description:
      "A multi-label computer vision system that predicts the genres of a movie from its poster alone.",
    tags: [
      "Computer Vision",
      "Deep Learning",
      "Multi-Label Classification",
      "TensorFlow",
      "ResNet",
    ],
    technologies: [
      "TensorFlow",
      "Keras",
      "ResNet50V2",
      "CNN",
      "KNN",
    ],
    githubOwner: "imsachinlol",
    githubRepo: "movie-genre-classifier",
    accent: "#9B5DE5",
    visual: "movie",
    meta: ["ML Research / Course Project"],

    detail: {
      sections: [
        {
          number: "01",
          label: "The Question",
          title:
            "Can a movie poster tell you its genre?",
          body:
            "A movie poster communicates information through imagery, typography, composition and visual style. This project explores whether those visual signals are enough to predict a movie's genres without using its plot, reviews or metadata.",
          statement:
            "One poster → multiple possible genres.",
          visual: "movie-question",
        },

        {
          number: "02",
          label: "The Data",
          title:
            "Turning movie metadata into a visual dataset.",
          body:
            "The project uses The Movies Dataset, combining movie metadata with downloaded poster images. After cleaning missing genres, parsing labels, removing duplicates and matching posters, the final dataset contains usable multi-label examples.",
          flow: {
            items: [
              "Movie Metadata",
              "Clean Genres",
              "Remove Duplicates",
              "Match Posters",
              "MultiLabelBinarizer",
              "Train / Validation / Test",
            ],
          },
          metrics: [
            {
              label: "Posters",
              value: "5,078",
              note: "usable movie posters",
            },
            {
              label: "Genres",
              value: "20",
              note: "multi-label outputs",
            },
            {
              label: "Split",
              value: "80 / 10 / 10",
              note: "train / validation / test",
            },
          ],
          quote:
            "Multi-label ≠ multiclass",
          note:
            "A movie can simultaneously be Drama + Romance + Thriller rather than having to choose only one genre.",
          visual: "movie-data",
        },

        {
          number: "03",
          label: "The Models",
          title:
            "Three approaches to the same visual problem.",
          body:
            "The experiment compares a custom convolutional network, an ImageNet-pretrained ResNet50V2 model and a KNN baseline.",
          cards: [
            {
              number: "01",
              title: "Custom CNN",
              body:
                "A convolutional network built specifically for the project, with three convolution/max-pooling stages followed by a 128-unit dense layer and 20 sigmoid outputs.",
            },
            {
              number: "02",
              title: "ResNet50V2",
              body:
                "An ImageNet-pretrained backbone with global average pooling, a 128-unit dense layer, dropout and a 20-output sigmoid head.",
            },
            {
              number: "03",
              title: "KNN Baseline",
              body:
                "A non-deep-learning baseline using 64 × 64 flattened poster vectors and a classifier chain around KNN with k = 40.",
            },
          ],
          visual: "movie-models",
        },

        {
          number: "04",
          label: "Training",
          title:
            "From pixels to independent genre probabilities.",
          body:
            "The neural models receive posters resized to 224 × 224 RGB images. Each genre is represented independently using a sigmoid output, allowing the model to assign multiple genres to the same poster.",
          metrics: [
            {
              label: "Loss",
              value: "Binary Cross-Entropy",
              note: "multi-label objective",
            },
            {
              label: "Optimizer",
              value: "Adam",
              note: "neural model optimization",
            },
            {
              label: "Epochs",
              value: "50",
              note: "training epochs",
            },
            {
              label: "Batch",
              value: "32",
              note: "batch size",
            },
          ],
        },

        {
          number: "05",
          label: "The Results",
          title:
            "Does a deeper model actually help?",
          metrics: [
            {
              label: "ResNet50V2",
              value: "0.0983",
              note: "Hamming Loss ↓",
            },
            {
              label: "KNN baseline",
              value: "0.1013",
              note: "Hamming Loss ↓",
            },
            {
              label: "Custom CNN",
              value: "0.1041",
              note: "Hamming Loss ↓",
            },
          ],
          table: {
            columns: ["Model", "Hamming Loss ↓"],
            rows: [
              ["Custom CNN", "0.1041"],
              ["KNN baseline", "0.1013"],
              ["ResNet50V2", "0.0983"],
            ],
            numericColumn: 1,
            lowerIsBetter: true,
          },
          body:
            "ResNet50V2 performed best on the reported Hamming Loss comparison. The three numbers are close, and the KNN experiment used a 2,000-image sample, so the website should not imply that all three models were evaluated under perfectly identical data conditions.",
          visual: "movie-results",
        },

        {
          number: "06",
          label: "The Takeaway",
          title:
            "Genre is visual — but not purely visual.",
          body:
            "The experiment shows that poster imagery contains meaningful information about movie genres, but the results also expose the limitations of predicting genre from visual appearance alone.",
          cards: [
            {
              title: "Drama",
              body:
                "Reported ResNet F1: 0.63.",
            },
            {
              title: "Comedy",
              body:
                "Reported ResNet F1: 0.55.",
            },
            {
              title: "Animation",
              body:
                "Reported ResNet F1: 0.40.",
            },
            {
              title: "Rare / overlapping genres",
              body:
                "Several other genres received considerably lower or zero recall in the reported test results.",
            },
          ],
          quote:
            "A poster can reveal genre cues — but it cannot tell the whole story.",
          visual: "movie-takeaway",
        },
      ],

      footer: {
        statement:
          "From pixels to probabilities.",
        links: [
          {
            label: "View the Code",
            href:
              "https://github.com/imsachinlol/movie-genre-classifier",
          },
        ],
      },
    },
  },

  /* ============================================================
     06 — JUDICIAL DBMS
  ============================================================ */

  {
    number: "06",
    slug: "judicial-management-system",
    title: "Judicial Database Management System",
    shortTitle: "Judicial DBMS",
    category: "Full Stack · Database Systems",
    subtitle:
      "Designing a relational system for end-to-end judicial case management.",
    oneLineDescription:
      "A full-stack case-management system backed by a relational database designed to connect courts, judges, lawyers, litigants, hearings and judgments.",
    description:
      "A full-stack case-management system backed by a relational database designed to connect courts, judges, lawyers, litigants, hearings and judgments.",
    tags: [
      "DBMS",
      "MySQL",
      "Node.js",
      "React",
      "Database Design",
    ],
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MySQL",
      "JWT",
      "bcrypt",
      "Chart.js",
    ],
    githubOwner: "imsachinlol",
    githubRepo: "dbms_project_judicial_management_system",
    accent: "#F26457",
    visual: "database",

    detail: {
      sections: [
        {
          number: "01",
          label: "The Problem",
          title:
            "A case is more than a record.",
          body:
            "A judicial case moves through multiple stages and involves courts, judges, lawyers, litigants, hearings, legal sections and judgments. The challenge is not simply storing those records, but representing the relationships and state transitions between them.",
          statement:
            "The goal was to model how cases actually move through a judicial system.",
          visual: "database-problem",
        },

        {
          number: "02",
          label: "The Data Model",
          title:
            "The database is the backbone.",
          body:
            "The system uses a relational schema to represent the core entities involved in judicial case management. The central CASE record connects the people, institution, legal sections and activity surrounding a case.",
          cards: [
            {
              title: "COURT",
              body:
                "Court identity, type and location.",
            },
            {
              title: "JUDGE",
              body:
                "Judge details and court assignment.",
            },
            {
              title: "LAWYER",
              body:
                "Lawyer identity and Bar Council information.",
            },
            {
              title: "LITIGANT",
              body:
                "Party information and contact details.",
            },
            {
              title: "CASE",
              body:
                "Case title, type, status, filing date and court.",
            },
            {
              title: "HEARING",
              body:
                "Hearing date and summary.",
            },
            {
              title: "JUDGEMENT",
              body:
                "Outcome, date and decision description.",
            },
            {
              title: "LAW_SECTION",
              body:
                "Acts and sections associated with a case.",
            },
          ],
          visual: "database-schema",
        },

        {
          number: "03",
          label: "Case Lifecycle",
          title:
            "From filing to judgment.",
          body:
            "The application models a case as a sequence of state changes rather than a collection of unrelated database operations.",
          flow: {
            items: [
              "FILE CASE",
              "ONGOING",
              "SCHEDULE HEARING",
              "HEARING",
              "JUDGEMENT",
              "CLOSED",
            ],
          },
          cards: [
            {
              number: "01",
              title: "File a case",
              body:
                "FileNewCase creates the case, links it to a legal section, and establishes lawyer/litigant representation inside a transaction.",
            },
            {
              number: "02",
              title: "Schedule a hearing",
              body:
                "ScheduleNewHearing checks that the case is still Ongoing before creating the hearing and associating the judge.",
            },
            {
              number: "03",
              title: "Record judgment",
              body:
                "A judgment is associated with the case and judge. A trigger then changes the case status to Closed.",
            },
          ],
          statement:
            "Important state transitions are enforced by the database rather than existing only in the interface.",
          visual: "database-lifecycle",
        },

        {
          number: "04",
          label: "Database Logic",
          title:
            "Where the database does more than store data.",
          body:
            "The project uses transactions, stored procedures and triggers to keep important operations consistent and automate workflow behaviour.",
          cards: [
            {
              title: "Transactions",
              body:
                "Critical multi-step operations run inside transactions so failures can roll back instead of leaving partial records.",
            },
            {
              title: "Stored Procedures",
              body:
                "Operations such as FileNewCase, ScheduleNewHearing and AddJudgement are encapsulated inside reusable database procedures.",
            },
            {
              title: "Triggers",
              body:
                "A judgment insertion automatically changes the corresponding case status to Closed.",
            },
          ],
          visual: "database-logic",
        },

        {
          number: "05",
          label: "The Application",
          title:
            "A database system still needs a usable interface.",
          body:
            "The web application exposes the underlying relational system through a practical case-management interface. The frontend handles interaction while the backend manages API requests and database operations.",
          cards: [
            {
              title: "Case Management",
              body:
                "Register and track cases through their lifecycle.",
            },
            {
              title: "Court & Judge",
              body:
                "Manage court information and judge assignments.",
            },
            {
              title: "Lawyers & Litigants",
              body:
                "Maintain people and representation relationships.",
            },
            {
              title: "Hearings",
              body:
                "Schedule hearings and record updates.",
            },
            {
              title: "Judgments",
              body:
                "Store verdicts, dates and decision summaries.",
            },
            {
              title: "Dashboard",
              body:
                "Surface case statistics by type, status and timeline.",
            },
          ],
          visual: "database-app",
        },

        {
          number: "06",
          label: "The Takeaway",
          title:
            "The interface is only the surface.",
          body:
            "The interesting part of the project is translating a real judicial workflow into a structured relational system where relationships, constraints and state transitions are explicit.",
          statement:
            "A judicial workflow becomes manageable when its relationships, constraints and state transitions are explicit.",
          visual: "database-takeaway",
        },
      ],

      footer: {
        statement:
          "A real-world workflow becomes powerful when its relationships are explicit.",
        links: [
          {
            label: "View the Code",
            href:
              "https://github.com/imsachinlol/dbms_project_judicial_management_system",
          },
        ],
      },
    },
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find(
    (project) => project.slug === slug
  );
}