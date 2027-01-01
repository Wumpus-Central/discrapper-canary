n.d(l, { A: () => I });
var a = n(477900),
    t = n(582128),
    s = n(503698),
    r = n.n(s),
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
    let { target: l, guilds: n, userLabel: s, returnRef: f, onSelect: x, onClose: v } = e,
        [b, N] = t.useState(""),
        w = t.useRef(null),
        I = t.useRef([]),
        E = t.useId(),
        P = b.trim().toLocaleLowerCase(),
        A = "" === P || s.toLocaleLowerCase().includes(P),
        S = t.useMemo(() => ("" === P ? n : n.filter((e) => e.name.toLocaleLowerCase().includes(P))), [n, P]),
        L = t.useMemo(
            () => [
                ...(A ? [{ value: "user", label: s, guild: null }] : []),
                ...S.map((e) => ({ value: e.id, label: e.name, guild: e })),
            ],
            [S, A, s],
        ),
        [z, D] = t.useState(() => {
            let e = L.findIndex((e) => e.value === l);
            return e >= 0 ? e : 0;
        }),
        M = t.useCallback((e) => {
            (N(e), D(0));
        }, []),
        R = t.useCallback(() => M(""), [M]),
        F = L.length > 0 ? Math.min(z, L.length - 1) : -1;
    (t.useEffect(() => {
        F >= 0 && I.current[F]?.scrollIntoView?.({ block: "nearest" });
    }, [F]),
        t.useEffect(() => {
            if ("" === P) return;
            let e =
                0 === L.length
                    ? k.intl.string(k.t.V6nAfF)
                    : k.intl.formatToPlainString(k.t.ZGVL3g, { count: L.length });
            i.O.announce(e, "polite");
        }, [P, L.length]));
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
                    if (0 !== L.length) {
                        if ("ArrowDown" === e.key)
                            (e.preventDefault(), e.stopPropagation(), D((e) => (e + 1) % L.length));
                        else if ("ArrowUp" === e.key)
                            (e.preventDefault(), e.stopPropagation(), D((e) => (e - 1 + L.length) % L.length));
                        else if ("Enter" === e.key && F >= 0) {
                            (e.preventDefault(), e.stopPropagation());
                            let l = L[F];
                            null != l && T(l.value);
                        }
                    }
                }
            },
            [F, v, L, T],
        ),
        $ = F >= 0 ? `${E}-option-${F}` : void 0,
        U = k.intl.string(C.default["+g5NWE"]);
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
                    onChange: M,
                    onClear: R,
                    placeholder: U,
                    "aria-label": U,
                    inputProps: {
                        role: "combobox",
                        "aria-expanded": L.length > 0,
                        "aria-controls": L.length > 0 ? E : void 0,
                        "aria-activedescendant": $,
                    },
                }),
            }),
            0 === L.length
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
                          id: E,
                          role: "listbox",
                          "aria-label": k.intl.string(C.default.NyVn6T),
                          className: y.fF,
                          children: L.map((e, n) => {
                              let s = e.value === l,
                                  i = n === F,
                                  o = A && 1 === n;
                              return (0, a.jsxs)(
                                  t.Fragment,
                                  {
                                      children: [
                                          o ? (0, a.jsx)(m.c, { className: y.yF }) : null,
                                          (0, a.jsxs)(h.D, {
                                              innerRef: (e) => {
                                                  I.current[n] = e;
                                              },
                                              id: `${E}-option-${n}`,
                                              role: "option",
                                              "aria-selected": s,
                                              tabIndex: -1,
                                              className: r()(y.uK, { [y.h4]: s, [y.wA]: i }),
                                              onMouseEnter: () => D(n),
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
                                                  s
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
function I(e) {
    let { target: l, guilds: n, onChange: s, disabled: i = !1, position: o = "top", placeholder: u } = e,
        d = t.useRef(null),
        [m, h] = t.useState(!1),
        g = (function (e) {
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
        I = k.intl.string(C.default.UPLaGM),
        E = u ?? k.intl.string(C.default.AP5DwF),
        P = null == l || "user" === l ? null : (g.find((e) => e.id === l) ?? null),
        A = null == l ? E : (P?.name ?? I),
        S = k.intl.formatToPlainString(C.default.Lyx6pW, { name: A }),
        L = null != s && g.length > 0,
        z =
            null == l
                ? null
                : null != P
                  ? (0, a.jsx)(j.Ay, {
                        guild: P,
                        size: j.Ay.Sizes.MINI,
                        active: !0,
                        className: y.Kk,
                        "aria-hidden": !0,
                    })
                  : (0, a.jsx)("span", {
                        className: y.u7,
                        "aria-hidden": !0,
                        children: (0, a.jsx)(p.UserIcon, { size: "xxs", color: "currentColor" }),
                    });
    if (!L) {
        let e = (0, a.jsxs)("span", {
            className: y.Io,
            "aria-label": S,
            children: [
                z,
                (0, a.jsx)(c.E, {
                    tag: "span",
                    variant: "body-sm/medium",
                    color: "none",
                    className: y.Pf,
                    children: A,
                }),
            ],
        });
        return null == P
            ? e
            : (0, a.jsx)(f.m, {
                  text: k.intl.formatToPlainString(C.default.Fke2T2, { name: A }),
                  position: "top",
                  asContainer: !0,
                  children: e,
              });
    }
    return (0, a.jsx)(x.Y, {
        targetElementRef: d,
        position: o,
        align: "left",
        spacing: 8,
        shouldShow: m && !i,
        onRequestClose: () => h(!1),
        animation: x.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, a.jsx)(w, {
                target: l,
                guilds: g,
                userLabel: I,
                returnRef: d,
                onSelect: s,
                onClose: () => {
                    (h(!1), n());
                },
            });
        },
        children: (e, n) => {
            let { isShown: t } = n;
            return (0, a.jsx)(v.vN, {
                children: (0, a.jsxs)("button", {
                    ...e,
                    ref: d,
                    type: "button",
                    disabled: i,
                    className: r()(y.Io, y.bG, { [y.tP]: null == l, [y.ho]: t }),
                    "aria-label": S,
                    "aria-haspopup": "dialog",
                    "aria-expanded": t,
                    onClick: () => h((e) => !e),
                    children: [
                        z,
                        (0, a.jsx)(c.E, {
                            tag: "span",
                            variant: "body-sm/medium",
                            color: "none",
                            className: y.Pf,
                            children: A,
                        }),
                        (0, a.jsx)(b.ChevronSmallDownIcon, {
                            size: "xxs",
                            color: "currentColor",
                            className: y.ai,
                            "aria-hidden": !0,
                        }),
                    ],
                }),
            });
        },
    });
}
