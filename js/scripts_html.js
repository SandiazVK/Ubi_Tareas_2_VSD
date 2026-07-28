export const states = [
    { abbreviation: "AL", name: "Alabama" },
    { abbreviation: "AK", name: "Alaska" },
    { abbreviation: "AZ", name: "Arizona" },
    { abbreviation: "AR", name: "Arkansas" },
    { abbreviation: "CA", name: "California" },
    { abbreviation: "CO", name: "Colorado" },
    { abbreviation: "CT", name: "Connecticut" },
    { abbreviation: "DE", name: "Delaware" },
    { abbreviation: "FL", name: "Florida" },
    { abbreviation: "GA", name: "Georgia" },
    { abbreviation: "HI", name: "Hawaii" },
    { abbreviation: "ID", name: "Idaho" },
    { abbreviation: "IL", name: "Illinois" },
    { abbreviation: "IN", name: "Indiana" },
    { abbreviation: "IA", name: "Iowa" },
    { abbreviation: "KS", name: "Kansas" },
    { abbreviation: "KY", name: "Kentucky" },
    { abbreviation: "LA", name: "Louisiana" },
    { abbreviation: "ME", name: "Maine" },
    { abbreviation: "MD", name: "Maryland" },
    { abbreviation: "MA", name: "Massachusetts" },
    { abbreviation: "MI", name: "Michigan" },
    { abbreviation: "MN", name: "Minnesota" },
    { abbreviation: "MS", name: "Mississippi" },
    { abbreviation: "MO", name: "Missouri" },
    { abbreviation: "MT", name: "Montana" },
    { abbreviation: "NE", name: "Nebraska" },
    { abbreviation: "NV", name: "Nevada" },
    { abbreviation: "NH", name: "New Hampshire" },
    { abbreviation: "NJ", name: "New Jersey" },
    { abbreviation: "NM", name: "New Mexico" },
    { abbreviation: "NY", name: "New York" },
    { abbreviation: "NC", name: "North Carolina" },
    { abbreviation: "ND", name: "North Dakota" },
    { abbreviation: "OH", name: "Ohio" },
    { abbreviation: "OK", name: "Oklahoma" },
    { abbreviation: "OR", name: "Oregon" },
    { abbreviation: "PA", name: "Pennsylvania" },
    { abbreviation: "RI", name: "Rhode Island" },
    { abbreviation: "SC", name: "South Carolina" },
    { abbreviation: "SD", name: "South Dakota" },
    { abbreviation: "TN", name: "Tennessee" },
    { abbreviation: "TX", name: "Texas" },
    { abbreviation: "UT", name: "Utah" },
    { abbreviation: "VT", name: "Vermont" },
    { abbreviation: "VA", name: "Virginia" },
    { abbreviation: "WA", name: "Washington" },
    { abbreviation: "WV", name: "West Virginia" },
    { abbreviation: "WI", name: "Wisconsin" },
    { abbreviation: "WY", name: "Wyoming" }
];

export const parties = {
    D: "Democrat",
    R: "Republican",
    ID: "Independent"
};

export async function fetchJson(url) {
    const response = await fetch(url);
    const data = await response.json();

    data.statistics = {};

    return data;
}

export function makeStatesMenu() {

    let html = `
        <option value="">
            Select a State
        </option>
    `;

    states.forEach(state => {

        html += `
            <option value="${state.abbreviation}">
                ${state.name}
            </option>
        `;

    });

    return html;
}

export function makeMemberRows(data, selectedParties, selectedState) {

    const members = data.results[0].members;

    let rows = "";

    members
        .filter(member =>
            selectedParties.includes(member.party)
        )
        .filter(member =>
            selectedState === "" ||
            member.state === selectedState
        )
        .forEach(member => {

            const fullName =
                `${member.first_name}
                ${member.middle_name || ""}
                ${member.last_name}`;

            let memberName;

            if (member.url) {

                memberName = `
                    <a href="${member.url}" target="_blank">
                        ${fullName}
                    </a>
                `;

            } else {

                memberName = fullName;

            }

            const votes =
                member.votes_with_party_pct ?? "N/A";

            let years;

            if (member.seniority) {
                years = member.seniority;
            } else {
                years = new Date(member.end_date).getFullYear() -
                        new Date(member.begin_date).getFullYear();
            }

            rows += `
                <tr>
                    <td>${memberName}</td>
                    <td>${member.party}</td>
                    <td>${member.state}</td>
                    <td>${years}</td>
                    <td>${votes}</td>
                </tr>
            `;

        });

    return rows;
}

export function makeMissedVoteRows(missed) {

    return `
        <tr>
            <td>Missed Votes</td>
            <td>${missed.D.toFixed(2)}%</td>
            <td>${missed.R.toFixed(2)}%</td>
            <td>${missed.ID.toFixed(2)}%</td>
        </tr>
    `;

}

export function makeLeastEngagedRows(members) {

    let rows = "";

    members.forEach(member => {

        const fullName =
            `${member.first_name}
            ${member.middle_name || ""}
            ${member.last_name}`;

        rows += `
            <tr>
                <td>${fullName}</td>
                <td>${member.missed_votes}</td>
            </tr>
        `;

    });

    return rows;
}

export function makeMostEngagedRows(members) {

    let rows = "";

    members.forEach(member => {

        const fullName =
            `${member.first_name}
            ${member.middle_name || ""}
            ${member.last_name}`;

        rows += `
            <tr>
                <td>${fullName}</td>
                <td>${member.missed_votes}</td>
            </tr>
        `;

    });

    return rows;
}

export function makeLoyaltyRows(counts, loyalty) {

    let rows = "";

    const partyNames = {
        D: "Democrat",
        R: "Republican",
        ID: "Independent"
    };

    Object.keys(partyNames).forEach(party => {

        const loyaltyValue = loyalty[party];

        const formattedLoyalty =
            Number.isNaN(loyaltyValue)
                ? "N/A"
                : loyaltyValue.toFixed(2) + "%";

        rows += `
            <tr>
                <td>${partyNames[party]}</td>
                <td>${counts[party]}</td>
                <td>${formattedLoyalty}</td>
            </tr>
        `;

    });

    return rows;
}

export function makeLeastLoyalRows(members) {

    let rows = "";

    members.forEach(member => {

        const fullName =
            `${member.first_name}
            ${member.middle_name || ""}
            ${member.last_name}`;

        const loyalty =
            member.votes_against_party_pct;

        const formattedLoyalty =
            loyalty !== null &&
            loyalty !== undefined &&
            !Number.isNaN(loyalty)
                ? loyalty.toFixed(2) + "%"
                : "N/A";

        rows += `
            <tr>
                <td>${fullName}</td>
                <td>${member.party}</td>
                <td>${formattedLoyalty}</td>
            </tr>
        `;

    });

    return rows;
}


export function makeMostLoyalRows(members) {

    let rows = "";

    members.forEach(member => {

        const fullName =
            `${member.first_name}
            ${member.middle_name || ""}
            ${member.last_name}`;

        const loyalty =
            member.votes_with_party_pct;

        const formattedLoyalty =
            loyalty !== null &&
            loyalty !== undefined &&
            !Number.isNaN(loyalty)
                ? loyalty.toFixed(2) + "%"
                : "N/A";

        rows += `
            <tr>
                <td>${fullName}</td>
                <td>${member.party}</td>
                <td>${formattedLoyalty}</td>
            </tr>
        `;

    });

    return rows;
}