t.d(l, { default: () => $ });
var n = t(477900),
    r = t(582128),
    a = t(503698),
    i = t.n(a),
    s = t(855986),
    u = t(646514),
    o = t(331322),
    c = t(143129),
    d = t(834730),
    f = t(95362),
    h = t(866665),
    m = t(408278),
    x = t(789645),
    g = t(97808),
    v = t(778712),
    b = t(329177),
    p = t(602853),
    j = t(179866),
    y = t(287809),
    C = t(562153),
    I = t(427262),
    w = t(580342),
    E = t(628886),
    N = t(317525),
    A = t(644968),
    S = t(233470),
    k = t(260498),
    R = t(951178),
    _ = t(694233),
    L = t(721927),
    D = t(87594),
    M = t(817784),
    O = t(146587);
let z = new Set();
function U(e, l) {
    if (0 === l.length) return e;
    let t = new Set(l.map((e) => e.id)),
        n = e.filter((e) => t.has(e));
    return n.length === e.length ? e : n;
}
var P = t(310784),
    B = t.n(P),
    G = t(775602);
function T(e, l) {
    let t = B()(e.hex()),
        n = B().mix(l, t, 0.16, "rgb").rgb(!1);
    return [-1, 1].every((e) => {
        let l = B()(n.map((l) => Math.min(255, Math.max(0, Math.round(l + e)))));
        return B().contrast(t, l) >= 3;
    });
}
var W = t(44482),
    q = t(658675),
    K = t(265872),
    H = t(683438),
    Z = t(904363),
    F = t(932065);
