e.d(
    i,
    {},
    {
        A: function (t) {
            let { applicationId: i, gameOrganizationId: e } = t;
            return `game-organization-invite:${i}:${e}`;
        },
        e: function (t) {
            let { applicationId: i, id: e } = t;
            return { applicationId: i, gameOrganizationId: e };
        },
    },
);
