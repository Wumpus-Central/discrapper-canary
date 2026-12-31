var t = l(196765),
    i = l(233470),
    a = l(959508),
    r = l(29790),
    u = l(134431),
    s = l(738604),
    o = l(550048),
    d = l(215380),
    c = l(146587);
let p = (0, t.v)(() => ({ startingProjectIds: new Set() }));
function f(e, n) {
    p.setState((l) => {
        let t,
            { startingProjectIds: i } = l;
        return { startingProjectIds: ((t = new Set(i)), n ? t.add(e) : t.delete(e), t) };
    });
}
function m(e) {
    return p.getState().startingProjectIds.has(e);
}
l.d(
    n,
    {},
    {
        r0: function (e) {
            return p((n) => null != e && n.startingProjectIds.has(e));
        },
        rJ: async function (e, n) {
            let { projectId: l, publishOptions: t, entryPoint: p } = e;
            if (m(l) || (0, s.zZ)(l)) return;
            let v = null == n ? (0, u.tW)(l) : null,
                h =
                    null != n && "pendingBotPermissions" in n
                        ? (n.pendingBotPermissions ?? null)
                        : (v?.pendingBotPermissions ?? null),
                g =
                    null != n && "viewPlacement" in n
                        ? (n.viewPlacement ?? null)
                        : (0, u.I6)(v?.project ?? null, v?.status ?? null, a.A.getPending(l)),
                A =
                    n?.removedAppChannelIds ??
                    (0, r.I8)(v?.status?.views)?.dropped.appChannels.map((e) => {
                        let { id: n } = e;
                        return n;
                    }) ??
                    [],
                { renames: y, blocked: C } = n?.renames !== void 0 ? { renames: n.renames, blocked: !1 } : (0, o.At)(l);
            if (!C) {
                f(l, !0);
                try {
                    if (null != h)
                        try {
                            let e;
                            await Promise.race([
                                (0, i.rj)(l, h),
                                new Promise((n, l) => {
                                    e = setTimeout(() => l(Error("Timed out allowing bot permissions")), 2e4);
                                }),
                            ]).finally(() => clearTimeout(e));
                        } catch {
                            t.platform.showError(c.intl.string(d.default["Cf+Xxg"]));
                            return;
                        }
                    ((0, o.Hr)(l),
                        await (0, s.FZ)(
                            l,
                            p,
                            t,
                            null == g && null == y
                                ? void 0
                                : {
                                      ...(null != g && { viewMounts: g, removedAppChannelIds: A }),
                                      ...(null != y && { appChannelRenames: y }),
                                  },
                        ));
                } catch (e) {
                    console.error("[conjure] publish action failed", l, e);
                } finally {
                    f(l, !1);
                }
            }
        },
        wC: m,
    },
);
