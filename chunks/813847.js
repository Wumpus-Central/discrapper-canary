var l = n(582128),
    i = n(568065),
    s = n(990506),
    r = n(146587);
n.d(
    t,
    {},
    {
        e: function (e, t, n) {
            return l.useMemo(
                () =>
                    t.sourceEntitlement?.ends_at != null
                        ? { type: "expiring", expiringAt: t.sourceEntitlement.ends_at }
                        : n && null != e.storeRemovalDate
                          ? { type: "removing", removingAt: e.storeRemovalDate }
                          : t.type === i.b_.LEVEL_ACTIVATED
                            ? {
                                  type: "active",
                                  statusText: r.intl.formatToPlainString(s.default.WRRYUT, {
                                      perkName: t.sourcePowerup?.title ?? r.intl.string(r.t.BfF6ED),
                                  }),
                              }
                            : t.type !== i.b_.INACTIVE
                              ? { type: "active", statusText: r.intl.string(s.default.FFLkmx) }
                              : void 0,
                [t, n, e],
            );
        },
    },
);
