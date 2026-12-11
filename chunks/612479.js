var a = t(477900),
    i = t(582128),
    l = t(503698),
    s = t.n(l),
    r = t(435558),
    d = t.n(r),
    c = t(66455),
    o = t(935462),
    u = t(534514),
    h = t(834730),
    m = t(452027),
    g = t(103557),
    p = t(150934),
    x = t(825484),
    R = t(43990),
    A = t(964486),
    O = t(475743),
    j = t(143133),
    E = t(235986),
    b = t(915089),
    N = t(124480),
    k = t(129230),
    v = t(975571),
    f = t(930932),
    S = t(321563),
    C = t(670455),
    L = t(652215),
    M = t(146587),
    y = t(290782),
    F = t(694413);
t.d(
    n,
    {},
    {
        A: function (e) {
            let {
                    modalType: n,
                    header: t,
                    body: l,
                    problemTitle: r,
                    problems: D,
                    transitionState: P,
                    ratingOptions: T,
                    ratingEmojiKind: _,
                    ratingTextLabels: B,
                    freeformNeededProblems: G = [],
                    otherKey: I,
                    hideDontShowAgainCheckbox: q,
                    startRating: w = null,
                    hideHelpDeskLink: $ = !1,
                    onSubmit: z,
                    onClose: H,
                    impression: K,
                    freeformDescription: U,
                } = e,
                V = (0, O.Ay)(D),
                [Z, Q] = i.useState(!1),
                [X, J] = i.useState(w),
                [W, Y] = i.useState(null),
                [ee, en] = i.useState(d().shuffle(D)),
                [et, ea] = i.useState(""),
                ei = (0, b.GV)(),
                el = (0, c.A)(X),
                es = (0, c.A)(Z),
                er = (0, c.A)(W),
                ed = (0, c.A)(z),
                ec = (0, c.A)(et),
                eo = null;
            return (
                null == X
                    ? (eo = "RATING")
                    : X !== C.P0.GOOD && null == W
                      ? (eo = "PROBLEM")
                      : null != W && G.includes(W.value) && (eo = "FREEFORM"),
                i.useEffect(() => {
                    d().isEqual(V, D) || en((0, f.ed)(D, I));
                }, [D, V, I]),
                (0, A.Ay)(
                    () => (
                        k.default.track(L.HAw.OPEN_MODAL, { type: n, source: "Feedback Modal" }),
                        () => {
                            ed.current({
                                rating: el.current,
                                problem: er.current,
                                dontShowAgain: es.current,
                                feedback: ec.current,
                            });
                        }
                    ),
                ),
                (0, a.jsxs)(o.EO, {
                    "data-migration-pending": !0,
                    impression: K,
                    transitionState: P,
                    className: F.CR,
                    "aria-labelledby": ei,
                    parentComponent: "FeedbackModal",
                    children: [
                        (0, a.jsxs)(o.rQ, {
                            "data-migration-pending": !0,
                            separator: !1,
                            className: F.N1,
                            children: [
                                (0, a.jsx)(u.D, { id: ei, variant: "heading-xl/semibold", color: "none", children: t }),
                                (0, a.jsx)(h.E, {
                                    variant: "body-md/normal",
                                    color: "none",
                                    className: F.sB,
                                    children: l,
                                }),
                            ],
                        }),
                        ("RATING" === eo || ("PROBLEM" === eo && null == B)) &&
                            (0, a.jsx)("div", {
                                className: s()(F.OS, F.Ko),
                                children: (0, a.jsx)(S.A, {
                                    ratingOptions: T,
                                    emojiKind: _,
                                    textLabels: B,
                                    selectedRating: X,
                                    onChangeRating: function (e) {
                                        (J(e), e === C.P0.GOOD && H());
                                    },
                                }),
                            }),
                        "PROBLEM" === eo &&
                            (0, a.jsx)(o.$m, {
                                "data-migration-pending": !0,
                                className: s()({ [F._3]: null == B }),
                                children: (0, a.jsx)(m.D, {
                                    label: r,
                                    children: (0, a.jsx)(N.A, {
                                        options: ee,
                                        onClick: function (e) {
                                            (Y(e), G.includes(e.value) || H());
                                        },
                                        hideCaret: (e) => {
                                            let { value: n } = e;
                                            return !G.includes(n);
                                        },
                                    }),
                                }),
                            }),
                        "FREEFORM" === eo &&
                            (0, a.jsx)(o.$m, {
                                "data-migration-pending": !0,
                                className: F.__invalid_content,
                                children: (0, a.jsx)(g.f, {
                                    label: U?.(W) ?? M.intl.string(M.t.h95hcn),
                                    helperText: $
                                        ? void 0
                                        : M.intl.format(M.t.ybi2tD, { helpdeskURL: v.A.getSubmitRequestURL() }),
                                    value: et,
                                    maxLength: 1024,
                                    onChange: ea,
                                }),
                            }),
                        "RATING" === eo &&
                            !q &&
                            (0, a.jsx)(o.jl, {
                                "data-migration-pending": !0,
                                className: F.qr,
                                direction: E.A.Direction.HORIZONTAL,
                                children: (0, a.jsx)(p.S, {
                                    checked: Z,
                                    onChange: () => Q(!Z),
                                    label: M.intl.string((0, j.dU)(M.t["5E9SB9"], y.default["2gSvVx"])),
                                    labelType: "secondary",
                                }),
                            }),
                        ("FREEFORM" === eo || ("PROBLEM" === eo && null != B)) &&
                            (0, a.jsx)(o.jl, {
                                "data-migration-pending": !0,
                                className: F.qr,
                                direction: E.A.Direction.HORIZONTAL,
                                children: (0, a.jsxs)(x.e, {
                                    direction: "horizontal-reverse",
                                    children: [
                                        (0, a.jsx)(R.$, {
                                            variant: "secondary",
                                            size: "sm",
                                            text: M.intl.string(M.t["13/7kX"]),
                                            onClick: () => {
                                                "FREEFORM" === eo ? (Y(null), ea("")) : J(null);
                                            },
                                        }),
                                        (0, a.jsx)(R.$, {
                                            variant: "primary",
                                            size: "sm",
                                            text: M.intl.string(M.t.geKm7t),
                                            onClick: H,
                                        }),
                                    ],
                                }),
                            }),
                    ],
                })
            );
        },
    },
);
