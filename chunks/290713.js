l.d(t, { A: () => z });
var n = l(477900),
    i = l(582128),
    a = l(855986),
    r = l(858899),
    u = l(691885),
    s = l(150934),
    o = l(103557),
    d = l(95477),
    c = l(834730),
    f = l(43990),
    m = l(289873),
    p = l(534514),
    h = l(890497),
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
    U = l(760751);
let G = ["label", "description"];
function F(e) {
    let t,
        l,
        r,
        { value: u, onChange: s, maxOptionsVisible: o = 6, ...d } = e,
        { allOptions: c, runningIds: f } =
            (i.useEffect(() => {
                q.A.getDetectableGames();
            }, []),
            (t = (0, a.bG)([U.A], () => U.A.games)),
            (l = (0, a.bG)([R.Ay], () =>
                R.Ay.getRunningGames()
                    .flatMap((e) => (null != e.id ? [e.id] : []))
                    .join(","),
            )),
            (r = i.useMemo(() => {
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
            i.useMemo(() => ({ allOptions: r, runningIds: l.split(",") }), [r, l])),
        [m, p] = i.useState(""),
        g = i.useMemo(() => {
            let e, t, l, n;
            return (
                (e = new Set(u)),
                (l = new Set(
                    (t =
                        "" === m.trim()
                            ? c.filter((t) => e.has(t.value) || f.includes(t.value))
                            : (0, O.Ht)([...c], m, { keys: G }).slice(0, 50)).map((e) => e.value),
                )),
                (n = u
                    .filter((e) => !l.has(e))
                    .map((e) => c.find((t) => t.value === e) ?? { id: e, value: e, label: e })),
                (0, M.U5)([...t, ...n], u)
            );
        }, [c, m, f, u]);
    return (0, n.jsx)(h.Z, {
        ...d,
        selectionMode: "multiple",
        wrapTags: !0,
        fullWidth: !0,
        value: [...u],
        options: g,
        maxOptionsVisible: o,
        customMatchSorter: H,
        onQueryChange: (e) => p(e.target.value),
        onSelectionChange: (e) => {
            (p(""), s(e));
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
            hint: a,
            value: r,
            pickingEmpty: u,
            disabled: o,
            onChange: d,
            onPickingEmptyChange: f,
        } = e,
        m = i.useMemo(() => (Array.isArray(r) ? r : []), [r]),
        p = Array.isArray(r) && 0 === r.length && !u,
        h = i.useId(),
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
                value: m,
                disabled: o,
                "aria-invalid": u,
                "aria-errormessage": u ? h : void 0,
                onChange: (e) => {
                    (f(0 === e.length), d(e));
                },
            }),
            u
                ? (0, n.jsx)(c.E, {
                      id: h,
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: N.intl.string(T.default["/++Pf+"]),
                  })
                : null,
            (0, n.jsx)(s.S, {
                label: N.intl.string(g ? T.default.dbuk9m : T.default["4I6yiG"]),
                checked: p,
                disabled: o,
                onChange: (e) => {
                    (f(!e), d([]));
                },
            }),
            g || null == a ? null : (0, n.jsx)(A.A, { text: a, variant: "body-xs/normal", color: "text-muted" }),
        ],
    });
}
var K = l(183265);
let W = { values: {}, secrets: {} };
function z(e) {
    let {
            projectId: t,
            scopeKeys: l,
            note: h,
            notifyAgent: g = !1,
            isPreview: v = !1,
            onSaved: b,
            locked: D = !1,
            saveTimeoutMs: $,
            children: O,
        } = e,
        q = (0, a.bG)([w.A], () => w.A.getSettings(t)),
        [R, U] = i.useState(W),
        G = JSON.stringify(q?.values ?? null),
        [F, H] = i.useState({ storedKey: G, settings: q });
    if (F.storedKey !== G) {
        H({ storedKey: G, settings: q });
        let e = F.settings,
            t = null != e && null != q ? { ...e, schema: q.schema } : e,
            l = Object.entries(R.values).filter((e) => {
                let [l, n] = e;
                return !(0, _.L8)(t, l, n);
            });
        l.length !== Object.keys(R.values).length && U({ ...R, values: Object.fromEntries(l) });
    }
    let [z, Z] = i.useState({}),
        [V, Y] = i.useState(!1),
        J = V || D,
        [Q, ee] = i.useState(!1),
        et = i.useRef(0),
        [el, en] = i.useState(!1),
        [ei, ea] = i.useState(null),
        er = i.useId(),
        eu = i.useId(),
        [es, eo] = i.useState({}),
        ed = i.useCallback((e, t) => {
            eo((l) => (l[e] === t ? l : { ...l, [e]: t }));
        }, []),
        ec = i.useCallback(
            (e, t) => {
                (ee(!1),
                    ea((t) => (t === e ? null : t)),
                    U((l) => {
                        if (!(0, _.OD)(q, e, t)) return { ...l, values: { ...l.values, [e]: t } };
                        let { [e]: n, ...i } = l.values;
                        return { ...l, values: i };
                    }));
            },
            [q],
        ),
        ef = i.useCallback((e, t) => {
            (ee(!1), U((l) => ({ ...l, secrets: { ...l.secrets, [e]: t } })));
        }, []),
        em = i.useMemo(() => q?.schema ?? [], [q]),
        ep = (0, M.Tj)(t, v);
    function eh(e) {
        return R.values[e.key] ?? q?.values[e.key];
    }
    let eg = i.useMemo(
            () =>
                (q?.secrets ?? []).map((e) => ({ ...e, def: em.find((t) => t.key === e.name && "secret" === t.type) })),
            [em, q],
        ),
        ev = em.filter((e) => "secret" !== e.type),
        eb = new Map(eg.map((e) => [e.name, e])),
        ey = (0, E.CK)(l).filter((e) => ev.some((t) => t.key === e) || eb.has(e)),
        ex = ey.length > 0,
        ej = null == q ? null : (0, E.Nx)(ey, q),
        ek = i.useMemo(() => {
            let e = {};
            for (let [t, l] of Object.entries(R.secrets)) "" !== l.trim() && (e[t] = l.trim());
            return { ...(0, _.DG)(q, R.values), ...(0, _.mU)(em, e) };
        }, [R, em, q]),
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
        eP = em.some((e) => "game" === e.type && !0 === es[e.key]),
        eI = (null != ek.values || null != ek.secrets || eC) && !eP,
        eT = i.useCallback(async () => {
            if (eP) return !1;
            if (null != eE) return (en(!0), ea(eE), document.getElementById(`${er}-${eE}`)?.focus(), !1);
            if (!eI || V) return !0;
            (Y(!0), ee(!1));
            let e = ++et.current,
                l = "" !== ew;
            function n(e) {
                (!(function (e, t) {
                    let { rebuildRequired: l, notifyAgent: n, incomplete: i = !1 } = t;
                    n || P.A.hasPendingSettingsRequest(e)
                        ? i || (0, I.dv)(e, N.intl.string(T.default["08bsJL"]))
                        : l && (0, S.ss)(e);
                })(t, { rebuildRequired: e, notifyAgent: g, incomplete: l }),
                    l
                        ? (0, r.P0)({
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
                                    })(e, R),
                                ),
                                Z((e) =>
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
                return (n(t.value.rebuildRequired), U(W), Z({}), en(!1), !0);
            } catch {
                return (ee(!0), !1);
            } finally {
                Y(!1);
            }
        }, [eI, eE, R, er, eP, g, b, t, $, V, ew, ek]);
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
                        fieldId: `${er}-${e.key}`,
                        label: e.label,
                        help: e.hint,
                        labelsInput: !1,
                        optional: !C(e),
                    });
            })(e),
            i = eN(e),
            a = null == l ? i : eL(e),
            r = e.key;
        if ("select" === e.type) {
            let t = eh(e),
                i = (e.options ?? []).map((e) => ({ id: e.value, label: e.label, value: e.value }));
            return (0, n.jsxs)(
                "div",
                {
                    className: null == l ? K._6 : K.qs,
                    children: [
                        l,
                        !0 === e.multiple
                            ? (0, n.jsx)(u.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: i,
                                  value: Array.isArray(t) ? t : [],
                                  onSelectionChange: (e) => ec(r, e),
                                  selectionMode: "multiple",
                                  wrapTags: !0,
                                  disabled: J,
                                  fullWidth: !0,
                              })
                            : (0, n.jsx)(u.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: i,
                                  value: "string" == typeof t ? t : void 0,
                                  onSelectionChange: (e) => ec(r, e),
                                  selectionMode: "single",
                                  disabled: J,
                                  fullWidth: !0,
                              }),
                        null != a ? (0, n.jsx)(A.A, { text: a, variant: "body-xs/normal", color: "text-muted" }) : null,
                    ],
                },
                r,
            );
        }
        return "checkbox" === e.type
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: K._6,
                      children: [
                          (0, n.jsx)(s.S, {
                              label: e.label,
                              checked: !0 === eh(e),
                              onChange: (e) => ec(r, e),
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
                  r,
              )
            : "game" === e.type
              ? (0, n.jsx)(
                    B,
                    {
                        def: e,
                        heading: l,
                        hint: a,
                        value: eh(e),
                        pickingEmpty: !0 === es[e.key],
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
                          guildId: ep,
                          def: e,
                          heading: l,
                          hint: a,
                          value: eh(e),
                          disabled: J,
                          onChange: (e) => ec(r, e),
                          fallback: eD(e, i),
                      },
                      r,
                  )
                : eD(e, i);
    }
    function eD(e, t) {
        let l = e.key,
            i = eh(e);
        if (ex) {
            let t = `${er}-${l}`,
                a = C(e),
                r = null != e.hint && "" !== e.hint,
                { markId: u, helpId: s } = (0, k.x)(t),
                c = [a ? null : u, r ? s : null].filter((e) => null != e).join(" "),
                f = {
                    id: t,
                    name: e.key,
                    required: a,
                    "aria-describedby": "" === c ? void 0 : c,
                    helperText: eL(e),
                    onChange: (e) => ec(l, e),
                    disabled: J,
                };
            return (0, n.jsxs)(
                "div",
                {
                    className: K.qs,
                    children: [
                        (0, n.jsx)(k.A, { fieldId: t, label: e.label, help: e.hint, optional: !a }),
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
                      className: K._6,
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
                    fieldId: `${er}-${e.name}`,
                    name: e.name,
                    label: t,
                    help: e.def?.hint,
                    hosts: e.def?.hosts,
                    stored: e.set,
                    replacing: !0 === z[e.name],
                    onReplace: () => Z((t) => ({ ...t, [e.name]: !0 })),
                    required: e.def?.required === !0,
                    value: R.secrets[e.name] ?? "",
                    onChange: (t) => ef(e.name, t),
                    disabled: J,
                },
                e.name,
            );
        let l = eN(e.def);
        return e.set && !0 !== z[e.name]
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
                              onClick: () => Z((t) => ({ ...t, [e.name]: !0 })),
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
        eU = null != eq && null != eR ? (0, L.hI)(eq.label, eR) : null == eA ? null : (0, L.xM)(eA),
        eG = (0, n.jsxs)("div", {
            className: ex ? K.kP : K.Ek,
            children: [
                null != h && "" !== h
                    ? (0, n.jsx)(A.A, { text: h, variant: "body-sm/normal", color: "text-default", shortLinks: ex })
                    : null,
                null == q
                    ? (0, n.jsx)("div", { className: K.kZ, children: (0, n.jsx)(m.y, {}) })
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
                                          className: K.$w,
                                          "aria-labelledby": eu,
                                          children: [
                                              (0, n.jsxs)("div", {
                                                  className: K.uT,
                                                  children: [
                                                      (0, n.jsx)(p.D, {
                                                          variant: "heading-sm/semibold",
                                                          id: eu,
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
                                      ? (0, n.jsx)("div", { className: K.$w, children: ej.valueKeys.map(eO) })
                                      : null,
                            ],
                        })
                      : ev.map(eM),
            ],
        }),
        eF = (0, n.jsxs)("div", {
            className: K.Ek,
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
            fields: eG,
            secretFields: eF,
            loaded: null != q,
            valueCount: ev.length,
            secretCount: eg.length,
            canSave: eI,
            invalid: eP,
            saving: V,
            isScoped: ex,
            progress: null == eA ? null : { filled: eA.filter((e) => e.filled).length, total: eA.length },
            status: eU,
            statusIsError: null != eR,
            saveError: Q ? N.intl.string(T.default["A5TC+K"]) : null,
            submit: eT,
        }),
    });
}
function Z(e) {
    let {
            def: t,
            heading: l,
            hint: i,
            value: a,
            disabled: r,
            onChange: u,
            options: s,
            placeholder: o,
            warning: d,
            onQueryChange: f,
            matchSorterOptions: m,
        } = e,
        p = (0, M.TN)(a),
        g = (0, M.Sj)(s, a, (e) => ({ id: e, value: e, label: e })),
        v = {
            label: t.label,
            hideLabel: null != l,
            options: !0 === t.multiple ? (0, M.U5)(g, p) : g,
            placeholder: o,
            onQueryChange: f,
            matchSorterOptions: m,
            disabled: r,
            fullWidth: !0,
            clearable: !0,
        };
    return (0, n.jsxs)("div", {
        className: null == l ? K._6 : K.qs,
        children: [
            l,
            !0 === t.multiple
                ? (0, n.jsx)(h.Z, {
                      ...v,
                      selectionMode: "multiple",
                      wrapTags: !0,
                      value: p,
                      onSelectionChange: (e) => u(e ?? []),
                  })
                : (0, n.jsx)(h.Z, { ...v, selectionMode: "single", value: p[0], onSelectionChange: (e) => u(e ?? "") }),
            null != d
                ? (0, n.jsx)(c.E, { variant: "body-xs/normal", color: "text-feedback-warning", children: d })
                : null,
            null != i ? (0, n.jsx)(A.A, { text: i, variant: "body-xs/normal", color: "text-muted" }) : null,
        ],
    });
}
function V(e) {
    let { projectId: t, isPreview: l, guildId: a, fallback: r, ...u } = e,
        s = (0, g.A)(a, u.def.channel_filter),
        o = i.useMemo(() => (0, M.TN)(u.value), [u.value]),
        d = (0, M.Q_)(t, a, l, o);
    return null == s
        ? r
        : (0, n.jsx)(Z, {
              ...u,
              options: s,
              placeholder: N.intl.string(T.default.iZIF9m),
              warning: d ? N.intl.string(T.default.BudgU2) : void 0,
          });
}
function Y(e) {
    let { guildId: t, ...l } = e;
    return (0, n.jsx)(Z, { ...l, options: (0, b.A)(t) });
}
function J(e) {
    let { guildId: t, ...l } = e,
        { options: i, onQueryChange: a, matchSorterOptions: r } = (0, v.A)(t, (0, M.TN)(l.value));
    return (0, n.jsx)(Z, { ...l, options: i, onQueryChange: a, matchSorterOptions: r });
}
function X(e) {
    let { projectId: t, isPreview: l, guildId: i, fallback: a, ...r } = e;
    if (null == i) return a;
    switch (r.def.type) {
        case "channel":
            return (0, n.jsx)(V, { ...r, projectId: t, isPreview: l, guildId: i, fallback: a });
        case "role":
            return (0, n.jsx)(Y, { ...r, guildId: i });
        default:
            return (0, n.jsx)(J, { ...r, guildId: i });
    }
}
