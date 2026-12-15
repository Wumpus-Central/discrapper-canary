n.d(t, { default: () => T, m: () => w });
var i = n(477900),
    s = n(582128),
    r = n(156150),
    a = n(935462),
    o = n(717421),
    u = n(430690),
    l = n(534514),
    c = n(834730),
    d = n(43990),
    m = n(939249),
    f = n(320448),
    p = n(192308),
    E = n(964486),
    C = n(235986),
    y = n(129230),
    g = n(122760),
    h = n(859799),
    A = n(590202),
    S = n(652215),
    I = n(146587),
    v = n(299592);
let _ = "/assets/1929535a8397f7f0.png";
function T(e) {
    let { questId: t, survey: n, transitionState: m, onClose: f, onSubmit: p } = e,
        g = (0, h.C5)(t),
        [A, T] = s.useState(0),
        [w, N] = (0, o.z)(() => ({ from: { width: "0%" }, config: { duration: 2500 } }));
    function q(e) {
        (p(),
            T(1),
            null != g &&
                y.default.track(S.HAw.QUEST_SURVEY_SUBMITTED, { ...x(g, n), choice: e.text, choice_id: e.key }));
    }
    return (
        (0, E.Ay)(() => {
            null != g && y.default.track(S.HAw.QUEST_SURVEY_DISPLAYED, x(g, n));
        }),
        s.useEffect(() => {
            null == g && f();
        }, [g, f]),
        (0, i.jsx)(a.EO, {
            "data-migration-pending": !0,
            transitionState: m,
            size: a.rI.DYNAMIC,
            className: v.CR,
            parentComponent: "QuestSurveyModal",
            children: (0, i.jsxs)(u.t, {
                activeSlide: A,
                width: 467,
                onSlideReady: async function (e) {
                    1 === e && (await N({ width: "100%" }), f());
                },
                children: [
                    (0, i.jsxs)(u.q, {
                        id: 0,
                        children: [
                            (0, i.jsxs)(a.rQ, {
                                "data-migration-pending": !0,
                                direction: C.A.Direction.VERTICAL,
                                separator: !1,
                                className: v.Hc,
                                children: [
                                    (0, i.jsx)(a.s_, { "data-migration-pending": !0, className: v.PV, onClick: f }),
                                    (0, i.jsx)("img", { src: _, alt: "", className: v.LY }),
                                    (0, i.jsx)(l.D, { variant: "heading-lg/semibold", children: n.title }),
                                    (0, i.jsx)(c.E, {
                                        variant: "body-md/normal",
                                        color: "text-muted",
                                        children: n.subtitle,
                                    }),
                                ],
                            }),
                            (0, i.jsx)(a.$m, {
                                "data-migration-pending": !0,
                                scrollbarGutter: !1,
                                className: v.jE,
                                children: n.choices.map((e) => (0, i.jsx)(b, { choice: e, onClick: q }, e.key)),
                            }),
                        ],
                    }),
                    (0, i.jsxs)(u.q, {
                        id: 1,
                        children: [
                            (0, i.jsxs)(a.$m, {
                                "data-migration-pending": !0,
                                className: v.wD,
                                children: [
                                    (0, i.jsx)("img", { src: _, alt: "", className: v.LY }),
                                    (0, i.jsx)(l.D, {
                                        variant: "heading-lg/semibold",
                                        children: I.intl.string(I.t.KTjjrG),
                                    }),
                                    (0, i.jsx)(c.E, {
                                        variant: "body-md/normal",
                                        color: "text-muted",
                                        children: I.intl.string(I.t.AvbrEM),
                                    }),
                                ],
                            }),
                            (0, i.jsx)(a.jl, {
                                "data-migration-pending": !0,
                                children: (0, i.jsxs)("div", {
                                    className: v.cG,
                                    children: [
                                        (0, i.jsx)(d.$, {
                                            variant: "primary",
                                            text: I.intl.string(I.t.cpT0Cq),
                                            onClick: f,
                                        }),
                                        (0, i.jsx)(r.animated.div, { className: v.ce, style: w }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                ],
            }),
        })
    );
}
function b(e) {
    let { choice: t, onClick: n } = e;
    return (0, i.jsxs)(m.D, {
        className: v.z5,
        onClick: () => n(t),
        children: [
            (0, i.jsx)(c.E, { variant: "body-sm/semibold", children: t.text }),
            (0, i.jsx)(f.ChevronSmallRightIcon, {}),
        ],
    });
}
function w(e) {
    let t = !1;
    (0, p.mM)(
        async () => {
            let { default: s } = await Promise.resolve().then(n.bind(n, 798899));
            return (n) =>
                (0, i.jsx)(s, {
                    ...n,
                    ...e,
                    onSubmit: () => {
                        t = !0;
                    },
                });
        },
        {
            onCloseCallback: () => {
                let n = g.A.getQuest(e.questId);
                null != n && y.default.track(S.HAw.QUEST_SURVEY_DISMISSED, { ...x(n, e.survey), submitted: t });
            },
        },
    );
}
function x(e, t) {
    return {
        quest_id: e.id,
        quest_status: (0, A.NI)(e),
        survey_id: t.id,
        survey_title: t.title,
        survey_subtitle: t.subtitle,
        choices: t.choices.map((e) => e.text),
    };
}
