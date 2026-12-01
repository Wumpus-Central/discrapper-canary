n.d(t, { default: () => T, m: () => x });
var i = n(477900),
    s = n(582128),
    a = n(156150),
    r = n(935462),
    o = n(717421),
    u = n(430690),
    l = n(534514),
    c = n(834730),
    d = n(821609),
    m = n(939249),
    p = n(320448),
    f = n(192308),
    C = n(964486),
    E = n(235986),
    y = n(129230),
    g = n(122760),
    h = n(61387),
    A = n(590202),
    S = n(652215),
    I = n(792996),
    v = n(299592);
let _ = "/assets/1929535a8397f7f0.png";
function T(e) {
    let { questId: t, survey: n, transitionState: m, onClose: p, onSubmit: f } = e,
        g = (0, h.C5)(t),
        [A, T] = s.useState(0),
        [x, N] = (0, o.z)(() => ({ from: { width: "0%" }, config: { duration: 2500 } }));
    function q(e) {
        (f(),
            T(1),
            null != g &&
                y.default.track(S.HAw.QUEST_SURVEY_SUBMITTED, { ...w(g, n), choice: e.text, choice_id: e.key }));
    }
    return (
        (0, C.Ay)(() => {
            null != g && y.default.track(S.HAw.QUEST_SURVEY_DISPLAYED, w(g, n));
        }),
        null == g && p(),
        (0, i.jsx)(r.EO, {
            "data-migration-pending": !0,
            transitionState: m,
            size: r.rI.DYNAMIC,
            className: v.CR,
            parentComponent: "QuestSurveyModal",
            children: (0, i.jsxs)(u.t, {
                activeSlide: A,
                width: 467,
                onSlideReady: async function (e) {
                    1 === e && (await N({ width: "100%" }), p());
                },
                children: [
                    (0, i.jsxs)(u.q, {
                        id: 0,
                        children: [
                            (0, i.jsxs)(r.rQ, {
                                "data-migration-pending": !0,
                                direction: E.A.Direction.VERTICAL,
                                separator: !1,
                                className: v.Hc,
                                children: [
                                    (0, i.jsx)(r.s_, { "data-migration-pending": !0, className: v.PV, onClick: p }),
                                    (0, i.jsx)("img", { src: _, alt: "", className: v.LY }),
                                    (0, i.jsx)(l.D, { variant: "heading-lg/semibold", children: n.title }),
                                    (0, i.jsx)(c.E, {
                                        variant: "body-md/normal",
                                        color: "text-muted",
                                        children: n.subtitle,
                                    }),
                                ],
                            }),
                            (0, i.jsx)(r.$m, {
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
                            (0, i.jsxs)(r.$m, {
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
                            (0, i.jsx)(r.jl, {
                                "data-migration-pending": !0,
                                children: (0, i.jsxs)("div", {
                                    className: v.cG,
                                    children: [
                                        (0, i.jsx)(d.$, {
                                            variant: "primary",
                                            text: I.intl.string(I.t.cpT0Cq),
                                            onClick: p,
                                        }),
                                        (0, i.jsx)(a.animated.div, { className: v.ce, style: x }),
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
            (0, i.jsx)(p.ChevronSmallRightIcon, {}),
        ],
    });
}
function x(e) {
    let t = !1;
    (0, f.mM)(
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
                null != n && y.default.track(S.HAw.QUEST_SURVEY_DISMISSED, { ...w(n, e.survey), submitted: t });
            },
        },
    );
}
function w(e, t) {
    return {
        quest_id: e.id,
        quest_status: (0, A.NI)(e),
        survey_id: t.id,
        survey_title: t.title,
        survey_subtitle: t.subtitle,
        choices: t.choices.map((e) => e.text),
    };
}
