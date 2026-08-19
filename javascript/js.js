const spotlightSize = 200;

document.addEventListener('mousemove', function (event) {
    if (window.event) { // IE fix
        event = window.event;
    }
    // Get the coordinates of the title
    let titleRect = document.querySelector('.title').getBoundingClientRect();

    // Grab the mouse's X-position
    let mouseX = event.clientX;

    // Position spotlight x coordinate based on mouse x, center based on width of spotlight, take into account element x offset
    let spotlightX = mouseX - (spotlightSize / 2) - titleRect.left;

    // Grab the mouse's Y position
    let mouseY = event.clientY;

    // Position spotlight y coordinate based on mouse y, center based on width of spotlight, take into account element y offset
    let spotlightY = mouseY - (spotlightSize / 2) - titleRect.top;

    // Set x and y position of spotlight
    const element = document.querySelector('.title');
    element.style.backgroundPosition = spotlightX + 'px ' + spotlightY + 'px';
}, false);






/* COMPLETE JS — sticky stage + transform-driven stacking (matches your reference pattern) */
(function () {
    "use strict";

    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    var root = document.querySelector("#services-scroll");
    if (!root) return;

    var prefersReduced = !!(
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );

    var stage = root.querySelector(".svc__stage");
    var cards = Array.prototype.slice.call(root.querySelectorAll(".svc__card"));
    var imgs = Array.prototype.slice.call(root.querySelectorAll(".svc__img"));
    var triggers = Array.prototype.slice.call(
        root.querySelectorAll(".svc__trigger")
    );
    var progressFill = root.querySelector(".svc__progressFill");

    if (!stage || !cards.length || triggers.length !== cards.length) return;

    // read --svc-enter from CSS (fallback to stage height + 200)
    var enterY = 0;
    try {
        var v = window
            .getComputedStyle(document.documentElement)
            .getPropertyValue("--svc-enter");
        var n = parseFloat(v);
        enterY = isFinite(n) && n > 0 ? n : 0;
    } catch (e) { }
    if (!enterY) enterY = (stage.offsetHeight || 600) + 200;

    // z-index: later cards above earlier
    for (var z = 0; z < cards.length; z++) cards[z].style.zIndex = String(z + 1);

    // initial transforms: card0 at 0, others start fully below the stage (hidden)
    gsap.set(cards[0], { y: 0, scale: 1 });
    for (var i = 1; i < cards.length; i++)
        gsap.set(cards[i], { y: enterY, scale: 1 });

    gsap.set(progressFill, { scaleX: 0, transformOrigin: "0% 50%" });

    var activeImg = 0;
    function setActiveImage(i) {
        if (!imgs.length || i === activeImg) return;
        for (var k = 0; k < imgs.length; k++) {
            if (k === i) imgs[k].classList.add("is-active");
            else imgs[k].classList.remove("is-active");
        }
        activeImg = i;
    }

    // progress across whole trigger runway
    ScrollTrigger.create({
        trigger: root.querySelector(".svc__triggers"),
        start: "top top",
        end: "bottom bottom",
        onUpdate: function (st) {
            gsap.to(progressFill, {
                scaleX: st.progress,
                duration: prefersReduced ? 0 : 0.08,
                overwrite: true,
                ease: "none"
            });
        }
    });

    // transitions: next card moves from below (enterY) to 0; previous shrinks near the end
    for (var j = 0; j < cards.length - 1; j++) {
        (function (prevIdx, nextIdx) {
            var prev = cards[prevIdx];
            var next = cards[nextIdx];
            var trig = triggers[nextIdx];

            var tl = gsap.timeline({
                scrollTrigger: {
                    trigger: trig,
                    start: "top bottom", // next begins approaching from below
                    end: "top top+=24", // when next reaches the sticky top zone
                    scrub: true
                }
            });

            // next comes up into place (NO opacity animation)
            tl.to(next, { y: 0, ease: "none" }, 0);

            // prev shrinks only near the end of the overlap
            // prev shrinks only near the end of the overlap
            tl.to(
                prev,
                {
                    scale: prefersReduced ? 1 : 0.75,
                    y: prefersReduced ? 0 : -22,
                    ease: "none"
                },
                0
            );
        })(j, j + 1);
    }

    // image swaps based on which card is centered / current
    for (var t = 0; t < cards.length; t++) {
        (function (idx) {
            ScrollTrigger.create({
                trigger: triggers[idx],
                start: "top center",
                end: "bottom center",
                onEnter: function () {
                    setActiveImage(idx);
                },
                onEnterBack: function () {
                    setActiveImage(idx);
                }
            });
        })(t);
    }

    setActiveImage(0);
})();



