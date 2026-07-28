import {
    fetchJson,
    makeMissedVoteRows,
    makeLeastEngagedRows,
    makeMostEngagedRows,
    makeLoyaltyRows,
    makeLeastLoyalRows,
    makeMostLoyalRows
} from "./js/scripts_html.js";

const params = new URLSearchParams(window.location.search);
const chamber = params.get("chamber");

const title = document.getElementById("title");
const description = document.getElementById("description");

if (title && description) {

    if (chamber === "senate") {

        title.textContent = "Senate";

        description.textContent =
            "The Constitution specifies that the Senate be composed of two senators from each State, elected to six-year terms. The Senate has several exclusive powers not granted to the House, including consenting to treaties as a precondition to their ratification and confirming appointments of Cabinet secretaries, federal judges, other federal executive officials, military officers, regulatory officials, ambassadors, and other federal uniformed officers.";

    } else {

        title.textContent = "House";

        description.textContent =
            "The Constitution grants the House of Representatives several exclusive powers, including the power to initiate revenue bills, impeach officials, and elect the President if no candidate receives a majority of the Electoral College votes.";

    }

}

function calculateCounts(members) {

    const counts = {
        D: 0,
        R: 0,
        ID: 0
    };

    members.forEach(member => {

        if (member.party === "D") {
            counts.D++;
        }

        if (member.party === "R") {
            counts.R++;
        }

        if (member.party === "ID") {
            counts.ID++;
        }

    });

    return counts;
}

function calculateMissedVotes(members) {

    const totals = {
        D: 0,
        R: 0,
        ID: 0
    };

    const memberCounts = {
        D: 0,
        R: 0,
        ID: 0
    };

    members.forEach(member => {

        if (
            member.missed_votes === null ||
            member.missed_votes === undefined ||
            member.total_votes === null ||
            member.total_votes === undefined ||
            member.total_votes === 0
        ) {
            return;
        }

        const missedPercentage =
            (member.missed_votes / member.total_votes) * 100;

        if (member.party === "D") {
            totals.D += missedPercentage;
            memberCounts.D++;
        }

        if (member.party === "R") {
            totals.R += missedPercentage;
            memberCounts.R++;
        }

        if (member.party === "ID") {
            totals.ID += missedPercentage;
            memberCounts.ID++;
        }

    });

    return {
        D: memberCounts.D > 0
            ? totals.D / memberCounts.D
            : 0,

        R: memberCounts.R > 0
            ? totals.R / memberCounts.R
            : 0,

        ID: memberCounts.ID > 0
            ? totals.ID / memberCounts.ID
            : 0
    };
}

function calculatePartyLoyalty(members) {

    const totals = {
        D: [],
        R: [],
        ID: []
    };

    members.forEach(member => {

        if (
            member.votes_with_party_pct !== null &&
            member.votes_with_party_pct !== undefined &&
            !Number.isNaN(member.votes_with_party_pct)
        ) {

            totals[member.party].push(
                member.votes_with_party_pct
            );

        }

    });

    const loyalty = {};

    Object.keys(totals).forEach(party => {

        if (totals[party].length === 0) {

            loyalty[party] = NaN;

        } else {

            const total = totals[party].reduce(
                (sum, value) => sum + value,
                0
            );

            loyalty[party] =
                total / totals[party].length;

        }

    });

    return loyalty;
}

function getTopPercentageMembers(
    members,
    field,
    descending = true
) {

    const validMembers = members.filter(member =>
        member[field] !== null &&
        member[field] !== undefined
    );

    validMembers.sort((a, b) => {

        if (descending) {
            return b[field] - a[field];
        }

        return a[field] - b[field];

    });

    const numberToShow =
        Math.ceil(validMembers.length * 0.10);

    if (numberToShow === 0) {
        return [];
    }

    const cutoff =
        validMembers[numberToShow - 1][field];

    if (descending) {

        return validMembers.filter(member =>
            member[field] >= cutoff
        );

    }

    return validMembers.filter(member =>
        member[field] <= cutoff
    );
}

function calculateLeastEngaged(members) {

    return getTopPercentageMembers(
        members,
        "missed_votes",
        true
    );

}

function calculateMostEngaged(members) {

    return getTopPercentageMembers(
        members,
        "missed_votes",
        false
    );

}

function calculateLeastLoyal(members) {

    return getTopPercentageMembers(
        members,
        "votes_against_party_pct",
        true
    );

}


function calculateMostLoyal(members) {

    return getTopPercentageMembers(
        members,
        "votes_with_party_pct",
        true
    );

}

function calculateStatistics(data) {

    const members = data.results[0].members;

    data.statistics.counts =
        calculateCounts(members);

    data.statistics.missed =
        calculateMissedVotes(members);

    data.statistics.loyalty =
        calculatePartyLoyalty(members);

    data.statistics.leastEngaged =
        calculateLeastEngaged(members);
    
    data.statistics.mostEngaged =
        calculateMostEngaged(members);

    data.statistics.leastLoyal =
        calculateLeastLoyal(members);

    data.statistics.mostLoyal =
        calculateMostLoyal(members);

    return data;
}

let dataFile;

if (chamber === "house") {
    dataFile = "./data/congress.json";
} else {
    dataFile = "./data/senate.json";
}

fetchJson(dataFile)
    .then(data => {

        data.statistics = {};

        console.log(data.results[0].members[0]);

        data = calculateStatistics(data);

        console.log(data);

        const loyaltyTable =
            document.querySelector("#loyalty-data");

        if (loyaltyTable) {

            loyaltyTable.innerHTML =
                makeLoyaltyRows(
                    data.statistics.counts,
                    data.statistics.loyalty
                );

        }

        const missedVotesTable =
            document.querySelector("#missed-votes-data");

if (missedVotesTable) {

    missedVotesTable.innerHTML =
        makeMissedVoteRows(
            data.statistics.missed
        );

}


const leastEngagedTable =
    document.querySelector("#least-engaged-data");

if (leastEngagedTable) {

    leastEngagedTable.innerHTML =
        makeLeastEngagedRows(
            data.statistics.leastEngaged
        );

}


const mostEngagedTable =
    document.querySelector("#most-engaged-data");

if (mostEngagedTable) {

    mostEngagedTable.innerHTML =
        makeMostEngagedRows(
            data.statistics.mostEngaged
        );

}


const leastLoyalTable =
    document.querySelector("#least-loyal-data");

if (leastLoyalTable) {

    leastLoyalTable.innerHTML =
        makeLeastLoyalRows(
            data.statistics.leastLoyal
        );

}


const mostLoyalTable =
    document.querySelector("#most-loyal-data");

if (mostLoyalTable) {

    mostLoyalTable.innerHTML =
        makeMostLoyalRows(
            data.statistics.mostLoyal
        );

}

    });