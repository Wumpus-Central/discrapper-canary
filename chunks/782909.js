var a = l(582128),
    t = l(855986),
    i = l(734057),
    s = l(811587);
l(647193);
var u = l(29790),
    r = l(258576),
    o = l(146587);
function p(n) {
    switch (n) {
        case "empty":
            return o.intl.string(r.default["6Eeo8t"]);
        case "too_long":
            return o.intl.formatToPlainString(r.default["4dSq3U"], { max: 100 });
        case "unusable":
            return o.intl.string(r.default.CUlTpp);
        case "duplicate":
            return o.intl.string(r.default.k4F0ZO);
        default:
            return null;
    }
}
function c(n, e, l) {
    return { ...n, appChannels: n.appChannels.flatMap((n) => (n.key === e ? (l(n) ?? []) : n)) };
}
l.d(
    e,
    {},
    {
        Ay: function (n, e) {
            let l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                d = e?.views ?? null,
                h = "user" === n.install_scope,
                m = null != e && (0, s.lE)(e.publishState),
                C = d?.mounts.appChannels,
                f = (0, t.cf)(
                    [i.A],
                    () =>
                        Object.fromEntries(
                            (C ?? []).map((n) => {
                                let { id: e } = n;
                                return [e, i.A.getChannel(e)?.name];
                            }),
                        ),
                    [C],
                );
            function g(n) {
                let l = (0, u.$0)(n, {
                    personal: h,
                    live: m,
                    channelName: (n) => f[n],
                    buildAppChannels: e?.previewAppChannels,
                });
                return h ? l : (0, u.mT)(l, n);
            }
            function v(n) {
                return null == l ? n : { ...n, activity: l.activity, voiceChannel: h ? null : l.voiceChannel };
            }
            let [w, A] = a.useState(() => (null == d ? null : g(d))),
                [b, k] = a.useState(() => (null == w ? null : v(w)));
            if (null == b && null != d) {
                let n = g(d);
                (A(n), k(v(n)));
            }
            let x = d?.views,
                S = a.useMemo(() => (null == b || null == x ? null : (0, u.RX)(b, x)), [b, x]),
                N = a.useCallback((n) => k((e) => (null == e ? e : n(e))), []);
            if (null == b || null == w || null == d || null == x || null == S) return null;
            let j = (n) => null != n && S.missingViews.includes(n),
                y = (n) => [
                    ...(null != n && j(n)
                        ? [{ value: n, label: o.intl.formatToPlainString(r.default.qRfT8T, { view: n }), missing: !0 }]
                        : []),
                    ...x.map((n) => ({ value: n.id, label: n.name, missing: !1 })),
                ],
                T = S.channelErrors,
                I = new Set(d.viewsWithoutAppChannel ?? []),
                V = w.appChannels.filter((n) => {
                    let { existing: e } = n;
                    return null == e;
                }).length,
                E = b.appChannels.filter((n) => {
                    let { existing: e } = n;
                    return null == e;
                }).length,
                L = I.size > 0 ? 5 - V + E : b.appChannels.length,
                P = L >= 5 ? I : new Set(),
                _ = x.filter((n) => P.has(n.id) && !b.appChannels.some((e) => e.view === n.id));
            return {
                views: x,
                personal: h,
                draft: b,
                rows: (0, u.zw)(b, x, C ?? [], P),
                setLaunchable: (n) => N((e) => ({ ...e, activity: n ? (0, u.k5)("activity", w, x) : null })),
                setPinnableInVoice: (n) =>
                    N((e) => ({ ...e, voiceChannel: n && !h ? (0, u.k5)("voice_channel", w, x) : null })),
                surfaceChoices: (n) => [{ value: null, label: o.intl.string(r.default.tkc5qm), missing: !1 }, ...y(n)],
                channelChoices: (n) => y(n),
                setActivity: (n) => N((e) => ({ ...e, activity: n })),
                setVoiceChannel: (n) => N((e) => ({ ...e, voiceChannel: n })),
                addAppChannel: () => N((n) => (0, u.fG)(n, x)),
                addAppChannelForView: (n) => N((e) => (0, u.vI)(e, x, n)),
                removeAppChannel: (n) => N((e) => c(e, n, () => null)),
                renameAppChannel: (n, e, l) =>
                    N((a) =>
                        c(a, n, (n) => ({
                            ...n,
                            ...(l?.rememberName && { originalName: n.originalName ?? n.name }),
                            name: e,
                        })),
                    ),
                setAppChannelView: (n, e) => N((l) => c(l, n, (n) => ({ ...n, view: e }))),
                createdAppChannels: (0, u.aN)(b, C ?? []),
                setAppChannelPrivate: (n, e) => N((l) => c(l, n, (n) => ({ ...n, private: e }))),
                canAddAppChannel: !h && x.length > 0 && L < 5,
                hasExistingAppChannel: b.appChannels.some((n) => {
                    let { existing: e } = n;
                    return null != e;
                }),
                appChannelLimitHint: o.intl.formatToPlainString(r.default.K90CLK, { count: 5 }),
                channelError: (n) => p(T.get(n)),
                missingNotice:
                    0 === S.missingViews.length
                        ? null
                        : o.intl.formatToPlainString(r.default["4k/FdZ"], {
                              views: S.missingViews.map((n) => x.find((e) => e.id === n)?.name ?? n).join(", "),
                          }),
                appChannelsLimitCaption:
                    0 === _.length ? null : o.intl.formatToPlainString(r.default.ksmlIO, { used: 5, limit: 5 }),
                isMissing: j,
                blocked: S.blocked,
                wire: (0, u.OT)(b, w, { live: m, placed: d.placed, mounted: C ?? [] }),
            };
        },
        xj: p,
    },
);
