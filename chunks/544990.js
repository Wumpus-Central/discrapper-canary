n.d(t, { A: () => I });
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
function I(e) {
    var t, I;
    let S,
        b,
        y,
        _,
        T,
        j,
        N,
        v,
        { channel: M, children: R } = e,
        D = (0, s.bG)([A.A], () => A.A.isBlocked(M.getRecipientId()));
    ((I = t = M.id),
        (S = (0, s.bG)([m.A], () => m.A.getLastMessage(I))),
        (b = S?.changelogId),
        (y = (0, s.bG)([c.default], () => c.default.locale)),
        (_ = (0, s.bG)([h.A], () => h.A.getChangelog(b ?? "", y), [b, y])),
        (T = (0, g.A)(t)),
        (j = i.useRef(T ? Date.now() : null)),
        (N = (0, s.bG)([d.Ay], () => d.Ay.getUnreadCount(t), [t])),
        (v = i.useRef(N)),
        i.useEffect(() => {
            v.current = N;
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
                    unread_count: v.current,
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
                        unread_count: v.current,
                    }),
                    (j.current = 0));
            };
        }, [T, _]));
    let L = (0, g.A)(M.id),
        k = M.isSystemDM(),
        O = D && !k && !M.isMultiUserDM(),
        P = {};
    if (k) {
        let e = L ? x.intl.string(x.t["+KSnWX"]) : x.intl.string(x.t.hvVgAZ);
        ((P.message = x.intl.string(x.t.Bt2N7D)),
            (P.subtitle = x.intl.string(x.t["n/Vzkw"])),
            (P.buttonText = e),
            (P.buttonIcon = L ? a.WindowLaunchIcon : void 0),
            (P.onButtonClick = function () {
                if (L) {
                    (open(E.Do),
                        u.default.track(p.HAw.CHANGE_LOG_CTA_CLICKED, { cta_type: "chat_blocker", target: E.Do }));
                    return;
                }
                open(f.A.getArticleURL(p.MVz.SYSTEM_DMS));
            }),
            (P.imageSrc = n(388668)));
    } else
        O &&
            ((P.message = x.intl.string(x.t["9T6N5/"])),
            (P.buttonText = x.intl.string(x.t.XyHpKH)),
            (P.onButtonClick = function () {
                r.A.unblockUser(M.getRecipientId());
            }));
    return (0, l.jsx)(C.A, { ...P, children: R });
}
