l.d(t, { default: () => F });
var n = l(477900),
    r = l(582128),
    i = l(613412),
    a = l(404938),
    s = l(331322),
    o = l(404778),
    c = l(673705),
    d = l(664947),
    u = l(674008),
    m = l(674725),
    g = l(575359),
    h = l(192308),
    x = l(673383),
    f = l(534514),
    p = l(834730),
    j = l(682163),
    b = l(792996),
    N = l(393612);
function y(e) {
    let { linkedGuild: t } = e,
        { id: l, name: i, icon: a, presenceCount: o, memberCount: c } = t,
        d = r.useMemo(() => ({ id: l, name: i, icon: a, features: [] }), [l, i, a]);
    return (0, n.jsx)("div", {
        className: N.Nr,
        children: (0, n.jsxs)(s.B, {
            direction: "horizontal",
            align: "center",
            gap: 16,
            children: [
                (0, n.jsx)(j.Ay, { guild: d, size: j.Ay.Sizes.LARGER, className: N.Kk, "aria-hidden": !0 }),
                (0, n.jsxs)(s.B, {
                    gap: 4,
                    className: N.pq,
                    children: [
                        (0, n.jsx)(p.E, {
                            variant: "body-lg/semibold",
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
                                              (0, n.jsx)(p.E, {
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
                                              (0, n.jsx)(p.E, {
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
var v = l(503698),
    S = l.n(v),
    I = l(333007),
    T = l(559106),
    E = l(516521),
    C = l(939249),
    P = l(958583),
    B = l(909639),
    z = l(652180),
    M = l(561193);
let A = { top: -4, right: 4, bottom: -4, left: 20 };
function k(e) {
    let { displayNoun: t } = e,
        l = r.useRef(null),
        i = r.useRef([]),
        a = r.useRef(null),
        o = r.useRef(null),
        c = r.useRef(void 0),
        [d, u] = r.useState(0),
        [m, g] = r.useState("idle");
    function h(e, t) {
        let l = i.current[0],
            n = i.current[t];
        return null == l || null == n ? null : Math.min(n.offsetLeft - l.offsetLeft, e.scrollWidth - e.clientWidth);
    }
    function x(e) {
        let t = 0,
            l = 1 / 0;
        return (
            B.G.forEach((n, r) => {
                let i = h(e, r);
                if (null == i) return;
                let a = Math.abs(i - e.scrollLeft);
                a <= l && ((t = r), (l = a));
            }),
            t
        );
    }
    function f() {
        (window.clearTimeout(c.current), (o.current = null), g("idle"));
    }
    return (
        r.useEffect(() => () => window.clearTimeout(c.current), []),
        (0, n.jsxs)(s.B, {
            gap: 16,
            children: [
                (0, n.jsx)(T.vN, {
                    offset: A,
                    children: (0, n.jsx)(E.zC, {
                        ref: l,
                        orientation: "horizontal",
                        className: S()(M.XG, { [M.cB]: "dragging" === m, [M.Ni]: "settling" === m }),
                        role: "region",
                        "aria-label": b.intl.string(z.default.Tt5YbA),
                        tabIndex: 0,
                        onScroll: function () {
                            let e = l.current?.getScrollerNode();
                            null != e && (u(x(e)), null != o.current && 1 > Math.abs(e.scrollLeft - o.current) && f());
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
                                    startIndex: x(t),
                                }),
                                f(),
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
                            let r = x(n),
                                i = n.scrollLeft - t.startScrollLeft;
                            r === t.startIndex &&
                                Math.abs(i) > 40 &&
                                (r = Math.min(Math.max(r + Math.sign(i), 0), B.G.length - 1));
                            let s = h(n, r);
                            null == s || 1 > Math.abs(n.scrollLeft - s)
                                ? g("idle")
                                : ((0, I.flushSync)(() => g("settling")),
                                  (o.current = s),
                                  (c.current = window.setTimeout(f, 1e3)),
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
                                            (0, n.jsx)(p.E, {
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
                                className: S()(M.Om, { [M.o]: t === d }),
                                "aria-label": b.intl.formatToPlainString(b.t["2SXOrM"], { pageNumber: t + 1 }),
                                "aria-current": t === d || void 0,
                                onClick: () =>
                                    (function (e) {
                                        let t = l.current?.getScrollerNode();
                                        if (null == t) return;
                                        let n = h(t, e);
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
    L = l(785952);
function D(e) {
    let { invite: t, hideBenefitsHeading: l = !1 } = e;
    return (0, n.jsxs)(s.B, {
        gap: 32,
        children: [
            (0, n.jsxs)(s.B, {
                gap: 24,
                align: "center",
                children: [
                    (0, n.jsx)(f.D, {
                        variant: "heading-md/semibold",
                        color: "text-subtle",
                        className: L.G,
                        children: b.intl.formatToPlainString(w.default.WmxMAI, {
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
                        (0, n.jsx)(f.D, {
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
var W = l(646514),
    G = l(177953),
    R = l(189367),
    _ = l(695366),
    U = l(289873),
    X = l(892672),
    V = l(532049);
function O(e) {
    let { id: t, text: l, eligible: r } = e;
    return r
        ? (0, n.jsx)(p.E, { id: t, tag: "span", variant: "body-sm/medium", color: "text-subtle", children: l })
        : (0, n.jsxs)(s.B, {
              direction: "horizontal",
              align: "center",
              gap: 4,
              children: [
                  (0, n.jsx)(_.CircleErrorIcon, { size: "xs", color: W.A.colors.ICON_MUTED, "aria-hidden": !0 }),
                  (0, n.jsx)(p.E, { id: t, tag: "span", variant: "body-sm/medium", color: "text-muted", children: l }),
              ],
          });
}
let K = r.memo(function (e) {
    let { character: t, displayNoun: l } = e,
        i = r.useId(),
        a = r.useId(),
        o = r.useRef(null),
        c = !t.eligible,
        d = t.eligible
            ? t.description
            : (t.description ?? b.intl.formatToPlainString(w.default.VNY3C1, { displayNoun: l ?? "other" }));
    return (0, n.jsx)(R.A1, {
        value: t.id,
        isDisabled: c,
        "aria-labelledby": i,
        "aria-describedby": null != d ? a : void 0,
        children: (0, n.jsx)(T.vN, {
            focusTarget: o,
            ringTarget: o,
            within: !0,
            children: (0, n.jsxs)(R.a, {
                ref: o,
                className: V.Nr,
                children: [
                    (0, n.jsx)(X.A, { iconUrl: t.iconUrl, size: 48, fallback: "character" }),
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
                            null != d ? (0, n.jsx)(O, { id: a, text: d, eligible: t.eligible }) : null,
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
    let d = c.some((e) => !e.eligible);
    return (0, n.jsxs)(s.B, {
        gap: 12,
        children: [
            (0, n.jsx)(p.E, {
                id: o,
                variant: "body-md/medium",
                color: "text-subtle",
                className: V.DD,
                children: b.intl.formatToPlainString(w.default["Xm+emB"], { displayNoun: a ?? "other" }),
            }),
            (0, n.jsx)(R.z6, {
                "aria-labelledby": o,
                value: l,
                onChange: i,
                className: V.kR,
                children: c.map((e) => (0, n.jsx)(K, { character: e, displayNoun: a }, e.id)),
            }),
            d
                ? (0, n.jsx)(p.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: b.intl.formatToPlainString(w.default.ybJIQJ, { displayNoun: a ?? "other" }),
                  })
                : null,
        ],
    });
}
var Y = l(171153);
function J(e) {
    let { invite: t, isMultiCharacter: l, characters: r, selectedCharacterId: i, onSelectCharacter: a } = e,
        { displayNoun: o, organization: c, application: d } = t,
        { memberCount: u, maxMembers: m } = c;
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
                            (0, n.jsx)(f.D, {
                                variant: "heading-xl/semibold",
                                color: "text-subtle",
                                className: Y.G,
                                children: b.intl.format(w.default.gptW7Y, {
                                    displayNoun: o ?? "other",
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
                            null != u && null != m
                                ? (0, n.jsxs)(s.B, {
                                      direction: "horizontal",
                                      align: "center",
                                      gap: 4,
                                      fullWidth: !1,
                                      children: [
                                          (0, n.jsx)(G.GroupIcon, { size: "xs", color: W.A.colors.ICON_MUTED }),
                                          (0, n.jsx)(p.E, {
                                              variant: "body-md/medium",
                                              color: "text-subtle",
                                              children: b.intl.formatToPlainString(w.default.VuENGl, {
                                                  count: u,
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
let q = ["VIEW", "ACCEPT"];
function F(e) {
    let { code: t, ...f } = e,
        p = (0, m.A)(t),
        [j, N] = r.useState("VIEW"),
        y = p?.characterMode === x.Wy.MULTI,
        { data: v } = (0, u.P)(y ? t : null),
        [S, I] = r.useState(null),
        T = v?.find((e) => e.id === S) ?? null,
        [E, C] = r.useState(!1),
        [P, B] = r.useState(!1);
    if (
        ((0, g.A)({ invite: p, step: y && "VIEW" === j ? x.HU.VIEW : x.HU.ACCEPT, type: i.ImpressionTypes.MODAL }),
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
            } = await d.A.acceptGameOrganizationInvite(t, e?.id);
            ((r = { joinStatus: i, failureReason: a, guildJoinStatus: s, character: e }),
                (0, h.mM)(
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
    let M = b.intl.formatToPlainString(w.default["jKi+kc"], { displayNoun: p.displayNoun ?? "other" }),
        A = b.intl.string(w.default.BaZ6nt),
        k = (0, n.jsx)(J, {
            invite: p,
            isMultiCharacter: y,
            characters: v,
            selectedCharacterId: S,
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
                    text: A,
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
                children: [k, (0, n.jsx)(o.c, {}), (0, n.jsx)(D, { invite: p, hideBenefitsHeading: !0 })],
            }),
        });
    let L = [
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
            body: (0, n.jsx)(D, { invite: p }),
            nextButtonProps: { text: A },
            onNext: () => z(T),
            backButtonProps: { text: b.intl.string(b.t["13/7kX"]), disabled: E },
        },
    ];
    return (0, n.jsx)(c.t, { ...f, dismissable: !E, steps: L, currentStepKey: j, numberedSteps: q, onStepChange: N });
}
