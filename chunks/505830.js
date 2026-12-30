e.d(t, { default: () => V });
var n = e(477900),
    i = e(582128),
    u = e(234103),
    a = e(404938),
    r = e(231723),
    s = e(950305),
    o = e(858899),
    d = e(890497),
    f = e(812081),
    c = e(95264),
    g = e(736393),
    m = e(682163),
    p = e(215380),
    v = e(146587),
    b = e(260498),
    S = e(775602),
    h = e(71393),
    w = e(487159),
    y = e(855986),
    x = e(233470),
    T = e(624048),
    k = e(905399),
    A = e(141227),
    E = e(125372);
let C = "personal",
    M = new Map(),
    j = new Map(),
    P = new Map(),
    I = new Set();
function G(l, t) {
    let e = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    for (let n of (null == t ? M.delete(l) : M.set(l, t), e && j.set(l, (j.get(l) ?? 0) + 1), [...I])) n();
}
function L(l) {
    return (I.add(l), () => I.delete(l));
}
function _(l) {
    return l.aborted;
}
function z(l, t) {
    return l <= 0 || t.aborted
        ? Promise.resolve()
        : new Promise((e) => {
              let n = () => {
                      (clearTimeout(i), e());
                  },
                  i = setTimeout(() => {
                      (t.removeEventListener("abort", n), e());
                  }, l);
              t.addEventListener("abort", n, { once: !0 });
          });
}
function R(l, t, e) {
    let n = v.intl.formatToPlainString(p.default.bdJUQg, { projectName: l });
    return {
        title: n,
        subtitle:
            null != t && null != e
                ? v.intl.formatToPlainString(p.default.YMqOtm, { from: t, to: e })
                : null != t
                  ? v.intl.formatToPlainString(p.default.QJoTEL, { from: t })
                  : null != e
                    ? v.intl.formatToPlainString(p.default.phqFMV, { to: e })
                    : v.intl.string(p.default["+1Em5x"]),
        labels: [
            v.intl.string(p.default.gYsog5),
            null != t ? v.intl.formatToPlainString(p.default["68xwBV"], { from: t }) : v.intl.string(p.default.b17WhD),
            null != e ? v.intl.formatToPlainString(p.default.GaxR37, { to: e }) : v.intl.string(p.default.HmKH0M),
        ],
    };
}
function V(l) {
    let { projectId: t, currentGuildId: e, transitionState: I, onClose: V } = l,
        U = i.useRef(!1),
        Y = (function (l) {
            let t = (0, y.bG)([b.Ay], () => b.Ay.getProject(l), [l]) ?? null,
                e = (0, E.Y3)(l),
                n = i.useSyncExternalStore(L, () => M.get(l) ?? null),
                [u, a] = i.useState(null),
                r = i.useSyncExternalStore(L, () => j.get(l) ?? 0),
                [s] = i.useState(r),
                o = i.useMemo(() => ({ fromServer: t?.install_scope === "guild", guilds: e }), [t?.install_scope, e]),
                { fromServer: d, guilds: f } = n ?? u ?? o,
                [c, g] = i.useState(null),
                m = i.useSyncExternalStore(L, () => P.get(l) ?? null),
                [S, h] = i.useState(m),
                w = m !== S ? (m?.message ?? null) : null,
                I = (c === C ? d : f.some((l) => l.id === c)) ? c : null,
                _ = i.useCallback(
                    (t) => {
                        (g(t), h(P.get(l) ?? null));
                    },
                    [l],
                ),
                z = i.useCallback(async () => {
                    let e = I === C,
                        n = f.find((l) => l.id === I);
                    if (null == t || (null == n && !e) || M.has(l)) return null;
                    let i = { fromServer: d, guilds: f };
                    (G(l, i), a(i), h(P.get(l) ?? null), (0, T.u6)(l));
                    try {
                        null == n ? await (0, x.kY)(l) : await (0, x.xo)(l, n.id);
                    } catch (e) {
                        var u;
                        let t;
                        return (
                            (0, T.MX)(l),
                            a(null),
                            (t = null != n && e?.status === 403),
                            (u = v.intl.string(t ? p.default["5SqC1n"] : p.default.A8U0kI)),
                            P.set(l, { message: u }),
                            G(l, null),
                            null
                        );
                    }
                    G(l, null, !0);
                    let r = (l) => {
                        null != l ? (0, k.A)(t, n?.id ?? null, l) : (0, k.A)(t, n?.id ?? null);
                    };
                    if (null == n) {
                        (0, A.Lj)(t, "removed");
                        let e = b.Ay.getIntegrationStatus(l)?.owner_authorization_revoked === !0;
                        return { message: v.intl.string(e ? p.default.BNILnT : p.default.fMcCGp), open: r };
                    }
                    return (
                        (0, A.Lj)(t, d ? "moved" : "added"),
                        { message: v.intl.formatToPlainString(p.default["J/WRVu"], { server: n.name }), open: r }
                    );
                }, [I, d, f, t, l]);
            return {
                project: t,
                fromServer: d,
                guilds: f,
                destination: I,
                pickDestination: _,
                hint: d && null == I ? null : v.intl.string(d && I !== C ? p.default["+4A5Lz"] : p.default["IO+at5"]),
                pending: null != n,
                error: w,
                movedElsewhere: null == u && r !== s,
                submit: z,
            };
        })(t),
        { progress: X, run: B } = (function (l, t) {
            let [e, n] = i.useState(null),
                u = i.useRef(null);
            i.useEffect(
                () => () => {
                    u.current?.abort();
                },
                [],
            );
            let a = i.useCallback(async () => {
                    let { project: e, fromServer: i, guilds: a, destination: r } = l;
                    if (null == e || null == r) return null;
                    let s = i ? (e.guild_id ?? t) : null,
                        o = null != s ? (h.A.getGuild(s)?.name ?? null) : null,
                        d = r === C ? null : (a.find((l) => l.id === r)?.name ?? null),
                        { title: f, subtitle: c, labels: g } = R(e.name, o, d),
                        m = void 0 ?? 260 * !S.Ay.useReducedMotion,
                        p = void 0 ?? 240 * !S.Ay.useReducedMotion;
                    u.current?.abort();
                    let v = new AbortController();
                    u.current = v;
                    let { signal: b } = v,
                        y = { step: 0, settled: !1 },
                        x = (l) => {
                            ((y.step = l), _(b) || n({ title: f, subtitle: c, steps: (0, w.h)(g, l) }));
                        };
                    x(0);
                    let T = (async () => {
                        try {
                            return await l.submit();
                        } finally {
                            y.settled = !0;
                        }
                    })();
                    m > 0 &&
                        (async () => {
                            (await z(m, b),
                                y.settled || _(b) || !(y.step < 1) || x(1),
                                await z(m, b),
                                y.settled || _(b) || !(y.step < 2) || x(2));
                        })();
                    let k = await T;
                    return null == k
                        ? (_(b) || n(null), null)
                        : (_(b) ||
                              (m > 0 &&
                                  (y.step < 1 && (x(1), await z(m, b)), y.step < 2 && !_(b) && (x(2), await z(m, b))),
                              _(b) || (x(3), await z(p, b))),
                          k);
                }, [l, t, void 0]),
                r = i.useMemo(() => {
                    if (null != e || !l.pending || null == l.project) return null;
                    let n = l.fromServer ? (l.project.guild_id ?? t) : null,
                        i = null != n ? (h.A.getGuild(n)?.name ?? null) : null,
                        { title: u, subtitle: a, labels: r } = R(l.project.name, i, null);
                    return { title: u, subtitle: a, steps: (0, w.h)(r, 1) };
                }, [e, l.pending, l.project, l.fromServer, t]);
            return { progress: e ?? r, run: a };
        })(Y, e),
        { project: J, fromServer: N, guilds: q, destination: F, hint: H, pending: Q, error: D, movedElsewhere: O } = Y,
        W = i.useRef(null);
    (i.useLayoutEffect(
        () => (
            (U.current = I === r.ip.EXITING || I === r.ip.EXITED),
            () => {
                U.current = !0;
            }
        ),
        [I],
    ),
        i.useEffect(() => {
            O && V();
        }, [O, V]));
    let Z = i.useMemo(() => {
            var l;
            return (
                (l = N ? { value: C, label: v.intl.string(p.default["4GZfkV"]), leading: s.UserIcon } : null),
                [
                    ...(null != l
                        ? [
                              {
                                  label: v.intl.string(p.default.Bz4S5B),
                                  options: [{ id: l.value, label: l.label, value: l.value, leading: l.leading }],
                              },
                          ]
                        : []),
                    {
                        label: v.intl.string(p.default.Uugfhl),
                        options: q.map((l) => ({
                            id: l.id,
                            label: l.name,
                            value: l.id,
                            leading: (0, n.jsx)(m.Ay, { guild: l, size: m.Ay.Sizes.MINI, active: !0 }),
                        })),
                    },
                ]
            );
        }, [N, q]),
        K = N || q.length > 0;
    return null != X && null != J
        ? (0, n.jsx)(u.d, {
              transitionState: I,
              onClose: V,
              size: "sm",
              paddingSize: "sm",
              "aria-label": X.title,
              children: (0, n.jsx)(g.A, {
                  project: J,
                  title: X.title,
                  subtitle: X.subtitle,
                  steps: X.steps,
                  cardRef: W,
              }),
          })
        : (0, n.jsx)(a.a, {
              transitionState: I,
              onClose: V,
              dismissable: !Q,
              size: "md",
              title:
                  null != J
                      ? v.intl.formatToPlainString(p.default.JkFQk4, { projectName: J.name })
                      : v.intl.string(p.default.J9OF2X),
              subtitle: (function (l, t) {
                  let { project: e, fromServer: n } = l;
                  return null != e && (0, b.H_)(e)
                      ? v.intl.format(n ? p.default.CYYB01 : p.default.Tm08Vx, { onMakeCopy: t })
                      : v.intl.string(n ? p.default.ZepqrX : p.default.V2LFbV);
              })(Y, function () {
                  null == J || Q || (V(), (0, c.A)(J, e));
              }),
              notice: null != D ? { type: "critical", message: D, role: "alert" } : void 0,
              actions: [
                  { text: v.intl.string(v.t["ETE/oC"]), variant: "secondary", onClick: V, disabled: Q },
                  {
                      text: v.intl.string(p.default.EGt8GG),
                      variant: "primary",
                      onClick: async function () {
                          let l = await B();
                          if (null == l) {
                              U.current && (0, o.P0)({ text: v.intl.string(p.default.A8U0kI), variant: "critical" });
                              return;
                          }
                          if (!U.current) {
                              let t = (0, f.Vd)(W.current);
                              (V(), l.open(null == t ? void 0 : { sourceRect: t }));
                          }
                          (0, o.P0)({ text: l.message, variant: "success" });
                      },
                      loading: Q,
                      disabled: null == F || Q,
                  },
              ],
              children: (0, n.jsx)(d.Z, {
                  selectionMode: "single",
                  label: v.intl.string(p.default.wcTYHC),
                  placeholder: v.intl.string(p.default["UMvU+1"]),
                  options: Z,
                  value: F ?? void 0,
                  onSelectionChange: Y.pickDestination,
                  helperText: K ? (H ?? void 0) : v.intl.string(p.default.NXvmoQ),
                  disabled: Q || !K,
                  fullWidth: !0,
              }),
          });
}
