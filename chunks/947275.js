n.d(t, { Is: () => T, IS: () => w, Ay: () => y, Lj: () => p, KA: () => v });
var r = n(232922),
    i = n(611599),
    u = n(195880),
    l = n(382541),
    a = n(337232),
    s = n(418811),
    o = n(722701),
    d = n(624048),
    c = n(258576),
    m = n(792996);
let f = new i.Vy("startConjureScopeMigration"),
    h = { added: c.default.YXmrDJ, removed: c.default.OYaecm, moved: c.default.EmQX8f },
    g = { added: c.default.QxOTur, removed: c.default.vmlwZE, moved: c.default.Ot15Gc };
function T(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
        n = m.intl.string(h[e]),
        r = t.trim();
    return "" === r
        ? n
        : `${n}

${r}`;
}
function w() {
    return 64e3 - Math.max(...Object.values(h).map((e) => m.intl.string(e).length)) - 2;
}
async function v(e, t) {
    let n = (0, u.m)();
    try {
        return (
            await (0, r.A)(() => (0, a.s)(e, t, n), {
                maxAttempts: 2,
                delayMs: () => 1500,
                beforeRetry: () => (0, l.$Y)(e),
            }),
            !0
        );
    } catch (t) {
        return (f.warn("scope migration message failed", { projectId: e, err: t }), !1);
    }
}
function p(e, t) {
    let n,
        r = (
            null != (n = o.A.getPublishStatus(e.id)?.publishState)
                ? "nothing_built" !== n
                : (e.preview_supported_surfaces?.length ?? 0) > 0 || (e.supported_surfaces?.length ?? 0) > 0
        )
            ? T(t)
            : m.intl.string(g[t]);
    (0, d.E8)(e.id, v(e.id, r));
}
function y(e, t) {
    ((0, s.A)(e), p(e, t));
}
