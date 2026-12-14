const topics = {
  equilibrium: {
    title: "First Condition of Equilibrium",
    heading: "First Condition of Equilibrium",
    image: "assets/ms-allen-1.jpg",
    category: "equilibrium",
    description: "Understand translational equilibrium and how balanced forces keep an object from accelerating in a straight line.",
    body: "An object is in translational equilibrium when the vector sum of all external forces acting on it is zero. This means the object has no linear acceleration.",
    formula: "ΣF = 0",
    formulaText: "The net force in each direction must be zero.",
    concepts: ["01 / NET FORCE", "02 / BALANCED FORCES", "03 / TRANSLATIONAL EQUILIBRIUM"],
    notes: ["The first condition of equilibrium is that the net external force is zero.", "For two-dimensional problems, resolve forces into horizontal and vertical components.", "ΣFx = 0 and ΣFy = 0.", "An object in equilibrium may be at rest or moving with constant velocity."]
  },
  torque: {
    title: "Torque",
    heading: "Torque",
    image: "assets/ms-allen-2.jpg",
    category: "rotation",
    description: "Explore turning effects of forces, the lever arm, and how the angle of an applied force affects rotation.",
    body: "Torque is the rotational effect of a force about a pivot or axis. Its magnitude depends on the applied force, the distance from the axis, and the angle between the position vector and force.",
    formula: "τ = rF sin(θ)",
    formulaText: "Torque = lever arm distance × force × sine of the angle",
    concepts: ["01 / PIVOT", "02 / LEVER ARM", "03 / ROTATIONAL EFFECT"],
    notes: ["Torque is measured in newton-meters (N·m).", "The lever arm is the perpendicular distance from the axis of rotation to the force's line of action.", "A force applied perpendicular to the lever arm produces maximum torque.", "A force directed along the position vector produces zero torque.", "Choose a sign convention for clockwise and counterclockwise torque and use it consistently."]
  },
  angular: {
    title: "Angular Momentum",
    heading: "Angular Momentum",
    image: "assets/ms-allen-3.jpg",
    category: "rotation",
    description: "Learn how rotational motion carries angular momentum and how it depends on rotational inertia and angular velocity.",
    body: "Angular momentum describes the rotational motion of an object about an axis. For a rigid object rotating about a fixed axis, it depends on rotational inertia and angular velocity.",
    formula: "L = Iω",
    formulaText: "Angular momentum = moment of inertia × angular velocity",
    concepts: ["01 / ROTATIONAL INERTIA", "02 / ANGULAR VELOCITY", "03 / CONSERVATION"],
    notes: ["For a rigid body rotating about a fixed axis, L = Iω.", "Angular momentum is commonly measured in kg·m²/s.", "If the net external torque is zero, angular momentum is conserved.", "A change in rotational inertia can be accompanied by a change in angular velocity when angular momentum is conserved."]
  },
  gravity: {
    title: "Universal Law of Gravitation",
    heading: "Universal Law of Gravitation",
    image: "assets/ms-allen-4.jpg",
    category: "gravity",
    description: "Discover how every pair of masses attracts one another and how distance affects gravitational force.",
    body: "Every two masses attract each other with a gravitational force. The force increases with the product of the masses and decreases with the square of the distance between their centers.",
    formula: "F = Gm₁m₂ / r²",
    formulaText: "Gravitational force between two masses",
    concepts: ["01 / MASS", "02 / DISTANCE", "03 / GRAVITATIONAL CONSTANT"],
    notes: ["The gravitational force is attractive.", "The force is directly proportional to the product of the two masses.", "The force is inversely proportional to the square of the distance between their centers.", "G is the universal gravitational constant.", "Use SI units: mass in kilograms and distance in meters."]
  },
  kepler: {
    title: "Kepler's Laws",
    heading: "Kepler's Laws",
    image: "assets/ms-allen-5.jpg",
    category: "gravity",
    description: "Review the three laws that describe the motion of planets around the Sun.",
    body: "Kepler's laws describe planetary motion: planets move in ellipses, sweep out equal areas in equal times, and have orbital periods related to the sizes of their orbits.",
    formula: "T² ∝ a³",
    formulaText: "The square of the orbital period is proportional to the cube of the semi-major axis.",
    concepts: ["01 / LAW OF ORBITS", "02 / LAW OF AREAS", "03 / LAW OF PERIODS"],
    notes: ["First law: planets move in elliptical orbits with the Sun at one focus.", "Second law: a line joining a planet and the Sun sweeps out equal areas in equal time intervals.", "Third law: the square of the orbital period is proportional to the cube of the orbit's semi-major axis.", "For objects orbiting the same central body, T²/a³ is constant."]
  },
  coulomb: {
    title: "Electric Force and Coulomb's Law",
    heading: "Electric Force and Coulomb's Law",
    image: "assets/ms-allen-6.jpg",
    category: "electricity",
    description: "Understand the interaction between electric charges and calculate the force between point charges.",
    body: "Coulomb's law gives the magnitude of the electrostatic force between two stationary point charges. The force acts along the line joining the charges.",
    formula: "F = k |q₁q₂| / r²",
    formulaText: "Magnitude of the electrostatic force between two point charges",
    concepts: ["01 / CHARGE", "02 / SEPARATION DISTANCE", "03 / ATTRACT OR REPEL"],
    notes: ["Like charges repel and unlike charges attract.", "The force magnitude is proportional to the product of the charge magnitudes.", "The force magnitude is inversely proportional to the square of the separation distance.", "Use the absolute value for force magnitude, then determine direction from the signs of the charges.", "The SI unit of charge is the coulomb (C)."]
  },
  field: {
    title: "Electric Field and Electric Field Lines",
    heading: "Electric Field and Electric Field Lines",
    image: "assets/ms-allen-7.jpg",
    category: "electricity",
    description: "Visualize the region around a charge where another charge experiences an electric force.",
    body: "An electric field describes the electric force per unit positive test charge at a point. Field lines show the direction a positive test charge would move.",
    formula: "E = F / q",
    formulaText: "Electric field = electric force ÷ test charge",
    concepts: ["01 / FIELD DIRECTION", "02 / FIELD STRENGTH", "03 / FIELD LINES"],
    notes: ["The electric field direction is the direction of force on a positive test charge.", "Field lines point away from positive charges and toward negative charges.", "Closer field lines represent a stronger electric field.", "Electric field lines never cross.", "The SI unit of electric field is N/C."]
  },
  flux: {
    title: "Electric Flux",
    heading: "Electric Flux",
    image: "assets/ms-allen-8.jpg",
    category: "electricity",
    description: "Explore how electric field strength, surface area, and orientation determine electric flux.",
    body: "Electric flux measures how much electric field passes through a surface. For a uniform field across a flat surface, flux depends on the field, area, and angle between the field and the surface normal.",
    formula: "ΦE = EA cos(θ)",
    formulaText: "Uniform electric field through a flat surface",
    concepts: ["01 / ELECTRIC FIELD", "02 / AREA", "03 / SURFACE ORIENTATION"],
    notes: ["Electric flux depends on electric field strength and surface area.", "The angle θ is measured between the electric field and the surface normal, not the surface itself.", "Flux is greatest when the field is parallel to the surface normal.", "Flux is zero when the field is parallel to the surface.", "The SI unit is N·m²/C."]
  },
  electronics: {
    title: "Basic Electronics",
    heading: "Basic Electronics",
    image: "assets/ms-allen-9.jpg",
    category: "electronics",
    description: "Get familiar with common electronic components and the role each one plays in a working circuit.",
    body: "Electronic circuits use components to control or affect the movement of electric charge. Recognizing each component and its function helps you understand circuit diagrams and practical connections.",
    formula: "V = IR",
    formulaText: "Ohm's law: voltage = current × resistance",
    concepts: ["01 / COMPONENTS", "02 / CIRCUIT SYMBOLS", "03 / APPLICATIONS"],
    notes: ["A resistor limits or controls current in a circuit.", "A capacitor stores electric charge and energy in an electric field.", "A diode allows current to pass more readily in one direction than the other.", "An LED is a diode that emits light when forward-biased.", "A switch opens or closes a circuit.", "Ohm's law for an ohmic conductor is V = IR."]
  },
  capacitance: {
    title: "Capacitance and Dielectric",
    heading: "Capacitance and Dielectric",
    image: "assets/ms-allen-10.jpg",
    category: "capacitance",
    description: "Study how capacitors store charge and how a dielectric material affects capacitance.",
    body: "Capacitance describes a capacitor's ability to store charge per unit potential difference. A dielectric is an insulating material placed between capacitor plates that changes the capacitance.",
    formula: "C = Q / V",
    formulaText: "Capacitance = stored charge ÷ potential difference",
    concepts: ["01 / CAPACITOR", "02 / STORED CHARGE", "03 / DIELECTRIC MATERIAL"],
    notes: ["Capacitance is measured in farads (F).", "For a given capacitor, C = Q/V.", "A parallel-plate capacitor has capacitance related to plate area and plate separation.", "Inserting a dielectric increases the capacitance of an isolated parallel-plate capacitor geometry.", "A dielectric reduces the electric field inside the material compared with the field that would exist without it for the same free charge."]
  }
};

