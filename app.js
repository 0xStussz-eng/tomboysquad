const LANYARD_API = "https://api.lanyard.rest/v1/users/";
const DEFAULT_AVATAR = "https://cdn.discordapp.com/embed/avatars/0.png";
const BG_MUSIC_URL = "https://videotourl.com/audio/1797331809097-ed6146a9-6a55-451f-9b7c-367bcaf5f0a3.mp3";

const ASCII_BANNER = String.raw`                                                                                        
                                                                                                                   
@@@@@@@   @@@@@@   @@@@@@@@@@   @@@@@@@    @@@@@@   @@@ @@@      @@@@@@    @@@@@@    @@@  @@@   @@@@@@   @@@@@@@   
@@@@@@@  @@@@@@@@  @@@@@@@@@@@  @@@@@@@@  @@@@@@@@  @@@ @@@     @@@@@@@   @@@@@@@@   @@@  @@@  @@@@@@@@  @@@@@@@@  
  @@!    @@!  @@@  @@! @@! @@!  @@!  @@@  @@!  @@@  @@! !@@     !@@       @@!  @@@   @@!  @@@  @@!  @@@  @@!  @@@  
  !@!    !@!  @!@  !@! !@! !@!  !@   @!@  !@!  @!@  !@! @!!     !@!       !@!  @!@   !@!  @!@  !@!  @!@  !@!  @!@  
  @!!    @!@  !@!  @!! !!@ @!@  @!@!@!@   @!@  !@!   !@!@!      !!@@!!    @!@  !@!   @!@  !@!  @!@!@!@!  @!@  !@!  
  !!!    !@!  !!!  !@!   ! !@!  !!!@!!!!  !@!  !!!    @!!!       !!@!!!   !@!  !!!   !@!  !!!  !!!@!!!!  !@!  !!!  
  !!:    !!:  !!!  !!:     !!:  !!:  !!!  !!:  !!!    !!:            !:!  !!:!!:!:   !!:  !!!  !!:  !!!  !!:  !!!  
  :!:    :!:  !:!  :!:     :!:  :!:  !:!  :!:  !:!    :!:           !:!   :!: :!:    :!:  !:!  :!:  !:!  :!:  !:!  
   ::    ::::: ::  :::     ::    :: ::::  ::::: ::     ::       :::: ::   ::::: :!   ::::: ::  ::   :::   :::: ::  
   :      : :  :    :      :    :: : ::    : :  :      :        :: : :     : :  :::   : :  :    :   : :  :: :  :   
                                                                                                                                                                                                                             
`;

const squads = {
  mainSquad: [
    {
      name: "Yuzuki",
      handle: "yuzuki",
      discordId: "1489175601158819931",
      music: "1999",
      artist: "hev abi",
      musicUrl: "assets/yuzuki.mp3",
      background: "assets/yuzuki.gif",
      caption: "keep it on the low",
      ig: null,
    },
    {
      name: "loveley",
      handle: "loveley",
      discordId: "945989962678030357",
      music: "impulsive",
      artist: "the kidszn",
      musicUrl: "assets/loveley.mp3",
      background: "assets/loveley.gif",
      caption: "Cleaners ako tuwing Monday pero hindi ako naglilines dahil di ko naman pinangarap maging gyanitres",
      ig: "pnd4ley",
    },
    {
      name: "primo",
      handle: "primo",
      discordId: "1501095460281254009",
      music: "tequila rose",
      artist: "hellmerry",
      musicUrl: "assets/primo.mp3",
      background: "assets/primo.gif",
      caption: "anghell sa lupa, demonyo sa kama",
      ig: null,
    },
    {
      name: "nami",
      handle: "nami",
      discordId: "1339576914108612668",
      music: "she's my collar",
      artist: "gorillaz",
      musicUrl: "assets/nami.mp3",
      background: "assets/nami.gif",
      caption: "mag afam nalang",
      ig: null,
    },
    {
      name: "xuan",
      handle: "xuan",
      discordId: "1236005010173722778",
      music: "margarita",
      artist: "uncle dags",
      musicUrl: "assets/xuan.mp3",
      background: "assets/xuan.gif",
      caption: "working sa umaga pokpok sa gabi",
      ig: "bigilzzzz",
    },
    {
      name: "aestelle",
      handle: "aestelle",
      discordId: "1245720094705979422",
      music: "chinay",
      artist: "la mave",
      musicUrl: "assets/aestelle.mp3",
      background: "assets/aestelle.gif",
      caption: "a low maintenance situationship na every night lang nag uusap na walang pake sakin tas maraming babae pero ako fav niya would heal me this holiday break",
      ig: null,
    },
  ],
};

