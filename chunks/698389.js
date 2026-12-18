l.d(e, { default: () => V });
var n = l(477900),
    u = l(582128),
    i = l(234103),
    a = l(404938),
    r = l(950305),
    s = l(858899),
    o = l(890497),
    d = l(812081),
    f = l(95264),
    c = l(736393),
    g = l(782545),
    m = l(775602),
    p = l(71393),
    b = l(487159),
    S = l(855986),
    v = l(233470),
    h = l(260498),
    w = l(624048),
    y = l(905399),
    k = l(947275),
    C = l(125372),
    x = l(817784),
    M = l(146587);
let T = "personal",
    A = new Map(),
    j = new Map(),
    E = new Map(),
    P = new Set();
function G(t, e) {
    let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    for (let n of (null == e ? A.delete(t) : A.set(t, e), l && j.set(t, (j.get(t) ?? 0) + 1), [...P])) n();
}
function _(t) {
    return (P.add(t), () => P.delete(t));
}
function L(t) {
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
function Y(t, e, l) {
    let n = M.intl.formatToPlainString(x.default.bdJUQg, { projectName: t });
    return {
        title: n,
        subtitle:
            null != e && null != l
                ? M.intl.formatToPlainString(x.default.YMqOtm, { from: e, to: l })
                : null != e
                  ? M.intl.formatToPlainString(x.default.QJoTEL, { from: e })
                  : null != l
                    ? M.intl.formatToPlainString(x.default.phqFMV, { to: l })
                    : M.intl.string(x.default["+1Em5x"]),
        labels: [
            M.intl.string(x.default.gYsog5),
            null != e ? M.intl.formatToPlainString(x.default["68xwBV"], { from: e }) : M.intl.string(x.default.b17WhD),
            null != l ? M.intl.formatToPlainString(x.default.GaxR37, { to: l }) : M.intl.string(x.default.HmKH0M),
        ],
    };
}
function V(t) {
    let { projectId: e, currentGuildId: l, transitionState: P, onClose: V } = t,
        z = (function (t) {
            let e = (0, S.bG)([h.Ay], () => h.Ay.getProject(t), [t]) ?? null,
                l = (0, C.Y3)(t),
                n = u.useSyncExternalStore(_, () => A.get(t) ?? null),
                [i, a] = u.useState(null),
                r = u.useSyncExternalStore(_, () => j.get(t) ?? 0),
                [s] = u.useState(r),
                o = u.useMemo(() => ({ fromServer: e?.install_scope === "guild", guilds: l }), [e?.install_scope, l]),
                { fromServer: d, guilds: f } = n ?? i ?? o,
                [c, g] = u.useState(null),
                m = u.useSyncExternalStore(_, () => E.get(t) ?? null),
                [p, b] = u.useState(m),
                P = m !== p ? (m?.message ?? null) : null,
                L = (c === T ? d : f.some((t) => t.id === c)) ? c : null,
                R = u.useCallback(
                    (e) => {
                        (g(e), b(E.get(t) ?? null));
                    },
                    [t],
                ),
                Y = u.useCallback(async () => {
                    let l = L === T,
                        n = f.find((t) => t.id === L);
                    if (null == e || (null == n && !l) || A.has(t)) return null;
                    let u = { fromServer: d, guilds: f };
                    (G(t, u), a(u), b(E.get(t) ?? null), (0, w.u6)(t));
                    try {
                        null == n ? await (0, v.kY)(t) : await (0, v.xo)(t, n.id);
                    } catch (l) {
                        var i;
                        let e;
                        return (
                            (0, w.MX)(t),
                            a(null),
                            (e = null != n && l?.status === 403),
                            (i = M.intl.string(e ? x.default["5SqC1n"] : x.default.A8U0kI)),
                            E.set(t, { message: i }),
                            G(t, null),
                            null
                        );
                    }
                    G(t, null, !0);
                    let r = (t) => {
                        null != t ? (0, y.A)(e, n?.id ?? null, t) : (0, y.A)(e, n?.id ?? null);
                    };
                    if (null == n) {
                        (0, k.Lj)(e, "removed");
                        let l = h.Ay.getIntegrationStatus(t)?.owner_authorization_revoked === !0;
                        return { message: M.intl.string(l ? x.default.BNILnT : x.default.fMcCGp), open: r };
                    }
                    return (
                        (0, k.Lj)(e, d ? "moved" : "added"),
                        { message: M.intl.formatToPlainString(x.default["J/WRVu"], { server: n.name }), open: r }
                    );
                }, [L, d, f, e, t]);
            return {
                project: e,
                fromServer: d,
                guilds: f,
                destination: L,
                pickDestination: R,
                hint: d && null == L ? null : M.intl.string(d && L !== T ? x.default["+4A5Lz"] : x.default["IO+at5"]),
                pending: null != n,
                error: P,
                movedElsewhere: null == i && r !== s,
                submit: Y,
            };
        })(e),
        { progress: I, run: J } = (function (t, e) {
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
                        o = null != s ? (p.A.getGuild(s)?.name ?? null) : null,
                        d = r === T ? null : (a.find((t) => t.id === r)?.name ?? null),
                        { title: f, subtitle: c, labels: g } = Y(l.name, o, d),
                        S = void 0 ?? 260 * !m.Ay.useReducedMotion,
                        v = void 0 ?? 240 * !m.Ay.useReducedMotion;
                    i.current?.abort();
                    let h = new AbortController();
                    i.current = h;
                    let { signal: w } = h,
                        y = { step: 0, settled: !1 },
                        k = (t) => {
                            ((y.step = t), L(w) || n({ title: f, subtitle: c, steps: (0, b.h)(g, t) }));
                        };
                    k(0);
                    let C = (async () => {
                        try {
                            return await t.submit();
                        } finally {
                            y.settled = !0;
                        }
                    })();
                    S > 0 &&
                        (async () => {
                            (await R(S, w),
                                y.settled || L(w) || !(y.step < 1) || k(1),
                                await R(S, w),
                                y.settled || L(w) || !(y.step < 2) || k(2));
                        })();
                    let x = await C;
                    return null == x
                        ? (L(w) || n(null), null)
                        : (L(w) ||
                              (S > 0 &&
                                  (y.step < 1 && (k(1), await R(S, w)), y.step < 2 && !L(w) && (k(2), await R(S, w))),
                              L(w) || (k(3), await R(v, w))),
                          x);
                }, [t, e, void 0]),
                r = u.useMemo(() => {
                    if (null != l || !t.pending || null == t.project) return null;
                    let n = t.fromServer ? (t.project.guild_id ?? e) : null,
                        u = null != n ? (p.A.getGuild(n)?.name ?? null) : null,
                        { title: i, subtitle: a, labels: r } = Y(t.project.name, u, null);
                    return { title: i, subtitle: a, steps: (0, b.h)(r, 1) };
                }, [l, t.pending, t.project, t.fromServer, e]);
            return { progress: l ?? r, run: a };
        })(z, l),
        { project: U, fromServer: Q, guilds: q, destination: B, hint: F, pending: H, error: N, movedElsewhere: O } = z,
        W = u.useRef(null);
    u.useEffect(() => {
        O && V();
    }, [O, V]);
    let X = u.useMemo(
            () => (0, g.A)(Q ? { value: T, label: M.intl.string(x.default["4GZfkV"]), leading: r.UserIcon } : null, q),
            [Q, q],
        ),
        D = Q || q.length > 0;
    return null != I && null != U
        ? (0, n.jsx)(i.d, {
              transitionState: P,
              onClose: V,
              dismissable: !1,
              size: "sm",
              paddingSize: "sm",
              "aria-label": I.title,
              children: (0, n.jsx)(c.A, {
                  project: U,
                  title: I.title,
                  subtitle: I.subtitle,
                  steps: I.steps,
                  cardRef: W,
              }),
          })
        : (0, n.jsx)(a.a, {
              transitionState: P,
              onClose: V,
              dismissable: !H,
              size: "md",
              title:
                  null != U
                      ? M.intl.formatToPlainString(x.default.JkFQk4, { projectName: U.name })
                      : M.intl.string(x.default.J9OF2X),
              subtitle: M.intl.format(Q ? x.default.CYYB01 : x.default.Tm08Vx, {
                  onMakeCopy: function () {
                      null == U || H || (V(), (0, f.A)(U, l));
                  },
              }),
              notice: null != N ? { type: "critical", message: N, role: "alert" } : void 0,
              actions: [
                  { text: M.intl.string(M.t["ETE/oC"]), variant: "secondary", onClick: V, disabled: H },
                  {
                      text: M.intl.string(x.default.EGt8GG),
                      variant: "primary",
                      onClick: async function () {
                          let t = await J();
                          if (null == t) return;
                          let e = (0, d.Vd)(W.current);
                          (V(),
                              null != e ? t.open({ sourceRect: e }) : t.open(),
                              (0, s.P0)({ text: t.message, variant: "success" }));
                      },
                      loading: H,
                      disabled: null == B || H,
                  },
              ],
              children: (0, n.jsx)(o.Z, {
                  selectionMode: "single",
                  label: M.intl.string(x.default.wcTYHC),
                  placeholder: M.intl.string(x.default["UMvU+1"]),
                  options: X,
                  value: B ?? void 0,
                  onSelectionChange: z.pickDestination,
                  helperText: D ? (F ?? void 0) : M.intl.string(x.default.NXvmoQ),
                  disabled: H || !D,
                  fullWidth: !0,
              }),
          });
}
