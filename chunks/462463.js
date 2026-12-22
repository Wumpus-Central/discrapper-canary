var a = n(582128),
    i = n(259065),
    s = n(287809),
    r = n(100663);
n.d(
    t,
    {},
    {
        A: function () {
            let { analyticsLocations: e, shouldOpenDisplayNameStyles: t = !1 } =
                arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return (0, a.useCallback)(() => {
                let n = s.default.getCurrentUser();
                null != n &&
                    (0, r.openUserProfileModal)({
                        userId: n.id,
                        sourceAnalyticsLocations: e,
                        onModalOpen: t
                            ? () => {
                                  (0, i.L)({ analyticsLocations: e ?? [], stackingBehavior: "stack" });
                              }
                            : void 0,
                    });
            }, [e, t]);
        },
    },
);
