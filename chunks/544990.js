n.d(t, { A: () => S });
var l = n(477900),
    i = n(582128),
    s = n(855986),
    a = n(811893),
    r = n(492366),
    o = n(256311),
    c = n(773669),
    d = n(217366),
    u = n(129230),
    h = n(883600),
    m = n(596344),
    g = n(343328),
    p = n(652215),
    A = n(994500),
    f = n(975571),
    C = n(786051),
    E = n(559868),
    x = n(146587);
function S(e) {
    var t, S;
    let I,
        b,
        y,
        _,
        T,
        j,
        v,
        N,
        { channel: M, children: R } = e,
        D = (0, s.bG)([A.A], () => A.A.isBlocked(M.getRecipientId()));
    ((S = t = M.id),
        (I = (0, s.bG)([m.A], () => m.A.getLastMessage(S))),
        (b = I?.changelogId),
        (y = (0, s.bG)([c.default], () => c.default.locale)),
        (_ = (0, s.bG)([h.A], () => h.A.getChangelog(b ?? "", y), [b, y])),
        (T = (0, g.A)(t)),
        (j = i.useRef(T ? Date.now() : null)),
        (v = (0, s.bG)([d.Ay], () => d.Ay.getUnreadCount(t), [t])),
        (N = i.useRef(v)),
        i.useEffect(() => {
            N.current = v;
        }),
        i.useEffect(() => {
            j.current = Date.now();
        }, [T]),
        i.useEffect(() => {
            T && null != b && o.A.fetchChangelog(b, y, !0);
        }, [b, y, T]),
        i.useEffect(() => {
            T &&
                null != _ &&
                u.default.track(p.HAw.CHANGE_LOG_OPENED, {
                    change_log_id: `${_.date}:${_.revision}`,
                    unread_count: N.current,
                });
        }, [T, _]),
        i.useEffect(() => {
            let e = j.current;
            return () => {
                T &&
                    null != _ &&
                    null != e &&
                    (u.default.track(p.HAw.CHANGE_LOG_CLOSED, {
                        seconds_open: Math.round((Date.now() - e) / 1e3),
                        change_log_id: `${_.date}:${_.revision}`,
                        unread_count: N.current,
                    }),
                    (j.current = 0));
            };
        }, [T, _]));
    let L = (0, g.A)(M.id),
        k = M.isSystemDM(),
        P = D && !k && !M.isMultiUserDM(),
        O = {};
    if (k) {
        let e = L ? x.intl.string(x.t["+KSnWX"]) : x.intl.string(x.t.hvVgAZ);
        ((O.message = x.intl.string(x.t.Bt2N7D)),
            (O.subtitle = x.intl.string(x.t["n/Vzkw"])),
            (O.buttonText = e),
            (O.buttonIcon = L ? a.WindowLaunchIcon : void 0),
            (O.onButtonClick = function () {
                if (L) {
                    (open(E.Do),
                        u.default.track(p.HAw.CHANGE_LOG_CTA_CLICKED, { cta_type: "chat_blocker", target: E.Do }));
                    return;
                }
                open(f.A.getArticleURL(p.MVz.SYSTEM_DMS));
            }),
            (O.imageSrc = n(388668)));
    } else
        P &&
            ((O.message = x.intl.string(x.t["9T6N5/"])),
            (O.buttonText = x.intl.string(x.t.XyHpKH)),
            (O.onButtonClick = function () {
                r.A.unblockUser(M.getRecipientId());
            }));
    return (0, l.jsx)(C.A, { ...O, children: R });
}
