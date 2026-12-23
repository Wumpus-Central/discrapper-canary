var l = t(196765),
    i = t(233470),
    a = t(959508),
    r = t(29790),
    u = t(134431),
    s = t(738604),
    o = t(550048),
    d = t(215380),
    c = t(146587);
let p = (0, l.v)(() => ({ startingProjectIds: new Set() }));
function f(e, n) {
    p.setState((t) => {
        let l,
            { startingProjectIds: i } = t;
        return { startingProjectIds: ((l = new Set(i)), n ? l.add(e) : l.delete(e), l) };
    });
}
function m(e) {
    return p.getState().startingProjectIds.has(e);
}
t.d(
    n,
    {},
    {
        r0: function (e) {
            return p((n) => null != e && n.startingProjectIds.has(e));
        },
        rJ: async function (e, n) {
            let { projectId: t, publishOptions: l, entryPoint: p } = e;
            if (m(t) || (0, s.zZ)(t)) return;
            let g = null == n ? (0, u.tW)(t) : null,
                h =
                    null != n && "pendingBotPermissions" in n
                        ? (n.pendingBotPermissions ?? null)
                        : (g?.pendingBotPermissions ?? null),
                v =
                    null != n && "viewPlacement" in n
                        ? (n.viewPlacement ?? null)
                        : (0, u.I6)(g?.project ?? null, g?.status ?? null, a.A.getPending(t)),
                A =
                    n?.removedAppChannelIds ??
                    (0, r.I8)(g?.status?.views)?.dropped.appChannels.map((e) => {
                        let { id: n } = e;
                        return n;
                    }) ??
                    [],
                { renames: y, blocked: C } = n?.renames !== void 0 ? { renames: n.renames, blocked: !1 } : (0, o.At)(t);
            if (!C) {
                f(t, !0);
                try {
                    if (null != h)
                        try {
                            let e;
                            await Promise.race([
                                (0, i.rj)(t, h),
                                new Promise((n, t) => {
                                    e = setTimeout(() => t(Error("Timed out allowing bot permissions")), 2e4);
                                }),
                            ]).finally(() => clearTimeout(e));
                        } catch {
                            l.platform.showError(c.intl.string(d.default["Cf+Xxg"]));
                            return;
                        }
                    ((0, o.Hr)(t),
                        await (0, s.FZ)(
                            t,
                            p,
                            l,
                            null == v && null == y
                                ? void 0
                                : {
                                      ...(null != v && { viewMounts: v, removedAppChannelIds: A }),
                                      ...(null != y && { appChannelRenames: y }),
                                  },
                        ));
                } catch (e) {
                    console.error("[conjure] publish action failed", t, e);
                } finally {
                    f(t, !1);
                }
            }
        },
        wC: m,
    },
);
