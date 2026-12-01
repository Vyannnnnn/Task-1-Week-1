import { Collapse } from "bootstrap";
import { gsap } from "gsap";
    
import { Draggable } from "gsap/Draggable";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(Draggable,ScrollTrigger);

// scroll progress bar
function updateProgress() {
  const scrollTop = window.scrollY;
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docH > 0 ? (scrollTop / docH) * 100 : 0;
  const progressEl = document.getElementById("scrollProgress");
  if (!progressEl) return;
  progressEl.style.width = pct + "%";
}

// navbar scroll shadow
const mainNav = document.getElementById("mainNav");
window.addEventListener(
  "scroll",
  () => {
    if (!mainNav) return;
    mainNav.classList.toggle("scrolled", window.scrollY > 8);
  },
  { passive: true },
);

// typing effect for hello
(function () {
  const text = "Hello";
  const el = document.getElementById("typedText");
  const cursor = document.getElementById("cursor");
  if (!el || !cursor) return;
  let i = 0;
  const speed = 110;

  function type() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(type, i === 1 ? 600 : speed); //  delay
    } else {
      cursor.classList.add("done");
    }
  }
  setTimeout(type, 800); // start after fade-in
})();

// active nav link highlight on scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
const navHeight = parseInt(
  getComputedStyle(document.documentElement).getPropertyValue("--nav-h"),
);

function updateActiveLink() {
  let current = "";
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - navHeight - 10) {
      current = sec.getAttribute("id");
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle(
      "active-link",
      link.getAttribute("href") === "#" + current,
    );
  });
}

// close mobile navbar on link click
// navLinks.forEach((link) => {
//   link.addEventListener("click", () => {
//     const collapseEl = document.getElementById("navMenu");
//     if (!collapseEl) return;
//     const bsInstance = Collapse.getOrCreateInstance(collapseEl);
//     if (bsInstance) bsInstance.hide();
//   });
// });

// scroll-reveal
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const siblings = [
          ...entry.target.parentElement.querySelectorAll(".reveal"),
        ];
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = idx * 80 + "ms";
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

revealEls.forEach((el) => observer.observe(el));

// back to top button
const btn = document.getElementById("backToTop");
function updateBtn() {
  if (!btn) return;
  btn.classList.toggle("show", window.scrollY > 400);
}

window.addEventListener(
  "scroll",
  () => {
    updateProgress();
    updateActiveLink();
    updateBtn();
  },
  { passive: true },
);
updateProgress();
updateActiveLink();
updateBtn();

// 3D flip cards with parallax effect
(function () {
  const flipCardsGrid = document.getElementById("flipCardsGrid");
  if (!flipCardsGrid) return;

  const flipCards = flipCardsGrid.querySelectorAll(".flip-card");

  // parallax effect on mouse move
  document.addEventListener("mousemove", (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    flipCards.forEach((card) => {
      const cardRect = card.getBoundingClientRect();
      const cardCenterX = cardRect.left + cardRect.width / 2;
      const cardCenterY = cardRect.top + cardRect.height / 2;

      // calculate distance from card center to mouse
      const distX = (e.clientX - cardCenterX) / 50;
      const distY = (e.clientY - cardCenterY) / 50;

      // apply subtle parallax transform
      const cardInner = card.querySelector(".flip-card-inner");
      if (cardInner) {
        const maxRotation = 5;
        const rotateX = Math.max(-maxRotation, Math.min(maxRotation, -distY));
        const rotateY = Math.max(-maxRotation, Math.min(maxRotation, distX));

        // only apply when not hovering (to not interfere with flip)
        if (
          !card
            .querySelector(".flip-card-inner")
            .style.transform.includes("rotateY(180deg)")
        ) {
          cardInner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        }
      }
    });
  });

  // reset parallax when mouse leaves
  document.addEventListener("mouseleave", () => {
    flipCards.forEach((card) => {
      const cardInner = card.querySelector(".flip-card-inner");
      if (cardInner && !cardInner.style.transform.includes("rotateY(180deg)")) {
        cardInner.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
      }
    });
  });

  // animate progress rings on card visibility
  const ringObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // progress rings are already animated via CSS
          entry.target.classList.add("visible");
          ringObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  flipCards.forEach((card) => ringObserver.observe(card));
})();

