const projects = {
  graphic: [
    {
      title: "Martial Arts Federation Summit - CCC Chapter",
      category: "Graphic Design, Social Media Manager",
      description: "Founding Layout and Graphic Artist (2023 - 2026)",
      tools: "Adobe Photoshop, Adobe Illustrator, Canva, Meta Business Suite",
      details: "Martial Arts Federation Summit is an organization dedicated to teaching various martial arts disciplines at the City College of Calamba. As the Head of the Social Media Committee, I manage posts and content to boost engagement and effectively promote organizational events and announcements.",
      album: { directory: "assets/images/graphic-design", prefix: "GDimage1" },
      images: ["assets/images/graphic-design/GDimage1 - 1.jpg"],
      height: 320
    },
    {
      title: "Soul-Link CCC Chapter",
      category: "Graphic Design, Media Committee",
      description: "Media Committee for one semester (2026)",
      tools: "Adobe Photoshop, Canva, Meta Business Suite",
      details: "Soul-Link CCC Chapter is an exclusive and a young religious organization at City College of Calamba. In my last semester of College I helped kickstart the soft rebranding of the organization with new logos, pubmats and uniforms.",
      album: { directory: "assets/images/graphic-design", prefix: "GDimage2" },
      images: ["assets/images/graphic-design/GDimage2 - 1.jpg"],
      height: 420
    },
    {
      title: "CCC The Sentinel - Official Student Publication",
      category: "Graphic Design, Creative Director, Layout Artist, Cartoonist",
      description: "A Creative Director for the Visuals of The Sentinel (2022 - 2026)",
      tools: "Adobe Illustrator, Adobe Photoshop, Canva, Meta Business Suite",
      details: "Sentinel Student Publication is the official student media organization dedicated to delivering news and creative content within the academic community. As the Creative Director, I oversee the Photojournalists,Cartoonists, and Layout Artists, ensuring cohesive visual storytelling and high-quality publication design. I guide the creative direction, manage workflows, and maintain consistency across all published materials.",
      album: { directory: "assets/images/graphic-design", prefix: "GDimage3" },
      images: ["assets/images/graphic-design/GDimage3 - 1.jpg"],
      height: 320
    },
    {
      title: "Graphic Design Artworks",
      category: "Graphic Design",
      description: "Some designs I did on my free time in a span of 4+ years (2022 - )",
      tools: "Adobe Photoshop, Krita",
      details: "These Designs helped me navigate through my early years in organizations that allowed me to generate ideas and spark innovative eye-catching details to preserve visual storytelling.",
      album: { directory: "assets/images/graphic-design", prefix: "GDimage4" },
      images: ["assets/images/graphic-design/GDimage4 - 1.jpg"],
      height: 360
    },
    {
      title: "Digital Artworks",
      category: "Graphic Design",
      description: "Beginner Level Artworks I am adding to my skillset",
      tools: "Krita, ProCreate",
      details: "As a traditional Artwork myself and mainly Photoshop user, I am learning a skillset whereas I use a pentab to create my own elements or visually appealing artworks.",
      album: { directory: "assets/images/graphic-design", prefix: "GDimage5" },
      images: ["assets/images/graphic-design/GDimage5 - 1.jpg"],
      height: 470
    },
    {
      title: "Chill Nights Vibe Coffee Shop",
      category: "Graphic Design, Business Branding",
      description: "A Coffee Shop Business Branding I did for a client (2025)",
      tools: "Adobe Photoshop, Canva, Meta Business Suite",
      details: "A Coffee Shop Branding I did for a client, I designed the logo, menu, and social media graphics to create a cohesive and visually appealing brand identity that reflects the coffee shop's unique atmosphere and offerings.",
      album: { directory: "assets/images/graphic-design", prefix: "GDimage6" },
      images: ["assets/images/graphic-design/GDimage6 - 1.jpg"],
      height: 470
    }
  ],
  photography: [
    {
      title: "Wedding Shots",
      category: "Wedding",
      description: "Wedding photography",
      tools: "Photography, Adobe Lightroom",
      details: "Wedding day moments and portraits.",
      images: Array.from({ length: 12 }, (_, i) => `assets/images/photography/Carousel1 - ${i + 1}.jpg`),
      height: 360
    },
    {
      title: "Debuts",
      category: "Debuts",
      description: "Debut celebration photography",
      tools: "Photography, Adobe Lightroom",
      details: "Portraits and moments from debut celebrations.",
      images: Array.from({ length: 10 }, (_, i) => `assets/images/photography/Carousel2 - ${i + 1}.jpg`),
      height: 360
    },
    {
      title: "Birthday Parties",
      category: "Birthday Parties",
      description: "Birthday party photography",
      tools: "Photography, Adobe Lightroom",
      details: "Celebration highlights, candid moments, and portraits.",
      images: Array.from({ length: 10 }, (_, i) => `assets/images/photography/Carousel3 - ${i + 1}.jpg`),
      height: 360
    },
    {
      title: "Graduations",
      category: "Graduations",
      description: "Graduation photography",
      tools: "Photography, Adobe Lightroom",
      details: "Graduation portraits and milestone moments.",
      images: Array.from({ length: 10 }, (_, i) => `assets/images/photography/Carousel4 - ${i + 1}.jpg`),
      height: 360
    },
    {
      title: "Creative Shots",
      category: "Creative Shots",
      description: "Creative photography",
      tools: "Photography, Adobe Photoshop",
      details: "Experimental compositions and visual studies.",
      images: Array.from({ length: 9 }, (_, i) => `assets/images/photography/Carousel5 - ${i + 1}.jpg`),
      height: 360
    },
  ],
  development: [
    {
      title: "PyNoy Development Website",
      category: "Development",
      description: "A Filipino-Based Programming Language IDE I made for my College Thesis",
      tools: "HTML, CSS, JavaScript, Python, Kotlin",
      details: "PyNoy is an entry level Filipino Programming Language that started its development on 2025, I plan to add more capability and modalities to the following Language.",
      images: ["assets/images/development/PRimage1.jpg"],
      website: "https://vstrawmile-star.github.io/PyNoy-Web/index.html",
      height: 460
    },
    {
      title: "the COLLAB",
      category: "Development",
      description: "Management Website or Software built for Logistics and Transports Trade Companies.",
      tools: "C#, SQL",
      details: "theCOLLAB is a USER INTERFACE-only software that allows users to manage their logistics and transport trade companies. It features a user-friendly interface, real-time data processing, and efficient management tools.",
      images: ["assets/images/development/PRimage2.jpg"],
      website: "https://vstrawmile-star.github.io/the-COLLAB/",
      height: 360
    },
    {
      title: "PyNoy Application Version",
      category: "Development",
      description: "A utility project focused on practical automation and clear processing logic.",
      tools: "Python, Kotlin, Java",
      details: "The PyNoy Application is a desktop and mobile application that allows users to write and execute code in the PyNoy programming language. It features a user-friendly interface, syntax highlighting, and real-time error checking.",
      images: ["assets/images/development/PRimage3.jpg"],
      website: "https://github.com/vstrawmile-star/PyNoy-Application",
      height: 340
    },
    {
      title: "DigiBuild Engineering Monitoring System",
      category: "Development",
      description: "DigiBuild is a Website I made during my 450 hour training with Lotte Gulermak EEI - Joint Venture. A construction company that specializes in building and infrastructure projects.",
      tools: "HTML, PHP, CSS and Javascript",
      details: "DigiBuild is a web-based application that allows users to monitor and manage construction projects. It features a user-friendly interface, real-time data processing, and efficient management tools.",
      images: ["assets/images/development/PRimage4.jpg"],
      website: "https://vstrawmile-star.github.io/PyNoy-Web/index.html",
      height: 420
    },
    {
      title: "STI College Calamba IT Instructor and Capstone Adviser",
      category: "Programming, Teaching",
      description: "STI College Calamba is a higher education institution that offers a wide range of programs in various fields. I am currently an IT Instructor and Capstone Adviser for the Computer Science and Information Technology programs.",
      tools: "Intro to Computing, C++, Python, Java, HTML, CSS, JavaScript",
      details: "I teach programming and software development courses, guiding students through the process of designing, developing, and deploying software applications. I also advise students on their capstone projects, helping them to apply their knowledge and skills to real-world problems.",
      album: { directory: "assets/images/development", prefix: "PRimage5" },
      images: ["assets/images/development/PRimage5 - 1.jpg"],
      website: "https://vstrawmile-star.github.io/PyNoy-Web/index.html",
      height: 400
    },
    {
      title: "Excel Data Searcher",
      category: "Mini Productivity Tool",
      description: "A Software for C# that lets you assess data between multiple Excel Files.",
      tools: "C#, Microsoft Excel",
      details: "Excel Data Searcher is a desktop application that allows users to search for data across multiple Excel files. It features a user-friendly interface, real-time data processing, and efficient search tools.",
      images: ["assets/images/development/PRimage6.jpg"],
      website: "https://github.com/vstrawmile-star/ExcelDataSearcher",
      height: 380
    }
  ]
};

