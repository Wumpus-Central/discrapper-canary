var l = n(73153),
    r = n(735168),
    i = n(456006),
    a = n(91242),
    s = n(567245),
    o = n(165610),
    u = n(652215),
    c = n(5867);
n.d(
    t,
    {},
    {
        A: async function (e) {
            let t = a.A.getFrame(e);
            if (null == t) return;
            let n = (0, i.getPendingExplicitRefresh)(e),
                d = null != n && (0, o.x1)(t) ? t.data.proxyTicketRequestId : null;
            await (0, r.A)({
                windowKey: u.MLl.ACTIVITY_POPOUT,
                openWindow: () => l.h.dispatch({ type: "ACTIVITY_POPOUT_WINDOW_OPEN" }),
                onWindowOpened: () => {
                    ((0, i.promoteFrame)(e), (0, i.updateFramePanelMode)(e, c.Gd.ACTIVITY_POPOUT_WINDOW));
                },
                refreshProxyTicket: () => n ?? (0, i.refreshProxyTicket)(e),
                onRefreshFailed: () => {
                    (null == d || (0, i.isLatestProxyTicketRequest)(e, d)) && (0, s.E)();
                },
            });
        },
    },
);
