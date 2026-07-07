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
    return await response.json();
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

            rows += `
                <tr>
                    <td>${memberName}</td>
                    <td>${member.party}</td>
                    <td>${member.state}</td>
                    <td>${member.seniority}</td>
                    <td>${votes}</td>
                </tr>
            `;

        });

    return rows;
}