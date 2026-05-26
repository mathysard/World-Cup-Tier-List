const rawData = {
  "tournament": "FIFA World Cup",
  "teams": [
    { "id": 1, "name": "Argentine", "code": "ar", "confederation": "CONMEBOL", "fifaRanking": 1, "tier": null },
    { "id": 2, "name": "France", "code": "fr", "confederation": "UEFA", "fifaRanking": 2, "tier": null },
    { "id": 3, "name": "Espagne", "code": "es", "confederation": "UEFA", "fifaRanking": 3, "tier": null },
    { "id": 4, "name": "Angleterre", "code": "gb-eng", "confederation": "UEFA", "fifaRanking": 4, "tier": null },
    { "id": 5, "name": "Brésil", "code": "br", "confederation": "CONMEBOL", "fifaRanking": 5, "tier": null },
    { "id": 6, "name": "Portugal", "code": "pt", "confederation": "UEFA", "fifaRanking": 6, "tier": null },
    { "id": 7, "name": "Pays-Bas", "code": "nl", "confederation": "UEFA", "fifaRanking": 7, "tier": null },
    { "id": 8, "name": "Belgique", "code": "be", "confederation": "UEFA", "fifaRanking": 8, "tier": null },
    { "id": 9, "name": "Allemagne", "code": "de", "confederation": "UEFA", "fifaRanking": 9, "tier": null },
    { "id": 10, "name": "Croatie", "code": "hr", "confederation": "UEFA", "fifaRanking": 10, "tier": null },
    { "id": 11, "name": "Italie", "code": "it", "confederation": "UEFA", "fifaRanking": 11, "tier": null },
    { "id": 12, "name": "Maroc", "code": "ma", "confederation": "CAF", "fifaRanking": 12, "tier": null },
    { "id": 13, "name": "Colombie", "code": "co", "confederation": "CONMEBOL", "fifaRanking": 13, "tier": null },
    { "id": 14, "name": "Uruguay", "code": "uy", "confederation": "CONMEBOL", "fifaRanking": 14, "tier": null },
    { "id": 15, "name": "Suisse", "code": "ch", "confederation": "UEFA", "fifaRanking": 15, "tier": null },
    { "id": 16, "name": "États-Unis", "code": "us", "confederation": "CONCACAF", "fifaRanking": 16, "tier": null },
    { "id": 17, "name": "Mexique", "code": "mx", "confederation": "CONCACAF", "fifaRanking": 17, "tier": null },
    { "id": 18, "name": "Sénégal", "code": "sn", "confederation": "CAF", "fifaRanking": 18, "tier": null },
    { "id": 19, "name": "Danemark", "code": "dk", "confederation": "UEFA", "fifaRanking": 19, "tier": null },
    { "id": 20, "name": "Japon", "code": "jp", "confederation": "AFC", "fifaRanking": 20, "tier": null },
    { "id": 21, "name": "Corée du Sud", "code": "kr", "confederation": "AFC", "fifaRanking": 21, "tier": null },
    { "id": 22, "name": "Iran", "code": "ir", "confederation": "AFC", "fifaRanking": 22, "tier": null },
    { "id": 23, "name": "Autriche", "code": "at", "confederation": "UEFA", "fifaRanking": 23, "tier": null },
    { "id": 24, "name": "Australie", "code": "au", "confederation": "AFC", "fifaRanking": 24, "tier": null },
    { "id": 25, "name": "Équateur", "code": "ec", "confederation": "CONMEBOL", "fifaRanking": 25, "tier": null },
    { "id": 26, "name": "Norvège", "code": "no", "confederation": "UEFA", "fifaRanking": 26, "tier": null },
    { "id": 27, "name": "Égypte", "code": "eg", "confederation": "CAF", "fifaRanking": 27, "tier": null },
    { "id": 28, "name": "Pologne", "code": "pl", "confederation": "UEFA", "fifaRanking": 28, "tier": null },
    { "id": 29, "name": "Canada", "code": "ca", "confederation": "CONCACAF", "fifaRanking": 29, "tier": null },
    { "id": 30, "name": "Tunisie", "code": "tn", "confederation": "CAF", "fifaRanking": 30, "tier": null },
    { "id": 31, "name": "Côte d'Ivoire", "code": "ci", "confederation": "CAF", "fifaRanking": 31, "tier": null },
    { "id": 32, "name": "Arabie Saoudite", "code": "sa", "confederation": "AFC", "fifaRanking": 32, "tier": null }
  ],
  "tiers": [
    { "id": "S", "label": "S", "color": "#FF7F7F" },
    { "id": "A", "label": "A", "color": "#FFBF7F" },
    { "id": "B", "label": "B", "color": "#FFDF7F" },
    { "id": "C", "label": "C", "color": "#FFFF7F" },
    { "id": "D", "label": "D", "color": "#BFFF7F" },
    { "id": "F", "label": "F", "color": "#7FBFFF" }
  ]
};

const teamsSelect = document.getElementById("teamsSelect");
const tiersSelect = document.getElementById("tiersSelect");
const teamsTbody = document.getElementById("teamsTbody");

const initialize = () => {
    const itemIsInLocalStorage = localStorage.getItem('data') !== null;

    if(!itemIsInLocalStorage) {
        localStorage.setItem('data', JSON.stringify(rawData));
        window.location.reload();   // Pour afficher les données dès qu'elles sont initialisées.
    }
}

const getData = () => {
    const data = localStorage.getItem('data');

    if(localStorage.getItem('data') === null) {
        initialize();
    }

    return JSON.parse(data);
}

const addTier = () => {
    const team = teamsSelect.value;
    const tier = tiersSelect.value;

    const lsData = getData();
    const teamInData = lsData.teams.find(lsTeam => lsTeam.id == team);
    const otherTeamsInData = lsData.teams.filter(lsTeam => lsTeam.id != team);
    const tierInData = lsData.tiers.find(lsTier => lsTier.id == tier);

    teamInData.tier = tierInData;

    const newTeams = [
        teamInData,
        ...otherTeamsInData
    ];

    const newDataForLs = {
        ...lsData,
        teams: newTeams.sort(function(a, b) { 
            return a.id - b.id  ||  a.name.localeCompare(b.name);
        }),
        tiers: lsData.tiers
    };

    localStorage.setItem("data", JSON.stringify(newDataForLs));
    window.location.reload();
}

initialize();

const data = getData();

data.teams.map(team => {
    teamsSelect.innerHTML += `<option value="${team.id}">${team.name}</option>`;

    console.log(team.tier)

    const htmlForTbody = `
    <tr class="bg-neutral-primary border-b border-default">
        <th scope="row" class="px-6 py-4 font-medium text-heading whitespace-nowrap">
            ${team.name}
        </th>
        <td class="px-6 py-4">
            ${team.code}
        </td>
        <td class="px-6 py-4">
            ${team.confederation}
        </td>
        <td class="px-6 py-4">
            ${team.fifaRanking}
        </td>
        <td class="px-6 py-4" style="background-color: ${team.tier ? team.tier.color : '#FFFFFF'}; color: white">
            ${team.tier ? team.tier.label : ""}
        </td>
    </tr>`;

    teamsTbody.innerHTML += htmlForTbody;
})

data.tiers.map(tier => {
    tiersSelect.innerHTML += `<option value="${tier.id}">${tier.label}</option>`;
})
