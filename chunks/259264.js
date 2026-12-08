n.d(t, { $: () => x, A: () => v });
var l,
    i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    o = n(289873),
    u = n(205693),
    c = n(451988),
    d = n(684339),
    m = n(590087),
    p = n(927813),
    g = n(37965);
let f = 20 * p.A.Millis.SECOND;
var h = n(821589),
    A = n(950183),
    x = (((l = {}).CONTAIN = "contain"), (l.COVER = "cover"), (l.COVER_LANDSCAPE = "cover-landscape"), l);
let v = r.memo(function (e) {
    let {
            streamId: t,
            onResize: n,
            wrapperClassName: l,
            videoComponent: a,
            className: p,
            fit: x = "contain",
            mirror: v = !1,
            paused: E = !1,
            hidden: C = !1,
            children: j,
            onVideoElement: I,
            streamPreviewURL: b,
            videoSpinnerContext: S,
            userId: y,
            streamKey: _,
            emptyPreviewAspectRatio: N = "16 / 9",
        } = e,
        [w, R] = r.useState(!0),
        [k, T] = r.useState(null),
        D = r.useCallback(
            (e) => {
                ("cover-landscape" === x && T((t) => (t?.width === e.width && t?.height === e.height ? t : e)), n?.(e));
            },
            [x, n],
        ),
        L = x;
    ("cover-landscape" === x && ((L = "cover"), null != k && k.width < k.height && (L = "contain")),
        (function (e) {
            let { location: t, videoSpinnerContext: n, userId: l, streamId: i, loading: a, paused: s = !1 } = e,
                [o] = r.useState(() => new d.M(t));
            r.useEffect(() => {
                s || (a ? o.onSpinnerStarted() : null != i && o.trackSpinnerDuration(n, l, i));
            }, [a, s, i, o, n, l]);
        })({ location: "VideoStream", videoSpinnerContext: S, userId: y, streamId: t, loading: w, paused: E }));
    let { onReady: M } = (function (e) {
            let { streamId: t, userId: n, videoSpinnerContext: l, streamKey: i, loading: a, paused: s = !1 } = e,
                o = r.useRef(new c.Ep()),
                p = l === d.u.SELF_STREAM || l === d.u.REMOTE_STREAM ? u.x.STREAM : u.x.DEFAULT;
            return (
                r.useEffect(() => {
                    if (!a || s || !m.X.isIncomingVideoEnabled()) return;
                    let e = o.current;
                    return (
                        e.start(f, () => {
                            (0, g.Z)(t, n, p, i);
                        }),
                        () => {
                            e.stop();
                        }
                    );
                }, [s, t, a, p, i, n]),
                {
                    onReady: r.useCallback(() => {
                        (o.current.stop(), (0, g.W)(p, n));
                    }, [n, p]),
                }
            );
        })({ streamId: t, userId: y, loading: w, videoSpinnerContext: S, streamKey: _, paused: E }),
        P = r.useCallback(() => {
            (R(!1), M());
        }, [M]);
    return (0, i.jsxs)("div", {
        hidden: C,
        className: s()(A.wrapper, l),
        children: [
            null != t &&
                (0, i.jsx)(a, {
                    className: s()(A.video, (0, h.t)(A, "video", L), { [A.mirror]: v }, p),
                    streamId: t,
                    onResize: D,
                    onReady: P,
                    onVideoElement: I,
                    paused: E,
                }),
            j,
            E
                ? null
                : (0, i.jsx)("div", {
                      className: s()(A.previewWrapper, { [A.loading]: w }),
                      children:
                          w &&
                          (0, i.jsxs)(r.Fragment, {
                              children: [
                                  null != b
                                      ? (0, i.jsx)("img", { src: b, alt: "", className: A.previewImage })
                                      : (0, i.jsx)("div", {
                                            className: A.emptyPreviewWrapper,
                                            style: { aspectRatio: N },
                                            children: (0, i.jsx)("div", { className: A.emptyPreview }),
                                        }),
                                  (0, i.jsx)(o.y, { className: A.spinner }),
                              ],
                          }),
                  }),
        ],
    });
});
