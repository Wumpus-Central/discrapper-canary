var i,
    r,
    a,
    s,
    l,
    o,
    d,
    c,
    u,
    _ = n(323125),
    E = n(927813),
    A = n(564382),
    f = n(146587);
let h = 30 * E.A.Millis.SECOND,
    I = 5 * E.A.Millis.MINUTE,
    p = 5 * E.A.Millis.MINUTE,
    m = (0, _.dN)(
        Object.freeze({
            FAMILY_CENTER_SETTINGS: "/family-center/settings",
            FAMILY_CENTER_MY_FAMILY: "/family-center/my-family",
        }),
        [":", "?", "@"],
    );
var g = (((i = {})[(i.PARENT = 1)] = "PARENT"), (i[(i.CHILD = 2)] = "CHILD"), i),
    T =
        (((r = {})[(r.PENDING = 1)] = "PENDING"),
        (r[(r.ACTIVE = 2)] = "ACTIVE"),
        (r[(r.INACTIVE = 3)] = "INACTIVE"),
        (r[(r.DECLINED = 4)] = "DECLINED"),
        (r[(r.EXPIRED = 5)] = "EXPIRED"),
        r),
    S =
        (((a = {})[(a.USER_ADD = 1)] = "USER_ADD"),
        (a[(a.GUILD_ADD = 2)] = "GUILD_ADD"),
        (a[(a.USER_INTERACTION = 3)] = "USER_INTERACTION"),
        (a[(a.GUILD_INTERACTION = 4)] = "GUILD_INTERACTION"),
        (a[(a.USER_CALLED = 5)] = "USER_CALLED"),
        (a[(a.TOTAL_VOICE_MINUTES = 6)] = "TOTAL_VOICE_MINUTES"),
        (a[(a.PURCHASES = 7)] = "PURCHASES"),
        (a[(a.GIFTS = 8)] = "GIFTS"),
        a),
    N =
        (((s = {}).ACTIVITY = "ACTIVITY"),
        (s.REQUESTS = "REQUESTS"),
        (s.SETTINGS = "SETTINGS"),
        (s.CONTENT_AND_SOCIAL = "CONTENT_AND_SOCIAL"),
        (s.DATA_AND_PRIVACY = "DATA_AND_PRIVACY"),
        (s.SCREEN_TIME_CONTROLS = "SCREEN_TIME_CONTROLS"),
        s),
    C =
        (((l = {})[(l.ACTIVITY = 0)] = "ACTIVITY"),
        (l[(l.REQUESTS = 1)] = "REQUESTS"),
        (l[(l.SETTINGS = 2)] = "SETTINGS"),
        (l[(l.CONTENT_AND_SOCIAL = 3)] = "CONTENT_AND_SOCIAL"),
        (l[(l.DATA_AND_PRIVACY = 4)] = "DATA_AND_PRIVACY"),
        (l[(l.SCREEN_TIME_CONTROLS = 5)] = "SCREEN_TIME_CONTROLS"),
        l),
    O = (((o = {}).SIDENAV = "SIDENAV"), (o.SETTINGS = "SETTINGS"), o),
    R = (((d = {})[(d.SIDENAV = 0)] = "SIDENAV"), (d[(d.SETTINGS = 1)] = "SETTINGS"), d),
    y =
        (((c = {})[(c.TabChange = 0)] = "TabChange"),
        (c[(c.ShowQRCodeModal = 1)] = "ShowQRCodeModal"),
        (c[(c.RevealQRCode = 2)] = "RevealQRCode"),
        (c[(c.ScanQRCodeButton = 3)] = "ScanQRCodeButton"),
        (c[(c.ScanQRCode = 4)] = "ScanQRCode"),
        (c[(c.LoadMore = 5)] = "LoadMore"),
        (c[(c.SelectTeen = 6)] = "SelectTeen"),
        (c[(c.HideQRCode = 7)] = "HideQRCode"),
        (c[(c.NufConsentGateLinkCodeError = 8)] = "NufConsentGateLinkCodeError"),
        (c[(c.ShareLink = 9)] = "ShareLink"),
        (c[(c.CopyLink = 10)] = "CopyLink"),
        c);