// contact form submit on progress
// function handleSubmit() {
//   const form = document.getElementById("contactForm");
//   const inputs = form.querySelectorAll("input, textarea");
//   let allValid = true;

//   inputs.forEach((el) => {
//     if (!el.value.trim()) {
//       el.style.borderColor = "var(--red)";
//       el.classList.add("is-invalid");
//       allValid = false;
//     } else {
//       el.style.borderColor = "";
//       el.classList.remove("is-invalid");
//     }
//   });

//   if (!allValid) return;

//   const btn = document.getElementById("sendBtn");
//   btn.textContent = "✓ Message Sent!";
//   btn.style.background = "var(--teal)";
//   inputs.forEach((el) => (el.value = ""));

//   setTimeout(() => {
//     btn.textContent = "Send Message";
//     btn.style.background = "";
//   }, 3000);
// }
// window.handleSubmit = handleSubmit;

// local storage project cards
(function () {
  const form = document.getElementById("projectForm");
  const categoryInput = document.getElementById("projectCategory");
  const nameInput = document.getElementById("projectNameInput");
  const descriptionInput = document.getElementById("projectDescription");
  const projectsGrid = document.getElementById("projectsGrid");
  const submitButton = document.getElementById("sendBtn");
  const storageKey = "portfolioProjects";

  if (
    !form ||
    !projectsGrid ||
    !categoryInput ||
    !nameInput ||
    !descriptionInput ||
    !submitButton
  ) {
    return;
  }

  function getStoredProjects() {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveProjects(projects) {
    localStorage.setItem(storageKey, JSON.stringify(projects));
  }

  function createProjectCard(project) {
    const col = document.createElement("div");
    col.className = "col-md-6 reveal visible";

    const card = document.createElement("div");
    card.className = "card project-card h-100 border p-4";

    const cardBody = document.createElement("div");
    cardBody.className = "card-body-inner";

    const categoryTag = document.createElement("span");
    categoryTag.className = "tag tag-yellow d-inline-block mb-2";
    categoryTag.textContent = project.category;

    const title = document.createElement("h5");
    title.textContent = project.projectName;

    const description = document.createElement("p");
    description.className = "text-muted mb-2";
    description.textContent = project.description;

    const detailLink = document.createElement("a");
    detailLink.href = "detailProject.html";
    detailLink.className = "text-decoration-none";
    detailLink.innerHTML =
      '<span class="card-arrow"><i class="bi bi-arrow-up-right"></i> View details</span>';
    detailLink.addEventListener("click", () => {
      localStorage.setItem("selectedProject", JSON.stringify(project));
    });

    cardBody.appendChild(categoryTag);
    cardBody.appendChild(title);
    cardBody.appendChild(description);
    cardBody.appendChild(detailLink);
    card.appendChild(cardBody);
    col.appendChild(card);

    return col;
  }

  function renderStoredProjects() {
    const storedProjects = getStoredProjects();
    // filter
    const validProjects = storedProjects.filter((project) => {
      return (
        typeof project?.category === "string" &&
        typeof project?.projectName === "string" &&
        typeof project?.description === "string" &&
        project.category.trim() &&
        project.projectName.trim() &&
        project.description.trim()
      );
    });

    projectsGrid
      .querySelectorAll('[data-source="local-storage"]')
      .forEach((item) => item.remove());

    // storedProjects.forEach((project) => {
    //   const cardEl = createProjectCard(project);
    //   cardEl.dataset.source = "local-storage";
    //   projectsGrid.prepend(cardEl);
    // });

    // use a map method
    validProjects.map((project) => {
      const cardEl = createProjectCard(project);
      cardEl.dataset.source = "local-storage";
      projectsGrid.prepend(cardEl);
    });
  }

  renderStoredProjects();

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = [categoryInput, nameInput, descriptionInput];
    let allValid = true;

    fields.forEach((field) => {
      if (!field.value.trim()) {
        field.classList.add("is-invalid");
        allValid = false;
      } else {
        field.classList.remove("is-invalid");
      }
    });

    if (!allValid) return;

    const newProject = {
      category: categoryInput.value.trim(),
      projectName: nameInput.value.trim(),
      description: descriptionInput.value.trim(),
      createdAt: Date.now(),
    };

    const currentProjects = getStoredProjects();
    currentProjects.push(newProject);
    saveProjects(currentProjects);
    renderStoredProjects();

    form.reset();

    submitButton.textContent = "Added!";
    submitButton.style.background = "var(--teal)";

    // 1 of more fallbacks functions
    setTimeout(() => {
      submitButton.textContent = "Submit";
      submitButton.style.background = "";
    }, 1500);
  });
})();

