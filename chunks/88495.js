t.d(l, { default: () => $ });
var n = t(477900),
    r = t(582128),
    a = t(310784),
    i = t.n(a),
    s = t(503698),
    u = t.n(s),
    o = t(855986),
    c = t(646514),
    d = t(331322),
    f = t(143129),
    h = t(834730),
    m = t(95362),
    x = t(866665),
    g = t(408278),
    v = t(789645),
    b = t(97808),
    p = t(778712),
    j = t(329177),
    y = t(602853),
    C = t(179866),
    I = t(775602),
    w = t(287809),
    E = t(562153),
    N = t(427262),
    A = t(644968),
    S = t(580342),
    k = t(628886);
function R(e, l) {
    let t = i()(e.hex()),
        n = i().mix(l, t, 0.16, "rgb").rgb(!1);
    return [-1, 1].every((e) => {
        let l = i()(n.map((l) => Math.min(255, Math.max(0, Math.round(l + e)))));
        return i().contrast(t, l) >= 3;
    });
}
var _ = t(317525),
    L = t(233470),
    M = t(260498),
    D = t(951178),
    O = t(694233),
    z = t(721927),
    U = t(87594),
    P = t(258576),
    B = t(146587);
let G = new Set();
function q(e, l) {
    if (0 === l.length) return e;
    let t = new Set(l.map((e) => e.id)),
        n = e.filter((e) => t.has(e));
    return n.length === e.length ? e : n;
}
var T = t(44482),
    W = t(658675),
    K = t(265872),
    H = t(683438),
    Z = t(904363),
    F = t(932065);
