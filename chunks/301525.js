l.d(e, { default: () => Y });
var n = l(477900),
    u = l(582128),
    i = l(234103),
    a = l(404938),
    r = l(231723),
    s = l(950305),
    o = l(858899),
    d = l(890497),
    f = l(812081),
    c = l(95264),
    g = l(736393),
    m = l(782545),
    p = l(260498),
    v = l(215380),
    b = l(146587),
    S = l(775602),
    h = l(71393),
    w = l(487159),
    y = l(855986),
    T = l(233470),
    k = l(624048),
    x = l(905399),
    E = l(141227),
    A = l(125372);
let C = "personal",
    M = new Map(),
    j = new Map(),
    P = new Map(),
    G = new Set();
function I(t, e) {
    let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    for (let n of (null == e ? M.delete(t) : M.set(t, e), l && j.set(t, (j.get(t) ?? 0) + 1), [...G])) n();
}
function L(t) {
    return (G.add(t), () => G.delete(t));
}
function _(t) {
    return t.aborted;
}
function R(t, e) {
    return t <= 0 || e.aborted
        ? Promise.resolve()
        : new Promise((l) => {
              let n = () => {
                      (clearTimeout(u), l());
                  },
                  u = setTimeout(() => {
                      (e.removeEventListener("abort", n), l());
                  }, t);
              e.addEventListener("abort", n, { once: !0 });
          });
}
function V(t, e, l) {
    let n = b.intl.formatToPlainString(v.default.bdJUQg, { projectName: t });
    return {
        title: n,
        subtitle:
            null != e && null != l
                ? b.intl.formatToPlainString(v.default.YMqOtm, { from: e, to: l })
                : null != e
                  ? b.intl.formatToPlainString(v.default.QJoTEL, { from: e })
                  : null != l
                    ? b.intl.formatToPlainString(v.default.phqFMV, { to: l })
                    : b.intl.string(v.default["+1Em5x"]),
        labels: [
            b.intl.string(v.default.gYsog5),
            null != e ? b.intl.formatToPlainString(v.default["68xwBV"], { from: e }) : b.intl.string(v.default.b17WhD),
            null != l ? b.intl.formatToPlainString(v.default.GaxR37, { to: l }) : b.intl.string(v.default.HmKH0M),
        ],
    };
}
function Y(t) {
    let { projectId: e, currentGuildId: l, transitionState: G, onClose: Y } = t,
        U = u.useRef(!1),
        X = (function (t) {
            let e = (0, y.bG)([p.Ay], () => p.Ay.getProject(t), [t]) ?? null,
                l = (0, A.Y3)(t),
                n = u.useSyncExternalStore(L, () => M.get(t) ?? null),
                [i, a] = u.useState(null),
                r = u.useSyncExternalStore(L, () => j.get(t) ?? 0),
                [s] = u.useState(r),
                o = u.useMemo(() => ({ fromServer: e?.install_scope === "guild", guilds: l }), [e?.install_scope, l]),
                { fromServer: d, guilds: f } = n ?? i ?? o,
                [c, g] = u.useState(null),
                m = u.useSyncExternalStore(L, () => P.get(t) ?? null),
                [S, h] = u.useState(m),
                w = m !== S ? (m?.message ?? null) : null,
                G = (c === C ? d : f.some((t) => t.id === c)) ? c : null,
                _ = u.useCallback(
                    (e) => {
                        (g(e), h(P.get(t) ?? null));
                    },
                    [t],
                ),
                R = u.useCallback(async () => {
                    let l = G === C,
                        n = f.find((t) => t.id === G);
                    if (null == e || (null == n && !l) || M.has(t)) return null;
                    let u = { fromServer: d, guilds: f };
                    (I(t, u), a(u), h(P.get(t) ?? null), (0, k.u6)(t));
                    try {
                        null == n ? await (0, T.kY)(t) : await (0, T.xo)(t, n.id);
                    } catch (l) {
                        var i;
                        let e;
                        return (
                            (0, k.MX)(t),
                            a(null),
                            (e = null != n && l?.status === 403),
                            (i = b.intl.string(e ? v.default["5SqC1n"] : v.default.A8U0kI)),
                            P.set(t, { message: i }),
                            I(t, null),
                            null
                        );
                    }
                    I(t, null, !0);
                    let r = (t) => {
                        null != t ? (0, x.A)(e, n?.id ?? null, t) : (0, x.A)(e, n?.id ?? null);
                    };
                    if (null == n) {
                        (0, E.Lj)(e, "removed");
                        let l = p.Ay.getIntegrationStatus(t)?.owner_authorization_revoked === !0;
                        return { message: b.intl.string(l ? v.default.BNILnT : v.default.fMcCGp), open: r };
                    }
                    return (
                        (0, E.Lj)(e, d ? "moved" : "added"),
                        { message: b.intl.formatToPlainString(v.default["J/WRVu"], { server: n.name }), open: r }
                    );
                }, [G, d, f, e, t]);
            return {
                project: e,
                fromServer: d,
                guilds: f,
                destination: G,
                pickDestination: _,
                hint: d && null == G ? null : b.intl.string(d && G !== C ? v.default["+4A5Lz"] : v.default["IO+at5"]),
                pending: null != n,
                error: w,
                movedElsewhere: null == i && r !== s,
                submit: R,
            };
        })(e),
        { progress: z, run: J } = (function (t, e) {
            let [l, n] = u.useState(null),
                i = u.useRef(null);
            u.useEffect(
                () => () => {
                    i.current?.abort();
                },
                [],
            );
            let a = u.useCallback(async () => {
                    let { project: l, fromServer: u, guilds: a, destination: r } = t;
                    if (null == l || null == r) return null;
                    let s = u ? (l.guild_id ?? e) : null,
                        o = null != s ? (h.A.getGuild(s)?.name ?? null) : null,
                        d = r === C ? null : (a.find((t) => t.id === r)?.name ?? null),
                        { title: f, subtitle: c, labels: g } = V(l.name, o, d),
                        m = void 0 ?? 260 * !S.Ay.useReducedMotion,
                        p = void 0 ?? 240 * !S.Ay.useReducedMotion;
                    i.current?.abort();
                    let v = new AbortController();
                    i.current = v;
                    let { signal: b } = v,
                        y = { step: 0, settled: !1 },
                        T = (t) => {
                            ((y.step = t), _(b) || n({ title: f, subtitle: c, steps: (0, w.h)(g, t) }));
                        };
                    T(0);
                    let k = (async () => {
                        try {
                            return await t.submit();
                        } finally {
                            y.settled = !0;
                        }
                    })();
                    m > 0 &&
                        (async () => {
                            (await R(m, b),
                                y.settled || _(b) || !(y.step < 1) || T(1),
                                await R(m, b),
                                y.settled || _(b) || !(y.step < 2) || T(2));
                        })();
                    let x = await k;
                    return null == x
                        ? (_(b) || n(null), null)
                        : (_(b) ||
                              (m > 0 &&
                                  (y.step < 1 && (T(1), await R(m, b)), y.step < 2 && !_(b) && (T(2), await R(m, b))),
                              _(b) || (T(3), await R(p, b))),
                          x);
                }, [t, e, void 0]),
                r = u.useMemo(() => {
                    if (null != l || !t.pending || null == t.project) return null;
                    let n = t.fromServer ? (t.project.guild_id ?? e) : null,
                        u = null != n ? (h.A.getGuild(n)?.name ?? null) : null,
                        { title: i, subtitle: a, labels: r } = V(t.project.name, u, null);
                    return { title: i, subtitle: a, steps: (0, w.h)(r, 1) };
                }, [l, t.pending, t.project, t.fromServer, e]);
            return { progress: l ?? r, run: a };
        })(X, l),
        { project: q, fromServer: F, guilds: H, destination: N, hint: Q, pending: B, error: D, movedElsewhere: O } = X,
        W = u.useRef(null);
    (u.useLayoutEffect(
        () => (
            (U.current = G === r.ip.EXITING || G === r.ip.EXITED),
            () => {
                U.current = !0;
            }
        ),
        [G],
    ),
        u.useEffect(() => {
            O && Y();
        }, [O, Y]));
    let Z = u.useMemo(
            () => (0, m.A)(F ? { value: C, label: b.intl.string(v.default["4GZfkV"]), leading: s.UserIcon } : null, H),
            [F, H],
        ),
        K = F || H.length > 0;
    return null != z && null != q
        ? (0, n.jsx)(i.d, {
              transitionState: G,
              onClose: Y,
              size: "sm",
              paddingSize: "sm",
              "aria-label": z.title,
              children: (0, n.jsx)(g.A, {
                  project: q,
                  title: z.title,
                  subtitle: z.subtitle,
                  steps: z.steps,
                  cardRef: W,
              }),
          })
        : (0, n.jsx)(a.a, {
              transitionState: G,
              onClose: Y,
              dismissable: !B,
              size: "md",
              title:
                  null != q
                      ? b.intl.formatToPlainString(v.default.JkFQk4, { projectName: q.name })
                      : b.intl.string(v.default.J9OF2X),
              subtitle: (function (t, e) {
                  let { project: l, fromServer: n } = t;
                  return null != l && (0, p.H_)(l)
                      ? b.intl.format(n ? v.default.CYYB01 : v.default.Tm08Vx, { onMakeCopy: e })
                      : b.intl.string(n ? v.default.ZepqrX : v.default.V2LFbV);
              })(X, function () {
                  null == q || B || (Y(), (0, c.A)(q, l));
              }),
              notice: null != D ? { type: "critical", message: D, role: "alert" } : void 0,
              actions: [
                  { text: b.intl.string(b.t["ETE/oC"]), variant: "secondary", onClick: Y, disabled: B },
                  {
                      text: b.intl.string(v.default.EGt8GG),
                      variant: "primary",
                      onClick: async function () {
                          let t = await J();
                          if (null == t) {
                              U.current && (0, o.P0)({ text: b.intl.string(v.default.A8U0kI), variant: "critical" });
                              return;
                          }
                          if (!U.current) {
                              let e = (0, f.Vd)(W.current);
                              (Y(), t.open(null == e ? void 0 : { sourceRect: e }));
                          }
                          (0, o.P0)({ text: t.message, variant: "success" });
                      },
                      loading: B,
                      disabled: null == N || B,
                  },
              ],
              children: (0, n.jsx)(d.Z, {
                  selectionMode: "single",
                  label: b.intl.string(v.default.wcTYHC),
                  placeholder: b.intl.string(v.default["UMvU+1"]),
                  options: Z,
                  value: N ?? void 0,
                  onSelectionChange: X.pickDestination,
                  helperText: K ? (Q ?? void 0) : b.intl.string(v.default.NXvmoQ),
                  disabled: B || !K,
                  fullWidth: !0,
              }),
          });
}
