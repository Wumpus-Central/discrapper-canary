var a = s(477900),
    n = s(582128),
    i = s(935462),
    l = s(192308),
    r = s(331322),
    c = s(123292),
    o = s(43990),
    d = s(534514),
    u = s(834730),
    m = s(95477),
    g = s(143129),
    x = s(778858),
    h = s(356343),
    f = s(235986),
    p = s(915089),
    j = s(287809),
    b = s(695184),
    v = s(943457),
    y = s(652215),
    A = s(339984),
    N = s(146587),
    k = s(753240);
function C(e) {
    let {
            guildTemplate: t,
            onClose: C,
            onBack: E,
            onHubGuildInfoSet: _,
            onGuildCreated: D,
            isSlideReady: S,
            hasFooter: G = !0,
            isCommunity: L = !1,
        } = e,
        [w, U] = n.useState(b.A.getGuildNameSuggestion()),
        [I, R] = n.useState(null),
        [T, F] = n.useState(!1),
        [Q, V] = n.useState(null),
        q = !!j.default.getCurrentUser()?.isStaff(),
        [B, H] = n.useState(q),
        W = (0, p.GV)(),
        X = n.useRef(null);
    n.useEffect(() => {
        S && X.current?.focus();
    }, [S]);
    let z = n.useCallback((e, t) => {
            (0, l.mM)(async () => {
                let { default: n } = await Promise.all([
                    s.e(506933),
                    s.e(196063),
                    s.e(392028),
                    s.e(124054),
                    s.e(831854),
                    s.e(655327),
                    s.e(67702),
                    s.e(307318),
                    s.e(1214),
                    s.e(424199),
                    s.e(454048),
                    s.e(257709),
                    s.e(863232),
                    s.e(300699),
                    s.e(543039),
                    s.e(901555),
                    s.e(110116),
                    s.e(827708),
                    s.e(266900),
                    s.e(948804),
                    s.e(314243),
                    s.e(588940),
                    s.e(417286),
                    s.e(116670),
                    s.e(721690),
                    s.e(832817),
                    s.e(893928),
                    s.e(480156),
                    s.e(165595),
                    s.e(416143),
                    s.e(844695),
                    s.e(594692),
                    s.e(161275),
                    s.e(761253),
                    s.e(988077),
                    s.e(232551),
                    s.e(561216),
                    s.e(692835),
                    s.e(829177),
                    s.e(858164),
                    s.e(106943),
                    s.e(11237),
                    s.e(526595),
                    s.e(977547),
                    s.e(422891),
                    s.e(894747),
                    s.e(790244),
                    s.e(444376),
                    s.e(924862),
                    s.e(507406),
                    s.e(50342),
                    s.e(660953),
                    s.e(836681),
                    s.e(779149),
                    s.e(455524),
                    s.e(90017),
                    s.e(324633),
                    s.e(574571),
                    s.e(777124),
                ]).then(s.bind(s, 142630));
                return (s) =>
                    (0, a.jsx)(n, {
                        uploadType: A.HL.GUILD_ICON,
                        imageUri: e,
                        file: t,
                        onCrop: (e) => {
                            let { imageUri: t } = e;
                            return R(t);
                        },
                        ...s,
                    });
            });
        }, []),
        M = n.useCallback(
            async (e) => {
                if ((e.preventDefault(), null != t)) {
                    (F(!0), V(null));
                    try {
                        if (null != _) _(w, I);
                        else {
                            let e = await v.A.createGuildFromTemplate(w, I, t, L, B);
                            (x.A.transitionToGuildSync(e.id), D?.(e.id));
                        }
                    } catch (e) {
                        V(e);
                    }
                    F(!1);
                }
            },
            [t, _, w, I, L, B, D],
        ),
        O = (0, a.jsxs)(r.B, {
            fullWidth: !0,
            align: "center",
            justify: "space-between",
            direction: "horizontal",
            children: [
                (0, a.jsx)(c.Q, { size: "sm", variant: "secondary", text: N.intl.string(N.t["13/7kX"]), onClick: E }),
                (0, a.jsx)(o.$, {
                    variant: "primary",
                    text: null != _ ? N.intl.string(N.t.PDTjLN) : N.intl.string(N.t.CumH4u),
                    onClick: M,
                    disabled: 0 === w.length,
                    loading: T,
                }),
            ],
        });
    return {
        content: (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsxs)(i.rQ, {
                    "data-migration-pending": !0,
                    direction: f.A.Direction.VERTICAL,
                    className: k.wx,
                    separator: !1,
                    children: [
                        (0, a.jsx)(d.D, {
                            className: k.DD,
                            variant: "heading-xl/semibold",
                            children: N.intl.string(N.t["2H6Nij"]),
                        }),
                        (0, a.jsx)(u.E, {
                            className: k.VA,
                            color: "text-default",
                            variant: "body-md/normal",
                            children: N.intl.string(N.t.AAfVqR),
                        }),
                        null != C && (0, a.jsx)(i.s_, { "data-migration-pending": !0, className: k.b, onClick: C }),
                    ],
                }),
                (0, a.jsxs)(i.$m, {
                    "data-migration-pending": !0,
                    className: k.iW,
                    children: [
                        (0, a.jsx)("div", { className: k.T3, children: (0, a.jsx)(h.A, { icon: I, onChange: z }) }),
                        (0, a.jsx)("form", {
                            onSubmit: M,
                            children: (0, a.jsxs)(r.B, {
                                gap: 16,
                                children: [
                                    (0, a.jsx)(m.k, {
                                        label: N.intl.string(N.t.dBih7e),
                                        required: !0,
                                        error: Q?.getFirstFieldErrorMessage("name"),
                                        value: w,
                                        maxLength: 100,
                                        onChange: U,
                                        inputRef: X,
                                        id: W,
                                    }),
                                    q &&
                                        (0, a.jsx)(g.d, {
                                            label: "Staff Only",
                                            description: N.intl.string(N.t.edQ5va),
                                            checked: B,
                                            onChange: (e) => H(e),
                                        }),
                                    (0, a.jsx)(u.E, {
                                        className: k.I4,
                                        variant: "body-xs/normal",
                                        color: "text-muted",
                                        children: N.intl.format(N.t["2bprXx"], { guidelinesURL: y.X7G.GUIDELINES }),
                                    }),
                                ],
                            }),
                        }),
                        null == Q || Q.hasFieldErrors()
                            ? null
                            : (0, a.jsx)(u.E, {
                                  variant: "body-xs/normal",
                                  color: "text-feedback-critical",
                                  children: Q.message,
                              }),
                    ],
                }),
                G && (0, a.jsx)(i.jl, { "data-migration-pending": !0, children: O }),
            ],
        }),
        footer: O,
    };
}
s.d(
    t,
    {},
    {
        A: function (e) {
            let { content: t } = C(e);
            return t;
        },
        D: C,
    },
);