function J(e, l) {
    return `${e}-${l}`;
}
function X(e) {
    let { guildId: l, roleIds: t, onAdd: a, onRemove: i, ref: s } = e,
        o = (0, Z.A)(l),
        [c, d] = r.useState(""),
        [f, x] = r.useState(!1),
        [g, v] = r.useState(null),
        [b, p] = r.useState(null),
        j = r.useId(),
        y = r.useRef(null),
        C = r.useRef(null),
        I = r.useRef(!1),
        w = r.useRef(!1),
        E = r.useMemo(() => {
            let e = c.trim().toLocaleLowerCase();
            return o.filter((l) => l.label.toLocaleLowerCase().includes(e));
        }, [o, c]),
        N = null != g && g < E.length ? g : null;
    function A() {
        (x(!1), v(null));
    }
    function S(e) {
        let l = E[e];
        if (null == l) return;
        (t.includes(l.value) ? i(l.value) : a(l.value), d(""));
        let n = o.findIndex((e) => e.value === l.value);
        v(n >= 0 ? n : null);
    }
    function k(e) {
        if (!e.nativeEvent.isComposing)
            switch (e.key) {
                case "ArrowDown":
                case "ArrowUp":
                    var l;
                    if ((e.preventDefault(), !f)) return void x(!0);
                    ((l = "ArrowDown" === e.key ? 1 : -1),
                        0 !== E.length && v(null == N ? (l > 0 ? 0 : E.length - 1) : (N + l + E.length) % E.length));
                    return;
                case "Enter":
                    if (!f || null == N) return;
                    (e.preventDefault(), S(N), A());
                    return;
                case "Tab":
                    f && A();
                    return;
                case "Escape":
                    if (!f) return;
                    (e.preventDefault(), e.stopPropagation(), A());
                    return;
            }
    }
    function R(e) {
        (d(e), x(!0), v("" === e.trim() ? null : 0));
    }
    return (
        r.useImperativeHandle(
            s,
            () => ({
                focus() {
                    ((I.current = !0), C.current?.focus(), (I.current = !1));
                },
            }),
            [],
        ),
        r.useLayoutEffect(() => {
            let e = y.current;
            if (!f || null == e || (p(e.offsetWidth), "u" < typeof ResizeObserver)) return;
            let l = new ResizeObserver(() => p(e.offsetWidth));
            return (l.observe(e), () => l.disconnect());
        }, [f]),
        r.useLayoutEffect(() => {
            f && null != N && document.getElementById(J(j, N))?.scrollIntoView({ block: "nearest" });
        }, [f, N, j]),
        (0, n.jsx)(K.Y, {
            targetElementRef: y,
            shouldShow: f,
            onRequestClose: A,
            position: "bottom",
            align: "left",
            spacing: 4,
            animation: K.Y.Animation.NONE,
            renderPopout: function () {
                return (0, n.jsx)("div", {
                    className: F.Gn,
                    style: null != b ? { width: b } : void 0,
                    onMouseDown: (e) => e.preventDefault(),
                    children:
                        E.length > 0
                            ? (0, n.jsx)(m.Ip, {
                                  className: F.XG,
                                  children: (0, n.jsx)("div", {
                                      id: j,
                                      role: "listbox",
                                      "aria-multiselectable": !0,
                                      "aria-label": B.intl.string(P.default.hNgDMY),
                                      className: F.p_,
                                      children: E.map((e, l) => {
                                          let r = t.includes(e.value);
                                          return (0, n.jsxs)(
                                              "div",
                                              {
                                                  id: J(j, l),
                                                  role: "option",
                                                  tabIndex: -1,
                                                  "aria-selected": r,
                                                  className: u()(F.uK, { [F.vu]: l === N }),
                                                  onClick: () => S(l),
                                                  children: [
                                                      (0, n.jsx)(T.c, {
                                                          id: e.id,
                                                          value: e.value,
                                                          label: e.label,
                                                          leading: e.leading,
                                                      }),
                                                      (0, n.jsx)("div", {
                                                          className: F.z6,
                                                          "aria-hidden": !0,
                                                          children: (0, n.jsx)(W.P, { checked: r }),
                                                      }),
                                                  ],
                                              },
                                              e.id,
                                          );
                                      }),
                                  }),
                              })
                            : (0, n.jsx)(h.E, {
                                  className: F.Ie,
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  role: "status",
                                  children: B.intl.string(P.default.LMW1ao),
                              }),
                });
            },
            children: () =>
                (0, n.jsx)("div", {
                    ref: y,
                    className: F.$P,
                    children: (0, n.jsx)(H.I, {
                        ref: C,
                        size: "md",
                        query: c,
                        onChange: R,
                        onClear: "" !== c ? () => R("") : void 0,
                        onKeyDown: k,
                        onFocus: () => {
                            w.current ? (w.current = !1) : I.current || x(!0);
                        },
                        onBlur: () => {
                            document.hasFocus() ? A() : (w.current = !0);
                        },
                        autoComplete: "off",
                        placeholder: B.intl.string(P.default.L9xsqm),
                        "aria-label": B.intl.string(P.default.hNgDMY),
                        inputProps: {
                            role: "combobox",
                            "aria-expanded": f,
                            "aria-controls": f && E.length > 0 ? j : void 0,
                            "aria-autocomplete": "list",
                            "aria-activedescendant": f && null != N ? J(j, N) : void 0,
                            onClick: () => x(!0),
                        },
                    }),
                }),
        })
    );
}
var Y = t(312958);
function $(e) {
    let { projectId: l, guildId: t, returnRef: a } = e;
    (0, S.A)(l);
    let i = (function (e, l) {
            let {
                    isGuildCollaboration: t,
                    selectedRoleIds: n,
                    saving: a,
                    selectionError: i,
                    saveError: s,
                    handleFlagChange: u,
                    handleRoleSelectionChange: o,
                    flagsChanged: c,
                    rolesChanged: d,
                    revertCollaboration: f,
                    submit: h,
                } = (0, U.A)(e, l, "collaboration"),
                m = (0, A.qm)(l),
                x = r.useMemo(() => q(n, m), [m, n]),
                [g, v] = r.useState(0),
                b = r.useRef(0),
                p = r.useRef(!1),
                [j, y] = r.useState(!1),
                C = r.useCallback((e) => {
                    ((p.current = e), y(e));
                }, []),
                I = r.useCallback(() => p.current || G.has(e), [e]),
                [w, E] = r.useState(null);
            (r.useEffect(() => {
                !j && (c || d) && f();
            }, [c, j, f, d]),
                r.useEffect(() => {
                    a ||
                        g === b.current ||
                        ((b.current = g),
                        (async function () {
                            G.add(e);
                            try {
                                (await h()) != null && f();
                            } finally {
                                (G.delete(e), C(!1));
                            }
                        })());
                }, [e, f, g, a, C, h]));
            let N = r.useCallback(
                    (e) => {
                        I() || (C(!0), E(null), u(D.Zh.GUILD_COLLABORATION, e), x !== n && o(x), v((e) => e + 1));
                    },
                    [u, o, I, x, n, C],
                ),
                S = r.useCallback(
                    async (t) => {
                        if (I()) return !1;
                        (C(!0), E(null), G.add(e));
                        let n = { added: t.filter((e) => !x.includes(e)), removed: x.filter((e) => !t.includes(e)) };
                        return (
                            !(async function (t) {
                                try {
                                    t &&
                                        !(await (0, O.i)(e, () =>
                                            (async function (e, l, t) {
                                                let { added: n, removed: r } = t,
                                                    a = M.Ay.getProject(e),
                                                    i = q(a?.collaborator_role_ids ?? [], _.A.getSortedRoles(l)),
                                                    s = [
                                                        ...i.filter((e) => !r.includes(e)),
                                                        ...n.filter((e) => !i.includes(e)),
                                                    ];
                                                return (
                                                    !(s.length > 25) &&
                                                    (!!(null != a && (0, z.D)(s, a.collaborator_role_ids ?? [])) ||
                                                        (await (0, L.CW)(e, {
                                                            collaborator_role_ids: s.sort(),
                                                            ...(a?.guild_id == null ? { guild_id: l } : {}),
                                                        }),
                                                        !0))
                                                );
                                            })(e, l, n),
                                        )) &&
                                        E(B.intl.formatToPlainString(P.default["dH7+/Z"], { max: 25 }));
                                } catch {
                                    E(B.intl.string(P.default["9JPr8h"]));
                                } finally {
                                    (G.delete(e), C(!1));
                                }
                            })(await o(t)),
                            !0
                        );
                    },
                    [l, o, I, e, x, C],
                );
            return {
                collaborationEnabled: t,
                roleIds: x,
                showsManageServerDefault: t && 0 === x.length,
                saving: a || j,
                error: i ?? s ?? w,
                setCollaborationEnabled: N,
                setRoleIds: S,
            };
        })(l, t),
        { collaborationEnabled: s, saving: o, error: c } = i,
        m = r.useId(),
        x = r.useRef(null);
    return (
        r.useLayoutEffect(() => {
            let e = x.current,
                l = a.current;
            return (
                e?.focus(),
                () => {
                    e?.contains(document.activeElement) === !0 && l?.focus();
                }
            );
        }, [a]),
        (0, n.jsxs)("div", {
            ref: x,
            className: Y.nd,
            role: "dialog",
            "aria-labelledby": m,
            "aria-busy": o,
            tabIndex: -1,
            children: [
                (0, n.jsx)("div", {
                    className: u()(Y.wx, { [Y.k3]: s }),
                    children: (0, n.jsxs)(d.B, {
                        gap: 8,
                        children: [
                            (0, n.jsx)(k.A, {
                                titleId: m,
                                title: B.intl.string(P.default.zUcO9c),
                                description: B.intl.string(P.default.OFOZdo),
                                trailing: (0, n.jsx)(f.d, {
                                    label: B.intl.string(P.default.hu9tJJ),
                                    hideLabel: !0,
                                    checked: s,
                                    onChange: i.setCollaborationEnabled,
                                }),
                            }),
                            null != c
                                ? (0, n.jsx)(h.E, {
                                      variant: "body-xs/normal",
                                      color: "text-feedback-critical",
                                      role: "alert",
                                      children: c,
                                  })
                                : null,
                        ],
                    }),
                }),
                s ? (0, n.jsx)(V, { guildId: t, settings: i }) : null,
            ],
        })
    );
}
function V(e) {
    let { guildId: l, settings: t } = e,
        { roleIds: a, showsManageServerDefault: i, setRoleIds: s } = t,
        u = (0, A.qm)(l),
        o = r.useMemo(() => {
            let e = new Map(u.map((e) => [e.id, e]));
            return a.flatMap((l) => {
                let t = e.get(l);
                return null != t ? [t] : [];
            });
        }, [u, a]),
        c = r.useRef(null),
        d = r.useRef(null),
        f = r.useRef(null);
    return (
        r.useEffect(() => {
            let e = f.current;
            null != e && ((f.current = null), e.focus());
        }, [a]),
        (0, n.jsxs)("div", {
            className: Y.CJ,
            children: [
                (0, n.jsx)(X, {
                    ref: c,
                    guildId: l,
                    roleIds: a,
                    onAdd: (e) => s([...a, e]),
                    onRemove: (e) => s(a.filter((l) => l !== e)),
                }),
                (0, n.jsx)(m.Ip, {
                    className: Y.XG,
                    fade: !0,
                    children: (0, n.jsxs)("ul", {
                        ref: d,
                        className: Y.p_,
                        "aria-label": B.intl.string(P.default.TWZLHf),
                        children: [
                            (0, n.jsx)(Q, { guildId: l }),
                            i
                                ? (0, n.jsx)(el, {
                                      icon: (0, n.jsx)(ee, { color: null }),
                                      name: B.intl.string(P.default.Ukbq9W),
                                  })
                                : o.map((e) => {
                                      let l = B.intl.formatToPlainString(P.default.jzv67E, { role: e.name });
                                      return (0, n.jsx)(
                                          el,
                                          {
                                              roleId: e.id,
                                              icon: (0, n.jsx)(ee, { color: e.colorString }),
                                              name: e.name,
                                              action: (0, n.jsx)(x.m, {
                                                  text: l,
                                                  asContainer: !0,
                                                  children: (0, n.jsx)(g.K, {
                                                      "aria-label": l,
                                                      icon: v.XSmallIcon,
                                                      variant: "icon-only",
                                                      size: "sm",
                                                      onClick: () =>
                                                          (async function (e) {
                                                              let l = o.findIndex((l) => l.id === e),
                                                                  t = o[l + 1] ?? o[l - 1];
                                                              ((f.current =
                                                                  (null != t
                                                                      ? d.current?.querySelector(
                                                                            `[data-role-id="${t.id}"] button`,
                                                                        )
                                                                      : null) ?? c.current),
                                                                  (await s(a.filter((l) => l !== e))) ||
                                                                      (f.current = null));
                                                          })(e.id),
                                                  }),
                                              }),
                                          },
                                          e.id,
                                      );
                                  }),
                        ],
                    }),
                }),
            ],
        })
    );
}
function Q(e) {
    let { guildId: l } = e,
        t = (0, o.bG)([w.default], () => w.default.getCurrentUser()),
        r = (0, E.tx)(l, null, t),
        a = (0, N.xG)(t, { decoration: "auto" });
    return null == t
        ? null
        : (0, n.jsx)(el, {
              icon: (0, n.jsx)(b.eu, { size: p._3.SIZE_32, src: t.getAvatarURL(l, 32), "aria-hidden": !0 }),
              name: (0, n.jsxs)(d.B, {
                  direction: "horizontal",
                  gap: 4,
                  align: "center",
                  children: [
                      (0, n.jsx)(h.E, {
                          tag: "span",
                          variant: "body-sm/medium",
                          color: "none",
                          lineClamp: 1,
                          children: B.intl.formatToPlainString(P.default.yKH2Ha, { name: r }),
                      }),
                      (0, n.jsx)(j.CrownIcon, {
                          size: "xxs",
                          color: c.A.colors.ICON_FEEDBACK_WARNING,
                          "aria-label": B.intl.string(P.default.pOV8et),
                      }),
                  ],
              }),
              detail: a,
          });
}
function ee(e) {
    let { color: l } = e,
        t = (0, y.r)(c.A.colors.BACKGROUND_BASE_LOW).hex(),
        a = (0, o.bG)([I.Ay], () => (I.Ay.desaturateUserColors ? I.Ay.saturation : 1)),
        s = r.useMemo(
            () =>
                null != l
                    ? (function (e, l) {
                          let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
                          if (!i().valid(e) || !i().valid(l)) return null;
                          let n = i()(l).alpha(1),
                              r = i()(e).alpha(1);
                          if ((t < 1 && (r = r.set("hsl.s", r.get("hsl.s") * t)), R(r, n))) return r.hex();
                          let a = r.get("hsl.l"),
                              s = +(0.5 >= n.luminance());
                          for (let e = 0; e < 20; e++) {
                              let e = (a + s) / 2;
                              R(r.set("hsl.l", e), n) ? (s = e) : (a = e);
                          }
                          return r.set("hsl.l", s).hex();
                      })(l, t, a)
                    : null,
            [l, t, a],
        ),
        u = r.useMemo(() => (null != s ? { backgroundColor: i()(s).alpha(0.16).css() } : void 0), [s]);
    return (0, n.jsx)("div", {
        className: Y.UT,
        style: u,
        children: (0, n.jsx)(C.ShieldUserIcon, { size: "xs", color: s ?? c.A.colors.ICON_SUBTLE }),
    });
}
function el(e) {
    let { roleId: l, icon: t, name: r, detail: a, action: i } = e;
    return (0, n.jsxs)("li", {
        className: Y.nM,
        "data-role-id": l,
        children: [
            t,
            (0, n.jsxs)("div", {
                className: Y.qg,
                children: [
                    (0, n.jsx)(h.E, {
                        variant: "body-sm/medium",
                        color: "text-strong",
                        tag: "div",
                        lineClamp: 1,
                        children: r,
                    }),
                    null != a
                        ? (0, n.jsx)(h.E, { variant: "body-xs/normal", color: "text-subtle", children: a })
                        : null,
                ],
            }),
            null != i ? (0, n.jsx)("div", { className: Y.vX, children: i }) : null,
        ],
    });
}