document.addEventListener('DOMContentLoaded', function () {

    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.error('GSAP/ScrollTrigger failed to load — check network/CDN access.');
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const techs = [
        ['React', '#0091b3', 'Component-based UI library for fast interfaces.'],
        ['Next.js', '#0b0e14', 'Full-stack React framework for production.'],
        ['Node.js', '#1a9c5c', 'JavaScript runtime for scalable backends.'],
        ['Python', '#2f5fd6', 'Core language for AI, ML, and data pipelines.'],
        ['TypeScript', '#2f5fd6', 'Typed JavaScript for safer, larger codebases.'],
        ['AWS', '#c97c1f', 'Cloud infrastructure and scalable compute.'],
        ['Docker', '#0091b3', 'Containerized, portable application delivery.'],
        ['Kubernetes', '#7c3aed', 'Orchestration for distributed systems.'],
        ['OpenAI', '#0b0e14', 'Foundation models powering intelligent features.'],
        ['Gemini', '#7c3aed', 'Multimodal AI models for advanced reasoning.'],
        ['MongoDB', '#1a9c5c', 'Flexible document database for modern apps.'],
        ['PostgreSQL', '#2f5fd6', 'Reliable relational database at scale.'],
    ];

    const grid = document.getElementById('techGrid');

    // also reveal the section head
    ScrollTrigger.create({
        trigger: document.querySelector('.section-head'),
        start: 'top 90%',
        onEnter: () => document.querySelector('.section-head').classList.add('is-visible'),
        once: true
    });

    techs.forEach(([name, color, desc]) => {
        const el = document.createElement('div');
        el.className = 'tech-chip reveal';
        el.innerHTML = `<div class="tname"><span class="tdot" style="background:${color}"></span>${name}</div><div class="tdesc">${desc}</div>`;
        grid.appendChild(el);

        ScrollTrigger.create({
            trigger: el,
            start: 'top 90%',
            onEnter: () => el.classList.add('is-visible'),
            once: true
        });
    });

});


const { to, set, timeline, registerPlugin } = gsap

registerPlugin(ScrollTrigger)

const phoneElem = document.querySelector('#phone')
const timeElem = phoneElem.querySelector('.time')
const contentElem = phoneElem.querySelector('.content')
const articles = contentElem.querySelectorAll('article')

setTime(timeElem)
setInterval(() => setTime(timeElem), 5000)

articles.forEach((article, index) => {
    roll(contentElem, article, articles, index)
})

contentElem.addEventListener('scroll', e => {
    if (contentElem.scrollTop > 2550) {
        contentElem.scrollTop = 2550
    }
})

function roll(content, article, articles, index) {
    let animation = timeline().to(article, {
        '--clip': `${article.offsetHeight + 112}px`,
        '--compact-s': 1,
        '--compact-o': 1,
        duration: 1,
        delay: .05,
        ease: 'none'
    }).to(article, {
        '--border-radius-h': '180px',
        '--border-radius-v': '20px',
        repeat: 1,
        yoyo: true,
        duration: .15,
        onStart() {
            article.style.overflow = 'hidden'
        },
        onComplete() {
            article.style.overflow = 'visible'
        }
    }, 0).to(article, {
        '--article-r': getComputedStyle(article).getPropertyValue('--to-article-r'),
        '--article-x': getComputedStyle(article).getPropertyValue('--to-article-x'),
        '--article-y': getComputedStyle(article).getPropertyValue('--to-article-y'),
        duration: .15
    })

    if (index === 0) {
        animation.to(phoneElem, {
            '--headline-y': '-28px',
            duration: .3
        }, 1.05)
    }

    if (index === 1) {
        animation.to(articles[index - 1], {
            '--article-y': '-64px',
            '--article-r': '-2deg',
            duration: .15
        }, 1.08)
    }

    if (index === 2) {
        animation.to(articles[index - 2], {
            '--article-y': '-70px',
            duration: .15
        }, 1.14)
        animation.to(articles[index - 1], {
            '--article-y': '-42px',
            '--article-r': '-2deg',
            duration: .15
        }, 1.08)
    }

    if (index === articles.length - 1) {
        animation.to(phoneElem, {
            '--empty-mask': '0%',
            duration: .3
        })
    }

    return ScrollTrigger.create({
        animation,
        trigger: article,
        scroller: content,
        scrub: true,
        start: `top top+=184`,
        end: `bottom top+=112`
    })
}

