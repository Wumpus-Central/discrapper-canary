var l = t(582128),
    i = t(855986),
    a = t(734057),
    r = t(811587);
t(647193);
var u = t(29790),
    s = t(215380),
    o = t(146587);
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
function c(e, n, t) {
    return { ...e, appChannels: e.appChannels.flatMap((e) => (e.key === n ? (t(e) ?? []) : e)) };
}
t.d(
    n,
    {},
    {
        Ay: function (e, n) {
            let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                { asFirstPublish: p = !1 } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
                f = n?.views ?? null,
                m = "user" === e.install_scope,
                g = null != n && (0, r.lE)(n.publishState),
                h = f?.mounts.appChannels,
                v = (0, i.cf)(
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
                let t = (0, u.$0)(e, {
                    personal: m,
                    live: !p && g,
                    channelName: (e) => v[e],
                    buildAppChannels: n?.previewAppChannels,
                });
                return m ? t : (0, u.mT)(t, e);
            }
            function y(e) {
                return null == t ? e : { ...e, activity: t.activity, voiceChannel: m ? null : t.voiceChannel };
            }
            let [C, w] = l.useState(() => (null == f ? null : A(f))),
                [b, _] = l.useState(p),
                [P, I] = l.useState(() => (null == C ? null : y(C)));
            if (null == P && null != f) {
                let e = A(f);
                (w(e), _(p), I(y(e)));
            }
            let k = !b && g,
                S = f?.views,
                j = l.useMemo(() => (null == P || null == S ? null : (0, u.RX)(P, S)), [P, S]),
                E = l.useCallback((e) => I((n) => (null == n ? n : e(n))), []);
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
                H = q.size > 0 ? 5 - B + O : P.appChannels.length,
                L = H >= 5 ? q : new Set(),
                V = S.filter((e) => L.has(e.id) && !P.appChannels.some((n) => n.view === e.id));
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
                if (k || null != t) return e;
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
                rows: (0, u.zw)(P, S, h ?? [], L),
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
                renameAppChannel: (e, n, t) =>
                    E((l) =>
                        c(l, e, (e) => ({
                            ...e,
                            ...(t?.rememberName && { originalName: e.originalName ?? e.name }),
                            name: n,
                        })),
                    ),
                setAppChannelView: (e, n) => E((t) => c(t, e, (e) => ({ ...e, view: n }))),
                createdAppChannels: (0, u.aN)(P, h ?? []),
                setAppChannelPrivate: (e, n) => E((t) => G(c(t, e, (e) => ({ ...e, private: n })))),
                canAddAppChannel: !m && S.length > 0 && H < 5,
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