const categoryNames = {
  graphic: "Graphic Designs",
  photography: "Photography",
  development: "Development"
};

const landingPage = document.getElementById("landingPage");
const dashboard = document.getElementById("portfolioDashboard");
const sidebar = document.getElementById("sidebar");
const gallery = document.getElementById("gallery");
const portfolioView = document.getElementById("portfolioView");
const aboutView = document.getElementById("aboutView");
const searchInput = document.getElementById("portfolioSearch");
const modal = document.getElementById("projectModal");
let currentCategory = "graphic";
let currentProject = null;
let currentImageIndex = 0;
let lastFocusedElement = null;
let albumLoadToken = 0;

document.getElementById("seeWorksBtn").addEventListener("click", () => {
  landingPage.classList.add("leaving");
  dashboard.classList.add("entering");
  setTimeout(() => {
    landingPage.style.display = "none";
    dashboard.classList.remove("entering");
    dashboard.classList.add("visible");
    dashboard.setAttribute("aria-hidden", "false");
  }, 520);
});

document.getElementById("brandLogo").addEventListener("click", () => {
  sidebar.classList.toggle("expanded");
});

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    selectCategory(button.dataset.category);
  });
});

function selectCategory(category) {
  currentCategory = category;
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.category === category);
  });

  if (category === "about") {
    portfolioView.style.display = "none";
    aboutView.style.display = "block";
    aboutView.classList.add("active");
    aboutView.setAttribute("aria-hidden", "false");
    renderAbout();
  } else {
    portfolioView.style.display = "block";
    aboutView.style.display = "none";
    aboutView.classList.remove("active");
    aboutView.setAttribute("aria-hidden", "true");
    document.getElementById("categoryTitle").textContent = categoryNames[category];
    document.getElementById("categoryEyebrow").textContent = category === "graphic" ? "CURATED COLLECTION" : "VISUAL JOURNEY";
    renderGallery(projects[category]);
  }
  document.querySelector(".workspace").scrollTo({ top: 0, behavior: "smooth" });
}

