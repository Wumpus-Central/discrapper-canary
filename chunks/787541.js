var s = i(620632),
    o = i(73153),
    n = i(652215);
i.d(
    e,
    {},
    {
        WU: function (t, e) {
            o.h.dispatch({ type: "TUTORIAL_INDICATOR_SHOW", tutorialId: t, renderData: e });
        },
        X8: function (t) {
            (o.h.dispatch({ type: "TUTORIAL_INDICATOR_DISMISS", tutorialId: t }),
                s.Bo.put({ url: n.Rsh.TUTORIAL_INDICATOR(t), oldFormErrors: !0, rejectWithError: !0 }));
        },
        jD: function (t) {
            o.h.dispatch({ type: "TUTORIAL_INDICATOR_HIDE", tutorialId: t });
        },
        n7: function () {
            (o.h.dispatch({ type: "TUTORIAL_INDICATOR_SUPPRESS_ALL" }),
                s.Bo.post({ url: n.Rsh.TUTORIAL_INDICATORS_SUPPRESS, oldFormErrors: !0, rejectWithError: !0 }));
        },
    },
);
