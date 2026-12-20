l.d(e, { default: () => U });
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
    p = l(775602),
    v = l(71393),
    S = l(487159),
    b = l(855986),
    h = l(233470),
    w = l(260498),
    y = l(624048),
    k = l(905399),
    T = l(947275),
    x = l(125372),
    C = l(334414),
    E = l(146587);
let A = "personal",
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
function R(t) {
    return t.aborted;
}
function _(t, e) {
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
function Y(t, e, l) {
    let n = E.intl.formatToPlainString(C.default.bdJUQg, { projectName: t });
    return {
        title: n,
        subtitle:
            null != e && null != l
                ? E.intl.formatToPlainString(C.default.YMqOtm, { from: e, to: l })
                : null != e
                  ? E.intl.formatToPlainString(C.default.QJoTEL, { from: e })
                  : null != l
                    ? E.intl.formatToPlainString(C.default.phqFMV, { to: l })
                    : E.intl.string(C.default["+1Em5x"]),
        labels: [
            E.intl.string(C.default.gYsog5),
            null != e ? E.intl.formatToPlainString(C.default["68xwBV"], { from: e }) : E.intl.string(C.default.b17WhD),
            null != l ? E.intl.formatToPlainString(C.default.GaxR37, { to: l }) : E.intl.string(C.default.HmKH0M),
        ],
    };
}
function U(t) {
    let { projectId: e, currentGuildId: l, transitionState: G, onClose: U } = t,
        V = u.useRef(!1),
        z = (function (t) {
            let e = (0, b.bG)([w.Ay], () => w.Ay.getProject(t), [t]) ?? null,
                l = (0, x.Y3)(t),
                n = u.useSyncExternalStore(L, () => M.get(t) ?? null),
                [i, a] = u.useState(null),
                r = u.useSyncExternalStore(L, () => j.get(t) ?? 0),
                [s] = u.useState(r),
                o = u.useMemo(() => ({ fromServer: e?.install_scope === "guild", guilds: l }), [e?.install_scope, l]),
                { fromServer: d, guilds: f } = n ?? i ?? o,
                [c, g] = u.useState(null),
                m = u.useSyncExternalStore(L, () => P.get(t) ?? null),
                [p, v] = u.useState(m),
                S = m !== p ? (m?.message ?? null) : null,
                G = (c === A ? d : f.some((t) => t.id === c)) ? c : null,
                R = u.useCallback(
                    (e) => {
                        (g(e), v(P.get(t) ?? null));
                    },
                    [t],
                ),
                _ = u.useCallback(async () => {
                    let l = G === A,
                        n = f.find((t) => t.id === G);
                    if (null == e || (null == n && !l) || M.has(t)) return null;
                    let u = { fromServer: d, guilds: f };
                    (I(t, u), a(u), v(P.get(t) ?? null), (0, y.u6)(t));
                    try {
                        null == n ? await (0, h.kY)(t) : await (0, h.xo)(t, n.id);
                    } catch (l) {
                        var i;
                        let e;
                        return (
                            (0, y.MX)(t),
                            a(null),
                            (e = null != n && l?.status === 403),
                            (i = E.intl.string(e ? C.default["5SqC1n"] : C.default.A8U0kI)),
                            P.set(t, { message: i }),
                            I(t, null),
                            null
                        );
                    }
                    I(t, null, !0);
                    let r = (t) => {
                        null != t ? (0, k.A)(e, n?.id ?? null, t) : (0, k.A)(e, n?.id ?? null);
                    };
                    if (null == n) {
                        (0, T.Lj)(e, "removed");
                        let l = w.Ay.getIntegrationStatus(t)?.owner_authorization_revoked === !0;
                        return { message: E.intl.string(l ? C.default.BNILnT : C.default.fMcCGp), open: r };
                    }
                    return (
                        (0, T.Lj)(e, d ? "moved" : "added"),
                        { message: E.intl.formatToPlainString(C.default["J/WRVu"], { server: n.name }), open: r }
                    );
                }, [G, d, f, e, t]);
            return {
                project: e,
                fromServer: d,
                guilds: f,
                destination: G,
                pickDestination: R,
                hint: d && null == G ? null : E.intl.string(d && G !== A ? C.default["+4A5Lz"] : C.default["IO+at5"]),
                pending: null != n,
                error: S,
                movedElsewhere: null == i && r !== s,
                submit: _,
            };
        })(e),
        { progress: J, run: X } = (function (t, e) {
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
                        o = null != s ? (v.A.getGuild(s)?.name ?? null) : null,
                        d = r === A ? null : (a.find((t) => t.id === r)?.name ?? null),
                        { title: f, subtitle: c, labels: g } = Y(l.name, o, d),
                        m = void 0 ?? 260 * !p.Ay.useReducedMotion,
                        b = void 0 ?? 240 * !p.Ay.useReducedMotion;
                    i.current?.abort();
                    let h = new AbortController();
                    i.current = h;
                    let { signal: w } = h,
                        y = { step: 0, settled: !1 },
                        k = (t) => {
                            ((y.step = t), R(w) || n({ title: f, subtitle: c, steps: (0, S.h)(g, t) }));
                        };
                    k(0);
                    let T = (async () => {
                        try {
                            return await t.submit();
                        } finally {
                            y.settled = !0;
                        }
                    })();
                    m > 0 &&
                        (async () => {
                            (await _(m, w),
                                y.settled || R(w) || !(y.step < 1) || k(1),
                                await _(m, w),
                                y.settled || R(w) || !(y.step < 2) || k(2));
                        })();
                    let x = await T;
                    return null == x
                        ? (R(w) || n(null), null)
                        : (R(w) ||
                              (m > 0 &&
                                  (y.step < 1 && (k(1), await _(m, w)), y.step < 2 && !R(w) && (k(2), await _(m, w))),
                              R(w) || (k(3), await _(b, w))),
                          x);
                }, [t, e, void 0]),
                r = u.useMemo(() => {
                    if (null != l || !t.pending || null == t.project) return null;
                    let n = t.fromServer ? (t.project.guild_id ?? e) : null,
                        u = null != n ? (v.A.getGuild(n)?.name ?? null) : null,
                        { title: i, subtitle: a, labels: r } = Y(t.project.name, u, null);
                    return { title: i, subtitle: a, steps: (0, S.h)(r, 1) };
                }, [l, t.pending, t.project, t.fromServer, e]);
            return { progress: l ?? r, run: a };
        })(z, l),
        { project: N, fromServer: Q, guilds: q, destination: B, hint: D, pending: F, error: H, movedElsewhere: O } = z,
        W = u.useRef(null);
    (u.useLayoutEffect(
        () => (
            (V.current = G === r.ip.EXITING || G === r.ip.EXITED),
            () => {
                V.current = !0;
            }
        ),
        [G],
    ),
        u.useEffect(() => {
            O && U();
        }, [O, U]));
    let Z = u.useMemo(
            () => (0, m.A)(Q ? { value: A, label: E.intl.string(C.default["4GZfkV"]), leading: s.UserIcon } : null, q),
            [Q, q],
        ),
        K = Q || q.length > 0;
    return null != J && null != N
        ? (0, n.jsx)(i.d, {
              transitionState: G,
              onClose: U,
              size: "sm",
              paddingSize: "sm",
              "aria-label": J.title,
              children: (0, n.jsx)(g.A, {
                  project: N,
                  title: J.title,
                  subtitle: J.subtitle,
                  steps: J.steps,
                  cardRef: W,
              }),
          })
        : (0, n.jsx)(a.a, {
              transitionState: G,
              onClose: U,
              dismissable: !F,
              size: "md",
              title:
                  null != N
                      ? E.intl.formatToPlainString(C.default.JkFQk4, { projectName: N.name })
                      : E.intl.string(C.default.J9OF2X),
              subtitle: E.intl.format(Q ? C.default.CYYB01 : C.default.Tm08Vx, {
                  onMakeCopy: function () {
                      null == N || F || (U(), (0, c.A)(N, l));
                  },
              }),
              notice: null != H ? { type: "critical", message: H, role: "alert" } : void 0,
              actions: [
                  { text: E.intl.string(E.t["ETE/oC"]), variant: "secondary", onClick: U, disabled: F },
                  {
                      text: E.intl.string(C.default.EGt8GG),
                      variant: "primary",
                      onClick: async function () {
                          let t = await X();
                          if (null == t) {
                              V.current && (0, o.P0)({ text: E.intl.string(C.default.A8U0kI), variant: "critical" });
                              return;
                          }
                          if (!V.current) {
                              let e = (0, f.Vd)(W.current);
                              (U(), t.open(null == e ? void 0 : { sourceRect: e }));
                          }
                          (0, o.P0)({ text: t.message, variant: "success" });
                      },
                      loading: F,
                      disabled: null == B || F,
                  },
              ],
              children: (0, n.jsx)(d.Z, {
                  selectionMode: "single",
                  label: E.intl.string(C.default.wcTYHC),
                  placeholder: E.intl.string(C.default["UMvU+1"]),
                  options: Z,
                  value: B ?? void 0,
                  onSelectionChange: z.pickDestination,
                  helperText: K ? (D ?? void 0) : E.intl.string(C.default.NXvmoQ),
                  disabled: F || !K,
                  fullWidth: !0,
              }),
          });
}
