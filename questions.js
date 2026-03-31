const questionsDB = {
    "Web Development": {
        "Fundamentals": [
            {q: "What does HTML stand for?", opts: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Language", "Hyper Transfer Markup"], ans: 0},
            {q: "Which tag creates a hyperlink?", opts: ["<link>", "<a>", "<href>", "<url>"], ans: 1},
            {q: "CSS stands for?", opts: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style Sheets", "Code Style Sheets"], ans: 1},
            {q: "Which CSS property changes text color?", opts: ["text-color", "color", "font-color", "text-style"], ans: 1},
            {q: "How to declare a variable in JavaScript?", opts: ["var x = 5", "variable x = 5", "v x = 5", "declare x = 5"], ans: 0},
            {q: "Which is NOT a JavaScript data type?", opts: ["String", "Boolean", "Float", "Number"], ans: 2},
            {q: "HTML tag for the largest heading?", opts: ["<h6>", "<h1>", "<head>", "<heading>"], ans: 1},
            {q: "How to write a comment in HTML?", opts: ["// comment", "/* comment */", "<!-- comment -->", "# comment"], ans: 2},
            {q: "Which HTML tag creates an ordered list?", opts: ["<ul>", "<ol>", "<list>", "<dl>"], ans: 1},
            {q: "JavaScript file extension is?", opts: [".java", ".js", ".script", ".jscript"], ans: 1}
        ],
        "Intermediate": [
            {q: "What is the DOM?", opts: ["Data Object Model", "Document Object Model", "Digital Object Manager", "Document Oriented Markup"], ans: 1},
            {q: "Which method returns an element by its ID?", opts: ["getElementById()", "getElement()", "findById()", "selectId()"], ans: 0},
            {q: "Flexbox property to center items horizontally?", opts: ["align-center", "justify-content: center", "text-align: center", "flex-center"], ans: 1},
            {q: "What does === check in JavaScript?", opts: ["Assignment", "Value only", "Strict equality (value + type)", "Not equal"], ans: 2},
            {q: "Which is asynchronous in JavaScript?", opts: ["for loop", "setTimeout()", "if statement", "console.log()"], ans: 1},
            {q: "CSS box model components (outer to inner)?", opts: ["margin, border, padding, content", "border, margin, content, padding", "padding, margin, border, content", "content, padding, margin, border"], ans: 0},
            {q: "What does JSON stand for?", opts: ["JavaScript Object Notation", "Java Standard Output Notation", "JavaScript Network Object", "Java Object Node"], ans: 0},
            {q: "Difference between localStorage and sessionStorage?", opts: ["They are the same", "localStorage persists after browser close", "sessionStorage is more secure", "No practical difference"], ans: 1},
            {q: "Event bubbling means?", opts: ["Event propagates up the DOM tree", "Event goes down the DOM tree", "Event is cancelled", "Event runs twice"], ans: 0},
            {q: "What is a closure in JavaScript?", opts: ["A function with access to its outer scope variables", "A function that is closed/disabled", "A private function", "A self-invoking loop"], ans: 0}
        ],
        "Advanced": [
            {q: "What is the Virtual DOM?", opts: ["A real copy of the DOM", "An in-memory lightweight representation of the DOM", "A DOM backup", "A cloud-hosted DOM"], ans: 1},
            {q: "Promise.all() does what?", opts: ["Runs promises one by one", "Resolves when all promises resolve", "Rejects all promises", "Returns the first resolved promise"], ans: 1},
            {q: "What is webpack used for?", opts: ["A JavaScript framework", "A module bundler", "A CSS library", "A compiler for TypeScript only"], ans: 1},
            {q: "What does the useEffect dependency array control in React?", opts: ["When to re-render", "When the effect runs", "What data to fetch", "What state to update"], ans: 1},
            {q: "What is CORS?", opts: ["CSS naming convention", "Cross-Origin Resource Sharing", "Code Organization Standard", "Cookie Resource System"], ans: 1},
            {q: "What is debouncing?", opts: ["Limiting function calls to a fixed rate", "Delaying function execution until after user stops triggering it", "Running a function immediately", "Cancelling a function"], ans: 1},
            {q: "What is SSR in web development?", opts: ["Static Site Routing", "Server Side Rendering", "Synchronous Script Running", "Secure Server Response"], ans: 1},
            {q: "What are Web Workers?", opts: ["Server-side Node workers", "Background threads in the browser", "Service workers only", "DOM manipulation threads"], ans: 1},
            {q: "Critical rendering path order?", opts: ["DOM → CSSOM → Render Tree → Layout → Paint", "CSSOM → DOM → Paint", "Paint → Layout → DOM", "Render Tree → DOM → CSSOM"], ans: 0},
            {q: "What is lazy loading?", opts: ["Loading resources only when needed", "Loading everything upfront", "Slow loading intentionally", "Loading in the background always"], ans: 0}
        ],
        "Expert": [
            {q: "Tree shaking in bundlers removes?", opts: ["Dead/unused code", "CSS files", "Images", "Comments"], ans: 0},
            {q: "What is micro-frontend architecture?", opts: ["Small web pages", "Independently deployable frontend modules", "A microservice copy", "Mini single-page apps"], ans: 1},
            {q: "Service Worker lifecycle order?", opts: ["install → activate → fetch", "fetch → install → activate", "activate → install → fetch", "install → fetch → activate"], ans: 0},
            {q: "Hydration in SSR means?", opts: ["Adding water to server", "Attaching JS event listeners to server-rendered HTML", "Re-rendering the page", "Compiling HTML"], ans: 1},
            {q: "What is Shadow DOM used for?", opts: ["Dark theme implementation", "Encapsulated DOM subtrees for components", "DOM backup", "Virtual DOM replacement"], ans: 1},
            {q: "What is the Event Loop's microtask queue?", opts: ["Runs after macrotasks", "Runs before the next macrotask", "Same priority as setTimeout", "Never runs"], ans: 1},
            {q: "What does Intersection Observer API do?", opts: ["Detects when elements enter/exit the viewport", "Observes DOM mutations", "Tracks scroll position", "Detects click events"], ans: 0},
            {q: "Content Security Policy (CSP) prevents?", opts: ["SQL Injection", "XSS attacks", "CSRF attacks", "DDoS attacks"], ans: 1},
            {q: "What is code splitting?", opts: ["Breaking CSS into files", "Splitting JS bundle into smaller chunks loaded on demand", "Splitting HTML pages", "Dividing CSS classes"], ans: 1},
            {q: "React's reconciliation algorithm is called?", opts: ["Diffing", "Fiber", "Reactivity", "Hydration"], ans: 1}
        ],
        "Master": [
            {q: "Module Federation in webpack 5 enables?", opts: ["Sharing code/modules between separate apps at runtime", "Module lazy loading", "Code splitting only", "Tree shaking"], ans: 0},
            {q: "React Fiber architecture improves?", opts: ["State management", "Incremental/interruptible rendering", "Virtual DOM speed", "Component lifecycle"], ans: 1},
            {q: "WebAssembly (WASM) is best for?", opts: ["Replacing all JavaScript", "High-performance computation in the browser", "Styling pages", "DOM manipulation"], ans: 1},
            {q: "Islands architecture in web refers to?", opts: ["Isolated pages", "Selective hydration of interactive components", "Server components only", "Static site generation"], ans: 1},
            {q: "What is the View Transitions API?", opts: ["CSS page animations", "Browser API for smooth document/SPA navigations", "Route animations only", "Component transitions"], ans: 1},
            {q: "React Server Components differ from SSR by?", opts: ["Running on server with zero client JS", "Being faster SSR", "Using a different compiler", "Removing hydration"], ans: 0},
            {q: "The Speculation Rules API is used for?", opts: ["Prerendering/prefetching pages based on user behavior", "Predicting user actions", "Loading faster via CDN", "Caching rules"], ans: 0},
            {q: "What is resumability in Qwik?", opts: ["Resuming from server-rendered state without re-executing JS", "Fast re-rendering", "Lazy loading only", "Code splitting"], ans: 0},
            {q: "HTTP/3 uses which transport protocol?", opts: ["TCP", "UDP via QUIC", "WebSockets", "HTTP/2 extension"], ans: 1},
            {q: "What is a BFCache (Back/Forward Cache)?", opts: ["Browser disk cache", "Snapshot of page for instant back/forward navigation", "Big file cache", "Base URL cache"], ans: 1}
        ]
    },

    "Software Engineering": {
        "Fundamentals": [
            {q: "What is OOP?", opts: ["Object Oriented Programming", "Operational Optimized Programming", "Organized Output Programming", "Open Protocol Programming"], ans: 0},
            {q: "Which data structure uses LIFO?", opts: ["Queue", "Stack", "Array", "Linked List"], ans: 1},
            {q: "Binary search time complexity?", opts: ["O(n)", "O(log n)", "O(n²)", "O(1)"], ans: 1},
            {q: "What is inheritance in OOP?", opts: ["Reusing properties/methods from a parent class", "Creating new objects", "Hiding internal data", "Multiple function forms"], ans: 0},
            {q: "Difference between Array and Linked List?", opts: ["They are the same", "Array has contiguous memory and fixed size", "Linked List is always faster", "Array supports only integers"], ans: 1},
            {q: "What is encapsulation?", opts: ["Hiding implementation details inside a class", "Creating subclasses", "Method overriding", "Using loops"], ans: 0},
            {q: "Time complexity of linear search?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: 2},
            {q: "What is polymorphism?", opts: ["Same interface, different implementations", "Single rigid form", "Hiding data", "Creating objects"], ans: 0},
            {q: "Which is NOT a pillar of OOP?", opts: ["Encapsulation", "Inheritance", "Polymorphism", "Compilation"], ans: 3},
            {q: "Best case time complexity of bubble sort?", opts: ["O(n)", "O(n²)", "O(log n)", "O(1)"], ans: 0}
        ],
        "Intermediate": [
            {q: "Quick sort average case complexity?", opts: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], ans: 0},
            {q: "What is DFS?", opts: ["Breadth First Search", "Depth First Search", "Data Flow Search", "Direct File System"], ans: 1},
            {q: "Hash table collision handling strategies?", opts: ["Chaining only", "Linear probing only", "Quadratic probing only", "Chaining, linear probing, and quadratic probing"], ans: 3},
            {q: "Average BST search complexity?", opts: ["O(log n)", "O(n)", "O(1)", "O(n²)"], ans: 0},
            {q: "Heap data structure is based on?", opts: ["Linear structure", "Complete binary tree", "Graph", "Hash table"], ans: 1},
            {q: "Dijkstra's algorithm is used for?", opts: ["Sorting arrays", "Single-source shortest path", "String searching", "Hashing"], ans: 1},
            {q: "Merge sort space complexity?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: 2},
            {q: "What is a Trie?", opts: ["A balanced binary tree", "A prefix tree for string operations", "A hash table variant", "A type of queue"], ans: 1},
            {q: "Dynamic programming primarily solves problems with?", opts: ["Overlapping subproblems + optimal substructure", "Divide and conquer only", "Greedy choices only", "Backtracking"], ans: 0},
            {q: "BFS uses which data structure internally?", opts: ["Stack", "Queue", "Heap", "Array"], ans: 1}
        ],
        "Advanced": [
            {q: "AVL tree maintains balance by?", opts: ["Height difference of at most 1 between subtrees", "Height difference of at most 2", "Random rotations", "Weight balancing"], ans: 0},
            {q: "Red-Black tree is?", opts: ["A self-balancing BST with color properties", "A type of heap", "A Trie variant", "A hash table"], ans: 0},
            {q: "KMP algorithm solves?", opts: ["Array sorting", "Pattern matching in O(n+m)", "Graph traversal", "Hashing"], ans: 1},
            {q: "Topological sort works on?", opts: ["Directed Acyclic Graphs (DAG)", "Any graph type", "Trees only", "Cyclic graphs"], ans: 0},
            {q: "Bellman-Ford handles?", opts: ["Negative weight edges", "Only positive weights", "Unweighted graphs only", "Directed graphs only"], ans: 0},
            {q: "What is a Fenwick (Binary Indexed) Tree used for?", opts: ["Prefix sum queries in O(log n)", "Graph traversal", "String matching", "Sorting"], ans: 0},
            {q: "Segment tree supports range queries in?", opts: ["O(log n)", "O(n)", "O(1)", "O(n²)"], ans: 0},
            {q: "Rabin-Karp algorithm uses?", opts: ["Hashing for pattern matching", "DP for matching", "Greedy approach", "Backtracking"], ans: 0},
            {q: "Strongly connected components can be found using?", opts: ["Kosaraju's or Tarjan's algorithm", "Dijkstra only", "BFS only", "Prim's algorithm"], ans: 0},
            {q: "What is the SOLID principle 'S' stand for?", opts: ["Single Responsibility Principle", "Strict Object Principle", "State Driven Principle", "Service Layer Principle"], ans: 0}
        ],
        "Expert": [
            {q: "What is a persistent data structure?", opts: ["One that preserves all previous versions on update", "One that is very fast", "One stored in a database", "One that never changes"], ans: 0},
            {q: "Bloom filter may have?", opts: ["False positives but never false negatives", "False negatives but never false positives", "Both false positives and negatives", "Neither"], ans: 0},
            {q: "Skip list average search complexity?", opts: ["O(log n)", "O(n)", "O(1)", "O(n²)"], ans: 0},
            {q: "Fibonacci heap decrease-key operation is?", opts: ["O(1) amortized", "O(log n)", "O(n)", "O(n²)"], ans: 0},
            {q: "Ukkonen's algorithm constructs a suffix tree in?", opts: ["O(n) time", "O(n²) time", "O(n log n) time", "O(n³) time"], ans: 0},
            {q: "Union-Find with path compression and union by rank has near?", opts: ["O(α(n)) per operation (nearly O(1))", "O(log n)", "O(n)", "O(1) always"], ans: 0},
            {q: "What is the CAP theorem about?", opts: ["Consistency, Availability, Partition Tolerance trade-offs", "CPU, API, Processing model", "Cache, Access, Performance", "Nothing in software engineering"], ans: 0},
            {q: "Observer design pattern is used for?", opts: ["One-to-many dependency/event notification", "Creating objects", "Sorting data", "Database access"], ans: 0},
            {q: "What is eventual consistency in distributed systems?", opts: ["Data becomes consistent across nodes over time", "Data is always consistent", "Data is never consistent", "Consistency is optional"], ans: 0},
            {q: "What does the Factory design pattern do?", opts: ["Creates objects without specifying exact class", "Destroys unused objects", "Connects to database", "Handles UI events"], ans: 0}
        ],
        "Master": [
            {q: "In distributed systems, two-phase commit ensures?", opts: ["Atomic distributed transactions", "Fast replication", "Load balancing", "Eventual consistency"], ans: 0},
            {q: "What is a CRDT (Conflict-free Replicated Data Type)?", opts: ["Data structure that merges without conflicts in distributed systems", "A compressed data format", "A type of database index", "A sorting algorithm"], ans: 0},
            {q: "Paxos algorithm is used for?", opts: ["Consensus in distributed systems", "Shortest path calculation", "Sorting large datasets", "Hashing"], ans: 0},
            {q: "What is amortized analysis?", opts: ["Average cost per operation over a sequence of operations", "Worst-case single operation cost", "Memory usage analysis", "Space complexity"], ans: 0},
            {q: "FFT (Fast Fourier Transform) complexity is?", opts: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], ans: 0},
            {q: "Aho-Corasick automaton is used for?", opts: ["Multiple pattern string matching simultaneously", "Single pattern matching", "Graph traversal", "Sorting strings"], ans: 0},
            {q: "What is lock-free programming?", opts: ["Concurrent algorithms without mutex locks using atomic operations", "Code with no locking at all", "Single-threaded programming", "Database transaction control"], ans: 0},
            {q: "Manacher's algorithm finds?", opts: ["Longest palindromic substring in O(n)", "Shortest path in O(n)", "Sorted order in O(n)", "Hash collisions in O(n)"], ans: 0},
            {q: "What is tail-call optimization?", opts: ["Reusing stack frame for recursive tail calls", "Optimizing loops", "Reducing function arguments", "Inlining functions"], ans: 0},
            {q: "What problem does consistent hashing solve?", opts: ["Minimal remapping when nodes join/leave distributed systems", "Sorting hashed values", "Avoiding hash collisions", "Speeding up hash tables"], ans: 0}
        ]
    },

    "AI/ML": {
        "Fundamentals": [
            {q: "What is machine learning?", opts: ["Systems that learn patterns from data without explicit programming", "Writing rules manually for computers", "A programming language", "Hardware optimization"], ans: 0},
            {q: "Supervised learning requires?", opts: ["Labeled training data", "Unlabeled data only", "No data", "Only test data"], ans: 0},
            {q: "Overfitting means a model?", opts: ["Performs well on training data but poorly on new data", "Performs well on all data", "Fails to learn from training data", "Has too few parameters"], ans: 0},
            {q: "Linear regression is used to predict?", opts: ["Continuous numerical values", "Categories/classes", "Clusters", "Images"], ans: 0},
            {q: "K-means is a type of?", opts: ["Clustering algorithm", "Classification algorithm", "Regression algorithm", "Reinforcement learning"], ans: 0},
            {q: "What is a feature in ML?", opts: ["An input variable/column", "The output label", "The model itself", "The training algorithm"], ans: 0},
            {q: "What is the training set used for?", opts: ["Learning model parameters", "Final evaluation", "Hyperparameter tuning", "Data visualization"], ans: 0},
            {q: "Classification task outputs?", opts: ["Discrete class labels", "Continuous values", "Cluster centers", "Probability distributions only"], ans: 0},
            {q: "Underfitting means the model?", opts: ["Is too simple to capture patterns", "Is too complex", "Has too many parameters", "Memorizes training data"], ans: 0},
            {q: "What is the test set used for?", opts: ["Final unbiased performance evaluation", "Training the model", "Tuning hyperparameters", "Feature engineering"], ans: 0}
        ],
        "Intermediate": [
            {q: "A decision tree splits nodes by maximizing?", opts: ["Information gain or Gini impurity reduction", "Random selection", "Node height", "Data size"], ans: 0},
            {q: "Random Forest is?", opts: ["An ensemble of decision trees", "A single deep tree", "A linear model", "A type of SVM"], ans: 0},
            {q: "Gradient descent minimizes?", opts: ["The loss/cost function", "The number of features", "Training time", "Model size"], ans: 0},
            {q: "Learning rate too high can cause?", opts: ["Divergence, missing the minimum", "Faster convergence always", "Underfitting only", "Better accuracy"], ans: 0},
            {q: "Cross-validation is used to?", opts: ["Estimate model generalization performance", "Speed up training", "Select features", "Visualize data"], ans: 0},
            {q: "Precision = ?", opts: ["TP / (TP + FP)", "TP / (TP + FN)", "TN / (TN + FP)", "FP / (FP + TN)"], ans: 0},
            {q: "Recall = ?", opts: ["TP / (TP + FN)", "TP / (TP + FP)", "TN / (TN + FN)", "FN / (FN + TP)"], ans: 0},
            {q: "L2 regularization adds to the loss function?", opts: ["Sum of squared weights", "Sum of absolute weights", "Number of features", "Gradient magnitude"], ans: 0},
            {q: "PCA is used for?", opts: ["Dimensionality reduction", "Classification", "Clustering", "Regression"], ans: 0},
            {q: "SVM finds the?", opts: ["Maximum margin hyperplane between classes", "Nearest cluster center", "Best decision tree split", "Optimal learning rate"], ans: 0}
        ],
        "Advanced": [
            {q: "CNN is primarily used for?", opts: ["Image recognition and computer vision tasks", "Time series only", "NLP only", "Tabular data only"], ans: 0},
            {q: "ReLU activation function is?", opts: ["max(0, x)", "1 / (1 + e^-x)", "tanh(x)", "(e^x - e^-x) / (e^x + e^-x)"], ans: 0},
            {q: "Dropout is used to?", opts: ["Prevent overfitting by randomly deactivating neurons during training", "Speed up training", "Increase model capacity", "Reduce underfitting"], ans: 0},
            {q: "Batch normalization helps by?", opts: ["Normalizing layer inputs to stabilize and speed up training", "Normalizing final outputs only", "Reducing batch size", "Removing outliers"], ans: 0},
            {q: "LSTM solves what problem of vanilla RNNs?", opts: ["Vanishing gradient problem for long sequences", "Exploding gradient only", "Slow training speed", "Memory usage"], ans: 0},
            {q: "Word2Vec produces?", opts: ["Dense vector representations (embeddings) for words", "Sentence summaries", "Document classifications", "Image features"], ans: 0},
            {q: "The attention mechanism in neural networks?", opts: ["Weighs input parts by relevance to the current task", "Randomly selects inputs", "Averages all inputs equally", "Ignores less relevant parts"], ans: 0},
            {q: "A GAN consists of?", opts: ["A generator and a discriminator competing", "Only a generator", "Only a discriminator", "Three networks"], ans: 0},
            {q: "Transfer learning reuses?", opts: ["Pretrained model weights on a new related task", "Training data from old tasks", "Hyperparameters only", "Loss functions only"], ans: 0},
            {q: "Adam optimizer combines?", opts: ["Momentum and RMSprop (adaptive learning rates)", "SGD and Momentum only", "Only momentum", "Only RMSprop"], ans: 0}
        ],
        "Expert": [
            {q: "The Transformer architecture's key innovation is?", opts: ["Self-attention mechanism replacing recurrence", "CNN layers replacing dense layers", "Larger batch sizes", "New activation functions"], ans: 0},
            {q: "BERT is pretrained using?", opts: ["Masked language modeling and next sentence prediction", "Only next word prediction", "Labeled classification data", "Reinforcement learning"], ans: 0},
            {q: "GPT models use which attention type?", opts: ["Causal (masked) self-attention", "Bidirectional self-attention", "Cross-attention only", "No attention"], ans: 0},
            {q: "Few-shot learning enables models to?", opts: ["Generalize from very few labeled examples", "Train on massive datasets faster", "Skip training entirely", "Use unsupervised data only"], ans: 0},
            {q: "Diffusion models generate images by?", opts: ["Iteratively denoising from Gaussian noise", "Growing images pixel by pixel", "Decoding a latent code directly", "Using GANs internally"], ans: 0},
            {q: "Reinforcement learning uses what to guide learning?", opts: ["A reward signal from the environment", "Labeled training data", "Cluster assignments", "Gradient of loss function"], ans: 0},
            {q: "Neural Architecture Search (NAS) automates?", opts: ["Finding optimal neural network architectures", "Finding optimal learning rates", "Dataset cleaning", "Feature selection"], ans: 0},
            {q: "What is contrastive learning?", opts: ["Learning representations by comparing similar and dissimilar pairs", "Comparing model predictions", "Contrastive training data augmentation", "Adversarial training"], ans: 0},
            {q: "Meta-learning ('learning to learn') helps models?", opts: ["Quickly adapt to new tasks with few examples", "Train faster on large datasets", "Avoid overfitting always", "Reduce model size"], ans: 0},
            {q: "Policy gradient methods in RL optimize?", opts: ["The policy directly using reward signals", "The value function only", "Q-values using Bellman equation", "Model architecture"], ans: 0}
        ],
        "Master": [
            {q: "RLHF (Reinforcement Learning from Human Feedback) is used to?", opts: ["Align LLM outputs with human preferences", "Speed up LLM training", "Reduce model size", "Improve tokenization"], ans: 0},
            {q: "LoRA fine-tuning works by?", opts: ["Adding low-rank trainable matrices to frozen pretrained weights", "Fully retraining the model", "Only retraining the last layer", "Pruning weights"], ans: 0},
            {q: "Quantization reduces?", opts: ["Model size and inference cost by lowering precision", "Training time only", "Dataset size", "Loss function complexity"], ans: 0},
            {q: "Knowledge distillation transfers knowledge from?", opts: ["A large teacher model to a smaller student model", "Student to teacher", "Dataset to model", "One domain to another"], ans: 0},
            {q: "Mixture of Experts (MoE) architecture uses?", opts: ["Multiple specialized sub-networks with a gating mechanism", "One large network only", "Ensemble voting", "Multiple discriminators"], ans: 0},
            {q: "Sparse Transformers improve efficiency by?", opts: ["Using sparse attention patterns instead of full attention", "Removing attention layers", "Using smaller embeddings", "Reducing layers"], ans: 0},
            {q: "Chain-of-thought prompting improves LLM?", opts: ["Multi-step reasoning by showing intermediate steps", "Speed of inference", "Context window size", "Tokenization quality"], ans: 0},
            {q: "Retrieval-Augmented Generation (RAG) combines?", opts: ["Vector retrieval with language model generation", "Two language models", "CNN and Transformer", "Classification and generation"], ans: 0},
            {q: "Constitutional AI (Anthropic) trains models to be?", opts: ["Safe and helpful using a set of principles", "Faster at inference", "Smaller in size", "Better at coding only"], ans: 0},
            {q: "What does model pruning do?", opts: ["Removes unimportant weights to reduce model size", "Adds parameters for better accuracy", "Changes the loss function", "Increases model depth"], ans: 0}
        ]
    },

    "Data Science & Analytics": {
        "Fundamentals": [
            {q: "What is data science primarily concerned with?", opts: ["Extracting insights and knowledge from structured and unstructured data", "Writing web applications", "Managing databases only", "Hardware optimization"], ans: 0},
            {q: "What does EDA stand for?", opts: ["Exploratory Data Analysis", "Extended Data Application", "Exported Data Array", "Embedded Data Architecture"], ans: 0},
            {q: "Which Python library is used for data manipulation?", opts: ["Pandas", "Matplotlib", "Scikit-learn", "TensorFlow"], ans: 0},
            {q: "A DataFrame in pandas is?", opts: ["A 2D labeled table with rows and columns", "A 1D series only", "A NumPy array", "A SQL database"], ans: 0},
            {q: "What does SQL SELECT statement do?", opts: ["Retrieves data from a table", "Deletes rows", "Updates values", "Creates a new table"], ans: 0},
            {q: "Mean is?", opts: ["Sum of values divided by count", "Middle value when sorted", "Most frequent value", "Difference between max and min"], ans: 0},
            {q: "What is a null value in data?", opts: ["A missing or unknown value", "Zero value", "Negative value", "Empty string only"], ans: 0},
            {q: "Bar chart is best for?", opts: ["Comparing categorical data", "Showing time series trends", "Displaying correlation", "Showing distributions"], ans: 0},
            {q: "What is data cleaning?", opts: ["Fixing errors, handling missing values and inconsistencies", "Deleting all data", "Sorting data", "Backing up data"], ans: 0},
            {q: "Histogram shows?", opts: ["Distribution/frequency of a numerical variable", "Categorical comparisons", "Relationships between two variables", "Ranked items"], ans: 0}
        ],
        "Intermediate": [
            {q: "Standard deviation measures?", opts: ["Spread/variability of data around the mean", "The average value", "The most frequent value", "The middle value"], ans: 0},
            {q: "Correlation coefficient ranges from?", opts: ["-1 to +1", "0 to 1", "-100 to +100", "0 to infinity"], ans: 0},
            {q: "SQL GROUP BY is used to?", opts: ["Aggregate data by category", "Sort results", "Filter rows", "Join tables"], ans: 0},
            {q: "What is a box plot used for?", opts: ["Showing distribution, median, IQR and outliers", "Comparing categories", "Showing trends over time", "Displaying proportions"], ans: 0},
            {q: "Outlier detection can use?", opts: ["IQR method or Z-score", "Mean only", "Median only", "Count only"], ans: 0},
            {q: "What does VLOOKUP do in Excel?", opts: ["Looks up a value in a column and returns a value from the same row", "Counts values", "Sums a range", "Filters data"], ans: 0},
            {q: "A pivot table is used for?", opts: ["Summarizing and aggregating data dynamically", "Storing raw data", "Creating charts", "Writing SQL queries"], ans: 0},
            {q: "Feature engineering means?", opts: ["Creating new informative features from raw data", "Selecting a model architecture", "Tuning hyperparameters", "Evaluating model performance"], ans: 0},
            {q: "Scatter plot is used to show?", opts: ["Relationship/correlation between two numerical variables", "Frequency distribution", "Categorical comparisons", "Time series"], ans: 0},
            {q: "What is data normalization?", opts: ["Scaling features to a common range (e.g., 0–1)", "Removing duplicates", "Sorting data", "Joining tables"], ans: 0}
        ],
        "Advanced": [
            {q: "A/B testing is used to?", opts: ["Compare two variants to determine which performs better statistically", "Test software bugs", "Analyze historical trends", "Create visualizations"], ans: 0},
            {q: "Time series forecasting models include?", opts: ["ARIMA, Prophet, LSTM", "Linear regression only", "K-means only", "Decision trees only"], ans: 0},
            {q: "What is the bias-variance tradeoff?", opts: ["Balancing underfitting (high bias) vs overfitting (high variance)", "Tradeoff between speed and accuracy", "Memory vs computation tradeoff", "Data size vs model size"], ans: 0},
            {q: "Tableau is primarily used for?", opts: ["Interactive data visualization and business intelligence dashboards", "Machine learning model building", "Database management", "Statistical testing"], ans: 0},
            {q: "What is a confusion matrix?", opts: ["Table showing TP, TN, FP, FN for classification models", "A correlation matrix", "A feature importance table", "A data summary table"], ans: 0},
            {q: "SQL window functions like ROW_NUMBER() work?", opts: ["Over a partition of rows without collapsing them like GROUP BY", "Same as GROUP BY", "Like WHERE clause", "On columns only"], ans: 0},
            {q: "What is data imputation?", opts: ["Filling missing values with estimated values", "Deleting missing rows", "Duplicating rows", "Creating new columns"], ans: 0},
            {q: "Power BI uses DAX for?", opts: ["Writing custom calculations and measures", "Data ingestion", "Database creation", "Python scripting only"], ans: 0},
            {q: "What is cohort analysis?", opts: ["Tracking behavior of groups sharing a common characteristic over time", "Analyzing individual users", "Clustering customers", "SQL query optimization"], ans: 0},
            {q: "Chi-square test is used to?", opts: ["Test independence between two categorical variables", "Compare means of two groups", "Measure correlation", "Calculate variance"], ans: 0}
        ],
        "Expert": [
            {q: "What is the curse of dimensionality?", opts: ["Performance degrades as number of features grows without more data", "More dimensions always improve models", "Curse refers to slow computation only", "It only affects neural networks"], ans: 0},
            {q: "Bayesian inference updates?", opts: ["Prior beliefs with new evidence to get posterior probability", "Only uses training data", "Likelihood functions only", "Model weights directly"], ans: 0},
            {q: "What is SHAP used for?", opts: ["Explaining individual model predictions using game theory", "Training faster models", "Hyperparameter tuning", "Data visualization"], ans: 0},
            {q: "Gradient boosting builds models?", opts: ["Sequentially, each correcting errors of the previous", "In parallel like random forests", "Using a single deep tree", "Randomly"], ans: 0},
            {q: "What is a data pipeline?", opts: ["Automated workflow to ingest, transform, and load data", "A type of chart", "A SQL query", "A dashboard"], ans: 0},
            {q: "Hypothesis testing uses p-value to?", opts: ["Determine if results are statistically significant", "Measure correlation", "Calculate mean", "Test model accuracy"], ans: 0},
            {q: "What is OLAP vs OLTP?", opts: ["OLAP for analytical queries, OLTP for transactional operations", "They are the same", "OLTP is for analytics", "OLAP is for transactions"], ans: 0},
            {q: "What is data warehousing?", opts: ["Central repository storing integrated historical data for analysis", "Real-time data storage", "Data backup only", "A type of database index"], ans: 0},
            {q: "Seaborn in Python is used for?", opts: ["Statistical data visualization built on Matplotlib", "Machine learning models", "Data ingestion", "SQL queries"], ans: 0},
            {q: "What is Simpson's Paradox?", opts: ["A trend appears in groups but reverses when groups are combined", "Two datasets look identical but differ", "A visualization illusion", "A data duplication issue"], ans: 0}
        ],
        "Master": [
            {q: "What is a data lakehouse?", opts: ["Combines data lake flexibility with data warehouse structure", "A large data lake only", "A type of warehouse", "A cloud storage system"], ans: 0},
            {q: "Delta Lake provides?", opts: ["ACID transactions on data lakes using Parquet files", "A faster SQL engine", "Real-time streaming only", "A visualization tool"], ans: 0},
            {q: "What is feature store in MLOps?", opts: ["Centralized repository for storing and serving ML features", "Model training infrastructure", "A data warehouse", "A visualization platform"], ans: 0},
            {q: "Causal inference differs from correlation by?", opts: ["Determining if X actually causes Y, not just correlates", "Being faster to compute", "Using larger datasets", "Using different charts"], ans: 0},
            {q: "What is the Medallion Architecture (Bronze/Silver/Gold)?", opts: ["Data organization layers: raw, cleaned, aggregated", "Three types of databases", "Three cloud providers", "A machine learning pipeline"], ans: 0},
            {q: "Z-test vs T-test: T-test is preferred when?", opts: ["Population standard deviation is unknown and sample is small", "Sample size is very large", "Data is categorical", "Population is known"], ans: 0},
            {q: "What is concept drift in production ML models?", opts: ["Statistical properties of input data change over time, degrading performance", "Model code is outdated", "Training data is too old", "Hyperparameters change"], ans: 0},
            {q: "Spark is preferred over Pandas for?", opts: ["Processing distributed large-scale data that doesn't fit in memory", "Small dataset operations", "Data visualization", "Model training only"], ans: 0},
            {q: "What does ETL stand for?", opts: ["Extract, Transform, Load", "Evaluate, Test, Launch", "Export, Transfer, Log", "Edit, Track, Load"], ans: 0},
            {q: "What is Monte Carlo simulation?", opts: ["Using random sampling to estimate outcomes for complex problems", "A deterministic algorithm", "A sorting technique", "A graph traversal method"], ans: 0}
        ]
    },

    "App Development": {
        "Fundamentals": [
            {q: "What does APK stand for in Android?", opts: ["Android Package Kit", "Application Program Key", "Android Program Kit", "App Package Kernel"], ans: 0},
            {q: "iOS apps are primarily written in?", opts: ["Swift or Objective-C", "Java or Kotlin", "Python", "JavaScript only"], ans: 0},
            {q: "React Native allows you to?", opts: ["Build cross-platform mobile apps using JavaScript/React", "Build only Android apps", "Build only iOS apps", "Build web apps only"], ans: 0},
            {q: "What is an Activity in Android development?", opts: ["A single screen with a user interface", "A background service", "A database component", "A network call"], ans: 0},
            {q: "Kotlin is the preferred language for?", opts: ["Android development", "iOS development", "Web development", "Machine learning"], ans: 0},
            {q: "What is a simulator vs emulator?", opts: ["Simulator mimics behavior, emulator replicates the hardware", "They are the same", "Emulator is for web only", "Simulator is slower"], ans: 0},
            {q: "In React Native, StyleSheet is used for?", opts: ["Styling components using a CSS-like syntax", "Navigation between screens", "State management", "API calls"], ans: 0},
            {q: "What is the App Store for?", opts: ["Distributing iOS apps", "Distributing Android apps", "Distributing web apps", "Both iOS and Android apps"], ans: 0},
            {q: "What is Xcode?", opts: ["Apple's IDE for iOS/macOS development", "Google's IDE for Android", "A code editor for React Native", "A JavaScript framework"], ans: 0},
            {q: "What is Android Studio?", opts: ["Official IDE for Android app development", "Apple's IDE", "A JavaScript editor", "A database tool"], ans: 0}
        ],
        "Intermediate": [
            {q: "What is the lifecycle method called when an Android Activity is first created?", opts: ["onCreate()", "onStart()", "onResume()", "onInit()"], ans: 0},
            {q: "In React Native, FlatList is used for?", opts: ["Rendering large scrollable lists efficiently", "Navigation", "Styling", "API calls"], ans: 0},
            {q: "What is AsyncStorage in React Native?", opts: ["Persistent key-value storage for mobile", "In-memory cache", "Network storage", "SQL database"], ans: 0},
            {q: "What is ViewModel in Android (Jetpack)?", opts: ["Holds UI-related data that survives configuration changes", "Renders UI elements", "Handles navigation", "Manages network calls"], ans: 0},
            {q: "Swift's optional type is used for?", opts: ["Variables that may or may not have a value", "Faster computation", "Network calls", "UI animations"], ans: 0},
            {q: "What is React Native's bridge?", opts: ["Communication layer between JS and native code", "Navigation library", "State management tool", "Styling system"], ans: 0},
            {q: "Jetpack Compose is?", opts: ["Android's modern declarative UI framework", "A navigation library", "A database ORM", "A testing framework"], ans: 0},
            {q: "What is deep linking in mobile apps?", opts: ["URL that opens a specific screen in the app", "Fast database access", "Background data sync", "Push notifications"], ans: 0},
            {q: "What is CocoaPods used for?", opts: ["iOS dependency management", "Android dependency management", "React Native bundling", "App deployment"], ans: 0},
            {q: "What is Expo in React Native?", opts: ["A framework/toolchain simplifying React Native development", "A testing library", "A UI component library", "A state manager"], ans: 0}
        ],
        "Advanced": [
            {q: "What is Room database in Android?", opts: ["SQLite abstraction layer with compile-time query verification", "A cloud database", "A NoSQL database", "A key-value store"], ans: 0},
            {q: "What is SwiftUI?", opts: ["Apple's declarative UI framework for all Apple platforms", "A Swift testing framework", "An Objective-C replacement only", "A React Native alternative"], ans: 0},
            {q: "React Navigation vs React Native Navigation?", opts: ["React Navigation is JS-based, RNN uses native modules", "They are identical", "RNN is slower", "React Navigation is faster always"], ans: 0},
            {q: "What is push notification in mobile?", opts: ["Server-initiated message delivered to a device", "User-triggered alert", "In-app message only", "Email notification"], ans: 0},
            {q: "What is the purpose of ProGuard/R8 in Android?", opts: ["Code shrinking, obfuscation and optimization", "Database management", "UI testing", "Network security"], ans: 0},
            {q: "Redux in React Native manages?", opts: ["Global application state", "Navigation", "UI styling", "Network requests only"], ans: 0},
            {q: "What is App Transport Security (ATS) in iOS?", opts: ["Forces HTTPS connections for security", "Encrypts local storage", "Controls app permissions", "Manages push notifications"], ans: 0},
            {q: "What is Kotlin Coroutines used for?", opts: ["Asynchronous programming with sequential-looking code", "UI layout", "Database schema", "Testing"], ans: 0},
            {q: "What is Hermes in React Native?", opts: ["Lightweight JS engine optimized for React Native", "A navigation library", "A UI component library", "A state manager"], ans: 0},
            {q: "What is the difference between process and thread in mobile?", opts: ["Process has own memory space, threads share memory within a process", "They are the same", "Thread has own memory", "Process is faster always"], ans: 0}
        ],
        "Expert": [
            {q: "What is Flutter's rendering approach?", opts: ["Custom rendering engine (Skia/Impeller) independent of platform UI", "Uses native UI components like React Native", "Renders via WebView", "Uses HTML/CSS"], ans: 0},
            {q: "What is App Clips (iOS) / Instant Apps (Android)?", opts: ["Lightweight app fragments usable without full installation", "Demo versions of apps", "Beta testing programs", "Paid app features"], ans: 0},
            {q: "What is dependency injection in mobile apps?", opts: ["Providing dependencies from outside rather than creating them internally", "Importing libraries", "Installing packages", "Using global variables"], ans: 0},
            {q: "What is ARCore / ARKit used for?", opts: ["Augmented Reality experiences on Android/iOS", "Artificial intelligence features", "App analytics", "Push notifications"], ans: 0},
            {q: "What is Mobile DevOps?", opts: ["CI/CD pipelines for mobile app build, test and release", "Development methodology", "Debugging approach", "UI testing only"], ans: 0},
            {q: "What is offline-first architecture in mobile?", opts: ["Apps work fully without internet, syncing when connected", "Apps that block internet access", "Apps that cache only images", "Apps that use local storage only for settings"], ans: 0},
            {q: "What is WebSocket used for in mobile apps?", opts: ["Real-time bidirectional communication", "REST API calls", "Push notifications only", "File uploads"], ans: 0},
            {q: "What is the purpose of code signing in iOS?", opts: ["Verifying app identity and integrity for distribution", "Encrypting app data", "Obfuscating source code", "Compressing the app"], ans: 0},
            {q: "What is memory leak in mobile apps?", opts: ["Allocated memory not released, causing app slowdowns/crashes", "Too much RAM installed", "App using too much network", "Slow rendering"], ans: 0},
            {q: "What is TestFlight used for?", opts: ["Beta testing iOS apps before App Store release", "Unit testing Swift code", "Android testing", "Performance profiling"], ans: 0}
        ],
        "Master": [
            {q: "What is the New Architecture in React Native?", opts: ["JSI, Fabric, TurboModules replacing the old bridge", "A new JavaScript engine", "New navigation system", "New state management"], ans: 0},
            {q: "What is Kotlin Multiplatform Mobile (KMM)?", opts: ["Share business logic between Android and iOS using Kotlin", "Build Android apps in Swift", "Cross-platform UI framework", "A React Native competitor with Kotlin"], ans: 0},
            {q: "What is Over-the-Air (OTA) update in React Native?", opts: ["Updating JS bundle without App Store resubmission", "Updating the native code remotely", "Background app refresh", "Push notification update"], ans: 0},
            {q: "What is App Store Optimization (ASO)?", opts: ["Improving app visibility and downloads in app stores", "Optimizing app performance", "Reducing app size", "Improving app security"], ans: 0},
            {q: "What is the Composition API purpose in mobile state management?", opts: ["Better code reuse and organization by logic concern", "Replacing Redux entirely", "Faster rendering", "Smaller bundle size"], ans: 0},
            {q: "What is background app refresh?", opts: ["App updates content periodically in the background", "App restarts automatically", "App downloads updates", "App sends push notifications"], ans: 0},
            {q: "What is the purpose of signing certificates in Android?", opts: ["Identifies the developer and enables Play Store updates", "Encrypts user data", "Speeds up builds", "Reduces APK size"], ans: 0},
            {q: "What is Biometric Authentication API used for?", opts: ["Fingerprint/Face ID login in mobile apps", "Password strength checking", "Two-factor authentication via SMS", "OAuth login"], ans: 0},
            {q: "What is the purpose of gradle in Android?", opts: ["Build automation and dependency management", "UI layout system", "Database ORM", "Testing framework"], ans: 0},
            {q: "What is cold start vs warm start in mobile?", opts: ["Cold start: process not in memory; Warm start: process in memory, activity recreated", "Cold: slow device, Warm: fast device", "Cold: background, Warm: foreground", "Cold: first install, Warm: update"], ans: 0}
        ]
    },

    "UI/UX Design": {
        "Fundamentals": [
            {q: "What does UX stand for?", opts: ["User Experience", "Unified Exchange", "Usability Extension", "User Export"], ans: 0},
            {q: "What is a wireframe?", opts: ["Low-fidelity structural blueprint of a UI layout", "Final visual design", "Functional prototype", "Color scheme document"], ans: 0},
            {q: "Figma is primarily used for?", opts: ["UI/UX design and prototyping", "Coding interfaces", "Database design", "Video editing"], ans: 0},
            {q: "What is a prototype in UX?", opts: ["Interactive simulation of the final product for testing", "The final product", "A low-fidelity sketch", "A user survey"], ans: 0},
            {q: "User research is conducted to?", opts: ["Understand user needs, behaviors and pain points", "Test code quality", "Design color schemes", "Write documentation"], ans: 0},
            {q: "What is typography in UI design?", opts: ["Art of arranging text to make it readable and visually appealing", "The type of font files used", "The size of buttons only", "Color of text only"], ans: 0},
            {q: "What is white space (negative space) in design?", opts: ["Empty space between elements that improves readability", "White-colored backgrounds only", "Unused screen area that should be filled", "Background color"], ans: 0},
            {q: "What is a user persona?", opts: ["Fictional representation of a target user group", "An actual user interview", "A user account", "A design component"], ans: 0},
            {q: "What are the primary colors in RGB?", opts: ["Red, Green, Blue", "Red, Yellow, Blue", "Cyan, Magenta, Yellow", "Orange, Purple, Green"], ans: 0},
            {q: "What is a CTA (Call to Action)?", opts: ["A button or link prompting user to take a specific action", "A type of animation", "A navigation menu", "A color palette"], ans: 0}
        ],
        "Intermediate": [
            {q: "What is a design system?", opts: ["A collection of reusable components, guidelines and standards", "A design software", "A color palette only", "A set of fonts"], ans: 0},
            {q: "What is usability testing?", opts: ["Observing real users interact with a product to find issues", "Testing code for bugs", "Checking visual design quality", "Performance testing"], ans: 0},
            {q: "What is the F-pattern in web reading?", opts: ["Users scan content in an F-shaped pattern, focusing on top and left", "Eyes move in a figure-8", "Users read every word left to right", "Users look at images first always"], ans: 0},
            {q: "What is information architecture (IA)?", opts: ["Organizing and structuring content for findability", "Database architecture", "Server architecture", "Code organization"], ans: 0},
            {q: "Auto Layout in Figma is used for?", opts: ["Creating responsive, adaptive components that resize automatically", "Adding animations", "Importing assets", "Creating grids manually"], ans: 0},
            {q: "What is a heuristic evaluation?", opts: ["Expert review of UI against usability principles", "User testing with participants", "A/B testing method", "Analytics review"], ans: 0},
            {q: "What is the Gestalt principle of Proximity?", opts: ["Elements close together are perceived as a group", "Similar elements appear related", "Eyes follow lines and curves", "Enclosed areas are seen as figures"], ans: 0},
            {q: "What is a responsive design?", opts: ["UI adapts to different screen sizes and devices", "Fast-loading design", "Design that responds to clicks", "Interactive animations"], ans: 0},
            {q: "Color contrast ratio for accessibility (WCAG AA) should be at least?", opts: ["4.5:1 for normal text", "2:1 for all text", "3:1 for all text", "7:1 for all text"], ans: 0},
            {q: "What is card sorting in UX research?", opts: ["Users organize topics into groups to improve navigation structure", "Ranking design options", "Sorting cards in a card game", "Organizing user feedback"], ans: 0}
        ],
        "Advanced": [
            {q: "What is the Fitts' Law in UI design?", opts: ["Time to acquire a target depends on distance and size of target", "Bigger is always better", "Color determines click accuracy", "Speed of animation affects clicks"], ans: 0},
            {q: "What is a design token?", opts: ["Named variable storing design decisions (color, spacing, typography)", "A payment token", "A Figma feature", "An icon library"], ans: 0},
            {q: "What is cognitive load in UX?", opts: ["Mental effort required to use an interface", "Server processing load", "Animation speed", "Number of UI components"], ans: 0},
            {q: "What is atomic design methodology?", opts: ["Building UI from atoms → molecules → organisms → templates → pages", "Building UI from top to bottom", "A design system for atoms/chemistry", "Mobile-first design approach"], ans: 0},
            {q: "What is a journey map in UX?", opts: ["Visual story of a user's experience with a product over time", "A navigation map", "A sitemap", "An information architecture diagram"], ans: 0},
            {q: "What is progressive disclosure?", opts: ["Showing only necessary information, revealing more as needed", "Loading content progressively", "Animating UI elements", "Showing all features upfront"], ans: 0},
            {q: "What are micro-interactions?", opts: ["Small animations/feedback responses to user actions (e.g., like button)", "Small UI components", "Micro-sized fonts", "Tiny buttons"], ans: 0},
            {q: "What is an accessibility audit?", opts: ["Evaluating if a product meets WCAG standards for all users", "Checking design quality", "Reviewing color schemes", "Testing performance"], ans: 0},
            {q: "What is component-driven design?", opts: ["Building UI from reusable, isolated components", "Designing individual screens only", "Top-down page design", "Mobile-first design"], ans: 0},
            {q: "What is an affinity diagram?", opts: ["Grouping research insights into themes to find patterns", "A diagram showing user flows", "An information architecture map", "A type of wireframe"], ans: 0}
        ],
        "Expert": [
            {q: "What is a design sprint?", opts: ["5-day structured process to solve design problems and test prototypes", "A fast UI delivery method", "An agile sprint for designers", "A rapid prototyping tool"], ans: 0},
            {q: "What is emotional design (Don Norman)?", opts: ["Design addressing visceral, behavioral, and reflective levels", "Making users feel happy", "Adding decorative elements", "Using color psychology only"], ans: 0},
            {q: "What is zero UI?", opts: ["Interfaces with minimal/no visible UI, using voice/gesture/AI", "A design with no elements", "All-white design", "Command-line only interface"], ans: 0},
            {q: "What is motion design's role in UX?", opts: ["Communicating state changes, guiding attention, and providing feedback", "Making apps look impressive only", "Slowing down interactions for effect", "Replacing static UI"], ans: 0},
            {q: "What is a design critique?", opts: ["Structured feedback session evaluating designs against goals", "Negative review of a design", "A comparison of two designs", "User testing session"], ans: 0},
            {q: "What is data-informed vs data-driven design?", opts: ["Data-informed uses data as one input; data-driven lets data solely decide", "They are the same", "Data-driven is better always", "Data-informed ignores data"], ans: 0},
            {q: "What is inclusive design?", opts: ["Designing for diverse abilities and contexts from the start", "Designing for majority users only", "Making designs colorful for all", "Adding accessibility features as an afterthought"], ans: 0},
            {q: "What is a service blueprint?", opts: ["Diagram showing frontstage/backstage interactions in a service", "A design system document", "A wireframe for services", "An API documentation"], ans: 0},
            {q: "What is the peak-end rule in UX?", opts: ["People judge experiences by their peak and end moments, not average", "Users remember the first impression only", "Long experiences are rated higher", "All moments are equally important"], ans: 0},
            {q: "What is dark pattern in UX?", opts: ["Deceptive UI tricks that manipulate users against their interests", "Dark-themed UI", "Night mode design", "High contrast accessibility design"], ans: 0}
        ],
        "Master": [
            {q: "What is generative research vs evaluative research?", opts: ["Generative discovers new insights; evaluative tests existing solutions", "They are the same type of research", "Evaluative comes first always", "Generative only uses surveys"], ans: 0},
            {q: "What is a mental model in UX?", opts: ["User's internal understanding of how a system works", "The designer's design framework", "A psychological test", "A wireframe approach"], ans: 0},
            {q: "What is Hick's Law?", opts: ["Decision time increases with number and complexity of choices", "Bigger buttons are always better", "Simple designs are always faster", "Color affects all decisions"], ans: 0},
            {q: "What is the role of semiotics in UI design?", opts: ["Study of signs and symbols and how they communicate meaning", "The science of screen sizing", "Typography rules", "Animation principles"], ans: 0},
            {q: "What is speculative design?", opts: ["Using design to explore and provoke thought about future scenarios", "Guessing what users want", "Prototyping without user research", "Designing without requirements"], ans: 0},
            {q: "What is Jobs To Be Done (JTBD) framework?", opts: ["People hire products to do specific jobs, focus on the job not the user", "Task analysis framework", "User story format", "Job description template"], ans: 0},
            {q: "What is the role of haptics in mobile UX?", opts: ["Physical touch feedback that enhances interactions", "Graphics optimization", "Sound design", "Color feedback"], ans: 0},
            {q: "What is a multimodal interface?", opts: ["Interface combining multiple interaction modes (touch, voice, gesture)", "Multi-page design", "Multiple layout options", "Multi-language support"], ans: 0},
            {q: "What is the difference between UX writing and copywriting?", opts: ["UX writing guides users through UI; copywriting persuades or markets", "They are the same", "Copywriting is for UI text", "UX writing is for marketing"], ans: 0},
            {q: "What is contextual inquiry in UX research?", opts: ["Observing and interviewing users in their natural environment while they work", "Online survey method", "Lab usability testing", "Focus group discussion"], ans: 0}
        ]
    },

    "DevOps": {
        "Fundamentals": [
            {q: "What does DevOps combine?", opts: ["Development and Operations practices for faster delivery", "Design and Operations", "Development and QA only", "Design and Development"], ans: 0},
            {q: "What is CI/CD?", opts: ["Continuous Integration and Continuous Delivery/Deployment", "Code Integration and Code Deployment", "Container Integration/Deployment", "Continuous Improvement/Development"], ans: 0},
            {q: "What is Docker used for?", opts: ["Containerizing applications for consistent deployment", "Virtual machine management", "Monitoring applications", "Load balancing"], ans: 0},
            {q: "What is version control?", opts: ["Tracking changes to code over time", "Controlling software versions for users", "Managing software licenses", "Testing different versions"], ans: 0},
            {q: "What is a pipeline in DevOps?", opts: ["Automated sequence of steps to build, test and deploy code", "Network infrastructure", "Data processing workflow", "Server configuration"], ans: 0},
            {q: "Git push sends code to?", opts: ["Remote repository", "Local repository only", "Production server", "Testing environment"], ans: 0},
            {q: "What is infrastructure as code (IaC)?", opts: ["Managing infrastructure through config files and code", "Coding on infrastructure", "Building apps without servers", "Hardware programming"], ans: 0},
            {q: "What is a build artifact?", opts: ["Output file(s) produced by the build process", "A bug in the build", "A test result", "A deployment log"], ans: 0},
            {q: "What is monitoring in DevOps?", opts: ["Tracking system health, performance and errors in real time", "Manual system checks", "Code review process", "User feedback collection"], ans: 0},
            {q: "Kubernetes is used for?", opts: ["Container orchestration at scale", "Container creation", "Code deployment only", "Network management"], ans: 0}
        ],
        "Intermediate": [
            {q: "What is a Docker container vs Docker image?", opts: ["Image is a blueprint; container is a running instance of the image", "They are the same", "Container is the blueprint", "Image runs, container is stored"], ans: 0},
            {q: "What is a Kubernetes Pod?", opts: ["Smallest deployable unit containing one or more containers", "A container image", "A node in the cluster", "A deployment strategy"], ans: 0},
            {q: "What does 'git rebase' do?", opts: ["Re-applies commits on top of another branch", "Merges branches creating a merge commit", "Deletes a branch", "Resets to a previous commit"], ans: 0},
            {q: "What is a load balancer?", opts: ["Distributes incoming traffic across multiple servers", "Measures server load", "Compresses network traffic", "Caches static content"], ans: 0},
            {q: "What is Terraform used for?", opts: ["Infrastructure as Code — provisioning cloud resources declaratively", "Container management", "CI/CD pipelines", "Monitoring"], ans: 0},
            {q: "What is a Helm chart?", opts: ["Package manager for Kubernetes applications", "A Docker configuration", "A CI/CD tool", "A monitoring dashboard"], ans: 0},
            {q: "What is a rolling deployment?", opts: ["Gradually replacing old version instances with new ones", "Deploying to all servers at once", "Rolling back a failed deployment", "Blue-green deployment"], ans: 0},
            {q: "What is Jenkins used for?", opts: ["CI/CD automation and pipeline management", "Container orchestration", "Cloud provisioning", "Log monitoring"], ans: 0},
            {q: "What is a reverse proxy?", opts: ["Server that forwards client requests to backend servers", "A backward DNS lookup", "A backup proxy server", "A caching server only"], ans: 0},
            {q: "What is YAML used for in DevOps?", opts: ["Configuration files (Docker, Kubernetes, CI/CD pipelines)", "Programming logic", "Database schemas", "Network protocols"], ans: 0}
        ],
        "Advanced": [
            {q: "What is blue-green deployment?", opts: ["Running two identical environments, switching traffic from blue to green", "Deploying updates in blue and green phases", "Color-coded server management", "Gradual rollout strategy"], ans: 0},
            {q: "What is a service mesh?", opts: ["Infrastructure layer handling service-to-service communication (Istio, Linkerd)", "A network of microservices", "A Kubernetes plugin", "A monitoring tool"], ans: 0},
            {q: "What is GitOps?", opts: ["Using Git as single source of truth for infrastructure and deployment automation", "Git operations best practices", "Automated Git workflows", "Git monitoring"], ans: 0},
            {q: "What is observability vs monitoring?", opts: ["Observability understands unknown system states; monitoring tracks known metrics", "They are the same", "Monitoring is broader than observability", "Observability only covers logs"], ans: 0},
            {q: "What are the three pillars of observability?", opts: ["Logs, Metrics, and Traces", "CPU, Memory, and Disk", "Availability, Latency, and Throughput", "Build, Test, and Deploy"], ans: 0},
            {q: "What is a canary deployment?", opts: ["Releasing to a small subset of users first to test before full rollout", "A blue-green variant", "Rolling deployment", "Deploying only critical changes"], ans: 0},
            {q: "What is container security scanning?", opts: ["Analyzing container images for vulnerabilities before deployment", "Scanning containers at runtime only", "Network security in containers", "Monitoring container logs"], ans: 0},
            {q: "What is Ansible used for?", opts: ["Agentless configuration management and automation", "Container orchestration", "CI/CD pipelines", "Load balancing"], ans: 0},
            {q: "What is a stateful vs stateless application in Kubernetes?", opts: ["Stateful requires persistent storage; stateless does not", "Stateless stores data, stateful doesn't", "They behave the same in Kubernetes", "Stateless is always preferred"], ans: 0},
            {q: "What is auto-scaling in cloud/Kubernetes?", opts: ["Automatically adjusting resource instances based on demand", "Manually scaling servers", "Scheduled scaling at fixed times", "Scaling only on CPU usage"], ans: 0}
        ],
        "Expert": [
            {q: "What is chaos engineering?", opts: ["Deliberately injecting failures to test system resilience", "Breaking production randomly", "Disorganized development process", "Testing without structure"], ans: 0},
            {q: "What is eBPF used for in DevOps?", opts: ["Kernel-level observability and networking without modifying kernel code", "Container networking only", "Log aggregation", "CI/CD optimization"], ans: 0},
            {q: "What is a sidecar pattern in microservices?", opts: ["Deploying a helper container alongside the main container for cross-cutting concerns", "A backup container", "A container for logging only", "Alternative to load balancers"], ans: 0},
            {q: "What is distributed tracing?", opts: ["Tracking a request's journey across multiple microservices", "Monitoring individual server logs", "Network packet tracing", "Debugging distributed code"], ans: 0},
            {q: "What is supply chain security in DevOps?", opts: ["Securing software dependencies, build pipelines and artifacts from tampering", "Physical supply chain security", "Vendor management only", "Network perimeter security"], ans: 0},
            {q: "What is a feature flag/toggle?", opts: ["Runtime switch to enable/disable features without code deployment", "A Git branch naming convention", "A configuration file flag", "A CI/CD pipeline variable"], ans: 0},
            {q: "What does DORA metrics measure?", opts: ["Software delivery performance: deployment frequency, lead time, MTTR, change failure rate", "Developer productivity only", "Code quality metrics", "Infrastructure health"], ans: 0},
            {q: "What is policy as code?", opts: ["Encoding compliance and security policies in machine-readable form (OPA/Rego)", "Writing company policies in code comments", "Code review policies", "Deployment approval workflows"], ans: 0},
            {q: "What is FinOps in cloud DevOps?", opts: ["Financial management practices to optimize cloud spending", "Financial software operations", "Banking application DevOps", "Finance department IT operations"], ans: 0},
            {q: "What is a multi-cluster Kubernetes strategy used for?", opts: ["High availability, regional distribution, and workload isolation across clusters", "Running multiple apps on one cluster", "Cost reduction only", "Testing environments only"], ans: 0}
        ],
        "Master": [
            {q: "What is GitOps vs traditional CI/CD?", opts: ["GitOps uses pull-based reconciliation from Git; traditional CI/CD pushes deployments", "They are the same approach", "GitOps is older", "Traditional CI/CD uses Git"], ans: 0},
            {q: "What is SLSA (Supply-chain Levels for Software Artifacts)?", opts: ["Security framework for software supply chain integrity levels", "A deployment framework", "A testing standard", "A monitoring specification"], ans: 0},
            {q: "What is eBPF-based networking in Kubernetes (e.g., Cilium)?", opts: ["High-performance networking using eBPF instead of iptables", "Standard Kubernetes networking", "A service mesh replacement", "A CNI plugin using iptables"], ans: 0},
            {q: "What is the operator pattern in Kubernetes?", opts: ["Custom controller extending Kubernetes to manage complex stateful applications", "A cluster administrator role", "A manual operation procedure", "A Helm chart pattern"], ans: 0},
            {q: "What is progressive delivery?", opts: ["Advanced deployment strategies (canary, feature flags, A/B) with automated analysis", "A slow deployment approach", "Traditional rolling deployments", "Manual staged releases"], ans: 0},
            {q: "What is an immutable infrastructure?", opts: ["Servers are never modified after deployment; replaced entirely on change", "Infrastructure that cannot be deleted", "Read-only file systems", "Infrastructure with no logging"], ans: 0},
            {q: "What is the four golden signals of SRE monitoring?", opts: ["Latency, Traffic, Errors, and Saturation", "CPU, Memory, Disk, Network", "Availability, Reliability, Scalability, Maintainability", "Build, Test, Deploy, Monitor"], ans: 0},
            {q: "What is Backstage (Spotify) used for?", opts: ["Internal developer portal for managing services, docs and tooling", "Music streaming DevOps", "A CI/CD tool", "A monitoring platform"], ans: 0},
            {q: "What is a service level objective (SLO)?", opts: ["A target reliability/performance goal for a service", "A legal service agreement", "A deployment schedule", "A cost budget"], ans: 0},
            {q: "What is zero-trust networking in DevOps security?", opts: ["Never trust, always verify — authenticate every request regardless of location", "Trusting internal network fully", "Blocking all external traffic", "VPN-only access"], ans: 0}
        ]
    },

    "Cybersecurity": {
        "Fundamentals": [
            {q: "What is cybersecurity?", opts: ["Protection of systems, networks and data from digital attacks", "Physical security of computers", "Anti-virus software only", "Network monitoring only"], ans: 0},
            {q: "What is phishing?", opts: ["Fraudulent attempt to steal credentials by impersonating trusted sources", "A type of malware", "A network attack", "Unauthorized system access"], ans: 0},
            {q: "What does VPN stand for?", opts: ["Virtual Private Network", "Virtual Protocol Network", "Verified Private Node", "Virtual Protected Network"], ans: 0},
            {q: "What is a firewall?", opts: ["Security system that monitors and controls network traffic based on rules", "A physical barrier for servers", "An anti-virus program", "A type of encryption"], ans: 0},
            {q: "What is two-factor authentication (2FA)?", opts: ["Requiring two different forms of verification to log in", "Two passwords for one account", "Logging in from two devices", "Two-step account creation"], ans: 0},
            {q: "What is malware?", opts: ["Malicious software designed to harm or exploit systems", "A firewall configuration", "A security protocol", "A network monitoring tool"], ans: 0},
            {q: "What is encryption?", opts: ["Converting data into unreadable form to protect it", "Compressing data for storage", "Backing up data", "Deleting sensitive data"], ans: 0},
            {q: "What is a strong password characteristic?", opts: ["Long, mixed case, numbers, symbols, no personal info", "Easy to remember word", "Your name + birthdate", "Dictionary word with numbers at end"], ans: 0},
            {q: "What is social engineering?", opts: ["Manipulating people to divulge confidential information", "Network hacking technique", "Software vulnerability exploitation", "Physical server attack"], ans: 0},
            {q: "What is HTTPS?", opts: ["Secure version of HTTP using SSL/TLS encryption", "A faster version of HTTP", "A new web protocol replacing HTTP", "HTTP for servers only"], ans: 0}
        ],
        "Intermediate": [
            {q: "What is SQL injection?", opts: ["Inserting malicious SQL code into input fields to manipulate databases", "A type of DDoS attack", "Unauthorized server access", "Password hacking technique"], ans: 0},
            {q: "What is XSS (Cross-Site Scripting)?", opts: ["Injecting malicious scripts into web pages viewed by other users", "Cross-server scripting", "A CSRF variant", "Server-side code injection"], ans: 0},
            {q: "What is CSRF?", opts: ["Tricking a user into making unintended requests using their authenticated session", "Cross-site script running", "A firewall configuration", "A type of malware"], ans: 0},
            {q: "What is the principle of least privilege?", opts: ["Users/systems should have minimum permissions needed to do their job", "Give all admins full access", "Users should request more permissions as needed", "Default to no permissions"], ans: 0},
            {q: "What is a DDoS attack?", opts: ["Overwhelming a server with traffic from multiple sources to make it unavailable", "Stealing data from a server", "Injecting malware into a server", "Unauthorized server login"], ans: 0},
            {q: "What is a vulnerability assessment?", opts: ["Identifying and quantifying security weaknesses in a system", "Fixing security issues", "Creating security policies", "Monitoring network traffic"], ans: 0},
            {q: "What is AES encryption?", opts: ["Symmetric block cipher widely used for data encryption", "Asymmetric encryption algorithm", "A hashing algorithm", "A network protocol"], ans: 0},
            {q: "What is penetration testing (pen testing)?", opts: ["Authorized simulated attack on a system to find vulnerabilities", "Attacking competitor systems", "Testing firewall strength only", "Scanning for open ports only"], ans: 0},
            {q: "What is a zero-day vulnerability?", opts: ["Unknown vulnerability being actively exploited before a patch exists", "A vulnerability discovered on day zero of a product", "A bug with zero impact", "A vulnerability found and fixed immediately"], ans: 0},
            {q: "What is hashing vs encryption?", opts: ["Hashing is one-way and irreversible; encryption is reversible with a key", "They are the same", "Encryption is one-way", "Hashing uses keys"], ans: 0}
        ],
        "Advanced": [
            {q: "What is network segmentation?", opts: ["Dividing a network into isolated segments to limit lateral movement", "Increasing network speed", "Compressing network traffic", "Network load balancing"], ans: 0},
            {q: "What is a Man-in-the-Middle (MitM) attack?", opts: ["Intercepting and potentially altering communication between two parties", "Attacking both endpoints directly", "A social engineering attack", "A DDoS variant"], ans: 0},
            {q: "What is RSA encryption?", opts: ["Asymmetric encryption using public/private key pairs", "Symmetric encryption", "A hashing algorithm", "A network protocol"], ans: 0},
            {q: "What is a security information and event management (SIEM) system?", opts: ["Aggregating and analyzing security logs for threat detection", "A firewall management tool", "An intrusion prevention system", "An antivirus solution"], ans: 0},
            {q: "What is buffer overflow attack?", opts: ["Writing data beyond buffer boundaries to overwrite adjacent memory/execute code", "Filling a network buffer", "A type of DDoS", "Memory leak exploitation"], ans: 0},
            {q: "What is OAuth 2.0 used for?", opts: ["Authorization framework allowing third-party access without sharing passwords", "Authentication protocol", "Encryption standard", "Network security protocol"], ans: 0},
            {q: "What is threat modeling?", opts: ["Identifying and prioritizing potential threats to a system proactively", "Monitoring for active threats", "Incident response planning", "Security testing"], ans: 0},
            {q: "What is a rootkit?", opts: ["Malware that hides its presence and provides privileged access", "A software for managing roots/admins", "A type of ransomware", "A network scanner"], ans: 0},
            {q: "What is certificate pinning?", opts: ["Hardcoding expected server certificate to prevent MitM attacks", "Pinning login certificates", "SSL certificate renewal", "Preventing certificate sharing"], ans: 0},
            {q: "What is the OWASP Top 10?", opts: ["List of the 10 most critical web application security risks", "A security framework", "A compliance standard", "A penetration testing methodology"], ans: 0}
        ],
        "Expert": [
            {q: "What is privilege escalation?", opts: ["Exploiting vulnerabilities to gain higher access than authorized", "Requesting admin access formally", "Increasing user account privileges", "Admin granting extra permissions"], ans: 0},
            {q: "What is a supply chain attack?", opts: ["Compromising software/hardware before it reaches the target (e.g., SolarWinds)", "Attacking logistics companies", "A physical supply attack", "Attacking cloud providers directly"], ans: 0},
            {q: "What is lateral movement in a cyberattack?", opts: ["Moving across systems/networks after initial compromise to reach targets", "Moving to another attack vector", "Switching attack tools", "Changing the attack timeline"], ans: 0},
            {q: "What is a honeypot?", opts: ["Decoy system designed to attract and detect attackers", "A malware trap in emails", "A type of firewall", "An intrusion prevention system"], ans: 0},
            {q: "What is fuzzing (fuzz testing)?", opts: ["Feeding random/invalid inputs to software to discover vulnerabilities", "Testing only valid inputs", "Guessing passwords", "Network packet analysis"], ans: 0},
            {q: "What is APT (Advanced Persistent Threat)?", opts: ["Prolonged targeted attack by sophisticated actors remaining undetected", "A one-time attack", "An automated attack", "A DDoS variant"], ans: 0},
            {q: "What is DNS poisoning/spoofing?", opts: ["Corrupting DNS cache to redirect users to malicious sites", "Attacking DNS servers physically", "Flooding DNS with queries", "Blocking DNS resolution"], ans: 0},
            {q: "What is endpoint detection and response (EDR)?", opts: ["Security solution monitoring endpoints for threats and enabling response", "Antivirus software", "Network monitoring tool", "Firewall management system"], ans: 0},
            {q: "What is SSRF (Server-Side Request Forgery)?", opts: ["Tricking server into making requests to internal/external resources", "A SQL injection variant", "A client-side attack", "Session hijacking technique"], ans: 0},
            {q: "What is the Mitre ATT&CK framework?", opts: ["Knowledge base of adversary tactics, techniques and procedures", "An attack simulation tool", "A vulnerability scanner", "A compliance framework"], ans: 0}
        ],
        "Master": [
            {q: "What is a red team vs blue team exercise?", opts: ["Red team attacks, blue team defends; simulating real-world attack/defense", "Red team does compliance, blue does coding", "Both are attack teams", "Blue team only monitors"], ans: 0},
            {q: "What is memory forensics?", opts: ["Analyzing RAM to find artifacts of attacks, malware or user activity", "Analyzing storage drives only", "Checking memory usage", "Performance analysis"], ans: 0},
            {q: "What is code signing and why is it important?", opts: ["Signing code with a certificate to verify authenticity and integrity", "Encrypting source code", "Code access control", "License management"], ans: 0},
            {q: "What is a side-channel attack?", opts: ["Exploiting implementation information (power, timing, EM) rather than flaws in the algorithm", "Attacking a side server", "An indirect SQL injection", "A social engineering approach"], ans: 0},
            {q: "What is threat hunting?", opts: ["Proactively searching for hidden threats that evaded automated detection", "Automated threat scanning", "Responding to detected alerts", "Monitoring dashboards"], ans: 0},
            {q: "What is DAST vs SAST?", opts: ["SAST analyzes source code statically; DAST tests running application dynamically", "They are the same", "DAST analyzes source code", "SAST tests running apps"], ans: 0},
            {q: "What is key stretching in cryptography?", opts: ["Making weak keys stronger by running key derivation functions many times (bcrypt/PBKDF2)", "Extending key expiry dates", "Generating longer keys", "Sharing keys securely"], ans: 0},
            {q: "What is a purple team in cybersecurity?", opts: ["Red and blue teams collaborating to improve defenses together", "A neutral assessment team", "A compliance audit team", "A separate security team"], ans: 0},
            {q: "What is living-off-the-land (LotL) attack?", opts: ["Using built-in OS tools for malicious activity to avoid detection", "Attacking agricultural infrastructure", "Using minimal code for attacks", "Zero-day exploit technique"], ans: 0},
            {q: "What is differential privacy?", opts: ["Mathematical guarantee that individual data cannot be inferred from aggregate results", "Data encryption technique", "Privacy policy compliance", "User data anonymization only"], ans: 0}
        ]
    },

    "HR": {
        "Fundamentals": [
            {q: "What does HR stand for?", opts: ["Human Resources", "Human Relations", "High Recruitment", "Hiring Resources"], ans: 0},
            {q: "What is job description?", opts: ["Document detailing duties, responsibilities and requirements for a role", "An employee's resume", "A performance review", "A training manual"], ans: 0},
            {q: "What is onboarding?", opts: ["Process of integrating new employees into an organization", "Employee exit process", "Annual performance review", "Recruiting process"], ans: 0},
            {q: "What is employee turnover?", opts: ["Rate at which employees leave and are replaced", "Rotating employee shifts", "Training new staff", "Promoting employees"], ans: 0},
            {q: "What is a KPI in HR?", opts: ["Key Performance Indicator — metric to measure goal achievement", "Key Personnel Information", "Knowledge and Performance Index", "Key Payroll Indicator"], ans: 0},
            {q: "What is payroll?", opts: ["Process of paying employee salaries and wages", "Employee performance system", "Recruitment process", "Training budget"], ans: 0},
            {q: "What is an employment contract?", opts: ["Legal agreement between employer and employee on terms of employment", "A job description document", "A resume format", "An offer letter only"], ans: 0},
            {q: "What is a background check in hiring?", opts: ["Verifying candidate's history (criminal, employment, education)", "Reference check only", "A skills assessment", "A personality test"], ans: 0},
            {q: "What is work-life balance?", opts: ["Equilibrium between professional duties and personal life", "Working from home only", "Flexible working hours only", "Short working weeks"], ans: 0},
            {q: "What is diversity in the workplace?", opts: ["Presence of people with varied backgrounds, identities and perspectives", "Having employees from different cities", "Multiple job roles in a team", "Different salary levels"], ans: 0}
        ],
        "Intermediate": [
            {q: "What is the difference between recruitment and selection?", opts: ["Recruitment attracts candidates; selection evaluates and chooses among them", "They are the same process", "Selection attracts candidates", "Recruitment is internal only"], ans: 0},
            {q: "What is 360-degree feedback?", opts: ["Performance feedback from peers, managers, subordinates and self", "Feedback from manager only", "Annual self-review", "Customer feedback collection"], ans: 0},
            {q: "What is competency-based interviewing?", opts: ["Asking for past behavior examples to predict future performance", "Testing technical skills only", "Only asking about education", "Personality testing in interview"], ans: 0},
            {q: "What is an employee value proposition (EVP)?", opts: ["Unique benefits/reasons why employees should choose and stay with a company", "A salary negotiation offer", "A company's stock value", "Employee recognition program"], ans: 0},
            {q: "What is succession planning?", opts: ["Identifying and developing future leaders for key positions", "Planning employee terminations", "Creating salary succession schedules", "Planning retirement timelines"], ans: 0},
            {q: "What is the difference between training and development?", opts: ["Training is skill-focused for current role; development is broader/long-term growth", "They are the same", "Development is for current skills", "Training is for future roles"], ans: 0},
            {q: "What is a performance improvement plan (PIP)?", opts: ["Structured program to help underperforming employees meet standards", "A promotion plan", "An annual goal-setting document", "A salary increase proposal"], ans: 0},
            {q: "What is HR analytics?", opts: ["Using data to make evidence-based HR decisions", "Tracking employee hours only", "Payroll processing", "Benefits administration"], ans: 0},
            {q: "What is an ATS (Applicant Tracking System)?", opts: ["Software to manage recruitment workflow and candidate tracking", "A training management system", "A payroll system", "An employee database"], ans: 0},
            {q: "What is job enrichment?", opts: ["Adding meaningful tasks and responsibilities to increase satisfaction and motivation", "Increasing salary only", "Adding more work hours", "Providing better facilities"], ans: 0}
        ],
        "Advanced": [
            {q: "What is organizational development (OD)?", opts: ["Planned effort to improve organization's health, effectiveness and change capability", "Department restructuring only", "Hiring more employees", "Improving individual performance only"], ans: 0},
            {q: "What is employer branding?", opts: ["Company's reputation as an employer affecting talent attraction and retention", "Company logo design", "Employee badge design", "Brand marketing to customers"], ans: 0},
            {q: "What is the Kirkpatrick model used for?", opts: ["Evaluating training effectiveness across four levels", "Measuring employee satisfaction", "Planning recruitment", "Assessing organizational culture"], ans: 0},
            {q: "What is workforce planning?", opts: ["Analyzing future talent needs and developing strategies to meet them", "Planning employee schedules", "Creating org charts", "Payroll budgeting"], ans: 0},
            {q: "What is the difference between job satisfaction and employee engagement?", opts: ["Satisfaction is contentment; engagement is emotional commitment to the organization's goals", "They are the same", "Engagement is about salary", "Satisfaction drives performance more"], ans: 0},
            {q: "What is total rewards strategy?", opts: ["Comprehensive approach combining compensation, benefits, work environment and development", "Total salary package only", "Bonus and incentive structure", "Health benefits package"], ans: 0},
            {q: "What is talent management?", opts: ["Attracting, developing, engaging and retaining high-performing employees", "Managing payroll for top earners", "Organizing talent shows", "Employee scheduling"], ans: 0},
            {q: "What is change management in HR?", opts: ["Structured approach to transitioning individuals and organizations through change", "Managing HR department changes only", "Replacing old employees", "Updating HR software"], ans: 0},
            {q: "What is HR business partnering (HRBP)?", opts: ["Strategic collaboration between HR and business units to align people practices with goals", "HR admin support for business", "Business reporting to HR", "External HR consulting"], ans: 0},
            {q: "What is psychological safety in teams?", opts: ["Team members feel safe to take risks and speak up without fear of punishment", "Physical safety in workplace only", "Mental health benefits", "Work-from-home policy"], ans: 0}
        ],
        "Expert": [
            {q: "What is the balanced scorecard in HR?", opts: ["Framework aligning HR metrics to business strategy across financial, customer, process and people perspectives", "A performance rating system", "A salary benchmark tool", "A training evaluation method"], ans: 0},
            {q: "What is predictive HR analytics?", opts: ["Using historical data and ML to forecast future HR outcomes like attrition", "Analyzing past HR events", "Tracking current HR metrics", "Benchmarking against industry"], ans: 0},
            {q: "What is the SHRM competency model?", opts: ["Framework defining knowledge, skills and behaviors for HR professionals", "A recruitment methodology", "A training framework", "An employee assessment tool"], ans: 0},
            {q: "What is diversity, equity and inclusion (DEI)?", opts: ["Representing diversity, ensuring fair treatment (equity) and creating belonging (inclusion)", "Diversity hiring quotas only", "Equal pay policy only", "Anti-discrimination policy only"], ans: 0},
            {q: "What is the Hawthorne effect?", opts: ["Performance improves when employees know they are being observed", "Money motivates all employees", "Job security improves performance", "Training always improves performance"], ans: 0},
            {q: "What is a competency framework?", opts: ["Structured description of skills, behaviors and attributes needed for effective performance", "A job description template", "A salary grade system", "A performance scoring system"], ans: 0},
            {q: "What is HR's role in mergers and acquisitions?", opts: ["Managing cultural integration, retention, redundancies and harmonizing policies", "Only handling paperwork", "Processing new payroll", "Recruiting new staff only"], ans: 0},
            {q: "What is the gig economy's impact on HR?", opts: ["Increased contingent workforce requiring new policies for classification and management", "No significant impact", "Only affects tech companies", "Reduces HR workload"], ans: 0},
            {q: "What is an HRMS?", opts: ["Human Resource Management System — integrated software for all HR functions", "HR Meeting Schedule", "Human Resource Monitoring System", "HR Manual and Standards"], ans: 0},
            {q: "What is the purpose of an exit interview?", opts: ["Gathering feedback from departing employees to improve retention and culture", "Terminating employee contracts", "Collecting company property", "Calculating final pay only"], ans: 0}
        ],
        "Master": [
            {q: "What is strategic human capital management?", opts: ["Treating workforce as assets aligned with long-term business strategy", "Managing senior leaders only", "Financial planning for HR", "Traditional personnel management"], ans: 0},
            {q: "What is neuroleadership?", opts: ["Applying neuroscience research to leadership and management practices", "A leadership style based on brain types", "Mental health leadership", "Emotional intelligence training"], ans: 0},
            {q: "What is agile HR?", opts: ["Applying agile principles to HR — iterative, flexible, people-centered practices", "HR using Jira software", "Faster recruitment processes", "Remote HR management"], ans: 0},
            {q: "What is HR's role in ESG (Environmental, Social, Governance)?", opts: ["Leading social pillar — workforce practices, culture, community impact and reporting", "Environment monitoring only", "Governance documentation only", "ESG is not related to HR"], ans: 0},
            {q: "What is the future of work framework in HR?", opts: ["Preparing organizations for evolving work models (hybrid, AI, automation, global talent)", "Planning future office designs", "Long-term salary forecasting", "Retirement planning only"], ans: 0},
            {q: "What is organizational network analysis (ONA)?", opts: ["Mapping informal collaboration and communication patterns to understand how work really gets done", "Mapping organization chart only", "Network infrastructure analysis", "HR system network mapping"], ans: 0},
            {q: "What is skills-based hiring?", opts: ["Focusing on demonstrated skills rather than degrees or credentials", "Only hiring certified professionals", "Degree-first hiring approach", "Testing technical skills in interviews only"], ans: 0},
            {q: "What is HR's role in psychological contract?", opts: ["Managing unwritten mutual expectations between employer and employees beyond the formal contract", "Writing employment contracts", "Legal compliance monitoring", "Payroll obligations"], ans: 0},
            {q: "What is total workforce management?", opts: ["Strategic management of all workers — full-time, part-time, gig, contract and automated", "Managing full-time employees only", "Payroll for all staff types", "Scheduling all shifts"], ans: 0},
            {q: "What is the role of AI in modern HR?", opts: ["Automating screening, personalizing learning, predicting attrition and enhancing employee experience", "Replacing HR professionals entirely", "Only for payroll automation", "Managing compliance only"], ans: 0}
        ]
    },

    "Product Management": {
        "Fundamentals": [
            {q: "What does a product manager do?", opts: ["Defines product vision, prioritizes features, and coordinates across teams to deliver value", "Manages the engineering team directly", "Writes code for the product", "Handles customer support only"], ans: 0},
            {q: "What is a product roadmap?", opts: ["Strategic plan showing product direction and feature timeline", "A technical architecture diagram", "A project management Gantt chart", "A marketing plan"], ans: 0},
            {q: "What is MVP (Minimum Viable Product)?", opts: ["Simplest version of a product that delivers core value and enables learning", "A fully-featured beta product", "The minimum product that passes QA", "A prototype only"], ans: 0},
            {q: "What is a user story?", opts: ["Short description of a feature from the user's perspective: 'As a [user], I want...'", "A customer testimonial", "A product press release", "A bug report"], ans: 0},
            {q: "What is product-market fit?", opts: ["Product satisfying a strong market demand — users want and use it regularly", "Product is profitable", "Product works as technically specified", "Product passes all user tests"], ans: 0},
            {q: "What is a sprint in agile product development?", opts: ["Fixed time period (1-4 weeks) where a team completes planned work", "A product launch sprint", "A competitive sprint between teams", "A debugging period"], ans: 0},
            {q: "What is a product backlog?", opts: ["Prioritized list of features, bugs and tasks to be done", "Completed work archive", "A bug tracking system", "A product changelog"], ans: 0},
            {q: "What is NPS (Net Promoter Score)?", opts: ["Metric measuring how likely users are to recommend the product (0-10 scale)", "Number of product sales", "Network performance score", "New product success rate"], ans: 0},
            {q: "What is a stakeholder in product management?", opts: ["Anyone with interest in or affected by the product (users, business, engineers, etc.)", "Only the CEO and investors", "The product team only", "External customers only"], ans: 0},
            {q: "What is A/B testing in product?", opts: ["Testing two versions of a feature to see which performs better", "Alpha and beta testing phases", "Testing on Android and iOS simultaneously", "Two-phase quality testing"], ans: 0}
        ],
        "Intermediate": [
            {q: "What is the RICE scoring framework?", opts: ["Reach, Impact, Confidence, Effort — used to prioritize product features", "Revenue, Investment, Cost, Earnings", "Risk, Integration, Complexity, Estimate", "Research, Insight, Creativity, Execution"], ans: 0},
            {q: "What is a product strategy?", opts: ["Plan defining how the product will achieve business goals and create user value", "A list of features to build", "A technical architecture plan", "A marketing strategy"], ans: 0},
            {q: "What is OKR?", opts: ["Objectives and Key Results — goal-setting framework for alignment and measurement", "Organizational Key Requirements", "Output and Knowledge Review", "Operational Key Roadmap"], ans: 0},
            {q: "What is discovery vs delivery in product management?", opts: ["Discovery validates what to build; delivery builds the validated solution", "Discovery is research, delivery is marketing", "They are the same phase", "Delivery comes before discovery"], ans: 0},
            {q: "What is churn rate?", opts: ["Percentage of users who stop using the product over a given period", "Rate of new user acquisition", "Frequency of app updates", "User return rate"], ans: 0},
            {q: "What is the Kano model used for?", opts: ["Categorizing features by their impact on user satisfaction", "Measuring team performance", "Prioritizing bugs", "Planning sprint capacity"], ans: 0},
            {q: "What is DAU/MAU ratio?", opts: ["Daily Active Users / Monthly Active Users — indicates user engagement stickiness", "Data Access Units / Monthly Active Updates", "Average sessions per day/month", "User acquisition cost ratio"], ans: 0},
            {q: "What is feature creep?", opts: ["Uncontrolled addition of new features that bloats the product", "A bug that spreads across features", "Feature rollout strategy", "Feature testing methodology"], ans: 0},
            {q: "What is jobs-to-be-done framework?", opts: ["Understanding the underlying 'job' a user hires a product to do", "A task management system", "User story format", "Sprint planning method"], ans: 0},
            {q: "What is the difference between output and outcome?", opts: ["Output is what is delivered (features); outcome is the change/value achieved", "They are the same", "Outcome is deliverables", "Output measures business value"], ans: 0}
        ],
        "Advanced": [
            {q: "What is growth hacking in product?", opts: ["Using rapid experimentation to find scalable growth strategies", "Hacking competitor products", "A marketing buzz term with no substance", "Only applicable to startups"], ans: 0},
            {q: "What is a north star metric?", opts: ["Single key metric representing the core value the product delivers to users", "The product's primary revenue metric", "A long-term vision statement", "Annual growth target"], ans: 0},
            {q: "What is technical debt's impact on product?", opts: ["Slows down future development and increases bugs, affecting product velocity", "Improves product quality", "Has no impact on product teams", "Only affects engineering teams"], ans: 0},
            {q: "What is the build-measure-learn loop (Lean Startup)?", opts: ["Build MVP → Measure results → Learn and pivot or persevere", "Build full product → Measure ROI → Learn from customers", "Build → Test → Learn → Repeat indefinitely", "Plan → Build → Measure → Done"], ans: 0},
            {q: "What is platform thinking in product strategy?", opts: ["Building a platform where multiple parties create value for each other", "Building a single product well", "Focusing on one platform (mobile or web)", "Technology platform selection"], ans: 0},
            {q: "What is cohort analysis used for in product?", opts: ["Comparing retention and behavior of user groups acquired at different times", "Grouping features by category", "Team-based goal setting", "Customer segmentation for marketing"], ans: 0},
            {q: "What is product-led growth (PLG)?", opts: ["Using the product itself as the primary driver of user acquisition and expansion", "Product team leading company growth decisions", "Growth via product marketing", "Viral marketing strategy"], ans: 0},
            {q: "What is a monetization strategy?", opts: ["Plan for how a product generates revenue (freemium, subscription, usage-based, etc.)", "A pricing spreadsheet", "Revenue forecasting model", "Sales team strategy"], ans: 0},
            {q: "What is dogfooding?", opts: ["Using your own product internally to find issues before users do", "Feeding data into the product", "Early access testing", "Internal product demos"], ans: 0},
            {q: "What is an assumption map in product discovery?", opts: ["Visual tool to identify and prioritize the riskiest assumptions to test", "Feature dependency map", "User journey map", "Stakeholder influence map"], ans: 0}
        ],
        "Expert": [
            {q: "What is a portfolio approach in product management?", opts: ["Managing multiple products/investments as a portfolio to balance risk and growth", "Managing multiple features in one product", "A documentation approach", "Project management methodology"], ans: 0},
            {q: "What is the innovator's dilemma?", opts: ["Successful companies can fail by focusing on existing customers and ignoring disruptive innovations", "The difficulty of innovating in large organizations", "Choosing between two innovations", "Budget constraints on innovation"], ans: 0},
            {q: "What is dual-track agile?", opts: ["Running discovery and delivery tracks concurrently", "Having two engineering teams", "Running two sprints simultaneously", "Agile for two product lines"], ans: 0},
            {q: "What is a product moat?", opts: ["Durable competitive advantage making the product hard to replicate", "A product feature that prevents churn", "A security feature", "User lock-in through poor UX"], ans: 0},
            {q: "What is ecosystem strategy in product?", opts: ["Building complementary products/partners that create network effects and switching costs", "Only using one tech ecosystem", "Partnership management", "API strategy only"], ans: 0},
            {q: "What is the role of pricing in product strategy?", opts: ["Signals value, drives acquisition/retention, and positions vs competitors — not just revenue", "Setting the lowest price to win customers", "Revenue calculation only", "Finance team's responsibility"], ans: 0},
            {q: "What is continuous discovery in modern product management?", opts: ["Weekly touchpoints with customers as an ongoing habit, not a one-time phase", "Doing user research once per quarter", "Discovery sprints only", "Analytics review meetings"], ans: 0},
            {q: "What is the concept of 'product debt'?", opts: ["Accumulated poor product decisions that reduce future agility and user satisfaction", "Technical debt in product code", "Unpaid product licenses", "Delayed feature delivery"], ans: 0},
            {q: "What is market segmentation in product?", opts: ["Dividing a market into groups with distinct needs to target effectively", "Splitting the product into segments", "Geographic product rollout", "Pricing tiers"], ans: 0},
            {q: "What is the Product Trio (Teresa Torres)?", opts: ["Product manager, designer, and engineer collaborating continuously on discovery", "CEO, CPO, CTO in product decisions", "Three product managers for each product", "Three stages of product development"], ans: 0}
        ],
        "Master": [
            {q: "What is the three horizons framework in product strategy?", opts: ["H1: optimize core, H2: build emerging, H3: create future — managing all simultaneously", "Three phases of product development", "Three year planning cycles", "Revenue, growth, and innovation targets"], ans: 0},
            {q: "What is composable product architecture?", opts: ["Building modular product components that can be reconfigured for different use cases", "Writing reusable code components", "A design system approach", "Microservices for products"], ans: 0},
            {q: "What is a blue ocean strategy?", opts: ["Creating uncontested new market space rather than competing in existing markets", "Entering a market dominated by big players", "A low-cost market entry strategy", "Ocean-themed product branding"], ans: 0},
            {q: "What is responsible AI product management?", opts: ["Ensuring AI features are ethical, fair, transparent and accountable", "Using AI responsibly in PM tools", "AI-assisted product management", "Responsible automation of PM tasks"], ans: 0},
            {q: "What is the concept of 'value stream' in product?", opts: ["End-to-end flow of activities delivering value to the customer", "Revenue stream from the product", "Feature development pipeline", "Customer support process"], ans: 0},
            {q: "What is opportunity solution tree (Teresa Torres)?", opts: ["Visual tool connecting desired outcomes → opportunities → solutions → experiments", "A feature prioritization matrix", "A business model canvas", "A product roadmap format"], ans: 0},
            {q: "What distinguishes a CPO from a VP of Product?", opts: ["CPO owns the entire product strategy and portfolio at executive level; VP leads execution within a domain", "They have the same role", "CPO manages VPs", "VP has more authority than CPO"], ans: 0},
            {q: "What is the role of ML/AI in modern product analytics?", opts: ["Personalizing experiences, predicting churn, automating insights and optimizing flows", "Only building AI features", "Data storage automation", "Replacing product managers"], ans: 0},
            {q: "What is hypergrowth and its challenges for product teams?", opts: ["Rapid scaling requiring product to evolve faster than team can keep up, risking quality and culture", "Growing a product by 10% monthly", "A startup funding stage", "Expanding to new geographies"], ans: 0},
            {q: "What is a product operating model?", opts: ["How a company organizes people, processes and tools to consistently create and deliver product value", "Product team org chart", "Project management methodology", "Product development workflow only"], ans: 0}
        ]
    }
};