function L(e, t) {
    return t
        ? e
            ? f.intl.string(A.default.MEIjba)
            : f.intl.string(A.default["6T6kjM"])
        : e
          ? f.intl.string(A.default.cqIdqZ)
          : f.intl.string(A.default["85PtWu"]);
}
function b(e) {
    return e ? f.intl.string(A.default.KHROXa) : f.intl.string(A.default.nH8vlc);
}
let D = new Map([
    [
        3,
        {
            priority: 100,
            tooltipHeader: () => f.intl.string(A.default.kvTgWP),
            tooltipDescription: (e) => (e ? f.intl.string(A.default.w4wmnb) : f.intl.string(A.default.foTzbd)),
            sectionHeader: (e) => f.intl.formatToPlainString(A.default["4T3zWT"], { count: e }),
            sectionDescription: (e) => (e ? f.intl.string(A.default.w4wmnb) : f.intl.string(A.default.foTzbd)),
            timestampFormatter: () => ({
                today: f.intl.string(A.default.fLBUx7),
                yesterday: f.intl.string(A.default.cHHgxI),
                days: A.default.qvKjp8,
            }),
        },
    ],
    [
        5,
        {
            priority: 200,
            tooltipHeader: () => f.intl.string(A.default.D7Sngz),
            tooltipDescription: (e) => (e ? f.intl.string(A.default.aiAhnQ) : f.intl.string(A.default["4ufgdz"])),
            sectionHeader: (e) => f.intl.formatToPlainString(A.default["0GE4Ni"], { count: e }),
            sectionDescription: (e) => (e ? f.intl.string(A.default.aiAhnQ) : f.intl.string(A.default["4ufgdz"])),
            timestampFormatter: () => ({
                today: f.intl.string(A.default.IHd5cZ),
                yesterday: f.intl.string(A.default.wOsfxv),
                days: A.default.oCk8c4,
            }),
        },
    ],
    [
        1,
        {
            priority: 300,
            tooltipHeader: () => f.intl.string(A.default.kIcKAj),
            tooltipDescription: (e) => (e ? f.intl.string(A.default.BkVb1X) : f.intl.string(A.default.mpHHfa)),
            sectionHeader: (e) => f.intl.formatToPlainString(A.default["TEvo+H"], { count: e }),
            sectionDescription: (e) => (e ? f.intl.string(A.default.BkVb1X) : f.intl.string(A.default.mpHHfa)),
            timestampFormatter: () => ({
                today: f.intl.string(A.default.JUHIYZ),
                yesterday: f.intl.string(A.default.GiswUW),
                days: A.default["fwQgE/"],
            }),
        },
    ],
    [
        2,
        {
            priority: 400,
            tooltipHeader: () => f.intl.string(A.default.uav9Bh),
            tooltipDescription: (e) => (e ? f.intl.string(A.default.LVNgTD) : f.intl.string(A.default.TA8GFt)),
            sectionHeader: (e) => f.intl.formatToPlainString(A.default["7feG7T"], { count: e }),
            sectionDescription: (e) => (e ? f.intl.string(A.default.LVNgTD) : f.intl.string(A.default.TA8GFt)),
        },
    ],
    [
        4,
        {
            priority: 500,
            tooltipHeader: () => f.intl.string(A.default.CcrbCw),
            tooltipDescription: (e) => (e ? f.intl.string(A.default.BLgIrk) : f.intl.string(A.default.sSJauZ)),
            sectionHeader: (e) => f.intl.formatToPlainString(A.default.rcPInc, { count: e }),
            sectionDescription: (e) => (e ? f.intl.string(A.default.BLgIrk) : f.intl.string(A.default.sSJauZ)),
        },
    ],
    [
        6,
        {
            priority: 175,
            tooltipHeader: () => f.intl.string(A.default.eo4Fxh),
            tooltipDescription: () => f.intl.string(A.default["O/AElu"]),
            sectionHeader: (e) => f.intl.formatToPlainString(A.default.eGFWUd, { count: e }),
            sectionDescription: () => f.intl.string(A.default["O/AElu"]),
        },
    ],
    [
        7,
        {
            priority: 150,
            tooltipHeader: () => f.intl.string(A.default.NMYKsh),
            tooltipDescription: (e, t) => L(e, t),
            sectionHeader: (e) => f.intl.formatToPlainString(A.default.FPViWL, { amount: e }),
            sectionDescription: (e, t) => L(e, t),
        },
    ],
    [
        8,
        {
            priority: 600,
            tooltipHeader: () => f.intl.string(A.default.ULUspo),
            tooltipDescription: (e, t) => b(t),
            sectionHeader: (e) => f.intl.formatToPlainString(A.default["0R6I/b"], { amount: e }),
            sectionDescription: (e, t) => b(t),
        },
    ],
]);
var v =
    (((u = {})[(u.GENERIC_ERROR = 0)] = "GENERIC_ERROR"),
    (u[(u.INELIGIBLE_FOR_FAMILY_CENTER = 1)] = "INELIGIBLE_FOR_FAMILY_CENTER"),
    (u[(u.PENDING_REQUEST_EXISTS = 2)] = "PENDING_REQUEST_EXISTS"),
    (u[(u.MAX_CONNECTIONS_REACHED = 3)] = "MAX_CONNECTIONS_REACHED"),
    (u[(u.ALREADY_CONNECTED = 4)] = "ALREADY_CONNECTED"),
    u);
