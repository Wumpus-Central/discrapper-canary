var i = n(73153),
    r = n(735168),
    a = n(456006),
    s = n(91242),
    l = n(567245),
    o = n(165610),
    d = n(652215),
    c = n(5867);
n.d(
    t,
    {},
    {
        A: async function (e) {
            let t = s.A.getFrame(e);
            if (null == t) return;
            let n = (0, a.getPendingExplicitRefresh)(e),
                u = null != n && (0, o.x1)(t) ? t.data.proxyTicketRequestId : null;
            await (0, r.A)({
                windowKey: d.MLl.ACTIVITY_POPOUT,
                openWindow: () => i.h.dispatch({ type: "ACTIVITY_POPOUT_WINDOW_OPEN" }),
                onWindowOpened: () => {
                    ((0, a.promoteFrame)(e), (0, a.updateFramePanelMode)(e, c.Gd.ACTIVITY_POPOUT_WINDOW));
                },
                refreshProxyTicket: () => n ?? (0, a.refreshProxyTicket)(e),
                onRefreshFailed: () => {
                    (null == u || (0, a.isLatestProxyTicketRequest)(e, u)) && (0, l.E)();
                },
            });
        },
    },
);
