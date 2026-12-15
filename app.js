const LANYARD_API = "https://api.lanyard.rest/v1/users/";
const DEFAULT_AVATAR = "https://cdn.discordapp.com/embed/avatars/0.png";

const ASCII_BANNER = String.raw`
@@@@@@@   @@@@@@   @@@@@@@@@@    @@@@@@   @@@ @@@   @@@@@@    @@@@@@    @@@  @@@   @@@@@@   @@@@@@@   
@@@@@@@  @@@@@@@@  @@@@@@@@@@@  @@@@@@@@  @@@ @@@  @@@@@@@   @@@@@@@@   @@@  @@@  @@@@@@@@  @@@@@@@@  
  @@!    @@!  @@@  @@! @@! @@!  @@!  @@@  @@! !@@  !@@       @@!  @@@   @@!  @@@  @@!  @@@  @@!  @@@  
  !@!    !@!  @!@  !@! !@! !@!  !@!  @!@  !@! @!!  !@!       !@!  @!@   !@!  @!@  !@!  @!@  !@!  @!@  
  @!!    @!@  !@!  @!! !!@ @!@  @!@  !@!   !@!@!   !!@@!!    @!@  !@!   @!@  !@!  @!@!@!@!  @!@  !@!  
  !!!    !@!  !!!  !@!   ! !@!  !@!  !!!    @!!!    !!@!!!   !@!  !!!   !@!  !!!  !!!@!!!!  !@!  !!!  
  !!:    !!:  !!!  !!:     !!:  !!:  !!!    !!:         !:!  !!:!!:!:   !!:  !!!  !!:  !!!  !!:  !!!  
  :!:    :!:  !:!  :!:     :!:  :!:  !:!    :!:        !:!   :!: :!:    :!:  !:!  :!:  !:!  :!:  !:!  
   ::    ::::: ::  :::     ::   ::::: ::     ::    :::: ::   ::::: :!   ::::: ::  ::   :::   :::: ::  
   :      : :  :    :      :     : :  :      :     :: : :     : :  :::   : :  :    :   : :  :: :  :
`;

const squads = {
  hof: [
    { name: "deuce", discordId: "1489175601158819931", music: "", background: "" },
    { name: "highcaliber", discordId: "945989962678030357", music: "", background: "" },
    { name: "s4xt", discordId: "1501095460281254009", music: "", background: "" },
  ],
  heirs: [
    { name: "saiyan lust", discordId: "1339576914108612668", music: "", background: "" },
    { name: "mr.", discordId: "1236005010173722778", music: "", background: "" },
  ],
  mainSquad: [
    { name: "Yuzuki", music: "", background: "", discordId: "1489175601158819931" },
    { name: "loveley", music: "", background: "", discordId: "945989962678030357" },
    { name: "primo", music: "", background: "", discordId: "1501095460281254009" },
    { name: "nami", music: "", background: "", discordId: "1339576914108612668" },
    { name: "xuan", music: "", background: "", discordId: "1236005010173722778" },
    { name: "aestelle", music: "", background: "", discordId: "1245720094705979422" },
  ],
};

const intro = document.getElementById("intro");
const root = document.getElementById("root");
const asciiBanner = document.getElementById("asciiBanner");
const membersEl = document.getElementById("members");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const terminalBody = document.getElementById("terminalBody");
const termPath = document.getElementById("termPath");

asciiBanner.textContent = ASCII_BANNER.trim();

intro.addEventListener("click", () => {
  intro.classList.add("hide");
  root.classList.remove("hidden");
});

function statusClass(state) {
  if (!state) return "offline";
  if (state === "online") return "online";
  if (state === "idle") return "idle";
  if (state === "dnd") return "dnd";
  return "offline";
}

