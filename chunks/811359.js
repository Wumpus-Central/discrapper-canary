t.d(l, { A: () => F });
var n = t(477900),
    r = t(582128),
    i = t(855986),
    a = t(858899),
    s = t(691885),
    u = t(150934),
    o = t(103557),
    d = t(95477),
    c = t(834730),
    f = t(43990),
    m = t(289873),
    g = t(534514),
    h = t(890497),
    v = t(300344),
    p = t(614733),
    x = t(904363),
    b = t(347941),
    y = t(225446),
    j = t(536593),
    k = t(633636),
    w = t(383668),
    S = t(442331),
    A = t(661095),
    C = t(743082),
    P = t(512976);
function T(e) {
    let l = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return e?.required === !0 && ("secret" !== e.type || !l);
}
var E = t(934375),
    L = t(513425),
    D = t(596556),
    N = t(215380),
    I = t(146587),
    _ = t(44252),
    $ = t(950902),
    M = t(657217),
    q = t(183265);
let O = { values: {}, secrets: {} };
function F(e) {
    let {
            projectId: l,
            scopeKeys: t,
            note: h,
            notifyAgent: v = !1,
            isPreview: p = !1,
            onSaved: x,
            locked: F = !1,
            saveTimeoutMs: Z,
            children: R,
        } = e,
        H = (0, i.bG)([S.A], () => S.A.getSettings(l)),
        [K, W] = r.useState(O),
        z = JSON.stringify(H?.values ?? null),
        [G, B] = r.useState({ storedKey: z, settings: H });
    if (G.storedKey !== z) {
        B({ storedKey: z, settings: H });
        let e = G.settings,
            l = null != e && null != H ? { ...e, schema: H.schema } : e,
            t = Object.entries(K.values).filter((e) => {
                let [t, n] = e;
                return !(0, A.L8)(l, t, n);
            });
        t.length !== Object.keys(K.values).length && W({ ...K, values: Object.fromEntries(t) });
    }
    let [J, X] = r.useState({}),
        [Y, V] = r.useState(!1),
        Q = Y || F,
        [ee, el] = r.useState(null),
        et = r.useRef(0),
        [en, er] = r.useState(!1),
        [ei, ea] = r.useState(null),
        es = r.useId(),
        eu = r.useId(),
        [eo, ed] = r.useState({}),
        ec = r.useCallback((e, l) => {
            ed((t) => (t[e] === l ? t : { ...t, [e]: l }));
        }, []),
        ef = r.useCallback(
            (e, l) => {
                (el(null),
                    ea((l) => (l === e ? null : l)),
                    W((t) => {
                        if (!(0, A.OD)(H, e, l)) return { ...t, values: { ...t.values, [e]: l } };
                        let { [e]: n, ...r } = t.values;
                        return { ...t, values: r };
                    }));
            },
            [H],
        ),
        em = r.useCallback((e, l) => {
            (el(null), W((t) => ({ ...t, secrets: { ...t.secrets, [e]: l } })));
        }, []),
        eg = r.useMemo(() => H?.schema ?? [], [H]),
        eh = (0, $.Tj)(l, p);
    function ev(e) {
        return K.values[e.key] ?? H?.values[e.key];
    }
    let ep = r.useMemo(
            () =>
                (H?.secrets ?? []).map((e) => ({ ...e, def: eg.find((l) => l.key === e.name && "secret" === l.type) })),
            [eg, H],
        ),
        ex = eg.filter((e) => "secret" !== e.type),
        eb = new Map(ep.map((e) => [e.name, e])),
        ey = (0, P.CK)(t).filter((e) => ex.some((l) => l.key === e) || eb.has(e)),
        ej = ey.length > 0,
        ek = null == H ? null : (0, P.Nx)(ey, H),
        ew = r.useMemo(() => {
            let e = {};
            for (let [l, t] of Object.entries(K.secrets)) "" !== t.trim() && (e[l] = t.trim());
            return { ...(0, A.DG)(H, K.values), ...(0, A.mU)(eg, e) };
        }, [K, eg, H]),
        eS = ej && null != H ? (0, _.ue)(ey, H, { values: K.values, secrets: K.secrets }) : null,
        eA = (0, _.eX)((eS ?? []).filter((e) => e.needed).map((e) => e.label));
    function eC(e) {
        let l = ej ? (0, _.q9)(e, K.values[e.key]) : null;
        if (null != l)
            return "min" === l.kind
                ? I.intl.formatToPlainString(N.default.kDApFd, { min: l.min })
                : "max" === l.kind
                  ? I.intl.formatToPlainString(N.default["5ft/Ii"], { max: l.max })
                  : I.intl.string(N.default["0A2STI"]);
    }
    let eP = (ek?.valueKeys ?? []).map((e) => ex.find((l) => l.key === e)).find((e) => null != e && null != eC(e)),
        eT = null == eP ? null : eP.key,
        eE = null != eT,
        eL = eg.some((e) => "game" === e.type && !0 === eo[e.key]),
        eD = (null != ew.values || null != ew.secrets || eE) && !eL,
        eN = r.useCallback(async () => {
            if (eL) return !1;
            if (null != eT) return (er(!0), ea(eT), document.getElementById(`${es}-${eT}`)?.focus(), !1);
            if (!eD || Y) return !0;
            (V(!0), el(null));
            let e = ++et.current,
                t = "" !== eA;
            function n(e) {
                (!(function (e, l) {
                    let { rebuildRequired: t, notifyAgent: n, incomplete: r = !1 } = l;
                    n || L.A.hasPendingSettingsRequest(e)
                        ? r || (0, D.dv)(e, I.intl.string(N.default["08bsJL"]), void 0, { queueBehindTurn: !0 })
                        : t && (0, C.ss)(e);
                })(l, { rebuildRequired: e, notifyAgent: v, incomplete: t }),
                    t
                        ? (0, a.P0)({
                              text: I.intl.formatToPlainString(N.default["xfz7+k"], { items: eA }),
                              variant: "success",
                          })
                        : x?.());
            }
            let r = (0, C.nU)(l, ew);
            try {
                let l = await (0, j.W)(r, Z ?? null);
                if (!l.answered)
                    return (
                        (0, j.a)(r, (l) => {
                            let { rebuildRequired: t } = l;
                            et.current === e &&
                                (n(t),
                                W((e) =>
                                    (function (e, l) {
                                        function t(e, l) {
                                            return Object.fromEntries(
                                                Object.entries(e).filter((e) => {
                                                    let [t, n] = e;
                                                    return !(t in l) || l[t] !== n;
                                                }),
                                            );
                                        }
                                        return { values: t(e.values, l.values), secrets: t(e.secrets, l.secrets) };
                                    })(e, K),
                                ),
                                X((e) =>
                                    Object.fromEntries(
                                        Object.entries(e).filter((e) => {
                                            let [l] = e;
                                            return !(l in K.secrets);
                                        }),
                                    ),
                                ),
                                el(null));
                        }),
                        el({ message: I.intl.string(N.default["A5TC+K"]), fieldKey: null }),
                        !1
                    );
                return (n(l.value.rebuildRequired), W(O), X({}), er(!1), !0);
            } catch (e) {
                return (el((0, E.qr)(e, eg)), !1);
            } finally {
                V(!1);
            }
        }, [eD, eT, K, es, eL, v, x, l, Z, Y, eg, eA, ew]);
    function eI(e) {
        let l = [
            e?.hint != null && "" !== e.hint ? e.hint : void 0,
            e?.requires_rebuild === !0 ? I.intl.string(N.default["4kCM6H"]) : void 0,
            e?.type === "secret" && null != e.hosts && e.hosts.length > 0
                ? I.intl.formatToPlainString(N.default.Ww9HFO, { hosts: e.hosts.join(", ") })
                : void 0,
        ].filter((e) => null != e);
        return 0 === l.length ? void 0 : l.join(" ");
    }
    function e_(e) {
        return !0 === e.requires_rebuild ? I.intl.string(N.default["4kCM6H"]) : void 0;
    }
    function e$(e) {
        let t = (function (e) {
                if (ej)
                    return (0, n.jsx)(k.A, {
                        fieldId: `${es}-${e.key}`,
                        label: e.label,
                        help: e.hint,
                        labelsInput: !1,
                        optional: !T(e),
                    });
            })(e),
            r = eI(e),
            i = null == t ? r : e_(e),
            a = e.key;
        if ("select" === e.type) {
            let l = ev(e),
                r = (e.options ?? []).map((e) => ({ id: e.value, label: e.label, value: e.value }));
            return (0, n.jsxs)(
                "div",
                {
                    className: null == t ? q._6 : q.qs,
                    children: [
                        t,
                        !0 === e.multiple
                            ? (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != t,
                                  options: r,
                                  value: Array.isArray(l) ? l : [],
                                  onSelectionChange: (e) => ef(a, e),
                                  selectionMode: "multiple",
                                  wrapTags: !0,
                                  disabled: Q,
                                  fullWidth: !0,
                              })
                            : (0, n.jsx)(s.l, {
                                  label: e.label,
                                  hideLabel: null != t,
                                  options: r,
                                  value: "string" == typeof l ? l : void 0,
                                  onSelectionChange: (e) => ef(a, e),
                                  selectionMode: "single",
                                  disabled: Q,
                                  fullWidth: !0,
                              }),
                        null != i ? (0, n.jsx)(w.A, { text: i, variant: "body-xs/normal", color: "text-muted" }) : null,
                    ],
                },
                a,
            );
        }
        return "checkbox" === e.type
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: q._6,
                      children: [
                          (0, n.jsx)(u.S, {
                              label: e.label,
                              checked: !0 === ev(e),
                              onChange: (e) => ef(a, e),
                              disabled: Q,
                          }),
                          null != r
                              ? (0, n.jsx)(w.A, {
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
                    M.A,
                    {
                        def: e,
                        heading: t,
                        hint: i,
                        value: ev(e),
                        pickingEmpty: !0 === eo[e.key],
                        disabled: Q,
                        onChange: (l) => ef(e.key, l),
                        onPickingEmptyChange: (l) => ec(e.key, l),
                    },
                    e.key,
                )
              : "channel" === e.type || "role" === e.type || "user" === e.type
                ? (0, n.jsx)(
                      U,
                      {
                          projectId: l,
                          isPreview: p,
                          guildId: eh,
                          def: e,
                          heading: t,
                          hint: i,
                          value: ev(e),
                          disabled: Q,
                          onChange: (e) => ef(a, e),
                          fallback: eq(e, r),
                      },
                      a,
                  )
                : eq(e, r);
    }
    function eM(e) {
        return ee?.fieldKey === e ? ee.message : void 0;
    }
    function eq(e, l) {
        let t = e.key,
            r = ev(e),
            i = "text" === e.type ? 32768 : void 0,
            a = eM(t);
        if (ej) {
            let l = `${es}-${t}`,
                s = T(e),
                u = null != e.hint && "" !== e.hint,
                { markId: c, helpId: f } = (0, k.x)(l),
                m = [s ? null : c, u ? f : null].filter((e) => null != e).join(" "),
                g = {
                    id: l,
                    name: e.key,
                    required: s,
                    "aria-describedby": "" === m ? void 0 : m,
                    helperText: e_(e),
                    maxLength: i,
                    onChange: (e) => ef(t, e),
                    disabled: Q,
                };
            return (0, n.jsxs)(
                "div",
                {
                    className: q.qs,
                    children: [
                        (0, n.jsx)(k.A, { fieldId: l, label: e.label, help: e.hint, optional: !s }),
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
                                  error: (en ? eC(e) : void 0) ?? a,
                                  value: Array.isArray(r) ? r.join(", ") : null == r ? "" : String(r),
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
                      error: a,
                      maxLength: i,
                      showCharacterCount: !0,
                      required: T(e),
                      value: "string" == typeof r ? r : "",
                      onChange: (e) => ef(t, e),
                      disabled: Q,
                      rows: 6,
                      maxRows: 15,
                      autosize: !0,
                  },
                  t,
              )
            : (0, n.jsxs)(
                  "div",
                  {
                      className: q._6,
                      children: [
                          (0, n.jsx)(d.k, {
                              label: e.label,
                              name: e.key,
                              autoComplete: "off",
                              error: a,
                              maxLength: i,
                              required: T(e),
                              value: Array.isArray(r) ? r.join(", ") : null == r ? "" : String(r),
                              onChange: (e) => ef(t, e),
                              disabled: Q,
                              fullWidth: !0,
                              ...("number" === e.type ? { type: "number", min: e.min, max: e.max, step: e.step } : {}),
                          }),
                          null != l
                              ? (0, n.jsx)(w.A, { text: l, variant: "body-xs/normal", color: "text-muted" })
                              : null,
                      ],
                  },
                  t,
              );
    }
    function eO(e) {
        let l = e.def?.label ?? e.name,
            t = eM(e.name);
        if (ej)
            return (0, n.jsx)(
                b.A,
                {
                    fieldId: `${es}-${e.name}`,
                    name: e.name,
                    label: l,
                    help: e.def?.hint,
                    hosts: e.def?.hosts,
                    stored: e.set,
                    replacing: !0 === J[e.name],
                    onReplace: () => X((l) => ({ ...l, [e.name]: !0 })),
                    required: e.def?.required === !0,
                    value: K.secrets[e.name] ?? "",
                    error: t,
                    onChange: (l) => em(e.name, l),
                    disabled: Q,
                },
                e.name,
            );
        let r = eI(e.def);
        return e.set && !0 !== J[e.name]
            ? (0, n.jsxs)(
                  "div",
                  {
                      className: q.tx,
                      children: [
                          (0, n.jsxs)("div", {
                              className: q.DE,
                              children: [
                                  (0, n.jsx)(c.E, { variant: "body-sm/medium", color: "text-default", children: l }),
                                  (0, n.jsx)(c.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      tag: "span",
                                      children:
                                          "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
                                  }),
                                  null != r
                                      ? (0, n.jsx)(w.A, { text: r, variant: "body-xs/normal", color: "text-muted" })
                                      : null,
                              ],
                          }),
                          (0, n.jsx)(f.$, {
                              variant: "secondary",
                              size: "sm",
                              text: I.intl.string(N.default.RsvBGf),
                              "aria-label": I.intl.formatToPlainString(N.default.WjoM7z, { label: l }),
                              disabled: Q,
                              onClick: () => X((l) => ({ ...l, [e.name]: !0 })),
                          }),
                      ],
                  },
                  e.name,
              )
            : (0, n.jsxs)(
                  "div",
                  {
                      className: q._6,
                      children: [
                          (0, n.jsx)(d.k, {
                              label: l,
                              name: e.name,
                              type: "password",
                              autoComplete: "off",
                              placeholder: e.set
                                  ? "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                                  : void 0,
                              required: T(e.def, e.set),
                              value: K.secrets[e.name] ?? "",
                              error: t,
                              onChange: (l) => em(e.name, l),
                              disabled: Q,
                              fullWidth: !0,
                          }),
                          null != r
                              ? (0, n.jsx)(w.A, { text: r, variant: "body-xs/normal", color: "text-muted" })
                              : null,
                      ],
                  },
                  e.name,
              );
    }
    function eF(e) {
        let l = eb.get(e);
        if (null != l) return eO(l);
        let t = ex.find((l) => l.key === e);
        return null == t ? null : e$(t);
    }
    let eZ = ex.find((e) => e.key === ei),
        eR = null == eZ ? void 0 : eC(eZ),
        eH = null != eZ && null != eR ? (0, _.hI)(eZ.label, eR) : null == eS ? null : (0, _.xM)(eS),
        eK = (0, n.jsxs)("div", {
            className: ej ? q.kP : q.Ek,
            children: [
                null != h && "" !== h
                    ? (0, n.jsx)(w.A, { text: h, variant: "body-sm/normal", color: "text-default", shortLinks: ej })
                    : null,
                null == H
                    ? (0, n.jsx)("div", { className: q.kZ, children: (0, n.jsx)(m.y, {}) })
                    : 0 === ex.length && 0 === ep.length
                      ? (0, n.jsx)(c.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: I.intl.string(N.default.lJJayk),
                        })
                      : null,
                null == ek
                    ? null
                    : ej
                      ? (0, n.jsxs)(n.Fragment, {
                            children: [
                                ek.secretKeys.length > 0
                                    ? (0, n.jsx)(y.A, {
                                          title: I.intl.string(N.default["xEfQj/"]),
                                          children: ek.secretKeys.map(eF),
                                      })
                                    : null,
                                ek.sectioned
                                    ? (0, n.jsxs)("section", {
                                          className: q.$w,
                                          "aria-labelledby": eu,
                                          children: [
                                              (0, n.jsxs)("div", {
                                                  className: q.uT,
                                                  children: [
                                                      (0, n.jsx)(g.D, {
                                                          variant: "heading-sm/semibold",
                                                          id: eu,
                                                          children: I.intl.string(N.default["I+6HlE"]),
                                                      }),
                                                      (0, n.jsx)(c.E, {
                                                          variant: "body-xs/normal",
                                                          color: "text-muted",
                                                          children: I.intl.string(N.default.ZyFI3A),
                                                      }),
                                                  ],
                                              }),
                                              ek.valueKeys.map(eF),
                                          ],
                                      })
                                    : ek.valueKeys.length > 0
                                      ? (0, n.jsx)("div", { className: q.$w, children: ek.valueKeys.map(eF) })
                                      : null,
                            ],
                        })
                      : ex.map(e$),
            ],
        }),
        eU = (0, n.jsxs)("div", {
            className: q.Ek,
            children: [
                (0, n.jsx)(c.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    selectable: !0,
                    children: I.intl.string(N.default.jgDBJZ),
                }),
                ep.map(eO),
            ],
        });
    return (0, n.jsx)(n.Fragment, {
        children: R({
            fields: eK,
            secretFields: eU,
            loaded: null != H,
            valueCount: ex.length,
            secretCount: ep.length,
            canSave: eD,
            invalid: eL,
            saving: Y,
            isScoped: ej,
            progress: null == eS ? null : { filled: eS.filter((e) => e.filled).length, total: eS.length },
            status: eH,
            statusIsError: null != eR,
            saveError: ee?.message ?? null,
            submit: eN,
        }),
    });
}
function Z(e) {
    let {
            def: l,
            heading: t,
            hint: r,
            value: i,
            disabled: a,
            onChange: s,
            options: u,
            placeholder: o,
            warning: d,
            onQueryChange: f,
            matchSorterOptions: m,
        } = e,
        g = (0, $.TN)(i),
        v = (0, $.Sj)(u, i, (e) => ({ id: e, value: e, label: e })),
        p = {
            label: l.label,
            hideLabel: null != t,
            options: !0 === l.multiple ? (0, $.U5)(v, g) : v,
            placeholder: o,
            onQueryChange: f,
            matchSorterOptions: m,
            disabled: a,
            fullWidth: !0,
            clearable: !0,
        };
    return (0, n.jsxs)("div", {
        className: null == t ? q._6 : q.qs,
        children: [
            t,
            !0 === l.multiple
                ? (0, n.jsx)(h.Z, {
                      ...p,
                      selectionMode: "multiple",
                      wrapTags: !0,
                      value: g,
                      onSelectionChange: (e) => s(e ?? []),
                  })
                : (0, n.jsx)(h.Z, { ...p, selectionMode: "single", value: g[0], onSelectionChange: (e) => s(e ?? "") }),
            null != d
                ? (0, n.jsx)(c.E, { variant: "body-xs/normal", color: "text-feedback-warning", children: d })
                : null,
            null != r ? (0, n.jsx)(w.A, { text: r, variant: "body-xs/normal", color: "text-muted" }) : null,
        ],
    });
}
function R(e) {
    let { projectId: l, isPreview: t, guildId: i, fallback: a, ...s } = e,
        u = (0, v.A)(i, s.def.channel_filter),
        o = r.useMemo(() => (0, $.TN)(s.value), [s.value]),
        d = (0, $.Q_)(l, i, t, o);
    return null == u
        ? a
        : (0, n.jsx)(Z, {
              ...s,
              options: u,
              placeholder: I.intl.string("category" === s.def.channel_filter ? N.default.ZrW1En : N.default.iZIF9m),
              warning: d,
          });
}
function H(e) {
    let { guildId: l, ...t } = e;
    return (0, n.jsx)(Z, { ...t, options: (0, x.A)(l) });
}
function K(e) {
    let { guildId: l, ...t } = e,
        { options: r, onQueryChange: i, matchSorterOptions: a } = (0, p.A)(l, (0, $.TN)(t.value));
    return (0, n.jsx)(Z, { ...t, options: r, onQueryChange: i, matchSorterOptions: a });
}
function U(e) {
    let { projectId: l, isPreview: t, guildId: r, fallback: i, ...a } = e;
    if (null == r) return i;
    switch (a.def.type) {
        case "channel":
            return (0, n.jsx)(R, { ...a, projectId: l, isPreview: t, guildId: r, fallback: i });
        case "role":
            return (0, n.jsx)(H, { ...a, guildId: r });
        default:
            return (0, n.jsx)(K, { ...a, guildId: r });
    }
}
