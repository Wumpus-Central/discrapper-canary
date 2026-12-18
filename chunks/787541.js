var n = i(620632),
    s = i(73153),
    o = i(652215);
i.d(
    e,
    {},
    {
        WU: function (t, e) {
            s.h.dispatch({ type: "TUTORIAL_INDICATOR_SHOW", tutorialId: t, renderData: e });
        },
        X8: function (t) {
            (s.h.dispatch({ type: "TUTORIAL_INDICATOR_DISMISS", tutorialId: t }),
                n.Bo.put({ url: o.Rsh.TUTORIAL_INDICATOR(t), oldFormErrors: !0, rejectWithError: !0 }));
        },
        jD: function (t) {
            s.h.dispatch({ type: "TUTORIAL_INDICATOR_HIDE", tutorialId: t });
        },
        n7: function () {
            (s.h.dispatch({ type: "TUTORIAL_INDICATOR_SUPPRESS_ALL" }),
                n.Bo.post({ url: o.Rsh.TUTORIAL_INDICATORS_SUPPRESS, oldFormErrors: !0, rejectWithError: !0 }));
        },
    },
);