function renderGallery(items) {
  if (currentCategory === "photography") {
    document.getElementById("projectCount").textContent = "5 collections · 10 photos each";
    gallery.innerHTML = items.map((project, index) => `
      <section class="photo-row" aria-labelledby="photo-row-${index}">
        <div class="photo-row-heading">
          <h3 id="photo-row-${index}">${project.title}</h3>
          <div class="carousel-controls">
            <button type="button" class="carousel-arrow" data-direction="-1" aria-label="Previous ${project.title} photos"><i data-lucide="chevron-left"></i></button>
            <button type="button" class="carousel-arrow" data-direction="1" aria-label="Next ${project.title} photos"><i data-lucide="chevron-right"></i></button>
          </div>
        </div>
        <div class="photo-track" tabindex="0" aria-label="${project.title} photo carousel">
          ${project.images.map((src, imageIndex) => `<button type="button" class="photo-slide" data-project="${index}" data-image="${imageIndex}" aria-label="View ${project.title}, photo ${imageIndex + 1}"><img src="${src}" alt="${project.title}, photo ${imageIndex + 1}" loading="lazy"></button>`).join("")}
        </div>
      </section>`).join("");
    if (window.lucide) lucide.createIcons();
    setupPhotoCarousels(items);
    return;
  }
  gallery.innerHTML = items.map((_, index) => (
    `<article class="project-card skeleton-card" style="--skeleton-height:${items[index].height}px" aria-hidden="true"></article>`
  )).join("");
  document.getElementById("projectCount").textContent = `${items.length} projects`;

  window.setTimeout(() => {
    gallery.innerHTML = items.map((project, index) => `
      <article class="project-card" tabindex="0" role="button" data-index="${index}" aria-label="View ${project.title}">
        <div class="project-card-image" style="aspect-ratio: ${Math.round(project.height / 18)}/18">
          <img src="${project.images[0]}" alt="${project.title}" loading="lazy">
          <div class="card-overlay">
            <span class="view-project">View Project</span>
            <i data-lucide="arrow-up-right"></i>
          </div>
        </div>
        <div class="card-info">
          <span class="card-category">${project.category}</span>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
        </div>
      </article>
    `).join("");

    if (window.lucide) lucide.createIcons();
    setupLazyImages();
    setupCardInteractions(items);
  }, 520);
}