function J(e, l) {
    return `${e}-${l}`;
}
function X(e) {
    let { guildId: l, roleIds: t, onAdd: a, onRemove: s, ref: u } = e,
        o = (0, Z.A)(l),
        [c, h] = r.useState(""),
        [m, x] = r.useState(!1),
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
        (t.includes(l.value) ? s(l.value) : a(l.value), h(""));
        let n = o.findIndex((e) => e.value === l.value);
        v(n >= 0 ? n : null);
    }
    function k(e) {
        if (!e.nativeEvent.isComposing)
            switch (e.key) {
                case "ArrowDown":
                case "ArrowUp":
                    var l;
                    if ((e.preventDefault(), !m)) return void x(!0);
                    ((l = "ArrowDown" === e.key ? 1 : -1),
                        0 !== E.length && v(null == N ? (l > 0 ? 0 : E.length - 1) : (N + l + E.length) % E.length));
                    return;
                case "Enter":
                    if (!m || null == N) return;
                    (e.preventDefault(), S(N), A());
                    return;
                case "Tab":
                    m && A();
                    return;
                case "Escape":
                    if (!m) return;
                    (e.preventDefault(), e.stopPropagation(), A());
                    return;
            }
    }
    function R(e) {
        (h(e), x(!0), v("" === e.trim() ? null : 0));
    }
    return (
        r.useImperativeHandle(
            u,
            () => ({
                focus() {
                    ((I.current = !0), C.current?.focus(), (I.current = !1));
                },
            }),
            [],
        ),
        r.useLayoutEffect(() => {
            let e = y.current;
            if (!m || null == e || (p(e.offsetWidth), "u" < typeof ResizeObserver)) return;
            let l = new ResizeObserver(() => p(e.offsetWidth));
            return (l.observe(e), () => l.disconnect());
        }, [m]),
        r.useLayoutEffect(() => {
            m && null != N && document.getElementById(J(j, N))?.scrollIntoView({ block: "nearest" });
        }, [m, N, j]),
        (0, n.jsx)(K.Y, {
            targetElementRef: y,
            shouldShow: m,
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
                            ? (0, n.jsx)(f.Ip, {
                                  className: F.XG,
                                  children: (0, n.jsx)("div", {
                                      id: j,
                                      role: "listbox",
                                      "aria-multiselectable": !0,
                                      "aria-label": O.intl.string(M.default.hNgDMY),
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
                                                  className: i()(F.uK, { [F.vu]: l === N }),
                                                  onClick: () => S(l),
                                                  children: [
                                                      (0, n.jsx)(W.c, {
                                                          id: e.id,
                                                          value: e.value,
                                                          label: e.label,
                                                          leading: e.leading,
                                                      }),
                                                      (0, n.jsx)("div", {
                                                          className: F.z6,
                                                          "aria-hidden": !0,
                                                          children: (0, n.jsx)(q.P, { checked: r }),
                                                      }),
                                                  ],
                                              },
                                              e.id,
                                          );
                                      }),
                                  }),
                              })
                            : (0, n.jsx)(d.E, {
                                  className: F.Ie,
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  role: "status",
                                  children: O.intl.string(M.default.LMW1ao),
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
                        placeholder: O.intl.string(M.default.L9xsqm),
                        "aria-label": O.intl.string(M.default.hNgDMY),
                        inputProps: {
                            role: "combobox",
                            "aria-expanded": m,
                            "aria-controls": m && E.length > 0 ? j : void 0,
                            "aria-autocomplete": "list",
                            "aria-activedescendant": m && null != N ? J(j, N) : void 0,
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
    (0, w.A)(l);
    let s = (function (e, l) {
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
                } = (0, D.A)(e, l, "collaboration"),
                m = (0, A.qm)(l),
                x = r.useMemo(() => U(n, m), [m, n]),
                g = r.useMemo(() => {
                    let e = new Map(m.map((e) => [e.id, e]));
                    return x.flatMap((l) => {
                        let t = e.get(l);
                        return null != t ? [t] : [];
                    });
                }, [m, x]),
                [v, b] = r.useState(0),
                p = r.useRef(0),
                j = r.useRef(!1),
                [y, C] = r.useState(!1),
                I = r.useCallback((e) => {
                    ((j.current = e), C(e));
                }, []),
                w = r.useCallback(() => j.current || z.has(e), [e]),
                [E, P] = r.useState(null);
            (r.useEffect(() => {
                !y && (c || d) && f();
            }, [c, y, f, d]),
                r.useEffect(() => {
                    a ||
                        v === p.current ||
                        ((p.current = v),
                        (async function () {
                            z.add(e);
                            try {
                                (await h()) != null && f();
                            } finally {
                                (z.delete(e), I(!1));
                            }
                        })());
                }, [e, f, v, a, I, h]));
            let B = r.useCallback(
                    (e) => {
                        w() || (I(!0), P(null), u(R.Zh.GUILD_COLLABORATION, e), x !== n && o(x), b((e) => e + 1));
                    },
                    [u, o, w, x, n, I],
                ),
                G = r.useCallback(
                    async (t) => {
                        if (w()) return !1;
                        (I(!0), P(null), z.add(e));
                        let n = { added: t.filter((e) => !x.includes(e)), removed: x.filter((e) => !t.includes(e)) };
                        return (
                            !(async function (t) {
                                try {
                                    t &&
                                        !(await (0, _.i)(e, () =>
                                            (async function (e, l, t) {
                                                let { added: n, removed: r } = t,
                                                    a = k.Ay.getProject(e),
                                                    i = U(a?.collaborator_role_ids ?? [], N.A.getSortedRoles(l)),
                                                    s = [
                                                        ...i.filter((e) => !r.includes(e)),
                                                        ...n.filter((e) => !i.includes(e)),
                                                    ];
                                                return (
                                                    !(s.length > 25) &&
                                                    (!!(null != a && (0, L.D)(s, a.collaborator_role_ids ?? [])) ||
                                                        (await (0, S.CW)(e, {
                                                            collaborator_role_ids: s.sort(),
                                                            ...(a?.guild_id == null ? { guild_id: l } : {}),
                                                        }),
                                                        !0))
                                                );
                                            })(e, l, n),
                                        )) &&
                                        P(O.intl.formatToPlainString(M.default["dH7+/Z"], { max: 25 }));
                                } catch {
                                    P(O.intl.string(M.default["9JPr8h"]));
                                } finally {
                                    (z.delete(e), I(!1));
                                }
                            })(await o(t)),
                            !0
                        );
                    },
                    [l, o, w, e, x, I],
                );
            return {
                collaborationEnabled: t,
                roleIds: x,
                roles: g,
                showsManageServerDefault: t && 0 === x.length,
                saving: a || y,
                error: i ?? s ?? E,
                setCollaborationEnabled: B,
                setRoleIds: G,
            };
        })(l, t),
        { collaborationEnabled: u, saving: f, error: h } = s,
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
            "aria-busy": f,
            tabIndex: -1,
            children: [
                (0, n.jsx)("div", {
                    className: i()(Y.wx, { [Y.k3]: u }),
                    children: (0, n.jsxs)(o.B, {
                        gap: 8,
                        children: [
                            (0, n.jsx)(E.A, {
                                titleId: m,
                                title: O.intl.string(M.default.zUcO9c),
                                description: O.intl.string(M.default.OFOZdo),
                                trailing: (0, n.jsx)(c.d, {
                                    label: O.intl.string(M.default.hu9tJJ),
                                    hideLabel: !0,
                                    checked: u,
                                    onChange: s.setCollaborationEnabled,
                                }),
                            }),
                            null != h
                                ? (0, n.jsx)(d.E, {
                                      variant: "body-xs/normal",
                                      color: "text-feedback-critical",
                                      role: "alert",
                                      children: h,
                                  })
                                : null,
                        ],
                    }),
                }),
                u ? (0, n.jsx)(V, { guildId: t, settings: s }) : null,
            ],
        })
    );
}
function V(e) {
    let { guildId: l, settings: t } = e,
        { roleIds: a, roles: i, showsManageServerDefault: s, setRoleIds: u } = t,
        o = r.useRef(null),
        c = r.useRef(null),
        d = r.useRef(null);
    return (
        r.useEffect(() => {
            let e = d.current;
            null != e && ((d.current = null), e.focus());
        }, [a]),
        (0, n.jsxs)("div", {
            className: Y.CJ,
            children: [
                (0, n.jsx)(X, {
                    ref: o,
                    guildId: l,
                    roleIds: a,
                    onAdd: (e) => u([...a, e]),
                    onRemove: (e) => u(a.filter((l) => l !== e)),
                }),
                (0, n.jsx)(f.Ip, {
                    className: Y.XG,
                    fade: !0,
                    children: (0, n.jsxs)("ul", {
                        ref: c,
                        className: Y.p_,
                        "aria-label": O.intl.string(M.default.TWZLHf),
                        children: [
                            (0, n.jsx)(Q, { guildId: l }),
                            s
                                ? (0, n.jsx)(el, {
                                      icon: (0, n.jsx)(ee, { color: null }),
                                      name: O.intl.string(M.default.Ukbq9W),
                                  })
                                : i.map((e) => {
                                      let l = O.intl.formatToPlainString(M.default.jzv67E, { role: e.name });
                                      return (0, n.jsx)(
                                          el,
                                          {
                                              roleId: e.id,
                                              icon: (0, n.jsx)(ee, { color: e.colorString }),
                                              name: e.name,
                                              action: (0, n.jsx)(h.m, {
                                                  text: l,
                                                  asContainer: !0,
                                                  children: (0, n.jsx)(m.K, {
                                                      "aria-label": l,
                                                      icon: x.XSmallIcon,
                                                      variant: "icon-only",
                                                      size: "sm",
                                                      onClick: () =>
                                                          (async function (e) {
                                                              let l = i.findIndex((l) => l.id === e),
                                                                  t = i[l + 1] ?? i[l - 1];
                                                              ((d.current =
                                                                  (null != t
                                                                      ? c.current?.querySelector(
                                                                            `[data-role-id="${t.id}"] button`,
                                                                        )
                                                                      : null) ?? o.current),
                                                                  (await u(a.filter((l) => l !== e))) ||
                                                                      (d.current = null));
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
        t = (0, s.bG)([y.default], () => y.default.getCurrentUser()),
        r = (0, C.tx)(l, null, t),
        a = (0, I.xG)(t, { decoration: "auto" });
    return null == t
        ? null
        : (0, n.jsx)(el, {
              icon: (0, n.jsx)(g.eu, { size: v._3.SIZE_32, src: t.getAvatarURL(l, 32), "aria-hidden": !0 }),
              name: (0, n.jsxs)(o.B, {
                  direction: "horizontal",
                  gap: 4,
                  align: "center",
                  children: [
                      (0, n.jsx)(d.E, {
                          tag: "span",
                          variant: "body-sm/medium",
                          color: "none",
                          lineClamp: 1,
                          children: O.intl.formatToPlainString(M.default.yKH2Ha, { name: r }),
                      }),
                      (0, n.jsx)(b.CrownIcon, {
                          size: "xxs",
                          color: u.A.colors.ICON_FEEDBACK_WARNING,
                          "aria-label": O.intl.string(M.default.pOV8et),
                      }),
                  ],
              }),
              detail: a,
          });
}
function ee(e) {
    let l,
        { color: t } = e,
        a = (0, p.r)(u.A.colors.BACKGROUND_BASE_LOW).hex(),
        i =
            ((l = (0, s.bG)([G.Ay], () => (G.Ay.desaturateUserColors ? G.Ay.saturation : 1))),
            r.useMemo(() => {
                let e =
                    null != t
                        ? (function (e, l) {
                              let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
                              if (!B().valid(e) || !B().valid(l)) return null;
                              let n = B()(l).alpha(1),
                                  r = B()(e).alpha(1);
                              if ((t < 1 && (r = r.set("hsl.s", r.get("hsl.s") * t)), T(r, n))) return r.hex();
                              let a = r.get("hsl.l"),
                                  i = +(0.5 >= n.luminance());
                              for (let e = 0; e < 20; e++) {
                                  let e = (a + i) / 2;
                                  T(r.set("hsl.l", e), n) ? (i = e) : (a = e);
                              }
                              return r.set("hsl.l", i).hex();
                          })(t, a, l)
                        : null;
                return null != e ? { icon: e, circle: B()(e).alpha(0.16).css() } : null;
            }, [t, a, l]));
    return (0, n.jsx)("div", {
        className: Y.UT,
        style: null != i ? { backgroundColor: i.circle } : void 0,
        children: (0, n.jsx)(j.ShieldUserIcon, { size: "xs", color: i?.icon ?? u.A.colors.ICON_SUBTLE }),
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
                    (0, n.jsx)(d.E, {
                        variant: "body-sm/medium",
                        color: "text-strong",
                        tag: "div",
                        lineClamp: 1,
                        children: r,
                    }),
                    null != a
                        ? (0, n.jsx)(d.E, { variant: "body-xs/normal", color: "text-subtle", children: a })
                        : null,
                ],
            }),
            null != i ? (0, n.jsx)("div", { className: Y.vX, children: i }) : null,
        ],
    });
}
