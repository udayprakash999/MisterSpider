const loadingTimeline = gsap.timeline();

loadingTimeline.from(".app-wrapper", {
  opacity: 0,
  duration: 0.5,
  delay: 1,
});
loadingTimeline.to("main, footer", {
  display: "none",
});
loadingTimeline.from("header", {
  y: "100%",
  ease: "Power3.inOut",
});
loadingTimeline.from(".heroContent h3", {
  x: -1000,
  ease: "Power3.inOut",
});
loadingTimeline.from(".heroContent h1", {
  x: -1000,
  ease: "Power3.inOut",
});
loadingTimeline.from(".heroContent p", {
  opacity: 0,
  stagger: 0.2,
  ease: "Power3.inOut",
});
loadingTimeline.from(".heroContent .heroCTA", {
  x: -1000,
  opacity: 0,
  ease: "Power3.inOut",
});
loadingTimeline.from(
  ".heroProfile",
  {
    x: 1000,
    scale: 0.5,
    opacity: 0,
    duration: 1,
    ease: "Power3.inOut",
  },
  "-=1.5s",
);
loadingTimeline.to("main, footer", {
  display: "block",
});

const worksData = [
  {
    id: 1,
    name: "Took down 'The Hand'",
    description:
      "This one for the Daredevil, one less criminal organization in the NYC to worry about.",
    image: "theHand",
    tag: "Working for DODC",
  },
  {
    id: 2,
    name: "Webbed up Scorpion",
    description: "Guess, scorpion is no match to this spider, webbed it up.",
    image: "scorpion",
    tag: "Transffered to Supermax prison",
  },
  {
    id: 3,
    name: "Rammed this Ramrod",
    description:
      "Sent this ramming cyborg deep into the wall, it won't be running around for few months. ",
    image: "ramrod",
    tag: "Went Headfirst into Wall",
  },
  {
    id: 4,
    name: "Got a grave for Tombstone",
    description:
      "Tough guy, tough skin but peanut sized brain, sad for him he's in jail now.",
    image: "Tombstone",
    tag: "Webbed with evidences",
  },
  {
    id: 5,
    name: "Some swings with boomerang",
    description:
      "He can throw stuff, but I can dodge well. took him swinging to damage control.",
    image: "boomerang",
    tag: "Swinged enough to lay low",
  },
  {
    id: 6,
    name: "Squashed Fake Tarantula'",
    description:
      "You can call yourself tarantulla but you can't be enough spider against spiderman.",
    image: "Tarantula",
    tag: "Gonna change its name",
  },
];
const worksWrapper = document.querySelector(".worksWrapper");

worksData.forEach((work) => {
  const workDiv = document.createElement("div");
  workDiv.classList.add("work");
  workDiv.id = work.id;
  workDiv.innerHTML = `
    <div class="workContent">
    <h3>${work.name}</h3>
    <p>${work.description}</p>
    </div>
    <div class="workTag">
        <span>${work.tag}</span>
    </div>
    <div class="workImage">
        <img src="./assets/works/${work.image}.webp" alt="">
    </div>
  `;
  worksWrapper.appendChild(workDiv);
  workInteraction();
});

function workInteraction() {
  const works = document.querySelectorAll(".work");
  works.forEach((work) => {
    work.addEventListener("mousemove", (e) => {
      const rectWork = work.getBoundingClientRect();
      const top = e.clientY - rectWork.top;
      gsap.to(work.querySelector(".workImage"), {
        opacity: 1,
        left: e.clientX,
        top: top,
        ease: "power1.out",
        duration: 0.25,
      });
      work.addEventListener("mouseleave", (e) => {
        gsap.to(work.querySelector(".workImage"), {
          opacity: 0,
          left: 0,
          scale: 0.8,
          duration: 0.3,
        });
      });
    });
  });
}
