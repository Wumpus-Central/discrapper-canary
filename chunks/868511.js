var i = n(477900),
    s = n(582128),
    l = n(855986),
    r = n(404938),
    a = n(683071),
    o = n(95477),
    u = n(691885),
    c = n(271866),
    d = n(956518),
    g = n(235986),
    m = n(147964),
    A = n(146587),
    E = n(479381),
    S = n(221851);
let h = /^\d+$|^$/;
n.d(
    t,
    {},
    {
        A: function (e) {
            let { onClose: t, transitionState: n } = e,
                {
                    authorizedApplicationId: f,
                    authorizationError: p,
                    authorizing: b,
                } = (0, l.cf)([m.A], () => ({
                    authorizedApplicationId: m.A.testModeApplicationId,
                    authorizationError: m.A.error,
                    authorizing: m.A.isFetchingAuthorization,
                })),
                [T, x] = s.useState(f ?? ""),
                [I, _] = s.useState("8080"),
                [y, N] = s.useState("localhost"),
                C = h.test(T);
            s.useEffect(() => c.SH, []);
            let v = null != f && f === T,
                j = v
                    ? function () {
                          (c.cL(), x(""), N(null));
                      }
                    : async function () {
                          c.SH();
                          let e = (function (e, t, n) {
                              if (null == e) return null;
                              switch (e) {
                                  case "localhost":
                                      return `https://localhost:${t}`;
                                  case "proxy":
                                      return (0, d.Ay)(n);
                              }
                          })(y, I, T);
                          null != (await c.q1(T, e)) && t();
                      },
                O = s.useMemo(
                    () => [
                        {
                            loading: b,
                            disabled: !C || 0 === T.length || ("localhost" === y && 0 === I.length),
                            variant: v ? "critical-primary" : "active",
                            text: v ? A.intl.string(A.t.d6TR3I) : A.intl.string(A.t.qwuK5I),
                            onClick: j,
                        },
                    ],
                    [T.length, b, v, C, I.length, j, y],
                );
            return (0, i.jsxs)(r.a, {
                title: A.intl.string(A.t.f8fzky),
                subtitle: A.intl.string(A.t.a6Vill),
                actions: O,
                onClose: t,
                transitionState: n,
                children: [
                    null == p
                        ? null
                        : (0, i.jsx)("div", {
                              className: S.SX,
                              children: (0, i.jsx)(a.w, { type: "critical", message: p, role: "alert" }),
                          }),
                    (0, i.jsxs)(g.A, {
                        direction: g.A.Direction.VERTICAL,
                        align: g.A.Align.START,
                        children: [
                            (0, i.jsx)("div", {
                                className: E.I,
                                children: (0, i.jsx)(o.k, {
                                    label: A.intl.string(A.t.P6TzgI),
                                    required: !0,
                                    value: T,
                                    maxLength: 19,
                                    error: C ? null : A.intl.string(A.t.gPNgKO),
                                    onChange: function (e) {
                                        x(e);
                                    },
                                    disabled: b,
                                }),
                            }),
                            (0, i.jsx)("div", {
                                className: E.I,
                                children: (0, i.jsx)(u.l, {
                                    selectionMode: "single",
                                    label: A.intl.string(A.t["/GTqXG"]),
                                    disabled: !C || "" === T,
                                    value: y,
                                    options: [
                                        { value: "localhost", label: A.intl.string(A.t["+Y9Y6r"]), id: "localhost" },
                                        { value: "proxy", label: A.intl.string(A.t.uaksyW), id: "proxy" },
                                    ],
                                    onSelectionChange: function (e) {
                                        N(e);
                                    },
                                    placeholder: "URL Origin Type",
                                }),
                            }),
                            "localhost" !== y
                                ? null
                                : (0, i.jsx)("div", {
                                      className: E.I,
                                      children: (0, i.jsx)(o.k, {
                                          required: !0,
                                          label: A.intl.string(A.t.fF4zxq),
                                          value: I,
                                          maxLength: 5,
                                          onChange: (e) => _(e),
                                          disabled: b,
                                      }),
                                  }),
                        ],
                    }),
                ],
            });
        },
    },
);
