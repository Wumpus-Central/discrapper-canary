t.d(l, { A: () => B });
var n = t(477900),
    a = t(582128),
    r = t(855986),
    i = t(858899),
    s = t(691885),
    u = t(150934),
    o = t(103557),
    d = t(95477),
    c = t(834730),
    f = t(43990),
    m = t(289873),
    h = t(534514),
    p = t(890497),
    g = t(300344),
    v = t(614733),
    x = t(904363),
    b = t(347941),
    j = t(225446),
    y = t(633636),
    k = t(383668),
    A = t(442331),
    S = t(661095),
    w = t(743082),
    C = t(512976);
function E(e) {
    let l = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return e?.required === !0 && ("secret" !== e.type || !l);
}
var P = t(513425),
    T = t(540665),
    N = t(258576),
    I = t(792996),
    M = t(44252),
    _ = t(950902),
    L = t(331322),
    q = t(782973);
t(321073);
var $ = t(896170),
    z = t(273626),
    O = t(787763),
    D = t(760751);
let U = ["label", "description"];
function F(e) {
    let l,
        t,
        i,
        { value: s, onChange: u, maxOptionsVisible: o = 6, ...d } = e,
        { allOptions: c, runningIds: f } =
            (a.useEffect(() => {
                z.A.getDetectableGames();
            }, []),
            (l = (0, r.bG)([D.A], () => D.A.games)),
            (t = (0, r.bG)([O.Ay], () =>
                O.Ay.getRunningGames()
                    .flatMap((e) => (null != e.id ? [e.id] : []))
                    .join(","),
            )),
            (i = a.useMemo(() => {
                let e = new Set(),
                    t = [];
                for (let n of l)
                    e.has(n.id) ||
                        (e.add(n.id),
                        t.push({
                            id: n.id,
                            value: n.id,
                            label: n.name,
                            description: n.aliases.length > 0 ? n.aliases.join(", ") : void 0,
                        }));
                return t;
            }, [l])),
            a.useMemo(() => ({ allOptions: i, runningIds: t.split(",") }), [i, t])),
        [m, h] = a.useState(""),
        g = a.useMemo(() => {
            let e, l, t, n;
            return (
                (e = new Set(s)),
                (t = new Set(
                    (l =
                        "" === m.trim()
                            ? c.filter((l) => e.has(l.value) || f.includes(l.value))
                            : (0, $.Ht)([...c], m, { keys: U }).slice(0, 50)).map((e) => e.value),
                )),
                (n = s
                    .filter((e) => !t.has(e))
                    .map((e) => c.find((l) => l.value === e) ?? { id: e, value: e, label: e })),
                (0, _.U5)([...l, ...n], s)
            );
        }, [c, m, f, s]);
    return (0, n.jsx)(p.Z, {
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
function R(e) {
    let { def: l, hint: t, value: r, pickingEmpty: i, disabled: s, onChange: o, onPickingEmptyChange: d } = e,
        f = a.useMemo(() => (Array.isArray(r) ? r : []), [r]),
        m = Array.isArray(r) && 0 === r.length && !i,
        h = a.useId(),
        p = l.key === q.B ? I.intl.string(N.default.cqWCNY) : (t ?? l.label);
    return (0, n.jsxs)(L.B, {
        gap: 8,
        "data-conjure-game-setting": l.key,
        children: [
            (0, n.jsx)(c.E, { variant: "body-sm/normal", color: "text-default", children: p }),
            (0, n.jsx)(F, {
                label: l.label,
                hideLabel: !0,
                placeholder: I.intl.string(N.default["74Afoq"]),
                value: f,
                disabled: s,
                "aria-invalid": i,
                "aria-errormessage": i ? h : void 0,
                onChange: (e) => {
                    (d(0 === e.length), o(e));
                },
            }),
            i
                ? (0, n.jsx)(c.E, {
                      id: h,
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: I.intl.string(N.default["/++Pf+"]),
                  })
                : null,
            (0, n.jsx)(u.S, {
                label: I.intl.string(N.default.dbuk9m),
                checked: m,
                disabled: s,
                onChange: (e) => {
                    (d(!e), o([]));
                },
            }),
        ],
    });
}
var G = t(183265);
let K = { values: {}, secrets: {} };
function B(e) {
    let { projectId: l, scopeKeys: t, note: p, notifyAgent: g = !1, isPreview: v = !1, onSaved: x, children: L } = e,
        q = (0, r.bG)([A.A], () => A.A.getSettings(l)),
        [$, z] = a.useState(K),
        [O, D] = a.useState({}),
        [U, F] = a.useState(!1),
        [H, B] = a.useState(!1),
        [W, Z] = a.useState(!1),
        [Q, V] = a.useState(null),
        J = a.useId(),
        Y = a.useId(),
        [ee, el] = a.useState({}),
        et = a.useCallback((e, l) => {
            el((t) => (t[e] === l ? t : { ...t, [e]: l }));
        }, []),
        en = a.useCallback((e, l) => {
            (B(!1), V((l) => (l === e ? null : l)), z((t) => ({ ...t, values: { ...t.values, [e]: l } })));
        }, []),
        ea = a.useCallback((e, l) => {
            (B(!1), z((t) => ({ ...t, secrets: { ...t.secrets, [e]: l } })));
        }, []),
        er = a.useMemo(() => q?.schema ?? [], [q]),
        ei = (0, _.Tj)(l, v);
    function es(e) {
        return $.values[e.key] ?? q?.values[e.key];
    }
    let eu = a.useMemo(
            () =>
                (q?.secrets ?? []).map((e) => ({ ...e, def: er.find((l) => l.key === e.name && "secret" === l.type) })),
            [er, q],
        ),
        eo = er.filter((e) => "secret" !== e.type),
        ed = new Map(eu.map((e) => [e.name, e])),
        ec = (0, C.CK)(t).filter((e) => eo.some((l) => l.key === e) || ed.has(e)),
        ef = ec.length > 0,
        em = null == q ? null : (0, C.Nx)(ec, q),
        eh = a.useMemo(() => {
            let e = {};
            for (let [l, t] of Object.entries($.secrets)) "" !== t.trim() && (e[l] = t.trim());
            return { ...(0, S.DG)(q, $.values), ...(0, S.mU)(er, e) };
        }, [$, er, q]),
        ep = ef && null != q ? (0, M.ue)(ec, q, { values: $.values, secrets: $.secrets }) : null,
        eg = (0, M.eX)((ep ?? []).filter((e) => e.needed).map((e) => e.label));
    function ev(e) {
        let l = ef ? (0, M.q9)(e, $.values[e.key]) : null;
        if (null != l)
            return "min" === l.kind
                ? I.intl.formatToPlainString(N.default.kDApFd, { min: l.min })
                : "max" === l.kind
                  ? I.intl.formatToPlainString(N.default["5ft/Ii"], { max: l.max })
                  : I.intl.string(N.default["0A2STI"]);
    }
    let ex = (em?.valueKeys ?? []).map((e) => eo.find((l) => l.key === e)).find((e) => null != e && null != ev(e)),
        eb = null == ex ? null : ex.key,
        ej = null != eb,
        ey = er.some((e) => "game" === e.type && !0 === ee[e.key]),
        ek = (null != eh.values || null != eh.secrets || ej) && !ey,
        eA = a.useCallback(async () => {
            if (ey) return !1;
            if (null != eb) return (Z(!0), V(eb), document.getElementById(`${J}-${eb}`)?.focus(), !1);
            if (!ek || U) return !0;
            (F(!0), B(!1));
            try {
                let { rebuildRequired: e } = await (0, w.nU)(l, eh),
                    t = "" !== eg;
                return (
                    !(function (e, l) {
                        let { rebuildRequired: t, notifyAgent: n, incomplete: a = !1 } = l;
                        n || P.A.hasPendingSettingsRequest(e)
                            ? a || (0, T.dv)(e, I.intl.string(N.default["08bsJL"]))
                            : t && (0, w.ss)(e);
                    })(l, { rebuildRequired: e, notifyAgent: g, incomplete: t }),
                    z(K),
                    D({}),
                    Z(!1),
                    t
                        ? (0, i.P0)({
                              text: I.intl.formatToPlainString(N.default["xfz7+k"], { items: eg }),
                              variant: "success",
                          })
                        : x?.(),
                    !0
                );
            } catch {
                return (B(!0), !1);
            } finally {
                F(!1);
            }
        }, [ek, eb, J, ey, g, x, l, U, eg, eh]);
    function eS(e) {
        let l = [
            e?.hint != null && "" !== e.hint ? e.hint : void 0,
            e?.requires_rebuild === !0 ? I.intl.string(N.default["4kCM6H"]) : void 0,
            e?.type === "secret" && null != e.hosts && e.hosts.length > 0
                ? I.intl.formatToPlainString(N.default.Ww9HFO, { hosts: e.hosts.join(", ") })
                : void 0,
        ].filter((e) => null != e);
        return 0 === l.length ? void 0 : l.join(" ");
    }
    function ew(e) {
        return !0 === e.requires_rebuild ? I.intl.string(N.default["4kCM6H"]) : void 0;
    }
    function eC(e) {
        let l = (function (e) {
                if (ef)
                    return (0, n.jsx)(y.A, {
                        fieldId: `${J}-${e.key}`,
                        label: e.label,
                        help: e.hint,
                        labelsInput: !1,
                        optional: !E(e),
                    });
            })(e),
            t = eS(e),
            a = null == l ? t : ew(e),
            r = e.key;
        if ("select" === e.type) {
            let t = es(e),
                i = (e.options ?? []).map((e) => ({ id: e.value, label: e.label, value: e.value }));
            return (0, n.jsxs)(
                "div",
                {
                    className: null == l ? G._6 : G.qs,
                    children: [
                        l,
                        !0 === e.multiple
                            ? (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: i,
                                  value: Array.isArray(t) ? t : [],
                                  onSelectionChange: (e) => en(r, e),
                                  selectionMode: "multiple",
                                  wrapTags: !0,
                                  disabled: U,
                                  fullWidth: !0,
                              })
                            : (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != l,
                                  options: i,
                                  value: "string" == typeof t ? t : void 0,
                                  onSelectionChange: (e) => en(r, e),
                                  selectionMode: "single",
                                  disabled: U,
                                  fullWidth: !0,
                              }),
                        null != a ? (0, n.jsx)(k.A, { text: a, variant: "body-xs/normal", color: "text-muted" }) : null,
                    ],
                },
                r,
            );
        }
        return "checkbox" === e.type
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: G._6,
                      children: [
                          (0, n.jsx)(u.S, {
                              label: e.label,
                              checked: !0 === es(e),
                              onChange: (e) => en(r, e),
                              disabled: U,
                          }),
                          null != t
                              ? (0, n.jsx)(k.A, {
                                    text: t,
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    shortLinks: ef,
                                })
                              : null,
                      ],
                  },
                  r,
              )
            : "game" === e.type
              ? (0, n.jsx)(
                    R,
                    {
                        def: e,
                        hint: t,
                        value: es(e),
                        pickingEmpty: !0 === ee[e.key],
                        disabled: U,
                        onChange: (l) => en(e.key, l),
                        onPickingEmptyChange: (l) => et(e.key, l),
                    },
                    e.key,
                )
              : "channel" === e.type || "role" === e.type || "user" === e.type
                ? (0, n.jsx)(
                      X,
                      {
                          guildId: ei,
                          def: e,
                          heading: l,
                          hint: a,
                          value: es(e),
                          disabled: U,
                          onChange: (e) => en(r, e),
                          fallback: eE(e, t),
                      },
                      r,
                  )
                : eE(e, t);
    }
    function eE(e, l) {
        let t = e.key,
            a = es(e);
        if (ef) {
            let l = `${J}-${t}`,
                r = E(e),
                i = null != e.hint && "" !== e.hint,
                { markId: s, helpId: u } = (0, y.x)(l),
                c = [r ? null : s, i ? u : null].filter((e) => null != e).join(" "),
                f = {
                    id: l,
                    name: e.key,
                    required: r,
                    "aria-describedby": "" === c ? void 0 : c,
                    helperText: ew(e),
                    onChange: (e) => en(t, e),
                    disabled: U,
                };
            return (0, n.jsxs)(
                "div",
                {
                    className: G.qs,
                    children: [
                        (0, n.jsx)(y.A, { fieldId: l, label: e.label, help: e.hint, optional: !r }),
                        !0 === e.multiline
                            ? (0, n.jsx)(o.f, {
                                  ...f,
                                  value: "string" == typeof a ? a : "",
                                  rows: 6,
                                  maxRows: 15,
                                  autosize: !0,
                              })
                            : (0, n.jsx)(d.k, {
                                  ...f,
                                  autoComplete: "off",
                                  error: W ? ev(e) : void 0,
                                  value: Array.isArray(a) ? a.join(", ") : null == a ? "" : String(a),
                                  fullWidth: !0,
                                  ...("number" === e.type
                                      ? { type: "number", min: e.min, max: e.max, step: e.step }
                                      : {}),
                              }),
                    ],
                },
                t,
            );
        }
        return !0 === e.multiline
            ? (0, n.jsx)(
                  o.f,
                  {
                      label: e.label,
                      helperText: l,
                      required: E(e),
                      value: "string" == typeof a ? a : "",
                      onChange: (e) => en(t, e),
                      disabled: U,
                      rows: 6,
                      maxRows: 15,
                      autosize: !0,
                  },
                  t,
              )
            : (0, n.jsxs)(
                  "div",
                  {
                      className: G._6,
                      children: [
                          (0, n.jsx)(d.k, {
                              label: e.label,
                              name: e.key,
                              autoComplete: "off",
                              required: E(e),
                              value: Array.isArray(a) ? a.join(", ") : null == a ? "" : String(a),
                              onChange: (e) => en(t, e),
                              disabled: U,
                              fullWidth: !0,
                              ...("number" === e.type ? { type: "number", min: e.min, max: e.max, step: e.step } : {}),
                          }),
                          null != l
                              ? (0, n.jsx)(k.A, { text: l, variant: "body-xs/normal", color: "text-muted" })
                              : null,
                      ],
                  },
                  t,
              );
    }
    function eP(e) {
        let l = e.def?.label ?? e.name;
        if (ef)
            return (0, n.jsx)(
                b.A,
                {
                    fieldId: `${J}-${e.name}`,
                    name: e.name,
                    label: l,
                    help: e.def?.hint,
                    hosts: e.def?.hosts,
                    stored: e.set,
                    replacing: !0 === O[e.name],
                    onReplace: () => D((l) => ({ ...l, [e.name]: !0 })),
                    required: e.def?.required === !0,
                    value: $.secrets[e.name] ?? "",
                    onChange: (l) => ea(e.name, l),
                    disabled: U,
                },
                e.name,
            );
        let t = eS(e.def);
        return e.set && !0 !== O[e.name]
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: G.tx,
                      children: [
                          (0, n.jsxs)("div", {
                              className: G.DE,
                              children: [
                                  (0, n.jsx)(c.E, { variant: "body-sm/medium", color: "text-default", children: l }),
                                  (0, n.jsx)(c.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      tag: "span",
                                      children:
                                          "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
                                  }),
                                  null != t
                                      ? (0, n.jsx)(k.A, { text: t, variant: "body-xs/normal", color: "text-muted" })
                                      : null,
                              ],
                          }),
                          (0, n.jsx)(f.$, {
                              variant: "secondary",
                              size: "sm",
                              text: I.intl.string(N.default.RsvBGf),
                              "aria-label": I.intl.formatToPlainString(N.default.WjoM7z, { label: l }),
                              disabled: U,
                              onClick: () => D((l) => ({ ...l, [e.name]: !0 })),
                          }),
                      ],
                  },
                  e.name,
              )
            : (0, n.jsxs)(
                  "div",
                  {
                      className: G._6,
                      children: [
                          (0, n.jsx)(d.k, {
                              label: l,
                              name: e.name,
                              type: "password",
                              autoComplete: "off",
                              placeholder: e.set
                                  ? "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                                  : void 0,
                              required: E(e.def, e.set),
                              value: $.secrets[e.name] ?? "",
                              onChange: (l) => ea(e.name, l),
                              disabled: U,
                              fullWidth: !0,
                          }),
                          null != t
                              ? (0, n.jsx)(k.A, { text: t, variant: "body-xs/normal", color: "text-muted" })
                              : null,
                      ],
                  },
                  e.name,
              );
    }
    function eT(e) {
        let l = ed.get(e);
        if (null != l) return eP(l);
        let t = eo.find((l) => l.key === e);
        return null == t ? null : eC(t);
    }
    let eN = H
            ? (0, n.jsx)(c.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  role: "alert",
                  children: I.intl.string(N.default["A5TC+K"]),
              })
            : null,
        eI = eo.find((e) => e.key === Q),
        eM = null == eI ? void 0 : ev(eI),
        e_ = null != eI && null != eM ? (0, M.hI)(eI.label, eM) : null == ep ? null : (0, M.xM)(ep),
        eL = (0, n.jsxs)("div", {
            className: ef ? G.kP : G.Ek,
            children: [
                null != p && "" !== p
                    ? (0, n.jsx)(k.A, { text: p, variant: "body-sm/normal", color: "text-default", shortLinks: ef })
                    : null,
                null == q
                    ? (0, n.jsx)("div", { className: G.kZ, children: (0, n.jsx)(m.y, {}) })
                    : 0 === eo.length && 0 === eu.length
                      ? (0, n.jsx)(c.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: I.intl.string(N.default.lJJayk),
                        })
                      : null,
                null == em
                    ? null
                    : ef
                      ? (0, n.jsxs)(n.Fragment, {
                            children: [
                                em.secretKeys.length > 0
                                    ? (0, n.jsx)(j.A, {
                                          title: I.intl.string(N.default["xEfQj/"]),
                                          children: em.secretKeys.map(eT),
                                      })
                                    : null,
                                em.sectioned
                                    ? (0, n.jsxs)("section", {
                                          className: G.$w,
                                          "aria-labelledby": Y,
                                          children: [
                                              (0, n.jsxs)("div", {
                                                  className: G.uT,
                                                  children: [
                                                      (0, n.jsx)(h.D, {
                                                          variant: "heading-sm/semibold",
                                                          id: Y,
                                                          children: I.intl.string(N.default["I+6HlE"]),
                                                      }),
                                                      (0, n.jsx)(c.E, {
                                                          variant: "body-xs/normal",
                                                          color: "text-muted",
                                                          children: I.intl.string(N.default.ZyFI3A),
                                                      }),
                                                  ],
                                              }),
                                              em.valueKeys.map(eT),
                                          ],
                                      })
                                    : em.valueKeys.length > 0
                                      ? (0, n.jsx)("div", { className: G.$w, children: em.valueKeys.map(eT) })
                                      : null,
                            ],
                        })
                      : eo.map(eC),
                eN,
            ],
        }),
        eq = (0, n.jsxs)("div", {
            className: G.Ek,
            children: [
                (0, n.jsx)(c.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    selectable: !0,
                    children: I.intl.string(N.default.jgDBJZ),
                }),
                eu.map(eP),
                eN,
            ],
        });
    return (0, n.jsx)(n.Fragment, {
        children: L({
            fields: eL,
            secretFields: eq,
            loaded: null != q,
            valueCount: eo.length,
            secretCount: eu.length,
            canSave: ek,
            invalid: ey,
            saving: U,
            isScoped: ef,
            progress: null == ep ? null : { filled: ep.filter((e) => e.filled).length, total: ep.length },
            status: e_,
            statusIsError: null != eM,
            submit: eA,
        }),
    });
}
function W(e) {
    let {
            def: l,
            heading: t,
            hint: a,
            value: r,
            disabled: i,
            onChange: s,
            options: u,
            placeholder: o,
            onQueryChange: d,
            matchSorterOptions: c,
        } = e,
        f = (0, _.TN)(r),
        m = (0, _.Sj)(u, r, (e) => ({ id: e, value: e, label: e })),
        h = {
            label: l.label,
            hideLabel: null != t,
            options: !0 === l.multiple ? (0, _.U5)(m, f) : m,
            placeholder: o,
            onQueryChange: d,
            matchSorterOptions: c,
            disabled: i,
            fullWidth: !0,
            clearable: !0,
        };
    return (0, n.jsxs)("div", {
        className: null == t ? G._6 : G.qs,
        children: [
            t,
            !0 === l.multiple
                ? (0, n.jsx)(p.Z, {
                      ...h,
                      selectionMode: "multiple",
                      wrapTags: !0,
                      value: f,
                      onSelectionChange: (e) => s(e ?? []),
                  })
                : (0, n.jsx)(p.Z, { ...h, selectionMode: "single", value: f[0], onSelectionChange: (e) => s(e ?? "") }),
            null != a ? (0, n.jsx)(k.A, { text: a, variant: "body-xs/normal", color: "text-muted" }) : null,
        ],
    });
}
function Z(e) {
    let { guildId: l, fallback: t, ...a } = e,
        r = (0, g.A)(l, a.def.channel_filter);
    return null == r ? t : (0, n.jsx)(W, { ...a, options: r, placeholder: I.intl.string(N.default.iZIF9m) });
}
function Q(e) {
    let { guildId: l, ...t } = e;
    return (0, n.jsx)(W, { ...t, options: (0, x.A)(l) });
}
function V(e) {
    let { guildId: l, ...t } = e,
        { options: a, onQueryChange: r, matchSorterOptions: i } = (0, v.A)(l, (0, _.TN)(t.value));
    return (0, n.jsx)(W, { ...t, options: a, onQueryChange: r, matchSorterOptions: i });
}
function X(e) {
    let { guildId: l, fallback: t, ...a } = e;
    if (null == l) return t;
    switch (a.def.type) {
        case "channel":
            return (0, n.jsx)(Z, { ...a, guildId: l, fallback: t });
        case "role":
            return (0, n.jsx)(Q, { ...a, guildId: l });
        default:
            return (0, n.jsx)(V, { ...a, guildId: l });
    }
}
