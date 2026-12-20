var n = l(477900),
    t = l(582128),
    s = l(503698),
    r = l.n(s),
    i = l(612324),
    u = l(194261),
    o = l(173936),
    c = l(998445),
    d = l(641668),
    b = l(452027),
    p = l(601973),
    h = l(44482),
    v = l(834730),
    f = l(771871),
    x = l(334414),
    k = l(146587),
    m = l(623477);
let g = { collaborators: u.LockIcon, link: o.LinkIcon, public: c.GlobeEarthIcon };
function I() {}
l.d(
    a,
    {},
    {
        A: function (e) {
            let { options: a, value: l, loading: s = !1, disabled: u = !1, helperText: o, onChange: c } = e,
                C = u || s,
                {
                    isOpen: D,
                    setIsOpen: j,
                    refs: y,
                    floatingStyles: M,
                    getReferenceProps: w,
                    getFloatingProps: N,
                    transitionStyles: T,
                } = (0, d.G)(),
                E = t.useId(),
                A = t.useId(),
                $ = t.useRef(null),
                R = t.useRef(null),
                q = (0, i.A)(R, y.setReference),
                [B, G] = t.useState(0),
                K = a.findIndex((e) => e.value === l),
                L = K >= 0 ? a[K] : null,
                O = D && !C;
            function P(e) {
                return `${E}-option-${e}`;
            }
            let S = t.useCallback(
                    (e) => {
                        (G(e), j(!0), $.current?.focus());
                    },
                    [j],
                ),
                U = t.useCallback(() => {
                    (j(!1), $.current?.focus());
                }, [j]),
                W = t.useCallback(
                    (e) => {
                        let n = a[e];
                        (U(), null != n && n.value !== l && c(n.value));
                    },
                    [a, l, c, U],
                ),
                _ = t.useCallback(() => {
                    C || (O ? U() : S(Math.max(K, 0)));
                }, [C, O, U, S, K]),
                F = t.useCallback(
                    (e) => {
                        if (C || 0 === a.length) return;
                        let l = a.length - 1;
                        switch (e.key) {
                            case "ArrowDown":
                                (e.preventDefault(), O ? G((e) => Math.min(e + 1, l)) : S(Math.max(K, 0)));
                                break;
                            case "ArrowUp":
                                (e.preventDefault(), O ? G((e) => Math.max(e - 1, 0)) : S(Math.max(K, 0)));
                                break;
                            case "Home":
                                (e.preventDefault(), O ? G(0) : S(0));
                                break;
                            case "End":
                                (e.preventDefault(), O ? G(l) : S(l));
                                break;
                            case "Enter":
                            case " ":
                                (e.preventDefault(), e.stopPropagation(), O ? W(B) : S(Math.max(K, 0)));
                                break;
                            case "Escape":
                                O && (e.preventDefault(), e.stopPropagation(), U());
                                break;
                            case "Tab":
                                O && j(!1);
                        }
                    },
                    [C, a.length, O, S, K, W, B, U, j],
                ),
                H = t.useCallback(
                    (e) => {
                        O && 0 === e.button && e.preventDefault();
                    },
                    [O],
                ),
                V = t.useCallback(
                    (e) => {
                        R.current?.contains(e.relatedTarget) !== !0 && D && j(!1);
                    },
                    [D, j],
                );
            return (0, n.jsx)(b.D, {
                label: k.intl.string(x.default.SOmT0e),
                helperText: o,
                disabled: C,
                children: (e) =>
                    (0, n.jsxs)("div", {
                        ref: R,
                        children: [
                            (0, n.jsx)(p.p, {
                                ref: q,
                                disabled: C,
                                loading: s,
                                fullWidth: !0,
                                isOpen: O,
                                isInert: C,
                                hasValue: null != L,
                                handleToggle: _,
                                handleClear: I,
                                ...w(),
                                children: (0, n.jsx)("button", {
                                    ref: $,
                                    id: e.controlId,
                                    type: "button",
                                    role: "combobox",
                                    className: m.hZ,
                                    disabled: C,
                                    "aria-haspopup": "listbox",
                                    "aria-expanded": O,
                                    "aria-controls": O ? E : void 0,
                                    "aria-activedescendant": O ? P(B) : void 0,
                                    "aria-labelledby": null != e.labelId ? `${e.labelId} ${A}` : A,
                                    "aria-describedby": e.describedById,
                                    onClick: _,
                                    onMouseDown: H,
                                    onKeyDown: F,
                                    onBlur: V,
                                    children: (0, n.jsx)("span", {
                                        id: A,
                                        className: m.Uq,
                                        children:
                                            null == L || s
                                                ? (0, n.jsx)(v.E, {
                                                      variant: "body-md/normal",
                                                      color: "text-subtle",
                                                      lineClamp: 1,
                                                      className: m.qf,
                                                      children: s ? k.intl.string(x.default["2hi1uN"]) : null,
                                                  })
                                                : (0, n.jsx)(h.c, {
                                                      id: L.value,
                                                      value: L.value,
                                                      label: L.label,
                                                      leading: g[L.value],
                                                      inInput: !0,
                                                  }),
                                    }),
                                }),
                            }),
                            O
                                ? (0, n.jsx)("div", {
                                      ref: y.setFloating,
                                      className: m.Wm,
                                      ...N(),
                                      style: { ...M, ...T },
                                      children: (0, n.jsx)("div", {
                                          id: E,
                                          role: "listbox",
                                          "aria-labelledby": e.labelId,
                                          className: m.yt,
                                          children: a.map((e, a) => {
                                              let t = e.value === l;
                                              return (0, n.jsx)(
                                                  "div",
                                                  {
                                                      id: P(a),
                                                      role: "option",
                                                      tabIndex: -1,
                                                      "aria-selected": t,
                                                      className: r()(m.uK, { [m.vu]: a === B }),
                                                      onMouseDown: (e) => e.preventDefault(),
                                                      onMouseMove: () => G(a),
                                                      onClick: () => W(a),
                                                      children: (0, n.jsx)(h.c, {
                                                          id: e.value,
                                                          value: e.value,
                                                          label: e.label,
                                                          description: e.description,
                                                          leading: g[e.value],
                                                          trailing: (0, n.jsx)(f.T, { checked: t, disabled: !1 }),
                                                      }),
                                                  },
                                                  e.value,
                                              );
                                          }),
                                      }),
                                  })
                                : null,
                        ],
                    }),
            });
        },
    },
);