function setTime(elem) {
    elem.textContent = new Date().toLocaleTimeString('en-US', {
        hour12: false,
        hour: 'numeric',
        minute: 'numeric',
    })
}

// Keep same progress after resize (Thanks to https://codepen.io/ZachSaucier)
const progressST = ScrollTrigger.create({
    scroller: contentElem,
    start: 0,
    end: 2550
})

let oldProgress

ScrollTrigger.addEventListener('refreshInit', () => {
    oldProgress = progressST.progress
    contentElem.scrollTop = 0
})

ScrollTrigger.addEventListener('refresh', () => {
    progressST.scroll(oldProgress * 2550)
})




    (function () {

        const form =
            document.getElementById(
                'zrContactForm'
            );

        if (!form) return;


        const nameInput =
            document.getElementById(
                'zrName'
            );

        const emailInput =
            document.getElementById(
                'zrEmail'
            );

        const phoneInput =
            document.getElementById(
                'zrPhone'
            );


        const nameError =
            document.getElementById(
                'zrNameError'
            );

        const emailError =
            document.getElementById(
                'zrEmailError'
            );

        const phoneError =
            document.getElementById(
                'zrPhoneError'
            );


        const success =
            document.getElementById(
                'zrContactSuccess'
            );


        function validateField(
            input,
            error
        ) {

            if (
                !input.value.trim()
            ) {

                input.classList.add(
                    'zr-error-input'
                );

                error.classList.add(
                    'zr-show'
                );

                return false;

            }


            input.classList.remove(
                'zr-error-input'
            );

            error.classList.remove(
                'zr-show'
            );

            return true;

        }


        nameInput.addEventListener(
            'input',
            function () {

                nameInput.classList.remove(
                    'zr-error-input'
                );

                nameError.classList.remove(
                    'zr-show'
                );

            }
        );


        emailInput.addEventListener(
            'input',
            function () {

                emailInput.classList.remove(
                    'zr-error-input'
                );

                emailError.classList.remove(
                    'zr-show'
                );

            }
        );


        phoneInput.addEventListener(
            'input',
            function () {

                phoneInput.classList.remove(
                    'zr-error-input'
                );

                phoneError.classList.remove(
                    'zr-show'
                );

            }
        );


        form.addEventListener(
            'submit',
            function (event) {

                event.preventDefault();


                const nameValid =
                    validateField(
                        nameInput,
                        nameError
                    );


                const emailValid =
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/
                        .test(
                            emailInput.value.trim()
                        );


                if (!emailValid) {

                    emailInput.classList.add(
                        'zr-error-input'
                    );

                    emailError.classList.add(
                        'zr-show'
                    );

                }
                else {

                    emailInput.classList.remove(
                        'zr-error-input'
                    );

                    emailError.classList.remove(
                        'zr-show'
                    );

                }


                const phoneValid =
                    /^[\d\s+\-()]{7,}$/
                        .test(
                            phoneInput.value.trim()
                        );


                if (!phoneValid) {

                    phoneInput.classList.add(
                        'zr-error-input'
                    );

                    phoneError.classList.add(
                        'zr-show'
                    );

                }
                else {

                    phoneInput.classList.remove(
                        'zr-error-input'
                    );

                    phoneError.classList.remove(
                        'zr-show'
                    );

                }


                if (
                    nameValid &&
                    emailValid &&
                    phoneValid
                ) {

                    success.classList.remove(
                        'zr-show'
                    );

                    void success.offsetWidth;

                    success.classList.add(
                        'zr-show'
                    );


                    form
                        .querySelectorAll(
                            'input'
                        )
                        .forEach(
                            function (input) {

                                input.value = '';

                            }
                        );

                }

            }
        );

    })();