const episodeKeys = Object.keys(topics);
const picker = document.getElementById("episodePicker");
const episodeModal = document.getElementById("overviewModal");
const pickerGrid = document.getElementById("pickerGrid");
const searchInput = document.getElementById("searchInput");
const episodeNumber = document.getElementById("previewNumber");
let activeEpisode = "equilibrium";
let activeFilter = "all";
let showingLesson = false;

function renderPicker() {
  const term = searchInput.value.trim().toLowerCase();
  pickerGrid.replaceChildren();
  let visible = 0;

  episodeKeys.forEach((key, index) => {
    const topic = topics[key];
    const searchable = [topic.title, topic.description, topic.body, topic.formula, ...topic.concepts, ...topic.notes].join(" ").toLowerCase();
    if ((activeFilter !== "all" && topic.category !== activeFilter) || (term && !searchable.includes(term))) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "picker-episode";
    button.style.setProperty("--episode-image", `url("${topic.image}")`);
    button.setAttribute("aria-label", `Episode ${String(index + 1).padStart(2, "0")}: ${topic.title}`);
    button.innerHTML = `<span class="card-number">${String(index + 1).padStart(2, "0")}</span><span class="picker-episode-title">${topic.title}</span>`;
    button.addEventListener("click", () => openEpisode(key, false));
    pickerGrid.appendChild(button);
    visible++;
  });

  document.getElementById("pickerEmpty").hidden = visible > 0;
}