function setupPhotoCarousels(items) {
  gallery.querySelectorAll(".photo-row").forEach((row) => {
    const track = row.querySelector(".photo-track");
    row.querySelectorAll(".carousel-arrow").forEach((arrow) => arrow.addEventListener("click", () => {
      const direction = Number(arrow.dataset.direction);
      const end = track.scrollWidth - track.clientWidth;
      if (direction > 0 && track.scrollLeft >= end - 8) track.scrollTo({ left: 0, behavior: "smooth" });
      else if (direction < 0 && track.scrollLeft <= 8) track.scrollTo({ left: end, behavior: "smooth" });
      else track.scrollBy({ left: direction * (track.clientWidth * .78), behavior: "smooth" });
    }));
    row.querySelectorAll(".photo-slide").forEach((slide) => slide.addEventListener("click", () => {
      const project = items[Number(slide.dataset.project)];
      project.images.forEach((src, i) => { const image = new Image(); image.src = src; });
      openModal(project, Number(slide.dataset.image));
    }));
  });
}

function setupLazyImages() {
  document.querySelectorAll(".project-card-image img").forEach((image) => {
    image.addEventListener("load", () => image.classList.add("loaded"));
    image.addEventListener("error", () => {
      image.src = makeFallbackImage(image.alt);
      image.classList.add("loaded");
    });
    if (image.complete) {
      if (image.naturalWidth > 0) image.classList.add("loaded");
      else image.dispatchEvent(new Event("error"));
    }
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .08 });
  document.querySelectorAll(".project-card").forEach((card) => observer.observe(card));
}

function setupCardInteractions(items) {
  document.querySelectorAll(".project-card").forEach((card) => {
    const open = () => openModal(items[Number(card.dataset.index)]);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });
}

