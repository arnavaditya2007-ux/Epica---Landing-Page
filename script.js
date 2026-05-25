document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.05
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-element');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden-element');
    hiddenElements.forEach((el) => observer.observe(el));

    // --- Storytelling Narrative Data ---
    const chapters = {
        1: {
            narrative: "It begins with a single word, a spark in the dark...",
            mascot: "Welcome to the start of your journey! Every epic has a beginning.",
            mood: { '--orb-1-color': '#ffb7b2', '--orb-2-color': '#ffdac1', '--accent-color': '#6d28d9', '--navbar-bg': 'rgba(255, 255, 255, 0.2)' }
        },
        2: {
            narrative: "Echoes of legends past whisper through the halls of time...",
            mascot: "Look at these tales! Each one is a world waiting to be explored.",
            mood: { '--orb-1-color': '#a78bfa', '--orb-2-color': '#8b5cf6', '--accent-color': '#7c3aed', '--navbar-bg': 'rgba(255, 255, 255, 0.2)' }
        },
        3: {
            narrative: "In the silence, we find the strength to truly see...",
            mascot: "Peace and quiet. That's the secret to a great story, don't you think?",
            mood: { '--orb-1-color': '#60a5fa', '--orb-2-color': '#3b82f6', '--accent-color': '#2563eb', '--navbar-bg': 'rgba(255, 255, 255, 0.2)' }
        },
        4: {
            narrative: "A secret garden, where your own thoughts take root...",
            mascot: "This is your space. Your diary, your rules. I'll keep the secrets!",
            mood: { '--orb-1-color': '#34d399', '--orb-2-color': '#10b981', '--accent-color': '#059669', '--navbar-bg': 'rgba(255, 255, 255, 0.2)' }
        },
        5: {
            narrative: "Laughter is the melody that makes life a masterpiece...",
            mascot: "Ready for a break? Even heroes need some fun and games!",
            mood: { '--orb-1-color': '#f87171', '--orb-2-color': '#ef4444', '--accent-color': '#dc2626', '--navbar-bg': 'rgba(255, 255, 255, 0.2)' }
        },
        6: {
            narrative: "The horizon beckons, filled with dreams yet to be written...",
            mascot: "The future is bright! I'm evolving too, you know. Beep boop!",
            mood: { '--orb-1-color': '#fbbf24', '--orb-2-color': '#f59e0b', '--accent-color': '#d97706', '--navbar-bg': 'rgba(255, 255, 255, 0.2)' }
        },
        7: {
            narrative: "And finally, the world fades, leaving only the story.",
            mascot: "Total immersion. This is where the magic really happens.",
            mood: { '--orb-1-color': '#ec4899', '--orb-2-color': '#db2777', '--accent-color': '#be185d', '--navbar-bg': 'rgba(255, 255, 255, 0.2)' }
        }
    };



    let lastChapter = -1;
    const narrativeTextEl = document.getElementById('narrativeText');
    const mascotBubble = document.querySelector('.mascot-speech-bubble');

    let narrativeInterval;
    let mascotInterval;

    function typeWriter(element, text, speed = 50, isMascot = false) {
        if (!element) return;
        
        // Clear previous interval for this specific type
        if (isMascot) {
            if (mascotInterval) clearInterval(mascotInterval);
        } else {
            if (narrativeInterval) clearInterval(narrativeInterval);
        }

        element.textContent = '';
        let i = 0;
        
        const timer = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
            }
        }, speed);

        if (isMascot) mascotInterval = timer;
        else narrativeInterval = timer;
    }

    const updateStoryteller = () => {
        const scrollPos = window.scrollY + window.innerHeight / 2;
        const chaptersList = document.querySelectorAll('.story-chapter');
        let closestChapterId = lastChapter === -1 ? 1 : lastChapter;
        let minDistance = Infinity;

        chaptersList.forEach(chapter => {
            const top = chapter.offsetTop;
            const height = chapter.offsetHeight;
            const chapterCenter = top + height / 2;
            const distance = Math.abs(scrollPos - chapterCenter);

            if (distance < minDistance) {
                minDistance = distance;
                closestChapterId = parseInt(chapter.getAttribute('data-chapter'));
            }

            if (window.scrollY + window.innerHeight > top && window.scrollY < top + height) {
                chapter.classList.add('active-chapter');
            } else {
                chapter.classList.remove('active-chapter');
            }
        });

        let currentChapterId = closestChapterId;

        if (currentChapterId !== lastChapter) {
            const data = chapters[currentChapterId];
            if (data) {
                // Update Narrative
                document.documentElement.style.setProperty('--narrative-opacity', '1');
                typeWriter(narrativeTextEl, data.narrative, 40, false);
                
                // Update Mascot
                typeWriter(mascotBubble, data.mascot, 30, true);

                // Update Background Atmosphere
                Object.entries(data.mood).forEach(([prop, value]) => {
                    document.documentElement.style.setProperty(prop, value);
                });

                lastChapter = currentChapterId;
            }
        }

        // Show narrative overlay only when scrolling away from hero
        if (window.scrollY < 200) {
            document.documentElement.style.setProperty('--narrative-opacity', '0');
        } else {
            document.documentElement.style.setProperty('--narrative-opacity', '1');
        }

        };

    window.addEventListener('scroll', updateStoryteller);
    updateStoryteller();


    // --- Original Scroll Handlers Integrated ---
    const navbar = document.querySelector('.navbar');
    const floatingBtn = document.getElementById('floatingDownload');
    const scrollVine = document.getElementById('scrollVine');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }


        if (window.scrollY > 500 && floatingBtn) {
            floatingBtn.classList.add('show-fab');
        } else if (floatingBtn) {
            floatingBtn.classList.remove('show-fab');
        }

        // Progress Vine
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (scrollVine) scrollVine.style.height = scrolled + "%";
    });


    // --- Typographic Spotlight (handled in master loop) ---
    const spotlight = document.querySelector('.cursor-spotlight');


    // --- Daily Quotes Carousel ---
    const quotes = [
        { text: "The sand of the arena shifted under Kael’s boots, every grain a reminder of the thousands who had fallen.", author: "Arena of Champions" },
        { text: "Prophecies are the stuff of children's tales. Our kingdom faces real threats, not legends.", author: "War of the Twin Dragons" },
        { text: "The Sword of Veridion had not seen the light of day in nearly a thousand years. Until now.", author: "The Sword of the Betrayed" },
        { text: "Lose yourself in the words, for they are the only truth in a world of shadows.", author: "Epica Philosophy" }
    ];

    let currentQuote = 0;
    const quoteText = document.getElementById('dailyQuote');
    const quoteAuthor = document.getElementById('quoteAuthor');
    const progressBar = document.querySelector('.quote-progress-bar');

    const updateQuote = () => {
        if (!quoteText) return;
        currentQuote = (currentQuote + 1) % quotes.length;
        quoteText.style.opacity = 0;
        quoteAuthor.style.opacity = 0;
        setTimeout(() => {
            quoteText.textContent = quotes[currentQuote].text;
            quoteAuthor.textContent = "— " + quotes[currentQuote].author;
            quoteText.style.opacity = 1;
            quoteAuthor.style.opacity = 1;
            if (progressBar) {
                progressBar.style.transition = 'none';
                progressBar.style.width = '0%';
                setTimeout(() => {
                    progressBar.style.transition = 'width 8s linear';
                    progressBar.style.width = '100%';
                }, 50);
            }
        }, 500);
    };

    if (progressBar) {
        progressBar.style.transition = 'width 8s linear';
        progressBar.style.width = '100%';
        setInterval(updateQuote, 8000);
    }

    // --- Mood Switcher ---
    const moodBtns = document.querySelectorAll('.mood-btn');
    moodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            moodBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const mood = btn.getAttribute('data-mood');
            document.body.className = '';
            if (mood !== 'dawn') document.body.classList.add('mood-' + mood);
            
            // Mascot Reaction
            const mascotBubble = document.querySelector('.mascot-speech-bubble');
            if (mood === 'midnight') typeWriter(mascotBubble, "Power-saving mode... zzz.", 30, true);
            else if (mood === 'forest') typeWriter(mascotBubble, "Analyzing nature spirits...", 30, true);
            else typeWriter(mascotBubble, "System ready for stories!", 30, true);

        });
    });

    // --- Easter Egg: Mascot Frenzy ---
    let mascotClicks = 0;
    const mascot = document.getElementById('epicaMascot');
    if (mascot) {
        mascot.addEventListener('click', () => {
            mascotClicks++;
            const bubble = mascot.querySelector('.mascot-speech-bubble');
            
            if (mascotClicks === 5) {
                typeWriter(bubble, "WHOAAA! TOO MUCH ENERGY!!", 20, true);
                mascot.classList.add('mascot-frenzy');
                setTimeout(() => {
                    mascot.classList.remove('mascot-frenzy');
                    mascotClicks = 0;
                    typeWriter(bubble, "Whew... I'm dizzy.", 30, true);
                }, 3000);
            } else {
                const messages = ["Beep boop!", "Hehe, that tickles!", "Analyzing fingerprints...", "Need a story scan?", "Click me again!"];
                typeWriter(bubble, messages[Math.floor(Math.random() * messages.length)], 30, true);
            }
            
            mascot.style.transform = 'scale(1.3) rotate(10deg)';
            setTimeout(() => mascot.style.transform = '', 300);
        });
    }

    // --- Easter Egg: Logo Mystery ---
    const logo = document.querySelector('.logo');
    let logoClicks = 0;
    if (logo) {
        logo.addEventListener('click', () => {
            logoClicks++;
            if (logoClicks === 3) {
                logo.classList.add('mystery-mode');
                createStarShower();
                setTimeout(() => {
                    logo.classList.remove('mystery-mode');
                    logoClicks = 0;
                }, 5000);
            }
        });
    }

    // --- Easter Egg: Artifact Harmony ---
    const artifacts = document.querySelectorAll('.artifact');
    let artifactSequence = [];
    artifacts.forEach(art => {
        art.addEventListener('mouseenter', () => {
            const type = art.className.split(' ')[1];
            if (!artifactSequence.includes(type)) {
                artifactSequence.push(type);
                art.style.filter = 'brightness(2) drop-shadow(0 0 15px var(--accent-color))';
                
                if (artifactSequence.length === artifacts.length) {
                    createStarShower();
                    artifactSequence = [];
                    setTimeout(() => {
                        artifacts.forEach(a => a.style.filter = '');
                    }, 2000);
                }
            }
        });
    });

    function createStarShower() {
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const star = document.createElement('div');
                star.className = 'star-shower-particle';
                star.innerHTML = '✦';
                star.style.left = Math.random() * 100 + 'vw';
                star.style.color = `hsl(${Math.random() * 360}, 70%, 70%)`;
                star.style.fontSize = (Math.random() * 20 + 10) + 'px';
                document.body.appendChild(star);
                setTimeout(() => star.remove(), 2000);
            }, i * 50);
        }
    }

    // --- Easter Egg: Scroll Warp ---
    let lastScrollTop = 0;
    let scrollVelocity = 0;
    const bgAnim = document.querySelector('.background-animation');

    window.addEventListener('scroll', () => {
        const st = window.pageYOffset || document.documentElement.scrollTop;
        scrollVelocity = Math.abs(st - lastScrollTop);
        lastScrollTop = st <= 0 ? 0 : st;

        if (scrollVelocity > 100) {
            bgAnim.classList.add('warping');
            document.documentElement.style.setProperty('--warp-intensity', Math.min(scrollVelocity / 10, 20));
            clearTimeout(window.warpTimer);
            window.warpTimer = setTimeout(() => {
                bgAnim.classList.remove('warping');
                document.documentElement.style.setProperty('--warp-intensity', '0');
            }, 200);
        }
    });

    // --- Button Click Confetti ---
    const allBtns = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline, .read-snippet-btn');
    allBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            createConfetti(e.clientX, e.clientY);
        });
    });

    function createConfetti(x, y) {
        for (let i = 0; i < 15; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '10000';
            confetti.style.background = `hsl(${Math.random() * 360}, 70%, 70%)`;
            confetti.style.left = x + 'px';
            confetti.style.top = y + 'px';
            confetti.style.width = '8px';
            confetti.style.height = '8px';
            confetti.style.borderRadius = '50%';
            document.body.appendChild(confetti);
            
            const destX = (Math.random() - 0.5) * 200;
            const destY = (Math.random() - 0.5) * 200;
            
            confetti.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${destX}px, ${destY}px) scale(0)`, opacity: 0 }
            ], { duration: 1000, easing: 'cubic-bezier(0, .9, .57, 1)' });
            
            setTimeout(() => confetti.remove(), 1000);
        }
    }

    // Story Modal Logic
    const storyData = {
        arena: { title: "Arena of Champions", genre: "Action & Combat", text: "The sun beat down on the colossal stone structure known as the Crucible..." },
        sword: { title: "The Sword of the Betrayed", genre: "Mystery & History", text: "The rain fell in sheets over the ancient city of Veridia..." },
        dragons: { title: "War of the Twin Dragons", genre: "Epic Fantasy", text: "The War of the Twin Dragons began not with a battle cry..." }
    };

    const modal = document.getElementById('storyModal');
    const closeBtn = document.querySelector('.close-modal');
    const readBtns = document.querySelectorAll('.read-snippet-btn');

    readBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const storyKey = btn.getAttribute('data-story');
            const data = storyData[storyKey];
            if (data) {
                document.getElementById('modalTitle').textContent = data.title;
                document.getElementById('modalGenre').textContent = data.genre;
                document.getElementById('modalText').textContent = data.text;
                modal.classList.add('show');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    const closeModal = () => { if (modal) { modal.classList.remove('show'); document.body.style.overflow = ''; } };
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

    // --- Physics-Driven Background System ---
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let physicsParticles = [];
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };
    let scrollSpeed = 0;
    let prevScrollY = window.scrollY;

    const PHYSICS = {
        FRICTION: 0.97,
        MOUSE_RADIUS: 200,
        MOUSE_FORCE: 0.08,
        DRIFT_SPEED: 0.15,
        PARTICLE_COUNT: 55,
        CONNECTION_DIST: 150,
        SCROLL_PUSH: 0.6,
        RETURN_FORCE: 0.005,
        GRAVITY: 0.01
    };

    const initCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };

    class PhysicsParticle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.homeX = this.x;
            this.homeY = this.y;
            this.vx = 0;
            this.vy = 0;
            this.size = Math.random() * 6 + 2;
            this.mass = this.size * 0.5;
            this.baseOpacity = Math.random() * 0.3 + 0.08;
            this.opacity = this.baseOpacity;
            this.hue = Math.random() * 60 + 10;
            this.phase = Math.random() * Math.PI * 2;
            this.driftAngle = Math.random() * Math.PI * 2;
        }

        applyForce(fx, fy) {
            this.vx += fx / this.mass;
            this.vy += fy / this.mass;
        }

        update(time) {
            // Gentle organic drift
            this.driftAngle += 0.003;
            const driftX = Math.cos(this.driftAngle + this.phase) * PHYSICS.DRIFT_SPEED;
            const driftY = Math.sin(this.driftAngle * 0.7 + this.phase) * PHYSICS.DRIFT_SPEED;
            this.vx += driftX * 0.02;
            this.vy += driftY * 0.02;

            // Subtle gravity pull downward
            this.vy += PHYSICS.GRAVITY;

            // Soft return to home position
            const dhx = this.homeX - this.x;
            const dhy = this.homeY - this.y;
            this.vx += dhx * PHYSICS.RETURN_FORCE;
            this.vy += dhy * PHYSICS.RETURN_FORCE;

            // Mouse interaction
            if (mouse.active) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < PHYSICS.MOUSE_RADIUS && dist > 0) {
                    const force = (PHYSICS.MOUSE_RADIUS - dist) / PHYSICS.MOUSE_RADIUS;
                    const angle = Math.atan2(dy, dx);
                    // Repulsion from cursor
                    this.vx += Math.cos(angle) * force * PHYSICS.MOUSE_FORCE;
                    this.vy += Math.sin(angle) * force * PHYSICS.MOUSE_FORCE;
                    // Glow near cursor
                    this.opacity = this.baseOpacity + force * 0.5;
                } else {
                    this.opacity += (this.baseOpacity - this.opacity) * 0.05;
                }
            }

            // Scroll push — wind effect
            this.vy -= scrollSpeed * PHYSICS.SCROLL_PUSH * (1 / this.mass);

            // Apply friction
            this.vx *= PHYSICS.FRICTION;
            this.vy *= PHYSICS.FRICTION;

            // Clamp velocity
            const maxV = 4;
            this.vx = Math.max(-maxV, Math.min(maxV, this.vx));
            this.vy = Math.max(-maxV, Math.min(maxV, this.vy));

            // Move
            this.x += this.vx;
            this.y += this.vy;

            // Wrap around edges softly
            if (this.x < -50) { this.x = canvas.width + 50; this.homeX = this.x; }
            if (this.x > canvas.width + 50) { this.x = -50; this.homeX = this.x; }
            if (this.y < -50) { this.y = canvas.height + 50; this.homeY = this.y; }
            if (this.y > canvas.height + 50) { this.y = -50; this.homeY = this.y; }
        }

        draw() {
            const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
            const glow = Math.min(speed * 3, 15);

            ctx.save();
            ctx.globalAlpha = Math.min(this.opacity, 0.8);

            // Glow aura
            if (glow > 2) {
                ctx.shadowBlur = glow;
                ctx.shadowColor = `hsla(${this.hue}, 60%, 70%, 0.6)`;
            }

            ctx.strokeStyle = `hsla(${this.hue}, 50%, 75%, ${this.opacity})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.stroke();

            // Fill for larger particles
            if (this.size > 4) {
                ctx.fillStyle = `hsla(${this.hue}, 50%, 75%, ${this.opacity * 0.3})`;
                ctx.fill();
            }

            ctx.restore();
        }
    }

    // Draw faint connections between nearby particles
    function drawConnections() {
        ctx.save();
        for (let i = 0; i < physicsParticles.length; i++) {
            for (let j = i + 1; j < physicsParticles.length; j++) {
                const a = physicsParticles[i];
                const b = physicsParticles[j];
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < PHYSICS.CONNECTION_DIST) {
                    const alpha = (1 - dist / PHYSICS.CONNECTION_DIST) * 0.08;
                    ctx.strokeStyle = `rgba(180, 160, 220, ${alpha})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }
        }
        ctx.restore();
    }

    // --- Physics-Driven Floating Artifacts ---
    const artifactEls = document.querySelectorAll('.artifact');
    const artifactPhysics = [];

    artifactEls.forEach(el => {
        const rect = el.getBoundingClientRect();
        artifactPhysics.push({
            el,
            x: 0,
            y: 0,
            vx: 0,
            vy: 0,
            rotation: 0,
            rotVel: 0,
            homeX: 0,
            homeY: 0,
            mass: 3 + Math.random() * 2,
            phase: Math.random() * Math.PI * 2,
            driftAngle: Math.random() * Math.PI * 2
        });
    });

    function updateArtifactPhysics() {
        artifactPhysics.forEach(art => {
            // Organic breathing drift
            art.driftAngle += 0.004;
            const driftX = Math.cos(art.driftAngle + art.phase) * 0.08;
            const driftY = Math.sin(art.driftAngle * 0.6 + art.phase) * 0.12;
            art.vx += driftX;
            art.vy += driftY;

            // Soft return
            art.vx += (art.homeX - art.x) * 0.008;
            art.vy += (art.homeY - art.y) * 0.008;

            // Mouse interaction — gentle attraction for artifacts
            if (mouse.active) {
                const rect = art.el.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                const dx = mouse.x - cx;
                const dy = mouse.y - cy;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 250 && dist > 0) {
                    const force = (250 - dist) / 250;
                    // Gentle attraction towards cursor
                    art.vx += (dx / dist) * force * 0.15;
                    art.vy += (dy / dist) * force * 0.15;
                    // Spin response
                    art.rotVel += force * 0.3;
                }
            }

            // Scroll wind
            art.vy -= scrollSpeed * 0.3;

            // Friction
            art.vx *= 0.94;
            art.vy *= 0.94;
            art.rotVel *= 0.95;

            // Clamp
            art.vx = Math.max(-3, Math.min(3, art.vx));
            art.vy = Math.max(-3, Math.min(3, art.vy));

            // Move
            art.x += art.vx;
            art.y += art.vy;
            art.rotation += art.rotVel;

            // Apply transform
            art.el.style.transform = `translate(${art.x}px, ${art.y}px) rotate(${art.rotation}deg)`;
            art.el.style.transition = 'none';
        });
    }

    // --- Orb Physics ---
    const orbs = document.querySelectorAll('.orb');
    const orbPhysics = [];
    orbs.forEach(orb => {
        orbPhysics.push({
            el: orb,
            x: 0, y: 0,
            vx: 0, vy: 0,
            phase: Math.random() * Math.PI * 2,
            driftAngle: Math.random() * Math.PI * 2,
            mass: 8
        });
    });

    function updateOrbPhysics() {
        orbPhysics.forEach(o => {
            o.driftAngle += 0.001;
            o.vx += Math.cos(o.driftAngle + o.phase) * 0.02;
            o.vy += Math.sin(o.driftAngle * 0.5 + o.phase) * 0.02;

            // Mouse repulsion for orbs — very gentle
            if (mouse.active) {
                const rect = o.el.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                const dx = cx - mouse.x;
                const dy = cy - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 400 && dist > 0) {
                    const force = (400 - dist) / 400;
                    o.vx += (dx / dist) * force * 0.03;
                    o.vy += (dy / dist) * force * 0.03;
                }
            }

            // Scroll influence
            o.vy -= scrollSpeed * 0.1;

            // Soft return
            o.vx += -o.x * 0.002;
            o.vy += -o.y * 0.002;

            // Friction
            o.vx *= 0.98;
            o.vy *= 0.98;

            o.x += o.vx;
            o.y += o.vy;

            o.el.style.transform = `translate(${o.x}px, ${o.y}px)`;
            o.el.style.transition = 'none';
        });
    }

    // --- Master Animation Loop ---
    let animTime = 0;
    function masterAnimate() {
        animTime++;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Update scroll velocity
        const currentScroll = window.scrollY;
        scrollSpeed = (currentScroll - prevScrollY) * 0.05;
        scrollSpeed = Math.max(-2, Math.min(2, scrollSpeed));
        prevScrollY = currentScroll;
        
        // Smoothly update global scroll variable for CSS parallax
        document.documentElement.style.setProperty('--scroll-y', currentScroll);

        // Update & draw particles
        physicsParticles.forEach(p => {
            p.update(animTime);
            p.draw();
        });

        drawConnections();
        updateArtifactPhysics();
        updateOrbPhysics();

        requestAnimationFrame(masterAnimate);
    }

    // Mouse tracking
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;

        // Spotlight
        if (spotlight) {
            spotlight.style.left = e.clientX + 'px';
            spotlight.style.top = e.clientY + 'px';
        }
    });

    window.addEventListener('mouseleave', () => { mouse.active = false; });

    // Setup
    function setupPhysicsParticles() {
        physicsParticles = [];
        for (let i = 0; i < PHYSICS.PARTICLE_COUNT; i++) {
            physicsParticles.push(new PhysicsParticle());
        }
    }

    window.addEventListener('resize', () => {
        initCanvas();
        setupPhysicsParticles();
    });

    initCanvas();
    setupPhysicsParticles();
    masterAnimate();

    // --- Fairy Trail Logic ---
    const fairyPath = document.getElementById('fairyPath');
    if (fairyPath) {
        const pathLength = fairyPath.getTotalLength();
        fairyPath.style.strokeDasharray = pathLength + ' ' + pathLength;
        fairyPath.style.strokeDashoffset = pathLength;

        window.addEventListener('scroll', () => {
            const scrollPercent = (document.documentElement.scrollTop + document.body.scrollTop) / (document.documentElement.scrollHeight - document.documentElement.clientHeight);
            const drawLength = pathLength * scrollPercent;
            fairyPath.style.strokeDashoffset = pathLength - drawLength;
        });
    }

    // --- Button Micro-Confetti & Floating Hearts ---
    const primaryBtns = document.querySelectorAll('.btn-primary, .play-store-btn, .footer-nav-btn, .mood-btn, .read-snippet-btn');
    const interactiveElements = document.querySelectorAll('.glass-card, .story-card, .vision-card, .mascot-container');
    
    primaryBtns.forEach(btn => {
        btn.addEventListener('mouseenter', (e) => {
            const color = getComputedStyle(document.body).getPropertyValue('--accent-color');
            for (let i = 0; i < 8; i++) {
                const particle = document.createElement('div');
                particle.className = 'btn-particle';
                particle.style.background = color;
                particle.style.left = '50%';
                particle.style.top = '50%';
                
                const angle = Math.random() * Math.PI * 2;
                const dist = 30 + Math.random() * 50;
                const tx = Math.cos(angle) * dist;
                const ty = Math.sin(angle) * dist;
                
                particle.style.setProperty('--tx', `${tx}px`);
                particle.style.setProperty('--ty', `${ty}px`);
                particle.style.animation = `particleFly ${0.6 + Math.random() * 0.4}s ease-out forwards`;
                
                btn.appendChild(particle);
                setTimeout(() => particle.remove(), 1000);
            }
        });
    });

    const spawnFloatingHeart = (x, y) => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = '♥';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        // Randomize slight offset
        heart.style.marginLeft = (Math.random() * 20 - 10) + 'px';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    };

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', (e) => {
            // Spawn 1 or 2 small hearts near the mouse cursor
            const rect = el.getBoundingClientRect();
            spawnFloatingHeart(e.clientX, rect.top);
            if (Math.random() > 0.5) {
                setTimeout(() => spawnFloatingHeart(e.clientX + 15, rect.top + 10), 150);
            }
        });
    });


    // --- Interface Previewer Logic ---
    window.togglePreviewFilter = (filter) => {
        const win = document.getElementById('previewWindow');
        if (!win) return;
        win.className = 'preview-window ' + (filter === 'reset' ? '' : filter);
    };
});
