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
                { asFirstPublish: d = !1 } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
                h = e?.views ?? null,
                m = "user" === n.install_scope,
                C = null != e && (0, s.lE)(e.publishState),
                f = h?.mounts.appChannels,
                g = (0, t.cf)(
                    [i.A],
                    () =>
                        Object.fromEntries(
                            (f ?? []).map((n) => {
                                let { id: e } = n;
                                return [e, i.A.getChannel(e)?.name];
                            }),
                        ),
                    [f],
                );
            function v(n) {
                let l = (0, u.$0)(n, {
                    personal: m,
                    live: !d && C,
                    channelName: (n) => g[n],
                    buildAppChannels: e?.previewAppChannels,
                });
                return m ? l : (0, u.mT)(l, n);
            }
            function w(n) {
                return null == l ? n : { ...n, activity: l.activity, voiceChannel: m ? null : l.voiceChannel };
            }
            let [A, b] = a.useState(() => (null == h ? null : v(h))),
                [k, x] = a.useState(d),
                [S, N] = a.useState(() => (null == A ? null : w(A)));
            if (null == S && null != h) {
                let n = v(h);
                (b(n), x(d), N(w(n)));
            }
            let j = !k && C,
                y = h?.views,
                T = a.useMemo(() => (null == S || null == y ? null : (0, u.RX)(S, y)), [S, y]),
                I = a.useCallback((n) => N((e) => (null == e ? e : n(e))), []);
            if (null == S || null == A || null == h || null == y || null == T) return null;
            let V = (n) => null != n && T.missingViews.includes(n),
                E = (n) => [
                    ...(null != n && V(n)
                        ? [{ value: n, label: o.intl.formatToPlainString(r.default.qRfT8T, { view: n }), missing: !0 }]
                        : []),
                    ...y.map((n) => ({ value: n.id, label: n.name, missing: !1 })),
                ],
                L = T.channelErrors,
                P = new Set(h.viewsWithoutAppChannel ?? []),
                _ = A.appChannels.filter((n) => {
                    let { existing: e } = n;
                    return null == e;
                }).length,
                q = S.appChannels.filter((n) => {
                    let { existing: e } = n;
                    return null == e;
                }).length,
                F = P.size > 0 ? 5 - _ + q : S.appChannels.length,
                O = F >= 5 ? P : new Set(),
                z = y.filter((n) => O.has(n.id) && !S.appChannels.some((e) => e.view === n.id));
            return {
                views: y,
                personal: m,
                draft: S,
                rows: (0, u.zw)(S, y, f ?? [], O),
                setLaunchable: (n) => I((e) => ({ ...e, activity: n ? (0, u.k5)("activity", A, y) : null })),
                setPinnableInVoice: (n) =>
                    I((e) => ({ ...e, voiceChannel: n && !m ? (0, u.k5)("voice_channel", A, y) : null })),
                surfaceChoices: (n) => [{ value: null, label: o.intl.string(r.default.tkc5qm), missing: !1 }, ...E(n)],
                channelChoices: (n) => E(n),
                setActivity: (n) => I((e) => ({ ...e, activity: n })),
                setVoiceChannel: (n) => I((e) => ({ ...e, voiceChannel: n })),
                addAppChannel: () => I((n) => (0, u.fG)(n, y)),
                addAppChannelForView: (n) => I((e) => (0, u.vI)(e, y, n)),
                removeAppChannel: (n) => I((e) => c(e, n, () => null)),
                renameAppChannel: (n, e, l) =>
                    I((a) =>
                        c(a, n, (n) => ({
                            ...n,
                            ...(l?.rememberName && { originalName: n.originalName ?? n.name }),
                            name: e,
                        })),
                    ),
                setAppChannelView: (n, e) => I((l) => c(l, n, (n) => ({ ...n, view: e }))),
                createdAppChannels: (0, u.aN)(S, f ?? []),
                setAppChannelPrivate: (n, e) => I((l) => c(l, n, (n) => ({ ...n, private: e }))),
                canAddAppChannel: !m && y.length > 0 && F < 5,
                hasExistingAppChannel: S.appChannels.some((n) => {
                    let { existing: e } = n;
                    return null != e;
                }),
                appChannelLimitHint: o.intl.formatToPlainString(r.default.K90CLK, { count: 5 }),
                channelError: (n) => p(L.get(n)),
                missingNotice:
                    0 === T.missingViews.length
                        ? null
                        : o.intl.formatToPlainString(r.default["4k/FdZ"], {
                              views: T.missingViews.map((n) => y.find((e) => e.id === n)?.name ?? n).join(", "),
                          }),
                appChannelsLimitCaption:
                    0 === z.length ? null : o.intl.formatToPlainString(r.default.ksmlIO, { used: 5, limit: 5 }),
                isMissing: V,
                blocked: T.blocked,
                wire: (0, u.OT)(S, A, { live: j, placed: h.placed, mounted: f ?? [] }),
            };
        },
        xj: p,
    },
);
