var i = n(60465),
    r = n(459778);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { onOpened: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                n = (0, r.Ay)(e),
                { gameId: a } = n;
            return n.shouldOpenGameProfile && null != a
                ? (r) => {
                      (r?.stopPropagation(),
                          r?.preventDefault(),
                          i.default.openGameProfileModal({ ...e, gameId: a, gameProfileModalChecks: n }),
                          t?.(a));
                  }
                : void 0;
        },
    },
);