// tes gsap
gsap.registerPlugin(ScrollTrigger, Draggable);

let iteration = 0; // gets iterated when we scroll all the way to the end or start and wraps around - allows us to smoothly continue the playhead scrubbing in the correct direction.

// set initial state of items
gsap.set('.cards li', {xPercent: 400, opacity: 0, scale: 0});

const spacing = 0.1, // spacing of the cards (stagger)
	snapTime = gsap.utils.snap(spacing), // we'll use this to snapTime the playhead on the seamlessLoop
	cards = gsap.utils.toArray('.cards li'),
	// this function will get called for each element in the buildSeamlessLoop() function, and we just need to return an animation that'll get inserted into a master timeline, spaced
	animateFunc = element => {
		const tl = gsap.timeline();
		tl.fromTo(element, {scale: 0, opacity: 0}, {scale: 1, opacity: 1, zIndex: 100, duration: 0.5, yoyo: true, repeat: 1, ease: "power1.in", immediateRender: false})
		  .fromTo(element, {xPercent: 400}, {xPercent: -400, duration: 1, ease: "none", immediateRender: false}, 0);
		return tl;
	},
	seamlessLoop = buildSeamlessLoop(cards, spacing, animateFunc),
	playhead = {offset: 0}, // a proxy object we use to simulate the playhead position, but it can go infinitely in either direction and we'll just use an onUpdate to convert it to the corresponding time on the seamlessLoop timeline.
	wrapTime = gsap.utils.wrap(0, seamlessLoop.duration()), // feed in any offset (time) and it'll return the corresponding wrapped time (a safe value between 0 and the seamlessLoop's duration)
	scrub = gsap.to(playhead, { // we reuse this tween to smoothly scrub the playhead on the seamlessLoop
		offset: 0,
		onUpdate() {
			seamlessLoop.time(wrapTime(playhead.offset)); // convert the offset to a "safe" corresponding time on the seamlessLoop timeline
		},
		duration: 0.5,
		ease: "power3",
		paused: true
	}),
	trigger = ScrollTrigger.create({
		start: 0,
		onUpdate(self) {
			let scroll = self.scroll();
			if (scroll > self.end - 1) {
				wrap(1, 2);
			} else if (scroll < 1 && self.direction < 0) {
				wrap(-1, self.end - 2);
			} else {
				scrub.vars.offset = (iteration + self.progress) * seamlessLoop.duration();
				scrub.invalidate().restart(); // to improve performance, we just invalidate and restart the same tween. No need for overwrites or creating a new tween on each update.
			}
		},
		end: "+=3000",
		pin: ".gallery"
	}),
	// converts a progress value (0-1, but could go outside those bounds when wrapping) into a "safe" scroll value that's at least 1 away from the start or end because we reserve those for sensing when the user scrolls ALL the way up or down, to wrap.
	progressToScroll = progress => gsap.utils.clamp(1, trigger.end - 1, gsap.utils.wrap(0, 1, progress) * trigger.end),
	wrap = (iterationDelta, scrollTo) => {
		iteration += iterationDelta;
		trigger.scroll(scrollTo);
		trigger.update(); // by default, when we trigger.scroll(), it waits 1 tick to update().
	};

