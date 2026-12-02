var n = i(73153);
i.d(
    e,
    {},
    {
        gk: function (t, e) {
            n.h.dispatch({ type: "ACCOUNT_LINK_AUTHORIZATION_STARTED", applicationId: t, accountLinkCallbacks: e });
        },
        zi: function (t) {
            n.h.dispatch({ type: "ACCOUNT_LINK_DEVTOOLS_SET_GLOBALLY_DISBLED_FLOWS", flows: t });
        },
    },
);