function openPicker(focusCategories) {
  renderPicker();
  picker.classList.add("open");
  picker.setAttribute("aria-hidden", "false");
  document.body.classList.add("dialog-open");
  if (focusCategories) document.getElementById("pickerCategories").classList.add("focused");
  else document.getElementById("pickerCategories").classList.remove("focused");
}

function closePicker() {
  picker.classList.remove("open");
  picker.setAttribute("aria-hidden", "true");
  document.body.classList.remove("dialog-open");
  document.getElementById("pickerCategories").classList.remove("focused");
}

function openEpisode(key, showLesson) {
  activeEpisode = key;
  showingLesson = showLesson;
  const topic = topics[key];
  const index = episodeKeys.indexOf(key);
  episodeNumber.textContent = String(index + 1).padStart(2, "0");
  document.getElementById("previewBackdrop").style.backgroundImage = `url("${topic.image}")`;
  document.getElementById("modalTitle").textContent = topic.title.toUpperCase();
  document.getElementById("modalText").textContent = showLesson ? topic.body : topic.description;
  document.getElementById("previewFormula").textContent = topic.formula;
  document.getElementById("previewFormulaText").textContent = topic.formulaText;
  const concepts = showLesson ? topic.notes.map((note, noteIndex) => `${String(noteIndex + 1).padStart(2, "0")} / ${note}`) : topic.concepts;
  document.getElementById("previewConcepts").replaceChildren(...concepts.map(item => {
    const span = document.createElement("span");
    span.textContent = item;
    return span;
  }));
  document.getElementById("episodeStage").textContent = showLesson ? "PLAYING LESSON" : "EPISODE";
  document.querySelector(".preview-meta span:last-child").textContent = showLesson ? "LESSON" : "LESSON PREVIEW";
  document.getElementById("modalDone").textContent = showLesson ? "↻ EPISODE PREVIEW" : "▶ PLAY LESSON";
  document.getElementById("previewMoreInfo").hidden = index === episodeKeys.length - 1;
  document.getElementById("previewMoreInfo").textContent = "NEXT EPISODE →";
  closePicker();
  episodeModal.classList.add("open");
  episodeModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("dialog-open");
}

function closeEpisode() {
  episodeModal.classList.remove("open");
  episodeModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("dialog-open");
}

document.querySelectorAll("[data-open-picker]").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("open");
    openPicker(button.hasAttribute("data-focus-categories"));
  });
});
document.querySelectorAll("[data-close-picker]").forEach(button => button.addEventListener("click", closePicker));
document.getElementById("pickerCategories").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll("#pickerCategories .category").forEach(item => item.classList.toggle("active", item === button));
  renderPicker();
});
document.getElementById("searchButton").addEventListener("click", () => openPicker(false));
searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") openPicker(false);
});
document.getElementById("startLesson").addEventListener("click", () => openEpisode("equilibrium", true));
document.getElementById("closeModal").addEventListener("click", closeEpisode);
document.getElementById("modalDone").addEventListener("click", () => openEpisode(activeEpisode, !showingLesson));
document.getElementById("previewMoreInfo").addEventListener("click", () => {
  const nextIndex = episodeKeys.indexOf(activeEpisode) + 1;
  if (nextIndex < episodeKeys.length) openEpisode(episodeKeys[nextIndex], false);
});
episodeModal.addEventListener("click", event => {
  if (event.target === episodeModal) closeEpisode();
});
picker.addEventListener("click", event => {
  if (event.target === picker) closePicker();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeEpisode();
    closePicker();
  }
});
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("mainNav").classList.toggle("open"));

renderPicker();
