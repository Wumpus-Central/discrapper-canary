var i = n(359800),
    r = n(660298),
    l = n(429913),
    u = n(792620),
    s = n(942370);
n.d(
    e,
    {},
    {
        U: function (t) {
            let e = (0, u.I6)(t),
                n = (0, u.xc)(t),
                o = (0, l.h)(n),
                {
                    fetched: a,
                    hasAlreadyLinked: c,
                    canStartAuthorization: f,
                    startAuthorization: g,
                } = (0, r.RD)(e ? o : null, { allowedFlows: [s._M.WEB] }),
                m = (0, i.z)(g, c, { showInGameModal: !1, showToastOnSuccess: !0 });
            return {
                isInGameQuest: e,
                fetched: a,
                hasAlreadyLinked: a ? c : void 0,
                canStartAuthorization: f,
                startAuthorization: m,
            };
        },
    },
);