// when the user stops scrolling, snap to the closest item.
ScrollTrigger.addEventListener("scrollEnd", () => scrollToOffset(scrub.vars.offset));

// feed in an offset (like a time on the seamlessLoop timeline, but it can exceed 0 and duration() in either direction; it'll wrap) and it'll set the scroll position accordingly. That'll call the onUpdate() on the trigger if there's a change.
function scrollToOffset(offset) { // moves the scroll playhead to the place that corresponds to the totalTime value of the seamlessLoop, and wraps if necessary.
	let snappedTime = snapTime(offset),
		progress = (snappedTime - seamlessLoop.duration() * iteration) / seamlessLoop.duration(),
		scroll = progressToScroll(progress);
	if (progress >= 1 || progress < 0) {
		return wrap(Math.floor(progress), scroll);
	}
	trigger.scroll(scroll);
}

document.querySelector(".next").addEventListener("click", () => scrollToOffset(scrub.vars.offset + spacing));
document.querySelector(".prev").addEventListener("click", () => scrollToOffset(scrub.vars.offset - spacing));


// below is the dragging functionality (mobile-friendly too)...
Draggable.create(".drag-proxy", {
  type: "x",
  trigger: ".cards",
  onPress() {
    this.startOffset = scrub.vars.offset;
  },
  onDrag() {
    scrub.vars.offset = this.startOffset + (this.startX - this.x) * 0.001;
    scrub.invalidate().restart(); // same thing as we do in the ScrollTrigger's onUpdate
  },
  onDragEnd() {
    scrollToOffset(scrub.vars.offset);
  }
});


function buildSeamlessLoop(items, spacing, animateFunc) {
	let overlap = Math.ceil(1 / spacing), // number of EXTRA animations on either side of the start/end to accommodate the seamless looping
		startTime = items.length * spacing + 0.5, // the time on the rawSequence at which we'll start the seamless loop
		loopTime = (items.length + overlap) * spacing + 1, // the spot at the end where we loop back to the startTime
		rawSequence = gsap.timeline({paused: true}), // this is where all the "real" animations live
		seamlessLoop = gsap.timeline({ // this merely scrubs the playhead of the rawSequence so that it appears to seamlessly loop
			paused: true,
			repeat: -1, // to accommodate infinite scrolling/looping
			onRepeat() { // works around a super rare edge case bug that's fixed GSAP 3.6.1
				this._time === this._dur && (this._tTime += this._dur - 0.01);
			}
		}),
		l = items.length + overlap * 2,
		time, i, index;

	// now loop through and create all the animations in a staggered fashion. Remember, we must create EXTRA animations at the end to accommodate the seamless looping.
	for (i = 0; i < l; i++) {
		index = i % items.length;
		time = i * spacing;
		rawSequence.add(animateFunc(items[index]), time);
		i <= items.length && seamlessLoop.add("label" + i, time); // we don't really need these, but if you wanted to jump to key spots using labels, here ya go.
	}

	// here's where we set up the scrubbing of the playhead to make it appear seamless.
	rawSequence.time(startTime);
	seamlessLoop.to(rawSequence, {
		time: loopTime,
		duration: loopTime - startTime,
		ease: "none"
	}).fromTo(rawSequence, {time: overlap * spacing + 1}, {
		time: startTime,
		duration: startTime - (overlap * spacing + 1),
		immediateRender: false,
		ease: "none"
	});
	return seamlessLoop;
}