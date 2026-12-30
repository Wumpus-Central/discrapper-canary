var t = l(582128),
    i = l(855986),
    a = l(734057),
    r = l(811587);
l(647193);
var u = l(29790),
    s = l(215380),
    o = l(146587);
function d(e) {
    switch (e) {
        case "empty":
            return o.intl.string(s.default["6Eeo8t"]);
        case "too_long":
            return o.intl.formatToPlainString(s.default["4dSq3U"], { max: 100 });
        case "unusable":
            return o.intl.string(s.default.CUlTpp);
        case "duplicate":
            return o.intl.string(s.default.k4F0ZO);
        default:
            return null;
    }
}
function c(e, n, l) {
    return { ...e, appChannels: e.appChannels.flatMap((e) => (e.key === n ? (l(e) ?? []) : e)) };
}
l.d(
    n,
    {},
    {
        Ay: function (e, n) {
            let l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                { asFirstPublish: p = !1 } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
                f = n?.views ?? null,
                m = "user" === e.install_scope,
                v = null != n && (0, r.lE)(n.publishState),
                h = f?.mounts.appChannels,
                g = (0, i.cf)(
                    [a.A],
                    () =>
                        Object.fromEntries(
                            (h ?? []).map((e) => {
                                let { id: n } = e;
                                return [n, a.A.getChannel(n)?.name];
                            }),
                        ),
                    [h],
                );
            function A(e) {
                let l = (0, u.$0)(e, {
                    personal: m,
                    live: !p && v,
                    channelName: (e) => g[e],
                    buildAppChannels: n?.previewAppChannels,
                });
                return m ? l : (0, u.mT)(l, e);
            }
            function y(e) {
                if (null != l) return { ...e, activity: l.activity, voiceChannel: m ? null : l.voiceChannel };
                let n = m ? void 0 : f?.requestedAppLauncher;
                return null == n || null == f
                    ? e
                    : n
                      ? {
                            ...e,
                            activity: (0, u.k5)("activity", e, f.views),
                            voiceChannel: (0, u.k5)("voice_channel", e, f.views),
                        }
                      : e.appChannels.length > 0
                        ? { ...e, activity: null, voiceChannel: null }
                        : e;
            }
            let [C, w] = t.useState(() => (null == f ? null : A(f))),
                [b, _] = t.useState(p),
                [P, I] = t.useState(() => (null == C ? null : y(C)));
            if (null == P && null != f) {
                let e = A(f);
                (w(e), _(p), I(y(e)));
            }
            let k = !b && v,
                S = f?.views,
                j = t.useMemo(() => (null == P || null == S ? null : (0, u.RX)(P, S)), [P, S]),
                E = t.useCallback((e) => I((n) => (null == n ? n : e(n))), []);
            if (null == P || null == C || null == f || null == S || null == j) return null;
            let N = (e) => null != e && j.missingViews.includes(e),
                x = (e) => [
                    ...(null != e && N(e)
                        ? [{ value: e, label: o.intl.formatToPlainString(s.default.qRfT8T, { view: e }), missing: !0 }]
                        : []),
                    ...S.map((e) => ({ value: e.id, label: e.name, missing: !1 })),
                ],
                T = j.channelErrors,
                q = new Set(f.viewsWithoutAppChannel ?? []),
                B = C.appChannels.filter((e) => {
                    let { existing: n } = e;
                    return null == n;
                }).length,
                O = P.appChannels.filter((e) => {
                    let { existing: n } = e;
                    return null == n;
                }).length,
                L = q.size > 0 ? 5 - B + O : P.appChannels.length,
                H = L >= 5 ? q : new Set(),
                V = S.filter((e) => H.has(e.id) && !P.appChannels.some((n) => n.view === e.id));
            function G(e) {
                if (m) return e;
                if (0 === e.appChannels.length)
                    return null != e.activity || null != e.voiceChannel
                        ? e
                        : {
                              ...e,
                              activity: (0, u.k5)("activity", C, S),
                              voiceChannel: (0, u.k5)("voice_channel", C, S),
                          };
                if (k || null != l || f?.requestedAppLauncher != null) return e;
                let n = e.appChannels.every((e) => !0 === e.private);
                return {
                    ...e,
                    activity: n ? null : (0, u.k5)("activity", C, S),
                    voiceChannel: n ? null : (0, u.k5)("voice_channel", C, S),
                };
            }
            return {
                views: S,
                personal: m,
                draft: P,
                rows: (0, u.zw)(P, S, h ?? [], H),
                setLaunchable: (e) => E((n) => ({ ...n, activity: e ? (0, u.k5)("activity", C, S) : null })),
                setPinnableInVoice: (e) =>
                    E((n) => ({ ...n, voiceChannel: e && !m ? (0, u.k5)("voice_channel", C, S) : null })),
                surfaceChoices: (e) => [{ value: null, label: o.intl.string(s.default.tkc5qm), missing: !1 }, ...x(e)],
                channelChoices: (e) => x(e),
                setActivity: (e) => E((n) => ({ ...n, activity: e })),
                setVoiceChannel: (e) => E((n) => ({ ...n, voiceChannel: e })),
                addAppChannel: () => E((e) => G((0, u.fG)(e, S))),
                addAppChannelForView: (e) => E((n) => G((0, u.vI)(n, S, e))),
                removeAppChannel: (e) => E((n) => G(c(n, e, () => null))),
                renameAppChannel: (e, n, l) =>
                    E((t) =>
                        c(t, e, (e) => ({
                            ...e,
                            ...(l?.rememberName && { originalName: e.originalName ?? e.name }),
                            name: n,
                        })),
                    ),
                setAppChannelView: (e, n) => E((l) => c(l, e, (e) => ({ ...e, view: n }))),
                createdAppChannels: (0, u.aN)(P, h ?? []),
                setAppChannelPrivate: (e, n) => E((l) => G(c(l, e, (e) => ({ ...e, private: n })))),
                canAddAppChannel: !m && S.length > 0 && L < 5,
                hasExistingAppChannel: P.appChannels.some((e) => {
                    let { existing: n } = e;
                    return null != n;
                }),
                appChannelLimitHint: o.intl.formatToPlainString(s.default.K90CLK, { count: 5 }),
                channelError: (e) => d(T.get(e)),
                missingNotice:
                    0 === j.missingViews.length
                        ? null
                        : o.intl.formatToPlainString(s.default["4k/FdZ"], {
                              views: j.missingViews.map((e) => S.find((n) => n.id === e)?.name ?? e).join(", "),
                          }),
                appChannelsLimitCaption:
                    0 === V.length ? null : o.intl.formatToPlainString(s.default.ksmlIO, { used: 5, limit: 5 }),
                isMissing: N,
                blocked: j.blocked,
                wire: (0, u.OT)(P, C, { live: k, placed: f.placed, mounted: h ?? [] }),
            };
        },
        xj: d,
    },
);
