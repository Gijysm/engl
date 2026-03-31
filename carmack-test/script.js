const app = {
  answers: {
    t1: ['E', 'G', 'C', 'A', 'D'],
    t2: ['B', 'C', 'C', 'C', 'B'],
    t3: ['A', 'B', 'C', 'B', 'C', 'D', 'B', 'B', 'A', 'B'],
    t4: ["B", "A", "C", "B", "B", "A", "B", "C", "B", "D"]
  },

  state: {
    currentTaskIndex: 0,
    tasks: ['task-1', 'task-2', 'task-3', 'task-4'],
    responses: {
      t1: [null, null, null, null, null],
      t2: [null, null, null, null, null],
      t3: new Array(10).fill(null),
      t4: new Array(10).fill(null)
    }
  },

  init() {
    this.renderTask1();
    this.renderTask2();
    this.renderInlines(11, 20, 't3');
    this.renderInlines(21, 30, 't4');
    this.setupListeners();
    this.updateTaskView();
  },

  renderTask1() {
    const texts = [
      "1. Born in 1970, John Carmack grew up with an intense curiosity about how things worked. From a young age, he spent countless hours experimenting with an Apple II computer, teaching himself complex programming techniques.",
      "2. In 1991, Carmack co-founded id Software. It was here that he introduced groundbreaking mathematical algorithms that allowed for smooth, fast-paced graphics on standard personal computers.",
      "3. Unlike many corporate developers who protected their intellectual property fiercely, Carmack strongly believed that software architecture should be accessible to everyone.",
      "4. After decades of dominating traditional game development, Carmack sought a completely new technical challenge. In 2013, he officially joined Oculus VR as its Chief Technology Officer.",
      "5. Outside of digital worlds, Carmack has a profound, hands-on interest in real-world physics and space exploration. He founded Armadillo Aerospace, a company dedicated to building reusable suborbital rockets."
    ];

    const headlines = [
      "A Entering the Realm of Virtual Reality",
      "B Developing Educational Software for Schools",
      "C Supporting the Open-Source Movement",
      "D Reaching Beyond the Earth's Atmosphere",
      "E A Lifelong Passion Ignited",
      "F Selling the Company for Millions",
      "G Pioneering 3D Gaming",
      "H Creating the First Mobile Application"
    ];

    const container = document.getElementById('matching-container');
    texts.forEach((text, i) => {
        const block = document.createElement('div');
        block.className = 'card';
        block.innerHTML = `
            <p style="margin-bottom: 20px; font-weight: 500;">${text}</p>
            <div class="options-grid">
                ${headlines.map(h => `<button class="option-btn" data-qindex="${i}" data-val="${h[0]}"><span class="option-letter">${h[0]}</span> ${h.substring(2)}</button>`).join('')}
            </div>
        `;
        container.appendChild(block);
    });
  },

  renderTask2() {
    const questions = [
      { id: 6, q: "What was the main difference between Quake and previous games like Doom?", options: ["A It could be played on any computer without lag.", "B It featured a true 3D environment rather than a simulated one.", "C It was the first game to be released entirely for free.", "D It was designed primarily for mobile devices and consoles."] },
      { id: 7, q: "How did Carmack manage to make Quake run smoothly on 1990s computers?", options: ["A He invented a new graphical calculation algorithm.", "B He removed all the lighting effects from the game.", "C He demanded that players upgrade their hardware.", "D He bought more powerful servers for the players."] },
      { id: 8, q: "According to the text, what was unusual about Carmack's keyboard?", options: ["A It was specially designed for competitive gaming.", "B It was wirelessly connected to the internet.", "C It had no letters printed on the keys.", "D It lacked a spacebar and an enter key."] },
      { id: 9, q: "What major impact did Quake have on the gaming community besides graphics?", options: ["A It introduced the concept of virtual reality headsets.", "B It made dial-up internet connections obsolete.", "C It sparked the rise of e-sports and online competitive gaming.", "D It forced competing companies to close down permanently."] },
      { id: 10, q: "What did Carmack do with the Quake engine after the game's release?", options: ["A He sold it exclusively to the government.", "B He licensed it to other developers to create their own games.", "C He deleted the code to prevent copying and piracy.", "D He kept it a corporate secret for over ten years."] }
    ];

    const container = document.getElementById('q2-container');
    questions.forEach((q, idx) => {
        const qBlock = document.createElement('div');
        qBlock.className = 'question-item';
        qBlock.innerHTML = `
            <div class="question-num">${q.id}. ${q.q}</div>
            <div class="options-grid">
                ${q.options.map((opt, oIdx) => `
                    <button class="option-btn" data-qindex="${idx}" data-val="${['A', 'B', 'C', 'D'][oIdx]}">
                        <span class="option-letter">${['A', 'B', 'C', 'D'][oIdx]}</span> ${opt.substring(2)}
                    </button>
                `).join('')}
            </div>
        `;
        container.appendChild(qBlock);
    });
  },

  renderInlines(start, end, taskKey) {
    const opts = {
        11: ['A challenge', 'B trouble', 'C mistake', 'D hobby'],
        12: ['A letters', 'B code', 'C alphabets', 'D passwords'],
        13: ['A discovered', 'B destroyed', 'C invented', 'D copied'],
        14: ['A corner', 'B point', 'C line', 'D edge'],
        15: ['A feeling', 'B guessing', 'C understanding', 'D reading'],
        16: ['A amateur', 'B beginner', 'C failure', 'D genius'],
        17: ['A played', 'B created', 'C watched', 'D eaten'],
        18: ['A expensive', 'B free', 'C sale', 'D money'],
        19: ['A kept', 'B made', 'C done', 'D taken'],
        20: ['A pull', 'B push', 'C close', 'D stop'],
        21: ['A is', 'B was', 'C has been', 'D had been'],
        22: ['A has been', 'B is', 'C was', 'D will be'],
        23: ['A spends', 'B has spent', 'C spent', 'D was spending'],
        24: ['A wasn\'t', 'B hadn\'t been', 'C wouldn\'t be', 'D isn\'t'],
        25: ['A will be', 'B would be', 'C is', 'D was'],
        26: ['A are being', 'B is being', 'C have been', 'D will'],
        27: ['A should', 'B would', 'C might', 'D ought'],
        28: ['A who', 'B which', 'C whose', 'D whom'],
        29: ['A learn', 'B learning', 'C to learn', 'D learned'],
        30: ['A leaves', 'B will leave', 'C is leaving', 'D will have left']
    };

    for (let i = start; i <= end; i++) {
        const span = document.getElementById(`s${i}`);
        if (!span) continue;
        const select = document.createElement('select');
        select.className = 'inline-select';
        select.style.cssText = "margin: 0 5px; padding: 2px 8px; border-radius: 4px; border: 1px solid #cbd5e1; outline: none; color: #2563eb; font-weight: 600;";
        select.innerHTML = '<option value="">---</option>' + 
            opts[i].map((o, idx) => `<option value="${['A', 'B', 'C', 'D'][idx]}">${o.substring(2)}</option>`).join('');
        
        select.onchange = (e) => {
            this.state.responses[taskKey][i - start] = e.target.value;
            this.updateStats();
        };
        span.appendChild(select);
    }
  },

  setupListeners() {
    // Navigation
    document.querySelectorAll('.task-nav-btn').forEach((btn, idx) => {
        btn.onclick = () => {
            this.state.currentTaskIndex = idx;
            this.updateTaskView();
        };
    });

    document.getElementById('next-btn').onclick = () => {
        if (this.state.currentTaskIndex < 3) {
            this.state.currentTaskIndex++;
            this.updateTaskView();
        }
    };

    document.getElementById('prev-btn').onclick = () => {
        if (this.state.currentTaskIndex > 0) {
            this.state.currentTaskIndex--;
            this.updateTaskView();
        }
    };

    // Option Buttons
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.option-btn');
        if (!btn) return;
        
        const sectionId = btn.closest('section').id;
        const taskKey = sectionId === 'task-1' ? 't1' : 't2';
        const qIdx = parseInt(btn.dataset.qindex);
        const val = btn.dataset.val;

        // Visual
        const optionsInBlock = btn.parentElement.querySelectorAll('.option-btn');
        optionsInBlock.forEach(o => o.classList.remove('selected'));
        btn.classList.add('selected');

        // Logic
        this.state.responses[taskKey][qIdx] = val;
        this.updateStats();
    });

    // Final Submit
    document.getElementById('final-submit-btn').onclick = () => this.showResults();
  },

  updateTaskView() {
    const sections = ['task-1', 'task-2', 'task-3', 'task-4'];
    const currentId = sections[this.state.currentTaskIndex];

    document.querySelectorAll('.task-section').forEach(s => s.style.display = 'none');
    document.getElementById(currentId).style.display = 'block';

    document.querySelectorAll('.task-nav-btn').forEach((b, idx) => {
        b.classList.toggle('active', idx === this.state.currentTaskIndex);
    });

    // Buttons
    document.getElementById('prev-btn').style.visibility = this.state.currentTaskIndex === 0 ? 'hidden' : 'visible';
    document.getElementById('next-btn').style.display = this.state.currentTaskIndex === 3 ? 'none' : 'block';
    document.getElementById('final-submit-btn').style.display = this.state.currentTaskIndex === 3 ? 'block' : 'none';
  },

  updateStats() {
    let answered = 0;
    const { t1, t2, t3, t4 } = this.state.responses;
    answered += t1.filter(x => x !== null).length;
    answered += t2.filter(x => x !== null).length;
    answered += t3.filter(x => x !== null).length;
    answered += t4.filter(x => x !== null).length;

    document.getElementById('exam-stats').textContent = `Completed: ${answered} / 30 questions`;
    
    // Update nav bullets
    document.querySelectorAll('.task-nav-btn').forEach((btn, idx) => {
        const key = ['t1','t2','t3','t4'][idx];
        const isComplete = this.state.responses[key].every(x => x !== null);
        btn.classList.toggle('completed', isComplete);
    });
  },

  showResults() {
    let score = 0;
    const { t1, t2, t3, t4 } = this.state.responses;
    const { answers } = this;
    
    t1.forEach((v, i) => { if (v === answers.t1[i]) score++; });
    t2.forEach((v, i) => { if (v === answers.t2[i]) score++; });
    t3.forEach((v, i) => { if (v === answers.t3[i]) score++; });
    t4.forEach((v, i) => { if (v === answers.t4[i]) score++; });

    document.getElementById('results-modal').style.display = 'flex';
    document.getElementById('final-score').textContent = `${score}/30`;
    
    const comment = document.getElementById('final-comment');
    if (score === 30) comment.textContent = "Outstanding Performance! You've mastered the content.";
    else if (score > 25) comment.textContent = "Excellent! You are ready for advanced certification.";
    else if (score > 15) comment.textContent = "Pass. You have a solid grasp of the material.";
    else comment.textContent = "Below passing threshold. We recommend further review.";
  }
};

app.init();
