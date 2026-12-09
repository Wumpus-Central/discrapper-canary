var t = e(582128),
    a = e(855986),
    i = e(734057),
    u = e(811587);
e(647193);
var r = e(29790),
    s = e(258576),
    c = e(792996);
function o(n, l, e) {
    return { ...n, appChannels: n.appChannels.flatMap((n) => (n.key === l ? (e(n) ?? []) : n)) };
}
e.d(
    l,
    {},
    {
        A: function (n, l) {
            let e = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                p = l?.views ?? null,
                d = "user" === n.install_scope,
                f = null != l && (0, u.l)(l.publishState),
                h = p?.mounts.appChannels,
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
                return (0, r.$0)(n, {
                    personal: d,
                    live: f,
                    channelName: (n) => g[n],
                    buildAppChannels: l?.previewAppChannels,
                });
            }
            function m(n) {
                return null == e ? n : { ...n, activity: e.activity, voiceChannel: d ? null : e.voiceChannel };
            }
            let [C, w] = t.useState(() => (null == p ? null : v(p))),
                [A, b] = t.useState(() => (null == C ? null : m(C)));
            if (null == A && null != p) {
                let n = v(p);
                (w(n), b(m(n)));
            }
            let S = p?.views,
                y = t.useMemo(() => (null == A || null == S ? null : (0, r.RX)(A, S)), [A, S]),
                T = t.useCallback((n) => b((l) => (null == l ? l : n(l))), []);
            if (null == A || null == C || null == p || null == S || null == y) return null;
            let P = (n) => null != n && y.missingViews.includes(n),
                k = (n) => [
                    ...(null != n && P(n)
                        ? [{ value: n, label: c.intl.formatToPlainString(s.default.qRfT8T, { view: n }), missing: !0 }]
                        : []),
                    ...S.map((n) => ({ value: n.id, label: n.name, missing: !1 })),
                ],
                E = y.channelErrors;
            return {
                views: S,
                personal: d,
                draft: A,
                rows: (0, r.zw)(A, S, h ?? []),
                setLaunchable: (n) => T((l) => ({ ...l, activity: n ? (0, r.k5)("activity", C, S) : null })),
                setPinnableInVoice: (n) =>
                    T((l) => ({ ...l, voiceChannel: n && !d ? (0, r.k5)("voice_channel", C, S) : null })),
                surfaceChoices: (n) => [{ value: null, label: c.intl.string(s.default.tkc5qm), missing: !1 }, ...k(n)],
                channelChoices: (n) => k(n),
                setActivity: (n) => T((l) => ({ ...l, activity: n })),
                setVoiceChannel: (n) => T((l) => ({ ...l, voiceChannel: n })),
                addAppChannel: () => T((n) => (0, r.fG)(n, S)),
                removeAppChannel: (n) => T((l) => o(l, n, () => null)),
                renameAppChannel: (n, l) => T((e) => o(e, n, (n) => ({ ...n, name: l }))),
                setAppChannelView: (n, l) => T((e) => o(e, n, (n) => ({ ...n, view: l }))),
                canAddAppChannel: !d && S.length > 0 && A.appChannels.length < 5,
                hasExistingAppChannel: A.appChannels.some((n) => {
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
                    0 === y.missingViews.length
                        ? null
                        : c.intl.formatToPlainString(s.default["4k/FdZ"], {
                              views: y.missingViews.map((n) => S.find((l) => l.id === n)?.name ?? n).join(", "),
                          }),
                unplacedNotice:
                    0 === y.unplacedViews.length
                        ? null
                        : c.intl.formatToPlainString(s.default["9G0FW8"], {
                              views: y.unplacedViews.map((n) => n.name).join(", "),
                          }),
                isMissing: P,
                blocked: y.blocked,
                wire: (0, r.OT)(A, C, { live: f, placed: p.placed }),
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
