var r = n(232922),
    i = n(611599),
    l = n(195880);
n(932967);
var u = n(382541),
    a = n(337232),
    o = n(418811),
    s = n(722701),
    c = n(811587),
    d = n(624048),
    f = n(215380),
    m = n(146587);
let h = new i.Vy("startConjureScopeMigration"),
    g = { added: f.default.YXmrDJ, removed: f.default.OYaecm, moved: f.default.EmQX8f },
    T = { added: f.default.QxOTur, removed: f.default.vmlwZE, moved: f.default.Ot15Gc };
async function w(e, t, n) {
    let i = (0, l.m)();
    try {
        return (
            await (0, r.A)(() => n(i), { maxAttempts: 2, delayMs: () => 1500, beforeRetry: () => (0, u.$Y)(e) }), !0
        );
    } catch (n) {
        return (h.warn(t, { projectId: e, err: n }), !1);
    }
}
function y(e, t) {
    return w(e, "scope migration message failed", (n) => (0, a.so)(e, t, n));
}
function p(e, t) {
    let n = (0, c.uy)(e, s.A.getPublishStatus(e.id)?.publishState)
        ? (function (e) {
              let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
                  n = m.intl.string(g[e]),
                  r = t.trim();
              return "" === r
                  ? n
                  : `${n}

${r}`;
          })(t)
        : m.intl.string(T[t]);
    (0, d.E8)(e.id, y(e.id, n));
}
n.d(
    t,
    {},
    {
        Ay: function (e, t) {
            ((0, o.A)(e), p(e, t));
        },
        KA: y,
        Lj: p,
        cb: function (e, t, n) {
            return w(e, "copy conversion message failed", (r) =>
                (0, a.KN)(e, { changes: t, fallbackContent: n, nonce: r }),
            );
        },
    },
);
