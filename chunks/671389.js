n(775443);
var i = n(350835),
    r = n(855986),
    a = n(73153),
    s = n(46653),
    l = n(885576),
    o = n(309010),
    d = n(967198),
    u = n(245179),
    c = n(886540),
    _ = n(499466),
    E = n(735769),
    f = n(260498),
    A = n(313537),
    h = n(189117),
    I = n(746080);
let p = null,
    m = null,
    g = null,
    T = null,
    S = !1;
function N() {
    null != g && (clearTimeout(g), (g = null));
}
function C(e) {
    let t = h.ZR.filter((t) => t !== e);
    return t[Math.floor(Math.random() * t.length)];
}
function O() {
    null != T && (clearTimeout(T), (T = null));
}
function R() {
    return (N(), O(), (p = null), null != m && ((m = null), !0));
}
function y(e) {
    if (null == m || (m.party?.id ?? null) === e) return !1;
    let { party: t, ...n } = m;
    return ((m = null != e ? { ...n, party: { id: e } } : n), !0);
}
function L(e) {
    let { withGracePeriod: t } = e;
    if (l.A.isIdle() || (null != p && null == f.Ay.getProject(p))) return R();
    let n = (function () {
        let e = E.A.getShownProjectId();
        if (null != e) return null != f.Ay.getProject(e) ? e : null;
        let t = d.A.getGuildId(),
            n =
                f.Ay.getGlobalSelectedProjectId() ??
                (null != t && o.Ay.getChannelId() === I.VV.CONJURE_PROJECT ? f.Ay.getSelectedProjectId(t) : null);
        return null == n || null == f.Ay.getProject(n) ? null : n;
    })();
    if (null == n)
        return null != m && t
            ? (null == g &&
                  (g = setTimeout(() => {
                      ((g = null), R() && D.emitChange());
                  }, 3e4)),
              !1)
            : R();
    N();
    let r = (function (e) {
        let t = f.Ay.getProject(e);
        if (null == t || null == (0, A.fL)(t)) return null;
        let n = u.A.getMessages(e),
            i = (0, c.Ji)(n);
        if (null == i) return null;
        let r = n.slice(0, n.lastIndexOf(i)).findLast((e) => "user" === e.role);
        return (r?.user_id ?? t.owner_user_id) === s.default.getId() ? e : null;
    })(n);
    return n === p && null != m
        ? y(r)
        : ((p = n),
          (m = { type: i.$.PLAYING, name: h.Vb, details: C(), timestamps: { start: Date.now() } }),
          y(r),
          !(function e() {
              (O(),
                  (T = setTimeout(() => {
                      ((T = null), null != m && ((m = { ...m, details: C(m.details) }), e(), D.emitChange()));
                  }, 3e5)));
          })(),
          !0);
}
class b extends r.Ay.Store {
    static displayName = "ConjureRichPresenceStore";
    initialize() {
        (this.waitFor(s.default, u.A, E.A, f.Ay, l.A, o.Ay, d.A),
            this.syncWith([l.A, o.Ay, d.A, f.Ay, E.A, u.A], () => L({ withGracePeriod: !0 })));
    }
    getActivity() {
        return m;
    }
}
let D = new b(a.h, {
    CONNECTION_OPEN: () => L({ withGracePeriod: !1 }),
    POST_CONNECTION_OPEN: () => (
        !(async function () {
            if (!S && ((S = !0), (0, _.zN)("conjure_resume")))
                try {
                    let [e, { ensureConnection: t }] = await Promise.all([
                        (async function () {
                            if ("success" !== f.Ay.getOwnedProjectsFetchState()) {
                                let { listMyProjects: e } = await Promise.resolve().then(n.bind(n, 233470));
                                (await e(),
                                    await new Promise((e) => {
                                        function t() {
                                            let n = f.Ay.getOwnedProjectsFetchState();
                                            ("success" === n || "error" === n) && (f.Ay.removeChangeListener(t), e());
                                        }
                                        (f.Ay.addChangeListener(t), t());
                                    }));
                            }
                            if ("success" !== f.Ay.getOwnedProjectsFetchState())
                                throw Error("Conjure projects fetch failed");
                            return f.Ay.getOwnedProjects();
                        })(),
                        Promise.all([
                            n.e(763096),
                            n.e(288738),
                            n.e(916758),
                            n.e(356664),
                            n.e(295175),
                            n.e(443643),
                            n.e(741111),
                            n.e(241232),
                            n.e(626198),
                            n.e(414712),
                            n.e(421060),
                            n.e(127671),
                            n.e(899202),
                            n.e(381821),
                            n.e(736621),
                            n.e(967874),
                            n.e(117928),
                            n.e(727141),
                        ]).then(n.bind(n, 596556)),
                    ]);
                    e.filter((e) => !0 === e.running)
                        .slice(0, 5)
                        .forEach((e) => t(e.id));
                } catch {
                    S = !1;
                }
        })(),
        !1
    ),
    LOGOUT: () => ((S = !1), R()),
});
n.d(t, {}, { Ay: D });
