l.d(t, { A: () => K });
var n = l(477900),
    r = l(582128),
    i = l(855986),
    a = l(858899),
    s = l(691885),
    u = l(150934),
    o = l(103557),
    d = l(95477),
    c = l(834730),
    f = l(43990),
    h = l(289873),
    g = l(534514),
    m = l(890497),
    p = l(300344),
    v = l(614733),
    b = l(904363),
    x = l(347941),
    y = l(225446),
    j = l(536593),
    k = l(633636),
    A = l(383668),
    w = l(442331),
    S = l(661095),
    _ = l(743082),
    C = l(512976);
function E(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return e?.required === !0 && ("secret" !== e.type || !t);
}
var P = l(513425),
    I = l(596556),
    N = l(817784),
    T = l(146587),
    L = l(44252),
    M = l(950902),
    R = l(331322),
    $ = l(782973);
l(321073);
var D = l(896170),
    O = l(273626),
    q = l(787763),
    G = l(760751);
let U = ["label", "description"];
function W(e) {
    let t,
        l,
        a,
        { value: s, onChange: u, maxOptionsVisible: o = 6, ...d } = e,
        { allOptions: c, runningIds: f } =
            (r.useEffect(() => {
                O.A.getDetectableGames();
            }, []),
            (t = (0, i.bG)([G.A], () => G.A.games)),
            (l = (0, i.bG)([q.Ay], () =>
                q.Ay.getRunningGames()
                    .flatMap((e) => (null != e.id ? [e.id] : []))
                    .join(","),
            )),
            (a = r.useMemo(() => {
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
            r.useMemo(() => ({ allOptions: a, runningIds: l.split(",") }), [a, l])),
        [h, g] = r.useState(""),
        p = r.useMemo(() => {
            let e, t, l, n;
            return (
                (e = new Set(s)),
                (l = new Set(
                    (t =
                        "" === h.trim()
                            ? c.filter((t) => e.has(t.value) || f.includes(t.value))
                            : (0, D.Ht)([...c], h, { keys: U }).slice(0, 50)).map((e) => e.value),
                )),
                (n = s
                    .filter((e) => !l.has(e))
                    .map((e) => c.find((t) => t.value === e) ?? { id: e, value: e, label: e })),
                (0, M.U5)([...t, ...n], s)
            );
        }, [c, h, f, s]);
    return (0, n.jsx)(m.Z, {
        ...d,
        selectionMode: "multiple",
        wrapTags: !0,
        fullWidth: !0,
        value: [...s],
        options: p,
        maxOptionsVisible: o,
        customMatchSorter: F,
        onQueryChange: (e) => g(e.target.value),
        onSelectionChange: (e) => {
            (g(""), u(e));
        },
    });
}
function F(e) {
    return e;
}
function H(e) {
    let {
            def: t,
            heading: l,
            hint: i,
            value: a,
            pickingEmpty: s,
            disabled: o,
            onChange: d,
            onPickingEmptyChange: f,
        } = e,
        h = r.useMemo(() => (Array.isArray(a) ? a : []), [a]),
        g = Array.isArray(a) && 0 === a.length && !s,
        m = r.useId(),
        p = t.key === $.B;
    return (0, n.jsxs)(R.B, {
        gap: 8,
        role: "group",
        "aria-label": t.label,
        "data-conjure-game-setting": t.key,
        children: [
            p
                ? (0, n.jsx)(c.E, {
                      variant: "body-sm/normal",
                      color: "text-default",
                      children: T.intl.string(N.default.cqWCNY),
                  })
                : l,
            (0, n.jsx)(W, {
                label: t.label,
                hideLabel: p || null != l,
                placeholder: T.intl.string(N.default["74Afoq"]),
                value: h,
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
                      children: T.intl.string(N.default["/++Pf+"]),
                  })
                : null,
            (0, n.jsx)(u.S, {
                label: T.intl.string(p ? N.default.dbuk9m : N.default["4I6yiG"]),
                checked: g,
                disabled: o,
                onChange: (e) => {
                    (f(!e), d([]));
                },
            }),
            p || null == i ? null : (0, n.jsx)(A.A, { text: i, variant: "body-xs/normal", color: "text-muted" }),
        ],
    });
}
var B = l(183265);
let z = { values: {}, secrets: {} };
function K(e) {
    let {
            projectId: t,
            scopeKeys: l,
            note: m,
            notifyAgent: p = !1,
            isPreview: v = !1,
            onSaved: b,
            locked: R = !1,
            saveTimeoutMs: $,
            children: D,
        } = e,
        O = (0, i.bG)([w.A], () => w.A.getSettings(t)),
        [q, G] = r.useState(z),
        U = JSON.stringify(O?.values ?? null),
        [W, F] = r.useState({ storedKey: U, settings: O });
    if (W.storedKey !== U) {
        F({ storedKey: U, settings: O });
        let e = W.settings,
            t = null != e && null != O ? { ...e, schema: O.schema } : e,
            l = Object.entries(q.values).filter((e) => {
                let [l, n] = e;
                return !(0, S.L8)(t, l, n);
            });
        l.length !== Object.keys(q.values).length && G({ ...q, values: Object.fromEntries(l) });
    }
    let [K, Z] = r.useState({}),
        [V, J] = r.useState(!1),
        Y = V || R,
        [Q, ee] = r.useState(!1),
        et = r.useRef(0),
        [el, en] = r.useState(!1),
        [er, ei] = r.useState(null),
        ea = r.useId(),
        es = r.useId(),
        [eu, eo] = r.useState({}),
        ed = r.useCallback((e, t) => {
            eo((l) => (l[e] === t ? l : { ...l, [e]: t }));
        }, []),
        ec = r.useCallback(
            (e, t) => {
                (ee(!1),
                    ei((t) => (t === e ? null : t)),
                    G((l) => {
                        if (!(0, S.OD)(O, e, t)) return { ...l, values: { ...l.values, [e]: t } };
                        let { [e]: n, ...r } = l.values;
                        return { ...l, values: r };
                    }));
            },
            [O],
        ),
        ef = r.useCallback((e, t) => {
            (ee(!1), G((l) => ({ ...l, secrets: { ...l.secrets, [e]: t } })));
        }, []),
        eh = r.useMemo(() => O?.schema ?? [], [O]),
        eg = (0, M.Tj)(t, v);
    function em(e) {
        return q.values[e.key] ?? O?.values[e.key];
    }
    let ep = r.useMemo(
            () =>
                (O?.secrets ?? []).map((e) => ({ ...e, def: eh.find((t) => t.key === e.name && "secret" === t.type) })),
            [eh, O],
        ),
        ev = eh.filter((e) => "secret" !== e.type),
        eb = new Map(ep.map((e) => [e.name, e])),
        ex = (0, C.CK)(l).filter((e) => ev.some((t) => t.key === e) || eb.has(e)),
        ey = ex.length > 0,
        ej = null == O ? null : (0, C.Nx)(ex, O),
        ek = r.useMemo(() => {
            let e = {};
            for (let [t, l] of Object.entries(q.secrets)) "" !== l.trim() && (e[t] = l.trim());
            return { ...(0, S.DG)(O, q.values), ...(0, S.mU)(eh, e) };
        }, [q, eh, O]),
        eA = ey && null != O ? (0, L.ue)(ex, O, { values: q.values, secrets: q.secrets }) : null,
        ew = (0, L.eX)((eA ?? []).filter((e) => e.needed).map((e) => e.label));
    function eS(e) {
        let t = ey ? (0, L.q9)(e, q.values[e.key]) : null;
        if (null != t)
            return "min" === t.kind
                ? T.intl.formatToPlainString(N.default.kDApFd, { min: t.min })
                : "max" === t.kind
                  ? T.intl.formatToPlainString(N.default["5ft/Ii"], { max: t.max })
                  : T.intl.string(N.default["0A2STI"]);
    }
    let e_ = (ej?.valueKeys ?? []).map((e) => ev.find((t) => t.key === e)).find((e) => null != e && null != eS(e)),
        eC = null == e_ ? null : e_.key,
        eE = null != eC,
        eP = eh.some((e) => "game" === e.type && !0 === eu[e.key]),
        eI = (null != ek.values || null != ek.secrets || eE) && !eP,
        eN = r.useCallback(async () => {
            if (eP) return !1;
            if (null != eC) return (en(!0), ei(eC), document.getElementById(`${ea}-${eC}`)?.focus(), !1);
            if (!eI || V) return !0;
            (J(!0), ee(!1));
            let e = ++et.current,
                l = "" !== ew;
            function n(e) {
                (!(function (e, t) {
                    let { rebuildRequired: l, notifyAgent: n, incomplete: r = !1 } = t;
                    n || P.A.hasPendingSettingsRequest(e)
                        ? r || (0, I.dv)(e, T.intl.string(N.default["08bsJL"]), void 0, { queueBehindTurn: !0 })
                        : l && (0, _.ss)(e);
                })(t, { rebuildRequired: e, notifyAgent: p, incomplete: l }),
                    l
                        ? (0, a.P0)({
                              text: T.intl.formatToPlainString(N.default["xfz7+k"], { items: ew }),
                              variant: "success",
                          })
                        : b?.());
            }
            let r = (0, _.nU)(t, ek);
            try {
                let t = await (0, j.W)(r, $ ?? null);
                if (!t.answered)
                    return (
                        (0, j.a)(r, (t) => {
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
                                    })(e, q),
                                ),
                                Z((e) =>
                                    Object.fromEntries(
                                        Object.entries(e).filter((e) => {
                                            let [t] = e;
                                            return !(t in q.secrets);
                                        }),
                                    ),
                                ),
                                ee(!1));
                        }),
                        ee(!0),
                        !1
                    );
                return (n(t.value.rebuildRequired), G(z), Z({}), en(!1), !0);
            } catch {
                return (ee(!0), !1);
            } finally {
                J(!1);
            }
        }, [eI, eC, q, ea, eP, p, b, t, $, V, ew, ek]);
    function eT(e) {
        let t = [
            e?.hint != null && "" !== e.hint ? e.hint : void 0,
            e?.requires_rebuild === !0 ? T.intl.string(N.default["4kCM6H"]) : void 0,
            e?.type === "secret" && null != e.hosts && e.hosts.length > 0
                ? T.intl.formatToPlainString(N.default.Ww9HFO, { hosts: e.hosts.join(", ") })
                : void 0,
        ].filter((e) => null != e);
        return 0 === t.length ? void 0 : t.join(" ");
    }
    function eL(e) {
        return !0 === e.requires_rebuild ? T.intl.string(N.default["4kCM6H"]) : void 0;
    }
    function eM(e) {
        let l = (function (e) {
                if (ey)
                    return (0, n.jsx)(k.A, {
                        fieldId: `${ea}-${e.key}`,
                        label: e.label,
                        help: e.hint,
                        labelsInput: !1,
                        optional: !E(e),
                    });
            })(e),
            r = eT(e),
            i = null == l ? r : eL(e),
            a = e.key;
        if ("select" === e.type) {
            let t = em(e),
                r = (e.options ?? []).map((e) => ({ id: e.value, label: e.label, value: e.value }));
            return (0, n.jsxs)(
                "div",
                {
                    className: null == l ? B._6 : B.qs,
                    children: [
                        l,
                        !0 === e.multiple
                            ? (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: r,
                                  value: Array.isArray(t) ? t : [],
                                  onSelectionChange: (e) => ec(a, e),
                                  selectionMode: "multiple",
                                  wrapTags: !0,
                                  disabled: Y,
                                  fullWidth: !0,
                              })
                            : (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: r,
                                  value: "string" == typeof t ? t : void 0,
                                  onSelectionChange: (e) => ec(a, e),
                                  selectionMode: "single",
                                  disabled: Y,
                                  fullWidth: !0,
                              }),
                        null != i ? (0, n.jsx)(A.A, { text: i, variant: "body-xs/normal", color: "text-muted" }) : null,
                    ],
                },
                a,
            );
        }
        return "checkbox" === e.type
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: B._6,
                      children: [
                          (0, n.jsx)(u.S, {
                              label: e.label,
                              checked: !0 === em(e),
                              onChange: (e) => ec(a, e),
                              disabled: Y,
                          }),
                          null != r
                              ? (0, n.jsx)(A.A, {
                                    text: r,
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    shortLinks: ey,
                                })
                              : null,
                      ],
                  },
                  a,
              )
            : "game" === e.type
              ? (0, n.jsx)(
                    H,
                    {
                        def: e,
                        heading: l,
                        hint: i,
                        value: em(e),
                        pickingEmpty: !0 === eu[e.key],
                        disabled: Y,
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
                          guildId: eg,
                          def: e,
                          heading: l,
                          hint: i,
                          value: em(e),
                          disabled: Y,
                          onChange: (e) => ec(a, e),
                          fallback: eR(e, r),
                      },
                      a,
                  )
                : eR(e, r);
    }
    function eR(e, t) {
        let l = e.key,
            r = em(e);
        if (ey) {
            let t = `${ea}-${l}`,
                i = E(e),
                a = null != e.hint && "" !== e.hint,
                { markId: s, helpId: u } = (0, k.x)(t),
                c = [i ? null : s, a ? u : null].filter((e) => null != e).join(" "),
                f = {
                    id: t,
                    name: e.key,
                    required: i,
                    "aria-describedby": "" === c ? void 0 : c,
                    helperText: eL(e),
                    onChange: (e) => ec(l, e),
                    disabled: Y,
                };
            return (0, n.jsxs)(
                "div",
                {
                    className: B.qs,
                    children: [
                        (0, n.jsx)(k.A, { fieldId: t, label: e.label, help: e.hint, optional: !i }),
                        !0 === e.multiline
                            ? (0, n.jsx)(o.f, {
                                  ...f,
                                  value: "string" == typeof r ? r : "",
                                  rows: 6,
                                  maxRows: 15,
                                  autosize: !0,
                              })
                            : (0, n.jsx)(d.k, {
                                  ...f,
                                  autoComplete: "off",
                                  error: el ? eS(e) : void 0,
                                  value: Array.isArray(r) ? r.join(", ") : null == r ? "" : String(r),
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
                      required: E(e),
                      value: "string" == typeof r ? r : "",
                      onChange: (e) => ec(l, e),
                      disabled: Y,
                      rows: 6,
                      maxRows: 15,
                      autosize: !0,
                  },
                  l,
              )
            : (0, n.jsxs)(
                  "div",
                  {
                      className: B._6,
                      children: [
                          (0, n.jsx)(d.k, {
                              label: e.label,
                              name: e.key,
                              autoComplete: "off",
                              required: E(e),
                              value: Array.isArray(r) ? r.join(", ") : null == r ? "" : String(r),
                              onChange: (e) => ec(l, e),
                              disabled: Y,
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
        if (ey)
            return (0, n.jsx)(
                x.A,
                {
                    fieldId: `${ea}-${e.name}`,
                    name: e.name,
                    label: t,
                    help: e.def?.hint,
                    hosts: e.def?.hosts,
                    stored: e.set,
                    replacing: !0 === K[e.name],
                    onReplace: () => Z((t) => ({ ...t, [e.name]: !0 })),
                    required: e.def?.required === !0,
                    value: q.secrets[e.name] ?? "",
                    onChange: (t) => ef(e.name, t),
                    disabled: Y,
                },
                e.name,
            );
        let l = eT(e.def);
        return e.set && !0 !== K[e.name]
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: B.tx,
                      children: [
                          (0, n.jsxs)("div", {
                              className: B.DE,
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
                              text: T.intl.string(N.default.RsvBGf),
                              "aria-label": T.intl.formatToPlainString(N.default.WjoM7z, { label: t }),
                              disabled: Y,
                              onClick: () => Z((t) => ({ ...t, [e.name]: !0 })),
                          }),
                      ],
                  },
                  e.name,
              )
            : (0, n.jsxs)(
                  "div",
                  {
                      className: B._6,
                      children: [
                          (0, n.jsx)(d.k, {
                              label: t,
                              name: e.name,
                              type: "password",
                              autoComplete: "off",
                              placeholder: e.set
                                  ? "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                                  : void 0,
                              required: E(e.def, e.set),
                              value: q.secrets[e.name] ?? "",
                              onChange: (t) => ef(e.name, t),
                              disabled: Y,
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
    function eD(e) {
        let t = eb.get(e);
        if (null != t) return e$(t);
        let l = ev.find((t) => t.key === e);
        return null == l ? null : eM(l);
    }
    let eO = ev.find((e) => e.key === er),
        eq = null == eO ? void 0 : eS(eO),
        eG = null != eO && null != eq ? (0, L.hI)(eO.label, eq) : null == eA ? null : (0, L.xM)(eA),
        eU = (0, n.jsxs)("div", {
            className: ey ? B.kP : B.Ek,
            children: [
                null != m && "" !== m
                    ? (0, n.jsx)(A.A, { text: m, variant: "body-sm/normal", color: "text-default", shortLinks: ey })
                    : null,
                null == O
                    ? (0, n.jsx)("div", { className: B.kZ, children: (0, n.jsx)(h.y, {}) })
                    : 0 === ev.length && 0 === ep.length
                      ? (0, n.jsx)(c.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: T.intl.string(N.default.lJJayk),
                        })
                      : null,
                null == ej
                    ? null
                    : ey
                      ? (0, n.jsxs)(n.Fragment, {
                            children: [
                                ej.secretKeys.length > 0
                                    ? (0, n.jsx)(y.A, {
                                          title: T.intl.string(N.default["xEfQj/"]),
                                          children: ej.secretKeys.map(eD),
                                      })
                                    : null,
                                ej.sectioned
                                    ? (0, n.jsxs)("section", {
                                          className: B.$w,
                                          "aria-labelledby": es,
                                          children: [
                                              (0, n.jsxs)("div", {
                                                  className: B.uT,
                                                  children: [
                                                      (0, n.jsx)(g.D, {
                                                          variant: "heading-sm/semibold",
                                                          id: es,
                                                          children: T.intl.string(N.default["I+6HlE"]),
                                                      }),
                                                      (0, n.jsx)(c.E, {
                                                          variant: "body-xs/normal",
                                                          color: "text-muted",
                                                          children: T.intl.string(N.default.ZyFI3A),
                                                      }),
                                                  ],
                                              }),
                                              ej.valueKeys.map(eD),
                                          ],
                                      })
                                    : ej.valueKeys.length > 0
                                      ? (0, n.jsx)("div", { className: B.$w, children: ej.valueKeys.map(eD) })
                                      : null,
                            ],
                        })
                      : ev.map(eM),
            ],
        }),
        eW = (0, n.jsxs)("div", {
            className: B.Ek,
            children: [
                (0, n.jsx)(c.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    selectable: !0,
                    children: T.intl.string(N.default.jgDBJZ),
                }),
                ep.map(e$),
            ],
        });
    return (0, n.jsx)(n.Fragment, {
        children: D({
            fields: eU,
            secretFields: eW,
            loaded: null != O,
            valueCount: ev.length,
            secretCount: ep.length,
            canSave: eI,
            invalid: eP,
            saving: V,
            isScoped: ey,
            progress: null == eA ? null : { filled: eA.filter((e) => e.filled).length, total: eA.length },
            status: eG,
            statusIsError: null != eq,
            saveError: Q ? T.intl.string(N.default["A5TC+K"]) : null,
            submit: eN,
        }),
    });
}
function Z(e) {
    let {
            def: t,
            heading: l,
            hint: r,
            value: i,
            disabled: a,
            onChange: s,
            options: u,
            placeholder: o,
            warning: d,
            onQueryChange: f,
            matchSorterOptions: h,
        } = e,
        g = (0, M.TN)(i),
        p = (0, M.Sj)(u, i, (e) => ({ id: e, value: e, label: e })),
        v = {
            label: t.label,
            hideLabel: null != l,
            options: !0 === t.multiple ? (0, M.U5)(p, g) : p,
            placeholder: o,
            onQueryChange: f,
            matchSorterOptions: h,
            disabled: a,
            fullWidth: !0,
            clearable: !0,
        };
    return (0, n.jsxs)("div", {
        className: null == l ? B._6 : B.qs,
        children: [
            l,
            !0 === t.multiple
                ? (0, n.jsx)(m.Z, {
                      ...v,
                      selectionMode: "multiple",
                      wrapTags: !0,
                      value: g,
                      onSelectionChange: (e) => s(e ?? []),
                  })
                : (0, n.jsx)(m.Z, { ...v, selectionMode: "single", value: g[0], onSelectionChange: (e) => s(e ?? "") }),
            null != d
                ? (0, n.jsx)(c.E, { variant: "body-xs/normal", color: "text-feedback-warning", children: d })
                : null,
            null != r ? (0, n.jsx)(A.A, { text: r, variant: "body-xs/normal", color: "text-muted" }) : null,
        ],
    });
}
function V(e) {
    let { projectId: t, isPreview: l, guildId: i, fallback: a, ...s } = e,
        u = (0, p.A)(i, s.def.channel_filter),
        o = r.useMemo(() => (0, M.TN)(s.value), [s.value]),
        d = (0, M.Q_)(t, i, l, o);
    return null == u
        ? a
        : (0, n.jsx)(Z, {
              ...s,
              options: u,
              placeholder: T.intl.string("category" === s.def.channel_filter ? N.default.ZrW1En : N.default.iZIF9m),
              warning: d ? T.intl.string(N.default.BudgU2) : void 0,
          });
}
function J(e) {
    let { guildId: t, ...l } = e;
    return (0, n.jsx)(Z, { ...l, options: (0, b.A)(t) });
}
function Y(e) {
    let { guildId: t, ...l } = e,
        { options: r, onQueryChange: i, matchSorterOptions: a } = (0, v.A)(t, (0, M.TN)(l.value));
    return (0, n.jsx)(Z, { ...l, options: r, onQueryChange: i, matchSorterOptions: a });
}
function X(e) {
    let { projectId: t, isPreview: l, guildId: r, fallback: i, ...a } = e;
    if (null == r) return i;
    switch (a.def.type) {
        case "channel":
            return (0, n.jsx)(V, { ...a, projectId: t, isPreview: l, guildId: r, fallback: i });
        case "role":
            return (0, n.jsx)(J, { ...a, guildId: r });
        default:
            return (0, n.jsx)(Y, { ...a, guildId: r });
    }
}