const intro = document.getElementById("intro");
const loader = document.getElementById("loader");
const root = document.getElementById("root");
const asciiBanner = document.getElementById("asciiBanner");
const membersEl = document.getElementById("members");
const bgMusic = document.getElementById("bgMusic");
const bgMusicToggle = document.getElementById("bgMusicToggle");
const siteBg = document.getElementById("siteBg");

asciiBanner.textContent = ASCII_BANNER.trim();

bgMusic.src = BG_MUSIC_URL;
bgMusic.volume = 0.35;

let userWantsBgMusic = true;
let entered = false;

function startBgMusic() {
  if (!userWantsBgMusic) return;
  bgMusic.play().then(() => {
    bgMusicToggle.classList.remove("muted");
  }).catch(() => {
    bgMusicToggle.classList.add("muted");
  });
}

function pauseBgMusic() {
  bgMusic.pause();
}

function setSiteBackground(bgPath) {
  if (bgPath) {
    siteBg.style.backgroundImage = `url('${bgPath}')`;
    siteBg.classList.add("show");
  } else {
    siteBg.classList.remove("show");
  }
}

intro.addEventListener("click", () => {
  if (entered) return;
  entered = true;

  intro.classList.add("hide");
  loader.classList.add("show");
  startBgMusic();

  setTimeout(() => {
    loader.classList.remove("show");
    root.classList.remove("hidden");
  }, 1700);
});

bgMusicToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  if (bgMusic.paused) {
    userWantsBgMusic = true;
    bgMusic.play();
    bgMusicToggle.classList.remove("muted");
  } else {
    userWantsBgMusic = false;
    bgMusic.pause();
    bgMusicToggle.classList.add("muted");
  }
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

function bannerUrl(user) {
  if (user && user.banner) {
    const ext = user.banner.startsWith("a_") ? "gif" : "png";
    return `https://cdn.discordapp.com/banners/${user.id}/${user.banner}.${ext}?size=600`;
  }
  return "";
}

function decorationUrl(data) {
  const deco = data?.discord_user?.avatar_decoration_data;
  if (deco && deco.asset) {
    return `https://cdn.discordapp.com/avatar-decoration-presets/${deco.asset}.png?size=160`;
  }
  return "";
}

function effectUrl(data) {
  const effect = data?.discord_user?.profile_effect?.asset;
  if (effect) {
    return `https://cdn.discordapp.com/profile-effects/${effect}.png?size=256`;
  }
  return "";
}

