l.d(t, { default: () => Z });
var n = l(477900),
    r = l(582128),
    i = l(404598),
    a = l(404938),
    s = l(331322),
    o = l(404778),
    c = l(673705),
    u = l(112614),
    d = l(664947),
    m = l(673383),
    g = l(674008),
    h = l(674725),
    x = l(575359),
    f = l(192308),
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
    E = l.n(v),
    I = l(333007),
    T = l(559106),
    C = l(516521),
    P = l(939249),
    B = l(958583),
    A = l(909639),
    z = l(48096),
    L = l(561193);
let M = { top: -4, right: 4, bottom: -4, left: 20 };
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
            A.G.forEach((n, r) => {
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
                (0, n.jsx)(T.vN, {
                    offset: M,
                    children: (0, n.jsx)(C.zC, {
                        ref: l,
                        orientation: "horizontal",
                        className: E()(L.XG, {
                            [L.cB]: "dragging" === m,
                            [L.Ni]: "settling" === m,
                            [L.e$]: h,
                            [L.Rh]: f,
                        }),
                        role: "region",
                        "aria-label": N.intl.string(z.default.Tt5YbA),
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
                                (r = Math.min(Math.max(r + Math.sign(i), 0), A.G.length - 1));
                            let s = y(n, r);
                            null == s || 1 > Math.abs(n.scrollLeft - s)
                                ? g("idle")
                                : ((0, I.flushSync)(() => g("settling")),
                                  (o.current = s),
                                  (c.current = window.setTimeout(v, 1e3)),
                                  n.scrollTo({ left: s }));
                        },
                        onDragStart: (e) => e.preventDefault(),
                        children: (0, n.jsx)("ul", {
                            className: L.kR,
                            children: A.G.map((e, l) => {
                                let { key: r, message: a } = e,
                                    s = B.F[r];
                                return (0, n.jsxs)(
                                    "li",
                                    {
                                        ref: (e) => {
                                            i.current[l] = e;
                                        },
                                        className: L.Nr,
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
                    className: L.r$,
                    children: A.G.map((e, t) => {
                        let { key: r } = e;
                        return (0, n.jsx)(
                            P.D,
                            {
                                className: E()(L.Om, { [L.o]: t === u }),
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
var w = l(953891),
    R = l(785952);
function W(e) {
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
                        className: R.G,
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
                            children: N.intl.string(z.default.Tt5YbA),
                        }),
                    (0, n.jsx)(k, { displayNoun: r.displayNoun }),
                ],
            }),
        ],
    });
}
var _ = l(646514),
    G = l(177953),
    D = l(4901),
    U = l(546614),
    O = l(189367),
    X = l(695366),
    V = l(289873),
    H = l(892672),
    K = l(532049);
function Y(e) {
    let { id: t, text: l } = e;
    return (0, n.jsxs)(s.B, {
        direction: "horizontal",
        align: "center",
        gap: 4,
        children: [
            (0, n.jsx)(X.CircleErrorIcon, { size: "xs", color: _.A.colors.ICON_MUTED, "aria-hidden": !0 }),
            (0, n.jsx)(p.E, { id: t, tag: "span", variant: "body-sm/medium", color: "text-muted", children: l }),
        ],
    });
}
let J = r.memo(function (e) {
    let { character: t, displayNoun: l } = e,
        i = r.useId(),
        a = r.useId(),
        o = r.useRef(null),
        c = !t.eligible,
        u = c ? N.intl.formatToPlainString(w.default.VNY3C1, { displayNoun: l }) : null;
    return (0, n.jsx)(O.A1, {
        value: t.id,
        isDisabled: c,
        "aria-labelledby": i,
        "aria-describedby": null != u ? a : void 0,
        children: (0, n.jsx)(T.vN, {
            focusTarget: o,
            ringTarget: o,
            within: !0,
            children: (0, n.jsxs)(O.a, {
                ref: o,
                className: K.Nr,
                children: [
                    (0, n.jsx)(H.A, { iconUrl: t.iconUrl, size: 48, fallback: "character", dimmed: c }),
                    (0, n.jsxs)(s.B, {
                        gap: 4,
                        className: K.WD,
                        children: [
                            (0, n.jsx)(p.E, {
                                id: i,
                                tag: "span",
                                variant: "body-md/semibold",
                                color: c ? "text-muted" : "text-strong",
                                children: t.name,
                            }),
                            null != u ? (0, n.jsx)(Y, { id: a, text: u }) : null,
                        ],
                    }),
                ],
            }),
        }),
    });
});
function $(e) {
    let { characters: t, selectedCharacterId: l, onSelect: i, displayNoun: a } = e,
        o = r.useId(),
        c = r.useMemo(() => (null != t ? [...t].sort((e, t) => Number(t.eligible) - Number(e.eligible)) : null), [t]);
    if (null == c) return (0, n.jsx)(V.y, {});
    let u = c.some((e) => !e.eligible);
    return (0, n.jsxs)(s.B, {
        gap: 12,
        children: [
            (0, n.jsx)(p.E, {
                id: o,
                variant: "body-md/medium",
                color: "text-subtle",
                className: K.DD,
                children: N.intl.formatToPlainString(w.default["Xm+emB"], { displayNoun: a }),
            }),
            (0, n.jsx)(O.z6, {
                "aria-labelledby": o,
                value: l,
                onChange: i,
                className: K.kR,
                children: c.map((e) => (0, n.jsx)(J, { character: e, displayNoun: a }, e.id)),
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
var q = l(171153);
function F(e) {
    let { invite: t, isMultiCharacter: l, characters: r, selectedCharacterId: i, onSelectCharacter: a } = e,
        o = (0, u.A)(t.application.id),
        c = (0, U.A)(t.application.id),
        { organization: d, application: m } = t,
        g = o.displayNoun,
        { memberCount: h, maxMembers: x } = d;
    return (0, n.jsxs)(s.B, {
        gap: 32,
        children: [
            (0, n.jsxs)(s.B, {
                gap: 16,
                align: "center",
                children: [
                    (0, n.jsx)(H.A, { iconUrl: d.iconUrl, size: 64, fallback: "guild" }),
                    (0, n.jsxs)(s.B, {
                        gap: 8,
                        align: "center",
                        children: [
                            (0, n.jsx)(j.D, {
                                variant: "heading-xl/semibold",
                                color: "text-subtle",
                                className: q.G,
                                children: N.intl.format(w.default.gptW7Y, {
                                    displayNoun: g,
                                    orgName: d.name,
                                    gameName: (0, D.z)(m, c),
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
                            null != h && null != x
                                ? (0, n.jsxs)(s.B, {
                                      direction: "horizontal",
                                      align: "center",
                                      gap: 4,
                                      fullWidth: !1,
                                      children: [
                                          (0, n.jsx)(G.GroupIcon, { size: "xs", color: _.A.colors.ICON_MUTED }),
                                          (0, n.jsx)(p.E, {
                                              variant: "body-md/medium",
                                              color: "text-subtle",
                                              children: N.intl.formatToPlainString(w.default.VuENGl, {
                                                  count: h,
                                                  max: x,
                                              }),
                                          }),
                                      ],
                                  })
                                : null,
                        ],
                    }),
                ],
            }),
            l ? (0, n.jsx)($, { characters: r, selectedCharacterId: i, onSelect: a, displayNoun: g }) : null,
        ],
    });
}
let Q = ["VIEW", "ACCEPT"];
function Z(e) {
    let { code: t, ...p } = e,
        j = (0, h.A)(t),
        b = (0, u.A)(j?.application.id),
        [y, S] = r.useState("VIEW"),
        v = b.characterMode === m.Wy.MULTI,
        { data: E } = (0, g.P)(v ? t : null),
        [I, T] = r.useState(null),
        C = E?.find((e) => e.id === I) ?? null,
        [P, B] = r.useState(!1),
        [A, z] = r.useState(!1);
    if (
        ((0, x.A)({
            invite: j,
            step:
                v && "VIEW" === y
                    ? null == E || E.some((e) => e.eligible)
                        ? m.HU.VIEW
                        : m.HU.NO_ELIGIBLE_CHARACTERS
                    : m.HU.ACCEPT,
            type: i.ImpressionTypes.MODAL,
        }),
        null == j)
    )
        return null;
    async function L(e) {
        B(!0);
        try {
            var r;
            let {
                game_organization_join_status: i,
                game_organization_join_failure_reason: a,
                guild_join_status: s,
            } = await d.A.acceptGameOrganizationInvite(t, e?.id);
            ((r = { joinStatus: i, failureReason: a, guildJoinStatus: s, character: e }),
                (0, f.mM)(
                    async () => {
                        let { default: e } = await Promise.all([l.e(525189), l.e(490279)]).then(l.bind(l, 253914));
                        return (l) => (0, n.jsx)(e, { code: t, result: r, ...l });
                    },
                    { modalKey: m.Vi },
                ));
        } catch (e) {
            throw (B(!1), e);
        }
        return !0;
    }
    let M = N.intl.formatToPlainString(w.default["jKi+kc"], { displayNoun: b.displayNoun }),
        k = N.intl.string(w.default.BaZ6nt),
        R = (0, n.jsx)(F, {
            invite: j,
            isMultiCharacter: v,
            characters: E,
            selectedCharacterId: I,
            onSelectCharacter: T,
        });
    if (!v)
        return (0, n.jsx)(a.a, {
            ...p,
            title: M,
            dismissable: !P,
            notice: A ? { message: N.intl.string(N.t["rTU7/z"]), type: "critical", role: "alert" } : void 0,
            actions: [
                {
                    text: k,
                    variant: "primary",
                    loading: P,
                    onClick: async function () {
                        z(!1);
                        try {
                            (await L(null), p.onClose());
                        } catch {
                            z(!0);
                        }
                    },
                },
            ],
            children: (0, n.jsxs)(s.B, {
                gap: 32,
                children: [R, (0, n.jsx)(o.c, {}), (0, n.jsx)(W, { invite: j, hideBenefitsHeading: !0 })],
            }),
        });
    let _ = [
        {
            stepKey: "VIEW",
            modalProps: { title: M },
            body: R,
            nextEnabled: C?.eligible === !0,
            nextButtonProps: { text: N.intl.string(N.t["3PatSz"]) },
        },
        {
            stepKey: "ACCEPT",
            modalProps: { title: M },
            body: (0, n.jsx)(W, { invite: j }),
            nextButtonProps: { text: k },
            onNext: () => L(C),
            backButtonProps: { text: N.intl.string(N.t["13/7kX"]), disabled: P },
        },
    ];
    return (0, n.jsx)(c.t, { ...p, dismissable: !P, steps: _, currentStepKey: y, numberedSteps: Q, onStepChange: S });
}
