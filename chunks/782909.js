var t = e(582128),
    a = e(855986),
    i = e(734057),
    u = e(811587);
e(647193);
var r = e(29790),
    s = e(258576),
    c = e(146587);
function p(n, l, e) {
    return { ...n, appChannels: n.appChannels.flatMap((n) => (n.key === l ? (e(n) ?? []) : n)) };
}
e.d(
    l,
    {},
    {
        A: function (n, l) {
            let e = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                o = l?.views ?? null,
                d = "user" === n.install_scope,
                f = null != l && (0, u.l)(l.publishState),
                h = o?.mounts.appChannels,
                g = (0, a.cf)(
                    [i.A],
                    () =>
                        Object.fromEntries(
                            (h ?? []).map((n) => {
                                let { id: l } = n;
                                return [l, i.A.getChannel(l)?.name];
                            }),
                        ),
                    [h],
                );
            function v(n) {
                let e = (0, r.$0)(n, {
                    personal: d,
                    live: f,
                    channelName: (n) => g[n],
                    buildAppChannels: l?.previewAppChannels,
                });
                return d ? e : (0, r.mT)(e, n);
            }
            function m(n) {
                return null == e ? n : { ...n, activity: e.activity, voiceChannel: d ? null : e.voiceChannel };
            }
            let [C, A] = t.useState(() => (null == o ? null : v(o))),
                [w, b] = t.useState(() => (null == C ? null : m(C)));
            if (null == w && null != o) {
                let n = v(o);
                (A(n), b(m(n)));
            }
            let S = o?.views,
                T = t.useMemo(() => (null == w || null == S ? null : (0, r.RX)(w, S)), [w, S]),
                y = t.useCallback((n) => b((l) => (null == l ? l : n(l))), []);
            if (null == w || null == C || null == o || null == S || null == T) return null;
            let P = (n) => null != n && T.missingViews.includes(n),
                k = (n) => [
                    ...(null != n && P(n)
                        ? [{ value: n, label: c.intl.formatToPlainString(s.default.qRfT8T, { view: n }), missing: !0 }]
                        : []),
                    ...S.map((n) => ({ value: n.id, label: n.name, missing: !1 })),
                ],
                E = T.channelErrors,
                q = new Set(o.viewsWithoutAppChannel ?? []),
                L = C.appChannels.filter((n) => {
                    let { existing: l } = n;
                    return null == l;
                }).length,
                V = w.appChannels.filter((n) => {
                    let { existing: l } = n;
                    return null == l;
                }).length,
                _ = q.size > 0 ? 5 - L + V : w.appChannels.length,
                G = _ >= 5 ? q : new Set(),
                N = S.filter((n) => G.has(n.id) && !w.appChannels.some((l) => l.view === n.id));
            return {
                views: S,
                personal: d,
                draft: w,
                rows: (0, r.zw)(w, S, h ?? [], G),
                setLaunchable: (n) => y((l) => ({ ...l, activity: n ? (0, r.k5)("activity", C, S) : null })),
                setPinnableInVoice: (n) =>
                    y((l) => ({ ...l, voiceChannel: n && !d ? (0, r.k5)("voice_channel", C, S) : null })),
                surfaceChoices: (n) => [{ value: null, label: c.intl.string(s.default.tkc5qm), missing: !1 }, ...k(n)],
                channelChoices: (n) => k(n),
                setActivity: (n) => y((l) => ({ ...l, activity: n })),
                setVoiceChannel: (n) => y((l) => ({ ...l, voiceChannel: n })),
                addAppChannel: () => y((n) => (0, r.fG)(n, S)),
                addAppChannelForView: (n) => y((l) => (0, r.vI)(l, S, n)),
                removeAppChannel: (n) => y((l) => p(l, n, () => null)),
                renameAppChannel: (n, l) => y((e) => p(e, n, (n) => ({ ...n, name: l }))),
                setAppChannelView: (n, l) => y((e) => p(e, n, (n) => ({ ...n, view: l }))),
                createdAppChannels: (0, r.aN)(w, h ?? []),
                setAppChannelPrivate: (n, l) => y((e) => p(e, n, (n) => ({ ...n, private: l }))),
                canAddAppChannel: !d && S.length > 0 && _ < 5,
                hasExistingAppChannel: w.appChannels.some((n) => {
                    let { existing: l } = n;
                    return null != l;
                }),
                appChannelLimitHint: c.intl.formatToPlainString(s.default.K90CLK, { count: 5 }),
                channelError: (n) => {
                    switch (E.get(n)) {
                        case "empty":
                            return c.intl.string(s.default["6Eeo8t"]);
                        case "too_long":
                            return c.intl.formatToPlainString(s.default["4dSq3U"], { max: 100 });
                        case "unusable":
                            return c.intl.string(s.default.CUlTpp);
                        case "duplicate":
                            return c.intl.string(s.default.k4F0ZO);
                        default:
                            return null;
                    }
                },
                missingNotice:
                    0 === T.missingViews.length
                        ? null
                        : c.intl.formatToPlainString(s.default["4k/FdZ"], {
                              views: T.missingViews.map((n) => S.find((l) => l.id === n)?.name ?? n).join(", "),
                          }),
                appChannelsLimitCaption:
                    0 === N.length ? null : c.intl.formatToPlainString(s.default.ksmlIO, { used: 5, limit: 5 }),
                isMissing: P,
                blocked: T.blocked,
                wire: (0, r.OT)(w, C, { live: f, placed: o.placed, mounted: h ?? [] }),
            };
        },
        q: function (n, l) {
            return [
                ...n
                    .surfaceChoices(l)
                    .filter((n) => null != n.value)
                    .map((n) => ({ id: `view-${n.value}`, label: n.label, value: n.value })),
                { id: "off", label: c.intl.string(s.default.bcboiR), value: null },
            ];
        },
    },
);
