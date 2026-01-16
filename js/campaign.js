const params = new URLSearchParams(window.location.search);
const campaignId = params.get("id");

fetch("../data/campaigns.json")
  .then(res => res.json())
  .then(data => {
    const campaign = data.campaigns.find(c => c.id === campaignId);
    if (!campaign) return;

    // HERO
    document.querySelector(".hero").style.backgroundImage =
      `url('${campaign.heroImage}')`;

    document.querySelector(".hero-content h1").textContent =
      campaign.title;

    document.querySelector(".hero-content p").innerHTML =
      `<i class="bi bi-heart-fill me-2"></i>${campaign.tagline}`;

    // ABOUT
    document.querySelector(".badge").textContent =
      `Since ${campaign.since}`;

    document.querySelector("h2.fw-bold").textContent =
      "About this Campaign";

    document.querySelector(".col-lg-7 p").textContent =
      campaign.about;

    // IMAGE
    document.querySelector(".col-lg-5 img").src =
      campaign.thumbnail;

    // HIGHLIGHTS
    const list = document.querySelector(".list-group");
    list.innerHTML = "";
    campaign.highlights.forEach(item => {
      list.innerHTML += `
        <li class="list-group-item px-0">
          <i class="bi bi-check-circle-fill text-success me-2"></i>
          ${item}
        </li>`;
    });

    // STATS
    document.querySelector('[data-target="5000"]').dataset.target =
      campaign.stats.students;

    document.querySelector('[data-target="20"]').dataset.target =
      campaign.stats.programs;

    document.querySelector('[data-target="100"]').dataset.target =
      campaign.stats.awards;
  });
