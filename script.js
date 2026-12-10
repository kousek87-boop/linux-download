
const linuxSystems = [
    {
        name: "Ubuntu",
        level: "beginner",
        description: "Popular and beginner-friendly Linux operating system.",
        download: "https://ubuntu.com/download",
        guide: "https://ubuntu.com/tutorials/install-ubuntu-desktop"
    },
    {
        name: "Linux Mint",
        level: "beginner",
        description: "An easy Linux distribution, especially for Windows users.",
        download: "https://linuxmint.com/download.php",
        guide: "https://linuxmint-installation-guide.readthedocs.io/"
    },
    {
        name: "Zorin OS",
        level: "beginner",
        description: "A beautiful and easy-to-use desktop operating system.",
        download: "https://zorin.com/os/download/",
        guide: "https://help.zorin.com/docs/"
    },
    {
        name: "Pop!_OS",
        level: "beginner",
        description: "A modern Linux desktop for productivity and gaming.",
        download: "https://pop.system76.com/",
        guide: "https://support.system76.com/"
    },
    {
        name: "elementary OS",
        level: "beginner",
        description: "A simple and elegant Linux desktop.",
        download: "https://elementary.io/",
        guide: "https://elementary.io/docs"
    },
    {
        name: "Fedora",
        level: "intermediate",
        description: "A modern Linux distribution with new technologies.",
        download: "https://fedoraproject.org/workstation/download",
        guide: "https://docs.fedoraproject.org/"
    },
    {
        name: "Debian",
        level: "intermediate",
        description: "A stable and widely used Linux distribution.",
        download: "https://www.debian.org/distrib/",
        guide: "https://www.debian.org/releases/stable/installmanual"
    },
    {
        name: "Kubuntu",
        level: "beginner",
        description: "Ubuntu with the KDE Plasma desktop.",
        download: "https://kubuntu.org/getkubuntu/",
        guide: "https://help.ubuntu.com/"
    },
    {
        name: "Lubuntu",
        level: "beginner",
        description: "A lightweight Linux operating system.",
        download: "https://lubuntu.me/downloads/",
        guide: "https://manual.lubuntu.me/"
    },
    {
        name: "Xubuntu",
        level: "beginner",
        description: "A lightweight Ubuntu-based distribution.",
        download: "https://xubuntu.org/download/",
        guide: "https://docs.xubuntu.org/"
    },
    {
        name: "MX Linux",
        level: "beginner",
        description: "A practical Linux distribution with useful tools.",
        download: "https://mxlinux.org/download-links/",
        guide: "https://mxlinux.org/wiki/"
    },
    {
        name: "Linux Lite",
        level: "beginner",
        description: "A lightweight distribution for new Linux users.",
        download: "https://www.linuxliteos.com/download.php",
        guide: "https://www.linuxliteos.com/manual/"
    },
    {
        name: "Arch Linux",
        level: "advanced",
        description: "A highly customizable rolling-release distribution.",
        download: "https://archlinux.org/download/",
        guide: "https://wiki.archlinux.org/title/Installation_guide"
    },
    {
        name: "Manjaro",
        level: "intermediate",
        description: "An accessible Arch-based Linux distribution.",
        download: "https://manjaro.org/products/download/x86",
        guide: "https://wiki.manjaro.org/"
    },
    {
        name: "EndeavourOS",
        level: "intermediate",
        description: "An Arch-based Linux distribution.",
        download: "https://endeavouros.com/latest-release/",
        guide: "https://discovery.endeavouros.com/"
    },
    {
        name: "Garuda Linux",
        level: "intermediate",
        description: "A feature-rich Arch-based distribution.",
        download: "https://garudalinux.org/downloads.html",
        guide: "https://wiki.garudalinux.org/"
    },
    {
        name: "Kali Linux",
        level: "advanced",
        description: "A specialist distribution for authorized cybersecurity learning.",
        download: "https://www.kali.org/get-kali/",
        guide: "https://www.kali.org/docs/"
    },
    {
        name: "openSUSE",
        level: "intermediate",
        description: "A versatile Linux distribution with different editions.",
        download: "https://get.opensuse.org/",
        guide: "https://doc.opensuse.org/"
    },
    {
        name: "Rocky Linux",
        level: "intermediate",
        description: "A community enterprise Linux distribution.",
        download: "https://rockylinux.org/download",
        guide: "https://docs.rockylinux.org/"
    },
    {
        name: "AlmaLinux",
        level: "intermediate",
        description: "A community-supported enterprise Linux distribution.",
        download: "https://almalinux.org/get-almalinux/",
        guide: "https://wiki.almalinux.org/"
    },
    {
        name: "NixOS",
        level: "advanced",
        description: "A Linux distribution with declarative configuration.",
        download: "https://nixos.org/download/",
        guide: "https://nixos.org/manual/nixos/stable/"
    },
    {
        name: "Gentoo",
        level: "advanced",
        description: "A highly customizable source-based distribution.",
        download: "https://www.gentoo.org/downloads/",
        guide: "https://wiki.gentoo.org/wiki/Handbook:Main_Page"
    },
    {
        name: "Void Linux",
        level: "advanced",
        description: "An independent rolling-release Linux distribution.",
        download: "https://voidlinux.org/download/",
        guide: "https://docs.voidlinux.org/"
    },
    {
        name: "Alpine Linux",
        level: "advanced",
        description: "A lightweight Linux distribution often used in servers.",
        download: "https://alpinelinux.org/downloads/",
        guide: "https://wiki.alpinelinux.org/"
    }
];

const linuxList = document.getElementById("linux-list");
const searchInput = document.getElementById("search");

let currentFilter = "all";

function displayLinux() {
    linuxList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    const filteredSystems = linuxSystems.filter(system => {
        const matchesName =
            system.name.toLowerCase().includes(searchText);

        const matchesFilter =
            currentFilter === "all" ||
            system.level === currentFilter;

        return matchesName && matchesFilter;
    });

    if (filteredSystems.length === 0) {
        linuxList.innerHTML =
            '<p class="empty">No Linux distributions found.</p>';
        return;
    }

    filteredSystems.forEach(system => {
        const card = document.createElement("div");
        card.className = "linux-card";

        const title = document.createElement("h3");
        title.textContent = system.name;

        const description = document.createElement("p");
        description.textContent = system.description;

        const level = document.createElement("span");
        level.className = "level";
        level.textContent =
            system.level.charAt(0).toUpperCase() +
            system.level.slice(1);

        const download = document.createElement("a");
        download.className = "download-btn";
        download.textContent = "Download ↗";
        download.href = system.download;
        download.target = "_blank";
        download.rel = "noopener noreferrer";

        const guide = document.createElement("a");
        guide.className = "guide-btn";
        guide.textContent = "Installation Guide ↗";
        guide.href = system.guide;
        guide.target = "_blank";
        guide.rel = "noopener noreferrer";

        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(level);
        card.appendChild(document.createElement("br"));
        card.appendChild(download);
        card.appendChild(guide);

        linuxList.appendChild(card);
    });
}

function filterLinux(level) {
    currentFilter = level;

    document.querySelectorAll(".filters button")
        .forEach(button => {
            button.classList.toggle(
                "active",
                button.textContent.toLowerCase() === level
            );
        });

    displayLinux();
}

searchInput.addEventListener("input", displayLinux);

displayLinux();
