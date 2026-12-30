n.d(l, { A: () => E });
var a = n(477900),
    t = n(582128),
    r = n(503698),
    s = n.n(r),
    i = n(765178),
    o = n(305866),
    u = n(683438),
    c = n(834730),
    d = n(95362),
    m = n(404778),
    h = n(939249),
    p = n(950305),
    g = n(478016),
    f = n(866665),
    x = n(954040),
    v = n(559106),
    b = n(847374),
    j = n(682163);
n(245001);
var N = n(860770),
    C = n(215380),
    k = n(146587),
    y = n(332968);
function w(e) {
    let { target: l, guilds: n, userLabel: r, returnRef: f, onSelect: x, onClose: v } = e,
        [b, N] = t.useState(""),
        w = t.useRef(null),
        E = t.useRef([]),
        I = t.useId(),
        S = b.trim().toLocaleLowerCase(),
        A = "" === S || r.toLocaleLowerCase().includes(S),
        L = t.useMemo(() => ("" === S ? n : n.filter((e) => e.name.toLocaleLowerCase().includes(S))), [n, S]),
        P = t.useMemo(
            () => [
                ...(A ? [{ value: "user", label: r, guild: null }] : []),
                ...L.map((e) => ({ value: e.id, label: e.name, guild: e })),
            ],
            [L, A, r],
        ),
        [z, M] = t.useState(() => {
            let e = P.findIndex((e) => e.value === l);
            return e >= 0 ? e : 0;
        }),
        R = t.useCallback((e) => {
            (N(e), M(0));
        }, []),
        D = t.useCallback(() => R(""), [R]),
        F = P.length > 0 ? Math.min(z, P.length - 1) : -1;
    (t.useEffect(() => {
        F >= 0 && E.current[F]?.scrollIntoView?.({ block: "nearest" });
    }, [F]),
        t.useEffect(() => {
            if ("" === S) return;
            let e =
                0 === P.length
                    ? k.intl.string(k.t.V6nAfF)
                    : k.intl.formatToPlainString(k.t.ZGVL3g, { count: P.length });
            i.O.announce(e, "polite");
        }, [S, P.length]));
    let T = t.useCallback(
            (e) => {
                (x(e), v());
            },
            [v, x],
        ),
        V = t.useCallback(
            (e) => {
                if (!e.nativeEvent.isComposing) {
                    if ("Escape" === e.key) {
                        (e.preventDefault(), e.stopPropagation(), v());
                        return;
                    }
                    if (0 !== P.length) {
                        if ("ArrowDown" === e.key)
                            (e.preventDefault(), e.stopPropagation(), M((e) => (e + 1) % P.length));
                        else if ("ArrowUp" === e.key)
                            (e.preventDefault(), e.stopPropagation(), M((e) => (e - 1 + P.length) % P.length));
                        else if ("Enter" === e.key && F >= 0) {
                            (e.preventDefault(), e.stopPropagation());
                            let l = P[F];
                            null != l && T(l.value);
                        }
                    }
                }
            },
            [F, v, P, T],
        ),
        K = F >= 0 ? `${I}-option-${F}` : void 0,
        $ = k.intl.string(C.default["+g5NWE"]);
    return (0, a.jsxs)(o.l, {
        "aria-label": k.intl.string(C.default.NyVn6T),
        returnRef: f,
        className: y.nd,
        "data-conjure-target-picker": "",
        onKeyDown: V,
        children: [
            (0, a.jsx)("div", {
                className: y.$P,
                children: (0, a.jsx)(u.I, {
                    ref: w,
                    size: "sm",
                    autoFocus: !0,
                    query: b,
                    onChange: R,
                    onClear: D,
                    placeholder: $,
                    "aria-label": $,
                    inputProps: {
                        role: "combobox",
                        "aria-expanded": P.length > 0,
                        "aria-controls": P.length > 0 ? I : void 0,
                        "aria-activedescendant": K,
                    },
                }),
            }),
            0 === P.length
                ? (0, a.jsx)("div", {
                      className: y.Ie,
                      children: (0, a.jsx)(c.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: k.intl.string(k.t.V6nAfF),
                      }),
                  })
                : (0, a.jsx)(d.Ip, {
                      className: y.p_,
                      children: (0, a.jsx)("div", {
                          id: I,
                          role: "listbox",
                          "aria-label": k.intl.string(C.default.NyVn6T),
                          className: y.fF,
                          children: P.map((e, n) => {
                              let r = e.value === l,
                                  i = n === F,
                                  o = A && 1 === n;
                              return (0, a.jsxs)(
                                  t.Fragment,
                                  {
                                      children: [
                                          o ? (0, a.jsx)(m.c, { className: y.yF }) : null,
                                          (0, a.jsxs)(h.D, {
                                              innerRef: (e) => {
                                                  E.current[n] = e;
                                              },
                                              id: `${I}-option-${n}`,
                                              role: "option",
                                              "aria-selected": r,
                                              tabIndex: -1,
                                              className: s()(y.uK, { [y.h4]: r, [y.wA]: i }),
                                              onMouseEnter: () => M(n),
                                              onClick: () => T(e.value),
                                              children: [
                                                  null != e.guild
                                                      ? (0, a.jsx)(j.Ay, {
                                                            guild: e.guild,
                                                            size: j.Ay.Sizes.SMALLER,
                                                            active: !0,
                                                            className: y.c8,
                                                            "aria-hidden": !0,
                                                        })
                                                      : (0, a.jsx)("span", {
                                                            className: y.w7,
                                                            "aria-hidden": !0,
                                                            children: (0, a.jsx)(p.UserIcon, {
                                                                size: "xs",
                                                                color: "currentColor",
                                                            }),
                                                        }),
                                                  (0, a.jsx)(c.E, {
                                                      tag: "span",
                                                      variant: "body-sm/medium",
                                                      color: "none",
                                                      className: y.ed,
                                                      children: e.label,
                                                  }),
                                                  r
                                                      ? (0, a.jsx)(g.CheckmarkSmallIcon, {
                                                            size: "sm",
                                                            color: "currentColor",
                                                            className: y.z6,
                                                            "aria-hidden": !0,
                                                        })
                                                      : null,
                                              ],
                                          }),
                                      ],
                                  },
                                  e.value,
                              );
                          }),
                      }),
                  }),
        ],
    });
}
function E(e) {
    let { target: l, guilds: n, onChange: r, disabled: i = !1, position: o = "top" } = e,
        u = t.useRef(null),
        [d, m] = t.useState(!1),
        h = (function (e) {
            let { servers: l } = (0, N.Ay)("");
            return t.useMemo(() => {
                if (e.length <= 1 || 0 === l.length) return e;
                let n = new Map();
                return (
                    l.forEach((e, l) => n.set(e.guildId, l)),
                    [...e].sort((e, l) => {
                        let a = n.get(e.id),
                            t = n.get(l.id);
                        return null != a && null != t ? a - t : null != a ? -1 : +(null != t);
                    })
                );
            }, [e, l]);
        })(n),
        g = k.intl.string(C.default.UPLaGM),
        E = "user" === l ? null : (h.find((e) => e.id === l) ?? null),
        I = E?.name ?? g,
        S = k.intl.formatToPlainString(C.default.Lyx6pW, { name: I }),
        A = null != r && h.length > 0,
        L =
            null != E
                ? (0, a.jsx)(j.Ay, { guild: E, size: j.Ay.Sizes.SMOL, active: !0, className: y.Kk, "aria-hidden": !0 })
                : (0, a.jsx)(p.UserIcon, { size: "xxs", color: "currentColor", className: y.Kk, "aria-hidden": !0 });
    if (!A) {
        let e = (0, a.jsxs)("span", {
            className: y.Io,
            "aria-label": S,
            children: [
                L,
                (0, a.jsx)(c.E, {
                    tag: "span",
                    variant: "body-xs/medium",
                    color: "none",
                    className: y.Pf,
                    children: I,
                }),
            ],
        });
        return null == E
            ? e
            : (0, a.jsx)(f.m, {
                  text: k.intl.formatToPlainString(C.default.Fke2T2, { name: I }),
                  position: "top",
                  asContainer: !0,
                  children: e,
              });
    }
    return (0, a.jsx)(x.Y, {
        targetElementRef: u,
        position: o,
        align: "left",
        spacing: 8,
        shouldShow: d && !i,
        onRequestClose: () => m(!1),
        animation: x.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, a.jsx)(w, {
                target: l,
                guilds: h,
                userLabel: g,
                returnRef: u,
                onSelect: r,
                onClose: () => {
                    (m(!1), n());
                },
            });
        },
        children: (e, l) => {
            let { isShown: n } = l;
            return (0, a.jsx)(v.vN, {
                children: (0, a.jsxs)("button", {
                    ...e,
                    ref: u,
                    type: "button",
                    disabled: i,
                    className: s()(y.Io, y.bG, { [y.ho]: n }),
                    "aria-label": S,
                    "aria-haspopup": "dialog",
                    "aria-expanded": n,
                    onClick: () => m((e) => !e),
                    children: [
                        L,
                        (0, a.jsx)(c.E, {
                            tag: "span",
                            variant: "body-xs/medium",
                            color: "none",
                            className: y.Pf,
                            children: I,
                        }),
                        (0, a.jsx)(b.ChevronSmallDownIcon, {
                            size: "xxs",
                            color: "currentColor",
                            className: y.Kk,
                            "aria-hidden": !0,
                        }),
                    ],
                }),
            });
        },
    });
}
