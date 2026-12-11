var i = n(73153),
    r = n(311043),
    a = n(129230),
    s = n(962052),
    l = n(723702),
    o = n(53677),
    d = n(419490),
    c = n(574206),
    u = n(652215);
n.d(
    t,
    {},
    {
        Qt: function () {
            i.h.dispatch({ type: "CLIPS_SESSION_END_REQUESTED" });
        },
        YV: async function () {
            let e = d.Ay.getActiveClipsSession();
            null != e &&
                (await i.h.dispatch({ type: "CLIPS_SESSION_STOP", gameId: e.gameId }),
                a.default.track(u.HAw.CLIPS_SESSION_ENDED, {
                    ...o.lc(),
                    current_clip_session_id: e.id,
                    application_id: e.gameId,
                    application_name: r.A.getGame(e.gameId)?.name,
                    manual_clips_saved: e.manualClipsSaved,
                    candidate_clips_saved: e.candidateClipsSaved,
                    candidate_clips_promoted: e.candidateClipsPromoted,
                }));
        },
        mN: function (e) {
            let t = d.Ay.getActiveClipsSession()?.gameId ?? null,
                n = new c.k(e);
            return (
                i.h.dispatch({ type: "CLIPS_SESSION_START", session: n, previousGameId: t }),
                (function (e) {
                    let { storageLocation: t } = d.Ay.getSettings();
                    if (!(0, l.xl)() || !(0, l.uF)() || "" === t || t === d.he)
                        return a.default.track(u.HAw.CLIPS_SESSION_STARTED, e);
                    let n = !1,
                        i = function () {
                            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                            n ||
                                ((n = !0),
                                clearTimeout(r),
                                a.default.track(u.HAw.CLIPS_SESSION_STARTED, { ...e, ...t }));
                        },
                        r = setTimeout(() => i(), 1e3);
                    try {
                        s.A.queryDirectory(t, (e, t) => {
                            null != e || null == t
                                ? i()
                                : i({ free_bytes: 1024 * t.availableKB, total_bytes: 1024 * t.totalKB });
                        });
                    } catch {
                        i();
                    }
                })({
                    ...o.lc(),
                    current_clip_session_id: n.id,
                    auto_clips_enabled: d.Ay.getEnableAutoclipping(),
                    application_id: e,
                    application_name: r.A.getGame(e)?.name,
                }),
                n
            );
        },
    },
);
