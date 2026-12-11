var i = n(582128),
    r = n(812729),
    a = n.n(r),
    s = n(277057),
    l = n.n(s),
    o = n(613412),
    d = n(73153),
    c = n(964486),
    u = n(734057),
    _ = n(309010),
    E = n(967198),
    A = n(129230),
    f = n(149468),
    h = n(686757);
let I = (0, o.trackMaker)({ analyticEventConfigs: A.lG, dispatcher: d.h, TRACK_ACTION_NAME: "TRACK" });
function p(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        { name: i, type: r, properties: a } = e;
    if (e.type === o.ImpressionTypes.MODAL && null == e.name && (0, h.uJ)().some((e) => e._stackContext?.isSlide))
        return;
    n || (0, h.Vm)(e);
    let s = a?.guild_id ?? E.A.getGuildId(),
        l = a?.channel_id ?? _.Ay.getChannelId(s),
        d = (0, A.kk)({
            impression_type: r,
            location: (0, h.g$)(),
            ...(0, f.H$)(s),
            ...(0, f.dI)(u.A.getChannel(l)),
            ...a,
        });
    t ? (0, h.eE)(null, null) : (null != i && null != r && ((0, A.Qe)(i, d), I(i, d)), (0, h.eE)(i, d));
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let t =
                    arguments.length > 1 && void 0 !== arguments[1]
                        ? arguments[1]
                        : { disableTrack: !1, trackOnInitialLoad: !1 },
                n = arguments.length > 2 ? arguments[2] : void 0,
                r = i.useRef(void 0),
                s = i.useRef(void 0),
                o = i.useRef(void 0);
            function d() {
                (o.current?.(), (o.current = void 0));
            }
            function u() {
                let i = !a()(r.current, e);
                i && (r.current = e);
                let c = !a()(s.current, n);
                if ((c && (s.current = n), !i && !c)) return;
                d();
                let u = { ...e, sequenceId: l()("impression_") };
                try {
                    p(u, t.disableTrack, t.omitFromImpressionStack);
                } catch (e) {
                    throw ((0, h.u5)(u), e);
                }
                t.omitFromImpressionStack || (o.current = () => (0, h.u5)(u));
            }
            ((0, c.Ay)(() => {
                t.trackOnInitialLoad && u();
            }),
                i.useEffect(() => {
                    t.trackOnInitialLoad || u();
                }),
                i.useEffect(
                    () => () => {
                        (d(), (r.current = void 0), (s.current = void 0));
                    },
                    [],
                ));
        },
        x: p,
    },
);
