n(652215);
var r = n(146587);
n.d(
    t,
    {},
    {
        Q: function (e) {
            let {
                    enabled: t,
                    join: n,
                    channel: i,
                    cameraUnavailable: l,
                    hasPermission: a,
                    channelLimit: o = -1,
                    channelLimitReached: s = !1,
                } = e,
                u = t ? r.intl.string(r.t["4xAQ5w"]) : r.intl.string(r.t.kgIe9a);
            return (
                n && (u = i?.isManaged() || !i?.isPrivate() ? r.intl.string(r.t.clqrYm) : r.intl.string(r.t.W68MhH)),
                l && (u = r.intl.string(r.t["8jSzSe"])),
                a || (u = r.intl.string(r.t.uQn9B8)),
                s &&
                    !t &&
                    (u = i?.isGuildStageVoice()
                        ? o >= 300
                            ? r.intl.string(r.t["j6h0/8"])
                            : r.intl.string(r.t["jlZ+0h"])
                        : r.intl.formatToPlainString(r.t.x9mtl4, { limit: o })),
                u
            );
        },
    },
);
