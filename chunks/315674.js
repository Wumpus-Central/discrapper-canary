var s = e(582128),
    A = e(765548),
    u = e(203982),
    c = e(652215);
e.d(
    E,
    {},
    {
        A: function (_) {
            let E = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                e = (0, A.A)(_),
                D = s.useCallback(() => {
                    u._.unsubscribe(c.jej.VIDEO_EMBED_PLAYBACK_STARTED, e);
                }, [e]),
                b = s.useCallback(() => {
                    E &&
                        (u._.unsubscribe(c.jej.VIDEO_EMBED_PLAYBACK_STARTED, e),
                        u._.dispatch(c.jej.VIDEO_EMBED_PLAYBACK_STARTED),
                        u._.subscribeOnce(c.jej.VIDEO_EMBED_PLAYBACK_STARTED, e));
                }, [E, e]);
            return (
                s.useEffect(
                    () => () => {
                        u._.unsubscribe(c.jej.VIDEO_EMBED_PLAYBACK_STARTED, e);
                    },
                    [E, e],
                ),
                { start: b, cancel: D }
            );
        },
    },
);
