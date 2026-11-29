var _ = p(73153);
p.d(
    E,
    {},
    {
        RO: function (t) {
            _.h.dispatch({ type: "CONJURE_PAGES_PIN_SET", pinned: t });
        },
        g7: function (t, E) {
            _.h.dispatch({ type: "CONJURE_PAGES_PROJECT_VIEW_SAVE", projectId: t, view: E });
        },
        jQ: function (t) {
            _.h.dispatch({ type: "CONJURE_PAGES_VISIT", projectId: t });
        },
        mE: function () {
            _.h.dispatch({ type: "CONJURE_PAGES_LEAVE" });
        },
        wd: function (t, E) {
            _.h.dispatch({ type: "CONJURE_PAGES_SCROLL_SAVE", key: t, scrollTop: E });
        },
    },
);
