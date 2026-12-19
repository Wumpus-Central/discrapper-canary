l.d(t, { A: () => Z });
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
var P = l(934375),
    I = l(513425),
    N = l(596556),
    T = l(817784),
    L = l(146587),
    M = l(44252),
    R = l(950902),
    $ = l(331322),
    D = l(782973);
l(321073);
var O = l(896170),
    q = l(273626),
    G = l(787763),
    U = l(760751);
let W = ["label", "description"];
function F(e) {
    let t,
        l,
        a,
        { value: s, onChange: u, maxOptionsVisible: o = 6, ...d } = e,
        { allOptions: c, runningIds: f } =
            (r.useEffect(() => {
                q.A.getDetectableGames();
            }, []),
            (t = (0, i.bG)([U.A], () => U.A.games)),
            (l = (0, i.bG)([G.Ay], () =>
                G.Ay.getRunningGames()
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
                            : (0, O.Ht)([...c], h, { keys: W }).slice(0, 50)).map((e) => e.value),
                )),
                (n = s
                    .filter((e) => !l.has(e))
                    .map((e) => c.find((t) => t.value === e) ?? { id: e, value: e, label: e })),
                (0, R.U5)([...t, ...n], s)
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
        customMatchSorter: H,
        onQueryChange: (e) => g(e.target.value),
        onSelectionChange: (e) => {
            (g(""), u(e));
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
        p = t.key === D.B;
    return (0, n.jsxs)($.B, {
        gap: 8,
        role: "group",
        "aria-label": t.label,
        "data-conjure-game-setting": t.key,
        children: [
            p
                ? (0, n.jsx)(c.E, {
                      variant: "body-sm/normal",
                      color: "text-default",
                      children: L.intl.string(T.default.cqWCNY),
                  })
                : l,
            (0, n.jsx)(F, {
                label: t.label,
                hideLabel: p || null != l,
                placeholder: L.intl.string(T.default["74Afoq"]),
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
                      children: L.intl.string(T.default["/++Pf+"]),
                  })
                : null,
            (0, n.jsx)(u.S, {
                label: L.intl.string(p ? T.default.dbuk9m : T.default["4I6yiG"]),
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
var K = l(183265);
let z = { values: {}, secrets: {} };
function Z(e) {
    let {
            projectId: t,
            scopeKeys: l,
            note: m,
            notifyAgent: p = !1,
            isPreview: v = !1,
            onSaved: b,
            locked: $ = !1,
            saveTimeoutMs: D,
            children: O,
        } = e,
        q = (0, i.bG)([w.A], () => w.A.getSettings(t)),
        [G, U] = r.useState(z),
        W = JSON.stringify(q?.values ?? null),
        [F, H] = r.useState({ storedKey: W, settings: q });
    if (F.storedKey !== W) {
        H({ storedKey: W, settings: q });
        let e = F.settings,
            t = null != e && null != q ? { ...e, schema: q.schema } : e,
            l = Object.entries(G.values).filter((e) => {
                let [l, n] = e;
                return !(0, S.L8)(t, l, n);
            });
        l.length !== Object.keys(G.values).length && U({ ...G, values: Object.fromEntries(l) });
    }
    let [Z, V] = r.useState({}),
        [J, Y] = r.useState(!1),
        X = J || $,
        [ee, et] = r.useState(null),
        el = r.useRef(0),
        [en, er] = r.useState(!1),
        [ei, ea] = r.useState(null),
        es = r.useId(),
        eu = r.useId(),
        [eo, ed] = r.useState({}),
        ec = r.useCallback((e, t) => {
            ed((l) => (l[e] === t ? l : { ...l, [e]: t }));
        }, []),
        ef = r.useCallback(
            (e, t) => {
                (et(null),
                    ea((t) => (t === e ? null : t)),
                    U((l) => {
                        if (!(0, S.OD)(q, e, t)) return { ...l, values: { ...l.values, [e]: t } };
                        let { [e]: n, ...r } = l.values;
                        return { ...l, values: r };
                    }));
            },
            [q],
        ),
        eh = r.useCallback((e, t) => {
            (et(null), U((l) => ({ ...l, secrets: { ...l.secrets, [e]: t } })));
        }, []),
        eg = r.useMemo(() => q?.schema ?? [], [q]),
        em = (0, R.Tj)(t, v);
    function ep(e) {
        return G.values[e.key] ?? q?.values[e.key];
    }
    let ev = r.useMemo(
            () =>
                (q?.secrets ?? []).map((e) => ({ ...e, def: eg.find((t) => t.key === e.name && "secret" === t.type) })),
            [eg, q],
        ),
        eb = eg.filter((e) => "secret" !== e.type),
        ex = new Map(ev.map((e) => [e.name, e])),
        ey = (0, C.CK)(l).filter((e) => eb.some((t) => t.key === e) || ex.has(e)),
        ej = ey.length > 0,
        ek = null == q ? null : (0, C.Nx)(ey, q),
        eA = r.useMemo(() => {
            let e = {};
            for (let [t, l] of Object.entries(G.secrets)) "" !== l.trim() && (e[t] = l.trim());
            return { ...(0, S.DG)(q, G.values), ...(0, S.mU)(eg, e) };
        }, [G, eg, q]),
        ew = ej && null != q ? (0, M.ue)(ey, q, { values: G.values, secrets: G.secrets }) : null,
        eS = (0, M.eX)((ew ?? []).filter((e) => e.needed).map((e) => e.label));
    function e_(e) {
        let t = ej ? (0, M.q9)(e, G.values[e.key]) : null;
        if (null != t)
            return "min" === t.kind
                ? L.intl.formatToPlainString(T.default.kDApFd, { min: t.min })
                : "max" === t.kind
                  ? L.intl.formatToPlainString(T.default["5ft/Ii"], { max: t.max })
                  : L.intl.string(T.default["0A2STI"]);
    }
    let eC = (ek?.valueKeys ?? []).map((e) => eb.find((t) => t.key === e)).find((e) => null != e && null != e_(e)),
        eE = null == eC ? null : eC.key,
        eP = null != eE,
        eI = eg.some((e) => "game" === e.type && !0 === eo[e.key]),
        eN = (null != eA.values || null != eA.secrets || eP) && !eI,
        eT = r.useCallback(async () => {
            if (eI) return !1;
            if (null != eE) return (er(!0), ea(eE), document.getElementById(`${es}-${eE}`)?.focus(), !1);
            if (!eN || J) return !0;
            (Y(!0), et(null));
            let e = ++el.current,
                l = "" !== eS;
            function n(e) {
                (!(function (e, t) {
                    let { rebuildRequired: l, notifyAgent: n, incomplete: r = !1 } = t;
                    n || I.A.hasPendingSettingsRequest(e)
                        ? r || (0, N.dv)(e, L.intl.string(T.default["08bsJL"]), void 0, { queueBehindTurn: !0 })
                        : l && (0, _.ss)(e);
                })(t, { rebuildRequired: e, notifyAgent: p, incomplete: l }),
                    l
                        ? (0, a.P0)({
                              text: L.intl.formatToPlainString(T.default["xfz7+k"], { items: eS }),
                              variant: "success",
                          })
                        : b?.());
            }
            let r = (0, _.nU)(t, eA);
            try {
                let t = await (0, j.W)(r, D ?? null);
                if (!t.answered)
                    return (
                        (0, j.a)(r, (t) => {
                            let { rebuildRequired: l } = t;
                            el.current === e &&
                                (n(l),
                                U((e) =>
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
                                    })(e, G),
                                ),
                                V((e) =>
                                    Object.fromEntries(
                                        Object.entries(e).filter((e) => {
                                            let [t] = e;
                                            return !(t in G.secrets);
                                        }),
                                    ),
                                ),
                                et(null));
                        }),
                        et({ message: L.intl.string(T.default["A5TC+K"]), fieldKey: null }),
                        !1
                    );
                return (n(t.value.rebuildRequired), U(z), V({}), er(!1), !0);
            } catch (e) {
                return (et((0, P.qr)(e, eg)), !1);
            } finally {
                Y(!1);
            }
        }, [eN, eE, G, es, eI, p, b, t, D, J, eg, eS, eA]);
    function eL(e) {
        let t = [
            e?.hint != null && "" !== e.hint ? e.hint : void 0,
            e?.requires_rebuild === !0 ? L.intl.string(T.default["4kCM6H"]) : void 0,
            e?.type === "secret" && null != e.hosts && e.hosts.length > 0
                ? L.intl.formatToPlainString(T.default.Ww9HFO, { hosts: e.hosts.join(", ") })
                : void 0,
        ].filter((e) => null != e);
        return 0 === t.length ? void 0 : t.join(" ");
    }
    function eM(e) {
        return !0 === e.requires_rebuild ? L.intl.string(T.default["4kCM6H"]) : void 0;
    }
    function eR(e) {
        let l = (function (e) {
                if (ej)
                    return (0, n.jsx)(k.A, {
                        fieldId: `${es}-${e.key}`,
                        label: e.label,
                        help: e.hint,
                        labelsInput: !1,
                        optional: !E(e),
                    });
            })(e),
            r = eL(e),
            i = null == l ? r : eM(e),
            a = e.key;
        if ("select" === e.type) {
            let t = ep(e),
                r = (e.options ?? []).map((e) => ({ id: e.value, label: e.label, value: e.value }));
            return (0, n.jsxs)(
                "div",
                {
                    className: null == l ? K._6 : K.qs,
                    children: [
                        l,
                        !0 === e.multiple
                            ? (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: r,
                                  value: Array.isArray(t) ? t : [],
                                  onSelectionChange: (e) => ef(a, e),
                                  selectionMode: "multiple",
                                  wrapTags: !0,
                                  disabled: X,
                                  fullWidth: !0,
                              })
                            : (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: r,
                                  value: "string" == typeof t ? t : void 0,
                                  onSelectionChange: (e) => ef(a, e),
                                  selectionMode: "single",
                                  disabled: X,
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
                      className: K._6,
                      children: [
                          (0, n.jsx)(u.S, {
                              label: e.label,
                              checked: !0 === ep(e),
                              onChange: (e) => ef(a, e),
                              disabled: X,
                          }),
                          null != r
                              ? (0, n.jsx)(A.A, {
                                    text: r,
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    shortLinks: ej,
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
                        hint: i,
                        value: ep(e),
                        pickingEmpty: !0 === eo[e.key],
                        disabled: X,
                        onChange: (t) => ef(e.key, t),
                        onPickingEmptyChange: (t) => ec(e.key, t),
                    },
                    e.key,
                )
              : "channel" === e.type || "role" === e.type || "user" === e.type
                ? (0, n.jsx)(
                      Q,
                      {
                          projectId: t,
                          isPreview: v,
                          guildId: em,
                          def: e,
                          heading: l,
                          hint: i,
                          value: ep(e),
                          disabled: X,
                          onChange: (e) => ef(a, e),
                          fallback: eD(e, r),
                      },
                      a,
                  )
                : eD(e, r);
    }
    function e$(e) {
        return ee?.fieldKey === e ? ee.message : void 0;
    }
    function eD(e, t) {
        let l = e.key,
            r = ep(e),
            i = "text" === e.type ? 32768 : void 0,
            a = e$(l);
        if (ej) {
            let t = `${es}-${l}`,
                s = E(e),
                u = null != e.hint && "" !== e.hint,
                { markId: c, helpId: f } = (0, k.x)(t),
                h = [s ? null : c, u ? f : null].filter((e) => null != e).join(" "),
                g = {
                    id: t,
                    name: e.key,
                    required: s,
                    "aria-describedby": "" === h ? void 0 : h,
                    helperText: eM(e),
                    maxLength: i,
                    onChange: (e) => ef(l, e),
                    disabled: X,
                };
            return (0, n.jsxs)(
                "div",
                {
                    className: K.qs,
                    children: [
                        (0, n.jsx)(k.A, { fieldId: t, label: e.label, help: e.hint, optional: !s }),
                        !0 === e.multiline
                            ? (0, n.jsx)(o.f, {
                                  ...g,
                                  error: a,
                                  value: "string" == typeof r ? r : "",
                                  rows: 6,
                                  maxRows: 15,
                                  autosize: !0,
                                  showCharacterCount: !0,
                              })
                            : (0, n.jsx)(d.k, {
                                  ...g,
                                  autoComplete: "off",
                                  error: (en ? e_(e) : void 0) ?? a,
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
                      error: a,
                      maxLength: i,
                      showCharacterCount: !0,
                      required: E(e),
                      value: "string" == typeof r ? r : "",
                      onChange: (e) => ef(l, e),
                      disabled: X,
                      rows: 6,
                      maxRows: 15,
                      autosize: !0,
                  },
                  l,
              )
            : (0, n.jsxs)(
                  "div",
                  {
                      className: K._6,
                      children: [
                          (0, n.jsx)(d.k, {
                              label: e.label,
                              name: e.key,
                              autoComplete: "off",
                              error: a,
                              maxLength: i,
                              required: E(e),
                              value: Array.isArray(r) ? r.join(", ") : null == r ? "" : String(r),
                              onChange: (e) => ef(l, e),
                              disabled: X,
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
    function eO(e) {
        let t = e.def?.label ?? e.name,
            l = e$(e.name);
        if (ej)
            return (0, n.jsx)(
                x.A,
                {
                    fieldId: `${es}-${e.name}`,
                    name: e.name,
                    label: t,
                    help: e.def?.hint,
                    hosts: e.def?.hosts,
                    stored: e.set,
                    replacing: !0 === Z[e.name],
                    onReplace: () => V((t) => ({ ...t, [e.name]: !0 })),
                    required: e.def?.required === !0,
                    value: G.secrets[e.name] ?? "",
                    error: l,
                    onChange: (t) => eh(e.name, t),
                    disabled: X,
                },
                e.name,
            );
        let r = eL(e.def);
        return e.set && !0 !== Z[e.name]
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: K.tx,
                      children: [
                          (0, n.jsxs)("div", {
                              className: K.DE,
                              children: [
                                  (0, n.jsx)(c.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                                  (0, n.jsx)(c.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      tag: "span",
                                      children:
                                          "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
                                  }),
                                  null != r
                                      ? (0, n.jsx)(A.A, { text: r, variant: "body-xs/normal", color: "text-muted" })
                                      : null,
                              ],
                          }),
                          (0, n.jsx)(f.$, {
                              variant: "secondary",
                              size: "sm",
                              text: L.intl.string(T.default.RsvBGf),
                              "aria-label": L.intl.formatToPlainString(T.default.WjoM7z, { label: t }),
                              disabled: X,
                              onClick: () => V((t) => ({ ...t, [e.name]: !0 })),
                          }),
                      ],
                  },
                  e.name,
              )
            : (0, n.jsxs)(
                  "div",
                  {
                      className: K._6,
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
                              value: G.secrets[e.name] ?? "",
                              error: l,
                              onChange: (t) => eh(e.name, t),
                              disabled: X,
                              fullWidth: !0,
                          }),
                          null != r
                              ? (0, n.jsx)(A.A, { text: r, variant: "body-xs/normal", color: "text-muted" })
                              : null,
                      ],
                  },
                  e.name,
              );
    }
    function eq(e) {
        let t = ex.get(e);
        if (null != t) return eO(t);
        let l = eb.find((t) => t.key === e);
        return null == l ? null : eR(l);
    }
    let eG = eb.find((e) => e.key === ei),
        eU = null == eG ? void 0 : e_(eG),
        eW = null != eG && null != eU ? (0, M.hI)(eG.label, eU) : null == ew ? null : (0, M.xM)(ew),
        eF = (0, n.jsxs)("div", {
            className: ej ? K.kP : K.Ek,
            children: [
                null != m && "" !== m
                    ? (0, n.jsx)(A.A, { text: m, variant: "body-sm/normal", color: "text-default", shortLinks: ej })
                    : null,
                null == q
                    ? (0, n.jsx)("div", { className: K.kZ, children: (0, n.jsx)(h.y, {}) })
                    : 0 === eb.length && 0 === ev.length
                      ? (0, n.jsx)(c.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: L.intl.string(T.default.lJJayk),
                        })
                      : null,
                null == ek
                    ? null
                    : ej
                      ? (0, n.jsxs)(n.Fragment, {
                            children: [
                                ek.secretKeys.length > 0
                                    ? (0, n.jsx)(y.A, {
                                          title: L.intl.string(T.default["xEfQj/"]),
                                          children: ek.secretKeys.map(eq),
                                      })
                                    : null,
                                ek.sectioned
                                    ? (0, n.jsxs)("section", {
                                          className: K.$w,
                                          "aria-labelledby": eu,
                                          children: [
                                              (0, n.jsxs)("div", {
                                                  className: K.uT,
                                                  children: [
                                                      (0, n.jsx)(g.D, {
                                                          variant: "heading-sm/semibold",
                                                          id: eu,
                                                          children: L.intl.string(T.default["I+6HlE"]),
                                                      }),
                                                      (0, n.jsx)(c.E, {
                                                          variant: "body-xs/normal",
                                                          color: "text-muted",
                                                          children: L.intl.string(T.default.ZyFI3A),
                                                      }),
                                                  ],
                                              }),
                                              ek.valueKeys.map(eq),
                                          ],
                                      })
                                    : ek.valueKeys.length > 0
                                      ? (0, n.jsx)("div", { className: K.$w, children: ek.valueKeys.map(eq) })
                                      : null,
                            ],
                        })
                      : eb.map(eR),
            ],
        }),
        eH = (0, n.jsxs)("div", {
            className: K.Ek,
            children: [
                (0, n.jsx)(c.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    selectable: !0,
                    children: L.intl.string(T.default.jgDBJZ),
                }),
                ev.map(eO),
            ],
        });
    return (0, n.jsx)(n.Fragment, {
        children: O({
            fields: eF,
            secretFields: eH,
            loaded: null != q,
            valueCount: eb.length,
            secretCount: ev.length,
            canSave: eN,
            invalid: eI,
            saving: J,
            isScoped: ej,
            progress: null == ew ? null : { filled: ew.filter((e) => e.filled).length, total: ew.length },
            status: eW,
            statusIsError: null != eU,
            saveError: ee?.message ?? null,
            submit: eT,
        }),
    });
}
function V(e) {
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
        g = (0, R.TN)(i),
        p = (0, R.Sj)(u, i, (e) => ({ id: e, value: e, label: e })),
        v = {
            label: t.label,
            hideLabel: null != l,
            options: !0 === t.multiple ? (0, R.U5)(p, g) : p,
            placeholder: o,
            onQueryChange: f,
            matchSorterOptions: h,
            disabled: a,
            fullWidth: !0,
            clearable: !0,
        };
    return (0, n.jsxs)("div", {
        className: null == l ? K._6 : K.qs,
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
function J(e) {
    let { projectId: t, isPreview: l, guildId: i, fallback: a, ...s } = e,
        u = (0, p.A)(i, s.def.channel_filter),
        o = r.useMemo(() => (0, R.TN)(s.value), [s.value]),
        d = (0, R.Q_)(t, i, l, o);
    return null == u
        ? a
        : (0, n.jsx)(V, {
              ...s,
              options: u,
              placeholder: L.intl.string("category" === s.def.channel_filter ? T.default.ZrW1En : T.default.iZIF9m),
              warning: d ? L.intl.string(T.default.BudgU2) : void 0,
          });
}
function Y(e) {
    let { guildId: t, ...l } = e;
    return (0, n.jsx)(V, { ...l, options: (0, b.A)(t) });
}
function X(e) {
    let { guildId: t, ...l } = e,
        { options: r, onQueryChange: i, matchSorterOptions: a } = (0, v.A)(t, (0, R.TN)(l.value));
    return (0, n.jsx)(V, { ...l, options: r, onQueryChange: i, matchSorterOptions: a });
}
function Q(e) {
    let { projectId: t, isPreview: l, guildId: r, fallback: i, ...a } = e;
    if (null == r) return i;
    switch (a.def.type) {
        case "channel":
            return (0, n.jsx)(J, { ...a, projectId: t, isPreview: l, guildId: r, fallback: i });
        case "role":
            return (0, n.jsx)(Y, { ...a, guildId: r });
        default:
            return (0, n.jsx)(X, { ...a, guildId: r });
    }
}
