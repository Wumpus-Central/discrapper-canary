l.d(t, { default: () => q });
var n = l(477900),
    r = l(582128),
    i = l(613412),
    a = l(404938),
    s = l(331322),
    o = l(404778),
    c = l(673705),
    u = l(664947),
    d = l(674008),
    m = l(674725),
    h = l(575359),
    g = l(192308),
    x = l(673383),
    f = l(834730),
    p = l(534514),
    j = l(682163),
    b = l(792996),
    N = l(393612);
function y(e) {
    let { linkedGuild: t } = e,
        { id: l, name: i, icon: a, presenceCount: o, memberCount: c } = t,
        u = r.useMemo(() => ({ id: l, name: i, icon: a, features: [] }), [l, i, a]);
    return (0, n.jsx)("div", {
        className: N.Nr,
        children: (0, n.jsxs)(s.B, {
            direction: "horizontal",
            align: "center",
            gap: 16,
            children: [
                (0, n.jsx)(j.Ay, { guild: u, size: j.Ay.Sizes.LARGER, className: N.Kk, "aria-hidden": !0 }),
                (0, n.jsxs)(s.B, {
                    gap: 4,
                    className: N.pq,
                    children: [
                        (0, n.jsx)(f.E, {
                            variant: "body-md/semibold",
                            color: "text-strong",
                            lineClamp: 1,
                            children: i,
                        }),
                        (0, n.jsxs)(s.B, {
                            direction: "horizontal",
                            align: "center",
                            gap: 16,
                            wrap: !0,
                            children: [
                                null != o
                                    ? (0, n.jsxs)(s.B, {
                                          direction: "horizontal",
                                          align: "center",
                                          gap: 6,
                                          fullWidth: !1,
                                          children: [
                                              (0, n.jsx)("span", { className: N.RS }),
                                              (0, n.jsx)(f.E, {
                                                  variant: "body-md/medium",
                                                  color: "text-muted",
                                                  children: b.intl.formatToPlainString(b.t["LC+S+m"], {
                                                      membersOnline: o,
                                                  }),
                                              }),
                                          ],
                                      })
                                    : null,
                                null != c
                                    ? (0, n.jsxs)(s.B, {
                                          direction: "horizontal",
                                          align: "center",
                                          gap: 6,
                                          fullWidth: !1,
                                          children: [
                                              (0, n.jsx)("span", { className: N.Ps }),
                                              (0, n.jsx)(f.E, {
                                                  variant: "body-md/medium",
                                                  color: "text-muted",
                                                  children: b.intl.formatToPlainString(b.t.zRl6XR, { count: c }),
                                              }),
                                          ],
                                      })
                                    : null,
                            ],
                        }),
                    ],
                }),
            ],
        }),
    });
}
var S = l(503698),
    v = l.n(S),
    I = l(333007),
    T = l(559106),
    E = l(516521),
    C = l(939249),
    P = l(958583),
    B = l(909639),
    z = l(652180),
    M = l(561193);