function avatarUrl(user) {
  if (user && user.avatar) {
    const ext = user.avatar.startsWith("a_") ? "gif" : "png";
    return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=256`;
  }
  return DEFAULT_AVATAR;
}

function buildCard(member) {
  const card = document.createElement("div");
  card.className = "member";
  card.dataset.id = member.discordId;

  card.innerHTML = `
    <div class="avatar-wrap">
      <img src="${DEFAULT_AVATAR}" alt="${member.name}" loading="lazy" />
      <span class="status-dot offline"></span>
    </div>
    <p class="member-name">${member.name}</p>
  `;

  card.addEventListener("click", () => openProfile(member, card));
  return card;
}

function renderSquad(list) {
  list.forEach((member) => {
    const card = buildCard(member);
    membersEl.appendChild(card);
    loadPresence(member.discordId, card);
  });
}

async function loadPresence(discordId, card) {
  try {
    const res = await fetch(`${LANYARD_API}${discordId}`);
    const json = await res.json();
    if (!json.success) return;

    const data = json.data;
    const dot = card.querySelector(".status-dot");
    dot.className = "status-dot " + statusClass(data.discord_status);

    const img = card.querySelector(".avatar-wrap img");
    img.src = avatarUrl(data.discord_user);
  } catch (err) {
    console.warn("presence failed", discordId, err);
  }
}

async function fetchPresence(discordId) {
  try {
    const res = await fetch(`${LANYARD_API}${discordId}`);
    const json = await res.json();
    return json.success ? json.data : null;
  } catch {
    return null;
  }
}

async function openProfile(member, card) {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  termPath.textContent = `tbs@tomboysquad: ~/profiles/${member.name.toLowerCase()}`;

  const imgSrc = card.querySelector(".avatar-wrap img").src;
  const dotClass = card.querySelector(".status-dot").className.replace("status-dot ", "");

  terminalBody.innerHTML = `
    <div class="profile-bg" style="${member.background ? `background-image:url('${member.background}')` : ""}"></div>
    <div class="profile-content">
      <p class="line-err">tbs@tomboysquad:~$ get-profile --name "${member.name}"</p>
      <p class="line-ok">● [ ok ] profile loaded</p>
      <p class="line-dim">fetching profile from discord [ ok ]</p>

      <div class="profile-row">
        <img class="profile-avatar" src="${imgSrc}" alt="${member.name}" />
        <div>
          <div class="profile-name">${member.name.toUpperCase()}</div>
          <div class="profile-handle">@${member.name.toLowerCase()}</div>
        </div>
      </div>

      <div class="profile-meta">
        <p><span>status&nbsp;&nbsp;:</span> <b id="pStatus">${dotClass}</b></p>
        <p><span>activity&nbsp;:</span> <b id="pActivity">fetching...</b></p>
        <p><span>views&nbsp;&nbsp;&nbsp;:</span> <b>${Math.floor(Math.random() * 40) + 1}</b></p>
      </div>

      <div class="audio-wrap">
        ${member.music ? `<audio controls src="${member.music}"></audio>` : `<p class="line-dim">no audio attached</p>`}
      </div>

      <p class="line-err" style="margin-top:18px">tbs@tomboysquad:~$</p>
    </div>
  `;

  const data = await fetchPresence(member.discordId);
  const activityEl = document.getElementById("pActivity");
  if (!activityEl) return;

  if (!data) {
    activityEl.textContent = "unavailable";
    return;
  }

  const status = data.discord_status || "offline";
  document.getElementById("pStatus").textContent = status;

  const act = data.activities && data.activities.find((a) => a.type !== 4);
  if (!act) {
    activityEl.textContent = "idle / nothing";
  } else if (act.type === 2 && act.name === "Spotify") {
    activityEl.textContent = `spotify: ${act.details || ""} — ${act.state || ""}`;
  } else {
    activityEl.textContent = `${act.name}${act.details ? " — " + act.details : ""}`;
  }
}

closeModal.addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal.click();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal.click();
});

renderSquad(squads.mainSquad);