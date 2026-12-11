n.d(t, { f: () => m });
var i = n(477900);
n(582128);
var r = n(830215),
    a = n(143133),
    s = n(744230),
    l = n(113267),
    o = n(964363),
    d = n(121780),
    c = n(253932),
    u = n(975571),
    _ = n(10716),
    E = n(578983),
    A = n(28863);
function f(e) {
    let { href: t, children: n } = e;
    return (0, i.jsx)(A.Anchor, { href: t, children: n });
}
var h = n(652215),
    I = n(146587),
    p = n(290782);
async function m(e, t) {
    let n,
        A,
        m,
        g = I.intl.string((0, a.dU)(I.t["IOy+I5"], p.default.KxWFP3));
    if (e instanceof s.A) {
        ((n = 0), (m = e.reason));
        let i = _.A.getFetchState();
        switch ((c.Q_.getSetting() && i !== _.$.LOADED && (await (0, E.S)()), e.reason)) {
            case s.A.Reasons.PRIMARY_APP_COMMAND_NOT_FOUND:
                _.A.inDevModeForApplication(t) && (g = I.intl.string(I.t.hXRXfz));
                break;
            case s.A.Reasons.INVALID_CHANNEL:
                g = I.intl.string(I.t.j29zCr);
                break;
            case s.A.Reasons.LEGACY_LAUNCH_CLIENT_VALIDATION_FAILED:
                A = e.detailCode;
        }
    } else if (e instanceof l.A) ((n = 1), (m = e.reason), (g = (0, o.sW)(e.reason, t) ?? g));
    else
        switch (((n = 2), (A = e.status), (m = e.code), e.code)) {
            case h.t02.INVALID_ACTIVITY_LAUNCH_NO_ACCESS:
                g = I.intl.string(I.t.GyzcrS);
                break;
            case h.t02.INVALID_ACTIVITY_LAUNCH_PREMIUM_TIER:
                g = I.intl.string(I.t.zxv7EF);
                break;
            case h.t02.INVALID_PERMISSIONS:
                g = I.intl.string(I.t.hHGrWz);
                break;
            case h.t02.INVALID_ACTIVITY_LAUNCH_AFK_CHANNEL:
                g = I.intl.string(I.t.j29zCr);
                break;
            case h.t02.INVALID_ACTIVITY_LAUNCH_AGE_GATED:
                g = I.intl.string(I.t["4WuFRE"]);
                break;
            case h.t02.INVALID_ACTIVITY_LAUNCH_DEV_PREVIEW_GUILD_SIZE:
                g = I.intl.string(I.t.RvkXdb);
                break;
            case h.t02.ACTIVITY_CONFIGURATION_DOES_NOT_SUPPORT_PLATFORM:
                g = I.intl.string(I.t.uGDCcw);
        }
    if (
        ((1 === n && m === l.A.ReasonCodes.ACTIVITY_LAUNCH_INVALID_USER_REGION_FOR_APPLICATION) ||
            (2 === n && 20060 === m)) &&
        (null == d.A.getCountryCode() && (await r.A.getLocationMetadata()), d.A.getCountryCode()?.alpha2 === "BR")
    ) {
        let e = u.A.getArticleURL("42704051358359");
        g = I.intl.format(I.t.GJ27pD, {
            supportArticleUrl: (0, i.jsx)(f, { href: e, children: e }, "supportArticleUrl"),
        });
    }
    return { message: g, errorType: n, errorStatus: A, errorCode: m };
}