let L = { top: -4, right: 4, bottom: -4, left: 20 };
function k(e) {
    let { displayNoun: t } = e,
        l = r.useRef(null),
        i = r.useRef([]),
        a = r.useRef(null),
        o = r.useRef(null),
        c = r.useRef(void 0),
        [u, d] = r.useState(0),
        [m, h] = r.useState("idle"),
        [g, x] = r.useState(!1),
        [p, j] = r.useState(!1),
        N = r.useCallback(() => {
            let e = l.current?.getScrollerNode();
            null != e && (x(e.scrollLeft > 1), j(e.scrollLeft + e.clientWidth < e.scrollWidth - 1));
        }, []);
    function y(e, t) {
        let l = i.current[0],
            n = i.current[t];
        return null == l || null == n ? null : Math.min(n.offsetLeft - l.offsetLeft, e.scrollWidth - e.clientWidth);
    }
    function S(e) {
        let t = 0,
            l = 1 / 0;
        return (
            B.G.forEach((n, r) => {
                let i = y(e, r);
                if (null == i) return;
                let a = Math.abs(i - e.scrollLeft);
                a <= l && ((t = r), (l = a));
            }),
            t
        );
    }
    function k() {
        (window.clearTimeout(c.current), (o.current = null), h("idle"));
    }
    return (
        r.useLayoutEffect(() => {
            let e = l.current?.getScrollerNode();
            if (null == e) return;
            let t = new ResizeObserver(N);
            return (t.observe(e), () => t.disconnect());
        }, [N]),
        r.useEffect(() => () => window.clearTimeout(c.current), []),
        (0, n.jsxs)(s.B, {
            gap: 16,
            children: [
                (0, n.jsx)(T.vN, {
                    offset: L,
                    children: (0, n.jsx)(E.zC, {
                        ref: l,
                        orientation: "horizontal",
                        className: v()(M.XG, {
                            [M.cB]: "dragging" === m,
                            [M.Ni]: "settling" === m,
                            [M.e$]: g,
                            [M.Rh]: p,
                        }),
                        role: "region",
                        "aria-label": b.intl.string(z.default.Tt5YbA),
                        tabIndex: 0,
                        onScroll: function () {
                            let e = l.current?.getScrollerNode();
                            null != e &&
                                (N(), d(S(e)), null != o.current && 1 > Math.abs(e.scrollLeft - o.current) && k());
                        },
                        onPointerDown: function (e) {
                            let t = l.current?.getScrollerNode();
                            "mouse" === e.pointerType &&
                                0 === e.button &&
                                null != t &&
                                (e.currentTarget.setPointerCapture(e.pointerId),
                                (a.current = {
                                    pointerId: e.pointerId,
                                    startX: e.clientX,
                                    startScrollLeft: t.scrollLeft,
                                    startIndex: S(t),
                                }),
                                k(),
                                h("dragging"));
                        },
                        onPointerMove: function (e) {
                            let t = a.current,
                                n = l.current?.getScrollerNode();
                            t?.pointerId === e.pointerId &&
                                null != n &&
                                (n.scrollLeft = t.startScrollLeft - (e.clientX - t.startX));
                        },
                        onLostPointerCapture: function (e) {
                            let t = a.current,
                                n = l.current?.getScrollerNode();
                            if (t?.pointerId !== e.pointerId || null == n) return;
                            a.current = null;
                            let r = S(n),
                                i = n.scrollLeft - t.startScrollLeft;
                            r === t.startIndex &&
                                Math.abs(i) > 40 &&
                                (r = Math.min(Math.max(r + Math.sign(i), 0), B.G.length - 1));
                            let s = y(n, r);
                            null == s || 1 > Math.abs(n.scrollLeft - s)
                                ? h("idle")
                                : ((0, I.flushSync)(() => h("settling")),
                                  (o.current = s),
                                  (c.current = window.setTimeout(k, 1e3)),
                                  n.scrollTo({ left: s }));
                        },
                        onDragStart: (e) => e.preventDefault(),
                        children: (0, n.jsx)("ul", {
                            className: M.kR,
                            children: B.G.map((e, l) => {
                                let { key: r, message: a } = e,
                                    s = P.F[r];
                                return (0, n.jsxs)(
                                    "li",
                                    {
                                        ref: (e) => {
                                            i.current[l] = e;
                                        },
                                        className: M.Nr,
                                        children: [
                                            (0, n.jsx)(s, { alt: "", ariaHidden: !0, width: "100%" }),
                                            (0, n.jsx)(f.E, {
                                                variant: "body-sm/medium",
                                                color: "text-subtle",
                                                children: b.intl.formatToPlainString(a, { displayNoun: t ?? "other" }),
                                            }),
                                        ],
                                    },
                                    r,
                                );
                            }),
                        }),
                    }),
                }),
                (0, n.jsx)("div", {
                    className: M.r$,
                    children: B.G.map((e, t) => {
                        let { key: r } = e;
                        return (0, n.jsx)(
                            C.D,
                            {
                                className: v()(M.Om, { [M.o]: t === u }),
                                "aria-label": b.intl.formatToPlainString(b.t["2SXOrM"], { pageNumber: t + 1 }),
                                "aria-current": t === u || void 0,
                                onClick: () =>
                                    (function (e) {
                                        let t = l.current?.getScrollerNode();
                                        if (null == t) return;
                                        let n = y(t, e);
                                        null != n && t.scrollTo({ left: n });
                                    })(t),
                            },
                            r,
                        );
                    }),
                }),
            ],
        })
    );
}
var A = l(291848),
    w = l(785952);
