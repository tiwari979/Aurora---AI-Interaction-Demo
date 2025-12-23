// Predefined AI responses for Aurora AI Demo
// Contains 50+ questions across 5 domains with instant and thinking mode responses

const responseTemplates = {
    instant: {
        // AI & Technology (10 questions)
        "what is ai": "Artificial Intelligence (AI) refers to computer systems designed to perform tasks that typically require human intelligence, such as visual perception, speech recognition, and decision-making.",
        "what is machine learning": "Machine learning is a subset of AI that enables systems to learn and improve from experience without being explicitly programmed, by identifying patterns in data.",
        "what is deep learning": "Deep learning uses neural networks with multiple layers to process complex patterns in large datasets, enabling breakthroughs in image recognition, natural language processing, and more.",
        "explain neural networks": "Neural networks are computing systems inspired by biological brains, consisting of interconnected nodes (neurons) that process information in layers to recognize patterns and make decisions.",
        "what is natural language processing": "Natural Language Processing (NLP) is a branch of AI that enables computers to understand, interpret, and generate human language in a meaningful way.",
        "what is computer vision": "Computer vision is a field of AI that enables computers to interpret and understand visual information from the world, similar to human vision.",
        "how do self-driving cars work": "Self-driving cars use sensors like cameras, radar, and LiDAR to perceive their environment, then use AI algorithms to make driving decisions based on that data.",
        "what is blockchain": "Blockchain is a distributed ledger technology that records transactions across many computers, making them secure, transparent, and difficult to alter.",
        "explain big data": "Big data refers to extremely large datasets that can be analyzed computationally to reveal patterns, trends, and associations, especially relating to human behavior and interactions.",
        "what is the internet of things": "The Internet of Things (IoT) refers to the network of physical objects embedded with sensors, software, and connectivity to exchange data with other devices over the internet.",
        
        // Science (10 questions)
        "explain quantum computing": "Quantum computing uses quantum bits (qubits) that can exist in multiple states simultaneously, enabling it to solve certain problems much faster than classical computers.",
        "what is dna": "DNA (Deoxyribonucleic Acid) is the hereditary material in humans and almost all other organisms, containing the genetic instructions for development, functioning, growth, and reproduction.",
        "how do vaccines work": "Vaccines work by training the immune system to recognize and fight specific pathogens without causing the disease, using weakened or inactivated forms of the pathogen.",
        "explain photosynthesis": "Photosynthesis is the process by which plants, algae, and some bacteria convert light energy into chemical energy, producing oxygen and organic compounds from carbon dioxide and water.",
        "what is global warming": "Global warming refers to the long-term heating of Earth's climate system due to human activities, primarily fossil fuel burning, which increases heat-trapping greenhouse gas levels.",
        "explain evolution": "Evolution is the process by which species change over time through genetic variation and natural selection, leading to the diversity of life on Earth.",
        "what is gravity": "Gravity is a fundamental force that attracts two bodies toward each other, proportional to their masses and inversely proportional to the square of the distance between them.",
        "how do magnets work": "Magnets work due to the alignment of magnetic domains in ferromagnetic materials, creating north and south poles that attract or repel other magnetic materials.",
        "what is relativity": "Relativity, proposed by Einstein, describes how measurements of space and time differ for observers in different inertial frames of reference, especially at speeds approaching light.",
        "explain the periodic table": "The periodic table organizes chemical elements based on their atomic number, electron configuration, and recurring chemical properties, showing periodic trends.",
        
        // Nature & Environment (10 questions)
        "why is the ocean salty": "The ocean is salty because rivers dissolve salts from rocks and soil and carry them to the ocean, where water evaporates but salts remain, gradually increasing salinity over time.",
        "how do bees make honey": "Bees make honey by collecting nectar from flowers, enzymatically breaking down complex sugars into simple ones, and evaporating excess water through fanning with their wings.",
        "what causes earthquakes": "Earthquakes are caused by the sudden release of energy in Earth's crust, usually due to movement along geological faults or volcanic activity.",
        "explain the water cycle": "The water cycle describes how water evaporates from Earth's surface, rises into the atmosphere, cools and condenses to form clouds, and falls back as precipitation.",
        "what is biodiversity": "Biodiversity refers to the variety of life on Earth at all levels, from genes to ecosystems, and the ecological and evolutionary processes that sustain it.",
        "how do trees communicate": "Trees communicate through underground fungal networks (mycorrhizae) that connect their roots, allowing them to share nutrients and chemical warnings about threats.",
        "why do leaves change color": "Leaves change color in autumn because chlorophyll breaks down, revealing other pigments like carotenoids (yellow/orange) and anthocyanins (red/purple) that were masked during summer.",
        "what is coral bleaching": "Coral bleaching occurs when corals expel the symbiotic algae living in their tissues due to stress from warm water temperatures, causing them to turn white and potentially die.",
        "how do birds migrate": "Birds migrate using a combination of celestial navigation, Earth's magnetic field detection, visual landmarks, and innate genetic programming to travel between breeding and wintering grounds.",
        "what are fossils": "Fossils are the preserved remains or traces of ancient organisms, typically found in sedimentary rock, providing evidence of past life and evolutionary history.",
        
        // Philosophy & Psychology (10 questions)
        "what is consciousness": "Consciousness refers to the state of being aware of and able to think about one's own existence, sensations, thoughts, and surroundings.",
        "what is the meaning of life": "As an AI, I don't experience life, but many philosophers suggest that meaning comes from personal growth, relationships, and contributing to something greater than oneself.",
        "explain free will": "Free will is the philosophical concept that individuals have the capacity to make choices that are not determined by prior causes or divine intervention.",
        "what is ethics": "Ethics is the branch of philosophy that involves systematizing, defending, and recommending concepts of right and wrong conduct.",
        "what is happiness": "Happiness is a complex emotional state characterized by feelings of contentment, joy, and satisfaction, influenced by both genetic factors and life circumstances.",
        "explain mindfulness": "Mindfulness is the psychological practice of focusing one's awareness on the present moment, while calmly acknowledging and accepting feelings, thoughts, and bodily sensations.",
        "what is artificial consciousness": "Artificial consciousness refers to the hypothetical creation of conscious awareness in artificial systems, raising profound philosophical and ethical questions about the nature of consciousness.",
        "explain the trolley problem": "The trolley problem is a philosophical thought experiment about whether it's ethical to sacrifice one person to save several others, exploring utilitarian versus deontological ethics.",
        "what is reality": "Reality is the state of things as they actually exist, rather than as they may appear or might be imagined, with philosophical debates about its objective versus subjective nature.",
        "what is knowledge": "Knowledge is a justified true belief, according to traditional epistemology, though contemporary philosophy continues to debate its precise definition and nature.",
        
        // Space & Astronomy (10 questions)
        "how do black holes form": "Black holes form when massive stars collapse under their own gravity at the end of their life cycles, creating regions of spacetime with gravitational forces so strong that nothing can escape.",
        "what is dark matter": "Dark matter is a hypothetical form of matter that doesn't emit, absorb, or reflect light, but exerts gravitational effects, accounting for approximately 27% of the universe's mass-energy content.",
        "explain the big bang": "The Big Bang theory describes how the universe expanded from an extremely hot, dense initial state approximately 13.8 billion years ago, evolving to its current state.",
        "are we alone in the universe": "While no definitive evidence of extraterrestrial life exists, the vast number of planets in the habitable zone makes it statistically probable that life exists elsewhere in the universe.",
        "what is a light year": "A light-year is the distance light travels in one year, approximately 9.46 trillion kilometers (5.88 trillion miles), used to measure astronomical distances.",
        "how do stars form": "Stars form from collapsing clouds of gas and dust in space, where gravity pulls material together until nuclear fusion ignites in the core, creating a stable star.",
        "what is a supernova": "A supernova is a powerful stellar explosion that occurs when a massive star exhausts its nuclear fuel and collapses, or when a white dwarf accumulates too much material from a companion star.",
        "explain solar flares": "Solar flares are sudden flashes of increased brightness on the Sun's surface, caused by the release of magnetic energy stored in the solar atmosphere.",
        "what is the multiverse theory": "The multiverse theory suggests that our universe may be just one of many parallel universes that exist simultaneously, with potentially different physical laws and constants.",
        "how do telescopes work": "Telescopes work by collecting and focusing light from distant objects using lenses or mirrors, making them appear brighter, larger, and more detailed than they appear to the naked eye.",
        
        // General Knowledge (5 questions)
        "tell me a fun fact about space": "A day on Venus is longer than a year on Venus! It takes Venus 243 Earth days to rotate once on its axis, but only 225 Earth days to orbit the Sun.",
        "what is the fastest animal": "The peregrine falcon is the fastest animal, reaching speeds over 240 mph (386 km/h) during its hunting dive.",
        "how many languages are there": "There are approximately 7,000 languages spoken worldwide today, though many are endangered with fewer than 1,000 speakers.",
        "what is the deepest part of the ocean": "The Mariana Trench in the western Pacific Ocean is the deepest part, with the Challenger Deep reaching about 36,000 feet (10,972 meters) below sea level.",
        "how old is the earth": "Earth is approximately 4.54 billion years old, based on radiometric dating of meteorites and Earth's oldest rocks."
    },
    
    thinking: {
        // AI & Technology (10 questions)
        "what is ai": {
            steps: [
                "Analyzing your question about Artificial Intelligence...",
                "Retrieving foundational concepts from knowledge base...",
                "Categorizing different AI approaches and applications...",
                "Structuring comprehensive response with examples..."
            ],
            response: "Artificial Intelligence (AI) is a multidisciplinary field of computer science focused on creating systems capable of performing tasks that typically require human intelligence. \n\nCore Components:\n• Machine Learning: Algorithms that improve through experience\n• Natural Language Processing: Understanding and generating human language\n• Computer Vision: Interpreting visual information\n• Robotics: Intelligent physical systems\n• Expert Systems: Emulating human expert decision-making\n\nApplications span healthcare diagnostics, autonomous vehicles, financial analysis, and creative arts. Current research focuses on explainable AI, ethical considerations, and achieving artificial general intelligence (AGI)."
        },
        "what is deep learning": {
            steps: [
                "Processing neural network architectures...",
                "Examining hierarchical feature learning...",
                "Comparing with traditional machine learning...",
                "Compiling detailed explanation with applications..."
            ],
            response: "Deep learning represents a sophisticated subset of machine learning that uses neural networks with multiple layers (hence 'deep') to process data through hierarchical feature learning.\n\nKey Characteristics:\n• Multi-layer architecture for complex pattern recognition\n• Automatic feature extraction from raw data\n• Exceptional performance on unstructured data (images, text, audio)\n• Requires substantial computational resources and large datasets\n\nArchitectural Variations:\n1. Convolutional Neural Networks (CNNs) for image processing\n2. Recurrent Neural Networks (RNNs) for sequential data\n3. Transformers for natural language tasks\n4. Generative Adversarial Networks (GANs) for content creation\n\nDeep learning has revolutionized fields from medical imaging to language translation, though challenges remain in interpretability and data efficiency."
        },
        "explain neural networks": {
            steps: [
                "Examining biological inspiration...",
                "Mapping neuron connections to computational models...",
                "Analyzing forward and backward propagation...",
                "Structuring educational explanation..."
            ],
            response: "Neural networks are computational models inspired by biological neural networks in animal brains. Here's a comprehensive breakdown:\n\nFundamental Structure:\n1. Input Layer: Receives initial data\n2. Hidden Layers: Multiple layers that transform inputs through weighted connections\n3. Output Layer: Produces final predictions or classifications\n4. Neurons: Computational units applying activation functions\n5. Weights: Parameters adjusted during learning\n\nLearning Process:\n• Forward Propagation: Data flows through network, generating predictions\n• Loss Calculation: Difference between predictions and actual values\n• Backpropagation: Error signals propagate backward\n• Gradient Descent: Weights adjusted to minimize error\n\nTypes of Neural Networks:\n• Feedforward Networks: Basic architecture\n• Convolutional Networks: Specialized for spatial data\n• Recurrent Networks: Handle sequential data with memory\n• Autoencoders: Learn efficient data representations\n\nThis architecture enables recognition of complex patterns that traditional algorithms struggle with."
        },
        "explain quantum computing": {
            steps: [
                "Processing complex quantum computing concepts...",
                "Breaking down quantum principles into understandable components...",
                "Comparing quantum vs classical computing approaches...",
                "Preparing illustrative explanation..."
            ],
            response: "Quantum computing represents a fundamental shift from classical computing by leveraging quantum mechanical phenomena.\n\nCore Principles:\n• Superposition: Qubits can exist in multiple states simultaneously (0, 1, or both)\n• Entanglement: Quantum particles become correlated, with the state of one instantly affecting another regardless of distance\n• Quantum Interference: Probability amplitudes can constructively or destructively interfere\n• Quantum Gates: Operations that manipulate qubits while maintaining quantum coherence\n\nPotential Applications:\n1. Cryptography: Breaking current encryption methods\n2. Drug Discovery: Simulating molecular interactions\n3. Optimization: Solving complex logistics and scheduling problems\n4. Material Science: Discovering new materials with specific properties\n\nCurrent Challenges:\n• Decoherence: Maintaining quantum states long enough for computation\n• Error Correction: Developing robust quantum error correction\n• Scalability: Building systems with sufficient qubits\n\nWhile still emerging, quantum computing promises exponential speedups for specific problem classes."
        },
        "explain photosynthesis": {
            steps: [
                "Analyzing biological energy conversion processes...",
                "Examining chloroplast structure and function...",
                "Breaking down light-dependent and light-independent reactions...",
                "Compiling comprehensive explanation..."
            ],
            response: "Photosynthesis is the remarkable biochemical process by which plants, algae, and some bacteria convert light energy into chemical energy.\n\nTwo Main Stages:\n\n1. Light-Dependent Reactions:\n• Occur in thylakoid membranes of chloroplasts\n• Photons excite electrons in chlorophyll\n• Water molecules split (photolysis), releasing oxygen\n• ATP and NADPH produced as energy carriers\n\n2. Calvin Cycle (Light-Independent Reactions):\n• Occurs in chloroplast stroma\n• Carbon dioxide fixed into organic molecules\n• ATP and NADPH from light reactions provide energy\n• Glucose and other carbohydrates synthesized\n\nChemical Equation:\n6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂\n\nSignificance:\n• Primary energy source for most ecosystems\n• Oxygen production for aerobic organisms\n• Carbon dioxide sequestration mitigating climate change\n• Foundation of food chains and agricultural systems\n\nPhotosynthesis efficiency ranges from 3-6% in most plants, with ongoing research into artificial photosynthesis for sustainable energy."
        },
        "how do bees make honey": {
            steps: [
                "Examining bee colony social structure...",
                "Analyzing nectar collection and transformation...",
                "Studying enzymatic conversion processes...",
                "Compiling detailed honey production explanation..."
            ],
            response: "Honey production is a complex collaborative process involving thousands of worker bees in a highly organized social structure.\n\nStep-by-Step Process:\n\n1. Nectar Collection:\n• Forager bees visit 50-100 flowers per trip\n• Nectar stored in honey stomach (crop)\n• Enzymes begin breaking down complex sugars\n\n2. Transfer and Processing:\n• Nectar passed mouth-to-mouth between bees\n• Additional enzymes added (invertase, glucose oxidase)\n• Water content reduced from 70% to 20%\n• Complex sucrose converted to simpler glucose and fructose\n\n3. Storage and Ripening:\n• Processed nectar placed in honeycomb cells\n• Bees fan wings to accelerate evaporation\n• Wax caps seal cells when honey reaches 18% moisture\n\n4. Chemical Transformation:\n• Invertase breaks sucrose into glucose and fructose\n• Glucose oxidase produces hydrogen peroxide (natural preservative)\n• Acids and proteins create honey's unique properties\n\nHoney's remarkable preservation comes from low water content, acidity, and natural antibacterial compounds, allowing it to remain edible for centuries."
        },
        "what is consciousness": {
            steps: [
                "Analyzing philosophical perspectives on consciousness...",
                "Examining neuroscientific research...",
                "Considering subjective vs objective aspects...",
                "Structuring comprehensive response..."
            ],
            response: "Consciousness represents one of the most profound mysteries in both philosophy and science – the subjective experience of being and awareness.\n\nKey Perspectives:\n\nPhilosophical Approaches:\n• Dualism: Mind and body as separate substances (Descartes)\n• Materialism: Consciousness arises from physical processes\n• Panpsychism: Consciousness is fundamental to all matter\n• Idealism: Consciousness is primary, matter derives from it\n\nNeuroscientific Understanding:\n• Global Workspace Theory: Information becomes conscious when broadcast widely\n• Integrated Information Theory: Consciousness correlates with information integration\n• Predictive Processing: Brain as prediction machine generating conscious experience\n• Neural Correlates: Specific brain networks associated with conscious states\n\nCharacteristics of Consciousness:\n1. Subjectivity: First-person experience (qualia)\n2. Intentionality: Aboutness or directedness\n3. Unity: Integrated experience despite multiple senses\n4. Selective Attention: Focusing on specific aspects\n5. Self-Awareness: Awareness of being aware\n\nCurrent debates address whether consciousness can be fully explained physically or requires fundamentally new scientific paradigms."
        },
        "how do black holes form": {
            steps: [
                "Analyzing stellar evolution processes...",
                "Examining gravitational collapse mechanics...",
                "Studying Einstein's field equations...",
                "Compiling comprehensive formation explanation..."
            ],
            response: "Black holes form through extraordinary gravitational collapse under specific astrophysical conditions.\n\nFormation Pathways:\n\n1. Stellar Collapse (Most Common):\n• Massive stars (≥3 solar masses) exhaust nuclear fuel\n• Radiation pressure no longer counteracts gravity\n• Core collapses catastrophically\n• Supernova explosion ejects outer layers\n• Remaining core collapses into black hole if >3 solar masses\n\n2. Supermassive Black Holes (Galactic Centers):\n• Form through accretion and mergers over cosmic time\n• May start as stellar black holes that grow\n• Could form directly from collapse of massive gas clouds\n• Typically millions to billions of solar masses\n\n3. Primordial Black Holes (Theoretical):\n• Formed in early universe density fluctuations\n• Much smaller masses possible\n• Could explain dark matter\n\nEvent Horizon Characteristics:\n• Boundary where escape velocity equals light speed\n• Information paradox: What happens to information crossing horizon?\n• Hawking radiation: Quantum effects cause black hole evaporation\n\nCurrent research focuses on detecting gravitational waves from mergers and imaging event horizons directly."
        },
        "tell me a fun fact about space": {
            steps: [
                "Accessing astronomical database...",
                "Selecting interesting celestial phenomena...",
                "Verifying scientific accuracy...",
                "Formulating engaging response..."
            ],
            response: "Space is full of fascinating phenomena! Here are some particularly interesting facts:\n\nTime Dilation Effects:\n• GPS satellites experience time 38 microseconds/day faster due to relativity\n• Astronauts on ISS age slightly slower than Earth counterparts\n\nExtreme Environments:\n• Neutron Star Density: Sugar-cube-sized amount weighs ~1 billion tons\n• Space Silence: Sound cannot travel in vacuum - total silence\n• Boomerang Nebula: Coldest known place in universe at 1K (-272°C)\n\nCosmic Scale:\n• Observable Universe: 93 billion light-years diameter\n• Star Count: More stars than grains of sand on Earth\n• Ancient Light: Some photons reaching Earth began journey before humans existed\n\nEarth's Unique Position:\n• Moon stabilizing Earth's axial tilt, enabling stable climate\n• Jupiter's gravity clearing asteroids from inner solar system\n• Rare circular orbit maintaining consistent solar radiation\n\nThese facts highlight the extraordinary nature of our universe beyond Earth's familiar environment."
        }
    }
};