n.d(
    t,
    {},
    {
        EC: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        Ef: T,
        H1: {
            0: {
                header: () => f.intl.string(A.default.nGX8Co),
                description: () => f.intl.string(A.default.Uss2dn),
                icon: 1,
            },
            2: {
                header: () => f.intl.string(A.default.tu0MRv),
                description: (e) => {
                    let { email: t } = e;
                    return null != t
                        ? f.intl.formatToPlainString(A.default.xNEkdx, { email: t })
                        : f.intl.string(A.default.Xyjnwn);
                },
                icon: 0,
            },
            4: {
                header: () => f.intl.string(A.default.kRqAlZ),
                description: () => f.intl.string(A.default.xnLm1j),
                icon: 0,
            },
            3: {
                header: (e) => {
                    let { isAdult: t } = e;
                    return t ? f.intl.string(A.default.bS5x94) : f.intl.string(A.default.MzX4RP);
                },
                description: (e) => {
                    let { isAdult: t } = e;
                    return t
                        ? f.intl.format(A.default.GKzqWi, {
                              link: "https://support.discord.com/hc/articles/14155043715735",
                          })
                        : f.intl.format(A.default["69F+eS"], {
                              link: "https://support.discord.com/hc/articles/14155060633623",
                          });
                },
                icon: 1,
            },
            1: {
                header: () => f.intl.string(A.default.W9JLJh),
                description: () =>
                    f.intl.format(A.default.On5iRI, {
                        link: "https://support.discord.com/hc/requests/new?ticket_form_id=360000029731",
                    }),
                icon: 1,
            },
        },
        MH: O,
        NV: S,
        QM: g,
        Uy: "RESTRICTED_HOURS_LAYER",
        bo: { 29e4: 1, 290002: 3, 290003: 4, 290005: 2 },
        dI: () => ({
            seconds: f.intl.string(A.default.Bqsamd),
            minutes: A.default.kX3wJg,
            hours: A.default.J18GbG,
            yesterday: f.intl.string(A.default.Ln9zMn),
            days: A.default.WRtySz,
            date: A.default.Y3ZYtM,
        }),
        fD: h,
        he: m,
        iN: R,
        jZ: (e, t) => `https://discord.com/feature/family-center/my-family/${e}/${t}`,
        lu: () => ({
            seconds: f.intl.string(A.default.CJdoee),
            minutes: A.default.InzMn3,
            hours: A.default.ErkYCI,
            yesterday: f.intl.string(A.default.GvfssA),
            days: A.default.pWig18,
            date: A.default.MP3khg,
        }),
        ly: D,
        nz: p,
        qb: y,
        tN: I,
        u9: N,
        vW: v,
        zu: C,
    },
);