function W(e) {
    let { invite: t, hideBenefitsHeading: l = !1 } = e;
    return (0, n.jsxs)(s.B, {
        gap: 32,
        children: [
            (0, n.jsxs)(s.B, {
                gap: 24,
                align: "center",
                children: [
                    (0, n.jsx)(f.E, {
                        variant: "body-md/normal",
                        color: "text-subtle",
                        className: w.G,
                        children: b.intl.formatToPlainString(A.default.WmxMAI, {
                            displayNoun: t.displayNoun ?? "other",
                        }),
                    }),
                    (0, n.jsx)(y, { linkedGuild: t.linkedGuild }),
                ],
            }),
            (0, n.jsxs)(s.B, {
                gap: 16,
                children: [
                    !l &&
                        (0, n.jsx)(p.D, {
                            variant: "heading-md/semibold",
                            color: "text-strong",
                            children: b.intl.string(z.default.Tt5YbA),
                        }),
                    (0, n.jsx)(k, { displayNoun: t.displayNoun }),
                ],
            }),
        ],
    });
}
var R = l(646514),
    D = l(177953),
    G = l(189367),
    _ = l(695366),
    U = l(289873),
    X = l(892672),
    O = l(532049);
function V(e) {
    let { id: t, text: l } = e;
    return (0, n.jsxs)(s.B, {
        direction: "horizontal",
        align: "center",
        gap: 4,
        children: [
            (0, n.jsx)(_.CircleErrorIcon, { size: "xs", color: R.A.colors.ICON_MUTED, "aria-hidden": !0 }),
            (0, n.jsx)(f.E, { id: t, tag: "span", variant: "body-sm/medium", color: "text-muted", children: l }),
        ],
    });
}
let K = r.memo(function (e) {
    let { character: t, displayNoun: l } = e,
        i = r.useId(),
        a = r.useId(),
        o = r.useRef(null),
        c = !t.eligible,
        u = c ? b.intl.formatToPlainString(A.default.VNY3C1, { displayNoun: l ?? "other" }) : null;
    return (0, n.jsx)(G.A1, {
        value: t.id,
        isDisabled: c,
        "aria-labelledby": i,
        "aria-describedby": null != u ? a : void 0,
        children: (0, n.jsx)(T.vN, {
            focusTarget: o,
            ringTarget: o,
            within: !0,
            children: (0, n.jsxs)(G.a, {
                ref: o,
                className: O.Nr,
                children: [
                    (0, n.jsx)(X.A, { iconUrl: t.iconUrl, size: 48, fallback: "character", dimmed: c }),
                    (0, n.jsxs)(s.B, {
                        gap: 4,
                        className: O.WD,
                        children: [
                            (0, n.jsx)(f.E, {
                                id: i,
                                tag: "span",
                                variant: "body-md/semibold",
                                color: c ? "text-muted" : "text-strong",
                                children: t.name,
                            }),
                            null != u ? (0, n.jsx)(V, { id: a, text: u }) : null,
                        ],
                    }),
                ],
            }),
        }),
    });
});
function H(e) {
    let { characters: t, selectedCharacterId: l, onSelect: i, displayNoun: a } = e,
        o = r.useId(),
        c = r.useMemo(() => (null != t ? [...t].sort((e, t) => Number(t.eligible) - Number(e.eligible)) : null), [t]);
    if (null == c) return (0, n.jsx)(U.y, {});
    let u = c.some((e) => !e.eligible);
    return (0, n.jsxs)(s.B, {
        gap: 12,
        children: [
            (0, n.jsx)(f.E, {
                id: o,
                variant: "body-md/medium",
                color: "text-subtle",
                className: O.DD,
                children: b.intl.formatToPlainString(A.default["Xm+emB"], { displayNoun: a ?? "other" }),
            }),
            (0, n.jsx)(G.z6, {
                "aria-labelledby": o,
                value: l,
                onChange: i,
                className: O.kR,
                children: c.map((e) => (0, n.jsx)(K, { character: e, displayNoun: a }, e.id)),
            }),
            u
                ? (0, n.jsx)(f.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: b.intl.formatToPlainString(A.default.ybJIQJ, { displayNoun: a ?? "other" }),
                  })
                : null,
        ],
    });
}
var Y = l(171153);
function J(e) {
    let { invite: t, isMultiCharacter: l, characters: r, selectedCharacterId: i, onSelectCharacter: a } = e,
        { displayNoun: o, organization: c, application: u } = t,
        { memberCount: d, maxMembers: m } = c;
    return (0, n.jsxs)(s.B, {
        gap: 32,
        children: [
            (0, n.jsxs)(s.B, {
                gap: 16,
                align: "center",
                children: [
                    (0, n.jsx)(X.A, { iconUrl: c.iconUrl, size: 64, fallback: "guild" }),
                    (0, n.jsxs)(s.B, {
                        gap: 8,
                        align: "center",
                        children: [
                            (0, n.jsx)(p.D, {
                                variant: "heading-xl/semibold",
                                color: "text-subtle",
                                className: Y.G,
                                children: b.intl.format(A.default.gptW7Y, {
                                    displayNoun: o ?? "other",
                                    orgName: c.name,
                                    gameName: u.name,
                                    orgNameHook: (e, t) =>
                                        (0, n.jsx)(
                                            f.E,
                                            {
                                                tag: "span",
                                                variant: "heading-xl/semibold",
                                                color: "text-strong",
                                                children: e,
                                            },
                                            t,
                                        ),
                                }),
                            }),
                            null != d && null != m
                                ? (0, n.jsxs)(s.B, {
                                      direction: "horizontal",
                                      align: "center",
                                      gap: 4,
                                      fullWidth: !1,
                                      children: [
                                          (0, n.jsx)(D.GroupIcon, { size: "xs", color: R.A.colors.ICON_MUTED }),
                                          (0, n.jsx)(f.E, {
                                              variant: "body-md/medium",
                                              color: "text-subtle",
                                              children: b.intl.formatToPlainString(A.default.VuENGl, {
                                                  count: d,
                                                  max: m,
                                              }),
                                          }),
                                      ],
                                  })
                                : null,
                        ],
                    }),
                ],
            }),
            l ? (0, n.jsx)(H, { characters: r, selectedCharacterId: i, onSelect: a, displayNoun: o }) : null,
        ],
    });
}
let $ = ["VIEW", "ACCEPT"];
function q(e) {
    let { code: t, ...f } = e,
        p = (0, m.A)(t),
        [j, N] = r.useState("VIEW"),
        y = p?.characterMode === x.Wy.MULTI,
        { data: S } = (0, d.P)(y ? t : null),
        [v, I] = r.useState(null),
        T = S?.find((e) => e.id === v) ?? null,
        [E, C] = r.useState(!1),
        [P, B] = r.useState(!1);
    if (
        ((0, h.A)({ invite: p, step: y && "VIEW" === j ? x.HU.VIEW : x.HU.ACCEPT, type: i.ImpressionTypes.MODAL }),
        null == p)
    )
        return null;
    async function z(e) {
        C(!0);
        try {
            var r;
            let {
                game_organization_join_status: i,
                game_organization_join_failure_reason: a,
                guild_join_status: s,
            } = await u.A.acceptGameOrganizationInvite(t, e?.id);
            ((r = { joinStatus: i, failureReason: a, guildJoinStatus: s, character: e }),
                (0, g.mM)(
                    async () => {
                        let { default: e } = await Promise.all([l.e(525189), l.e(490279)]).then(l.bind(l, 253914));
                        return (l) => (0, n.jsx)(e, { code: t, result: r, ...l });
                    },
                    { modalKey: x.Vi },
                ));
        } catch (e) {
            throw (C(!1), e);
        }
        return !0;
    }
    let M = b.intl.formatToPlainString(A.default["jKi+kc"], { displayNoun: p.displayNoun ?? "other" }),
        L = b.intl.string(A.default.BaZ6nt),
        k = (0, n.jsx)(J, {
            invite: p,
            isMultiCharacter: y,
            characters: S,
            selectedCharacterId: v,
            onSelectCharacter: I,
        });
    if (!y)
        return (0, n.jsx)(a.a, {
            ...f,
            title: M,
            dismissable: !E,
            notice: P ? { message: b.intl.string(b.t["rTU7/z"]), type: "critical", role: "alert" } : void 0,
            actions: [
                {
                    text: L,
                    variant: "primary",
                    loading: E,
                    onClick: async function () {
                        B(!1);
                        try {
                            (await z(null), f.onClose());
                        } catch {
                            B(!0);
                        }
                    },
                },
            ],
            children: (0, n.jsxs)(s.B, {
                gap: 32,
                children: [k, (0, n.jsx)(o.c, {}), (0, n.jsx)(W, { invite: p, hideBenefitsHeading: !0 })],
            }),
        });
    let w = [
        {
            stepKey: "VIEW",
            modalProps: { title: M },
            body: k,
            nextEnabled: T?.eligible === !0,
            nextButtonProps: { text: b.intl.string(b.t["3PatSz"]) },
        },
        {
            stepKey: "ACCEPT",
            modalProps: { title: M },
            body: (0, n.jsx)(W, { invite: p }),
            nextButtonProps: { text: L },
            onNext: () => z(T),
            backButtonProps: { text: b.intl.string(b.t["13/7kX"]), disabled: E },
        },
    ];
    return (0, n.jsx)(c.t, { ...f, dismissable: !E, steps: w, currentStepKey: j, numberedSteps: $, onStepChange: N });
}