// Question categories for easy reference
const questionCategories = {
    "ai": {
        name: "AI & Technology",
        color: "blue",
        questions: [
            "What is artificial intelligence?",
            "Explain machine learning",
            "What is deep learning?",
            "How do neural networks work?",
            "What is natural language processing?",
            "Explain computer vision",
            "What is blockchain technology?",
            "How do self-driving cars work?",
            "What is the Internet of Things?",
            "Explain quantum computing"
        ]
    },
    "science": {
        name: "Science",
        color: "green",
        questions: [
            "Explain quantum mechanics",
            "What is DNA?",
            "How do vaccines work?",
            "Explain photosynthesis",
            "What is global warming?",
            "Explain evolution",
            "What is gravity?",
            "How do magnets work?",
            "What is relativity?",
            "Explain the periodic table"
        ]
    },
    "nature": {
        name: "Nature",
        color: "purple",
        questions: [
            "Why is the ocean salty?",
            "How do bees make honey?",
            "What causes earthquakes?",
            "Explain the water cycle",
            "What is biodiversity?",
            "How do trees communicate?",
            "Why do leaves change color?",
            "What is coral bleaching?",
            "How do birds migrate?",
            "What are fossils?"
        ]
    },
    "philosophy": {
        name: "Philosophy",
        color: "yellow",
        questions: [
            "What is consciousness?",
            "What is the meaning of life?",
            "Explain free will",
            "What is ethics?",
            "What is happiness?",
            "Explain mindfulness",
            "What is artificial consciousness?",
            "Explain the trolley problem",
            "What is reality?",
            "What is knowledge?"
        ]
    },
    "space": {
        name: "Space",
        color: "red",
        questions: [
            "How do black holes form?",
            "What is dark matter?",
            "Explain the Big Bang",
            "Are we alone in the universe?",
            "What is a light year?",
            "How do stars form?",
            "What is a supernova?",
            "Explain solar flares",
            "What is the multiverse theory?",
            "How do telescopes work?"
        ]
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { responseTemplates, questionCategories };
}