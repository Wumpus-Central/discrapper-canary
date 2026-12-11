l.d(t, { default: () => F });
var n = l(477900),
    r = l(582128),
    i = l(613412),
    a = l(404938),
    s = l(331322),
    o = l(404778),
    c = l(673705),
    u = l(112614),
    d = l(664947),
    m = l(674008),
    g = l(674725),
    h = l(575359),
    x = l(192308),
    f = l(673383),
    p = l(834730),
    j = l(534514),
    b = l(682163),
    N = l(146587),
    y = l(393612);
function S(e) {
    let { linkedGuild: t } = e,
        { id: l, name: i, icon: a, presenceCount: o, memberCount: c } = t,
        u = r.useMemo(() => ({ id: l, name: i, icon: a, features: [] }), [l, i, a]);
    return (0, n.jsx)("div", {
        className: y.Nr,
        children: (0, n.jsxs)(s.B, {
            direction: "horizontal",
            align: "center",
            gap: 16,
            children: [
                (0, n.jsx)(b.Ay, { guild: u, size: b.Ay.Sizes.LARGER, className: y.Kk, "aria-hidden": !0 }),
                (0, n.jsxs)(s.B, {
                    gap: 4,
                    className: y.pq,
                    children: [
                        (0, n.jsx)(p.E, {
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
                                              (0, n.jsx)("span", { className: y.RS }),
                                              (0, n.jsx)(p.E, {
                                                  variant: "body-md/medium",
                                                  color: "text-muted",
                                                  children: N.intl.formatToPlainString(N.t["LC+S+m"], {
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
                                              (0, n.jsx)("span", { className: y.Ps }),
                                              (0, n.jsx)(p.E, {
                                                  variant: "body-md/medium",
                                                  color: "text-muted",
                                                  children: N.intl.formatToPlainString(N.t.zRl6XR, { count: c }),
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
var v = l(503698),
    I = l.n(v),
    T = l(333007),
    E = l(559106),
    C = l(516521),
    P = l(939249),
    B = l(958583),
    z = l(909639),
    A = l(652180),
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
        [m, g] = r.useState("idle"),
        [h, x] = r.useState(!1),
        [f, j] = r.useState(!1),
        b = r.useCallback(() => {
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
            z.G.forEach((n, r) => {
                let i = y(e, r);
                if (null == i) return;
                let a = Math.abs(i - e.scrollLeft);
                a <= l && ((t = r), (l = a));
            }),
            t
        );
    }
    function v() {
        (window.clearTimeout(c.current), (o.current = null), g("idle"));
    }
    return (
        r.useLayoutEffect(() => {
            let e = l.current?.getScrollerNode();
            if (null == e) return;
            let t = new ResizeObserver(b);
            return (t.observe(e), () => t.disconnect());
        }, [b]),
        r.useEffect(() => () => window.clearTimeout(c.current), []),
        (0, n.jsxs)(s.B, {
            gap: 16,
            children: [
                (0, n.jsx)(E.vN, {
                    offset: L,
                    children: (0, n.jsx)(C.zC, {
                        ref: l,
                        orientation: "horizontal",
                        className: I()(M.XG, {
                            [M.cB]: "dragging" === m,
                            [M.Ni]: "settling" === m,
                            [M.e$]: h,
                            [M.Rh]: f,
                        }),
                        role: "region",
                        "aria-label": N.intl.string(A.default.Tt5YbA),
                        tabIndex: 0,
                        onScroll: function () {
                            let e = l.current?.getScrollerNode();
                            null != e &&
                                (b(), d(S(e)), null != o.current && 1 > Math.abs(e.scrollLeft - o.current) && v());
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
                                v(),
                                g("dragging"));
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
                                (r = Math.min(Math.max(r + Math.sign(i), 0), z.G.length - 1));
                            let s = y(n, r);
                            null == s || 1 > Math.abs(n.scrollLeft - s)
                                ? g("idle")
                                : ((0, T.flushSync)(() => g("settling")),
                                  (o.current = s),
                                  (c.current = window.setTimeout(v, 1e3)),
                                  n.scrollTo({ left: s }));
                        },
                        onDragStart: (e) => e.preventDefault(),
                        children: (0, n.jsx)("ul", {
                            className: M.kR,
                            children: z.G.map((e, l) => {
                                let { key: r, message: a } = e,
                                    s = B.F[r];
                                return (0, n.jsxs)(
                                    "li",
                                    {
                                        ref: (e) => {
                                            i.current[l] = e;
                                        },
                                        className: M.Nr,
                                        children: [
                                            (0, n.jsx)(s, { alt: "", ariaHidden: !0, width: "100%" }),
                                            (0, n.jsx)(p.E, {
                                                variant: "body-sm/medium",
                                                color: "text-subtle",
                                                children: N.intl.formatToPlainString(a, { displayNoun: t }),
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
                    children: z.G.map((e, t) => {
                        let { key: r } = e;
                        return (0, n.jsx)(
                            P.D,
                            {
                                className: I()(M.Om, { [M.o]: t === u }),
                                "aria-label": N.intl.formatToPlainString(N.t["2SXOrM"], { pageNumber: t + 1 }),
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
var w = l(291848),
    W = l(785952);
function R(e) {
    let { invite: t, hideBenefitsHeading: l = !1 } = e,
        r = (0, u.A)(t.application.id);
    return (0, n.jsxs)(s.B, {
        gap: 32,
        children: [
            (0, n.jsxs)(s.B, {
                gap: 24,
                align: "center",
                children: [
                    (0, n.jsx)(p.E, {
                        variant: "body-md/normal",
                        color: "text-subtle",
                        className: W.G,
                        children: N.intl.formatToPlainString(w.default.WmxMAI, { displayNoun: r.displayNoun }),
                    }),
                    (0, n.jsx)(S, { linkedGuild: t.linkedGuild }),
                ],
            }),
            (0, n.jsxs)(s.B, {
                gap: 16,
                children: [
                    !l &&
                        (0, n.jsx)(j.D, {
                            variant: "heading-md/semibold",
                            color: "text-strong",
                            children: N.intl.string(A.default.Tt5YbA),
                        }),
                    (0, n.jsx)(k, { displayNoun: r.displayNoun }),
                ],
            }),
        ],
    });
}
var D = l(646514),
    G = l(177953),
    _ = l(189367),
    U = l(695366),
    X = l(289873),
    O = l(892672),
    V = l(532049);
function K(e) {
    let { id: t, text: l } = e;
    return (0, n.jsxs)(s.B, {
        direction: "horizontal",
        align: "center",
        gap: 4,
        children: [
            (0, n.jsx)(U.CircleErrorIcon, { size: "xs", color: D.A.colors.ICON_MUTED, "aria-hidden": !0 }),
            (0, n.jsx)(p.E, { id: t, tag: "span", variant: "body-sm/medium", color: "text-muted", children: l }),
        ],
    });
}
let H = r.memo(function (e) {
    let { character: t, displayNoun: l } = e,
        i = r.useId(),
        a = r.useId(),
        o = r.useRef(null),
        c = !t.eligible,
        u = c ? N.intl.formatToPlainString(w.default.VNY3C1, { displayNoun: l }) : null;
    return (0, n.jsx)(_.A1, {
        value: t.id,
        isDisabled: c,
        "aria-labelledby": i,
        "aria-describedby": null != u ? a : void 0,
        children: (0, n.jsx)(E.vN, {
            focusTarget: o,
            ringTarget: o,
            within: !0,
            children: (0, n.jsxs)(_.a, {
                ref: o,
                className: V.Nr,
                children: [
                    (0, n.jsx)(O.A, { iconUrl: t.iconUrl, size: 48, fallback: "character", dimmed: c }),
                    (0, n.jsxs)(s.B, {
                        gap: 4,
                        className: V.WD,
                        children: [
                            (0, n.jsx)(p.E, {
                                id: i,
                                tag: "span",
                                variant: "body-md/semibold",
                                color: c ? "text-muted" : "text-strong",
                                children: t.name,
                            }),
                            null != u ? (0, n.jsx)(K, { id: a, text: u }) : null,
                        ],
                    }),
                ],
            }),
        }),
    });
});
function Y(e) {
    let { characters: t, selectedCharacterId: l, onSelect: i, displayNoun: a } = e,
        o = r.useId(),
        c = r.useMemo(() => (null != t ? [...t].sort((e, t) => Number(t.eligible) - Number(e.eligible)) : null), [t]);
    if (null == c) return (0, n.jsx)(X.y, {});
    let u = c.some((e) => !e.eligible);
    return (0, n.jsxs)(s.B, {
        gap: 12,
        children: [
            (0, n.jsx)(p.E, {
                id: o,
                variant: "body-md/medium",
                color: "text-subtle",
                className: V.DD,
                children: N.intl.formatToPlainString(w.default["Xm+emB"], { displayNoun: a }),
            }),
            (0, n.jsx)(_.z6, {
                "aria-labelledby": o,
                value: l,
                onChange: i,
                className: V.kR,
                children: c.map((e) => (0, n.jsx)(H, { character: e, displayNoun: a }, e.id)),
            }),
            u
                ? (0, n.jsx)(p.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: N.intl.formatToPlainString(w.default.ybJIQJ, { displayNoun: a }),
                  })
                : null,
        ],
    });
}
var J = l(171153);
function $(e) {
    let { invite: t, isMultiCharacter: l, characters: r, selectedCharacterId: i, onSelectCharacter: a } = e,
        o = (0, u.A)(t.application.id),
        { organization: c, application: d } = t,
        m = o.displayNoun,
        { memberCount: g, maxMembers: h } = c;
    return (0, n.jsxs)(s.B, {
        gap: 32,
        children: [
            (0, n.jsxs)(s.B, {
                gap: 16,
                align: "center",
                children: [
                    (0, n.jsx)(O.A, { iconUrl: c.iconUrl, size: 64, fallback: "guild" }),
                    (0, n.jsxs)(s.B, {
                        gap: 8,
                        align: "center",
                        children: [
                            (0, n.jsx)(j.D, {
                                variant: "heading-xl/semibold",
                                color: "text-subtle",
                                className: J.G,
                                children: N.intl.format(w.default.gptW7Y, {
                                    displayNoun: m,
                                    orgName: c.name,
                                    gameName: d.name,
                                    orgNameHook: (e, t) =>
                                        (0, n.jsx)(
                                            p.E,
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
                            null != g && null != h
                                ? (0, n.jsxs)(s.B, {
                                      direction: "horizontal",
                                      align: "center",
                                      gap: 4,
                                      fullWidth: !1,
                                      children: [
                                          (0, n.jsx)(G.GroupIcon, { size: "xs", color: D.A.colors.ICON_MUTED }),
                                          (0, n.jsx)(p.E, {
                                              variant: "body-md/medium",
                                              color: "text-subtle",
                                              children: N.intl.formatToPlainString(w.default.VuENGl, {
                                                  count: g,
                                                  max: h,
                                              }),
                                          }),
                                      ],
                                  })
                                : null,
                        ],
                    }),
                ],
            }),
            l ? (0, n.jsx)(Y, { characters: r, selectedCharacterId: i, onSelect: a, displayNoun: m }) : null,
        ],
    });
}
let q = ["VIEW", "ACCEPT"];
function F(e) {
    let { code: t, ...p } = e,
        j = (0, g.A)(t),
        b = (0, u.A)(j?.application.id),
        [y, S] = r.useState("VIEW"),
        v = b.characterMode === f.Wy.MULTI,
        { data: I } = (0, m.P)(v ? t : null),
        [T, E] = r.useState(null),
        C = I?.find((e) => e.id === T) ?? null,
        [P, B] = r.useState(!1),
        [z, A] = r.useState(!1);
    if (
        ((0, h.A)({ invite: j, step: v && "VIEW" === y ? f.HU.VIEW : f.HU.ACCEPT, type: i.ImpressionTypes.MODAL }),
        null == j)
    )
        return null;
    async function M(e) {
        B(!0);
        try {
            var r;
            let {
                game_organization_join_status: i,
                game_organization_join_failure_reason: a,
                guild_join_status: s,
            } = await d.A.acceptGameOrganizationInvite(t, e?.id);
            ((r = { joinStatus: i, failureReason: a, guildJoinStatus: s, character: e }),
                (0, x.mM)(
                    async () => {
                        let { default: e } = await Promise.all([l.e(525189), l.e(490279)]).then(l.bind(l, 253914));
                        return (l) => (0, n.jsx)(e, { code: t, result: r, ...l });
                    },
                    { modalKey: f.Vi },
                ));
        } catch (e) {
            throw (B(!1), e);
        }
        return !0;
    }
    let L = N.intl.formatToPlainString(w.default["jKi+kc"], { displayNoun: b.displayNoun }),
        k = N.intl.string(w.default.BaZ6nt),
        W = (0, n.jsx)($, {
            invite: j,
            isMultiCharacter: v,
            characters: I,
            selectedCharacterId: T,
            onSelectCharacter: E,
        });
    if (!v)
        return (0, n.jsx)(a.a, {
            ...p,
            title: L,
            dismissable: !P,
            notice: z ? { message: N.intl.string(N.t["rTU7/z"]), type: "critical", role: "alert" } : void 0,
            actions: [
                {
                    text: k,
                    variant: "primary",
                    loading: P,
                    onClick: async function () {
                        A(!1);
                        try {
                            (await M(null), p.onClose());
                        } catch {
                            A(!0);
                        }
                    },
                },
            ],
            children: (0, n.jsxs)(s.B, {
                gap: 32,
                children: [W, (0, n.jsx)(o.c, {}), (0, n.jsx)(R, { invite: j, hideBenefitsHeading: !0 })],
            }),
        });
    let D = [
        {
            stepKey: "VIEW",
            modalProps: { title: L },
            body: W,
            nextEnabled: C?.eligible === !0,
            nextButtonProps: { text: N.intl.string(N.t["3PatSz"]) },
        },
        {
            stepKey: "ACCEPT",
            modalProps: { title: L },
            body: (0, n.jsx)(R, { invite: j }),
            nextButtonProps: { text: k },
            onNext: () => M(C),
            backButtonProps: { text: N.intl.string(N.t["13/7kX"]), disabled: P },
        },
    ];
    return (0, n.jsx)(c.t, { ...p, dismissable: !P, steps: D, currentStepKey: y, numberedSteps: q, onStepChange: S });
}