function buildCard(member) {
  const card = document.createElement("div");
  card.className = "member-card";
  card.dataset.id = member.discordId;

  const igHtml = member.ig
    ? `<a class="ig-link" href="https://instagram.com/${member.ig}" target="_blank" rel="noopener noreferrer">@${member.ig}</a>`
    : "";

  card.innerHTML = `
    <div class="card-bg"></div>
    <div class="card-content">
      <div class="avatar-section">
        <div class="avatar-wrap">
          <img class="avatar" src="${DEFAULT_AVATAR}" alt="${member.name}" loading="lazy" />
          <span class="status-dot offline"></span>
        </div>
        <div class="member-info">
          <div class="member-name">${member.name}</div>
          <div class="member-handle">@${member.handle}</div>
        </div>
      </div>
      <div class="extra-info">
        <div class="caption-box">
          <div class="caption-label">caption</div>
          <div class="caption-text">${member.caption || ""}</div>
          ${igHtml}
        </div>

        <div class="info-row">
          <div class="info-label">discord activity</div>
          <div class="info-value" id="activity-${member.discordId}">idle</div>
        </div>

        <div class="member-music-box">
          <button class="member-music-play" type="button" aria-label="Play member track">▶</button>
          <div class="member-music-meta">
            <div class="member-music-track">${member.music || "no track"}</div>
            <div class="member-music-artist">${member.artist || ""}</div>
          </div>
        </div>

        <audio class="member-audio" preload="none" src="${member.musicUrl}" loop></audio>
      </div>
    </div>
  `;

  const audio = card.querySelector(".member-audio");
  const playBtn = card.querySelector(".member-music-play");
  const igLink = card.querySelector(".ig-link");

  if (igLink) {
    igLink.addEventListener("click", (e) => e.stopPropagation());
  }

  playBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (audio.paused) {
      document.querySelectorAll(".member-card audio").forEach((other) => {
        if (other !== audio) {
          other.pause();
          other.currentTime = 0;
          const otherBtn = other.closest(".member-card")?.querySelector(".member-music-play");
          if (otherBtn) otherBtn.textContent = "▶";
        }
      });
      audio.play();
      playBtn.textContent = "❚❚";
    } else {
      audio.pause();
      playBtn.textContent = "▶";
    }
  });

  card.addEventListener("click", (e) => {
    e.stopPropagation();
    const isAlreadyActive = card.classList.contains("active");

    document.querySelectorAll(".member-card.active").forEach((c) => {
      if (c !== card) {
        c.classList.remove("active");
        const a = c.querySelector("audio");
        if (a) {
          a.pause();
          a.currentTime = 0;
        }
        const btn = c.querySelector(".member-music-play");
        if (btn) btn.textContent = "▶";
      }
    });

    card.classList.toggle("active");

    if (!isAlreadyActive) {
      setSiteBackground(member.background);
      pauseBgMusic();

      document.querySelectorAll(".member-card audio").forEach((a) => {
        if (a !== audio) {
          a.pause();
          a.currentTime = 0;
        }
      });

      audio.currentTime = 0;
      audio.play().then(() => {
        playBtn.textContent = "❚❚";
      }).catch(() => {
        playBtn.textContent = "▶";
      });
    } else {
      setSiteBackground("");
      audio.pause();
      audio.currentTime = 0;
      playBtn.textContent = "▶";
      startBgMusic();
    }
  });

  return card;
}

function renderSquad(list) {
  list.forEach((member) => {
    const card = buildCard(member);
    membersEl.appendChild(card);
    loadPresence(member, card);
  });
}

async function loadPresence(member, card) {
  try {
    const res = await fetch(`${LANYARD_API}${member.discordId}`);
    const json = await res.json();
    if (!json.success) return;

    const data = json.data;
    const user = data.discord_user;

    const dot = card.querySelector(".status-dot");
    dot.className = "status-dot " + statusClass(data.discord_status);

    const avatarWrap = card.querySelector(".avatar-wrap");
    const avatarImg = avatarWrap.querySelector("img.avatar");
    avatarImg.src = avatarUrl(user);

    const deco = decorationUrl(data);
    if (deco) {
      const img = document.createElement("img");
      img.className = "decoration";
      img.src = deco;
      avatarWrap.appendChild(img);
    }

    const eff = effectUrl(data);
    if (eff) {
      const img = document.createElement("img");
      img.className = "effect";
      img.src = eff;
      avatarWrap.appendChild(img);
    }

    const banner = bannerUrl(user);
    const bg = card.querySelector(".card-bg");
    if (banner) {
      bg.style.backgroundImage = `url('${banner}')`;
    } else if (member.background) {
      bg.style.backgroundImage = `url('${member.background}')`;
    }

    const act = data.activities && data.activities.find((a) => a.type !== 4);
    const activityEl = card.querySelector(`#activity-${member.discordId}`);
    if (activityEl) {
      if (!act) {
        activityEl.textContent = "no current activity";
      } else if (act.type === 2 && act.name === "Spotify") {
        activityEl.textContent = `spotify: ${act.details || ""} — ${act.state || ""}`;
      } else {
        activityEl.textContent = `${act.name}${act.details ? " — " + act.details : ""}`;
      }
    }
  } catch (err) {
    console.warn("presence failed", member.discordId, err);
  }
}

document.addEventListener("click", () => {
  document.querySelectorAll(".member-card.active").forEach((c) => {
    c.classList.remove("active");
    const audio = c.querySelector("audio");
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    const btn = c.querySelector(".member-music-play");
    if (btn) btn.textContent = "▶";
  });
  setSiteBackground("");
  startBgMusic();
});

renderSquad(squads.mainSquad);