function makeFallbackImage(title) {
  const safeTitle = title.replace(/[<>&"]/g, "");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
      <defs>
        <radialGradient id="b" cx="25%" cy="20%" r="80%">
          <stop offset="0" stop-color="#4285F4" stop-opacity=".55"/>
          <stop offset=".55" stop-color="#252629"/>
          <stop offset="1" stop-color="#131314"/>
        </radialGradient>
      </defs>
      <rect width="900" height="1200" fill="url(#b)"/>
      <circle cx="710" cy="260" r="220" fill="#B39DDB" opacity=".11"/>
      <g fill="none" stroke="#F1F3F4" stroke-opacity=".12">
        <path d="M0 300H900M0 600H900M0 900H900M300 0V1200M600 0V1200"/>
      </g>
      <text x="450" y="610" fill="#F1F3F4" fill-opacity=".9" font-family="Arial" font-size="38" text-anchor="middle">${safeTitle}</text>
      <text x="450" y="660" fill="#A1A1AA" font-family="Arial" font-size="20" text-anchor="middle">PORTFOLIO PREVIEW</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

searchInput.addEventListener("input", () => {
  if (currentCategory === "about") selectCategory("graphic");
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    renderGallery(projects[currentCategory]);
    return;
  }
  const filtered = projects[currentCategory].filter((project) =>
    [project.title, project.description, project.category, project.tools]
      .join(" ")
      .toLowerCase()
      .includes(query)
  );
  renderGallery(filtered);
  document.getElementById("projectCount").textContent = `${filtered.length} result${filtered.length === 1 ? "" : "s"}`;
});

function openModal(project, imageIndex = 0) {
  currentProject = project;
  currentImageIndex = Math.min(imageIndex, project.images.length - 1);
  modal.classList.toggle("photo-preview", currentCategory === "photography");
  lastFocusedElement = document.activeElement;
  document.getElementById("modalCategory").textContent = project.category;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalDescription").textContent = project.description;
  document.getElementById("modalTools").textContent = project.tools;
  document.getElementById("modalDetails").textContent = project.details;
  const websiteLink = document.getElementById("modalWebsite");
  websiteLink.href = project.website || "";
  websiteLink.hidden = !project.website;
  const thumbnailList = document.getElementById("modalThumbnails");
  thumbnailList.replaceChildren();
  thumbnailList.hidden = !project.album;
  if (project.album) {
    project.images = [project.images[0]];
    loadAlbumThumbnails(project, ++albumLoadToken);
  } else {
    albumLoadToken++;
  }
  updateModalImage();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}

function updateModalImage() {
  if (!currentProject) return;
  const image = document.getElementById("modalImage");
  image.style.opacity = "0";
  image.onerror = () => {
    image.onerror = null;
    image.src = makeFallbackImage(currentProject.title);
  };
  image.src = currentProject.images[currentImageIndex];
  image.alt = `${currentProject.title} - image ${currentImageIndex + 1}`;
  image.onload = () => { image.style.opacity = "1"; };
  if (image.complete && image.naturalWidth > 0) image.style.opacity = "1";

  const hasMultiple = currentProject.images.length > 1;
  document.getElementById("prevImage").classList.toggle("hidden", !hasMultiple);
  document.getElementById("nextImage").classList.toggle("hidden", !hasMultiple);
  document.getElementById("imageCounter").textContent = hasMultiple
    ? `${currentImageIndex + 1} / ${currentProject.images.length}`
    : "";
  document.getElementById("imageCounter").style.display = hasMultiple ? "block" : "none";
  document.querySelectorAll(".modal-thumbnail").forEach((thumbnail) => {
    const selected = Number(thumbnail.dataset.index) === currentImageIndex;
    thumbnail.classList.toggle("selected", selected);
    thumbnail.setAttribute("aria-pressed", String(selected));
  });
}

function loadAlbumThumbnails(project, loadToken) {
  const thumbnailList = document.getElementById("modalThumbnails");
  thumbnailList.hidden = false;
  const emptyState = document.createElement("p");
  emptyState.className = "modal-album-empty";
  emptyState.textContent = "Loading this project's album…";
  thumbnailList.replaceChildren(emptyState);

  const loadImageAt = (imageNumber) => {
    if (currentProject !== project || loadToken !== albumLoadToken) return;
    const source = `${project.album.directory}/${project.album.prefix} - ${imageNumber}.jpg`;
    const probe = new Image();

    probe.onload = () => {
      if (currentProject !== project || loadToken !== albumLoadToken) return;
      if (imageNumber === 1) emptyState.remove();
      if (imageNumber > 1) project.images.push(source);

      const index = project.images.length - 1;
      const thumbnail = document.createElement("button");
      thumbnail.className = "modal-thumbnail";
      thumbnail.type = "button";
      thumbnail.dataset.index = String(index);
      thumbnail.setAttribute("aria-label", `Show image ${imageNumber}`);
      thumbnail.setAttribute("aria-pressed", String(index === currentImageIndex));

      const thumbnailImage = document.createElement("img");
      thumbnailImage.src = source;
      thumbnailImage.alt = `${project.title}, image ${imageNumber}`;
      thumbnail.append(thumbnailImage);
      thumbnail.addEventListener("click", () => {
        currentImageIndex = index;
        updateModalImage();
      });
      thumbnailList.append(thumbnail);
      updateModalImage();
      loadImageAt(imageNumber + 1);
    };

    probe.onerror = () => {
      if (imageNumber === 1 && currentProject === project && loadToken === albumLoadToken) {
        emptyState.textContent = `Add ${project.album.prefix} - 1.jpg, ${project.album.prefix} - 2.jpg, etc. to this project's album.`;
      }
    };
    probe.src = source;
  };

  loadImageAt(1);
}

function closeModal() {
  albumLoadToken++;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedElement) lastFocusedElement.focus();
}

document.getElementById("modalClose").addEventListener("click", closeModal);
document.querySelector(".modal-backdrop").addEventListener("click", closeModal);
document.getElementById("prevImage").addEventListener("click", () => {
  if (!currentProject || currentProject.images.length < 2) return;
  currentImageIndex = (currentImageIndex - 1 + currentProject.images.length) % currentProject.images.length;
  updateModalImage();
});
document.getElementById("nextImage").addEventListener("click", () => {
  if (!currentProject || currentProject.images.length < 2) return;
  currentImageIndex = (currentImageIndex + 1) % currentProject.images.length;
  updateModalImage();
});

document.addEventListener("keydown", (event) => {
  if (!modal.classList.contains("open")) return;
  if (event.key === "Escape") closeModal();
  if (event.key === "ArrowLeft") document.getElementById("prevImage").click();
  if (event.key === "ArrowRight") document.getElementById("nextImage").click();
});

function renderAbout() {
  aboutView.innerHTML = `
    <div class="about-hero">
      <article class="about-panel about-main">
        <span class="section-kicker">ABOUT ME</span>
        <h2>Creativite Portfolio.</h2>
        <p>I, Strawmile Villanueva is a Computer Science graduate with over five years of experience in graphic design and photography. Combining creativity with technical knowledge, I enjoy developing visual concepts and digital solutions that communicate ideas effectively.</p>
      </article>
      <article class="about-panel education-card">
        <i data-lucide="graduation-cap"></i>
        <div>
          <span class="section-kicker">EDUCATION</span>
          <h3>Bachelor of Science in Computer Science</h3>
          <p>Academic foundation in computing, problem-solving, and digital development.</p>
        </div>
        <a class="resume-button" href="assets/documents/Strawmile_Villanueva_CV.pdf" download>
          <i data-lucide="download"></i>
          DOWNLOAD MY CV
        </a>
      </article>
    </div>
    <div class="about-grid">
      <article class="about-panel skill-panel">
        <h3>Graphic Design</h3>
        <div class="skill-list">
          <span class="skill-chip">Adobe Photoshop</span>
          <span class="skill-chip">Adobe Lightroom</span>
          <span class="skill-chip">Canva</span>
          <span class="skill-chip">Adobe Illustrator</span>
          <span class="skill-chip">Meta Business Suite</span>
        </div>
      </article>
      <article class="about-panel skill-panel">
        <h3>Programming</h3>
        <div class="skill-list">
          <span class="skill-chip">HTML</span><span class="skill-chip">CSS</span>
          <span class="skill-chip">SQL</span><span class="skill-chip">Python</span>
          <span class="skill-chip">C#</span><span class="skill-chip">Kotlin</span>
        </div>
      </article>
      <article class="about-panel skill-panel">
        <h3>Photography</h3>
        <div class="skill-list">
          <span class="skill-chip">Digital Photography</span>
          <span class="skill-chip">Photo Composition</span>
          <span class="skill-chip">Visual Storytelling</span>
          <span class="skill-chip">Photo Editing</span>
        </div>
      </article>
      <div class="experience-row">
        <article class="about-panel stat-card"><strong>5+ Years</strong><span>Graphic Design</span></article>
        <article class="about-panel stat-card"><strong>5+ Years</strong><span>Photography</span></article>
        <article class="about-panel stat-card"><strong>Multi-skilled</strong><span>Programming &amp; Web Development</span></article>
        <article class="about-panel stat-card"><strong>Computer Science</strong><span>Academic Background</span></article>
      </div>
      <article class="about-panel working-style">
        <span class="section-kicker">WORKING STYLE</span>
        <p>Team-oriented and collaborative. I believe effective communication with clients and team leaders is essential to maintaining a balanced, organized, and productive workflow.</p>
      </article>
    </div>
  `;
  if (window.lucide) lucide.createIcons();
}

window.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) lucide.createIcons();
  renderGallery(projects.graphic);
});
