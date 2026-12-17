l.d(t, { A: () => Z });
var n = l(477900),
    i = l(582128),
    r = l(855986),
    a = l(858899),
    s = l(691885),
    u = l(150934),
    o = l(103557),
    d = l(95477),
    c = l(834730),
    f = l(43990),
    p = l(289873),
    h = l(534514),
    m = l(890497),
    g = l(300344),
    v = l(614733),
    b = l(904363),
    y = l(347941),
    x = l(225446),
    j = l(536593),
    k = l(633636),
    A = l(383668),
    w = l(442331),
    _ = l(661095),
    S = l(743082),
    E = l(512976);
function C(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return e?.required === !0 && ("secret" !== e.type || !t);
}
var P = l(513425),
    I = l(596556),
    T = l(258576),
    N = l(146587),
    L = l(44252),
    M = l(950902),
    D = l(331322),
    $ = l(782973);
l(321073);
var O = l(896170),
    q = l(273626),
    R = l(787763),
    G = l(760751);
let U = ["label", "description"];
function F(e) {
    let t,
        l,
        a,
        { value: s, onChange: u, maxOptionsVisible: o = 6, ...d } = e,
        { allOptions: c, runningIds: f } =
            (i.useEffect(() => {
                q.A.getDetectableGames();
            }, []),
            (t = (0, r.bG)([G.A], () => G.A.games)),
            (l = (0, r.bG)([R.Ay], () =>
                R.Ay.getRunningGames()
                    .flatMap((e) => (null != e.id ? [e.id] : []))
                    .join(","),
            )),
            (a = i.useMemo(() => {
                let e = new Set(),
                    l = [];
                for (let n of t)
                    e.has(n.id) ||
                        (e.add(n.id),
                        l.push({
                            id: n.id,
                            value: n.id,
                            label: n.name,
                            description: n.aliases.length > 0 ? n.aliases.join(", ") : void 0,
                        }));
                return l;
            }, [t])),
            i.useMemo(() => ({ allOptions: a, runningIds: l.split(",") }), [a, l])),
        [p, h] = i.useState(""),
        g = i.useMemo(() => {
            let e, t, l, n;
            return (
                (e = new Set(s)),
                (l = new Set(
                    (t =
                        "" === p.trim()
                            ? c.filter((t) => e.has(t.value) || f.includes(t.value))
                            : (0, O.Ht)([...c], p, { keys: U }).slice(0, 50)).map((e) => e.value),
                )),
                (n = s
                    .filter((e) => !l.has(e))
                    .map((e) => c.find((t) => t.value === e) ?? { id: e, value: e, label: e })),
                (0, M.U5)([...t, ...n], s)
            );
        }, [c, p, f, s]);
    return (0, n.jsx)(m.Z, {
        ...d,
        selectionMode: "multiple",
        wrapTags: !0,
        fullWidth: !0,
        value: [...s],
        options: g,
        maxOptionsVisible: o,
        customMatchSorter: H,
        onQueryChange: (e) => h(e.target.value),
        onSelectionChange: (e) => {
            (h(""), u(e));
        },
    });
}
function H(e) {
    return e;
}
function B(e) {
    let {
            def: t,
            heading: l,
            hint: r,
            value: a,
            pickingEmpty: s,
            disabled: o,
            onChange: d,
            onPickingEmptyChange: f,
        } = e,
        p = i.useMemo(() => (Array.isArray(a) ? a : []), [a]),
        h = Array.isArray(a) && 0 === a.length && !s,
        m = i.useId(),
        g = t.key === $.B;
    return (0, n.jsxs)(D.B, {
        gap: 8,
        role: "group",
        "aria-label": t.label,
        "data-conjure-game-setting": t.key,
        children: [
            g
                ? (0, n.jsx)(c.E, {
                      variant: "body-sm/normal",
                      color: "text-default",
                      children: N.intl.string(T.default.cqWCNY),
                  })
                : l,
            (0, n.jsx)(F, {
                label: t.label,
                hideLabel: g || null != l,
                placeholder: N.intl.string(T.default["74Afoq"]),
                value: p,
                disabled: o,
                "aria-invalid": s,
                "aria-errormessage": s ? m : void 0,
                onChange: (e) => {
                    (f(0 === e.length), d(e));
                },
            }),
            s
                ? (0, n.jsx)(c.E, {
                      id: m,
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: N.intl.string(T.default["/++Pf+"]),
                  })
                : null,
            (0, n.jsx)(u.S, {
                label: N.intl.string(g ? T.default.dbuk9m : T.default["4I6yiG"]),
                checked: h,
                disabled: o,
                onChange: (e) => {
                    (f(!e), d([]));
                },
            }),
            g || null == r ? null : (0, n.jsx)(A.A, { text: r, variant: "body-xs/normal", color: "text-muted" }),
        ],
    });
}
var W = l(183265);
let K = { values: {}, secrets: {} };
function Z(e) {
    let {
            projectId: t,
            scopeKeys: l,
            note: m,
            notifyAgent: g = !1,
            isPreview: v = !1,
            onSaved: b,
            locked: D = !1,
            saveTimeoutMs: $,
            children: O,
        } = e,
        q = (0, r.bG)([w.A], () => w.A.getSettings(t)),
        [R, G] = i.useState(K),
        U = JSON.stringify(q?.values ?? null),
        [F, H] = i.useState({ storedKey: U, settings: q });
    if (F.storedKey !== U) {
        H({ storedKey: U, settings: q });
        let e = F.settings,
            t = null != e && null != q ? { ...e, schema: q.schema } : e,
            l = Object.entries(R.values).filter((e) => {
                let [l, n] = e;
                return !(0, _.L8)(t, l, n);
            });
        l.length !== Object.keys(R.values).length && G({ ...R, values: Object.fromEntries(l) });
    }
    let [Z, z] = i.useState({}),
        [V, Y] = i.useState(!1),
        J = V || D,
        [Q, ee] = i.useState(!1),
        et = i.useRef(0),
        [el, en] = i.useState(!1),
        [ei, er] = i.useState(null),
        ea = i.useId(),
        es = i.useId(),
        [eu, eo] = i.useState({}),
        ed = i.useCallback((e, t) => {
            eo((l) => (l[e] === t ? l : { ...l, [e]: t }));
        }, []),
        ec = i.useCallback(
            (e, t) => {
                (ee(!1),
                    er((t) => (t === e ? null : t)),
                    G((l) => {
                        if (!(0, _.OD)(q, e, t)) return { ...l, values: { ...l.values, [e]: t } };
                        let { [e]: n, ...i } = l.values;
                        return { ...l, values: i };
                    }));
            },
            [q],
        ),
        ef = i.useCallback((e, t) => {
            (ee(!1), G((l) => ({ ...l, secrets: { ...l.secrets, [e]: t } })));
        }, []),
        ep = i.useMemo(() => q?.schema ?? [], [q]),
        eh = (0, M.Tj)(t, v);
    function em(e) {
        return R.values[e.key] ?? q?.values[e.key];
    }
    let eg = i.useMemo(
            () =>
                (q?.secrets ?? []).map((e) => ({ ...e, def: ep.find((t) => t.key === e.name && "secret" === t.type) })),
            [ep, q],
        ),
        ev = ep.filter((e) => "secret" !== e.type),
        eb = new Map(eg.map((e) => [e.name, e])),
        ey = (0, E.CK)(l).filter((e) => ev.some((t) => t.key === e) || eb.has(e)),
        ex = ey.length > 0,
        ej = null == q ? null : (0, E.Nx)(ey, q),
        ek = i.useMemo(() => {
            let e = {};
            for (let [t, l] of Object.entries(R.secrets)) "" !== l.trim() && (e[t] = l.trim());
            return { ...(0, _.DG)(q, R.values), ...(0, _.mU)(ep, e) };
        }, [R, ep, q]),
        eA = ex && null != q ? (0, L.ue)(ey, q, { values: R.values, secrets: R.secrets }) : null,
        ew = (0, L.eX)((eA ?? []).filter((e) => e.needed).map((e) => e.label));
    function e_(e) {
        let t = ex ? (0, L.q9)(e, R.values[e.key]) : null;
        if (null != t)
            return "min" === t.kind
                ? N.intl.formatToPlainString(T.default.kDApFd, { min: t.min })
                : "max" === t.kind
                  ? N.intl.formatToPlainString(T.default["5ft/Ii"], { max: t.max })
                  : N.intl.string(T.default["0A2STI"]);
    }
    let eS = (ej?.valueKeys ?? []).map((e) => ev.find((t) => t.key === e)).find((e) => null != e && null != e_(e)),
        eE = null == eS ? null : eS.key,
        eC = null != eE,
        eP = ep.some((e) => "game" === e.type && !0 === eu[e.key]),
        eI = (null != ek.values || null != ek.secrets || eC) && !eP,
        eT = i.useCallback(async () => {
            if (eP) return !1;
            if (null != eE) return (en(!0), er(eE), document.getElementById(`${ea}-${eE}`)?.focus(), !1);
            if (!eI || V) return !0;
            (Y(!0), ee(!1));
            let e = ++et.current,
                l = "" !== ew;
            function n(e) {
                (!(function (e, t) {
                    let { rebuildRequired: l, notifyAgent: n, incomplete: i = !1 } = t;
                    n || P.A.hasPendingSettingsRequest(e)
                        ? i || (0, I.dv)(e, N.intl.string(T.default["08bsJL"]), void 0, { queueBehindTurn: !0 })
                        : l && (0, S.ss)(e);
                })(t, { rebuildRequired: e, notifyAgent: g, incomplete: l }),
                    l
                        ? (0, a.P0)({
                              text: N.intl.formatToPlainString(T.default["xfz7+k"], { items: ew }),
                              variant: "success",
                          })
                        : b?.());
            }
            let i = (0, S.nU)(t, ek);
            try {
                let t = await (0, j.W)(i, $ ?? null);
                if (!t.answered)
                    return (
                        (0, j.a)(i, (t) => {
                            let { rebuildRequired: l } = t;
                            et.current === e &&
                                (n(l),
                                G((e) =>
                                    (function (e, t) {
                                        function l(e, t) {
                                            return Object.fromEntries(
                                                Object.entries(e).filter((e) => {
                                                    let [l, n] = e;
                                                    return !(l in t) || t[l] !== n;
                                                }),
                                            );
                                        }
                                        return { values: l(e.values, t.values), secrets: l(e.secrets, t.secrets) };
                                    })(e, R),
                                ),
                                z((e) =>
                                    Object.fromEntries(
                                        Object.entries(e).filter((e) => {
                                            let [t] = e;
                                            return !(t in R.secrets);
                                        }),
                                    ),
                                ),
                                ee(!1));
                        }),
                        ee(!0),
                        !1
                    );
                return (n(t.value.rebuildRequired), G(K), z({}), en(!1), !0);
            } catch {
                return (ee(!0), !1);
            } finally {
                Y(!1);
            }
        }, [eI, eE, R, ea, eP, g, b, t, $, V, ew, ek]);
    function eN(e) {
        let t = [
            e?.hint != null && "" !== e.hint ? e.hint : void 0,
            e?.requires_rebuild === !0 ? N.intl.string(T.default["4kCM6H"]) : void 0,
            e?.type === "secret" && null != e.hosts && e.hosts.length > 0
                ? N.intl.formatToPlainString(T.default.Ww9HFO, { hosts: e.hosts.join(", ") })
                : void 0,
        ].filter((e) => null != e);
        return 0 === t.length ? void 0 : t.join(" ");
    }
    function eL(e) {
        return !0 === e.requires_rebuild ? N.intl.string(T.default["4kCM6H"]) : void 0;
    }
    function eM(e) {
        let l = (function (e) {
                if (ex)
                    return (0, n.jsx)(k.A, {
                        fieldId: `${ea}-${e.key}`,
                        label: e.label,
                        help: e.hint,
                        labelsInput: !1,
                        optional: !C(e),
                    });
            })(e),
            i = eN(e),
            r = null == l ? i : eL(e),
            a = e.key;
        if ("select" === e.type) {
            let t = em(e),
                i = (e.options ?? []).map((e) => ({ id: e.value, label: e.label, value: e.value }));
            return (0, n.jsxs)(
                "div",
                {
                    className: null == l ? W._6 : W.qs,
                    children: [
                        l,
                        !0 === e.multiple
                            ? (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: i,
                                  value: Array.isArray(t) ? t : [],
                                  onSelectionChange: (e) => ec(a, e),
                                  selectionMode: "multiple",
                                  wrapTags: !0,
                                  disabled: J,
                                  fullWidth: !0,
                              })
                            : (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: i,
                                  value: "string" == typeof t ? t : void 0,
                                  onSelectionChange: (e) => ec(a, e),
                                  selectionMode: "single",
                                  disabled: J,
                                  fullWidth: !0,
                              }),
                        null != r ? (0, n.jsx)(A.A, { text: r, variant: "body-xs/normal", color: "text-muted" }) : null,
                    ],
                },
                a,
            );
        }
        return "checkbox" === e.type
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: W._6,
                      children: [
                          (0, n.jsx)(u.S, {
                              label: e.label,
                              checked: !0 === em(e),
                              onChange: (e) => ec(a, e),
                              disabled: J,
                          }),
                          null != i
                              ? (0, n.jsx)(A.A, {
                                    text: i,
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    shortLinks: ex,
                                })
                              : null,
                      ],
                  },
                  a,
              )
            : "game" === e.type
              ? (0, n.jsx)(
                    B,
                    {
                        def: e,
                        heading: l,
                        hint: r,
                        value: em(e),
                        pickingEmpty: !0 === eu[e.key],
                        disabled: J,
                        onChange: (t) => ec(e.key, t),
                        onPickingEmptyChange: (t) => ed(e.key, t),
                    },
                    e.key,
                )
              : "channel" === e.type || "role" === e.type || "user" === e.type
                ? (0, n.jsx)(
                      X,
                      {
                          projectId: t,
                          isPreview: v,
                          guildId: eh,
                          def: e,
                          heading: l,
                          hint: r,
                          value: em(e),
                          disabled: J,
                          onChange: (e) => ec(a, e),
                          fallback: eD(e, i),
                      },
                      a,
                  )
                : eD(e, i);
    }
    function eD(e, t) {
        let l = e.key,
            i = em(e);
        if (ex) {
            let t = `${ea}-${l}`,
                r = C(e),
                a = null != e.hint && "" !== e.hint,
                { markId: s, helpId: u } = (0, k.x)(t),
                c = [r ? null : s, a ? u : null].filter((e) => null != e).join(" "),
                f = {
                    id: t,
                    name: e.key,
                    required: r,
                    "aria-describedby": "" === c ? void 0 : c,
                    helperText: eL(e),
                    onChange: (e) => ec(l, e),
                    disabled: J,
                };
            return (0, n.jsxs)(
                "div",
                {
                    className: W.qs,
                    children: [
                        (0, n.jsx)(k.A, { fieldId: t, label: e.label, help: e.hint, optional: !r }),
                        !0 === e.multiline
                            ? (0, n.jsx)(o.f, {
                                  ...f,
                                  value: "string" == typeof i ? i : "",
                                  rows: 6,
                                  maxRows: 15,
                                  autosize: !0,
                              })
                            : (0, n.jsx)(d.k, {
                                  ...f,
                                  autoComplete: "off",
                                  error: el ? e_(e) : void 0,
                                  value: Array.isArray(i) ? i.join(", ") : null == i ? "" : String(i),
                                  fullWidth: !0,
                                  ...("number" === e.type
                                      ? { type: "number", min: e.min, max: e.max, step: e.step }
                                      : {}),
                              }),
                    ],
                },
                l,
            );
        }
        return !0 === e.multiline
            ? (0, n.jsx)(
                  o.f,
                  {
                      label: e.label,
                      helperText: t,
                      required: C(e),
                      value: "string" == typeof i ? i : "",
                      onChange: (e) => ec(l, e),
                      disabled: J,
                      rows: 6,
                      maxRows: 15,
                      autosize: !0,
                  },
                  l,
              )
            : (0, n.jsxs)(
                  "div",
                  {
                      className: W._6,
                      children: [
                          (0, n.jsx)(d.k, {
                              label: e.label,
                              name: e.key,
                              autoComplete: "off",
                              required: C(e),
                              value: Array.isArray(i) ? i.join(", ") : null == i ? "" : String(i),
                              onChange: (e) => ec(l, e),
                              disabled: J,
                              fullWidth: !0,
                              ...("number" === e.type ? { type: "number", min: e.min, max: e.max, step: e.step } : {}),
                          }),
                          null != t
                              ? (0, n.jsx)(A.A, { text: t, variant: "body-xs/normal", color: "text-muted" })
                              : null,
                      ],
                  },
                  l,
              );
    }
    function e$(e) {
        let t = e.def?.label ?? e.name;
        if (ex)
            return (0, n.jsx)(
                y.A,
                {
                    fieldId: `${ea}-${e.name}`,
                    name: e.name,
                    label: t,
                    help: e.def?.hint,
                    hosts: e.def?.hosts,
                    stored: e.set,
                    replacing: !0 === Z[e.name],
                    onReplace: () => z((t) => ({ ...t, [e.name]: !0 })),
                    required: e.def?.required === !0,
                    value: R.secrets[e.name] ?? "",
                    onChange: (t) => ef(e.name, t),
                    disabled: J,
                },
                e.name,
            );
        let l = eN(e.def);
        return e.set && !0 !== Z[e.name]
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: W.tx,
                      children: [
                          (0, n.jsxs)("div", {
                              className: W.DE,
                              children: [
                                  (0, n.jsx)(c.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                                  (0, n.jsx)(c.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      tag: "span",
                                      children:
                                          "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
                                  }),
                                  null != l
                                      ? (0, n.jsx)(A.A, { text: l, variant: "body-xs/normal", color: "text-muted" })
                                      : null,
                              ],
                          }),
                          (0, n.jsx)(f.$, {
                              variant: "secondary",
                              size: "sm",
                              text: N.intl.string(T.default.RsvBGf),
                              "aria-label": N.intl.formatToPlainString(T.default.WjoM7z, { label: t }),
                              disabled: J,
                              onClick: () => z((t) => ({ ...t, [e.name]: !0 })),
                          }),
                      ],
                  },
                  e.name,
              )
            : (0, n.jsxs)(
                  "div",
                  {
                      className: W._6,
                      children: [
                          (0, n.jsx)(d.k, {
                              label: t,
                              name: e.name,
                              type: "password",
                              autoComplete: "off",
                              placeholder: e.set
                                  ? "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                                  : void 0,
                              required: C(e.def, e.set),
                              value: R.secrets[e.name] ?? "",
                              onChange: (t) => ef(e.name, t),
                              disabled: J,
                              fullWidth: !0,
                          }),
                          null != l
                              ? (0, n.jsx)(A.A, { text: l, variant: "body-xs/normal", color: "text-muted" })
                              : null,
                      ],
                  },
                  e.name,
              );
    }
    function eO(e) {
        let t = eb.get(e);
        if (null != t) return e$(t);
        let l = ev.find((t) => t.key === e);
        return null == l ? null : eM(l);
    }
    let eq = ev.find((e) => e.key === ei),
        eR = null == eq ? void 0 : e_(eq),
        eG = null != eq && null != eR ? (0, L.hI)(eq.label, eR) : null == eA ? null : (0, L.xM)(eA),
        eU = (0, n.jsxs)("div", {
            className: ex ? W.kP : W.Ek,
            children: [
                null != m && "" !== m
                    ? (0, n.jsx)(A.A, { text: m, variant: "body-sm/normal", color: "text-default", shortLinks: ex })
                    : null,
                null == q
                    ? (0, n.jsx)("div", { className: W.kZ, children: (0, n.jsx)(p.y, {}) })
                    : 0 === ev.length && 0 === eg.length
                      ? (0, n.jsx)(c.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: N.intl.string(T.default.lJJayk),
                        })
                      : null,
                null == ej
                    ? null
                    : ex
                      ? (0, n.jsxs)(n.Fragment, {
                            children: [
                                ej.secretKeys.length > 0
                                    ? (0, n.jsx)(x.A, {
                                          title: N.intl.string(T.default["xEfQj/"]),
                                          children: ej.secretKeys.map(eO),
                                      })
                                    : null,
                                ej.sectioned
                                    ? (0, n.jsxs)("section", {
                                          className: W.$w,
                                          "aria-labelledby": es,
                                          children: [
                                              (0, n.jsxs)("div", {
                                                  className: W.uT,
                                                  children: [
                                                      (0, n.jsx)(h.D, {
                                                          variant: "heading-sm/semibold",
                                                          id: es,
                                                          children: N.intl.string(T.default["I+6HlE"]),
                                                      }),
                                                      (0, n.jsx)(c.E, {
                                                          variant: "body-xs/normal",
                                                          color: "text-muted",
                                                          children: N.intl.string(T.default.ZyFI3A),
                                                      }),
                                                  ],
                                              }),
                                              ej.valueKeys.map(eO),
                                          ],
                                      })
                                    : ej.valueKeys.length > 0
                                      ? (0, n.jsx)("div", { className: W.$w, children: ej.valueKeys.map(eO) })
                                      : null,
                            ],
                        })
                      : ev.map(eM),
            ],
        }),
        eF = (0, n.jsxs)("div", {
            className: W.Ek,
            children: [
                (0, n.jsx)(c.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    selectable: !0,
                    children: N.intl.string(T.default.jgDBJZ),
                }),
                eg.map(e$),
            ],
        });
    return (0, n.jsx)(n.Fragment, {
        children: O({
            fields: eU,
            secretFields: eF,
            loaded: null != q,
            valueCount: ev.length,
            secretCount: eg.length,
            canSave: eI,
            invalid: eP,
            saving: V,
            isScoped: ex,
            progress: null == eA ? null : { filled: eA.filter((e) => e.filled).length, total: eA.length },
            status: eG,
            statusIsError: null != eR,
            saveError: Q ? N.intl.string(T.default["A5TC+K"]) : null,
            submit: eT,
        }),
    });
}
function z(e) {
    let {
            def: t,
            heading: l,
            hint: i,
            value: r,
            disabled: a,
            onChange: s,
            options: u,
            placeholder: o,
            warning: d,
            onQueryChange: f,
            matchSorterOptions: p,
        } = e,
        h = (0, M.TN)(r),
        g = (0, M.Sj)(u, r, (e) => ({ id: e, value: e, label: e })),
        v = {
            label: t.label,
            hideLabel: null != l,
            options: !0 === t.multiple ? (0, M.U5)(g, h) : g,
            placeholder: o,
            onQueryChange: f,
            matchSorterOptions: p,
            disabled: a,
            fullWidth: !0,
            clearable: !0,
        };
    return (0, n.jsxs)("div", {
        className: null == l ? W._6 : W.qs,
        children: [
            l,
            !0 === t.multiple
                ? (0, n.jsx)(m.Z, {
                      ...v,
                      selectionMode: "multiple",
                      wrapTags: !0,
                      value: h,
                      onSelectionChange: (e) => s(e ?? []),
                  })
                : (0, n.jsx)(m.Z, { ...v, selectionMode: "single", value: h[0], onSelectionChange: (e) => s(e ?? "") }),
            null != d
                ? (0, n.jsx)(c.E, { variant: "body-xs/normal", color: "text-feedback-warning", children: d })
                : null,
            null != i ? (0, n.jsx)(A.A, { text: i, variant: "body-xs/normal", color: "text-muted" }) : null,
        ],
    });
}
function V(e) {
    let { projectId: t, isPreview: l, guildId: r, fallback: a, ...s } = e,
        u = (0, g.A)(r, s.def.channel_filter),
        o = i.useMemo(() => (0, M.TN)(s.value), [s.value]),
        d = (0, M.Q_)(t, r, l, o);
    return null == u
        ? a
        : (0, n.jsx)(z, {
              ...s,
              options: u,
              placeholder: N.intl.string("category" === s.def.channel_filter ? T.default.ZrW1En : T.default.iZIF9m),
              warning: d ? N.intl.string(T.default.BudgU2) : void 0,
          });
}
function Y(e) {
    let { guildId: t, ...l } = e;
    return (0, n.jsx)(z, { ...l, options: (0, b.A)(t) });
}
function J(e) {
    let { guildId: t, ...l } = e,
        { options: i, onQueryChange: r, matchSorterOptions: a } = (0, v.A)(t, (0, M.TN)(l.value));
    return (0, n.jsx)(z, { ...l, options: i, onQueryChange: r, matchSorterOptions: a });
}
function X(e) {
    let { projectId: t, isPreview: l, guildId: i, fallback: r, ...a } = e;
    if (null == i) return r;
    switch (a.def.type) {
        case "channel":
            return (0, n.jsx)(V, { ...a, projectId: t, isPreview: l, guildId: i, fallback: r });
        case "role":
            return (0, n.jsx)(Y, { ...a, guildId: i });
        default:
            return (0, n.jsx)(J, { ...a, guildId: i });
    }
}
