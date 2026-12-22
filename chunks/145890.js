i.d(
    e,
    {},
    {
        A: function (t) {
            let { applicationId: e, gameOrganizationId: i } = t;
            return `game-organization-invite:${e}:${i}`;
        },
        e: function (t) {
            let { applicationId: e, id: i } = t;
            return { applicationId: e, gameOrganizationId: i };
        },
    },
);
